'use strict';

/* =========================================================
   설정값 (README의 "기준값" 표와 같은 값)
   ========================================================= */
const GITHUB_USER = 'timmy51840';
const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=100`;
const SCROLL_TOP_THRESHOLD = 300; // 이만큼(px) 내려가면 맨 위로 버튼이 나타난다
const NAV_SCROLL_THRESHOLD = 60; // 이만큼(px) 내려가면 네비게이션 배경이 바뀐다
const REVEAL_THRESHOLD = 0.2; // 요소가 20% 보이면 스크롤 애니메이션을 시작한다
const THEME_STORAGE_KEY = 'theme';
const REPO_CACHE_KEY = `repos:${GITHUB_USER}:public-v2`;
const REPO_CACHE_TTL = 10 * 60 * 1000; // 레이트 리밋(시간당 60회)을 아끼려고 10분 동안 응답을 재사용
const MIN_MESSAGE_LENGTH = 10;
const TYPING_WORDS = [
  '웹 프론트엔드를 배우는 개발자',
  'AI 에이전트 도구를 만드는 개발자',
  '이벤트 → 상태 → 렌더링을 익히는 중',
];

/* =========================================================
   공통 도우미
   ========================================================= */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// GitHub에서 받은 문자열을 innerHTML에 넣기 전에 HTML 특수문자를 바꾼다 (XSS 방지)
const escapeHTML = (value = '') =>
  String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[ch]);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const scrollBehavior = () => (reducedMotion.matches ? 'auto' : 'smooth');

// localStorage가 막힌 환경(시크릿 모드 일부 등)에서도 페이지가 멈추지 않게 감싼다
const storage = {
  get: (key, area = localStorage) => {
    try { return area.getItem(key); } catch { return null; }
  },
  set: (key, value, area = localStorage) => {
    try { area.setItem(key, value); } catch { /* 저장 실패는 무시 */ }
  },
};

document.documentElement.classList.add('js');

/* =========================================================
   상태(state): 화면은 항상 이 값을 보고 다시 그린다
   ========================================================= */
const state = {
  theme: 'light', // 'light' | 'dark'
  menuOpen: false,
  activeSection: '',
  projects: {
    status: 'idle', // 'idle' | 'loading' | 'success' | 'error' | 'empty'
    items: [],
    message: '',
  },
  filter: 'all', // 'all' 또는 언어 이름
  form: {
    touched: { name: false, email: false, message: false },
    errors: { name: '', email: '', message: '' },
    successMessage: '',
    sendError: '',
    sending: false,
  },
};

/* =========================================================
   흐름 1. 다크 모드: 클릭 → state.theme 변경 → data-theme 속성 변경
   ========================================================= */
const root = document.documentElement;
const themeToggle = $('.theme-toggle');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

const renderTheme = () => {
  const isDark = state.theme === 'dark';
  root.setAttribute('data-theme', state.theme);
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

const setTheme = (theme, { save = false } = {}) => {
  state.theme = theme;
  if (save) storage.set(THEME_STORAGE_KEY, theme);
  renderTheme();
};

// 저장된 설정이 있으면 그 값을, 없으면 운영체제의 다크 모드 설정(prefers-color-scheme)을 따른다
const savedTheme = storage.get(THEME_STORAGE_KEY);
setTheme(savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : (systemDark.matches ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
  setTheme(state.theme === 'dark' ? 'light' : 'dark', { save: true });
});

// 사용자가 직접 고른 적이 없을 때만 시스템 설정 변화를 따라간다
systemDark.addEventListener('change', ({ matches }) => {
  if (!storage.get(THEME_STORAGE_KEY)) setTheme(matches ? 'dark' : 'light');
});

/* =========================================================
   햄버거 메뉴: 클릭 → classList.toggle('active') → 메뉴 표시/숨김
   ========================================================= */
const navToggle = $('.nav-toggle');
const navMenu = $('.nav-menu');
const navLinks = $$('.nav-link');

const syncMenuA11y = () => {
  navToggle.setAttribute('aria-expanded', String(state.menuOpen));
  navToggle.setAttribute('aria-label', state.menuOpen ? '메뉴 닫기' : '메뉴 열기');
};

const toggleMenu = () => {
  navMenu.classList.toggle('active');
  navToggle.classList.toggle('active');
  state.menuOpen = navMenu.classList.contains('active');
  syncMenuA11y();
};

const closeMenu = () => {
  if (!state.menuOpen) return;
  navMenu.classList.remove('active');
  navToggle.classList.remove('active');
  state.menuOpen = false;
  syncMenuA11y();
};

navToggle.addEventListener('click', toggleMenu);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.menuOpen) {
    closeMenu();
    navToggle.focus();
  }
});

// 메뉴가 열린 채로 메뉴 바깥을 누르면 닫는다
document.addEventListener('click', ({ target }) => {
  if (state.menuOpen && !target.closest('.nav')) closeMenu();
});

// 태블릿 너비 이상으로 커지면 모바일 메뉴 상태를 정리한다
window.matchMedia('(min-width: 768px)').addEventListener('change', ({ matches }) => {
  if (matches) closeMenu();
});

/* =========================================================
   부드러운 스크롤: 앵커 클릭 → 기본 이동 막기 → scrollIntoView
   ========================================================= */
$$('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const hash = link.getAttribute('href');
    const target = hash.length > 1 ? $(hash) : null;
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    history.pushState(null, '', hash);
    closeMenu();
  });
});

/* =========================================================
   스크롤: 네비게이션 배경(60px) + 맨 위로 버튼(300px)
   ========================================================= */
const header = $('.site-header');
const scrollTopButton = $('.scroll-top');
let scrollTicking = false;

const renderScroll = () => {
  const { scrollY } = window;
  if (scrollY >= NAV_SCROLL_THRESHOLD) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
  scrollTopButton.classList.toggle('visible', scrollY >= SCROLL_TOP_THRESHOLD);
  scrollTicking = false;
};

window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(renderScroll);
}, { passive: true });

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
});

renderScroll();

/* =========================================================
   스크롤 애니메이션 + 현재 섹션 표시 (Intersection Observer)
   ========================================================= */
const revealTargets = $$('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('visible');
      observer.unobserve(target); // 한 번 나타난 요소는 더 볼 필요가 없다
    });
  }, { threshold: REVEAL_THRESHOLD });

  revealTargets.forEach((element) => revealObserver.observe(element));

  // 화면 가운데를 지나는 섹션을 현재 섹션으로 보고 메뉴에 표시한다
  const renderActiveLink = () => {
    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute('href') === `#${state.activeSection}`;
      link.classList.toggle('current', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      state.activeSection = target.id;
      renderActiveLink();
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  $$('main section[id]').forEach((section) => sectionObserver.observe(section));
} else {
  revealTargets.forEach((element) => element.classList.add('visible'));
}

