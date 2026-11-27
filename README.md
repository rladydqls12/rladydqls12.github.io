# 김용빈 웹프로그래밍 포트폴리오

한경국립대학교 컴퓨터공학 전공 웹프로그래밍 실습 프로젝트를 정리한 정적 사이트입니다.

## 실행
index.html을 브라우저에서 열거나 이 폴더를 정적 HTTP 서버로 실행합니다. 별도 빌드나 npm 설치는 필요하지 않습니다.

- css/bootstrap.min.css: 원본에 포함된 Bootstrap
- css/styles.css: Dev Portfolio 원본 스타일
- css/custom.css: 한국어 글꼴, 색상, 프로젝트 카드 및 반응형 보완
- js/portfolio.js: 기본 JavaScript 메뉴 이벤트와 연도 표시
- images/: 원본 배경 및 실제 과제 실행 화면
- LICENSE.md: 원본 MIT 라이선스

Home, About Me, Education, Projects, Skills, Contact의 단일 페이지 구조입니다. 기존 프로젝트의 API를 직접 호출하지 않고 원래 배포 사이트로 연결합니다. API 키, 학번, 개인 이메일, 전화번호는 포함하지 않습니다.

## 템플릿 출처
Ryan Fitzgerald의 https://github.com/RyanFitzgerald/devportfolio , v1 커밋 eae8e3b 기반입니다. 최신 v2는 Astro 기반이므로 HTML, CSS, Bootstrap 중심의 강의와 같은 v1을 사용했습니다. 원본 섹션 ID, Bootstrap 컨테이너, 프로젝트 이미지와 설명 구조를 유지했습니다. 가짜 경력, 이력서 다운로드, 예시 SNS 링크 및 Formspree 양식을 제거했습니다.

사용하지 않는 원본 개발 파일은 작업 폴더에 보관하며, 공개 및 제출 패키지에는 실행에 필요한 파일만 포함합니다. 개인화 스타일은 custom.css에서 편집하며 SCSS 재컴파일은 필요하지 않습니다.

## 공개 사이트
https://rladydqls12.github.io/

## 프로젝트
- 대기오염: https://jade-kitsune-25ed7f.netlify.app
- 문화행사: https://seoul-event-notifier-pwa.netlify.app
- 공공도서관: https://ephemeral-genie-57ae78.netlify.app
- SoundBoard: https://kaleidoscopic-marigold-abcfa4.netlify.app
