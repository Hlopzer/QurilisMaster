// Инициализация AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Мобильное меню
const burger = document.getElementById('burger');
const navMenu = document.getElementById('nav-menu');

burger.addEventListener('click', function() {
    navMenu.classList.toggle('active');
    burger.classList.toggle('active');
});

// Закрытие мобильного меню при клике на ссылку
const navLinks = document.querySelectorAll('#nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navMenu.classList.remove('active');
        burger.classList.remove('active');
    });
});

// Калькулятор стоимости
const calculateBtn = document.getElementById('calculateBtn');
const calculatorResult = document.getElementById('calculatorResult');

calculateBtn.addEventListener('click', function() {
    const workType = document.getElementById('workType').value;
    const workVolume = document.getElementById('workVolume').value;
    const complexity = document.getElementById('complexity').value;
    
    const basePrice = parseFloat(workType);
    const volume = parseFloat(workVolume);
    const complexityMultiplier = parseFloat(complexity);
    
    const totalCost = basePrice * volume * complexityMultiplier;
    
    calculatorResult.textContent = `Примерная стоимость: ${totalCost.toLocaleString()} тенге`;
    calculatorResult.style.display = 'block';
    
    // Анимация появления результата
    calculatorResult.style.opacity = '0';
    calculatorResult.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        calculatorResult.style.transition = 'all 0.5s ease';
        calculatorResult.style.opacity = '1';
        calculatorResult.style.transform = 'translateY(0)';
    }, 100);
});

// Плавная прокрутка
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