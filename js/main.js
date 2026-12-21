/* ============================================================
   main.js — 포트폴리오의 "움직임" 담당
   ------------------------------------------------------------
   이 파일 전체를 관통하는 핵심 흐름 (React의 기초가 되는 개념):

       [사용자 이벤트]  →  [상태(state) 변경]  →  [화면(DOM) 업데이트]
        클릭/입력/스크롤      변수 값을 바꿈          render 함수가 화면을 다시 그림

   목차
   0. 설정값 (여기만 바꾸면 됨!)
   1. 공통으로 쓰는 DOM 요소 선택
   2. 다크 모드            (상태 → 렌더링 흐름 ①)
   3. 햄버거 메뉴
   4. 부드러운 스크롤
   5. 스크롤 이벤트 (헤더 배경 변경, 스크롤 탑 버튼)
   6. 스크롤 애니메이션 (Intersection Observer)
   7. GitHub 프로젝트 불러오기 (상태 → 렌더링 흐름 ②, ④)
   8. 폼 유효성 검사        (상태 → 렌더링 흐름 ③)
   9. 타이핑 효과 (보너스)
   10. 기타 (푸터 연도)

   ※ defer로 연결했기 때문에 이 코드가 실행될 땐 HTML이 이미 다 만들어져 있다.
   ※ var 는 쓰지 않는다.
      const = 다시 대입하지 않을 값 (기본으로 이걸 쓴다)
      let   = 나중에 값이 바뀌는 변수
   ============================================================ */


/* ============================================================
   0. 설정값
   ============================================================ */
const CONFIG = {
  githubUsername: 'kwonhyck0110',  // ← 본인 GitHub 아이디
  scrollTopThreshold: 300,            // 이만큼(px) 스크롤하면 "맨 위로" 버튼 표시
  headerThreshold: 60,                // 이만큼(px) 스크롤하면 헤더 배경색 변경
  revealThreshold: 0.2,               // 요소가 20% 보이면 애니메이션 시작
  themeStorageKey: 'portfolio-theme', // 로컬스토리지에 저장할 때 쓰는 이름(key)
};


/* ============================================================
   1. 공통 DOM 요소 선택
   querySelector('선택자')     → 조건에 맞는 "첫 번째" 요소 1개
   querySelectorAll('선택자')  → 조건에 맞는 "모든" 요소 (NodeList, forEach 가능)
   선택자 문법은 CSS와 똑같다: '#아이디', '.클래스', '태그'
   ============================================================ */
const root = document.documentElement;              // <html> 태그
const header = document.querySelector('#header');
const nav = document.querySelector('#nav');
const hamburger = document.querySelector('#hamburger');
const navLinks = document.querySelectorAll('.nav__link');
const themeToggle = document.querySelector('#themeToggle');
const themeIcon = document.querySelector('.theme-toggle__icon');
const scrollTopBtn = document.querySelector('#scrollTop');


/* ============================================================
   2. 다크 모드  — 상태 → 렌더링 흐름 ①
   이벤트: 토글 버튼 click
   상태  : theme ('light' 또는 'dark')
   렌더링: <html data-theme="..."> 값 변경 → CSS 변수가 바뀌어 전체 색 변경
   ============================================================ */

// (1) 처음 시작할 테마를 정하는 함수
//     우선순위: ① 로컬스토리지에 저장된 값 → ② 운영체제(시스템) 설정 → ③ 라이트
const getInitialTheme = () => {
  const saved = localStorage.getItem(CONFIG.themeStorageKey);
  if (saved) return saved;

  // (보너스) prefers-color-scheme: 컴퓨터/폰이 다크 모드인지 확인
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return systemDark ? 'dark' : 'light';   // 삼항 연산자: 조건 ? 참일때 : 거짓일때
};

// (2) 상태 변수: 현재 테마 (바뀌는 값이므로 let)
let theme = getInitialTheme();

