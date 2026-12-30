# Science Community

과학 이야기를 나누는 커뮤니티 사이트의 프론트엔드 화면입니다. 프레임워크 없이 HTML, CSS, JavaScript로 만들었습니다.

레이아웃은 반려동물 커뮤니티 [비마이펫 라운지](https://bemypet.kr/lounge)를 참고했습니다.

**[데모 사이트 보기](https://grace2yen-cell.github.io/science-lounge-web/)**

![메인 화면: 게시글 목록과 분야 필터](screenshots/main.png)

## 실행 방법

별도 설치 없이 `index.html`을 브라우저에서 열면 됩니다. 아이콘(Font Awesome)은 CDN에서 불러오므로 인터넷 연결이 필요합니다.

## 구현한 기능

- 전체 / 라운지 / Q&A / 모임 탭 전환
- 분야별 필터 (물리학, 생물학, 컴퓨터공학 등)
- 최신순 / 댓글순 / 인기순 정렬
- 페이지네이션
- 게시글 상세 보기와 댓글 표시
- 글쓰기 폼: 대분류에 따른 소분류 선택, 이미지 드래그 앤 드롭과 미리보기
- 모든 페이지에서 함께 쓰는 공통 헤더

## 화면

### 게시글 상세

![게시글 상세 화면: 본문과 댓글](screenshots/detail.png)

### 글쓰기

![글쓰기 화면: 분야 선택과 이미지 미리보기](screenshots/write.png)

### 로그인 (화면만 구현)

![로그인 화면: 소셜 로그인과 이메일 로그인 버튼](screenshots/login.png)

## 아직 구현하지 않은 기능

서버와 데이터베이스가 없으며, 게시글은 코드에 넣어 둔 예시 데이터입니다. 아래 항목은 화면만 있습니다.

- 게시글 저장
- 검색
- 댓글 등록, 좋아요 / 싫어요
- 로그인 (소셜 로그인 포함), 회원가입, 비밀번호 찾기

## 파일 구조

```
index.html    메인 (목록, 상세 보기)
login.html    로그인
write.html    글쓰기
header.js     공통 헤더와 탭 전환
css/          페이지별 스타일
img/          소셜 로그인 로고
screenshots/  README용 화면 이미지
```
