# ⚡ 권혁 포트폴리오 (Vanilla HTML · CSS · JavaScript)

> 외부 라이브러리 없이 **순수 HTML / CSS / JavaScript** 만으로 만든 반응형 포트폴리오 웹사이트입니다.
> GitHub API로 내 저장소 목록을 실시간으로 불러오고, 다크 모드·햄버거 메뉴·스크롤 애니메이션·폼 유효성 검사를 직접 구현했습니다.

- **배포 URL**: https://kwonhyck0110.github.io/portfolio/
- **저장소**: https://github.com/kwonhyck0110/portfolio

---

## 📸 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) | ![다크 모드 화면](screenshots/dark.png) |

---

## 🛠 사용 기술

| 구분 | 내용 |
| --- | --- |
| 구조 | HTML5 (시맨틱 태그) |
| 스타일 | CSS3 (CSS 변수, Flexbox, Grid, 미디어쿼리, transition/animation) |
| 동작 | JavaScript ES6+ (const/let, 화살표 함수, 템플릿 리터럴, 구조분해 할당, map/filter/forEach, fetch, async/await) |
| 외부 데이터 | GitHub REST API (`/users/{아이디}/repos`) |
| 허용된 외부 리소스 | Google Fonts (Noto Sans KR, JetBrains Mono) |
| 배포 | GitHub Pages |
| 개발 환경 | VS Code + Live Server, Chrome |

---

## 📁 폴더 구조

```
portfolio/
├── index.html        # 페이지 구조 (뼈대)
├── css/
│   └── style.css     # 디자인 (색, 배치, 반응형)
├── js/
│   └── main.js       # 동작 (이벤트, 상태, API)
├── images/
│   ├── profile.svg   # 프로필 일러스트
│   └── favicon.svg   # 탭 아이콘
├── screenshots/      # README용 스크린샷
└── README.md
```

**왜 이렇게 나눴나?** 역할(구조/디자인/동작)을 분리하면, 색을 바꾸고 싶을 땐 CSS만, 기능을 고치고 싶을 땐 JS만 열면 됩니다. 한 파일에 다 섞여 있으면 찾기도 고치기도 어렵습니다.

---

## ✅ 구현 기능 체크리스트

- [x] Hero / About / Skills / Projects / Contact / Footer 섹션
- [x] 반응형 (모바일 퍼스트, 768px · 1024px 브레이크포인트)
- [x] 햄버거 메뉴 토글 (`classList.toggle('active')`)
- [x] 부드러운 스크롤 (`preventDefault` + `scrollIntoView`)
- [x] 스크롤 탑 버튼 (300px 이상)
- [x] 네비게이션 배경 변경 (60px 이상)
- [x] 다크 모드 + 로컬스토리지 저장
- [x] 스크롤 애니메이션 (Intersection Observer, threshold 0.2)
- [x] 폼 유효성 검사 (필수값, 이메일 형식, 실시간 에러 메시지, 성공 메시지)
- [x] GitHub API 연동 + 로딩/성공/에러/빈 상태 UI + 재시도 버튼
- [x] 403(레이트 리밋) 에러 처리
- [x] 보너스: 언어별 프로젝트 필터, 타이핑 효과, 시스템 다크 모드 감지

### 기준값 (과제에서 README에 명시하라고 한 값)

| 항목 | 값 | 코드 위치 |
| --- | --- | --- |
| 스크롤 탑 버튼이 나타나는 위치 | **300px** | `js/main.js` → `CONFIG.scrollTopThreshold` |
| 헤더 배경이 바뀌는 위치 | **60px** | `js/main.js` → `CONFIG.headerThreshold` |
| 스크롤 애니메이션 임계값 | **0.2** (요소의 20%가 보이면 시작) | `js/main.js` → `CONFIG.revealThreshold` |

---

## 🚀 실행 방법

1. 저장소를 내려받습니다. `git clone https://github.com/kwonhyck0110/portfolio.git`
2. VS Code로 폴더를 엽니다.
3. `index.html`에서 마우스 오른쪽 클릭 → **Open with Live Server**
4. 브라우저가 열리고, 코드를 저장할 때마다 화면이 자동으로 새로고침됩니다.

> 다른 사람의 아이디로 바꾸려면 `js/main.js` 맨 위 `CONFIG.githubUsername` 값만 바꾸면 됩니다.

---

# 📖 내가 설명할 수 있어야 하는 것들

