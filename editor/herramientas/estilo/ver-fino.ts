/**
 * ver-fino.ts: encuentra TODOS los cambios de imagen de un reel de referencia (no solo los cortes de toma) y
 * arma una "ráfaga" por evento: 1 s a 30 cuadros por segundo en una sola imagen (6×5), para ver lo que dura
 * menos de un segundo (un corte seco, un zoom, una tarjeta que entra). Solo usa ffmpeg y ffprobe.
 *
 *   npx tsx herramientas/estilo/ver-fino.ts <video.mp4> [--max 25]
 *
 * Deja junto al video: rafagas/rafaga_<inicio>.jpg, cierre.jpg (últimos 3 s a 4 cps) y ver-fino.json.
 * Si existe overlays.json en la misma carpeta, suma sus apariciones a ver-fino.json.
 * Ráfaga: se lee de izquierda a derecha y de arriba abajo; el cuadro i está en inicio + i/30 s.
 *
 * Códigos: 0 bien · 1 fallo interno · 2 entrada inválida.
 */
import {spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, join, relative} from 'node:path';
import {parseArgs} from 'node:util';
import {correr, esPrincipal, fallo} from '../lib/fallo.ts';
import {RAIZ} from '../lib/manifest.ts';

export const UMBRALES = {corte: 0.3, transicion: 0.12, minimo: 0.04};
export const JUNTAR_S = 0.3;

export type TipoCandidato = 'corte de toma' | 'transición, cambio grande o pantalla' | 'jump cut, zoom o algo que aparece' | 'gancho' | 'cierre';
export type Evento = {t: number; score: number | null; tipo_candidato: TipoCandidato; rafaga: string};

export function clasificar(score: number): TipoCandidato {
	if (score >= UMBRALES.corte) return 'corte de toma';
	if (score >= UMBRALES.transicion) return 'transición, cambio grande o pantalla';
	return 'jump cut, zoom o algo que aparece';
}

/** pts_time y scene_score de `metadata=print` (salen por stderr). Pura. */
export function leerEscenas(texto: string): {t: number; score: number}[] {
	const r: {t: number; score: number}[] = [];
	let t: number | null = null;
	for (const linea of texto.split(/\r?\n/)) {
		const mt = /pts_time:\s*([0-9.]+)/.exec(linea);
		if (mt) t = Number(mt[1]);
		const ms = /lavfi\.scene_score=([0-9.]+)/.exec(linea);
		if (ms && t !== null) {
			r.push({t, score: Number(ms[1])});
			t = null;
		}
	}
	return r;
}

/** Junta los que estén a menos de `ventana` s (se queda el de mayor score) y deja los `max` mayores. Pura. */
export function juntar(escenas: {t: number; score: number}[], ventana = JUNTAR_S, max = 25): {eventos: {t: number; score: number}[]; descartados: number} {
	const orden = [...escenas].sort((a, b) => a.t - b.t);
	const grupos: {t: number; score: number}[] = [];
	for (const e of orden) {
		const ultimo = grupos[grupos.length - 1];
		if (ultimo && e.t - ultimo.t < ventana) {
			if (e.score > ultimo.score) grupos[grupos.length - 1] = e;
		} else grupos.push(e);
	}
	const top = [...grupos].sort((a, b) => b.score - a.score).slice(0, max);
	return {eventos: top.sort((a, b) => a.t - b.t), descartados: grupos.length - top.length};
}

function ffmpeg(args: string[]): {status: number | null; stderr: string} {
	const r = spawnSync('ffmpeg', ['-hide_banner', ...args], {encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, windowsHide: true});
	return {status: r.status, stderr: r.stderr ?? ''};
}

function duracion(video: string): number {
	const r = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video], {encoding: 'utf8', windowsHide: true});
	const d = Number((r.stdout ?? '').trim());
	if (r.status !== 0 || !(d > 0)) throw fallo('ver fino', `ffprobe no pudo leer la duración de ${video}`, 'revisa que el archivo sea un video', 2, r.stderr);
	return d;
}

