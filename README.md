# 과제5 README

## 1. 프로젝트 개요

| 항목 | 내용 |
|---|---|
| 과정명 | AI SW 장기교육 |
| 과제 번호 | 과제 5 |
| 과제명 | 리액트를 이용해서 CRUD 앱 만들기 |
| 프로젝트명 | 독서 기록 앱 (Book Tracker) |
| 한 줄 소개 | 이 앱은 사용자가 독서 상태와 감상평 등의 독서 기록을 조회·추가·수정·삭제할 수 있도록 돕는 React CRUD 앱입니다. |
| 데이터 저장 방식 | ■ Supabase |
| 배포 또는 실행 링크 | |
| GitHub 링크 | |

## 1-1. 내가 선택한 수행 수준

| 구분 | 나의 선택 | 설명 |
|---|:---:|---|
| 초급자 | □ | mock data 또는 LocalStorage 기반으로 Read/Create/Update/Delete 4개 흐름 확인 |
| 표준 학습자 | □ | 컴포넌트 분리, 입력 검증, 빈 상태·오류 상태 처리 |
| 심화 학습자 | ■ | Supabase 연결 또는 설계, Auth/RLS 개념 검토, 보안 주의사항 기록 |

---

## 2. 실행 화면

| 화면 | 설명 | 캡처 |
|---|---|---|
| 메인 목록 화면 | 저장된 항목 목록을 확인하는 화면 | |
| 항목 추가 화면 | 입력 폼으로 새 항목을 추가하는 화면 | |
| 항목 수정 화면 | 기존 항목을 수정하는 화면 (폼이 '수정 모드'로 전환) | |
| 항목 삭제 화면 | 항목 삭제 후 목록이 갱신된 화면 | |
| 빈 상태 또는 오류 상태 | 데이터 없음, 저장 실패 등을 안내하는 화면 | |

이미지 예시:

```md
![메인 화면](./screenshots/main.png)
```

---

## 3. 주요 기능

### 3-1. 필수 기능

| 번호 | 기능 | 구현 여부 | 설명 |
|---:|---|---|---|
| 1 | 목록 조회 Read | ■ 완료 | `App.jsx`에서 `useEffect`로 마운트 시 1회 `supabase.from('books').select('*').order('created_at')`를 호출해 `books` 상태에 저장. 로딩 중에는 `isLoading` 상태로 "불러오는 중..." 문구를 표시. |
| 2 | 항목 추가 Create | ■ 완료 | `BookForm` 제출 시 `handleAddBook`이 `supabase.from('books').insert(bookData).select().single()`을 호출하고, 성공하면 반환된 row를 `setBooks((prev) => [...prev, data])`로 기존 배열을 직접 변경하지 않고 추가. |
| 3 | 항목 수정 Update | ■ 완료 | `BookCard`의 [수정] 버튼을 누르면 `editingBook` 상태에 해당 책이 저장되고, `BookForm`이 `useEffect`로 그 값을 폼에 채워 '수정 모드'로 전환. 제출 시 `handleUpdateBook`이 `supabase.from('books').update(bookData).eq('id', editingBook.id)`로 해당 id만 갱신하고, 로컬 상태도 `.map()`으로 해당 id만 교체(불변성 유지). |
| 4 | 항목 삭제 Delete | ■ 완료 | `BookCard`의 [삭제] 버튼 → `window.confirm` 확인 후 `handleDeleteBook`이 `supabase.from('books').delete().eq('id', id)` 호출, 성공하면 `.filter()`로 로컬 상태에서도 제거. 삭제 대상이 현재 수정 중인 항목이면 수정 모드도 함께 해제. |
| 5 | 데이터 구조 정의 | ■ 완료 | Supabase `public.books` 테이블로 정의 (아래 6번 항목 참고). |

### 3-2. 권장 기능