아래는 과제의 "학습 목표" 질문에 대한 저의 답변이고, 실제 코드 어디에 있는지도 함께 적었습니다.

## 1. 시맨틱 태그를 왜 쓰나? 구조는 어떤 기준으로 설계했나?

`<div>`는 "그냥 상자"라서 이름만 봐서는 역할을 알 수 없습니다. 시맨틱 태그는 **이름 자체가 역할을 설명**합니다.

- **사람이 읽기 쉽다**: `<nav>`를 보면 바로 메뉴라는 걸 안다.
- **접근성**: 스크린리더가 "내비게이션", "본문" 등으로 구분해서 읽어준다.
- **검색엔진(SEO)**: 구글이 어떤 부분이 핵심 내용인지 더 잘 파악한다.

**내 설계 기준** — "페이지를 신문처럼 본다"

| 태그 | 사용한 곳 | 이유 |
| --- | --- | --- |
| `<header>` | 맨 위 로고·메뉴 영역 | 페이지의 머리말 |
| `<nav>` | 섹션 이동 메뉴 | 사이트 안에서 이동하는 링크 묶음 |
| `<main>` | Hero ~ Contact 전체 | 이 페이지의 핵심 내용 (1개만) |
| `<section>` | Hero, About, Skills, Projects, Contact | 주제가 있는 큰 덩어리 (각각 제목 `<h2>` 보유) |
| `<article>` | 기술 카드, 프로젝트 카드 | 떼어서 따로 봐도 의미가 통하는 독립 단위 |
| `<figure>` | 프로필 사진 | 이미지와 그 설명을 묶음 |
| `<footer>` | 저작권, 소셜 링크 | 페이지의 꼬리말 |

그 밖에 지킨 것:
- 모든 이미지에 **의미 있는 `alt`** ("이미지" 같은 말 대신 무엇이 그려져 있는지)
- 폼의 `<label for="email">` 과 `<input id="email">` 처럼 **for–id를 일치**시켜 연결 → 라벨을 눌러도 입력칸에 커서가 감

## 2. Flexbox와 Grid의 차이, 언제 무엇을 쓰나?

| | Flexbox | Grid |
| --- | --- | --- |
| 방향 | **1차원** (한 줄: 가로 또는 세로) | **2차원** (가로 + 세로 동시) |
| 생각 방식 | "내용물을 한 줄로 늘어놓고 간격 조절" | "먼저 칸(표)을 나누고 거기에 배치" |
| 내가 쓴 곳 | 헤더(로고 ↔ 메뉴), 버튼 묶음, 태그 목록, 푸터 | 프로젝트 카드 목록, 스킬 카드 목록 |

**헤더 = Flexbox**
```css
.header__inner {
  display: flex;
  justify-content: space-between; /* 로고는 왼쪽, 메뉴는 오른쪽 끝으로 */
  align-items: center;            /* 세로 가운데 */
}
```

**프로젝트 카드 = Grid**
```css
.projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}
```
- `minmax(260px, 1fr)` : 한 칸은 최소 260px, 남는 공간은 똑같이 나눠 가짐
- `auto-fit` : 들어갈 수 있는 만큼 칸을 자동으로 만듦
- → **미디어쿼리 없이도** 넓은 화면에선 3~4열, 폰에선 1열이 됩니다.

**판단 기준**: 한 줄로 나열하면 Flexbox, 바둑판처럼 행과 열을 맞춰야 하면 Grid.

### 반응형 — 모바일 퍼스트

기본 CSS는 **폰 화면 기준**으로 쓰고, 화면이 커질 때만 덮어씁니다.
```css
/* 기본 = 모바일: 메뉴 숨김, 햄버거 보임 */
@media (min-width: 768px)  { /* 태블릿: 햄버거 숨기고 가로 메뉴 표시, 스킬 2열 */ }
@media (min-width: 1024px) { /* 데스크톱: 제목 더 크게, 스킬 4열 */ }
```
작은 화면을 먼저 만들면 꼭 필요한 것만 남기게 되고, 큰 화면에서는 "추가"만 하면 돼서 코드가 단순해집니다.

#### 모바일 퍼스트가 성능 면에서 더 효율적인 이유

