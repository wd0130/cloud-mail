import { describe, it, expect } from 'vitest';
import saltHashUtils from '../../src/utils/crypto-utils';

describe('saltHashUtils', () => {
	describe('generateSalt', () => {
		it('generates a base64-encoded salt string', () => {
			const salt = saltHashUtils.generateSalt();
			expect(typeof salt).toBe('string');
			expect(salt.length).toBeGreaterThan(0);
		});

		it('generates different salts on each call', () => {
			const salt1 = saltHashUtils.generateSalt();
			const salt2 = saltHashUtils.generateSalt();
			expect(salt1).not.toBe(salt2);
		});

		it('respects custom length parameter', () => {
			const shortSalt = saltHashUtils.generateSalt(4);
			const longSalt = saltHashUtils.generateSalt(32);
			expect(shortSalt.length).toBeLessThan(longSalt.length);
		});
	});

	describe('hashPassword', () => {
		it('returns an object with salt and hash', async () => {
			const { salt, hash } = await saltHashUtils.hashPassword('myPassword');
			expect(typeof salt).toBe('string');
			expect(typeof hash).toBe('string');
			expect(salt.length).toBeGreaterThan(0);
			expect(hash.length).toBeGreaterThan(0);
		});

		it('produces different hashes for different passwords', async () => {
			const result1 = await saltHashUtils.hashPassword('password1');
			const result2 = await saltHashUtils.hashPassword('password2');
			expect(result1.hash).not.toBe(result2.hash);
		});
	});

	describe('genHashPassword', () => {
		it('produces deterministic hash for same salt+password', async () => {
			const salt = 'fixed-salt';
			const hash1 = await saltHashUtils.genHashPassword('pwd', salt);
			const hash2 = await saltHashUtils.genHashPassword('pwd', salt);
			expect(hash1).toBe(hash2);
		});

		it('produces different hash for different salt', async () => {
			const hash1 = await saltHashUtils.genHashPassword('pwd', 'salt1');
			const hash2 = await saltHashUtils.genHashPassword('pwd', 'salt2');
			expect(hash1).not.toBe(hash2);
		});
	});

	describe('verifyPassword', () => {
		it('returns true for correct password', async () => {
			const { salt, hash } = await saltHashUtils.hashPassword('secret');
			const isValid = await saltHashUtils.verifyPassword('secret', salt, hash);
			expect(isValid).toBe(true);
		});

		it('returns false for wrong password', async () => {
			const { salt, hash } = await saltHashUtils.hashPassword('secret');
			const isValid = await saltHashUtils.verifyPassword('wrong', salt, hash);
			expect(isValid).toBe(false);
		});
	});

	describe('genRandomPwd', () => {
		it('generates a password of default length 8', () => {
			const pwd = saltHashUtils.genRandomPwd();
			expect(pwd.length).toBe(8);
		});

		it('generates a password of custom length', () => {
			expect(saltHashUtils.genRandomPwd(12).length).toBe(12);
			expect(saltHashUtils.genRandomPwd(4).length).toBe(4);
		});

		it('only contains alphanumeric characters', () => {
			const pwd = saltHashUtils.genRandomPwd(100);
			expect(pwd).toMatch(/^[A-Za-z0-9]+$/);
		});

		it('generates different passwords on each call', () => {
			const pwd1 = saltHashUtils.genRandomPwd(20);
			const pwd2 = saltHashUtils.genRandomPwd(20);
			expect(pwd1).not.toBe(pwd2);
		});
	});
});
