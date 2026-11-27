/* 모바일 메뉴와 연도 표시: 기본 DOM 이벤트 */
'use strict';
const header = document.getElementById('site-header');
const openButton = document.getElementById('mobile-menu-open');
const closeButton = document.getElementById('mobile-menu-close');
function setMenu(open) {
    header.classList.toggle('active', open);
    document.body.classList.toggle('active', open);
    openButton.setAttribute('aria-expanded', String(open));
}
openButton.addEventListener('click', function () { setMenu(true); closeButton.focus(); });
closeButton.addEventListener('click', function () { setMenu(false); openButton.focus(); });
header.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
});
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && header.classList.contains('active')) {
        setMenu(false); openButton.focus();
    }
});
window.matchMedia('(min-width: 769px)').addEventListener('change', function (event) {
    if (event.matches) setMenu(false);
});
document.getElementById('current-year').textContent = new Date().getFullYear();
