import { describe, it, expect } from 'vitest';
import constant from '../../src/const/constant';
import KvConst from '../../src/const/kv-const';
import { userConst, emailConst, settingConst, attConst, roleConst, isDel } from '../../src/const/entity-const';

describe('constant', () => {
	it('has expected token header name', () => {
		expect(constant.TOKEN_HEADER).toBe('Authorization');
	});

	it('has TOKEN_EXPIRE set to 30 days in seconds', () => {
		expect(constant.TOKEN_EXPIRE).toBe(60 * 60 * 24 * 30);
	});

	it('has attachment prefix', () => {
		expect(constant.ATTACHMENT_PREFIX).toBe('attachments/');
	});

	it('has admin role defaults', () => {
		expect(constant.ADMIN_ROLE).toEqual({
			name: 'admin',
			sendCount: 0,
			sendType: 'count',
			accountCount: 0,
		});
	});
});

describe('KvConst', () => {
	it('has expected key prefixes', () => {
		expect(KvConst.AUTH_INFO).toBe('auth-uid:');
		expect(KvConst.SETTING).toBe('setting:');
		expect(KvConst.SEND_DAY_COUNT).toBe('send_day_count:');
		expect(KvConst.ANALYSIS_ECHARTS).toBe('analysis_echarts:');
		expect(KvConst.PUBLIC_KEY).toBe('public_key:');
	});
});

describe('entity-const', () => {
	it('userConst has expected status values', () => {
		expect(userConst.status.NORMAL).toBe(0);
		expect(userConst.status.BAN).toBe(1);
	});

	it('emailConst has distinct type and status values', () => {
		expect(emailConst.type.SEND).toBe(1);
		expect(emailConst.type.RECEIVE).toBe(0);
		expect(emailConst.status.RECEIVE).toBe(0);
		expect(emailConst.status.SENT).toBe(1);
		expect(emailConst.status.BOUNCED).toBe(3);
		expect(emailConst.status.FAILED).toBe(8);
	});

	it('emailConst unread values', () => {
		expect(emailConst.unread.UNREAD).toBe(0);
		expect(emailConst.unread.READ).toBe(1);
	});

	it('settingConst register values', () => {
		expect(settingConst.register.OPEN).toBe(0);
		expect(settingConst.register.CLOSE).toBe(1);
	});

	it('attConst values', () => {
		expect(attConst.status.NORMAL).toBe(0);
		expect(attConst.status.UNUSED).toBe(1);
		expect(attConst.type.ATT).toBe(0);
		expect(attConst.type.EMBED).toBe(1);
	});

	it('roleConst sendType values', () => {
		expect(roleConst.sendType.COUNT).toBe('count');
		expect(roleConst.sendType.DAY).toBe('day');
	});

	it('isDel values', () => {
		expect(isDel.DELETE).toBe(1);
		expect(isDel.NORMAL).toBe(0);
	});
});
