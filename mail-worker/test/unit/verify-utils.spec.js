import { describe, it, expect } from 'vitest';
import verifyUtils from '../../src/utils/verify-utils';

describe('verifyUtils', () => {
	describe('isEmail', () => {
		it('accepts valid email addresses', () => {
			expect(verifyUtils.isEmail('user@example.com')).toBe(true);
			expect(verifyUtils.isEmail('test.user@domain.co.uk')).toBe(true);
			expect(verifyUtils.isEmail('a+b@foo.org')).toBe(true);
			expect(verifyUtils.isEmail('name@sub.domain.com')).toBe(true);
		});

		it('rejects invalid email addresses', () => {
			expect(verifyUtils.isEmail('')).toBe(false);
			expect(verifyUtils.isEmail('plaintext')).toBe(false);
			expect(verifyUtils.isEmail('@domain.com')).toBe(false);
			expect(verifyUtils.isEmail('user@')).toBe(false);
			expect(verifyUtils.isEmail('user@.com')).toBe(false);
			expect(verifyUtils.isEmail('user@domain')).toBe(false);
		});
	});

	describe('isDomain', () => {
		it('accepts valid domains', () => {
			expect(verifyUtils.isDomain('example.com')).toBe(true);
			expect(verifyUtils.isDomain('sub.domain.co.uk')).toBe(true);
			expect(verifyUtils.isDomain('my-site.org')).toBe(true);
		});

		it('rejects invalid domains', () => {
			expect(verifyUtils.isDomain('')).toBe(false);
			expect(verifyUtils.isDomain('http://example.com')).toBe(false);
			expect(verifyUtils.isDomain('just-a-word')).toBe(false);
			expect(verifyUtils.isDomain('.com')).toBe(false);
		});
	});
});