// (3) 렌더링 함수: 상태(theme)를 보고 화면을 맞춘다
const renderTheme = () => {
  const isDark = theme === 'dark';

  // ★ 클래스 토글 방식으로 테마 전환
  // classList.toggle('클래스', 조건) : 조건이 true면 클래스 추가, false면 제거
  // → <html class="dark-mode"> 가 되면 CSS의 .dark-mode 변수들이 적용되어 전체 색이 바뀐다.
  root.classList.toggle('dark-mode', isDark);

  // data-theme 속성도 같이 맞춰 둔다 (과제의 [data-theme="dark"] 요구사항)
  root.setAttribute('data-theme', theme);

  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙'; // 아이콘 글자 교체
  themeToggle.setAttribute(
    'aria-label',
    theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'
  );
};

// (4) 상태를 바꾸는 함수: 상태 변경 → 저장 → 다시 그리기
const setTheme = (newTheme) => {
  theme = newTheme;                                         // 상태 변경
  localStorage.setItem(CONFIG.themeStorageKey, theme);      // 새로고침해도 유지되도록 저장
  renderTheme();                                            // 화면 업데이트
};

// (5) 이벤트 연결: 버튼을 클릭하면 반대 테마로
//     addEventListener('이벤트이름', 실행할함수)
themeToggle.addEventListener('click', () => {
  setTheme(theme === 'dark' ? 'light' : 'dark');
});

// 페이지가 열리자마자 한 번 그려준다
renderTheme();


/* ============================================================
   3. 햄버거 메뉴 (모바일)
   classList.toggle('active') : 클래스가 없으면 추가, 있으면 제거
   → 한 번 클릭하면 열리고, 다시 클릭하면 닫힌다.
   ============================================================ */
const toggleMenu = () => {
  const isOpen = nav.classList.toggle('active');  // toggle은 결과(true/false)를 돌려준다
  hamburger.classList.toggle('active', isOpen);   // 햄버거 → X 모양
  document.body.classList.toggle('no-scroll', isOpen); // 메뉴 열린 동안 뒤 화면 스크롤 막기
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

const closeMenu = () => {
  nav.classList.remove('active');
  hamburger.classList.remove('active');
  document.body.classList.remove('no-scroll');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', '메뉴 열기');
};

hamburger.addEventListener('click', toggleMenu);

// 화면이 태블릿 크기 이상으로 커지면 열려 있던 모바일 메뉴 상태를 정리
window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) closeMenu();
});


/* ============================================================
   4. 부드러운 스크롤
   a 태그의 기본 동작(즉시 점프)을 event.preventDefault()로 막고,
   scrollIntoView({ behavior: 'smooth' })로 부드럽게 이동시킨다.
   ============================================================ */
// href가 "#"으로 시작하는 모든 링크 (메뉴, 로고, Hero 버튼)
const anchorLinks = document.querySelectorAll('a[href^="#"]');

// forEach: 배열(목록)의 요소를 하나씩 꺼내서 같은 일을 반복
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');      // 예: "#about"
    const target = document.querySelector(targetId); // id가 about인 요소
    if (!target) return;                             // 대상이 없으면 아무것도 안 함

    event.preventDefault();                          // 기본 동작(뚝 끊기는 점프) 막기
    target.scrollIntoView({ behavior: 'smooth' });   // 부드럽게 이동
    closeMenu();                                     // 모바일 메뉴가 열려 있었다면 닫기
  });
});


/* ============================================================
   5. 스크롤 이벤트
   window에 scroll 이벤트를 걸면 스크롤할 때마다 함수가 실행된다.
   window.scrollY = 지금 위에서부터 몇 px 내려왔는지
   ============================================================ */
const handleScroll = () => {
  const { scrollY } = window;  // 구조분해 할당: window.scrollY 를 scrollY 변수로 꺼냄

  // 60px 이상 → 헤더에 .scrolled 추가 (배경색 변경), 미만이면 제거
  header.classList.toggle('scrolled', scrollY >= CONFIG.headerThreshold);

  // 300px 이상 → 스크롤 탑 버튼 표시
  scrollTopBtn.classList.toggle('show', scrollY >= CONFIG.scrollTopThreshold);
};

