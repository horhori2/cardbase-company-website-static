
let currentSection = '메인';
let currentSlideIndex = 0;
const slideImages = [
    'https://via.placeholder.com/800x300/87CEEB/ffffff?text=Image+1',
    'https://via.placeholder.com/800x300/98FB98/ffffff?text=Image+2',
    'https://via.placeholder.com/800x300/87CEFA/ffffff?text=Image+3'
];

// 섹션 변경 함수
function changeSection(section) {
    currentSection = section;
    updateNavigation();
    
    const mainContent = document.getElementById('mainContent');
    const sectionContent = document.getElementById('sectionContent');
    const sectionTitle = document.getElementById('sectionTitle');
    const sectionText = document.getElementById('sectionText');

    if (section === '메인') {
        mainContent.classList.remove('hidden');
        sectionContent.classList.add('hidden');
    } else {
        mainContent.classList.add('hidden');
        sectionContent.classList.remove('hidden');
        sectionTitle.textContent = section;
        sectionText.textContent = getSectionContent(section);
    }
}

// 섹션별 콘텐츠 반환
function getSectionContent(section) {
    switch (section) {
        case '소개':
            return '저희 CARD BASE에 오신 것을 환영합니다.';
        case '공지':
            return '현재 공지사항이 없습니다.';
        case '취급상품':
            return '다양한 TCG 카드를 취급하고 있습니다.';
        case '찾아오시는 길':
            return '매장 위치 안내입니다.';
        default:
            return '';
    }
}

// 네비게이션 업데이트
function updateNavigation() {
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(button => {
        button.classList.remove('active');
        if (button.textContent === currentSection) {
            button.classList.add('active');
        }
    });
}

// 모바일 메뉴 토글
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('mobileMenuOverlay');
    menu.classList.toggle('open');
    overlay.classList.toggle('open');
}

function closeMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('mobileMenuOverlay');
    menu.classList.remove('open');
    overlay.classList.remove('open');
}

// 슬라이더 기능
function goToSlide(index) {
    const images = document.querySelectorAll('.slider-image');
    const dots = document.querySelectorAll('.slider-dot');
    
    images.forEach(img => img.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    images[index].classList.add('active');
    dots[index].classList.add('active');
    
    currentSlideIndex = index;
}

function nextSlide() {
    const nextIndex = currentSlideIndex === slideImages.length - 1 ? 0 : currentSlideIndex + 1;
    goToSlide(nextIndex);
}

function previousSlide() {
    const prevIndex = currentSlideIndex === 0 ? slideImages.length - 1 : currentSlideIndex - 1;
    goToSlide(prevIndex);
}

// 자동 슬라이드
function startAutoSlide() {
    setInterval(() => {
        if (currentSection === '메인') {
            nextSlide();
        }
    }, 4000);
}

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    updateNavigation();
    startAutoSlide();
});
