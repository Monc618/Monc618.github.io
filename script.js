// 导航栏滚动效果
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.pageYOffset > 50);
});

// 移动端菜单
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 滚动入场动画
const animateElements = document.querySelectorAll('.feature-card, .app-card, .about-content, .contact-item, .section-header');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
animateElements.forEach(el => { el.classList.add('animate-on-scroll'); observer.observe(el); });

// 二维码生成
function toggleQR() {
    const qrDiv = document.getElementById('qrCode');
    if (qrDiv.style.display === 'none' || qrDiv.style.display === '') {
        qrDiv.style.display = 'block';
        setTimeout(() => {
            const container = document.getElementById('qrContainer');
            container.innerHTML = '';
            const downloadUrl = window.location.origin + '/downloads/%E8%8A%99%E8%8A%99%E8%80%83%E7%A0%94%E9%80%9F%E5%88%B7-v2.0.1.apk';
            new QRCode(container, {
                text: downloadUrl, width: 180, height: 180,
                colorDark: '#6c5ce7', colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.H
            });
        }, 100);
    } else {
        qrDiv.style.display = 'none';
    }
}