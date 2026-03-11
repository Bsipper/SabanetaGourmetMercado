// Department Modal Functions
window.openDepartmentModal = function (title, imgSrc, desc) {
    const modal = document.getElementById('departmentModal');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalImg').src = imgSrc;
    document.getElementById('modalDesc').textContent = desc;
    modal.classList.add('show');
};

window.closeDepartmentModal = function () {
    const modal = document.getElementById('departmentModal');
    modal.classList.remove('show');
};

document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');
    animatedElements.forEach(el => observer.observe(el));

    // Modal Event Listeners
    const modal = document.getElementById('departmentModal');
    const closeBtn = document.querySelector('.close-modal');
    const closeBtn2 = document.querySelector('.close-modal-btn');

    if (closeBtn) closeBtn.addEventListener('click', window.closeDepartmentModal);
    if (closeBtn2) closeBtn2.addEventListener('click', window.closeDepartmentModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            window.closeDepartmentModal();
        }
    });
});

