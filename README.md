# 과제5 README

## 1. 프로젝트 개요

- **과정명**: AI SW 장기교육
- **과제 번호**: 과제 5
- **과제명**: 리액트를 이용해서 CRUD 앱 만들기
- **프로젝트명**: 독서 기록 앱 (Book Tracker)
- **한 줄 소개**: 이 앱은 사용자가 독서 상태와 감상평 등의 독서 기록을 조회·추가·수정·삭제할 수 있도록 돕는 React CRUD 앱입니다.
- **데이터 저장 방식**: Supabase
- **배포 또는 실행 링크**: _(추가 예정)_
- **GitHub 링크**: _(추가 예정)_

## 1-1. 내가 선택한 수행 수준

- [ ] 초급자 — mock data 또는 LocalStorage 기반으로 Read/Create/Update/Delete 4개 흐름 확인
- [ ] 표준 학습자 — 컴포넌트 분리, 입력 검증, 빈 상태·오류 상태 처리
- [x] **심화 학습자** — Supabase 연결 또는 설계, Auth/RLS 개념 검토, 보안 주의사항 기록

---

## 2. 실행 화면

![나의 책 정원 메인 화면](./src/assets/main.png)

---

## 3. 주요 기능

### 3-1. 필수 기능

- [x] **목록 조회 (Read)** — `App.jsx`에서 `useEffect`로 마운트 시 `supabase.from('books').select('*').order('created_at')` 호출, 로딩 중엔 "불러오는 중..." 표시
- [x] **항목 추가 (Create)** — `handleAddBook`이 `insert().select().single()` 호출 후 `setBooks((prev) => [...prev, data])`로 기존 배열을 직접 변경하지 않고 추가
- [x] **항목 수정 (Update)** — [수정] 클릭 시 `editingBook`이 폼에 채워지며 '수정 모드'로 전환, `handleUpdateBook`이 `update().eq('id', ...)` 후 `.map()`으로 해당 id만 교체(불변성 유지)
- [x] **항목 삭제 (Delete)** — 확인창 후 `handleDeleteBook`이 `delete().eq('id', ...)` 호출, 성공 시 `.filter()`로 로컬 상태에서도 제거
- [x] **데이터 구조 정의** — Supabase `public.books` 테이블로 정의 (6번 데이터 구조 항목 참고)

### 3-2. 권장 기능

- [x] **컴포넌트 분리** — `App.jsx`(상태·API) / `BookForm.jsx`(등록·수정 폼) / `BookCard.jsx`(항목 표시) / `Modal.jsx`(팝업) / `StatusTabs.jsx`(필터) / `supabaseClient.js`(클라이언트 초기화)로 역할 분리
- [x] **입력 검증** — title/author 미입력 시 알림창으로 제출 차단, `rating`은 클릭형 별점(★ 5개)이라 잘못된 값이 들어갈 여지 자체가 없음
- [x] **빈 상태 처리** — 목록이 없으면 "아직 기록된 책이 없습니다..." 표시, 필터 결과가 없으면 "해당 상태의 책이 아직 없습니다."로 구분 표시
- [x] **오류 상태 처리** — select/insert/update/delete 각각에서 Supabase `error`를 확인해 `alert`로 실패 사유 안내
- [ ] **LocalStorage 저장** — 심화 단계에서 Supabase로 바로 전환했기 때문에 사용하지 않음
- [x] **검색 또는 필터** — 상단 상태 필터 탭(전체/읽고 싶은 책/독서 중/완독), `statusFilter`+`useMemo` 기반 `filteredBooks`로 클라이언트에서 필터링 (Supabase CRUD 함수는 그대로)

### 3-3. 도전 기능

- [x] **Supabase 연결** — `@supabase/supabase-js` 설치, `public.books` 테이블 생성, `supabaseClient.js`에서 환경변수 기반 클라이언트 초기화. 앱을 직접 실행해 등록·조회·수정·삭제가 실제 DB에 반영되는 것까지 확인
- [x] **Auth/RLS 개념 검토** — RLS 활성화 후 아직 로그인 기능이 없으므로 anon 역할에 select/insert/update/delete를 명시적으로 허용하는 정책 작성. Auth 자체는 이번 범위에서 도입하지 않음(17번 참고)
- [x] **보안 주의사항 기록** — 12번 항목에 정리
- [ ] **배포 또는 외부 공유** — 아직 진행 전

---

## 4. 사용 기술

