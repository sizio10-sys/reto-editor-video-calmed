import {describe, expect, it} from 'vitest';
import {EdicionValidada, edicionVacia} from '../../src/esquema/edicion.ts';
import {cajaRotulo, escalaRotulo, MEDIDAS_ROTULO} from '../../src/estilo/rotulos.ts';
import {fueraDeZona} from '../../src/estilo/zona-segura.ts';

const base = {...edicionVacia, duracion_s: 10};
const rotulo = {id: 'r1', desde: 1, hasta: 3, grande: 'NO COMPRES 1000', chico: 'compra 100', marca: 'x' as const, caja: {x: 540, y: 900}};

describe('rótulos y cierre en la EDL', () => {
	it('una EDL sin rótulos ni cierre sigue siendo válida (las viejas no los traen)', () => {
		expect(EdicionValidada.safeParse(base).success).toBe(true);
	});

	it('acepta un rótulo y un cierre y rellena los valores por defecto', () => {
		const r = EdicionValidada.safeParse({...base, rotulos: [rotulo], cierre: {desde: 7, hasta: 10, handle: '@calmed.co'}});
		expect(r.success).toBe(true);
		if (!r.success) return;
		expect(r.data.rotulos?.[0]).toMatchObject({chico_arriba: false, entrada: 'pop', color_grande: '#FFFFFF'});
		expect(r.data.cierre).toMatchObject({red: 'instagram', oscurecer: 0.6, texto: null});
	});

	it('rechaza un rótulo fuera de la duración, un @ sin arroba y ids repetidos', () => {
		expect(EdicionValidada.safeParse({...base, rotulos: [{...rotulo, hasta: 12}]}).success).toBe(false);
		expect(EdicionValidada.safeParse({...base, cierre: {desde: 7, hasta: 10, handle: 'calmed.co'}}).success).toBe(false);
		const sub = {id: 'r1', desde: 0, hasta: 0.5, palabras: [{i: 0, t: 'hola', d: 0, h: 0.5}]};
		expect(EdicionValidada.safeParse({...base, subtitulos: [sub], rotulos: [rotulo]}).success).toBe(false);
	});
});

describe('caja del rótulo (la usa validar.ts para R2 y R12)', () => {
	it('un rótulo normal al centro cabe en la zona segura de capas', () => {
		expect(fueraDeZona(cajaRotulo(rotulo), 'capa')).toEqual([]);
	});

	it('un texto largo se achica para no pasar del ancho máximo', () => {
		const largo = {...rotulo, grande: 'COMIENZA CON LA MÁS ECONÓMICA', marca: 'ninguna' as const};
		expect(escalaRotulo(largo)).toBeLessThan(1);
		const c = cajaRotulo(largo);
		expect(c.x1 - c.x0).toBeLessThanOrEqual(MEDIDAS_ROTULO.ancho_max + 1);
	});

	it('pegado a la orilla se sale de la zona segura', () => {
		expect(fueraDeZona(cajaRotulo({...rotulo, caja: {x: 120, y: 900}}), 'capa').length).toBeGreaterThan(0);
	});
});
