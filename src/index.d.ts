export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CheckPhoneValidInput {
	/** 검사할 전화번호 하나입니다. 국내 번호는 숫자만(예: 01012345678) 보내면 대한민국 번호로 검사합니다. 해외 번호는 +국가번호로 시작하게 보냅니다(예: +14155550123). */
	number: string;
}
/** 전화번호 유효성 확인 */
export function checkPhoneValid(input: CheckPhoneValidInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CheckSpamNumberInput {
	/** 조회할 국내 전화번호입니다. 하이픈 없이 숫자만 보냅니다. 예: 01012345678, 0212345678 */
	number: string;
}
/** 스팸 번호 확인 */
export function checkSpamNumber(input: CheckSpamNumberInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	checkPhoneValid(input: CheckPhoneValidInput, options?: ApickOptions): Promise<ApickResponse>;
	checkSpamNumber(input: CheckSpamNumberInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof checkPhoneValid;
export default main;
