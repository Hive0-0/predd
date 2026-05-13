
const burger = document.querySelector('.burger-menu');
burger.addEventListener('click', () => {
    alert('Здесь откроется премиальное полноэкранное меню Cloud Nine');
    
});
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.05)';
    } else {
        header.style.boxShadow = 'none';
    }
});