/* =========================================================
   타이핑 효과 (보너스)
   ========================================================= */
const typingElement = $('.typing');

const startTyping = () => {
  if (reducedMotion.matches) {
    typingElement.textContent = TYPING_WORDS[0];
    return;
  }

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const word = TYPING_WORDS[wordIndex];
    charIndex += deleting ? -1 : 1;
    typingElement.textContent = word.slice(0, charIndex);

    let delay = deleting ? 45 : 95;
    if (!deleting && charIndex === word.length) {
      deleting = true;
      delay = 1800; // 다 쓴 뒤 잠시 멈춘다
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % TYPING_WORDS.length;
      delay = 400;
    }
    window.setTimeout(tick, delay);
  };

  typingElement.textContent = '';
  window.setTimeout(tick, 600);
};

startTyping();

/* =========================================================
   흐름 2. GitHub API: 호출 → 로딩/성공/에러/빈 상태 → Projects 다시 그리기
   흐름 4. 필터 버튼 → state.filter 변경 → 목록 다시 그리기 (보너스)
   ========================================================= */
const projectsStatus = $('#projects-status');
const projectsGrid = $('#projects-grid');
const projectFilters = $('#project-filters');
const dateFormat = new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' });

// 확인용: ?demo=loading | error | empty 를 붙이면 해당 상태를 강제로 보여 준다
let demoState = new URLSearchParams(window.location.search).get('demo');