export function verFino(video: string, max = 25): {eventos: Evento[]; descartados: number; salida: string} {
	if (!existsSync(video)) throw fallo('ver fino', `no existe ${video}`, 'pasa la ruta de un video.mp4', 2);
	const dir = dirname(video);
	const dur = duracion(video);
	const r = ffmpeg(['-i', video, '-vf', `scale=180:-1,select='gt(scene,${UMBRALES.minimo})',metadata=print:key=lavfi.scene_score`, '-an', '-f', 'null', '-']);
	if (r.status !== 0) throw fallo('ver fino', 'ffmpeg no pudo medir los cambios de imagen', 'revisa ffmpeg con npx tsx herramientas/doctor.ts', 1, r.stderr);
	const {eventos: crudos, descartados} = juntar(leerEscenas(r.stderr), JUNTAR_S, max);

	const rafagas = join(dir, 'rafagas');
	mkdirSync(rafagas, {recursive: true});
	const rafaga = (t: number): string => {
		const inicio = Math.max(0, Math.min(t - 0.5, dur - 1));
		const archivo = join(rafagas, `rafaga_${inicio.toFixed(2)}.jpg`);
		const f = ffmpeg(['-y', '-v', 'error', '-ss', inicio.toFixed(3), '-t', '1', '-i', video, '-vf', 'fps=30,scale=280:-2,tile=6x5:padding=4', '-frames:v', '1', '-update', '1', archivo]);
		if (f.status !== 0) throw fallo('ver fino', `no pude armar la ráfaga de ${t.toFixed(2)} s`, 'revisa ffmpeg con npx tsx herramientas/doctor.ts', 1, f.stderr);
		return relative(dir, archivo).split('\\').join('/');
	};
	const eventos: Evento[] = crudos.map((e) => ({t: +e.t.toFixed(3), score: +e.score.toFixed(3), tipo_candidato: clasificar(e.score), rafaga: rafaga(e.t)}));
	// Gancho y cierre van siempre (en ráfagas de 1 s que cubren 0–3 s y los últimos 3 s).
	for (const t of [0.5, 1.5, 2.5]) eventos.push({t, score: null, tipo_candidato: 'gancho', rafaga: rafaga(t)});
	for (const t of [dur - 2.5, dur - 1.5, dur - 0.5]) eventos.push({t: +t.toFixed(3), score: null, tipo_candidato: 'cierre', rafaga: rafaga(t)});
	eventos.sort((a, b) => a.t - b.t);

	const c = ffmpeg(['-y', '-v', 'error', '-ss', Math.max(0, dur - 3).toFixed(3), '-i', video, '-vf', 'fps=4,scale=240:-2,tile=6x2:padding=4', '-frames:v', '1', '-update', '1', join(dir, 'cierre.jpg')]);
	if (c.status !== 0) throw fallo('ver fino', 'no pude armar cierre.jpg', 'revisa ffmpeg con npx tsx herramientas/doctor.ts', 1, c.stderr);

	const rutaOverlays = join(dir, 'overlays.json');
	const overlays = existsSync(rutaOverlays) ? JSON.parse(readFileSync(rutaOverlays, 'utf8')) : null;
	const salida = join(dir, 'ver-fino.json');
	writeFileSync(
		salida,
		JSON.stringify({video: relative(RAIZ, video).split('\\').join('/'), duracion_s: +dur.toFixed(3), umbrales: UMBRALES, juntar_s: JUNTAR_S, max, descartados, eventos, overlays: overlays ? (overlays.apariciones ?? overlays) : null}, null, '\t'),
	);
	return {eventos, descartados, salida};
}

if (esPrincipal(import.meta.url)) {
	void correr(() => {
		const {values, positionals} = parseArgs({allowPositionals: true, options: {max: {type: 'string', default: '25'}}});
		if (positionals.length !== 1) throw fallo('ver fino', 'falta el video', 'usa: npx tsx herramientas/estilo/ver-fino.ts <video.mp4> [--max 25]', 2);
		const max = Number(values.max);
		if (!Number.isInteger(max) || max < 1) throw fallo('ver fino', `--max "${values.max}" no es un entero positivo`, 'usa --max 25', 2);
		const r = verFino(positionals[0], max);
		console.log(`Listo: ${r.eventos.length} ráfagas (${r.descartados} eventos más quedaron fuera por --max) → ${relative(RAIZ, r.salida)}`);
		for (const e of r.eventos) console.log(`  ${e.t.toFixed(2).padStart(6)} s · ${e.score === null ? '  —  ' : e.score.toFixed(3)} · ${e.tipo_candidato} · ${e.rafaga}`);
	});
}