1. **성능이 가장 약한 기기가 가장 적은 일을 한다.**
   브라우저는 CSS 파일을 다운로드한 뒤 "지금 화면에 해당하는 규칙만" 적용합니다. 폰(768px 미만)에서는 `@media (min-width: 768px)`, `(min-width: 1024px)` 안의 규칙이 **아예 적용되지 않으므로**, 폰은 기본 스타일만 계산하면 됩니다. CPU·배터리가 약한 폰이 가장 단순한 스타일 계산을 하고, 추가 규칙(가로 메뉴, 2열·4열 그리드, 큰 글씨)은 여유 있는 큰 화면만 계산합니다.
2. **"되돌리는(덮어쓰는) 코드"가 없어서 CSS가 가볍다.**
   데스크톱 퍼스트로 만들면 폰에서 `display: none`, `flex-direction: column`, `grid-template-columns: 1fr`처럼 **데스크톱 스타일을 취소하는 규칙**이 필요합니다. 그러면 폰은 데스크톱 규칙과 취소 규칙을 둘 다 계산하게 됩니다. 모바일 퍼스트에서는 큰 화면에 기능을 "추가"만 하므로 중복 선언이 줄고 파일도 작아집니다.
   - 예: 내 코드의 `.skills__grid`는 기본 `1fr`(1열) → 768px에서 `repeat(2, 1fr)` → 1024px에서 `repeat(4, 1fr)`로 **추가만** 합니다.
3. **느린 모바일 네트워크에서 먼저 필요한 것만 그린다.**
   이 사이트에서 모바일 기본 상태에 들어 있는 것들:
   - 이미지: `img { max-width: 100%; }`로 화면 폭을 넘지 않음
   - 메뉴: `transform: translateX(100%)`로 숨겨 둠 (transform은 레이아웃을 다시 계산하지 않아 애니메이션이 부드러움)
   - 웹폰트: `display=swap`으로 폰트가 늦게 와도 글자가 먼저 보임
   모바일 사용자는 데이터·속도 제약이 크기 때문에, 처음부터 가벼운 상태를 기준으로 잡는 것이 체감 속도에 유리합니다.
4. **사용자 대부분이 모바일이다.** 가장 많이 쓰는 환경을 "기본값"으로 최적화하는 것이 전체 사용자 경험에 이득입니다.

> 정리: 데스크톱 퍼스트 = "큰 것을 만들고 폰에서 빼기"(폰이 일을 더 함) / 모바일 퍼스트 = "작은 것을 만들고 큰 화면에서 더하기"(폰이 일을 덜 함)

### CSS 변수와 다크 모드

```css
:root               { --color-bg: #f5f3ee; --color-text: #1b1f2a; }
[data-theme="dark"] { --color-bg: #0d1117; --color-text: #e6e9ef; }
body { background-color: var(--color-bg); }
```
모든 요소가 색을 직접 쓰지 않고 **변수만** 씁니다. 그래서 `<html>`의 상태 하나만 바꾸면 변수 값이 통째로 바뀌어 사이트 전체 색이 바뀝니다.

#### 테마 전환 = 클래스 토글 방식

테마는 `<html>` 태그에 **`dark-mode` 클래스를 붙였다 뗐다** 하는 방식으로 전환합니다.

```js
// js/main.js — renderTheme()
const isDark = theme === 'dark';
root.classList.toggle('dark-mode', isDark); // true면 클래스 추가, false면 제거
root.setAttribute('data-theme', theme);     // 과제 요구사항(data-theme)도 함께 맞춤
```

```css
/* css/style.css */
.dark-mode,
[data-theme="dark"] {
  --color-bg: #0d1117;
  --color-text: #e6e9ef;
  /* ... */
}
```

| 순서 | 일어나는 일 |
| --- | --- |
| 1 | 토글 버튼 click |
| 2 | 상태 `theme`가 `'light'` → `'dark'`로 바뀜 + `localStorage`에 저장 |
| 3 | `renderTheme()`이 `classList.toggle('dark-mode', true)` 실행 → `<html class="dark-mode">` |
| 4 | CSS `.dark-mode` 규칙이 변수를 덮어씀 → `var(--color-bg)`를 쓰는 모든 요소의 색이 바뀜 |
| 5 | 새로고침 → `getInitialTheme()`이 저장값을 읽어 다시 `classList.toggle` → 다크 모드 유지 |

