/**
 * Rótulos (texto cinético) y cierre de red social. Puro: sin React, sin Remotion y sin Node, para que lo usen el
 * componente (src/reel/Rotulo.tsx) y validar.ts (cajas para R2 y R12).
 *
 * De dónde sale (pedido F, 2026-12-22, referencias de Calmed en referencias/estilos/calmed-ref/analisis.md):
 *  - Rótulo: palabra GRANDE (condensada, inclinada) más una línea chica, con ✅, ❌, flecha o círculo (ref. 5: "NO COMPRES
 *    1000", "compra una sola hoja", "COMIENZA con la más económica"). Visto en cuadros (VI), no medido: los tamaños son
 *    una decisión de diseño que el estilo puede pisar.
 *  - Cierre: fondo oscurecido, ícono de la red y el @ (refs. 3, 4 y 5, ~4 s). VI.
 *
 * Fuentes (OFL, ya en biblioteca/fuentes): Anton para lo grande, Inter SemiBold para lo chico.
 * `ancho_em` (ancho medio por carácter, con margen) viene de src/estilo/texto-vivo.ts → VOCES (medido con fonttools).
 */

export const FUENTES_ROTULO = {
	grande: {familia: 'Rotulo Anton', ruta: 'biblioteca/fuentes/anton/Anton-Regular.ttf', peso: 400, ancho_em: 0.437},
	chico: {familia: 'Rotulo Inter', ruta: 'biblioteca/fuentes/inter/Inter-SemiBold.ttf', peso: 600, ancho_em: 0.52},
} as const;

/** Tamaños en px de la base 1080×1920 (decisión de diseño, no medida). */
export const MEDIDAS_ROTULO = {
	grande_px: 150,
	chico_px: 64,
	separacion_px: 4,
	/** Inclinación de lo grande, en grados (la ref. 5 usa una itálica condensada; Anton no trae itálica). */
	inclinacion_grados: -8,
	marca_px: 110,
	ancho_max: 810,
} as const;

/** Colores de marca de Calmed (marca.md): verde "así sí", rojo "error". */
export const COLORES_MARCA = {check: '#059669', x: '#DC2626', blanco: '#FFFFFF'} as const;

export type MarcaRotulo = 'ninguna' | 'check' | 'x' | 'flecha' | 'circulo';

export type RotuloMedible = {
	grande: string;
	chico?: string | null;
	marca?: MarcaRotulo;
	caja: {x: number; y: number; escala?: number};
};

/** Ancho y alto naturales (sin achicar) del bloque con su marca, a la escala de la caja. */
function medidaNatural(r: RotuloMedible): {ancho: number; alto: number} {
	const e = r.caja.escala ?? 1;
	const g = MEDIDAS_ROTULO.grande_px * e;
	const c = r.chico ? MEDIDAS_ROTULO.chico_px * e : 0;
	let ancho = Math.max(r.grande.length * FUENTES_ROTULO.grande.ancho_em * g, (r.chico ?? '').length * FUENTES_ROTULO.chico.ancho_em * c);
	let alto = g * 1.05 + (r.chico ? c * 1.2 + MEDIDAS_ROTULO.separacion_px * e : 0);
	const marca = r.marca ?? 'ninguna';
	// La marca va a un lado (el render la pone a la izquierda), pero el bloque queda centrado: se cuenta a los dos lados.
	if (marca === 'check' || marca === 'x' || marca === 'flecha') ancho += 2 * (MEDIDAS_ROTULO.marca_px + 16) * e;
	if (marca === 'circulo') {
		ancho *= 1.18;
		alto *= 1.3;
	}
	return {ancho, alto};
}

/** Escala (≤ 1) para que el bloque, con su marca, quepa en el ancho máximo. La usan el render y validar.ts. */
export function escalaRotulo(r: RotuloMedible): number {
	const {ancho} = medidaNatural(r);
	return ancho > MEDIDAS_ROTULO.ancho_max ? MEDIDAS_ROTULO.ancho_max / ancho : 1;
}

/** Caja visible estimada (base 1080×1920). caja.x / caja.y = centro del bloque. */
export function cajaRotulo(r: RotuloMedible): {x0: number; y0: number; x1: number; y1: number} {
	const k = escalaRotulo(r);
	const {ancho, alto} = medidaNatural(r);
	const w = ancho * k;
	const h = alto * k;
	return {x0: r.caja.x - w / 2, y0: r.caja.y - h / 2, x1: r.caja.x + w / 2, y1: r.caja.y + h / 2};
}

/** Cuadros de la entrada del cierre (fundido del fondo) y del pop del ícono. */
export const CIERRE = {fundido_cuadros: 8, icono_px: 150, handle_px: 46, y_centro: 900} as const;
