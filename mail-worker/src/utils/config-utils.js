/**
 * Shared configuration parsing utilities.
 * Eliminates repetitive truthy/falsy string-to-boolean coercion
 * found across setting-service and other modules.
 */
const configUtils = {

	/**
	 * Parse environment variable to boolean with a specified default.
	 * Handles string 'true'/'false', actual booleans, and undefined/null.
	 *
	 * @param {*} value - Raw env variable value
	 * @param {boolean} defaultValue - Value when input is undefined/null
	 * @returns {boolean}
	 */
	toBoolean(value, defaultValue = false) {
		if (value === true || value === 'true') return true;
		if (value === false || value === 'false') return false;
		return defaultValue;
	},

	/**
	 * Mask a sensitive string for display, showing only the first N characters.
	 * @param {string|null} value - The sensitive string
	 * @param {number} visibleChars - Number of visible characters (default 6)
	 * @returns {string|null}
	 */
	maskSecret(value, visibleChars = 6) {
		if (!value) return null;
		return `${value.slice(0, visibleChars)}******`;
	}
};

export default configUtils;