- **프론트엔드**: React 19 — 컴포넌트 기반 UI 구성
- **개발 도구**: Vite — React 앱 실행 환경 (`npm run dev`)
- **스타일**: CSS (`App.css`, `index.css`) — 별도 라이브러리 없이 클래스 기반 스타일링
- **데이터**: Supabase (PostgreSQL + REST + RLS) — CRUD 데이터를 실제 DB에 영구 저장
- **AI 도구**: Claude (Claude Code) — 요구사항 정리, 컴포넌트/CRUD 코드 생성, Supabase 연동 코드 작성, 오류 원인 파악, README 정리 보조
- **형상 관리**: Git / GitHub — 커밋 단위로 기능별 이력 관리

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

| 필드명       | 자료형        | 필수 | 설명                                     |
| ------------ | ------------- | :--: | ---------------------------------------- |
| `id`         | `uuid`        |  ■   | 자동 생성 (`gen_random_uuid()`)          |
| `title`      | `text`        |  ■   | 책 제목                                  |
| `author`     | `text`        |  ■   | 저자                                     |
| `category`   | `text`        |  □   | 장르 select (소설/에세이·시/인문·사회/과학·기술/자기계발/기타) |
| `status`     | `text`        |  ■   | `want`/`reading`/`done` (기본값 `want`)  |
| `rating`     | `smallint`    |  □   | 별점 1~5, 클릭형 UI (미입력 시 null)     |
| `review`     | `text`        |  □   | 한 줄 감상평                             |
| `created_at` | `timestamptz` |  ■   | 기본값 `now()`                           |

