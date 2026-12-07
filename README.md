# korean-phone-validator — 전화번호 유효성·스팸 확인 (Korean phone number validation and spam check)

[![npm](https://img.shields.io/npm/v/korean-phone-validator.svg)](https://www.npmjs.com/package/korean-phone-validator) [![license](https://img.shields.io/npm/l/korean-phone-validator.svg)](LICENSE)

**전화번호 유효성과 스팸 신고 여부를 확인하는 Node.js 라이브러리.** Validate Korean phone numbers and check spam reports.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-phone-validator)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-phone-validator
```

```js
const { checkPhoneValid } = require('korean-phone-validator');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await checkPhoneValid({ number: 'sample-number' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-phone-validator)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await checkPhoneValid({ number: 'sample-number' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `checkPhoneValid()` | 전화번호 유효성 확인 | 40P |
| `checkSpamNumber()` | 스팸 번호 확인 | 20P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `checkPhoneValid(input, options?)` — 전화번호 유효성 확인

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `number` | string | 필수 | 검사할 전화번호 하나입니다. 국내 번호는 숫자만(예: 01012345678) 보내면 대한민국 번호로 검사합니다. 해외 번호는 +국가번호로 시작하게 보냅니다(예: +14155550123). |

응답 예시:

```json
{
  "data": {
    "국제번호": "+821012345678",
    "지역번호": "010-1234-5678",
    "유효성": true,
    "국가": "South Korea",
    "지역": "South Korea",
    "국가코드": "KR",
    "모바일여부": true,
    "회선유형": "mobile",
    "hlr": {
      "활성회선여부": true,
      "개통상태": "개통",
      "상태코드": "ok",
      "HLR유효": true,
      "번호유효": true,
      "모바일여부": true,
      "번호이동여부": null,
      "로밍여부": null,
      "현재통신사": "KT",
      "원통신사": null,
      "이동통신사": null,
      "회선유형": "mobile",
      "위치": "South Korea",
      "국가": "South Korea",
      "국가코드": "KR",
      "국제번호": "+821012345678",
      "지역번호": "010-1234-5678",
      "도달가능성": "active",
      "MCC": "450",
      "MNC": "08"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 950,
    "pl_id": 409
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 424 | - | HLR 조회에 실패했습니다. |
| 424 | - | HLR 서비스는 대량 이용 시 사전 문의가 필요합니다. 문의를 남겨주세요. |

### `checkSpamNumber(input, options?)` — 스팸 번호 확인

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `number` | string | 필수 | 조회할 국내 전화번호입니다. 하이픈 없이 숫자만 보냅니다. 예: 01012345678, 0212345678 |

응답 예시:

```json
{
  "data": {
    "number": "01012345678",
    "spam": "보이스피싱",
    "spam_count": "1000+",
    "registed_date": "2024-06-18",
    "cyber_crime": "최근 3개월 내 3건 이상 접수된 민원이 없습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 281,
    "pl_id": 409
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 424 | - | 검색에 실패했습니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-phone-validator) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떤 번호를 확인할 수 있나요?**

휴대폰과 일반 전화번호를 숫자만 넘기면 됩니다.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

**먼저 요금 없이 확인할 수 있나요?**

`{ test: true }` 옵션으로 요금 없는 고정 응답을 받아 연동을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-name-rrn-verify | [npm](https://www.npmjs.com/package/korean-name-rrn-verify) | [GitHub](https://github.com/lead788/korean-name-rrn-verify) |

## 링크

- [개발가이드](https://apick.app/dev_guide/check_phone_valid?utm_source=github&utm_medium=lib&utm_campaign=korean-phone-validator)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-phone-validator)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