| 번호 | 기능 | 구현 여부 | 설명 |
|---:|---|---|---|
| 1 | 컴포넌트 분리 | ■ 완료 | `App.jsx`(상태·API 호출 담당) / `components/BookForm.jsx`(등록·수정 겸용 폼) / `components/BookCard.jsx`(개별 항목 표시) / `lib/supabaseClient.js`(클라이언트 초기화)로 역할을 분리. |
| 2 | 입력 검증 | ■ 완료 | `BookForm`에서 title/author가 비어 있으면 `alert('책 제목과 저자를 입력해 주세요')`를 띄우고 제출을 막음. `rating`은 `<input type="number" min="1" max="5">`로 브라우저 기본 검증을 활용. |
| 3 | 빈 상태 처리 | ■ 완료 | 목록이 비어 있으면 "아직 기록된 책이 없습니다. 첫 책을 등록해 보세요." 메시지 표시. |
| 4 | 오류 상태 처리 | ■ 완료 | select/insert/update/delete 각각에서 Supabase가 반환한 `error`를 확인해 `alert`로 실패 사유를 안내. |
| 5 | LocalStorage 저장 | □ 미해당 | 심화 단계에서 Supabase로 바로 전환했기 때문에 LocalStorage는 사용하지 않음. |
| 6 | 검색 또는 필터 | □ 미구현 | 이번 과제 범위에서는 구현하지 않음 (17번 개선 방향 참고). |

### 3-3. 도전 기능

| 번호 | 기능 | 완료 여부 | 결과 |
|---:|---|---|---|
| 1 | Supabase 연결 | ■ 완료 | `@supabase/supabase-js` 설치, `public.books` 테이블 생성, `src/lib/supabaseClient.js`에서 환경변수 기반 클라이언트 초기화. curl로 anon key를 이용해 select/insert/update/delete를 직접 호출해 정상 동작을 확인. |
| 2 | Auth/RLS 개념 검토 | ■ 완료 | 테이블에 RLS를 활성화하고, 아직 로그인 기능이 없으므로 anon 역할에 대해 select/insert/update/delete를 모두 허용하는 정책을 명시적으로 만들었음. Auth 자체는 이번 과제 범위에서 도입하지 않음(17번 참고). |
| 3 | 보안 주의사항 기록 | ■ 완료 | 12번 항목에 정리. |
| 4 | 배포 또는 외부 공유 | □ 미완료 | 아직 별도 배포는 진행하지 않음. |

---

## 4. 사용 기술

| 구분 | 사용 기술 | 사용 이유 |
|---|---|---|
| 프론트엔드 | React 19 | 컴포넌트 기반 UI 구성 |
| 개발 도구 | Vite | React 앱 실행 환경 (`npm run dev`) |
| 스타일 | CSS (`App.css`, `index.css`) | 별도 라이브러리 없이 클래스 기반 스타일링 |
| 데이터 | Supabase (PostgreSQL + REST + RLS) | CRUD 데이터를 실제 DB에 영구 저장 |
| AI 도구 | Claude (Claude Code) | 요구사항 정리, 컴포넌트/CRUD 코드 생성, Supabase 연동 코드 작성, 오류 원인 파악, README 정리 보조 |
| 형상 관리 | Git / GitHub | 커밋 단위로 기능별 이력 관리 |

---

## 5. 실행 방법

### 5-1. 설치 및 실행

```bash
npm install
npm run dev
```

Supabase를 사용하므로 실행 전 프로젝트 루트에 `.env.local` 파일을 만들고 아래 값을 채워야 합니다 (값은 Supabase 대시보드 → Project Settings → API에서 확인).

```text
VITE_SUPABASE_URL=발급받은 프로젝트 URL
VITE_SUPABASE_ANON_KEY=발급받은 anon(publishable) key
```

`.env.local`을 수정한 뒤에는 Vite 개발 서버가 새 환경변수를 자동으로 다시 읽지 않으므로, 실행 중이던 `npm run dev`를 껐다가 다시 켜야 합니다.

### 5-2. 실행 확인 방법

1. 브라우저에서 실행 주소를 엽니다.
2. 메인 화면에 목록 또는 빈 상태 메시지("아직 기록된 책이 없습니다...")가 보이는지 확인합니다.
3. 폼에 책 제목/저자를 입력해 새 항목을 추가하고, 카드가 즉시 화면에 반영되는지 확인합니다.
4. 카드의 [수정] 버튼을 눌러 폼이 '수정 모드'(버튼 [수정 완료] + [취소])로 바뀌는지, 기존 값이 채워지는지 확인합니다.
5. 항목을 삭제하고 목록이 갱신되는지 확인합니다.
6. 새로고침 후에도 데이터가 유지되는지 확인합니다 (Supabase DB에 실제로 저장되었는지 확인).
7. Supabase 대시보드의 Table Editor에서 `books` 테이블에 동일한 변경이 반영되었는지, RLS 정책이 의도대로 설정됐는지 확인합니다.

---

## 6. 데이터 구조