// passive: true → "이 함수는 스크롤을 막지 않아요"라고 브라우저에 알려서 성능 향상
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll(); // 새로고침했을 때 이미 중간 위치일 수 있으므로 처음에 한 번 실행

// 스크롤 탑 버튼 클릭 → 맨 위로 부드럽게
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ============================================================
   6. 스크롤 애니메이션 (Intersection Observer)
   "이 요소가 화면에 보이기 시작하면 알려줘!" 하는 감시자.
   scroll 이벤트로 위치를 매번 계산하는 것보다 훨씬 가볍다.
   threshold 0.2 = 요소의 20%가 화면에 들어왔을 때 실행
   ============================================================ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {               // 화면에 들어왔다면
        entry.target.classList.add('visible');  // CSS에서 투명→보임 애니메이션
        observer.unobserve(entry.target);       // 한 번 나타났으면 더 이상 감시 안 함
      }
    });
  },
  { threshold: CONFIG.revealThreshold }
);

revealElements.forEach((el) => revealObserver.observe(el));


/* ============================================================
   7. GitHub 프로젝트 불러오기 — 상태 → 렌더링 흐름 ②, ④
   ------------------------------------------------------------
   상태(state) 객체 하나에 Projects 섹션에 필요한 정보를 모두 담는다.
     status : 'loading' | 'success' | 'error' | 'empty'
     repos  : GitHub에서 받은 저장소 목록
     filter : 현재 선택된 언어 필터 ('All' = 전체)
     error  : 에러 메시지

   규칙: 화면을 직접 고치지 않는다!
         항상 setProjectState()로 상태를 바꾸고 → renderProjects()가 화면을 다시 그린다.
         (React의 useState + 렌더링과 똑같은 생각 방식)
   ============================================================ */
const projectStatus = document.querySelector('#projectStatus');
const projectList = document.querySelector('#projectList');
const filterBox = document.querySelector('#filter');

let projectState = {
  status: 'loading',
  repos: [],
  filter: 'All',
  error: '',
};

// 상태를 바꾸고 화면을 다시 그리는 함수
// { ...projectState, ...updates } : 기존 상태를 복사한 뒤 바뀐 부분만 덮어쓰기 (전개 연산자)
const setProjectState = (updates) => {
  projectState = { ...projectState, ...updates };
  renderProjects();
};

// 보안: 외부(API)에서 온 글자를 innerHTML에 넣을 때 <, > 같은 특수문자를 바꿔준다.
// (저장소 설명에 <script> 같은 글이 있어도 코드로 실행되지 않게 하는 안전장치)
const escapeHTML = (text = '') =>
  String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// 날짜를 "2026. 12. 17." 같은 한국식으로 바꾸기
const formatDate = (isoString) => new Date(isoString).toLocaleDateString('ko-KR');

// 저장소 1개(객체) → 카드 HTML(문자열)로 바꾸는 함수
// 매개변수 자리의 { ... } 는 구조분해 할당: repo.name 대신 바로 name 으로 쓸 수 있다.
const createProjectCard = ({ name, html_url, description, language, stargazers_count, updated_at }) => `
  <article class="project-card">
    <h3 class="project-card__name">
      <a href="${escapeHTML(html_url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>
    </h3>
    <p class="project-card__desc">${escapeHTML(description || '설명이 없는 저장소입니다.')}</p>
    <div class="project-card__meta">
      ${language ? `<span class="project-card__lang">${escapeHTML(language)}</span>` : ''}
      <span>⭐ Stars: ${stargazers_count}</span>
      <span>🕒 ${formatDate(updated_at)}</span>
    </div>
  </article>
`;
// ↑ 백틱(`)으로 감싼 문자열 = 템플릿 리터럴. ${변수} 로 값을 끼워 넣을 수 있다.