// GitHub 응답 객체에서 화면에 필요한 값만 구조분해 할당으로 꺼낸다
const toProject = ({
  name,
  description,
  language,
  stargazers_count: stars,
  forks_count: forks,
  pushed_at: pushedAt,
  html_url: url,
  homepage,
}) => ({
  name,
  description,
  language,
  stars,
  forks,
  pushedAt,
  url,
  homepage: /^https?:\/\//.test(homepage ?? '') ? homepage : '',
});

const projectCardTemplate = ({ name, description, language, stars, forks, pushedAt, url, homepage }) => `
  <article class="project-card">
    <h3 class="project-title">
      <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>
    </h3>
    <p class="project-desc">${description ? escapeHTML(description) : '아직 설명이 없는 저장소입니다.'}</p>
    <ul class="project-meta">
      ${language ? `<li data-lang="${escapeHTML(language)}"><span class="lang-dot" aria-hidden="true"></span>${escapeHTML(language)}</li>` : ''}
      <li><span aria-hidden="true">★</span> 스타 ${stars}</li>
      <li>포크 ${forks}</li>
      <li><time datetime="${escapeHTML(pushedAt)}">${dateFormat.format(new Date(pushedAt))}</time> 업데이트</li>
    </ul>
    <div class="project-links">
      <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">GitHub 저장소 →</a>
      ${homepage ? `<a href="${escapeHTML(homepage)}" target="_blank" rel="noopener noreferrer">사이트 보기 →</a>` : ''}
    </div>
  </article>`;

const renderFilters = () => {
  const { items } = state.projects;
  const languages = [...new Set(items.map(({ language }) => language).filter(Boolean))].sort();

  // 언어가 하나 이하면 필터가 의미 없으므로 숨긴다
  projectFilters.hidden = languages.length < 2;
  if (projectFilters.hidden) {
    projectFilters.innerHTML = '';
    return;
  }

  const options = [
    { value: 'all', label: '전체', count: items.length },
    ...languages.map((language) => ({
      value: language,
      label: language,
      count: items.filter((item) => item.language === language).length,
    })),
  ];

  projectFilters.innerHTML = options.map(({ value, label, count }) => `
    <button class="filter-btn" type="button" data-filter="${escapeHTML(value)}" aria-pressed="${state.filter === value}">
      ${escapeHTML(label)}<span class="filter-count">${count}</span>
    </button>`).join('');
};

const renderProjects = () => {
  const { status, items, message } = state.projects;
  projectsGrid.setAttribute('aria-busy', String(status === 'loading'));

  if (status !== 'success') {
    projectFilters.hidden = true;
    projectsGrid.innerHTML = '';
  }

  if (status === 'loading') {
    projectsStatus.innerHTML = `
      <div class="status-box">
        <span class="spinner" aria-hidden="true"></span>
        <p class="status-title">로딩 중...</p>
      </div>`;
    return;
  }

  if (status === 'error') {
    projectsStatus.innerHTML = `
      <div class="status-box status-error">
        <p class="status-title">프로젝트를 불러올 수 없습니다.</p>
        <p class="status-detail">${escapeHTML(message)}</p>
        <button class="btn btn-primary retry-btn" type="button">다시 시도</button>
      </div>`;
    return;
  }

  if (status === 'empty') {
    projectsStatus.innerHTML = `
      <div class="status-box">
        <p class="status-title">표시할 프로젝트가 없습니다.</p>
        <p class="status-detail">GitHub에 공개 저장소가 생기면 이곳에 자동으로 나타납니다.</p>
      </div>`;
    return;
  }

  if (status === 'success') {
    renderFilters();
    const visible = state.filter === 'all'
      ? items
      : items.filter(({ language }) => language === state.filter);

    projectsStatus.innerHTML = '';
    const count = document.createElement('p');
    count.className = 'status-count';
    count.textContent = `공개 저장소 ${visible.length}개를 표시하고 있습니다.`;
    projectsStatus.append(count);

    projectsGrid.innerHTML = visible.map(projectCardTemplate).join('');
  }
};