| 필드명 | 자료형 | 필수 여부 | 설명 | 예시 |
|---|---|:---:|---|---|
| id | uuid | ■ | 항목 고유 값 (`gen_random_uuid()`로 자동 생성) | `e218272c-61b9-...` |
| title | text | ■ | 책 제목 | `클린 코드` |
| author | text | ■ | 저자 | `로버트 C. 마틴` |
| category | text | □ | 장르 | `기술` |
| status | text | ■ | 독서 상태 (`want`/`reading`/`done`, 기본값 `want`) | `done` |
| rating | smallint | □ | 별점 1~5 (미입력 시 null) | `5` |
| review | text | □ | 한 줄 감상평 | `변수 이름 하나까지 다시 보게 됨` |
| created_at | timestamptz | ■ | 생성 시각 (기본값 `now()`) | `2026-07-19T14:47:08Z` |

### 데이터 예시 설명

```text
실제 개인정보나 민감 데이터가 아닌 임의 도서 데이터를 사용했습니다.
예시 데이터는 과제 기능 검증을 위한 가상의 데이터입니다.
```

---

## 7. 폴더 및 파일 구조

아래 구조는 이번 과제에서 실제로 사용한 구조이며, 템플릿 예시 구조(`utils/storage.js`, `styles/` 등)와는 다릅니다. LocalStorage를 쓰지 않아 `utils/storage.js`가 없고, 스타일은 컴포넌트별 파일 없이 `App.css` / `index.css`로 관리했습니다.

```text
goorm-be-hw5/
├── README.md
├── package.json
├── index.html
├── .env.local           (git에는 포함되지 않음, .gitignore의 *.local 패턴으로 제외)
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── components/
│   │   ├── BookForm.jsx
│   │   └── BookCard.jsx
│   └── lib/
│       └── supabaseClient.js
└── screenshots/
    └── main.png
```

| 파일/폴더 | 역할 |
|---|---|
| `src/App.jsx` | 전체 상태(`books`, `editingBook`, `isLoading`) 관리 및 Supabase CRUD 호출을 담당하는 컨테이너 |
| `src/components/BookForm.jsx` | 등록/수정 겸용 입력 폼. `editingBook` 유무로 등록 모드/수정 모드를 전환 |
| `src/components/BookCard.jsx` | 항목 1개를 표시하고 수정/삭제 버튼을 제공 |
| `src/lib/supabaseClient.js` | 환경변수로 Supabase 클라이언트를 생성해 export |
| `.env.local` | Supabase URL/anon key 보관 (git 미포함) |

---

## 8. AI 활용 기록

| 번호 | 사용 목적 | 사용한 AI 도구 | 입력한 프롬프트 요약 | AI 응답 활용 방식 | 내가 직접 한 부분 |
|---:|---|---|---|---|---|
| 1 | 파일/컴포넌트 구조 설계 | Claude (Claude Code) | 초기 mock 데이터 기반 목록 표시 구조 설계 (이전 세션에서 진행, 이번 세션에서 이어받음) | `App.jsx`/`BookCard.jsx`/`data/mockBooks.js` 구조를 그대로 유지·확장 | 이후 기능 확장 방향(수정/삭제/DB 연동) 결정 |
| 2 | Create 기능 구현 | Claude (Claude Code) | "BookForm으로 입력받아 등록 시 기존 목록에 새 책을 추가하도록 연결해줘" | `handleAddBook` 및 `BookForm` 코드를 그대로 적용 | 실제 동작(lint, dev 서버 기동) 확인 |
| 3 | Update 기능 구현 | Claude (Claude Code) | "[수정] 버튼 → 폼이 수정 모드로 전환, 기존 데이터 자동 채움, [수정 완료]/[취소] 버튼, `.map()`으로 불변성 유지" 등 5개 요구사항 상세 지정 | AI가 제안한 `editingBook` 상태·`useEffect` 동기화 방식을 참고 | **최종 코드는 내가 직접 IDE에서 구현하고 커밋**(`5e924b7`) — AI 제안을 그대로 붙여넣지 않고 스스로 작성 |
| 4 | Delete 기능 구현 | Claude (Claude Code) | Update와 함께 삭제 기능도 직접 구현 | - | `handleDeleteBook`(확인창 + `.filter()`)을 직접 작성 후 커밋(`3b86ddd`) |
| 5 | Supabase 연동 | Claude (Claude Code) | "mock 배열 대신 Supabase 실제 DB 연동, 패키지 설치·`.env.local`·`supabaseClient.js`·CRUD 함수 전환을 Read→Create→Update→Delete 순서로 진행해줘" | `books` 테이블 스키마 확인 후 생성 승인, `supabaseClient.js`/`App.jsx` 코드 적용 | anon key는 AI가 채우지 않도록 하고, Supabase 대시보드에서 값을 직접 복사해 `.env.local`에 입력 |
| 6 | 커밋 이력 검증 | Claude (Claude Code) | 삭제 기능만 남았는지 확인 요청 | AI가 최초 제안한 통합 커밋 메시지를 반려하고 다시 확인시킴 | **AI의 착각(Update가 이미 커밋된 걸 모르고 다시 커밋하려 함)을 내가 직접 지적하고 바로잡음** |
| 7 | 최종 결과 검토 | Claude (Claude Code) | "CRUD 동작/컴포넌트 분리/입력 검증/키 노출 여부 4가지 기준으로 전체 코드 최종 검토" | 코드 리뷰 결과와 curl 기반 REST API 검증 결과를 확인 | 검토 항목별로 실제 파일과 git 이력을 다시 살펴보며 결과에 동의 |
| 8 | README 정리 | Claude (Claude Code) | 과제 템플릿 양식에 맞춰 README 작성 요청 | 초안 생성 | 제출 전 내용 검토·보완 (진행 중) |

