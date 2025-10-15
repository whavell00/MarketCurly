// 2행 메뉴 버튼(마켓컬리/뷰티컬리) 색상 변경 기능
document.addEventListener('DOMContentLoaded', () => {
    const menuButtons = document.querySelectorAll('.menu-button');

    menuButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 모든 버튼에서 active 클래스 제거
            menuButtons.forEach(btn => btn.classList.remove('active'));
            
            // 클릭된 버튼에만 active 클래스 추가 (보라색으로 변경)
            button.classList.add('active');
            
            const target = button.getAttribute('data-target');
            console.log(`메뉴 변경: ${target} 활성화`);
        });
    });

    console.log("Market Kurly 클론 JS 로드 완료.");
});