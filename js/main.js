// الشفرة البرمجية التفاعلية لموقع Shifra
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. التحكم في قائمة الجوال (Mobile Navigation)
    const navToggle = document.querySelector('.nav-toggle');
    const navList = document.querySelector('.nav');

    if (navToggle && navList) {
        navToggle.addEventListener('click', () => {
            navList.classList.toggle('nav--visible');
            navToggle.classList.toggle('is-active');
            
            // تغيير حالة الـ Aria للمكفوفين (تحسين الـ Accessibility)
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
        });
    }

    // 2. تغيير شكل الـ Header عند التمرير للأسفل (Sticky Header)
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    });

    // 3. تمييز الرابط الفعال تلقائياً بناءً على الصفحة الحالية (Active Link)
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav__link');

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        
        // إزالة الكلاس الافتراضي لتجنب التضارب
        link.classList.remove('active');
        
        // مقارنة اسم الملف الحالي برابط الـ Nav
        if (currentPath === linkHref || (currentPath === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
});