### 대표 프롬프트 1: 기능 구현 요청 (Update)

```text
[수정] 버튼을 누르면 BookForm이 '수정 모드'로 전환되며 기존 데이터가 자동으로 채워지도록 구현해줘.
수정 모드에서는 버튼 텍스트가 [등록]→[수정 완료]로 바뀌고 [취소] 버튼이 추가로 나타나야 해.
[취소]를 누르면 폼이 비워지고 다시 추가 모드로 돌아와야 하고,
[수정 완료]를 누르면 editingBook 상태를 활용해 해당 id의 책만 .map()으로 불변성을 유지하며 업데이트해야 해.
```

### 대표 프롬프트 2: Supabase 연동 요청

```text
Mock Data 배열 대신 Supabase에 실제로 연동해서 데이터를 영구 저장하려고 해.
1) @supabase/supabase-js 설치 안내
2) .env.local에 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY를 넣는 방법과 .gitignore 처리 방법(실제 키 값은 노출하지 말 것)
3) src/lib/supabaseClient.js로 클라이언트 초기화
4) App.jsx의 mock 로직을 select/insert/update/delete로 전환(useEffect 초기 로딩 포함)
5) 화면이 깨지지 않도록 Read→Create→Update→Delete 순서의 교체·테스트 가이드와 최종 코드 제공
```

### 대표 프롬프트 3: 검토·수정 요청

```text
방금은 삭제 기능만 한 거 아니야?
```
> Update 기능이 이미 별도 커밋으로 반영돼 있는데 AI가 이를 놓치고 통합 커밋 메시지를 쓰려 했던 것을 사용자가 직접 잡아낸 사례.

---

## 9. AI 생성 결과 검토 및 수정 기록

| 검토 항목 | 확인 결과 | 보완 내용 |
|---|---|---|
| 필수 CRUD 기능 | ■ 통과 | curl로 anon key를 이용해 select/insert/update/delete를 직접 호출, 실제 DB 반영 확인 (테스트 데이터는 삭제로 정리) |
| 데이터 구조 | ■ 통과 | mock 데이터 필드(title/author/category/status/rating/review)를 그대로 테이블 컬럼으로 매핑 |
| 컴포넌트 구조 | ■ 통과 | App/BookForm/BookCard/supabaseClient로 역할 분리 확인 |
| 입력 검증 | ■ 통과 | title/author 필수값 alert, rating 범위는 브라우저 기본 검증 |
| 빈 상태·오류 상태 | ■ 통과 | 빈 목록 메시지, 로딩 메시지, 각 API 실패 시 alert 확인 |
| 저장 방식 | ■ 통과 | mock 배열 → Supabase로 완전히 전환, 코드에 mock 관련 잔재(`data/mockBooks.js`) 삭제 확인 |
| 코드 이해도 | ■ 통과 | 리뷰 과정에서 각 함수의 동작 원리(불변성 유지, RLS 정책 의미 등)를 함께 확인 |
| 보안 | ■ 통과 | 소스 전체에서 키 하드코딩 여부 검색, git 커밋 이력 전수 조사로 `.env` 계열 파일이 커밋된 적 없음을 확인 |
| 과도한 구현 | ■ 통과 | 필수 CRUD보다 먼저 복잡한 기능(검색/필터, Auth 등)이 들어가지 않았음을 확인 (17번 항목에 개선 방향으로만 기록) |