**왜 클래스로 전환하나?** JS에서 `element.style.backgroundColor = '...'`처럼 색을 하나하나 바꾸면 요소마다 코드를 써야 하고 인라인 스타일이 생깁니다. 클래스 하나만 바꾸면 **"어떻게 보일지"는 CSS가, "언제 바꿀지"는 JS가** 맡게 되어 역할이 깔끔하게 나뉩니다. 햄버거 메뉴(`.active`), 헤더(`.scrolled`), 스크롤 탑 버튼(`.show`)도 모두 같은 클래스 토글 방식입니다.

## 3. querySelector → addEventListener 흐름

```js
// 1) 요소 찾기 (CSS 선택자 문법 그대로)
const hamburger = document.querySelector('#hamburger'); // id
const navLinks  = document.querySelectorAll('.nav__link'); // class, 여러 개

// 2) 이벤트 연결: "이 요소에서 click이 일어나면 이 함수를 실행해"
hamburger.addEventListener('click', toggleMenu);

// 3) 함수 안에서 DOM 변경
const toggleMenu = () => {
  nav.classList.toggle('active'); // 클래스를 붙였다 뗐다 → CSS가 메뉴를 보였다 숨겼다
};
```

- **왜 `onclick` 대신 `addEventListener`?** HTML(구조)과 JS(동작)를 분리할 수 있고, 한 요소에 여러 이벤트를 걸 수 있기 때문입니다.

#### 이벤트 리스너는 "한 번만" 등록한다 (중복 등록 방지)

`addEventListener`는 **호출할 때마다 리스너를 하나씩 더 쌓습니다.** 같은 함수를 두 번 등록하면 클릭 한 번에 함수가 두 번 실행될 수 있습니다.

```js
// ❌ 잘못된 예: 화면을 다시 그릴 때마다 등록
const renderProjects = () => {
  projectList.innerHTML = ...;
  filterBox.addEventListener('click', onFilter); // render될 때마다 리스너가 1개씩 쌓임
};
// 필터를 3번 바꾸면 → 리스너 3개 → 다음 클릭 1번에 onFilter가 3번 실행되는 버그
```

```js
// ✅ 내 코드: 페이지 시작 시 딱 1번만 등록 (render 함수 밖)
filterBox.addEventListener('click', (event) => {
  const button = event.target.closest('.filter__btn');
  if (!button) return;
  setProjectState({ filter: button.dataset.lang });
});
```

내가 지킨 규칙:
1. **모든 `addEventListener`는 파일 최상단 흐름에서 1번만 실행**됩니다. `renderTheme()`, `renderProjects()`, `renderFieldError()` 같은 렌더 함수 안에는 리스너 등록이 하나도 없습니다. 렌더 함수는 몇 번이 실행돼도 화면만 다시 그립니다.
2. **다시 그려지는 버튼(필터 버튼, 재시도 버튼)에는 직접 등록하지 않습니다.** `innerHTML`로 버튼을 새로 만들면 예전 버튼에 걸었던 리스너는 버려지고, 새 버튼마다 또 등록해야 해서 중복이 생기기 쉽습니다. 대신 **다시 그려지지 않는 부모(`#filter`, `#projectStatus`)에 1번만 등록**하고 `event.target.closest()`로 무엇을 눌렀는지 구분합니다. 이것을 **이벤트 위임**이라고 합니다.
3. **목록은 `forEach`로 시작 시 한 번에 등록**합니다. 앵커 링크·폼 입력칸처럼 처음부터 있는 요소는 페이지 로드 때 1번씩만 연결합니다.
4. 참고: 꼭 한 번만 실행되어야 하는 이벤트라면 `addEventListener('click', fn, { once: true })` 옵션을 쓰고, 더 이상 필요 없는 리스너는 `removeEventListener`로 제거할 수 있습니다.

이렇게 하면 **이벤트(등록 1번) → 상태 변경 → 렌더(여러 번)**로 역할이 분리되어, 화면을 아무리 다시 그려도 리스너는 늘어나지 않습니다. React도 같은 원리로, 개발자가 직접 리스너를 쌓지 않도록 이벤트를 루트에서 한 번에 관리합니다.
- **왜 `defer`?** `<script defer>`는 HTML을 끝까지 읽은 뒤 JS를 실행합니다. 그래서 `querySelector`가 요소를 못 찾는(null) 문제가 생기지 않습니다.
- **`textContent` vs `innerHTML`**: 글자만 바꿀 땐 `textContent`(안전), HTML 구조를 통째로 만들 땐 `innerHTML`. 외부(API)에서 받은 글자는 `escapeHTML()`로 특수문자를 바꾼 뒤 넣어서, 이상한 코드가 실행되지 않게 했습니다.
- **`event.preventDefault()`** 사용처
  - 앵커 링크: 기본 동작(뚝 끊기는 점프)을 막고 부드러운 스크롤로 대체
  - 폼 제출: 기본 동작(페이지 새로고침)을 막고 JS로 검사·성공 메시지 처리

