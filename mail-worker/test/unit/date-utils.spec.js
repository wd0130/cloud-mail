import { describe, it, expect } from 'vitest';
import { formatDetailDate, toUtc } from '../../src/utils/date-uitil';

describe('date-utils', () => {
	describe('formatDetailDate', () => {
		it('formats a date string to YYYY-MM-DD HH:mm:ss', () => {
			const result = formatDetailDate('2024-01-15T10:30:00Z');
			expect(result).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
		});

		it('formats a timestamp to YYYY-MM-DD HH:mm:ss', () => {
			const result = formatDetailDate(1705312200000);
			expect(result).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
		});
	});

	describe('toUtc', () => {
		it('returns a dayjs UTC object for a given time', () => {
			const result = toUtc('2024-01-15T10:30:00Z');
			expect(result.isUTC()).toBe(true);
			expect(result.format('YYYY-MM-DD')).toBe('2024-01-15');
		});

		it('returns current UTC time when no argument provided', () => {
			const result = toUtc();
			expect(result.isUTC()).toBe(true);
		});
	});
});