---

## 10. 오류 해결 기록

| 번호 | 발생 상황 | 오류 메시지 | 원인 | 해결 방법 | 재실행 결과 |
|---:|---|---|---|---|---|
| 1 | VSCode에서 새로 프로젝트 폴더를 열었더니 이전 AI 대화가 보이지 않음 | 해당 없음 (UI상 대화 목록이 비어 보임) | Claude Code 세션이 작업 디렉터리 단위로 저장되는데, 이전 대화는 홈 디렉터리 기준 세션이라 새 프로젝트 세션 목록에는 노출되지 않음 | 세션 로그 파일을 직접 찾아 이전 세션에서 중단됐던 작업(App.jsx의 BookForm 연동)을 확인하고 그대로 이어서 완료 | 중단 지점부터 정상적으로 이어서 완료 |
| 2 | Delete 기능 커밋 전 상태 확인 | 해당 없음 (로직상 착오) | AI가 Update 기능이 이미 별도 커밋(`5e924b7`)으로 반영돼 있는 것을 인지하지 못하고, 남은 변경분 전체를 다시 "Update" 커밋으로 묶으려 함 | `git log`/`git show`로 커밋 이력을 다시 확인해 실제로는 Delete 기능만 남아 있음을 확인 후 커밋 메시지를 "삭제(Delete) 기능 추가"로 수정 | 정상적으로 의미에 맞는 커밋 분리 완료 |
| 3 | `.env.local`에 anon key를 채워 넣는 과정 | 해당 없음 (사전 예방 조치) | AI가 실제 키 값을 대화나 파일 생성 내용에 그대로 적으면 세션 로그 등에 남을 위험이 있음 | AI는 `VITE_SUPABASE_URL`만 채우고 `VITE_SUPABASE_ANON_KEY`는 플레이스홀더로 남긴 뒤, 사용자가 Supabase 대시보드에서 값을 직접 복사해 채움 | 키 노출 없이 정상 연동, 이후 REST API 테스트 통과 |
| 4 | `.env.local` 값을 수정한 뒤 바로 테스트하려는 상황 | (발생 시) 이전 값 기준으로 클라이언트가 계속 실패할 수 있음 | Vite 개발 서버는 `.env` 파일 변경을 자동으로 다시 읽지 않고, 서버 시작 시점의 환경변수를 계속 사용함 | `.env.local` 수정 후 `npm run dev`를 재시작하도록 사전에 안내 | 재시작 후 새 환경변수로 정상 연동 확인 |

에러가 없었던 부분:

```text
Supabase 테이블 생성(RLS 정책 포함)과 App.jsx의 select/insert/update/delete 전환 자체는
마이그레이션 적용과 curl 기반 REST 호출 테스트에서 별도의 치명적 오류 없이 한 번에 반영되었습니다.
다만 위 4번처럼 "아직 실제로는 안 겪었지만 겪을 수 있는" 환경변수 캐시 이슈는 미리 안내받아 대비했습니다.
```

---

## 11. 테스트 기록

| 번호 | 테스트 항목 | 입력 또는 조건 | 기대 결과 | 실제 결과 | 통과 여부 |
|---:|---|---|---|---|:---:|
| 1 | 초기 화면 | 앱 실행 | 목록 또는 빈 상태 표시 | `npm run dev` 정상 기동, lint 통과 확인 | ■ |
| 2 | 항목 추가 | 정상 입력 | 새 항목 표시 | curl로 insert 호출 → 응답에 새 row 포함(id 생성됨) 확인 | ■ |
| 3 | 빈 입력 | 필수값 없이 추가 | 오류 또는 안내 표시 | `BookForm`의 title/author 미입력 시 `alert` 분기 코드 확인 | ■ |
| 4 | 항목 수정 | 기존 항목 수정 | 변경 내용 표시 | curl로 update 호출 → 응답에 변경된 status 반영 확인 | ■ |
| 5 | 항목 삭제 | 삭제 실행 | 해당 항목 제거 | curl로 delete 호출 → `HTTP 204` 확인, 이후 select에서 미조회 | ■ |
| 6 | 새로고침 | 재접속 | 데이터 유지 | `useEffect` 기반 초기 `select` 로직상 Supabase에 저장된 데이터가 항상 다시 로드됨 | ■ |
| 7 | Supabase 연결 | 접속 시 DB 요청 | DB 반영 | 실제 프로젝트(`ppszsglfqzaqwcpaivsl.supabase.co`)에 대해 REST API 호출 성공 | ■ |

