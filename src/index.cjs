'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	checkPhoneValid: { path: "/rest/check_phone_valid", method: "POST" },
	checkSpamNumber: { path: "/rest/check_spam_number", method: "POST" },
};

/** 전화번호 유효성 확인 */
function checkPhoneValid(input, options) {
	return request(OPS.checkPhoneValid, input, options);
}

/** 스팸 번호 확인 */
function checkSpamNumber(input, options) {
	return request(OPS.checkSpamNumber, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		checkPhoneValid: bind(checkPhoneValid),
		checkSpamNumber: bind(checkSpamNumber),
	};
}

module.exports = checkPhoneValid;
module.exports.default = checkPhoneValid;
Object.assign(module.exports, { checkPhoneValid, checkSpamNumber, createClient, ApickError });