// 필터 버튼 그리기: 저장소들의 언어 목록을 뽑아서 버튼으로 만든다
const renderFilterButtons = () => {
  const { repos, filter, status } = projectState;

  // 성공 상태가 아니면 필터 버튼을 보여줄 필요가 없다
  if (status !== 'success') {
    filterBox.innerHTML = '';
    return;
  }

  // map    : 각 저장소에서 language만 꺼냄  → ['JavaScript', null, 'HTML', 'JavaScript']
  // filter : null(언어 없음)은 제거          → ['JavaScript', 'HTML', 'JavaScript']
  // new Set: 중복 제거                       → {'JavaScript', 'HTML'}
  // [... ] : 다시 배열로                     → ['JavaScript', 'HTML']
  const languages = ['All', ...new Set(repos.map((repo) => repo.language).filter(Boolean))];

  filterBox.innerHTML = languages
    .map(
      (lang) => `
        <button type="button"
                class="filter__btn ${lang === filter ? 'active' : ''}"
                data-lang="${escapeHTML(lang)}"
                aria-pressed="${lang === filter}">
          ${escapeHTML(lang)}
        </button>`
    )
    .join(''); // 배열 → 하나의 문자열로 합치기
};

// ★ 핵심 렌더링 함수: 상태(status)에 따라 4가지 화면 중 하나를 그린다
const renderProjects = () => {
  const { status, repos, filter, error } = projectState;

  renderFilterButtons();

  // ① 로딩 상태
  if (status === 'loading') {
    projectStatus.innerHTML = `
      <div class="status__box">
        <div class="spinner" aria-hidden="true"></div>
        <p>로딩 중...</p>
      </div>`;
    projectList.innerHTML = '';
    return;
  }

  // ② 에러 상태 (+ 재시도 버튼)
  if (status === 'error') {
    projectStatus.innerHTML = `
      <div class="status__box status__box--error">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <p><small>${escapeHTML(error)}</small></p>
        <button type="button" class="btn btn--primary" id="retryBtn">다시 시도</button>
      </div>`;
    projectList.innerHTML = '';
    return;
  }

  // ③ 빈 상태
  if (status === 'empty') {
    projectStatus.innerHTML = `
      <div class="status__box">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>`;
    projectList.innerHTML = '';
    return;
  }

  // ④ 성공 상태
  // filter: 선택된 언어와 같은 저장소만 남김 ('All'이면 전부)
  const visibleRepos =
    filter === 'All' ? repos : repos.filter((repo) => repo.language === filter);

  projectStatus.innerHTML = '';
  // map: 저장소 배열 → 카드 HTML 배열 → join으로 합쳐서 한 번에 넣기
  projectList.innerHTML = visibleRepos.map(createProjectCard).join('');
};

// GitHub API에서 데이터를 가져오는 비동기 함수
// async 함수 안에서는 await 를 쓸 수 있다.
// await = "이 작업(네트워크 요청)이 끝날 때까지 기다렸다가 다음 줄 실행"
const fetchRepos = async () => {
  setProjectState({ status: 'loading', error: '' }); // 요청 시작 → 로딩 상태

  // try { 시도할 코드 } catch (에러) { 실패했을 때 코드 }
  try {
    const url = `https://api.github.com/users/${CONFIG.githubUsername}/repos?sort=updated&per_page=100`;
    const response = await fetch(url); // 서버에 요청 보내고 응답 기다리기

    // response.ok 가 false = 요청은 갔지만 서버가 "실패" 응답을 줌
    if (!response.ok) {
      // 403 = 레이트 리밋(인증 없이 시간당 60회 제한)을 넘었을 때 주로 발생
      if (response.status === 403) {
        throw new Error('GitHub API 요청 한도(시간당 60회)를 초과했어요. 잠시 후 다시 시도해주세요.');
      }
      if (response.status === 404) {
        throw new Error(`GitHub 사용자 "${CONFIG.githubUsername}"를 찾을 수 없어요.`);
      }
      throw new Error(`서버 응답 오류 (${response.status})`);
    }

    const data = await response.json(); // 응답 본문(JSON 글자)을 JS 배열로 변환

    // 포크(남의 저장소를 복사한 것)는 제외하고, 별 많은 순 → 최근 수정 순으로 정렬
    const repos = data
      .filter((repo) => !repo.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count
        || new Date(b.updated_at) - new Date(a.updated_at));

    // 결과에 따라 상태 변경 → renderProjects가 자동으로 화면을 다시 그림
    if (repos.length === 0) {
      setProjectState({ status: 'empty', repos: [] });
    } else {
      setProjectState({ status: 'success', repos, filter: 'All' });
    }
  } catch (err) {
    // 인터넷이 끊겼거나 위에서 throw 한 에러가 여기로 온다
    console.error(err);
    setProjectState({ status: 'error', error: err.message });
  }
};