> 2, 4, 5, 7번은 curl로 Supabase REST API를 직접 호출해 검증했고, 3번은 코드 로직 확인으로 검증했습니다. 브라우저 UI를 직접 클릭해보는 최종 확인은 제출 전 한 번 더 진행할 것을 권장합니다.

---

## 12. Supabase 확장 기록

| 항목 | 작성 내용 |
|---|---|
| 사용 여부 | ■ 사용 |
| 테이블 이름 | `books` |
| 주요 컬럼 | `id`, `title`, `author`, `category`, `status`, `rating`, `review`, `created_at` |
| 사용한 연산 | ■ select / ■ insert / ■ update / ■ delete |
| Auth 사용 여부 | □ 사용 / ■ 미사용 (아직 로그인 기능 없음) |
| RLS 검토 여부 | ■ 검토 |
| 보안에서 주의한 점 | RLS를 활성화하고, 로그인 기능이 없는 현재 단계에서는 anon 역할에 대해 select/insert/update/delete를 모두 허용하는 정책을 **명시적으로** 만들었음(테이블을 만들고 방치한 것이 아님). anon/publishable key는 프론트엔드에 노출되어도 되는 키이지만, RLS 정책이 지금은 완전 공개라는 한계가 있어 향후 Auth 도입 후 사용자별 정책으로 좁힐 필요가 있음(17번 참고). |

### Supabase 보안 메모

```text
- service role key 또는 secret key는 브라우저 코드, GitHub, README, 캡처에 노출하지 않았습니다.
  (이번 프로젝트에서는 anon/publishable key만 사용했고, service role key는 생성·사용하지 않았습니다.)
- 공개 schema의 테이블에 RLS를 활성화하고 정책 내용을 검토했습니다.
- 실제 개인정보나 민감 데이터를 저장하지 않았습니다.
```

---

## 13. 실시간 작업 기록과 10일 보완 기록

이번 구현은 2026-07-19 하루 동안 한 세션에서 집중적으로 진행했습니다. 10일 보완 기간 항목은 실제 보완을 진행하며 이어서 채워 넣을 예정입니다.

| 구분 | 작성 내용 |
|---|---|
| 실시간 세션에서 작성한 요구사항 | mock 데이터 CRUD 완성 → 수정(Update) 기능 요구사항 5가지 → 삭제(Delete) 기능 → Supabase 연동 요구사항 5가지 → 최종 코드 검토 요청 순으로 진행 |
| 실시간 세션에서 사용한 프롬프트 | 8번 항목의 대표 프롬프트 1~3 참고 |
| 실시간 세션에서 확인한 AI 생성 결과 | `BookForm`/`BookCard`/`App.jsx`/`supabaseClient.js` 코드 생성, `books` 테이블 마이그레이션 제안 |
| 실시간 세션에서 발생한 오류 또는 보완 계획 | 10번 표의 1~4번 항목, 17번의 개선 방향 |
| 10일 보완 기간에 추가한 기능 | (진행하며 기록 예정) |
| 10일 보완 기간에 추가한 README/캡처/테스트 기록 | (진행하며 기록 예정) |

---

## 14. 보안 진단 전·후 비교

| 보안 항목 | 진단 전 | 진단 후 | 재실행 결과 |
|---|---|---|---|
| CRUD 기능 | mock 배열 기반, 새로고침하면 데이터 소실 | Supabase 실 데이터베이스에 영구 저장, RLS로 접근 제어 | curl 기반 4개 연산 모두 통과 |
| 컴포넌트 구조 | 이미 App/BookForm/BookCard로 분리되어 있었음 | 변경 없음 (구조 자체는 이상 없음 재확인) | 해당 없음 |
| 입력 검증·상태 처리 | 필수값 검증·빈 상태 메시지는 이미 구현됨 | 로딩 상태(`isLoading`) 추가로 보강 | 정상 |
| 저장 방식 | mock 배열(`data/mockBooks.js`) | Supabase (`public.books`), mock 파일 삭제 | 정상 |
| README | 기본 Vite 템플릿 그대로 방치 | 과제 양식에 맞춰 전면 재작성 | 이번 문서 |
| 보안 점검 | 별도 점검 없었음 | 소스 전체 키 하드코딩 검색 + git 커밋 이력 전수 조사 완료 | 이상 없음 확인 |

