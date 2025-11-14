        const map = L.map("projects-map").setView([47.9, 67.7], 5.2);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap contributors"
        }).addTo(map);

        const projects = [
          { name: "Караганда", coords: [49.806, 73.086] },
          { name: "Алматы", coords: [43.238, 76.945] },
          { name: "Астана", coords: [51.128, 71.43] },
          { name: "Актобе", coords: [50.283, 57.167] },
          { name: "Павлодар", coords: [52.283, 76.95] },
          { name: "Шымкент", coords: [42.317, 69.595] }
        ];

        projects.forEach(p => {
          L.marker(p.coords)
            .addTo(map)
            .bindPopup(`<b>${p.name}</b>`);
        });
    

const burger = document.getElementById('burger');
            const navMenu = document.getElementById('nav-menu');

            burger.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                burger.classList.toggle('active');
            });

            // Close mobile menu when clicking on a link
            const navLinks = document.querySelectorAll('#nav-menu a');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    navMenu.classList.remove('active');
                    burger.classList.remove('active');
                });
            });

            // Sticky Header
            const header = document.getElementById('header');
            window.addEventListener('scroll', function() {
                if (window.scrollY > 100) {
                    header.style.background = 'rgba(255, 255, 255, 0.98)';
                } else {
                    header.style.background = 'rgba(255, 255, 255, 0.95)';
                }
            });

            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        const headerHeight = document.getElementById('header').offsetHeight;
                        const targetPosition = targetElement.offsetTop - headerHeight;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // Statistics Counter
            const statNumbers = document.querySelectorAll('.stat-number');
            let counted = false;

            function countStats() {
                if (counted) return;
                
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    const duration = 2000; // 2 seconds
                    const step = target / (duration / 16); // 60fps
                    let current = 0;
                    
                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        stat.textContent = Math.floor(current);
                    }, 16);
                });
                
                counted = true;
            }

            // Intersection Observer for statistics
            const statsSection = document.querySelector('.statistics');
            const statsObserver = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        countStats();
                    }
                });
            }, { threshold: 0.5 });

            statsObserver.observe(statsSection);




const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const serviceSelect = document.getElementById('service');
const messageInput = document.getElementById('message');
const successNotification = document.getElementById('successNotification');
const errorNotification = document.getElementById('errorNotification');

// Замените этот URL на ваш от Formspree
const FORMSPREE_URL = 'https://formspree.io/f/xgvplwze';

function validateForm() {
    let isValid = true;
    
    // Name validation
    if (nameInput.value.trim() === '') {
        document.getElementById('nameError').style.display = 'block';
        nameInput.classList.add('error');
        isValid = false;
    } else {
        document.getElementById('nameError').style.display = 'none';
        nameInput.classList.remove('error');
    }
    
    // Phone validation
    const phoneRegex = /^[\+]?[7-8]?[0-9\s\-\(\)]{10,15}$/;
    if (!phoneRegex.test(phoneInput.value.trim())) {
        document.getElementById('phoneError').style.display = 'block';
        phoneInput.classList.add('error');
        isValid = false;
    } else {
        document.getElementById('phoneError').style.display = 'none';
        phoneInput.classList.remove('error');
    }
    
    // Email validation (optional)
    if (emailInput.value.trim() !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            document.getElementById('emailError').style.display = 'block';
            emailInput.classList.add('error');
            isValid = false;
        } else {
            document.getElementById('emailError').style.display = 'none';
            emailInput.classList.remove('error');
        }
    }
    
    return isValid;
}

contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    if (!validateForm()) {
        successNotification.style.display = 'none';
        errorNotification.style.display = 'block';
        return;
    }

    // Показываем индикатор загрузки
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;

    try {
        const formData = {
            name: nameInput.value,
            phone: phoneInput.value,
            email: emailInput.value,
            service: serviceSelect.value,
            message: messageInput.value,
            _subject: 'Новая заявка с сайта',
            _replyto: emailInput.value || 'no-email@example.com'
        };

        const response = await fetch(FORMSPREE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            successNotification.style.display = 'block';
            errorNotification.style.display = 'none';
            contactForm.reset();
            
            setTimeout(() => {
                successNotification.style.display = 'none';
            }, 5000);
        } else {
            throw new Error('Ошибка отправки');
        }
    } catch (error) {
        console.error('Error:', error);
        successNotification.style.display = 'none';
        errorNotification.style.display = 'block';
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

document.addEventListener('DOMContentLoaded', function() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Убираем активный класс со всех кнопок
                filterBtns.forEach(b => b.classList.remove('active'));
                // Добавляем активный класс к текущей кнопке
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                
                // Показываем/скрываем проекты в зависимости от фильтра
                projectCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'block';
                        // Добавляем анимацию появления
                        card.style.animation = 'fadeInUp 0.6s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
        
    });
    // Carousel functionality
document.addEventListener('DOMContentLoaded', function() {
    const carousels = document.querySelectorAll('.project-carousel');
    
    carousels.forEach(carousel => {
        const slides = carousel.querySelectorAll('.carousel-slide');
        const dots = carousel.querySelectorAll('.dot');
        const prevBtn = carousel.querySelector('.carousel-prev');
        const nextBtn = carousel.querySelector('.carousel-next');
        
        let currentSlide = 0;
        
        function showSlide(index) {
            // Hide all slides
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            // Show current slide
            slides[index].classList.add('active');
            dots[index].classList.add('active');
            
            currentSlide = index;
        }
        
        function nextSlide() {
            let next = currentSlide + 1;
            if (next >= slides.length) next = 0;
            showSlide(next);
        }
        
        function prevSlide() {
            let prev = currentSlide - 1;
            if (prev < 0) prev = slides.length - 1;
            showSlide(prev);
        }
        
        // Event listeners
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
        
        // Dot clicks
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => showSlide(index));
        });
        
        // Auto-rotate (optional)
        let autoRotate = setInterval(nextSlide, 5000);
        
        // Pause auto-rotate on hover
        carousel.addEventListener('mouseenter', () => clearInterval(autoRotate));
        carousel.addEventListener('mouseleave', () => {
            autoRotate = setInterval(nextSlide, 5000);
        });
    });
});