const setProjectsState = (patch) => {
  state.projects = { ...state.projects, ...patch };
  renderProjects();
};

const readRepoCache = () => {
  const raw = storage.get(REPO_CACHE_KEY, sessionStorage);
  if (!raw) return null;
  try {
    const { savedAt, repos } = JSON.parse(raw);
    return Date.now() - savedAt < REPO_CACHE_TTL && Array.isArray(repos) ? repos : null;
  } catch {
    return null;
  }
};

const requestRepos = async () => {
  const response = await fetch(REPOS_URL, { headers: { Accept: 'application/vnd.github+json' } });

  // 인증 없는 호출은 시간당 60회까지라서, 넘으면 403(또는 429)이 온다
  if (response.status === 403 || response.status === 429) {
    const reset = Number(response.headers.get('x-ratelimit-reset'));
    const when = reset
      ? `${new Date(reset * 1000).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })} 이후에`
      : '잠시 후';
    throw new Error(`GitHub API 호출 한도(시간당 60회)를 넘었습니다. ${when} 다시 시도해 주세요.`);
  }
  if (!response.ok) {
    throw new Error(`GitHub 서버가 오류를 돌려주었습니다. (HTTP ${response.status})`);
  }
  return response.json();
};

const loadProjects = async ({ useCache = true } = {}) => {
  setProjectsState({ status: 'loading', message: '' });

  if (demoState === 'loading') return; // 로딩 화면을 확인하는 데모: 요청하지 않고 멈춘다

  try {
    if (demoState === 'error') throw new Error('데모 모드에서 만든 오류입니다. 다시 시도를 누르면 실제로 불러옵니다.');

    let repos = demoState === 'empty' ? [] : (useCache ? readRepoCache() : null);
    if (!repos) {
      repos = await requestRepos();
      if (!Array.isArray(repos)) throw new Error('저장소 목록을 확인할 수 없습니다.');
      if (repos.length) storage.set(REPO_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), repos }), sessionStorage);
    }

    const items = repos
      .filter(({ fork, name }) => !fork && name.toLowerCase() !== GITHUB_USER.toLowerCase())
      .map(toProject);

    state.filter = 'all';
    setProjectsState({ status: items.length ? 'success' : 'empty', items });
  } catch (error) {
    const message = error instanceof TypeError
      ? '네트워크에 연결할 수 없습니다. 인터넷 연결을 확인해 주세요.'
      : error.message;
    setProjectsState({ status: 'error', items: [], message });
  }
};

// 다시 시도 버튼은 매번 새로 그려지므로, 부모에 이벤트를 한 번만 걸어 둔다 (이벤트 위임)
projectsStatus.addEventListener('click', ({ target }) => {
  if (!target.closest('.retry-btn')) return;
  demoState = null;
  loadProjects({ useCache: false });
});

projectFilters.addEventListener('click', ({ target }) => {
  const button = target.closest('.filter-btn');
  if (!button) return;
  state.filter = button.dataset.filter;
  renderProjects();
});

loadProjects();

/* =========================================================
   흐름 3. 폼: 입력 → 유효성 상태 변경 → 에러 메시지 표시/숨김
   ========================================================= */
const form = $('#contact-form');
const formSuccess = $('#form-success');
const formError = $('#form-error');
const submitButton = $('button[type="submit"]', form);
const endpoint = form.getAttribute('action') || '';
const canSend = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
const messageCount = $('#message-count');
const FIELD_NAMES = ['name', 'email', 'message'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validators = {
  name: (value) => {
    if (!value) return '이름을 입력해 주세요.';
    if (value.length < 2) return '이름은 2자 이상 입력해 주세요.';
    return '';
  },
  email: (value) => {
    if (!value) return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value)) return '이메일 형식이 올바르지 않습니다. 예: name@example.com';
    return '';
  },
  message: (value) => {
    if (!value) return '메시지를 입력해 주세요.';
    if (value.length < MIN_MESSAGE_LENGTH) return `메시지는 ${MIN_MESSAGE_LENGTH}자 이상 입력해 주세요. (지금 ${value.length}자)`;
    return '';
  },
};