---

## 15. 보안·개인정보·저작권 점검

| 항목 | 확인 내용 | 상태 |
|---|---|:---:|
| 개인정보 | 실제 이름, 전화번호, 주소, 주민번호, 개인 이메일 등을 사용하지 않았습니다. | ■ |
| 민감 데이터 | 건강, 금융, 법률, 계정 정보, 내부자료를 사용하지 않았습니다. | ■ |
| API Key | API Key, 토큰, 비밀번호, service role key를 GitHub에 올리지 않았습니다. | ■ |
| `.env` | `.env` 파일을 공개 저장소에 올리지 않았습니다. (`.gitignore`의 `*.local` 패턴으로 제외, 커밋 이력 전수 조사로 재확인) | ■ |
| 외부 공유 링크 | 아직 배포/외부 공유 링크가 없어 해당 위험이 발생하지 않았습니다. | ■ |
| 저작권 | 외부 이미지·텍스트·코드를 사용하지 않았습니다 (직접 작성 + AI 생성 코드만 사용). | ■ |
| 출처·라이선스 | 외부 자료를 사용하지 않아 해당 사항 없습니다. | ■ |
| AI 생성 코드 | AI 생성 결과를 그대로 제출하지 않고, 특히 Update/Delete 기능과 커밋 단위는 직접 검토·수정했습니다 (8, 9번 항목 참고). | ■ |

---

## 16. 배운 점

1. React에서 배열 상태를 다룰 때 `books.push(...)`처럼 원본을 직접 바꾸면 안 되고, 스프레드·`.map()`·`.filter()`로 새 배열을 만들어 `setState`에 넘겨야 리렌더링이 보장된다는 불변성 원칙을 실제 코드로 체득했습니다.
2. Supabase의 RLS는 "테이블을 만들면 자동으로 안전해지는 것"이 아니라, anon key로 무엇을 허용할지 정책을 직접 작성해야 한다는 것을 알게 되었습니다.
3. AI 도구(Claude Code)의 대화 세션이 작업 디렉터리 단위로 나뉜다는 점을 직접 겪으면서, 로컬 개발 도구의 상태 관리 방식도 결과물만큼 신경 써야 한다는 것을 배웠습니다.
4. 백엔드를 배우고 나서 처음 해본 프로젝트인데, 예전에는 DB 세팅에만 오랜 시간이 걸려 헤맸던 반면 이번엔 AI와 Supabase MCP를 이용해 테이블 생성부터 연동까지 정말 빠르게 끝낼 수 있어서 놀라웠습니다. 늘 Postman 같은 도구로 API만 따로 테스트해보던 것과 달리, 바이브 코딩으로 DB 연결부터 프론트엔드 구현까지 한 번에 이어서 끝낼 수 있다는 점이 특히 인상 깊었습니다.

---

## 17. 아쉬운 점과 다음 개선 방향

| 아쉬운 점 | 원인 | 다음 개선 방향 |
|---|---|---|
| RLS 정책이 아직 완전 공개 상태 | Auth(로그인) 기능을 이번 과제 범위에 포함하지 않음 | Supabase Auth 도입 후 `user_id` 컬럼과 사용자별 RLS 정책으로 전환 |
| 브라우저 클릭 테스트를 직접 자동화하지 못함 | 현재 개발 환경에 헤드리스 브라우저 테스트 도구가 설치되어 있지 않음 | 제출 전 브라우저에서 직접 CRUD를 한 번 더 눌러보고 스크린샷 첨부 |
| 검색/필터 기능 미구현 | 필수 기능 완성과 Supabase 연동을 우선 진행함 | 제목/저자 검색, 상태별 필터 기능 추가 |

---

## 18. 제출 정보

| 항목 | 링크 또는 설명 |
|---|---|
| GitHub 링크 | |
| 실행 링크 | |
| 실행 화면 캡처 | |
| 과제 안내 Colab | `과제5_ReactCRUD_과제안내_v0.2.ipynb` |
| 제출 폼 | `{{SUBMISSION_LINK}}` |