// 이벤트 위임: 버튼들이 나중에 새로 만들어지기 때문에,
// 부모 요소에 이벤트를 하나만 걸고 "실제로 뭘 클릭했는지(event.target)"로 구분한다.
//
// ★ 왜 render 함수 안이 아니라 "여기서 딱 한 번만" 등록하나? (중복 등록 방지)
// renderProjects()는 필터를 누를 때마다 몇 번이고 다시 실행된다.
// 만약 그 안에서 addEventListener를 하면, 실행될 때마다 같은 리스너가 계속 쌓여서
// 버튼 한 번 클릭에 함수가 2번, 3번... 실행되는 버그가 생긴다.
// (또 innerHTML로 버튼을 새로 만들면 예전 버튼에 걸어둔 리스너는 버려진다.)
// → 그래서 "다시 그려지지 않는 부모 요소(filterBox, projectStatus)"에
//   페이지 시작 시 1번만 등록하고, 이후 새로 생긴 버튼 클릭도 이 리스너 하나가 처리한다.

// 필터 버튼 클릭 → 필터 상태 변경 → 카드 목록 다시 그리기 (흐름 ④)
filterBox.addEventListener('click', (event) => {
  const button = event.target.closest('.filter__btn'); // 클릭한 곳에서 가장 가까운 필터 버튼
  if (!button) return;
  setProjectState({ filter: button.dataset.lang });    // data-lang 속성값
});

// 재시도 버튼 클릭 → 다시 요청
projectStatus.addEventListener('click', (event) => {
  if (event.target.closest('#retryBtn')) fetchRepos();
});

// 페이지가 열리면 바로 데이터 요청 시작
fetchRepos();


/* ============================================================
   8. 폼 유효성 검사 — 상태 → 렌더링 흐름 ③
   이벤트: input(글자 입력할 때마다), submit(제출 버튼)
   상태  : 각 필드의 에러 메시지 (빈 문자열 '' 이면 통과)
   렌더링: 에러 메시지 표시/숨김 + 입력칸 테두리 색 변경
   ============================================================ */
const form = document.querySelector('#contactForm');
const successMsg = document.querySelector('#formSuccess');

// 이메일 형식 검사용 정규표현식: "글자@글자.글자" 형태인지 확인
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 필드별 검사 규칙: 값을 받아서 에러 메시지를 돌려준다. 문제 없으면 '' (빈 문자열)
const validators = {
  name: (value) => {
    if (!value) return '이름을 입력해주세요.';
    if (value.length < 2) return '이름은 2글자 이상 입력해주세요.';
    return '';
  },
  email: (value) => {
    if (!value) return '이메일을 입력해주세요.';
    if (!EMAIL_PATTERN.test(value)) return '올바른 이메일 형식이 아닙니다. (예: you@example.com)';
    return '';
  },
  message: (value) => {
    if (!value) return '메시지를 입력해주세요.';
    if (value.length < 10) return `메시지는 10자 이상 입력해주세요. (현재 ${value.length}자)`;
    return '';
  },
};

// 폼 상태: 각 필드의 에러 메시지
const formErrors = { name: '', email: '', message: '' };

// 필드 하나의 상태를 화면에 반영하는 렌더링 함수
const renderFieldError = (fieldName) => {
  const input = form.querySelector(`#${fieldName}`);
  const errorEl = form.querySelector(`#${fieldName}Error`);
  const message = formErrors[fieldName];

  errorEl.textContent = message;                   // 에러 글자 표시 (없으면 빈칸 → 숨김)
  input.classList.toggle('invalid', message !== ''); // 에러 있으면 빨간 테두리
  input.classList.toggle('valid', message === '' && input.value.trim() !== ''); // 통과면 초록
  input.setAttribute('aria-invalid', String(message !== ''));
};

