import { describe, it, expect } from 'vitest';
import domainUtils from '../../src/utils/domain-uitls';

describe('domainUtils', () => {
	describe('toOssDomain', () => {
		it('returns null for falsy input', () => {
			expect(domainUtils.toOssDomain(null)).toBeNull();
			expect(domainUtils.toOssDomain('')).toBeNull();
			expect(domainUtils.toOssDomain(undefined)).toBeNull();
		});

		it('prepends https:// when missing', () => {
			expect(domainUtils.toOssDomain('example.com')).toBe('https://example.com');
			expect(domainUtils.toOssDomain('cdn.example.com')).toBe('https://cdn.example.com');
		});

		it('keeps existing http/https prefix', () => {
			expect(domainUtils.toOssDomain('https://example.com')).toBe('https://example.com');
			expect(domainUtils.toOssDomain('http://example.com')).toBe('http://example.com');
		});

		it('strips trailing slash', () => {
			expect(domainUtils.toOssDomain('https://example.com/')).toBe('https://example.com');
		});

		it('handles domain without protocol and with trailing slash', () => {
			expect(domainUtils.toOssDomain('example.com/')).toBe('https://example.com/');
		});
	});
});
