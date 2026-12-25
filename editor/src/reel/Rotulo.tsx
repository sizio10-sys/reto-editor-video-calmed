import React, {useEffect, useState} from 'react';
import {AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {aCuadro, type Edicion} from '../esquema/edicion';
import {resorte, RESORTES} from '../estilo/resorte';
import {CIERRE, COLORES_MARCA, escalaRotulo, FUENTES_ROTULO, MEDIDAS_ROTULO} from '../estilo/rotulos';

/**
 * Rótulos de texto cinético y cierre de red social (pedido F, 2026-12-22; reglas y medidas en src/estilo/rotulos.ts).
 * Van dentro del contenedor base 1080×1920 (Reel.tsx), encima de las tarjetas y debajo de los subtítulos.
 */

type RotuloEdl = NonNullable<Edicion['rotulos']>[number];
type CierreEdl = NonNullable<Edicion['cierre']>;

const cargadas = new Map<string, Promise<void>>();
function cargar(f: (typeof FUENTES_ROTULO)[keyof typeof FUENTES_ROTULO]): Promise<void> {
	let p = cargadas.get(f.familia);
	if (!p) {
		p = loadFont({family: f.familia, url: staticFile(f.ruta), weight: String(f.peso), style: 'normal', display: 'block'});
		cargadas.set(f.familia, p);
	}
	return p;
}

/** Frena el render hasta que carguen las dos fuentes del rótulo. */
function useFuentes(): boolean {
	const {delayRender, continueRender, cancelRender} = useDelayRender();
	const [espera] = useState(() => delayRender('Rótulo: cargar Anton e Inter'));
	const [listo, setListo] = useState(false);
	useEffect(() => {
		Promise.all([cargar(FUENTES_ROTULO.grande), cargar(FUENTES_ROTULO.chico)])
			.then(() => {
				setListo(true);
				continueRender(espera);
			})
			.catch((err) => cancelRender(err));
		return () => continueRender(espera);
	}, [espera, continueRender, cancelRender]);
	return listo;
}

const SOMBRA = '0 6px 18px rgba(0,0,0,0.55), 0 2px 4px rgba(0,0,0,0.6)';

const Marca: React.FC<{tipo: RotuloEdl['marca']; px: number; avance: number}> = ({tipo, px, avance}) => {
	if (tipo === 'check' || tipo === 'x') {
		const fondo = tipo === 'check' ? COLORES_MARCA.check : COLORES_MARCA.x;
		const trazo = tipo === 'check' ? 'M30 52 L45 67 L72 36' : 'M34 34 L66 66 M66 34 L34 66';
		return (
			<svg width={px} height={px} viewBox="0 0 100 100" style={{transform: `scale(${avance})`, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))'}}>
				<circle cx={50} cy={50} r={46} fill={fondo} stroke="#FFFFFF" strokeWidth={5} />
				<path d={trazo} fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, avance)} />
			</svg>
		);
	}
	if (tipo === 'flecha') {
		return (
			<svg width={px} height={px} viewBox="0 0 100 100" style={{filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.6))'}}>
				<path d="M88 18 C 60 10, 25 30, 22 78 M10 62 L22 80 L38 66" fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, avance)} />
			</svg>
		);
	}
	return null;
};

export const Rotulo: React.FC<{rotulo: RotuloEdl}> = ({rotulo}) => {
	const f = useCurrentFrame();
	const listo = useFuentes();
	const e = (rotulo.caja.escala ?? 1) * escalaRotulo(rotulo);
	const avance = rotulo.entrada === 'golpe' ? 1 : resorte(f, RESORTES.vivo);
	const escala = rotulo.entrada === 'golpe' ? interpolate(f, [0, 4], [1.45, 1], {extrapolateRight: 'clamp'}) : interpolate(avance, [0, 1], [0.55, 1]);
	const opacidad = rotulo.entrada === 'golpe' ? interpolate(f, [0, 2], [0, 1], {extrapolateRight: 'clamp'}) : Math.min(1, avance * 1.6);
	const marca = rotulo.marca ?? 'ninguna';
	const marcaPx = MEDIDAS_ROTULO.marca_px * e;
	const avanceMarca = resorte(f - 4, RESORTES.vivo);

	const grande = (
		<div
			style={{
				fontFamily: `"${FUENTES_ROTULO.grande.familia}"`,
				fontSize: MEDIDAS_ROTULO.grande_px * e,
				lineHeight: 1.05,
				color: rotulo.color_grande ?? '#FFFFFF',
				textTransform: 'uppercase',
				transform: `skewX(${MEDIDAS_ROTULO.inclinacion_grados}deg)`,
				textShadow: SOMBRA,
				whiteSpace: 'nowrap',
			}}
		>
			{rotulo.grande}
		</div>
	);
	const chico = rotulo.chico ? (
		<div style={{fontFamily: `"${FUENTES_ROTULO.chico.familia}"`, fontWeight: 600, fontSize: MEDIDAS_ROTULO.chico_px * e, lineHeight: 1.2, color: '#FFFFFF', textShadow: SOMBRA, whiteSpace: 'nowrap'}}>
			{rotulo.chico}
		</div>
	) : null;

	return (
		<div
			data-rotulo={rotulo.id}
			style={{
				position: 'absolute',
				left: rotulo.caja.x,
				top: rotulo.caja.y,
				transform: `translate(-50%, -50%) scale(${escala})`,
				opacity: listo ? opacidad : 0,
				display: 'flex',
				alignItems: 'center',
				gap: 16 * e,
			}}
		>
			{marca === 'check' || marca === 'x' ? <Marca tipo={marca} px={marcaPx} avance={avanceMarca} /> : null}
			{marca === 'flecha' ? <Marca tipo={marca} px={marcaPx} avance={avanceMarca} /> : null}
			<div style={{position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: MEDIDAS_ROTULO.separacion_px * e}}>
				{rotulo.chico_arriba ? chico : grande}
				{rotulo.chico_arriba ? grande : chico}
				{marca === 'circulo' ? (
					<svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: '-9%', top: '-15%', width: '118%', height: '130%', overflow: 'visible'}}>
						<ellipse cx={50} cy={50} rx={48} ry={46} fill="none" stroke="#FFFFFF" strokeWidth={2.2} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, avanceMarca)} transform="rotate(-4 50 50)" />
					</svg>
				) : null}
			</div>
			{/* Hueco del mismo ancho que la marca, para que el texto quede centrado en caja.x (como lo mide validar.ts). */}
			{marca === 'check' || marca === 'x' || marca === 'flecha' ? <div style={{width: marcaPx, flexShrink: 0}} /> : null}
		</div>
	);
};

