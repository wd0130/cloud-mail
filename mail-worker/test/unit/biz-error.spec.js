import { describe, it, expect } from 'vitest';
import BizError from '../../src/error/biz-error';

describe('BizError', () => {
	it('creates error with message and default code 501', () => {
		const err = new BizError('something failed');
		expect(err.message).toBe('something failed');
		expect(err.code).toBe(501);
		expect(err.name).toBe('BizError');
	});

	it('creates error with custom code', () => {
		const err = new BizError('forbidden', 403);
		expect(err.message).toBe('forbidden');
		expect(err.code).toBe(403);
	});

	it('is an instance of Error', () => {
		const err = new BizError('test');
		expect(err).toBeInstanceOf(Error);
		expect(err).toBeInstanceOf(BizError);
	});

	it('has a proper stack trace', () => {
		const err = new BizError('stack test');
		expect(err.stack).toBeDefined();
		expect(err.stack).toContain('stack test');
	});
});