const getValue = (name) => form.elements[name].value.trim();

const renderFieldError = (name) => {
  const input = form.elements[name];
  const error = state.form.errors[name];
  $(`#${name}-error`).textContent = error;
  input.setAttribute('aria-invalid', String(Boolean(error)));
  input.closest('.form-field').classList.toggle('invalid', Boolean(error));
};

const renderSubmission = () => {
  const { sending, successMessage, sendError } = state.form;
  submitButton.disabled = sending;
  submitButton.textContent = sending ? '보내는 중…' : (canSend ? '보내기' : '입력 확인');
  form.setAttribute('aria-busy', String(sending));
  FIELD_NAMES.forEach((field) => { form.elements[field].readOnly = sending; });
  formSuccess.textContent = successMessage;
  formSuccess.hidden = !successMessage;
  formError.textContent = sendError;
  formError.hidden = !sendError;
};

const validateField = (name) => {
  state.form.errors[name] = validators[name](getValue(name));
  renderFieldError(name);
  return !state.form.errors[name];
};

// 처음 입력할 때부터 빨간 글씨가 뜨지 않도록, 한 번 벗어난(blur) 칸부터 실시간 검사한다
form.addEventListener('focusout', ({ target }) => {
  const { name } = target;
  if (!validators[name] || !getValue(name)) return;
  state.form.touched[name] = true;
  validateField(name);
});

form.addEventListener('input', ({ target }) => {
  const { name } = target;
  if (!validators[name]) return;

  if (name === 'message') messageCount.textContent = `${getValue('message').length}자`;
  if (state.form.successMessage || state.form.sendError) {
    state.form.successMessage = '';
    state.form.sendError = '';
    renderSubmission();
  }
  if (state.form.touched[name]) validateField(name);
});

form.addEventListener('submit', async (event) => {
  event.preventDefault(); // 페이지가 새로고침되며 서버로 전송되는 기본 동작을 막는다
  if (state.form.sending) return;

  FIELD_NAMES.forEach((name) => { state.form.touched[name] = true; });
  const results = FIELD_NAMES.map(validateField); // every 대신 map: 모든 칸의 에러를 한 번에 보여 준다
  const firstInvalid = FIELD_NAMES.find((name, index) => !results[index]);

  if (firstInvalid) {
    form.elements[firstInvalid].focus();
    return;
  }

  if (!canSend) {
    state.form.successMessage = '입력한 내용이 올바릅니다. 이메일은 전송되지 않았습니다.';
    renderSubmission();
    return;
  }

  const data = new FormData();
  FIELD_NAMES.forEach((key) => data.set(key, getValue(key)));
  state.form.sending = true;
  state.form.successMessage = '';
  state.form.sendError = '';
  renderSubmission();
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
      signal: controller.signal,
    });
    if (!response.ok) {
      state.form.sendError = response.status === 429
        ? '지금은 문의가 많습니다. 잠시 후 다시 보내 주세요.'
        : '메시지를 보내지 못했습니다. 내용을 확인한 뒤 다시 시도해 주세요.';
      return;
    }
    const result = await response.json();
    if (result.ok !== true) throw new Error('Unconfirmed submission');
    state.form.successMessage = '문의가 접수되었습니다. 남겨 주신 이메일로 답변드리겠습니다.';
    form.reset();
    messageCount.textContent = '0자';
    FIELD_NAMES.forEach((field) => { state.form.touched[field] = false; });
  } catch {
    state.form.sendError = '접수 여부를 확인할 수 없습니다. 네트워크 연결을 확인해 주세요.';
  } finally {
    window.clearTimeout(timer);
    state.form.sending = false;
    renderSubmission();
  }
});

if (!canSend) {
  $('#contact-notice').textContent = '현재는 입력 내용만 확인할 수 있습니다. 이메일은 전송되지 않습니다.';
}
renderSubmission();

/* =========================================================
   푸터 연도
   ========================================================= */
$('#year').textContent = String(new Date().getFullYear());