export const CapaRotulos: React.FC<{rotulos?: RotuloEdl[]}> = ({rotulos}) => (
	<>
		{(rotulos ?? []).map((r) => (
			<Sequence key={r.id} from={aCuadro(r.desde)} durationInFrames={Math.max(1, aCuadro(r.hasta) - aCuadro(r.desde))} layout="none" name={`rótulo ${r.id}`}>
				<Rotulo rotulo={r} />
			</Sequence>
		))}
	</>
);

/** Ícono genérico de cámara (dibujado aquí, sin archivo de marca) con el color que pasa de blanco a rosa y morado. */
const IconoRed: React.FC<{red: CierreEdl['red']; px: number; f: number}> = ({red, px, f}) => {
	const ciclo = (Math.sin((f / 30) * Math.PI) + 1) / 2;
	const color = `rgb(${Math.round(255 - ciclo * 30)}, ${Math.round(255 - ciclo * 190)}, ${Math.round(255 - ciclo * 40)})`;
	if (red === 'tiktok') {
		return (
			<svg width={px} height={px} viewBox="0 0 100 100">
				<path d="M58 14 V62 A16 16 0 1 1 42 46 M58 14 C60 28 70 36 84 36" fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
			</svg>
		);
	}
	return (
		<svg width={px} height={px} viewBox="0 0 100 100">
			<rect x={10} y={10} width={80} height={80} rx={24} fill="none" stroke={color} strokeWidth={8} />
			<circle cx={50} cy={50} r={18} fill="none" stroke={color} strokeWidth={8} />
			<circle cx={72} cy={28} r={5} fill={color} />
		</svg>
	);
};

export const Cierre: React.FC<{cierre: CierreEdl}> = ({cierre}) => {
	const f = useCurrentFrame();
	const listo = useFuentes();
	const fondo = interpolate(f, [0, CIERRE.fundido_cuadros], [0, cierre.oscurecer ?? 0.6], {extrapolateRight: 'clamp'});
	const pop = resorte(f - 3, RESORTES.vivo);
	const texto = interpolate(f, [6, 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill data-cierre style={{width: 1080, height: 1920}}>
			<div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${fondo})`}} />
			<div style={{position: 'absolute', left: 0, width: 1080, top: CIERRE.y_centro, transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, opacity: listo ? 1 : 0}}>
				{cierre.texto ? (
					<div style={{fontFamily: `"${FUENTES_ROTULO.grande.familia}"`, fontSize: 96, color: '#FFFFFF', textTransform: 'uppercase', opacity: texto, textShadow: SOMBRA}}>{cierre.texto}</div>
				) : null}
				<div style={{transform: `scale(${pop})`}}>
					<IconoRed red={cierre.red ?? 'instagram'} px={CIERRE.icono_px} f={f} />
				</div>
				<div style={{fontFamily: `"${FUENTES_ROTULO.chico.familia}"`, fontWeight: 600, fontSize: CIERRE.handle_px, letterSpacing: 2, color: '#FFFFFF', textTransform: 'uppercase', opacity: texto}}>{cierre.handle}</div>
			</div>
		</AbsoluteFill>
	);
};

export const CapaCierre: React.FC<{cierre?: CierreEdl | null}> = ({cierre}) => {
	if (!cierre) return null;
	return (
		<Sequence from={aCuadro(cierre.desde)} durationInFrames={Math.max(1, aCuadro(cierre.hasta) - aCuadro(cierre.desde))} layout="none" name="cierre">
			<Cierre cierre={cierre} />
		</Sequence>
	);
};
