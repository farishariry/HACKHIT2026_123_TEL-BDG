import LocomotiveScroll from 'locomotive-scroll';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const scroll = new LocomotiveScroll({
    el: document.querySelector('[data-scroll-container]'),
    smooth: true,
    tablet: { smooth: true },
    smartphone: { smooth: true }
});

const swiperKarya = new Swiper('.swiper-karya', {
    slidesPerView: 'auto',
    centeredSlides: true,
    spaceBetween: 30,
    loop: true,
    navigation: {
        nextEl: '.swiper-button-next-custom',
        prevEl: '.swiper-button-prev-custom',
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const indicator = document.getElementById('nav-indicator');
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    function updateIndicator(element) {
        if (!element) return;
        
        const rect = element.getBoundingClientRect();
        const parentRect = element.closest('.bg-beige\\/80').getBoundingClientRect();

        indicator.style.width = `${rect.width}px`;
        indicator.style.left = `${rect.left - parentRect.left}px`;
        indicator.style.opacity = '1';
    }

    const observerOptions = {
        root: null,
        threshold: 0.6
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                
                if (activeLink) {
                    links.forEach(l => l.classList.remove('text-dark-green', 'font-bold'));
                    activeLink.classList.add('text-dark-green', 'font-bold');
                    
                    updateIndicator(activeLink);
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    window.addEventListener('resize', () => {
        const activeLink = document.querySelector('.nav-link.text-dark-green');
        updateIndicator(activeLink);
    });
});