다룬 이벤트: `click`(버튼들), `submit`(폼), `scroll`(헤더·스크롤 탑), `input`(실시간 폼 검사), `resize`(메뉴 정리)

## 4. 화살표 함수, 구조분해 할당, map / filter

**화살표 함수** — 함수를 짧게 쓰는 문법
```js
function double(x) { return x * 2; }  // 예전 방식
const double = (x) => x * 2;          // 화살표 함수
```
이벤트 핸들러나 `map` 안처럼 "잠깐 쓰는 작은 함수"를 짧고 읽기 쉽게 쓸 수 있습니다.

**구조분해 할당** — 객체/배열에서 필요한 값만 바로 꺼내기
```js
const { scrollY } = window;               // window.scrollY 를 scrollY로
const { status, repos, filter } = projectState;

// 함수 매개변수에서도 사용: repo.name 대신 name
const createProjectCard = ({ name, description, language, stargazers_count }) => `...`;
```
`repo.name`, `repo.description`… 처럼 반복해서 쓰지 않아도 돼서 코드가 깔끔해집니다.

**배열 메서드**
```js
// map: 배열의 각 요소를 "변환"해서 새 배열 만들기
//      저장소 객체들 → 카드 HTML 문자열들
projectList.innerHTML = repos.map(createProjectCard).join('');

// filter: 조건에 맞는 것만 "골라내기"
const ownRepos = data.filter((repo) => !repo.fork);                // 포크 제외
const jsOnly   = repos.filter((repo) => repo.language === filter); // 언어 필터

// forEach: 각 요소에 대해 "반복 실행" (새 배열 안 만듦)
navLinks.forEach((link) => link.addEventListener('click', ...));
```
`for` 문으로 직접 인덱스를 관리하지 않고 **"무엇을 하고 싶은지"만 적으면** 되므로 실수가 줄고 의도가 잘 보입니다. React에서 목록을 그릴 때도 똑같이 `map`을 씁니다.