// 필드 하나를 검사: 값 읽기 → 상태 변경 → 렌더링
const validateField = (fieldName) => {
  const value = form.elements[fieldName].value.trim(); // trim: 앞뒤 공백 제거
  formErrors[fieldName] = validators[fieldName](value);
  renderFieldError(fieldName);
  return formErrors[fieldName] === ''; // 통과했으면 true
};

// input 이벤트: 글자를 입력할 때마다 실시간 검사
// Object.keys(validators) → ['name', 'email', 'message']
Object.keys(validators).forEach((fieldName) => {
  form.elements[fieldName].addEventListener('input', () => {
    successMsg.textContent = '';  // 다시 입력하기 시작하면 성공 메시지 지우기
    validateField(fieldName);
  });
});

// submit 이벤트: 제출 버튼을 누르거나 Enter를 쳤을 때
form.addEventListener('submit', (event) => {
  // 폼의 기본 동작 = 페이지를 새로고침하면서 서버로 전송.
  // 우리는 서버가 없으므로 이를 막고 JS로 처리한다.
  event.preventDefault();

  // 모든 필드를 검사하고, 하나라도 실패하면 제출하지 않는다
  const results = Object.keys(validators).map(validateField); // 예: [true, false, true]
  const isAllValid = results.every(Boolean);                  // 전부 true 인가?

  if (!isAllValid) {
    // 첫 번째로 틀린 입력칸으로 커서 이동 (사용자 편의)
    form.querySelector('.invalid')?.focus();
    return;
  }

  // 구조분해 할당으로 입력값 꺼내기
  const { name } = Object.fromEntries(new FormData(form));
  successMsg.textContent = `${name.trim()}님, 메시지가 전송되었습니다! 곧 답장 드릴게요 😊`;

  // 폼 초기화 + 초록 테두리 제거
  form.reset();
  form.querySelectorAll('.form__input').forEach((input) => input.classList.remove('valid'));
});


/* ============================================================
   9. 타이핑 효과 (보너스)
   문장을 한 글자씩 붙였다가, 다 쓰면 잠시 멈추고, 한 글자씩 지운 뒤 다음 문장으로.
   setTimeout(함수, 시간ms): 정해진 시간 뒤에 함수를 한 번 실행
   ============================================================ */
const typingEl = document.querySelector('#typingText');
const phrases = [
  'Power Electronics × Automotive Semiconductors',
  '전기를 다루고, 모빌리티를 꿈꿉니다.',
  'Built with pure HTML · CSS · JavaScript',
];

let phraseIndex = 0;   // 지금 몇 번째 문장인지
let charIndex = 0;     // 지금 몇 번째 글자까지 썼는지
let isDeleting = false;

const typeLoop = () => {
  const current = phrases[phraseIndex];

  // 쓰는 중이면 글자 수 +1, 지우는 중이면 -1
  charIndex += isDeleting ? -1 : 1;
  typingEl.textContent = current.slice(0, charIndex); // 앞에서부터 charIndex 글자만 보여줌

  let delay = isDeleting ? 40 : 90;  // 지울 땐 더 빠르게

  if (!isDeleting && charIndex === current.length) {
    delay = 1800;          // 다 썼으면 1.8초 쉬고
    isDeleting = true;     // 지우기 시작
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length; // 다음 문장 (마지막이면 처음으로)
    delay = 400;
  }

  setTimeout(typeLoop, delay);
};

// "동작 줄이기" 설정을 켠 사용자에게는 애니메이션 없이 첫 문장만 보여준다
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  typingEl.textContent = phrases[0];
} else {
  typeLoop();
}


/* ============================================================
   10. 기타
   ============================================================ */
// 푸터 연도를 올해로 자동 설정
document.querySelector('#year').textContent = new Date().getFullYear();

// 푸터 GitHub 링크를 설정한 아이디로 연결
document.querySelector('#githubLink').href = `https://github.com/${CONFIG.githubUsername}`;