실제 개인정보나 민감 데이터가 아닌 임의 도서 데이터를 사용했습니다. 예시 데이터는 과제 기능 검증을 위한 가상의 데이터입니다.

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
│   │   ├── BookCard.jsx
│   │   ├── Modal.jsx
│   │   └── StatusTabs.jsx
│   ├── lib/
│   │   └── supabaseClient.js
│   └── assets/
│       └── main.png       (실행 화면 캡처)
```

- **`src/App.jsx`**: 전체 상태(`books`, `editingBook`, `isLoading`, `isModalOpen`, `statusFilter`) 관리 및 Supabase CRUD 호출을 담당하는 컨테이너
- **`src/components/BookForm.jsx`**: 등록/수정 겸용 입력 폼. `editingBook` 유무로 등록 모드/수정 모드를 전환, 클릭형 별점과 장르 select 포함
- **`src/components/BookCard.jsx`**: 항목 1개를 표시하고 수정/삭제 버튼을 제공 (hover 시에만 버튼이 드러남)
- **`src/components/Modal.jsx`**: 배경 클릭·Esc·닫기 버튼으로 닫히는 재사용 팝업 컴포넌트. `BookForm`을 감싸서 등록/수정 모달로 사용
- **`src/components/StatusTabs.jsx`**: 상단 상태 필터 탭(전체/읽고 싶은 책/독서 중/완독) UI
- **`src/lib/supabaseClient.js`**: 환경변수로 Supabase 클라이언트를 생성해 export
- **`.env.local`**: Supabase URL/anon key 보관 (git 미포함)

---

## 8. AI 활용 기록

Claude (Claude Code)를 사용해 진행했습니다.

1. **파일/컴포넌트 구조 설계** — 초기 mock 데이터 기반 목록 표시 구조 설계(이전 세션에서 진행, 이번 세션에서 이어받음) → `App.jsx`/`BookCard.jsx`/`data/mockBooks.js` 구조를 그대로 유지·확장, 이후 기능 확장 방향(수정/삭제/DB 연동)은 직접 결정
2. **Create 기능 구현** — "BookForm으로 입력받아 등록 시 기존 목록에 새 책을 추가하도록 연결해줘" 요청 → `handleAddBook`/`BookForm` 코드를 적용하고 실제 동작(lint, dev 서버 기동)을 직접 확인
3. **Update 기능 구현** — "[수정] 버튼 → 수정 모드 전환, 기존 데이터 자동 채움, [수정 완료]/[취소] 버튼, `.map()`으로 불변성 유지" 등 5개 요구사항을 구체적으로 지정 → AI가 제안한 `editingBook` 상태·`useEffect` 동기화 방식을 참고하되, **최종 코드는 직접 IDE에서 구현하고 커밋**(`5e924b7`)
4. **Delete 기능 구현** — Update와 함께 `handleDeleteBook`(확인창 + `.filter()`)을 직접 작성 후 커밋(`3b86ddd`)
5. **Supabase 연동** — "mock 배열 대신 Supabase 실제 DB 연동, 패키지 설치·`.env.local`·`supabaseClient.js`·CRUD 함수 전환을 Read→Create→Update→Delete 순서로 진행해줘" 요청 → `books` 테이블 스키마 확인 후 생성 승인, anon key는 AI가 채우지 않도록 하고 Supabase 대시보드에서 직접 복사해 `.env.local`에 입력
6. **커밋 이력 검증** — 삭제 기능만 남았는지 확인 요청 → AI가 최초 제안한 통합 커밋 메시지를 반려하고, **AI의 착각(Update가 이미 커밋된 걸 모르고 다시 커밋하려 함)을 직접 지적하고 바로잡음**
7. **최종 결과 검토** — "CRUD 동작/컴포넌트 분리/입력 검증/키 노출 여부 4가지 기준으로 전체 코드 최종 검토" 요청 → 코드 리뷰 결과와 브라우저에서 직접 확인한 동작 결과를 비교, 검토 항목별로 실제 파일과 git 이력을 다시 살펴보며 결과에 동의
8. **README 정리** — 과제 템플릿 양식에 맞춰 작성 요청 → 초안을 받은 뒤 제출 전 내용을 직접 검토·보완
9. **UI/UX 개편** — 정원 테마 컬러, 상태 필터 탭, 플로팅 등록 버튼(FAB)+모달, 클릭형 별점, 장르 select, 카드/모달 레이아웃 정리 등을 여러 차례 요청 → 매 요청마다 CSS와 해당 컴포넌트만 수정하고 Supabase CRUD 로직 파일은 그대로 유지하도록 범위를 지정, 화면에서 직접 확인하며 문제를 짚어 재요청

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

---

## 9. AI 생성 결과 검토 및 수정 기록

- [x] **필수 CRUD 기능** — 브라우저에서 직접 등록·조회·수정·삭제를 실행해 실제 DB에 반영되는 것을 확인 (테스트로 등록했던 데이터는 삭제로 정리)
- [x] **데이터 구조** — mock 데이터 필드(title/author/category/status/rating/review)를 그대로 테이블 컬럼으로 매핑
- [x] **컴포넌트 구조** — App/BookForm/BookCard/Modal/StatusTabs/supabaseClient로 역할 분리 확인
- [x] **입력 검증** — title/author 필수값 alert, rating은 클릭형 별점(★ 버튼)이라 애초에 1~5 범위를 벗어난 값이 나올 수 없음
- [x] **빈 상태·오류 상태** — 빈 목록 메시지, 로딩 메시지, 각 API 실패 시 alert 확인
- [x] **저장 방식** — mock 배열 → Supabase로 완전히 전환, 코드에 mock 관련 잔재(`data/mockBooks.js`) 삭제 확인
- [x] **코드 이해도** — 리뷰 과정에서 각 함수의 동작 원리(불변성 유지, RLS 정책 의미 등)를 함께 확인
- [x] **보안** — 소스 전체에서 키 하드코딩 여부 검색, git 커밋 이력 전수 조사로 `.env` 계열 파일이 커밋된 적 없음을 확인
- [x] **과도한 구현** — 필수 CRUD보다 먼저 Auth 같은 복잡한 기능이 들어가지 않았음을 확인 (17번 항목에 개선 방향으로만 기록)

---

## 10. 오류 해결 기록

- **VSCode에서 새 프로젝트 폴더를 열었더니 이전 AI 대화가 보이지 않음**
  원인: Claude Code 세션이 작업 디렉터리 단위로 저장되는데, 이전 대화는 홈 디렉터리 기준 세션이라 새 프로젝트 세션 목록에는 노출되지 않음
  해결: 세션 로그 파일을 직접 찾아 이전 세션에서 중단됐던 작업(App.jsx의 BookForm 연동)을 확인하고 그대로 이어서 완료 → 중단 지점부터 정상적으로 이어서 완료

- **Delete 기능 커밋 전 상태 확인 시 착오 발생**
  원인: AI가 Update 기능이 이미 별도 커밋(`5e924b7`)으로 반영돼 있는 것을 인지하지 못하고, 남은 변경분 전체를 다시 "Update" 커밋으로 묶으려 함
  해결: `git log`/`git show`로 커밋 이력을 다시 확인해 실제로는 Delete 기능만 남아 있음을 확인 후 커밋 메시지를 "삭제(Delete) 기능 추가"로 수정 → 정상적으로 의미에 맞는 커밋 분리 완료

- **`.env.local`에 anon key를 채워 넣는 과정**
  원인: AI가 실제 키 값을 대화나 파일 생성 내용에 그대로 적으면 세션 로그 등에 남을 위험이 있음
  해결: AI는 `VITE_SUPABASE_URL`만 채우고 `VITE_SUPABASE_ANON_KEY`는 플레이스홀더로 남긴 뒤, 직접 Supabase 대시보드에서 값을 복사해 채움 → 키 노출 없이 정상 연동, 이후 테스트 통과

- **`.env.local` 값을 수정한 뒤 바로 테스트하려는 상황**
  원인: Vite 개발 서버는 `.env` 파일 변경을 자동으로 다시 읽지 않고, 서버 시작 시점의 환경변수를 계속 사용함
  해결: `.env.local` 수정 후 `npm run dev`를 재시작하도록 사전에 안내 → 재시작 후 새 환경변수로 정상 연동 확인

Supabase 테이블 생성(RLS 정책 포함)과 App.jsx의 select/insert/update/delete 전환 자체는 마이그레이션 적용과 브라우저에서의 실제 테스트 모두 별도의 치명적 오류 없이 한 번에 반영되었습니다. 다만 위처럼 "아직 실제로는 안 겪었지만 겪을 수 있는" 환경변수 캐시 이슈는 미리 안내받아 대비했습니다.

---

## 11. 테스트 기록

| 번호 | 테스트 항목         | 기대 결과              | 통과 |
| ---: | ------------------- | ----------------------- | :--: |
|    1 | 초기 화면           | 목록/빈 상태 정상 표시 |  ■   |
|    2 | 항목 추가           | 새 카드 즉시 추가       |  ■   |
|    3 | 빈 입력             | 알림창으로 안내         |  ■   |
|    4 | 항목 수정           | 변경 내용 즉시 반영     |  ■   |
|    5 | 항목 삭제           | 목록에서 즉시 제거      |  ■   |
|    6 | 새로고침            | 데이터 유지             |  ■   |
|    7 | Supabase 연결       | 대시보드에 실제 반영    |  ■   |
|    8 | 상태 필터 탭        | 해당 상태 책만 표시     |  ■   |
|    9 | 등록 모달 열기/닫기 | FAB·배경·Esc 모두 정상  |  ■   |
|   10 | 클릭형 별점         | 클릭한 값으로 저장      |  ■   |
|   11 | 장르 드롭다운       | 선택값 그대로 저장·표시 |  ■   |

---

## 12. Supabase 확장 기록

- **사용 여부**: 사용
- **테이블 이름**: `books`
- **주요 컬럼**: `id`, `title`, `author`, `category`, `status`, `rating`, `review`, `created_at`
- **사용한 연산**: select / insert / update / delete 모두 사용
- **Auth 사용 여부**: 미사용 (아직 로그인 기능 없음)
- **RLS 검토 여부**: 검토 완료
- **보안에서 주의한 점**: RLS를 활성화하고, 로그인 기능이 없는 현재 단계에서는 anon 역할에 대해 select/insert/update/delete를 모두 허용하는 정책을 **명시적으로** 만들었습니다(테이블을 만들고 방치한 게 아닙니다). anon/publishable key는 프론트엔드에 노출되어도 되는 키이지만, RLS 정책이 지금은 완전 공개라는 한계가 있어 향후 Auth 도입 후 사용자별 정책으로 좁힐 필요가 있습니다(17번 참고).

**Supabase 보안 메모**

- service role key 또는 secret key는 브라우저 코드, GitHub, README, 캡처에 노출하지 않았습니다. (이번 프로젝트에서는 anon/publishable key만 사용했고, service role key는 생성·사용하지 않았습니다.)
- 공개 schema의 테이블에 RLS를 활성화하고 정책 내용을 검토했습니다.
- 실제 개인정보나 민감 데이터를 저장하지 않았습니다.

---

## 13. 작업 기록 및 보완 계획

- **진행한 요구사항**: mock 데이터 CRUD 완성 → 수정(Update) 기능 요구사항 5가지 → 삭제(Delete) 기능 → Supabase 연동 요구사항 5가지 → 최종 코드 검토 요청 순으로 진행
- **사용한 프롬프트**: 8번 항목의 대표 프롬프트 1~2 참고
- **확인한 AI 생성 결과**: `BookForm`/`BookCard`/`App.jsx`/`supabaseClient.js` 코드 생성, `books` 테이블 마이그레이션 제안
- **발생한 오류 또는 보완 계획**: 10번 항목의 오류 해결 기록, 17번의 개선 방향
- **앞으로 추가할 기능**: 17번 개선 방향 참고 (Auth 도입, 검색 기능 등)
- **앞으로 보완할 README/캡처/테스트 기록**: 추가/수정/삭제/빈 상태 화면 캡처

---

## 14. 보안 진단 전·후 비교

| 보안 항목            | 진단 전                          | 진단 후                                  |
| --------------------- | ---------------------------------- | ------------------------------------------- |
| CRUD 기능             | mock 배열, 새로고침하면 데이터 소실 | Supabase 실 데이터베이스에 영구 저장, RLS 접근 제어 |
| 컴포넌트 구조         | 이미 분리되어 있었음              | 변경 없음 (이상 없음 재확인)             |
| 입력 검증·상태 처리   | 이미 구현되어 있었음              | 로딩 상태(`isLoading`) 추가로 보강        |
| 저장 방식             | mock 배열(`data/mockBooks.js`)    | Supabase (`public.books`), mock 파일 삭제 |
| README                | 기본 Vite 템플릿 그대로 방치      | 과제 양식에 맞춰 전면 재작성              |
| 보안 점검             | 별도 점검 없었음                  | 키 하드코딩 검색 + git 이력 전수 조사 완료 |

---

## 15. 보안·개인정보·저작권 점검

- [x] 실제 이름, 전화번호, 주소, 주민번호, 개인 이메일 등을 사용하지 않았습니다.
- [x] 건강, 금융, 법률, 계정 정보, 내부자료를 사용하지 않았습니다.
- [x] API Key, 토큰, 비밀번호, service role key를 GitHub에 올리지 않았습니다.
- [x] `.env` 파일을 공개 저장소에 올리지 않았습니다. (`.gitignore`의 `*.local` 패턴으로 제외, 커밋 이력 전수 조사로 재확인)
- [x] 아직 배포/외부 공유 링크가 없어 해당 위험이 발생하지 않았습니다.
- [x] 외부 이미지·텍스트·코드를 사용하지 않았습니다 (직접 작성 + AI 생성 코드만 사용).
- [x] 외부 자료를 사용하지 않아 출처·라이선스 표기 대상이 없습니다.
- [x] AI 생성 결과를 그대로 제출하지 않고, 특히 Update/Delete 기능과 커밋 단위는 직접 검토·수정했습니다 (8, 9번 항목 참고).

---

## 16. 배운 점

1. 리액트에서 배열 같은 state는 직접 수정하면 안 되고, 새로 복사해서 통째로 바꿔줘야 화면이 다시 그려진다는 걸 알게 됐다. 처음에 그냥 배열에 값을 추가했더니 화면에 안 떠서 한참 헤맸는데, 이유를 알고 나니 이해가 됐다.
2. Supabase는 테이블만 만든다고 끝이 아니고, RLS(행 단위 보안)를 켜서 "누가 이 데이터를 보고 고칠 수 있는지"를 직접 정해줘야 한다는 걸 처음 알았다. 안 켜면 아예 막히거나, 반대로 아무나 다 만질 수 있게 열려버릴 수도 있다.
3. 백엔드를 배우고 나서 처음 해본 프로젝트인데, 예전에는 DB 세팅에만 오랜 시간이 걸려 헤맸던 반면 이번엔 AI와 Supabase MCP를 이용해 테이블 생성부터 연동까지 정말 빠르게 끝낼 수 있어서 놀라웠다. 늘 Postman 같은 도구로 API만 따로 테스트해보던 것과 달리, 바이브 코딩으로 DB 연결부터 프론트엔드 구현까지 한 번에 이어서 끝낼 수 있다는 점이 특히 인상 깊었다.

---

## 17. 아쉬운 점과 다음 개선 방향

1. 아직 로그인 기능이 없어서 RLS 정책이 사실상 전체 공개 상태다. 다음엔 Supabase Auth를 붙이고 `user_id` 컬럼을 추가해서 사용자별로 RLS 정책을 좁힐 계획이다.
2. 브라우저 클릭 테스트를 자동화할 도구가 없어서 지금까지는 직접 눌러보며 확인했다. 제출 전에 한 번 더 실제로 클릭해보고 스크린샷을 남길 예정이다.
3. 상태 필터까지는 만들었지만 제목이나 저자로 검색하는 기능은 아직 없다. 다음 개선 때 검색창을 추가하고 싶다.

---

## 18. 제출 정보

- **GitHub 링크**: _(추가 예정)_
- **실행 링크**: _(추가 예정)_
- **실행 화면 캡처**: `src/assets/main.png` (2번 항목 참고)
- **과제 안내 Colab**: `과제5_ReactCRUD_과제안내_v0.2.ipynb`
- **제출 폼**: `{{SUBMISSION_LINK}}`
