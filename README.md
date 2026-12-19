# 나의 첫 React 홈페이지

첨부한 홈페이지 설계(상단 메뉴 / 왼쪽 이미지 / 오른쪽 제목·본문 / 하단 정보)를 따라 만든 프론트엔드 입문용 프로젝트입니다.

## 1. 실행 준비 (Windows)

### Step 1. Node.js 설치

1. [Node.js 공식 홈페이지](https://nodejs.org/)로 이동합니다.
2. LTS 버전(이 프로젝트는 Node.js 22 이상 권장)을 설치합니다. npm도 함께 설치됩니다.
3. 설치 후 VS Code 또는 PowerShell을 **종료했다가 다시 엽니다.**
4. 터미널에 다음 명령을 한 줄씩 입력합니다.

```powershell
node -v
npm -v
```

두 명령 모두 버전 숫자가 출력되면 설치 성공입니다.
이 프로젝트에는 Java, Python, 데이터베이스, Git 설치가 필수는 아닙니다.

### Step 2. 프로젝트 폴더 열기

VS Code의 **파일 > 폴더 열기**에서 `C:\Workspace\Test_Website`를 선택합니다.
ZIP으로 받은 경우 압축을 풀고 package.json이 있는 폴더를 엽니다.

**터미널 > 새 터미널**을 선택한 뒤 입력합니다.

```powershell
npm install
```

React와 Vite를 다운로드합니다. 맨 처음 한 번 실행하면 됩니다.
PowerShell에서 npm.ps1 실행이 차단되면 실행 정책을 바꾸지 말고 `npm.cmd install`을 입력하세요.

### Step 3. 홈페이지 실행

```powershell
npm run dev
```

브라우저에서 **http://127.0.0.1:5173** 를 엽니다.

- 프론트엔드: http://127.0.0.1:5173
- 백엔드 API: http://127.0.0.1:3001/api/home

한 명령으로 두 서버가 함께 실행됩니다. 실행하는 동안 터미널은 열어 두어야 합니다.
중지할 때는 터미널에서 **Ctrl+C**를 누르세요.
다음 날 다시 작업할 때도 같은 폴더에서 `npm run dev`만 실행하면 됩니다.
PowerShell 정책 오류가 나면 `npm.cmd run dev`를 사용하면 됩니다.

## 2. 기술 스택

| 기술 | 역할 |
| --- | --- |
| HTML | 화면의 구조 |
| CSS | 색상, 크기, 여백, 정렬 |
| JavaScript | 데이터 처리와 동작 |
| React | 화면을 작은 컴포넌트로 나누어 조립 |
| Vite | 개발 서버와 배포용 파일 생성 |
| Node.js 기본 HTTP 서버 | 브라우저에 데이터를 전달하는 백엔드 |
| JSON | 제목과 본문 등 예제 데이터 저장 |

백엔드에 Express, 데이터베이스, 인증 라이브러리 등을 넣지 않았습니다. 단순한 홈페이지에 필요한 기능만 사용하기 위한 선택입니다. 향후 회원가입, 글 작성, 관리자 기능 등이 필요하면 별도 설계가 필요합니다.

## 3. 폴더와 파일의 역할

```text
Test_Website/
├── index.html              # 웹페이지의 시작 파일
├── package.json            # 설치할 패키지와 실행 명령
├── vite.config.js          # 개발 서버 설정
├── README.md               # 이 학습·실행 가이드
├── public/
│   └── images/             # 홈페이지 이미지
├── src/
│   ├── main.jsx            # React를 HTML에 연결
│   ├── App.jsx             # 전체 화면을 조립
│   ├── styles.css          # 모든 디자인 스타일
│   ├── api.js              # 백엔드에 데이터 요청
│   └── components/
│       ├── Header.jsx      # 상단 메뉴
│       ├── Hero.jsx        # 왼쪽 이미지, 오른쪽 본문
│       └── Footer.jsx      # 하단 정보
├── shared/
│   └── home.json           # 화면에 표시할 문구와 이미지 경로
├── server/
│   └── index.mjs           # 백엔드
├── scripts/
│   └── dev.mjs             # 프론트·백엔드 동시 실행
└── tests/
    └── api.test.mjs        # 백엔드 API 테스트
```

## 4. 기초 개념부터 공부하기

### 1단계 — HTML과 JSX 읽기

`src/components/Hero.jsx`부터 열어 보세요.

```jsx
<h1 id="hero-title">{content.title}</h1>
<p>{content.description}</p>
```

- `h1`은 주요 제목, `p`는 문단입니다.
- `{content.title}`은 JavaScript 변수의 내용을 화면에 표시합니다.
- React의 JSX는 HTML과 비슷하지만, CSS 클래스 이름은 `class` 대신 `className`으로 씁니다.
- 닫는 태그가 필요 없는 이미지는 `<img ... />`처럼 작성합니다.

**실습:** 제목 아래 작은 문장을 직접 추가한 뒤 저장하고 브라우저를 확인합니다.

### 2단계 — 디자인(CSS) 수정

`src/styles.css`를 열어 보세요.

```css
.hero-copy h1 {
  font-size: 40px;
  font-weight: 750;
  color: #182735;
}
```

- `.hero-copy h1`: 어떤 요소를 바꿀 것인지 지정하는 선택자
- `font-size`: 글자 크기
- `font-weight`: 글자 굵기
- `color`: 글자 색상
- `margin`: 요소 바깥쪽 여백
- `padding`: 요소 안쪽 여백
- `gap`: Flexbox 또는 Grid 자식 요소 사이 간격

**실습:** 제목의 글자 색, 본문 글자 크기, 이미지와 본문 사이 간격, 푸터 배경색을 바꿔 보세요.

### 3단계 — 화면 레이아웃 이해

첨부 디자인과 동일한 배치 방법입니다.

```css
.hero {
  display: grid;
  grid-template-columns: minmax(0, 45fr) minmax(0, 55fr);
  gap: 56px;
}
```

가로 공간을 이미지와 텍스트 두 열로 나눕니다. `fr`은 남은 공간의 비율입니다.
`Header.jsx`의 메뉴는 Flexbox로 좌우 배치합니다.

화면 폭이 768px 이하가 되면 CSS 미디어 쿼리가 적용되어 이미지가 위, 제목과 본문이 아래에 놓입니다.
브라우저의 F12 → 기기 도구 모음(Ctrl+Shift+M)을 눌러 모바일 화면도 확인하세요.

### 4단계 — React 컴포넌트와 props

`App.jsx`는 세 개의 화면 조각을 조립합니다.

```jsx
<Header brand={content.brand} />
<Hero content={content} />
<Footer brand={content.brand} footer={content.footer} />
```

반복하거나 역할별로 나눠 쓸 수 있는 화면 조각을 **컴포넌트**라고 합니다.
`brand`, `content`, `footer`처럼 부모에서 자식에게 전달하는 값을 **props**라고 합니다.

**실습:** Header의 메뉴 이름을 변경하거나 메뉴 항목을 직접 추가해 보세요.
참고로 이 프로젝트의 메뉴는 서로 다른 페이지로 이동하지 않고, 같은 페이지 안의 해당 영역으로 이동합니다.

### 5단계 — 데이터 변경과 useState

`shared/home.json`의 title, description 값을 변경하고 저장하면 홈페이지의 제목과 본문을 바꿀 수 있습니다.
JSON에서는 키와 문자열에 큰따옴표를 사용하고 마지막 항목 뒤에는 쉼표를 넣지 않습니다.

`App.jsx`의 코드를 읽어 보세요.

```jsx
const [content, setContent] = useState(sampleContent);
```

`content`는 화면에 보여 줄 현재 데이터, `setContent`는 그 데이터를 변경하는 함수입니다.
React는 이 상태(state)가 변경되면 다시 화면을 그립니다.

### 6단계 — 프론트엔드와 백엔드 연결

```text
브라우저에서 홈페이지 열기
  ↓
App.jsx (useEffect가 실행됨)
  ↓
api.js → fetch('/api/home')
  ↓
Vite 개발 서버 → Node.js 백엔드 (3001번 포트)
  ↓
server/index.mjs → shared/home.json 읽기
  ↓
JSON 응답 → setContent(data)
  ↓
화면에 서버 데이터 표시
```

- 프론트엔드는 사용자에게 보이는 화면입니다.
- 백엔드는 데이터를 읽고 요청에 응답하는 서버입니다.
- API는 데이터를 주고받기 위해 약속한 요청 주소와 응답의 형식입니다.
- `fetch`는 해당 주소로 요청을 보내는 브라우저의 함수입니다.
- `useEffect`는 화면이 표시된 뒤 필요한 작업(여기서는 데이터 요청)을 실행합니다.

**실습:** 백엔드 주소를 브라우저에서 직접 열어 JSON 데이터를 확인합니다.
F12 → Network에서 새로고침 후 `home` 요청을 선택하면 상태 코드 200 및 응답 데이터를 볼 수 있습니다.

서버가 꺼졌을 때에도 프론트엔드가 빈 화면이 되지 않도록 기본 데이터를 표시하게 만들었습니다. 정상 서버 연결 여부를 확인할 때에는 Network의 응답과 화면의 오류 안내를 함께 확인하세요.

## 5. 가장 자주 수정할 파일

| 바꾸고 싶은 것 | 수정할 곳 |
| --- | --- |
| 메뉴 이름 및 개수 | src/components/Header.jsx |
| 이미지·제목·본문·하단 문구 | shared/home.json |
| 이미지 파일 | public/images/ |
| 글자 색과 크기 | src/styles.css |
| 이미지와 본문 위치 및 간격 | src/styles.css → .hero |
| 모바일 화면 레이아웃 | src/styles.css → @media |
| 서버 데이터 응답 | server/index.mjs |
| 웹 브라우저 탭 제목 | index.html → title |

### 내 이미지로 바꾸기

1. `public/images`에 사진 파일을 복사합니다. 예: my-photo.png
2. `shared/home.json` 속 image 항목을 `"/images/my-photo.png"`로 변경합니다.
3. imageAlt에는 사진에 대한 설명을 입력합니다.
4. 브라우저를 새로고침합니다.

public 폴더의 파일은 브라우저에서 /로 시작하는 경로로 접근할 수 있습니다.

## 6. 배포용으로 실행하는 방법 (기초 학습 이후)

개발 서버를 Ctrl+C로 종료하고 실행합니다.

```powershell
npm run build
npm start
```

http://127.0.0.1:3001 에 접속합니다.
`npm run build`는 배포할 파일을 dist 폴더에 생성합니다. Node.js 서버는 이 파일과 API를 함께 제공합니다.
현재 프로젝트는 로컬 학습용이며 외부 웹사이트 호스팅, 데이터베이스, 인증은 포함하지 않습니다.

## 7. 오류 해결

| 상황 | 해결 방법 |
| --- | --- |
| node 또는 npm을 찾을 수 없음 | Node.js LTS 설치 후 터미널 재시작 |
| npm.ps1 실행 정책 오류 | npm 대신 npm.cmd 사용 |
| package.json을 찾을 수 없음 | 터미널 현재 위치가 프로젝트 폴더인지 확인 |
| 패키지를 찾을 수 없음 | npm install 실행 |
| 5173 또는 3001 포트 사용 중 | 기존 실행 터미널을 Ctrl+C로 종료 |
| 웹 화면에 서버 연결 오류 표시 | 3001번 주소에서 JSON이 표시되는지 확인 |
| 화면 수정이 보이지 않음 | 파일 저장 후 브라우저 새로고침, 터미널 오류 확인 |

백엔드 기능 확인용 테스트: `npm test`

## 8. 추천 학습 순서

1. 첫날 — 프로젝트 실행, 제목과 메뉴 수정
2. 둘째 날 — CSS 색상, 글자, 여백 수정
3. 셋째 날 — Flexbox, Grid, 반응형 레이아웃
4. 넷째 날 — 컴포넌트와 props 이해
5. 다섯째 날 — JavaScript 변수와 객체, useState
6. 여섯째 날 — API와 fetch, useEffect 이해

처음에는 server/index.mjs 코드를 모두 이해할 필요가 없습니다. HTML과 CSS부터 수정하면서 화면이 어떻게 바뀌는지 확인하고, 점차 JSX와 JavaScript로 넘어가는 것을 추천합니다.
