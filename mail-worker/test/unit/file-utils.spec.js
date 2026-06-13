import { describe, it, expect } from 'vitest';
import fileUtils from '../../src/utils/file-utils';

describe('fileUtils', () => {
	describe('getExtFileName', () => {
		it('extracts file extension', () => {
			expect(fileUtils.getExtFileName('photo.jpg')).toBe('.jpg');
			expect(fileUtils.getExtFileName('archive.tar.gz')).toBe('.gz');
			expect(fileUtils.getExtFileName('document.pdf')).toBe('.pdf');
		});

		it('returns empty string for files without extension', () => {
			expect(fileUtils.getExtFileName('Makefile')).toBe('');
			expect(fileUtils.getExtFileName('README')).toBe('');
		});

		it('returns empty string for invalid input', () => {
			expect(fileUtils.getExtFileName(null)).toBe('');
			expect(fileUtils.getExtFileName(undefined)).toBe('');
		});
	});

	describe('base64ToDataStr', () => {
		it('strips the data URI prefix', () => {
			expect(fileUtils.base64ToDataStr('data:image/png;base64,abc123')).toBe('abc123');
		});

		it('returns original string when no comma prefix', () => {
			expect(fileUtils.base64ToDataStr('abc123')).toBe('abc123');
		});
	});

	describe('base64ToUint8Array', () => {
		it('converts base64 to Uint8Array', () => {
			const base64 = btoa('hello');
			const arr = fileUtils.base64ToUint8Array(base64);
			expect(arr).toBeInstanceOf(Uint8Array);
			expect(arr.length).toBe(5);
			expect(String.fromCharCode(...arr)).toBe('hello');
		});

		it('handles empty base64 string', () => {
			const base64 = btoa('');
			const arr = fileUtils.base64ToUint8Array(base64);
			expect(arr).toBeInstanceOf(Uint8Array);
			expect(arr.length).toBe(0);
		});
	});

	describe('getBuffHash', () => {
		it('returns a hex string hash of the buffer', async () => {
			const data = new TextEncoder().encode('test data');
			const hash = await fileUtils.getBuffHash(data.buffer);
			expect(hash).toMatch(/^[0-9a-f]{32}$/);
		});

		it('produces the same hash for the same input', async () => {
			const data1 = new TextEncoder().encode('consistent');
			const data2 = new TextEncoder().encode('consistent');
			const hash1 = await fileUtils.getBuffHash(data1.buffer);
			const hash2 = await fileUtils.getBuffHash(data2.buffer);
			expect(hash1).toBe(hash2);
		});

		it('produces different hashes for different inputs', async () => {
			const data1 = new TextEncoder().encode('input1');
			const data2 = new TextEncoder().encode('input2');
			const hash1 = await fileUtils.getBuffHash(data1.buffer);
			const hash2 = await fileUtils.getBuffHash(data2.buffer);
			expect(hash1).not.toBe(hash2);
		});
	});

	describe('base64ToFile', () => {
		it('converts a valid image base64 data URI to a File', () => {
			const pixel = btoa('\x89PNG\r\n');
			const dataUri = `data:image/png;base64,${pixel}`;
			const file = fileUtils.base64ToFile(dataUri, 'test-image');
			expect(file).toBeInstanceOf(File);
			expect(file.name).toBe('test-image.png');
			expect(file.type).toBe('image/png');
		});

		it('generates a default filename when none provided', () => {
			const pixel = btoa('\x89PNG\r\n');
			const dataUri = `data:image/jpeg;base64,${pixel}`;
			const file = fileUtils.base64ToFile(dataUri);
			expect(file.name).toMatch(/^image_\d+\.jpeg$/);
		});

		it('throws on invalid base64 data format', () => {
			expect(() => fileUtils.base64ToFile('not-a-data-uri')).toThrow('Invalid base64 data format');
		});
	});
});