**템플릿 리터럴** — 백틱(`` ` ``)으로 감싸고 `${변수}`로 값 끼워 넣기
```js
`<span>⭐ Stars: ${stargazers_count}</span>`
```

## 5. fetch + async/await, 로딩/성공/실패 상태 표현

```js
const fetchRepos = async () => {
  setProjectState({ status: 'loading' });              // ① 로딩 시작
  try {
    const response = await fetch(url);                 // 서버 응답 기다리기
    if (!response.ok) {
      if (response.status === 403) throw new Error('요청 한도 초과');
      throw new Error(`서버 오류 (${response.status})`);
    }
    const data = await response.json();                // JSON → JS 배열
    const repos = data.filter((repo) => !repo.fork);
    if (repos.length === 0) setProjectState({ status: 'empty' });     // ③ 빈 상태
    else setProjectState({ status: 'success', repos });               // ② 성공
  } catch (err) {
    setProjectState({ status: 'error', error: err.message });         // ④ 실패
  }
};
```

- **비동기란?** 네트워크 요청은 시간이 걸립니다. 기다리는 동안 화면이 멈추면 안 되므로, 요청을 보내 놓고 "끝나면 이어서 실행"합니다.
- **`async/await`**: `await`가 붙은 줄은 결과가 올 때까지 기다렸다가 다음 줄로 넘어갑니다. 비동기 코드를 위에서 아래로 읽히는 평범한 코드처럼 쓸 수 있습니다.
- **`try/catch`**: 인터넷 끊김(fetch 자체 실패)과, 응답은 왔지만 실패(403, 404 등)인 경우 모두 `catch`로 모아서 에러 화면을 보여줍니다.
- **403 처리**: 인증 없이 GitHub API는 시간당 60회까지만 허용됩니다. 넘으면 403이 오고, 이때 "요청 한도 초과" 메시지와 재시도 버튼이 나옵니다.

| 상태 | 화면 |
| --- | --- |
| loading | 회전하는 스피너 + "로딩 중..." |
| success | 프로젝트 카드 목록 + 언어 필터 버튼 |
| error | "프로젝트를 불러올 수 없습니다" + 에러 이유 + [다시 시도] 버튼 |
| empty | "표시할 프로젝트가 없습니다" |

## 6. 이벤트 → 상태 변경 → DOM 업데이트 (React의 기초)

이 프로젝트의 가장 중요한 규칙: **화면을 직접 여기저기 고치지 않는다. 상태(변수)를 바꾸고, 렌더 함수가 그 상태를 보고 화면을 다시 그린다.**

```
 [이벤트]           [상태 변경]                 [렌더링]
 click / input  →  theme = 'dark'          →  renderTheme()
                   projectState.status     →  renderProjects()
                   formErrors.email        →  renderFieldError()
```

이 사이트에 있는 4가지 흐름:

| # | 이벤트 | 상태 | 화면 변화 |
| --- | --- | --- | --- |
| ① | 다크 모드 버튼 click | `theme` : `'light'` ↔ `'dark'` (+ 로컬스토리지 저장) | `classList.toggle('dark-mode')` → 전체 색, 아이콘(🌙/☀️) 변경 |
| ② | 페이지 로드 / 재시도 click | `projectState.status` : loading → success / error / empty | Projects 섹션에 스피너·카드·에러·빈 메시지 중 하나 |
| ③ | 폼 input / submit | `formErrors.name / email / message` | 에러 메시지 표시·숨김, 입력칸 빨강/초록 테두리 |
| ④ | 필터 버튼 click | `projectState.filter` : `'All'` → `'JavaScript'` 등 | 해당 언어 카드만 표시, 선택 버튼 강조 |

다크 모드 예시로 보면:
```js
let theme = getInitialTheme();          // 상태

const renderTheme = () => {             // 상태 → 화면
  root.classList.toggle('dark-mode', theme === 'dark'); // 클래스 토글
  root.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
};

const setTheme = (newTheme) => {        // 상태 변경 → 저장 → 다시 그리기
  theme = newTheme;
  localStorage.setItem('portfolio-theme', theme);
  renderTheme();
};

themeToggle.addEventListener('click', () => {   // 이벤트
  setTheme(theme === 'dark' ? 'light' : 'dark');
});
```

**React와의 연결**: React에서는 `const [theme, setTheme] = useState('light')` 한 줄로 상태를 만들고, `setTheme`을 호출하면 React가 **자동으로** 렌더 함수를 다시 실행해줍니다. 이 프로젝트에서는 그 "자동으로" 부분을 `setTheme → renderTheme()`처럼 **직접** 연결했습니다. 즉 React는 지금 손으로 한 이 과정을 대신해 주는 도구입니다.

### 다크 모드가 새로고침 후에도 유지되는 이유

`localStorage`는 브라우저에 저장되는 작은 메모장입니다(창을 닫아도 남음).
1. 버튼 클릭 → `localStorage.setItem('portfolio-theme', 'dark')`로 저장
2. 새로고침 → `getInitialTheme()`이 `localStorage.getItem(...)`으로 읽어옴
3. 저장된 값이 없으면 `prefers-color-scheme`으로 **컴퓨터의 다크 모드 설정**을 따름 (보너스)

### 스크롤 애니메이션 — Intersection Observer

`scroll` 이벤트로 매번 위치를 계산하면 무겁습니다. Intersection Observer는 "이 요소가 화면에 들어오면 알려줘"라고 브라우저에 맡기는 방식입니다.
```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.2 });   // 20% 보이면
```
CSS에서 `.reveal`(투명, 아래로 30px) → `.visible`(보임, 원위치)로 `transition`이 걸려 있어 스르륵 올라옵니다.

---

## 🔒 지킨 제약 사항

- React / jQuery / Bootstrap / Tailwind 등 **외부 라이브러리 미사용** (Google Fonts만 사용)
- `var` 미사용, `const` / `let`만 사용
- HTML에 `onclick` 미사용, 모두 `addEventListener`
- 인라인 스타일(`style="..."`) 미사용
- `<script defer>`로 JS 연결

## 🌐 배포 (GitHub Pages)

저장소 **Settings → Pages → Branch: `main` / `(root)` → Save** 하면 몇 분 뒤
`https://kwonhyck0110.github.io/portfolio/` 주소로 누구나 접속할 수 있습니다.
