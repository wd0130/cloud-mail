import { describe, it, expect } from 'vitest';
import emailUtils from '../../src/utils/email-utils';

describe('emailUtils', () => {
	describe('getDomain', () => {
		it('extracts domain from valid email', () => {
			expect(emailUtils.getDomain('user@example.com')).toBe('example.com');
			expect(emailUtils.getDomain('test@sub.domain.org')).toBe('sub.domain.org');
		});

		it('returns empty string for invalid input', () => {
			expect(emailUtils.getDomain('no-at-sign')).toBe('');
			expect(emailUtils.getDomain('')).toBe('');
			expect(emailUtils.getDomain(null)).toBe('');
			expect(emailUtils.getDomain(undefined)).toBe('');
			expect(emailUtils.getDomain(123)).toBe('');
		});
	});

	describe('getName', () => {
		it('extracts local part from valid email', () => {
			expect(emailUtils.getName('user@example.com')).toBe('user');
			expect(emailUtils.getName('first.last@domain.com')).toBe('first.last');
		});

		it('trims whitespace', () => {
			expect(emailUtils.getName('  user@example.com  ')).toBe('user');
		});

		it('returns empty string for invalid input', () => {
			expect(emailUtils.getName('no-at')).toBe('');
			expect(emailUtils.getName(null)).toBe('');
			expect(emailUtils.getName(undefined)).toBe('');
			expect(emailUtils.getName(42)).toBe('');
		});
	});

	describe('formatText', () => {
		it('returns empty string for falsy input', () => {
			expect(emailUtils.formatText('')).toBe('');
			expect(emailUtils.formatText(null)).toBe('');
			expect(emailUtils.formatText(undefined)).toBe('');
		});

		it('collapses whitespace within lines', () => {
			expect(emailUtils.formatText('hello   world')).toBe('hello world');
		});

		it('collapses 3+ consecutive newlines to a single newline', () => {
			expect(emailUtils.formatText('a\n\n\n\nb')).toBe('a\nb');
		});

		it('removes zero-width and special Unicode characters', () => {
			expect(emailUtils.formatText('hello\u200Bworld')).toBe('helloworld');
			expect(emailUtils.formatText('test\u00A0value')).toBe('testvalue');
		});

		it('trims leading and trailing whitespace', () => {
			expect(emailUtils.formatText('  hello  ')).toBe('hello');
		});
	});

	describe('htmlToText', () => {
		it('returns empty string for falsy input', () => {
			expect(emailUtils.htmlToText('')).toBe('');
			expect(emailUtils.htmlToText(null)).toBe('');
		});

		it('extracts text from simple HTML', () => {
			const text = emailUtils.htmlToText('<p>Hello World</p>');
			expect(text).toContain('Hello World');
		});

		it('removes script and style elements', () => {
			const html = '<style>body{color:red}</style><script>alert(1)</script><p>Content</p>';
			const text = emailUtils.htmlToText(html);
			expect(text).not.toContain('color:red');
			expect(text).not.toContain('alert');
			expect(text).toContain('Content');
		});

		it('handles full HTML documents with body tag', () => {
			const html = '<!DOCTYPE html><html><body><h1>Title</h1><p>Body text</p></body></html>';
			const text = emailUtils.htmlToText(html);
			expect(text).toContain('Title');
			expect(text).toContain('Body text');
		});
	});
});
