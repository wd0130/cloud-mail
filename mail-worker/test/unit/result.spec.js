import { describe, it, expect } from 'vitest';
import result from '../../src/model/result';

describe('result', () => {
	describe('ok', () => {
		it('returns success with data', () => {
			const res = result.ok({ id: 1, name: 'test' });
			expect(res).toEqual({ code: 200, message: 'success', data: { id: 1, name: 'test' } });
		});

		it('returns success with null when no data provided', () => {
			expect(result.ok()).toEqual({ code: 200, message: 'success', data: null });
			expect(result.ok(null)).toEqual({ code: 200, message: 'success', data: null });
			expect(result.ok(undefined)).toEqual({ code: 200, message: 'success', data: null });
		});

		it('returns success with array data', () => {
			const res = result.ok([1, 2, 3]);
			expect(res.data).toEqual([1, 2, 3]);
			expect(res.code).toBe(200);
		});

		it('returns success with string data', () => {
			const res = result.ok('hello');
			expect(res.data).toBe('hello');
		});
	});

	describe('fail', () => {
		it('returns error with default code 500', () => {
			const res = result.fail('something went wrong');
			expect(res).toEqual({ code: 500, message: 'something went wrong' });
		});

		it('returns error with custom code', () => {
			const res = result.fail('not found', 404);
			expect(res).toEqual({ code: 404, message: 'not found' });
		});

		it('returns error with custom business code', () => {
			const res = result.fail('unauthorized', 401);
			expect(res.code).toBe(401);
			expect(res.message).toBe('unauthorized');
		});
	});
});
