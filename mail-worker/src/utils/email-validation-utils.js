import verifyUtils from './verify-utils';
import emailUtils from './email-utils';
import BizError from '../error/biz-error';
import { t } from '../i18n/i18n';

/**
 * Shared email address validation logic used during registration and account creation.
 * Consolidates duplicate checks from login-service and account-service.
 */
const emailValidationUtils = {

	/**
	 * Validate an email address against common rules:
	 * - Must be a valid email format
	 * - Domain must be in the allowed list
	 * - Prefix must meet minimum length
	 * - Prefix must not contain filtered content
	 *
	 * @param {string} email - Email address to validate
	 * @param {object} options
	 * @param {string[]} options.allowedDomains - Allowed domain list (from c.env.domain)
	 * @param {number} options.minEmailPrefix - Minimum prefix length
	 * @param {string[]} options.emailPrefixFilter - Banned prefix substrings
	 */
	validateEmail(email, { allowedDomains, minEmailPrefix, emailPrefixFilter }) {
		if (!email) {
			throw new BizError(t('emptyEmail'));
		}

		if (!verifyUtils.isEmail(email)) {
			throw new BizError(t('notEmail'));
		}

		if (!allowedDomains.includes(emailUtils.getDomain(email))) {
			throw new BizError(t('notExistDomain'));
		}

		if (emailUtils.getName(email).length < minEmailPrefix) {
			throw new BizError(t('minEmailPrefix', { msg: minEmailPrefix }));
		}

		if (emailPrefixFilter.some(content => emailUtils.getName(email).includes(content))) {
			throw new BizError(t('banEmailPrefix'));
		}
	}
};

export default emailValidationUtils;
