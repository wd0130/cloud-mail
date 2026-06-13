import { describe, it, expect } from 'vitest';
import { sleep } from '../../src/utils/time-utils';

describe('time-utils', () => {
	describe('sleep', () => {
		it('returns a promise that resolves after the given ms', async () => {
			const start = Date.now();
			await sleep(50);
			const elapsed = Date.now() - start;
			expect(elapsed).toBeGreaterThanOrEqual(40);
		});

		it('resolves to undefined', async () => {
			const result = await sleep(1);
			expect(result).toBeUndefined();
		});
	});
});
