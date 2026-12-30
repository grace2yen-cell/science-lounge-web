/*### 헤더
모든 페이지에서 공통으로 사용되며, 메인 페이지의 섹션 전환 로직이 이곳에서 구현됩니다.
그리고, 헤더에서 로고나 전체를 클릭하면 메인페이지로 이동합니다.*/

// Header 클래스를 window 객체의 프로퍼티로 정의
window.Header = class {
    // 생성자 함수: Header 인스턴스가 생성되면 자동으로 init()을 호출
    constructor() {
        this.init();
    }

    // 초기화 메서드: DOM이 완전히 로드되면 헤더를 렌더링하고 내비게이션을 설정
    init() {
        // DOMContentLoaded 이벤트가 발생하면 헤더를 렌더링하고 내비게이션을 설정
        document.addEventListener('DOMContentLoaded', () => {
            this.renderHeader();  // 헤더 HTML 렌더링
            this.setupNavigation();  // 내비게이션 설정
        });
    }

    // 헤더 HTML을 생성하여 문서의 시작 부분에 추가하는 메서드
    renderHeader() {
        // HTML로 작성된 헤더 콘텐츠
        const headerHTML = `
            <nav class="navbar">
                <a href="index.html" class="logo">
                    <i class="fas fa-dna"></i>Science Community
                </a>
                <div class="nav-items">
                    <!-- 각 메뉴 항목을 링크와 함께 생성, data-category를 사용해 카테고리 구분 -->
                    <a href="index.html" class="nav-item" data-category="all"><i class="fa-solid fa-house">&nbsp;&nbsp;전체</i></a>
                    <a href="index.html#lounge" class="nav-item" data-category="lounge">라운지</a>
                    <a href="index.html#qna" class="nav-item" data-category="qna">Q&A</a>
                    <a href="index.html#meeting" class="nav-item" data-category="meeting">모임</a>
                    <!-- 로그인 및 글쓰기 버튼 -->
                    <a href="login.html" class="nav-item nav-button login-btn">
                        <i class="fas fa-sign-in-alt">&nbsp;&nbsp;로그인</i>
                    </a>
                    <a href="write.html" class="nav-item nav-button write-btn">
                        <i class="fas fa-pen">&nbsp;&nbsp;글쓰기</i>
                    </a>
                </div>
            </nav>
        `;
        // body 요소의 시작 부분에 headerHTML을 삽입
        document.body.insertAdjacentHTML('afterbegin', headerHTML);
    }

    // 내비게이션 항목을 설정하고 클릭 이벤트를 처리하는 메서드
    setupNavigation() {
        // 게시글 목록은 메인 페이지에만 있으므로, 다른 페이지에서는 링크의 기본 이동을 그대로 사용
        if (typeof window.renderPosts !== 'function') return;

        // 라운지, Q&A, 모임 탭 ('전체'는 메인 페이지를 새로 여는 일반 링크)
        const tabs = document.querySelectorAll('.nav-item[data-category]:not([data-category="all"])');

        tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();  // 페이지를 새로 열지 않고 목록만 전환
                const category = tab.dataset.category;
                history.replaceState(null, '', `#${category}`);  // 새로고침해도 탭이 유지되도록 주소에 기록
                this.selectCategory(category);

                // 상세 화면에서는 목록 영역이 없으므로 목록 화면부터 복원
                if (document.querySelector('.post-list')) {
                    window.renderPosts();
                } else {
                    window.backToList();
                }
            });
        });

        // 주소의 # 값에 해당하는 탭을 선택하고, 없으면 '전체'를 선택 (첫 목록은 index.html에서 렌더링)
        const requested = window.location.hash.slice(1);
        const exists = Array.from(tabs).some(tab => tab.dataset.category === requested);
        this.selectCategory(exists ? requested : 'all');
    }

    // 현재 카테고리를 바꾸고 해당 탭을 활성화하는 메서드
    selectCategory(category) {
        window.currentCategory = category;
        window.currentPage = 1;  // 페이지를 1로 리셋
        document.querySelectorAll('.nav-item[data-category]').forEach(item => {
            item.classList.toggle('active', item.dataset.category === category);
        });
    }
  }

  // Header 클래스의 인스턴스를 생성하여 window.header에 저장
  window.header = new window.Header();