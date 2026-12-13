# 나를 소개하는 웹페이지 — Codyssey_1-1

Codyssey AI/SW 기초 「나를 소개하는 웹페이지 처음부터 만들기」 수행 기록입니다. HTML, CSS, JavaScript로 자기소개 페이지를 만들고 GitHub Pages에 배포했습니다. 방문자는 GitHub에 공개한 프로젝트를 언어별로 골라 보고 문의를 남길 수 있습니다.

[배포 사이트 열기](https://timmy51840.github.io/Codyssey_1-1/) · [소스 코드](https://github.com/timmy51840/Codyssey_1-1) · [실행 화면](#8-실행-화면)

**프로젝트 카드는 어디서 왔을까요?** [원본 HTML의 Projects 영역](index.html#L116-L126)에는 카드를 넣을 빈 칸만 있습니다. [배포 화면](https://timmy51840.github.io/Codyssey_1-1/#projects)에서는 그 자리에 카드가 보입니다. 두 화면 사이에서 어떤 일이 일어나는지, 또 사용자가 Python을 누르면 왜 일부만 남는지 실제 코드와 실행 결과로 살펴봅니다.

## 목차

1. [실행 환경과 실행 방법](#1-실행-환경과-실행-방법)
2. [수행 항목 체크리스트](#2-수행-항목-체크리스트)
3. [저장소 구조와 기준값](#3-저장소-구조와-기준값)
4. [실행 기록과 상태 변화](#4-실행-기록과-상태-변화)
5. [개념 정리 (과제 목표)](#5-개념-정리-과제-목표)
   - [5.1 시맨틱 태그](#51-시맨틱-태그와-문서-구조) · [5.2 Flexbox와 Grid](#52-flexbox와-grid) · [5.3 DOM과 이벤트](#53-dom-선택과-이벤트-등록)
   - [5.4 화살표 함수와 배열](#54-화살표-함수-구조분해-할당-배열-메서드) · [5.5 비동기 처리](#55-fetch와-비동기-처리) · [5.6 다크 모드의 동작 원리](#56-이벤트에서-상태-변경을-거쳐-화면까지)
6. [검증 결과와 트러블슈팅](#6-검증-결과와-트러블슈팅)
7. [직접 설명해 보기](#7-직접-설명해-보기)
8. [실행 화면](#8-실행-화면)

## 1. 실행 환경과 실행 방법

### 브라우저에서 확인하기

[사이트](https://timmy51840.github.io/Codyssey_1-1/)를 열고 **프로젝트 보기**를 누릅니다. 언어 버튼을 눌렀다가 **전체**로 돌아오고, 화면 위쪽에서 테마를 바꾼 다음 새로고침해 봅니다. 필터와 테마 중 어느 쪽이 남는지 비교하는 실습입니다.

| 구분 | 사용한 기술과 역할 |
|---|---|
| 페이지 구조 | HTML5로 제목, 탐색 메뉴, 카드가 들어갈 자리, 문의 양식을 만듭니다. |
| 화면 배치 | CSS 변수, Flexbox, Grid, 미디어 쿼리로 색상과 배치를 정합니다. |
| 동작 | JavaScript의 DOM API, 이벤트, `fetch`, Web Storage, Intersection Observer를 사용합니다. |
| 외부 서비스 | 공개 저장소를 읽는 GitHub REST API와 문의를 받는 Formspree를 연결했습니다. |
| 개발과 배포 | VS Code와 Live Server로 로컬에서 실행합니다. GitHub Pages는 `main` 브랜치의 루트를 게시합니다. |

브라우저에서 별도의 설치나 빌드 없이 동작합니다. React, Vue, jQuery, Bootstrap, Tailwind 같은 외부 라이브러리를 사용하지 않았습니다. 아이콘은 SVG, 글꼴은 사용자 기기에 설치된 글꼴을 사용합니다.

### 로컬에서 실행하기

```sh
git clone https://github.com/timmy51840/Codyssey_1-1.git
cd Codyssey_1-1
```

1. VS Code에서 내려받은 폴더를 열고 [추천 확장](.vscode/extensions.json)인 **Live Server**를 설치합니다.
2. [index.html](index.html)을 열고 상태 표시줄의 **Go Live**를 누릅니다. [설정한 포트](.vscode/settings.json)는 5500이며 기본 주소는 `http://127.0.0.1:5500/`입니다.
3. 개발자 도구에서 **Elements**로 현재 문서 구조를, **Network**로 요청을, **Application**으로 브라우저에 저장된 값을 확인합니다.

> **문의 폼 실습 시 주의**
>
> 로컬에서 실행해도 [문의 양식의 `action`](index.html#L134-L157)은 공개 사이트와 같은 Formspree 주소입니다. 입력 검사만 보려면 빈 상태로 **보내기**를 누르세요. 내 사이트로 복제할 때는 주소를 본인 폼으로 바꾸세요. 올바른 주소가 없으면 이 코드에서는 **입력 확인**만 가능합니다.

## 2. 수행 항목 체크리스트

### 필수 항목

| 항목 | 구현한 내용 | 확인할 곳 |
|---|---|---|
| 기본 구성 | HTML, 외부 CSS, 외부 JS, 이미지 폴더 분리. `defer`로 스크립트 연결 | [문서 시작부](index.html#L1-L14) |
| 시맨틱 구조 | Hero, About, Skills, Projects, Contact, Footer. 로고와 메뉴로 모두 이동 가능 | [메뉴](index.html#L16-L39) · [본문과 푸터](index.html#L42-L171) |
| 접근성 | 프로필 이미지 대체 텍스트, 입력칸과 레이블 연결, 본문 건너뛰기 | [프로필](index.html#L61-L79) · [폼](index.html#L134-L157) |
| 반응형 배치 | 모바일 우선 스타일, 상단 메뉴는 Flexbox, 프로젝트 목록은 Grid | [내비게이션](css/style.css#L267-L322) · [Grid](css/style.css#L685-L689) |
| 시각 효과 | CSS 변수와 다크 테마, 버튼과 카드에 마우스를 올릴 때 전환 및 그림자 | [색상과 간격](css/style.css#L6-L78) · [버튼](css/style.css#L178-L225) |
| DOM과 이벤트 | `const`와 `let`, `querySelector`와 `querySelectorAll`, `addEventListener`. HTML의 `onclick`과 인라인 스타일은 사용하지 않음 | [선택 함수](js/main.js#L24-L31) · [메뉴 처리](js/main.js#L106-L147) |
| 모바일 메뉴 | 버튼으로 열기와 닫기, 메뉴 선택·바깥 클릭·Esc로 닫기 | [toggleMenu](js/main.js#L110-L147) |
| 스크롤 | 앵커 이동, 내비게이션 배경 변경, 맨 위로 버튼, 요소 등장 효과 | [스크롤 처리](js/main.js#L152-L229) |
| 다크 모드 | 테마 전환과 선택 저장, 새로고침 후 복원 | [setTheme](js/main.js#L73-L101) |
| 폼 입력 검증 | 이름·이메일·메시지 검사, 오류 표시와 첫 오류 칸으로 포커스 이동 | [검증과 제출](js/main.js#L490-L575) |
| ES6+ 문법 | 화살표 함수, 구조분해 할당, 템플릿 리터럴, `map`, `filter`, `forEach` | [카드와 필터](js/main.js#L282-L344) |
| 비동기 데이터 | GitHub에서 내 저장소를 받아 로딩·성공·오류·빈 목록으로 구분하고 재시도 제공 | [요청과 예외](js/main.js#L415-L475) |
| 상태와 화면 | 테마, 프로젝트, 문의 폼의 상태를 각각 렌더링 함수에 반영 | [실행 기록](#4-실행-기록과-상태-변화) |
| 배포와 제출 자료 | [공개 주소](https://timmy51840.github.io/Codyssey_1-1/), 소스와 실행 방법, 화면 캡처 | [스크린샷 모음](docs/screenshots/) |

### 보너스 과제

| 기능 | 동작 방식 | 확인 방법 |
|---|---|---|
| 언어별 필터 | 중복 언어를 제거하고 개수와 함께 버튼을 만듭니다. 언어가 두 종류 이상일 때 표시합니다. | [Projects](https://timmy51840.github.io/Codyssey_1-1/#projects)에서 언어를 바꿔 봅니다. |
| 타이핑 효과 | [startTyping](js/main.js#L234-L267)이 `slice`로 보여 줄 글자 수를 늘렸다 줄이면서 세 문구를 순환합니다. | 처음 화면의 소개 문구를 봅니다. 동작 줄이기 설정을 켜고 새로고침하면 첫 문구를 고정합니다. |
| 실제 폼 전송 | 별도 SDK 없이 `fetch`로 Formspree에 이름·이메일·메시지를 보냅니다. | [전송 상태 처리](js/main.js#L557-L615)에서 접수 확인과 실패 처리를 구분합니다. |
| 시스템 테마 감지 | 사용자가 직접 고른 테마가 없을 때 `prefers-color-scheme`을 따릅니다. | 처음 방문한 브라우저에서 운영체제의 밝은 모드와 어두운 모드를 바꿉니다. |

**보충**으로 현재 읽고 있는 본문 섹션의 메뉴 강조, 메시지 글자 수 표시, 움직임 줄이기 설정 대응, GitHub 응답 재사용을 추가했습니다.

## 3. 저장소 구조와 기준값

```text
Codyssey_1-1/
├── index.html              페이지의 구조와 정적인 내용
├── css/style.css           색상, 간격, 배치, 전환 효과, 미디어 쿼리
├── js/main.js              상태, 이벤트 처리, 네트워크 요청, 렌더링
├── images/
│   ├── profile.svg         자기소개 이미지
│   └── favicon.svg         탭 아이콘
├── docs/screenshots/       화면별 캡처 10장
├── .vscode/                추천 확장과 Live Server 설정
└── .nojekyll               정적 파일 배포 설정
```

### 기준값을 바꾸려면

| 동작 | 현재 값 | 코드에서 찾을 이름 |
|---|---|---|
| 상단 배경과 그림자 | 세로 스크롤 60px 이상 | `NAV_SCROLL_THRESHOLD` |
| 맨 위로 버튼 | 세로 스크롤 300px 이상 | `SCROLL_TOP_THRESHOLD` |
| 등장 효과의 관찰 임계값 | `0.2`, 대상 면적의 20% | `REVEAL_THRESHOLD` |
| 태블릿과 데스크톱 스타일 | 768px 이상, 1024px 이상 | `@media (min-width: …)` |
| 카드 최소 폭과 간격 | 260px, 1.5rem | `.projects-grid`와 `--space-5` |
| GitHub 응답 재사용 | 같은 탭에서 10분 | `REPO_CACHE_TTL` |
| 이름과 메시지 | 앞뒤 공백을 제거하고 각각 2자, 10자 이상 | `validators.name`, `MIN_MESSAGE_LENGTH` |
| 문의 전송 대기 | 15초 후 요청 중단 | `AbortController`와 `setTimeout` |

[JavaScript 기준값](js/main.js#L6-L19) · [CSS 변수](css/style.css#L6-L54) · [반응형 규칙](css/style.css#L953-L1071)

한 가지 값을 바꿀 때 함께 볼 곳도 있습니다. 예를 들어 메뉴가 펼쳐지는 폭을 바꾸면 CSS의 미디어 쿼리와 [모바일 메뉴 상태를 정리하는 JS](js/main.js#L144-L147)를 같이 확인해야 합니다. 메시지 최소 길이를 바꾸면 [입력 예시 문구](index.html#L145-L150)도 함께 맞춥니다.

## 4. 실행 기록과 상태 변화

**이벤트**는 버튼 클릭처럼 발생한 일이고, **상태**는 지금 무엇을 보여 줘야 할지 판단할 때 쓰는 값입니다. **렌더링**은 그 값에 맞춰 사용자가 볼 내용을 만드는 과정입니다. 다음 두 실습은 같은 화면에서 무엇이 저장되고 무엇이 다시 계산되는지 보여 줍니다.

### 4.1 테마를 바꾸고 새로고침하기

저장된 설정이 없는 밝은 환경에서 시작했습니다. 개발자 도구의 Elements에서 `<html>`을, Application의 Local Storage에서 `theme`을 확인했습니다.

| 시점 | JS의 `state.theme` | HTML의 `data-theme` | 저장소의 `theme` | 화면 |
|---|---|---|---|---|
| 첫 방문 | `light` | `light` | 없음 | 밝은 배경 |
| 달 버튼 클릭 | `dark` | `dark` | `dark` | 어두운 배경 |
| 새로고침 | `dark` | `dark` | `dark` | 어두운 배경 유지 |

첫 줄에서 저장된 값이 없는데도 밝은 화면인 이유는 운영체제의 설정을 읽었기 때문입니다. 마지막 줄에서는 새로 실행된 JavaScript가 저장된 문자열을 다시 읽어 같은 화면을 만들었습니다.

### 4.2 프로젝트를 언어별로 걸러 보기

2026년 12월 14일 Chrome에서 확인한 결과입니다. 공개 저장소 수와 대표 언어는 이후 달라질 수 있습니다.

| 조작 | `state.filter` | 전체 데이터 수 | 화면의 카드 수 | GitHub 목록 요청 누계 |
|---|---|---:|---:|---:|
| 첫 조회 | `all` | 5 | 5 | 1 |
| 같은 탭에서 새로고침 | `all` | 5 | 5 | 1 |
| Python 버튼 안의 숫자 클릭 | `Python` | 5 | 3 | 1 |

**왜 다섯 개 중 두 개가 없어져도 다시 내려받을 필요가 없을까요?** `state.projects.items`에 원본이 남아 있습니다. 필터로 만든 새 배열만 카드로 바꾸므로 **전체**를 고르면 원본 다섯 개를 바로 쓸 수 있습니다. 새로고침 때 요청 수가 늘지 않은 이유는 별개입니다. 같은 탭에 저장해 둔 응답을 재사용했습니다.

실제 값을 비교하려면 Projects 화면을 열고 개발자 도구의 Console에서 아래 식을 실행합니다. 원본 목록과 그려진 카드의 개수를 읽기만 합니다. 언어 버튼을 누른 다음 같은 식을 한 번 더 실행해 보세요.

```js
console.table({
  선택: state.filter,
  전체: state.projects.items.length,
  표시: document.querySelectorAll('#projects-grid article').length,
});
```

### 4.3 다른 기능도 같은 방식으로 읽기

| 사용자 행동 | 코드에서 바뀌는 값 | 화면에 나타나는 변화 |
|---|---|---|
| 오류 상태에서 다시 시도 | `state.projects.status`가 `loading`을 거쳐 새 결과로 변경 | 오류 안내 대신 로딩 표시, 이후 카드 또는 안내 문구 |
| 이메일을 잘못 쓰고 다른 칸으로 이동 | `state.form.errors.email`에 오류 문구 저장 | 입력칸 아래 메시지와 `aria-invalid` 갱신 |
| 언어 버튼 클릭 | `state.filter` 변경 | 개수, 선택 버튼, 카드 목록 갱신 |
| 유효한 문의 제출 | `state.form.sending`이 `true`로 변경 | 보내기 버튼 잠금, 입력칸 읽기 전용 |
| 모바일 메뉴 클릭 | `active` 클래스를 토글하고 그 결과를 `state.menuOpen`에 기록 | 메뉴 표시와 버튼 모양, `aria-expanded` 변경 |

메뉴는 먼저 DOM의 클래스를 바꾸고 그 결과를 읽습니다. 테마처럼 상태를 먼저 바꾸는 기능과 처리 순서가 다릅니다. 코드에서 값을 처음 바꾸는 줄을 찾으면 두 방식을 구별할 수 있습니다.

## 5. 개념 정리 (과제 목표)

### 5.1 시맨틱 태그와 문서 구조

**화면에 같은 글자가 보인다면 태그는 왜 구별할까요?**

`<div>Projects</div>`와 `<h2>Projects</h2>`의 글자 크기를 CSS로 똑같이 만들 수 있습니다. 그래도 두 번째 요소는 문서의 2단계 제목입니다. 화면 읽기 프로그램으로 제목을 건너가며 탐색하거나, 다른 개발자가 문서의 큰 구성을 찾을 때 이 차이가 드러납니다. 이처럼 내용의 역할을 표시하는 태그를 **시맨틱 태그**라고 합니다.

이 페이지에서는 먼저 반복해서 쓰는 탐색 영역과 본문, 문서의 끝을 나눴습니다. 다음으로 본문을 방문자가 찾아갈 주제별로 나눴습니다.

```text
body
├─ header
│  └─ nav          로고와 메뉴, 테마·모바일 메뉴 버튼
├─ main
│  ├─ section      Hero      h1 인사말, 프로젝트 보기와 연락하기
│  ├─ section      About     h2 자기소개, figure 안의 프로필 이미지
│  ├─ section      Skills    h2 보유 기술, 분야별 article
│  ├─ section      Projects  h2 프로젝트, 저장소별 article
│  └─ section      Contact   h2 문의, form 안의 입력칸
└─ footer          저작권과 관련 링크
```

미션의 여섯 영역 중 다섯 개가 `main` 안의 `section`입니다. Footer는 페이지 전체에 관한 정보여서 `main` 뒤의 `footer`로 뒀습니다. Hero의 제목은 `h1`, 그 외 본문 섹션의 제목은 `h2`, 개별 프로젝트 이름은 `h3`입니다.

| 어떤 기준으로 선택했나 | 이 페이지의 예 |
|---|---|
| 주제가 바뀌는가? | 자기소개와 프로젝트는 각각 `section`입니다. |
| 한 항목을 떼어 놓아도 무엇을 설명하는지 알 수 있는가? | 제목, 설명, 사용 언어, 링크가 있는 프로젝트 카드 한 장은 `article`입니다. |
| 여러 요소의 너비와 간격만 함께 제어하면 되는가? | `div.container`로 묶습니다. 배치용 묶음마다 제목을 만들 필요는 없습니다. |

[메뉴의 `href="#projects"`](index.html#L20-L26)는 [본문의 `id="projects"`](index.html#L117-L125)를 가리킵니다. 이와 별도로 `aria-labelledby="projects-title"`은 이 영역에 붙일 이름을 `<h2 id="projects-title">`에서 가져옵니다. 하나는 이동할 위치를, 다른 하나는 읽어 줄 이름을 정합니다.

**직접 확인** — Contact에서 ‘이메일’이라는 글자를 클릭하면 입력칸에 커서가 들어갑니다. [`label`의 `for`와 `input`의 `id`](index.html#L140-L144)가 모두 `email`이어서 브라우저가 두 요소의 관계를 이해합니다. 여기에 별도 클릭 함수를 쓸 필요가 없습니다.

### 5.2 Flexbox와 Grid

**로고 옆의 메뉴와 프로젝트 카드에는 왜 다른 배치를 썼을까요?**

Flexbox는 주축 하나를 기준으로 항목을 배치합니다. 가로 또는 세로를 주축으로 정할 수 있고, 줄바꿈을 허용하면 각 줄이 남는 공간을 따로 나눕니다. Grid는 여러 줄이 같은 열의 경계를 공유할 수 있습니다. 두 번째 줄의 첫 카드가 첫 번째 줄의 첫 카드와 같은 폭으로 서야 할 때 유용합니다.

```text
Flexbox   [로고]              [메뉴 묶음] [버튼 묶음]

Grid      [카드 1] [카드 2] [카드 3]
          [카드 4] [카드 5]
```

#### 메뉴를 한 줄에 배치하기

[상단 메뉴의 CSS](css/style.css#L267-L317)에서 배치와 관계된 선언을 추렸습니다.

```css
.nav {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.nav-buttons {
  display: flex;
  align-items: center;
  margin-left: auto;
}
```

기본 주축은 가로입니다. `align-items: center`는 그 수직 방향에서 로고와 버튼의 중심을 맞춥니다. 모바일에서는 버튼 묶음 앞의 `margin-left: auto`가 남는 공간을 차지해 버튼이 오른쪽으로 갑니다. [768px 이상](css/style.css#L966-L991)이 되면 이 여백을 메뉴 쪽으로 옮기고 메뉴를 가로로 펼칩니다. 작은 화면에서 펼친 메뉴는 `flex-direction: column`으로 세로로 나옵니다.

#### 같은 폭의 카드가 몇 장 들어갈지 계산하기

[프로젝트 카드의 CSS](css/style.css#L685-L689)입니다.

```css
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-5);
}
```

- `minmax(260px, 1fr)`은 열 하나의 최소 폭을 260px로 정하고 남은 공간을 같은 비율로 나눕니다.
- `repeat(auto-fit, …)`은 들어갈 수 있는 만큼 열을 반복하고 사용하지 않는 빈 열을 접습니다.
- `gap`은 카드 사이의 간격입니다. 기본 글꼴 크기가 16px일 때 `1.5rem`은 24px입니다.

카드 두 장에는 최소 `260 × 2 + 24 = 544px`, 세 장에는 `260 × 3 + 24 × 2 = 828px`이 필요합니다. 여기서 비교할 폭은 브라우저 전체 폭에서 좌우 여백을 뺀 **카드 영역의 실제 폭**입니다.

| 브라우저 폭 | 카드 영역 폭 | 실제 배치 | 상단 메뉴 |
|---:|---:|---|---|
| 390px | 358px | 1열 | 햄버거 |
| 575px | 543px | 1열 | 햄버거 |
| 576px | 544px | 2열 | 햄버거 |
| 767px | 735px | 2열 | 햄버거 |
| 768px | 704px | 2열 | 가로 메뉴 |
| 800px | 736px | 2열 | 가로 메뉴 |
| 891px | 827px | 2열 | 가로 메뉴 |
| 892px | 828px | 3열 | 가로 메뉴 |
| 1440px | 1056px | 3열 | 가로 메뉴 |

Chrome에서 전체 프로젝트를 선택한 상태로 측정했습니다. 767px에서 768px로 늘릴 때 카드 영역이 오히려 좁아진 이유는 [컨테이너의 좌우 여백](css/style.css#L131-L136)이 각각 16px에서 [32px로 커지기](css/style.css#L956-L964) 때문입니다. 상단 메뉴는 미디어 쿼리가 바꾸고, 카드 열 수는 Grid가 그때그때 이용 가능한 폭을 계산해 정합니다.

**직접 확인** — 개발자 도구의 기기 모드에서 폭을 575px와 576px 사이로 바꿔 보세요. 메뉴는 같은 모습인데 카드 한 장이 옆으로 이동합니다. 이번에는 767px와 768px를 비교하면 메뉴가 달라집니다.

### 5.3 DOM 선택과 이벤트 등록

**개발자 도구에 보이는 카드가 원본 HTML에는 왜 없을까요?**

DOM(Document Object Model)은 브라우저가 HTML을 읽어 메모리에 만든 문서 구조입니다. JavaScript가 그 구조에 요소를 추가하면 Elements에 보이는 현재 문서는 처음 받은 HTML과 달라집니다.

```html
<div class="projects-grid" id="projects-grid" aria-busy="false"></div>
```

[위 한 줄](index.html#L124)은 카드가 들어갈 자리입니다. [renderProjects](js/main.js#L384-L397)가 그 안에 카드 HTML을 넣습니다. 개발자 도구에서 `#projects-grid`를 펼치면 현재 표시 중인 `article`들을 확인할 수 있습니다.

#### 요소를 찾기

[선택을 돕는 함수 두 개](js/main.js#L24-L25)를 직접 정의했습니다.

```js
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
```

| 선택 방식 | 반환값 | 사용한 예 |
|---|---|---|
| `document.querySelector('.theme-toggle')` | 클래스가 일치하는 첫 요소. 없으면 `null` | 테마 버튼 하나 선택 |
| `$('#contact-form')` | 해당 ID를 가진 첫 요소 | 문의 폼 선택 |
| `$$('.nav-link')` | 일치한 요소들을 배열로 변환한 결과 | 여러 메뉴에 현재 위치 표시 |
| `$('button[type="submit"]', form)` | 탐색 범위를 `form` 내부로 한정한 결과 | 다른 버튼과 보내기 버튼 구별 |

`.`은 클래스, `#`은 ID를 고릅니다. `$`와 `$$`는 이 파일의 함수 이름입니다. 브라우저의 `querySelectorAll` 자체는 NodeList를 돌려주며, 여기서는 `[...목록]`으로 배열을 만들었습니다. [`defer`로 연결한 스크립트](index.html#L10-L11)는 브라우저가 HTML을 다 읽은 뒤 실행되므로 버튼을 찾을 때 해당 요소가 이미 만들어져 있습니다.

#### 이벤트가 도착했을 때 실행하기

[모바일 메뉴](js/main.js#L115-L136)에서 실제로 사용하는 코드입니다.

```js
const toggleMenu = () => {
  navMenu.classList.toggle('active');
  navToggle.classList.toggle('active');
  state.menuOpen = navMenu.classList.contains('active');
  syncMenuA11y();
};

navToggle.addEventListener('click', toggleMenu);
```

마지막 줄에서 `toggleMenu`는 **나중에 부를 함수**입니다. `toggleMenu()`라고 쓰면 등록하는 시점에 바로 실행해 버립니다. 실제로 클릭이 들어오면 `toggle`이 없는 클래스를 붙이거나 있는 클래스를 뗍니다. CSS는 [`.nav-menu.active`](css/style.css#L318-L322)를 이용해 메뉴를 보이게 하고, `syncMenuA11y`는 열린 상태를 `aria-expanded`에 기록합니다.

| 이벤트 | 발생하는 순간 | 페이지의 반응 |
|---|---|---|
| `click` | 메뉴나 테마 버튼을 누름 | 메뉴를 열거나 테마를 바꿈 |
| `keydown` | 메뉴가 열렸을 때 Esc를 누름 | 메뉴를 닫고 버튼으로 초점을 돌림 |
| `scroll` | 문서가 위아래로 움직임 | 다음 화면 갱신 시점에 배경과 맨 위로 버튼을 조정 |
| `input` | 입력칸 내용이 바뀜 | 글자 수와 이미 검사한 칸의 오류를 갱신 |
| `focusout` | 입력칸에서 초점이 빠져나감 | 내용이 있는 칸을 검사 |
| `submit` | 폼을 제출함 | 기본 제출을 막고 모든 칸을 검사 |

#### 새로 만들어진 버튼도 클릭이 되는 이유

필터를 누르면 [renderFilters](js/main.js#L320-L344)가 버튼을 다시 만듭니다. 예전 버튼에 등록한 함수만으로는 새 버튼의 클릭을 받을 수 없습니다. 이 때문에 [계속 남아 있는 부모에 클릭 함수를 한 번 연결](js/main.js#L468-L473)했습니다.

```js
projectFilters.addEventListener('click', ({ target }) => {
  const button = target.closest('.filter-btn');
  if (!button) return;
  state.filter = button.dataset.filter;
  renderProjects();
});
```

버튼 안의 숫자 `3`을 누르면 최초 대상은 `span`일 수 있습니다. 클릭이 부모로 전달되는 성질을 **이벤트 버블링**이라고 합니다. 부모에서 `closest`로 가장 가까운 버튼을 찾아 처리하는 기법이 **이벤트 위임**입니다. 버튼 바깥의 여백을 누르면 일치하는 버튼이 없어 그대로 돌아갑니다.

### 5.4 화살표 함수, 구조분해 할당, 배열 메서드

**GitHub가 보낸 데이터 한 건이 카드 한 장으로 바뀌는 과정을 작은 예시로 따라가 봅니다.** 아래 자바스크립트는 설명용 예시입니다. 이름과 별 개수는 임의로 정했습니다.

```js
const repos = [
  { name: '가계부', language: 'Python', stargazers_count: 5 },
  { name: '소개 페이지', language: 'JavaScript', stargazers_count: 2 },
  { name: '퀴즈', language: 'Python', stargazers_count: 1 },
];
```

중괄호 `{}` 하나는 이름, 언어, 별 개수를 함께 담은 **객체**입니다. 대괄호 `[]`는 순서가 있는 **배열**입니다. `repos[0]`은 첫 번째 객체이고 `repos[0].name`은 그 안의 문자열 `'가계부'`입니다.

#### 필요한 값만 꺼내기

```js
const { name, stargazers_count: stars } = repos[0];
console.log(name, stars); // 가계부 5
```

이 문법이 **구조분해 할당**입니다. `name`은 같은 이름으로 꺼내고, `stargazers_count`는 이 코드 안에서 `stars`라는 짧은 이름으로 받습니다. 원본의 키는 그대로 남습니다. 실제 [toProject](js/main.js#L282-L300)에서는 `html_url`을 `url`로, `pushed_at`을 `pushedAt`으로도 바꿔 받습니다.

#### 함수를 값으로 넘기기

아래 세 함수는 이 예시에서 같은 판단을 합니다. 배열이 항목마다 불러 줄 함수를 **콜백**이라고 합니다.

```js
function isPython(repo) {
  return repo.language === 'Python';
}

const byLanguage = (repo) => repo.language === 'Python';
const byField = ({ language }) => language === 'Python';
```

`=>` 왼쪽은 입력이고 오른쪽은 수행할 작업입니다. 오른쪽이 표현식 하나라면 그 결과를 곧바로 돌려줍니다. `=> { ... }`처럼 본문을 중괄호로 감싸면 반환값이 필요한 곳에는 `return`을 써야 합니다. 실제 `toProject`의 `=> ({ ... })`는 객체를 반환하기 위해 괄호를 한 겹 더 쓴 형태입니다.

#### 선별과 변환을 구분하기

```js
const selected = repos.filter(byField);
const names = selected.map(({ name }) => name);
console.log(names);                         // ['가계부', '퀴즈']
console.log(repos.length, selected.length); // 3 2
selected.forEach(({ name }) => console.log(name));
```

| 연산 | 항목마다 묻는 질문 | 이 예시에서 얻는 것 |
|---|---|---|
| `filter` | 이 항목을 남길까? | 3개 중 조건을 만족하는 객체 2개 |
| `map` | 이 항목을 무엇으로 바꿀까? | 두 객체에서 꺼낸 이름 2개 |
| `forEach` | 이 항목에 어떤 작업을 할까? | 이름을 한 번씩 출력. 메서드의 반환값은 `undefined` |
| `join('')` | 문자열 사이에 무엇을 끼울까? | 배열의 문자열을 구분자 없이 붙인 문자열 하나 |

#### 실제 카드 만들기

[renderProjects](js/main.js#L384-L397)에서 두 부분을 발췌했습니다.

```js
const visible = state.filter === 'all'
  ? items
  : items.filter(({ language }) => language === state.filter);

projectsGrid.innerHTML = visible.map(projectCardTemplate).join('');
```

선택값이 `'all'`이면 원래 배열을 사용합니다. 그 외에는 해당 언어만 남깁니다. [projectCardTemplate](js/main.js#L302-L318)은 각 항목을 `<article>`로 시작하는 문자열로 바꿉니다. 이때 백틱 안의 `${…}` 자리에 계산한 값을 끼워 넣는 문법이 **템플릿 리터럴**입니다.

`textContent`에 `'<b>점심</b>'`을 넣으면 태그를 포함한 글자가 그대로 보이고, `innerHTML`에 넣으면 브라우저가 태그로 해석합니다. 그래서 단순한 개수와 안내 문구는 `textContent`로 쓰고, 카드 안의 이름과 설명 등 외부에서 온 텍스트는 [escapeHTML](js/main.js#L27-L31)을 거쳐 HTML 문법으로 해석될 문자를 바꿉니다.

### 5.5 fetch와 비동기 처리

**목록을 기다리는 동안에도 왜 다크 모드 버튼을 누를 수 있을까요?**

API는 프로그램끼리 어떤 주소에 무엇을 요청하고 어떤 형식으로 응답을 받을지 정한 약속입니다. 이 페이지는 [GitHub 공개 저장소 목록](https://api.github.com/users/timmy51840/repos?sort=pushed&per_page=100)을 `GET`으로 요청합니다. 주소의 `sort=pushed`는 최근 푸시 순서를, `per_page=100`은 한 번에 받을 최대 개수를 정합니다. 현재 코드는 첫 페이지를 사용합니다.

주소를 직접 열면 카드 대신 중괄호와 대괄호로 이루어진 JSON 텍스트가 보입니다. 아래는 [requestRepos](js/main.js#L415-L430)와 [loadProjects](js/main.js#L432-L459)의 역할을 한 함수로 줄인 **설명용 코드**입니다. 실제 코드의 캐시, 데모, 오류별 안내를 생략했습니다.

```js
async function getNames(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('목록 요청 실패');
  const repos = await response.json();
  return repos.map(repo => repo.name);
}
```

| 코드 | 이 줄에서 일어나는 일 |
|---|---|
| `async function` | 함수 호출 결과가 나중에 완료될 작업을 나타내는 Promise가 됩니다. |
| `fetch(url)` | 브라우저가 서버에 요청을 보냅니다. |
| `await fetch(url)` | 응답을 받을 때까지 이 함수의 다음 줄 실행을 미룹니다. 그동안 브라우저는 다른 이벤트를 처리할 수 있습니다. |
| `response.ok` | HTTP 상태가 성공 범위인지 확인합니다. 403 같은 응답도 서버에서 답을 받은 것이므로 직접 검사해야 합니다. |
| `await response.json()` | 응답 본문을 끝까지 읽고 JSON을 JavaScript 값으로 해석합니다. |
| `return repos.map(...)` | 예시에서는 이름 배열을 반환합니다. 실제 사이트는 카드에 필요한 다른 필드도 꺼냅니다. |

커피를 주문한 뒤 진동벨이 울릴 때까지 자리를 잡을 수 있는 것과 비슷합니다. 응답을 기다리는 작업은 멈춰 있지만 페이지의 다른 기능은 움직입니다. 다만 응답을 받은 뒤 큰 배열을 가공하는 계산까지 자동으로 다른 곳에서 실행되는 것은 아닙니다.

#### 응답 하나가 화면 네 가지로 나뉘는 과정

```text
loadProjects()
  ├─ loading 표시
  ├─ 사용할 수 있는 캐시가 있으면 저장된 목록 사용
  └─ 없으면 GitHub에 요청
        ↓
  응답 상태와 배열 형식 확인 → 실패하면 catch → error
        ↓
  포크와 프로필 저장소 제외 → toProject로 카드에 필요한 필드 선택
        ├─ 0건 → empty
        └─ 1건 이상 → success → 언어 필터와 카드 표시
```

`setProjectsState`는 넘겨받은 항목을 기존 상태에 합친 뒤 `renderProjects()`를 호출합니다. [화면을 정하는 조건문](js/main.js#L346-L401)을 아래 링크와 함께 보면 각 분기가 무엇을 보여 주는지 확인할 수 있습니다.

| 직접 열어 보기 | 뜻 | 표시 내용 |
|---|---|---|
| [로딩 데모](https://timmy51840.github.io/Codyssey_1-1/?demo=loading#projects) | 대기 화면을 볼 수 있도록 요청 직전에 멈춤 | 회전 표시와 ‘로딩 중...’ |
| [일반 페이지](https://timmy51840.github.io/Codyssey_1-1/#projects) | 실제 저장소를 불러오거나 같은 탭의 캐시 사용 | 성공하면 프로젝트 개수와 카드 |
| [오류 데모](https://timmy51840.github.io/Codyssey_1-1/?demo=error#projects) | 의도적으로 예외를 만들어 실패 처리 확인 | ‘프로젝트를 불러올 수 없습니다.’와 **다시 시도** |
| [빈 목록 데모](https://timmy51840.github.io/Codyssey_1-1/?demo=empty#projects) | 정상 응답이 빈 배열이었다고 가정 | ‘표시할 프로젝트가 없습니다.’ |

**왜 빈 상태와 오류 상태를 구분할까요?** 빈 배열은 목록을 확인했지만 보여 줄 것이 없다는 뜻입니다. 반대로 요청 실패는 저장소가 몇 개인지 판단할 수 없는 상태입니다. 실패를 ‘0개’로 표시하면 사용자가 실제 프로젝트가 사라졌다고 오해할 수 있습니다. 그래서 오류에는 원인과 재시도 버튼을 붙였습니다.

#### 오류를 어떻게 처리했나

- **HTTP 오류** — 응답의 상태 코드를 보고 `throw`로 오류를 발생시킵니다. 이 구현은 403·429일 때 호출 한도 관련 안내를 보여 줍니다. 한도 재설정 시각을 응답에서 읽을 수 있으면 시각을, 없으면 잠시 뒤 다시 시도하라는 문구를 보여 줍니다.
- **연결 실패** — 요청이 네트워크 오류로 거절되면 `catch`에서 연결 상태를 확인하도록 안내합니다. `catch`는 응답이 배열이 아닌 경우도 처리합니다.
- **재시도** — [다시 시도 버튼 처리](js/main.js#L462-L466)는 데모 상태를 해제하고 `useCache: false`로 요청합니다. 오류 데모에서 재시도를 누르면 실제 API를 사용합니다.

### 5.6 이벤트에서 상태 변경을 거쳐 화면까지

**테마 버튼 하나로 어떻게 페이지 전체의 색상이 바뀔까요?**

[테마 코드](js/main.js#L73-L101)를 실행되는 순서로 따라가 봅니다. 시작할 때 `state.theme`이 `'light'`라고 가정합니다.

**첫째, 클릭 이벤트가 다음 테마를 결정합니다.**

```js
themeToggle.addEventListener('click', () => {
  setTheme(state.theme === 'dark' ? 'light' : 'dark', { save: true });
});
```

`조건 ? 참일 때 값 : 거짓일 때 값`은 삼항 연산자입니다. 현재 테마는 밝으므로 `state.theme === 'dark'`는 거짓입니다. 다음 값으로 `'dark'`가 선택됩니다. `save: true`는 직접 선택한 값을 저장하라는 뜻입니다.

**둘째, 값을 바꾸고 저장한 뒤 렌더링 함수를 부릅니다.**

```js
const setTheme = (theme, { save = false } = {}) => {
  state.theme = theme;
  if (save) storage.set(THEME_STORAGE_KEY, theme);
  renderTheme();
};
```

여기서 `state.theme`은 지금 실행 중인 프로그램의 값이고, `storage.set`은 다음 방문에도 선택을 기억하기 위한 작업입니다. [저장 도우미](js/main.js#L36-L45)는 저장소 쓰기 작업이 실패해도 현재 화면을 바꿀 수 있도록 예외를 처리합니다.

**셋째, JavaScript가 DOM 속성을 고치고 CSS가 새 색을 적용합니다.**

```js
const renderTheme = () => {
  const isDark = state.theme === 'dark';
  root.setAttribute('data-theme', state.theme);
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};
```

`root`는 `document.documentElement`, 즉 `<html>`입니다. [CSS의 두 색상 정의](css/style.css#L6-L78)와 [본문 스타일](css/style.css#L87-L101)에서 관련 줄만 보면 다음과 같습니다.

```css
:root               { --color-bg: #f8fafc; }
[data-theme="dark"] { --color-bg: #0b1120; }
body                { background-color: var(--color-bg); }
```

`<html data-theme="dark">`가 되면 어두운 테마의 변수 값이 적용됩니다. 같은 변수를 참조한 요소가 함께 바뀝니다. 버튼의 `aria-pressed`는 현재 다크 모드가 켜졌음을, `aria-label`은 다음에 누르면 밝은 모드로 바뀐다는 것을 알려 줍니다.

**한 줄을 빼면 무엇이 달라질까요?**

| 가정 | 바로 보이는 결과 | 새로고침 뒤 |
|---|---|---|
| `storage.set(...)`만 생략 | `renderTheme()`가 실행돼 지금은 어두워짐 | 새 선택이 남지 않아 이전 설정이나 시스템 설정을 따름 |
| 클릭 때 `renderTheme()`만 생략 | 변수와 저장값은 바뀌지만 HTML 속성이 그대로라 화면이 유지됨 | 시작할 때 정상적으로 렌더링하면 저장했던 어두운 모드가 보임 |
| 두 작업을 모두 실행 | 즉시 어두워짐 | 저장소 사용이 가능하면 어두운 모드 유지 |

이 비교에서 ‘계산한 값’, ‘화면에 반영한 결과’, ‘나중에 다시 읽을 값’의 차이를 볼 수 있습니다.

#### 무엇을 어디에 저장했나

| 위치 | 이 프로젝트에서 기억하는 것 | 다시 읽는 시점 |
|---|---|---|
| 메모리의 `state` 객체 | 현재 테마, 선택 언어, 프로젝트 목록과 요청 상태, 폼 오류 등 | 이벤트 처리와 렌더링 도중. 새로고침하면 초기화 |
| `localStorage` | 사용자가 고른 `theme` 문자열 | 다음 방문에도 읽음. 유효한 값이 없으면 시스템 설정 사용 |
| `sessionStorage` | GitHub 목록과 저장 시각을 묶어 JSON 문자열로 저장 | 같은 탭에서 다시 로드할 때 저장 후 10분 미만이면 재사용 |

시스템에서 밝기를 바꿨을 때 사용자 선택이 저장되어 있으면 그 선택을 존중합니다. 기기 설정을 따라가는 동작을 다시 보려면 개발자 도구에서 **이 사이트의 `theme` 키만** 지운 뒤 새로고침합니다.

#### 문의 폼에 같은 원리 적용하기

[입력 검증](js/main.js#L490-L555)과 [제출 처리](js/main.js#L557-L615)를 나눈 이유는 입력하는 도중과 제출하는 순간에 필요한 안내가 다르기 때문입니다.

1. **입력 중** — 처음부터 빨간 오류를 띄우지 않습니다. 내용을 넣고 칸을 벗어나면 `touched`에 표시하고 검사합니다. 이후에는 수정할 때마다 그 칸을 다시 검사합니다.
2. **제출 시** — `event.preventDefault()`로 브라우저의 기본 제출을 막습니다. `FIELD_NAMES.map(validateField)`로 세 칸을 전부 검사한 다음 `find`로 첫 오류를 찾아 포커스를 옮깁니다. 첫 실패에서 멈추지 않기 때문에 빈칸이 세 개면 안내도 세 개 보입니다.
3. **전송 중** — 입력이 유효하면 `FormData`에 세 값을 넣고 `sending`을 켭니다. 같은 폼을 또 제출해도 함수 첫 부분에서 돌아갑니다.
4. **응답 후** — HTTP 성공과 JSON의 `ok === true`를 모두 확인하면 접수 문구를 보여 주고 폼을 비웁니다. 거절되거나 접수 여부가 불확실하면 내용을 남깁니다. `finally`에서 타이머를 정리하고 전송 잠금을 풉니다.

폼 제출 시에는 브라우저의 기본 페이지 이동을 막아 입력값과 오류 안내를 유지합니다. [메뉴 링크](js/main.js#L152-L163)에서는 같은 `preventDefault()`를 써서 이동 방식을 직접 정하고 `scrollIntoView`와 `history.pushState`로 화면 위치와 주소를 맞춥니다.

#### 다음 단계인 React와의 연결

이 프로젝트의 일반 객체는 `state.theme`에 새 값을 대입해도 브라우저에 스스로 알리지 않습니다. 그래서 `renderTheme()`에서 직접 DOM을 고쳤습니다. React에서는 컴포넌트가 상태에 맞는 화면을 기술하고, 상태 변경을 요청하면 React가 다시 렌더링해 필요한 DOM 변경을 반영합니다. 두 방식 모두 **어떤 사건이 어떤 값을 바꾸고, 그 값이 무엇을 결정하는지** 먼저 정해야 합니다.

## 6. 검증 결과와 트러블슈팅

### 배포 화면에서 확인한 항목

Chrome 158에서 [HTML](index.html)·[CSS](css/style.css)·[JavaScript](js/main.js) 원본과 배포된 파일을 대조했습니다. 아래는 배포본에서 실행한 48개 확인 항목을 기능별로 묶은 결과입니다. 요청 실패 등은 브라우저에서 응답을 바꿔 재현했습니다.

| 검사 | 확인 방법 | 결과 |
|---|---|---|
| 메뉴와 반응형 | 폭 320, 390, 767, 768, 800, 1024, 1440px에서 확인 | 가로 넘침 없이 표시. 모바일 메뉴 열기·닫기와 Footer 이동 확인 |
| 스크롤 | 59→60px, 299→300px 경계 통과 | `scrolled`와 `visible`이 각각 경계에서 켜짐. 맨 위로 버튼으로 0px 복귀 |
| 다크 모드 | 버튼 클릭 후 새로고침 | 선택 유지. 같은 탭에서 목록 요청 중복 없음 |
| 프로젝트 | GitHub 응답에서 포크와 프로필을 제외한 링크와 비교 | 전체 목록과 순서 일치, 선택한 언어의 카드만 표시 |
| 예외 처리 | 빈 배열, 제외 대상만 있는 배열, HTTP 403 모의 응답 | 앞의 두 경우는 빈 상태. 403은 오류와 재시도 버튼, 재시도 후 카드 복귀 |
| 문의 입력 | 모두 빈 값으로 제출하고 이메일에 `not-an-email` 입력 | 세 칸에 안내 표시. 잘못된 입력은 요청을 보내지 않음 |
| 문의 전송 | 중복 제출, 오프라인, 422·429, 접수 미확인 응답, 성공 응답 모의 처리 | 중복 요청 방지. 실패 시 입력 유지, 접수 확인 뒤에만 초기화 |

**검증 범위** — 문의 요청은 테스트에서 가로채 모의 응답을 돌려줬습니다. 이 결과는 브라우저의 요청 구성과 성공·실패 처리에 대한 확인입니다. Formspree의 실제 접수와 이메일 수신함 도착 여부는 별도로 확인해야 합니다.

### 문제가 생기면 확인할 순서

| 증상 | 먼저 확인할 것 | 조치 |
|---|---|---|
| 새로 만든 저장소가 바로 안 보임 | 같은 탭에서 최근 10분 내에 목록을 읽었는지, 공개 저장소인지 확인 | 캐시 만료 후 다시 확인합니다. 포크와 계정 이름과 같은 프로필 저장소는 제외됩니다. |
| 프로젝트가 없어야 하는데 카드가 남음 | 원본 응답 외에 별도 저장소를 합치고 있는지 확인 | [저장소 조회 코드](js/main.js#L415-L459)에서 본인 계정의 결과만 사용하는지 확인합니다. |
| 오류 데모에서 다시 시도하면 성공하지만 새로고침하면 또 오류 | 주소에 `?demo=error`가 남아 있는지 확인 | 재시도는 메모리의 데모 상태를 해제합니다. [일반 주소](https://timmy51840.github.io/Codyssey_1-1/#projects)로 돌아가면 새로고침해도 데모가 실행되지 않습니다. |
| 언어 버튼이 전혀 없음 | 데이터에서 비어 있지 않은 대표 언어가 몇 종류인지 확인 | 언어가 한 종류 이하면 버튼을 숨깁니다. 언어 정보가 없는 저장소도 전체 목록에는 남습니다. |
| 시스템 테마를 바꿨는데 페이지가 그대로임 | Local Storage에 `theme` 값이 있는지 확인 | 직접 선택한 값을 우선합니다. [테마 실습](#41-테마를-바꾸고-새로고침하기)으로 동작을 확인합니다. |
| 보내기 대신 입력 확인만 표시됨 | 폼의 `action`이 `https://formspree.io/f/발급ID` 형태인지 확인 | [문의 폼의 주소](index.html#L134)와 [주소 검사 조건](js/main.js#L484-L485)을 비교합니다. 수신 계정 비밀번호나 비밀 키를 HTML에 넣지 않습니다. |

### 스크롤과 애니메이션은 어떻게 나눴나

[renderScroll](js/main.js#L168-L190)은 문서가 움직인 픽셀 수를 봅니다. `scroll` 이벤트가 연달아 발생해도 `requestAnimationFrame`으로 다음 프레임의 작업 하나만 예약합니다. [Intersection Observer](js/main.js#L195-L229)는 특정 요소가 화면에 들어오는 상황을 관찰합니다. 등장 효과는 임계값을 `0.2`로 설정하고 교차가 감지된 요소에 `visible`을 붙인 뒤 관찰을 끝냅니다. 현재 메뉴 강조는 별도 관찰자로 본문 섹션을 추적합니다.

## 7. 직접 설명해 보기

먼저 질문만 읽고 **화면에서 관찰한 일 → 코드에서 바뀐 값 → 그 결과** 순서로 말해 봅니다. 항목을 열면 답을 대조할 수 있습니다.

<details>
<summary>1~5. 문서 구조와 반응형 화면</summary>

1. **HTML, CSS, JavaScript의 역할은 어떻게 다른가요?** HTML이 테마 버튼을 만들고 CSS가 아이콘과 색을 그립니다. JavaScript는 클릭을 받아 다음 테마를 정하고 문서의 속성을 바꿉니다.
2. **모든 영역을 div로 만들면 어떤 정보가 사라지나요?** 제목, 주 탐색 영역, 본문 등의 역할이 태그에서 드러나지 않습니다. 그래서 의미가 있는 부분은 그 역할에 맞는 태그를 쓰고 너비를 맞추는 데는 `div`를 썼습니다.
3. **section과 article은 어떻게 구분했나요?** Projects 전체는 하나의 주제이고, 각 저장소 카드는 이름과 링크를 갖춘 독립된 항목입니다.
4. **어떤 때 Flexbox와 Grid를 고르나요?** 상단 메뉴처럼 한 줄의 남는 공간을 조절할 때는 Flexbox, 카드처럼 다음 줄도 앞줄과 열을 맞출 때는 Grid를 골랐습니다.
5. **카드 수가 화면 폭에 따라 바뀌는 이유는 무엇인가요?** 각 열의 최소 폭과 간격을 지정했습니다. 예를 들어 실제 카드 영역이 544px가 되면 260px짜리 카드 두 장과 24px 간격이 들어갑니다.

</details>

<details>
<summary>6~10. DOM과 프로젝트 데이터</summary>

6. **DOM이란 무엇인가요?** 브라우저가 HTML을 읽어 만든 객체 구조입니다. 프로젝트 카드를 만들어 넣은 뒤에는 현재 DOM에 처음 HTML에는 없던 항목이 생깁니다.
7. **querySelector와 addEventListener는 어떻게 이어지나요?** 먼저 동작을 연결할 버튼을 찾아 변수에 담고, 클릭이 도착했을 때 실행할 함수를 등록합니다.
8. **화살표 함수와 구조분해 할당은 어디에 썼나요?** `({ language }) => language === state.filter`에서 객체의 언어만 꺼내고 그 값이 선택한 언어와 같은지 반환합니다.
9. **filter와 map은 무엇이 다른가요?** `filter`가 남길 저장소를 고르고 `map`이 남은 저장소 각각을 카드로 변환합니다.
10. **새 프로젝트가 홈페이지에 나타나는 이유는 무엇인가요?** GitHub에서 공개 목록을 받아 카드를 만들기 때문입니다. 다음 조회에서 새 저장소가 포함되면 HTML을 직접 수정하지 않아도 표시됩니다.

</details>

<details>
<summary>11~15. 비동기 처리와 상태 관리</summary>

11. **응답을 기다리면서 메뉴를 쓸 수 있는 이유는 무엇인가요?** `await` 지점에서 해당 함수가 실행을 잠시 넘깁니다. 브라우저는 그 사이 클릭 같은 다른 이벤트를 처리할 수 있습니다.
12. **결과를 왜 네 가지로 나눴나요?** 기다리는 중, 결과가 있음, 조회는 됐지만 보여 줄 항목이 없음, 요청이 실패함은 사용자가 취할 다음 행동이 각각 다릅니다.
13. **다크 모드 버튼 하나로 배경이 바뀌는 순서는 무엇인가요?** 클릭이 `setTheme`을 부르고 `state.theme`이 바뀝니다. `renderTheme`이 HTML 속성을 바꾸면 CSS 변수가 새 색으로 적용됩니다.
14. **새로고침한 뒤에도 테마가 남는 이유는 무엇인가요?** 선택한 테마를 `localStorage`에 저장하고 시작할 때 다시 읽기 때문입니다. 메모리의 `state` 객체는 새로 만들어집니다.
15. **폼을 제출하면 언제 입력값을 지우나요?** 입력부터 검사하고 전송 중에는 다시 보내지 못하게 합니다. 서버의 접수 성공을 확인한 경우에만 지우며 오류가 발생하면 다시 쓸 필요가 없도록 입력을 남깁니다.

</details>

## 8. 실행 화면

캡처 시점 이후에도 GitHub의 공개 저장소와 대표 언어는 바뀔 수 있습니다. 현재 목록은 [배포된 Projects](https://timmy51840.github.io/Codyssey_1-1/#projects)에서 확인할 수 있습니다.

| 데스크톱 (1440px) | 모바일 (390px) |
|---|---|
| ![데스크톱 화면 전체: Hero, About, Skills, Projects, Contact, Footer](docs/screenshots/desktop.png) | ![모바일 화면 전체: 한 줄로 쌓인 섹션들](docs/screenshots/mobile.png) |

| 다크 모드 (데스크톱) | 다크 모드 (모바일) |
|---|---|
| ![다크 모드 데스크톱 화면 전체](docs/screenshots/dark-desktop.png) | ![다크 모드 모바일 화면 전체](docs/screenshots/dark-mobile.png) |

| 모바일 햄버거 메뉴 | 태블릿 (800px) |
|---|---|
| ![모바일에서 햄버거 버튼을 눌러 메뉴를 연 화면](docs/screenshots/mobile-menu.png) | ![태블릿 너비 화면 전체](docs/screenshots/tablet.png) |

**Projects 섹션의 상태별 화면**

| 로딩 중 | 에러 (재시도 버튼) | 빈 상태 |
|---|---|---|
| ![스피너와 로딩 중 문구](docs/screenshots/state-loading.png) | ![프로젝트를 불러올 수 없다는 문구와 다시 시도 버튼](docs/screenshots/state-error.png) | ![표시할 프로젝트가 없다는 문구](docs/screenshots/state-empty.png) |

**문의 양식의 유효성 검사**

필수 항목을 비워 두고 제출해 각 입력칸 아래에 오류 안내가 나타난 화면입니다.

![이름, 이메일, 메시지 칸 아래에 각각 빨간 에러 문구가 표시된 문의 폼](docs/screenshots/form-errors.png)

[목차로 돌아가기](#목차)
