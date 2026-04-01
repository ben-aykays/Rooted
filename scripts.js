/* LOADER */
window.addEventListener("load",()=>{
    const loader = document.querySelector(".loader");
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            setTimeout(() => {
                loader.style.display = "none";
            }, 500);
        }, 500);
    }
});

/* SCROLL ANIMATION */
const fades = document.querySelectorAll('.fade');
const staggers = document.querySelectorAll('.stagger-item');

const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px"
};

const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            // observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

fades.forEach(el => {
    fadeObserver.observe(el);
});

/* STAGGERED OBSERVER (With delays) */
const staggerObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Find its parent's stagger-container or just use index if in same view
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
                entry.target.classList.add('show');
            }, delay);
            staggerObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

staggers.forEach((el, i) => {
    // Optional: auto-assign delays if not present
    if (!el.dataset.delay) {
        // Find siblings index in same parent
        const parent = el.parentElement;
        const index = Array.from(parent.children).indexOf(el);
        el.dataset.delay = index * 150; 
    }
    staggerObserver.observe(el);
});

/* COUNTER ANIMATION */
const counters = document.querySelectorAll('.counter');
const counterOptions = {
    threshold: 0.5
};

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const stepTime = 20;
            const totalSteps = duration / stepTime;
            const increment = target / totalSteps;
            
            let count = 0;
            const update = () => {
                count += increment;
                if (count < target) {
                    counter.innerText = Math.ceil(count);
                    setTimeout(update, stepTime);
                } else {
                    counter.innerText = target;
                }
            };
            update();
            observer.unobserve(counter);
        }
    });
}, counterOptions);

counters.forEach(counter => {
    counterObserver.observe(counter);
});

/* SMOOTH NAV SCROLL (Only for internal links) */
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

/* HERO PARALLAX */
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        let scroll = window.pageYOffset;
        hero.style.backgroundPositionY = -(scroll * 0.3) + 'px';
    }
});

/* MOBILE MENU */
const menuToggle = document.querySelector('.menu-toggle');
const menuClose = document.querySelector('.menu-close');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileOverlay = document.querySelector('.mobile-overlay');

if (menuToggle && mobileMenu && mobileOverlay) {
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        mobileOverlay.classList.add('active');
    });

    if (menuClose) {
        menuClose.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileOverlay.classList.remove('active');
        });
    }

    mobileOverlay.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileOverlay.classList.remove('active');
        });
    });
}
