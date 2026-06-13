/**
 * Shared pagination and query parameter utilities.
 * Reduces duplicated size-capping, cursor-default, and numeric coercion logic
 * across service modules.
 */
const paginationUtils = {

	/**
	 * Clamp a page size to a maximum value.
	 * @param {number|string} size - Raw size value (may be string from query params)
	 * @param {number} max - Maximum allowed size (default 50)
	 * @returns {number}
	 */
	clampSize(size, max = 50) {
		size = Number(size);
		if (isNaN(size) || size <= 0) return max;
		return size > max ? max : size;
	},

	/**
	 * Resolve a cursor-based emailId/accountId for forward/backward pagination.
	 * @param {number|string} id - Raw cursor ID from params
	 * @param {boolean} ascending - Whether pagination is in ascending order
	 * @returns {number}
	 */
	resolveCursorId(id, ascending = false) {
		id = Number(id);
		if (!id || isNaN(id)) {
			return ascending ? 0 : 9999999999;
		}
		return id;
	},

	/**
	 * Calculate offset for page-based pagination.
	 * @param {number|string} num - Page number (1-based)
	 * @param {number} size - Items per page
	 * @returns {number}
	 */
	calcOffset(num, size) {
		num = Number(num);
		if (isNaN(num) || num < 1) num = 1;
		return (num - 1) * size;
	},

	/**
	 * Parse multiple params to numbers in one call.
	 * @param {object} params - Object with string values
	 * @param {string[]} keys - Keys to convert
	 * @returns {object} New object with parsed numeric values
	 */
	parseNumbers(params, keys) {
		const result = {};
		for (const key of keys) {
			result[key] = Number(params[key]);
		}
		return result;
	}
};

export default paginationUtils;
