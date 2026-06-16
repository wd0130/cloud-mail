import { describe, it, expect } from 'vitest';
import emailMsgTemplate from '../../src/template/email-msg';

describe('emailMsgTemplate', () => {
	const baseEmail = {
		subject: 'Test Subject',
		name: 'John Doe',
		sendEmail: 'john@example.com',
		toEmail: 'recipient@example.com',
		text: 'Hello, this is a test email body.',
		content: '<p>Hello, this is a test email body.</p>',
	};

	it('renders subject in bold', () => {
		const result = emailMsgTemplate(baseEmail, 'hide', 'hide', 'hide');
		expect(result).toContain('<b>Test Subject</b>');
	});

	it('shows sender name only when tgMsgFrom is "only-name"', () => {
		const result = emailMsgTemplate(baseEmail, 'hide', 'only-name', 'hide');
		expect(result).toContain('John Doe');
		expect(result).not.toContain('john@example.com');
	});

	it('shows sender name and email when tgMsgFrom is "show"', () => {
		const result = emailMsgTemplate(baseEmail, 'hide', 'show', 'hide');
		expect(result).toContain('John Doe');
		expect(result).toContain('john@example.com');
	});

	it('hides sender when tgMsgFrom is "hide"', () => {
		const result = emailMsgTemplate(baseEmail, 'hide', 'hide', 'hide');
		expect(result).not.toContain('From');
	});

	it('shows recipient when tgMsgTo is "show"', () => {
		const result = emailMsgTemplate(baseEmail, 'show', 'show', 'hide');
		expect(result).toContain('recipient@example.com');
	});

	it('shows text body when tgMsgText is "show"', () => {
		const result = emailMsgTemplate(baseEmail, 'hide', 'hide', 'show');
		expect(result).toContain('Hello, this is a test email body.');
	});

	it('hides text body when tgMsgText is "hide"', () => {
		const result = emailMsgTemplate(baseEmail, 'hide', 'hide', 'hide');
		expect(result).not.toContain('Hello, this is a test email body.');
	});

	it('escapes HTML special characters in subject', () => {
		const email = { ...baseEmail, subject: '<script>alert("xss")</script>' };
		const result = emailMsgTemplate(email, 'hide', 'hide', 'hide');
		expect(result).not.toContain('<script>');
		expect(result).toContain('&lt;script&gt;');
	});

	it('truncates long text to stay within Telegram limits', () => {
		const longText = 'A'.repeat(5000);
		const email = { ...baseEmail, text: longText };
		const result = emailMsgTemplate(email, 'hide', 'hide', 'show');
		expect(result.length).toBeLessThanOrEqual(4000);
	});

	it('handles missing email fields gracefully', () => {
		const email = {};
		const result = emailMsgTemplate(email, 'show', 'show', 'show');
		expect(result).toContain('<b></b>');
	});
});
