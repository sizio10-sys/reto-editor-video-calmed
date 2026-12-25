import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';
import {borrarBundle, enlazarPublic} from '../../herramientas/render.ts';

describe('public/ del bundle con junctions (Windows sin administrador)', () => {
	let tmp: string;
	let bundle: string;
	beforeEach(() => {
		tmp = mkdtempSync(join(tmpdir(), 'junctions-'));
		bundle = mkdtempSync(join(tmpdir(), 'remotion-webpack-bundle-'));
		mkdirSync(join(tmp, 'public', 'p', 'reel'), {recursive: true});
		writeFileSync(join(tmp, 'public', 'p', 'reel', 'base.mp4'), 'original');
	});
	afterEach(() => {
		rmSync(tmp, {recursive: true, force: true});
		rmSync(bundle, {recursive: true, force: true});
	});

	it('sirve los archivos enlazados y al borrar el bundle los originales quedan intactos', () => {
		enlazarPublic(join(tmp, 'public'), join(bundle, 'public'));
		expect(readFileSync(join(bundle, 'public', 'p', 'reel', 'base.mp4'), 'utf8')).toBe('original');
		borrarBundle(bundle);
		expect(existsSync(bundle)).toBe(false);
		expect(readFileSync(join(tmp, 'public', 'p', 'reel', 'base.mp4'), 'utf8')).toBe('original');
	});
});
