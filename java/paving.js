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

        // Табы для выбора материала
        const materialTabs = document.querySelectorAll('.material-tab');
        const materialContents = document.querySelectorAll('.material-content');

        materialTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabId = tab.getAttribute('data-tab');
                
                // Убираем активный класс со всех табов и контента
                materialTabs.forEach(t => t.classList.remove('active'));
                materialContents.forEach(c => c.classList.remove('active'));
                
                // Добавляем активный класс к выбранному табу и контенту
                tab.classList.add('active');
                document.getElementById(`${tabId}-content`).classList.add('active');
            });
        });

        // Калькулятор для асфальта
        document.getElementById('calculateAsphalt').addEventListener('click', function() {
            const area = parseFloat(document.getElementById('asphaltArea').value);
            const thickness = parseFloat(document.getElementById('asphaltThickness').value);
            const base = parseFloat(document.getElementById('asphaltBase').value);
            
            const cost = area * thickness * base;
            const result = document.getElementById('asphaltResult');
            
            result.textContent = `Примерная стоимость: ${cost.toLocaleString()} тенге`;
            result.style.display = 'block';
            
            // Анимация появления результата
            result.style.opacity = '0';
            result.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                result.style.transition = 'all 0.5s ease';
                result.style.opacity = '1';
                result.style.transform = 'translateY(0)';
            }, 100);
        });

        // Калькулятор для плитки
        document.getElementById('calculateTile').addEventListener('click', function() {
            const area = parseFloat(document.getElementById('tileArea').value);
            const type = parseFloat(document.getElementById('tileType').value);
            const pattern = parseFloat(document.getElementById('tilePattern').value);
            
            const cost = area * type * pattern;
            const result = document.getElementById('tileResult');
            
            result.textContent = `Примерная стоимость: ${cost.toLocaleString()} тенге`;
            result.style.display = 'block';
            
            // Анимация появления результата
            result.style.opacity = '0';
            result.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                result.style.transition = 'all 0.5s ease';
                result.style.opacity = '1';
                result.style.transform = 'translateY(0)';
            }, 100);
        });

        // Калькулятор для брусчатки
        document.getElementById('calculateStone').addEventListener('click', function() {
            const area = parseFloat(document.getElementById('stoneArea').value);
            const material = parseFloat(document.getElementById('stoneMaterial').value);
            const size = parseFloat(document.getElementById('stoneSize').value);
            
            const cost = area * material * size;
            const result = document.getElementById('stoneResult');
            
            result.textContent = `Примерная стоимость: ${cost.toLocaleString()} тенге`;
            result.style.display = 'block';
            
            // Анимация появления результата
            result.style.opacity = '0';
            result.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                result.style.transition = 'all 0.5s ease';
                result.style.opacity = '1';
                result.style.transform = 'translateY(0)';
            }, 100);
        });

        // Анимированный счетчик статистики
        const statNumbers = document.querySelectorAll('.stat-number');
        let counted = false;

        function countStats() {
            if (counted) return;
            
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(current).toLocaleString();
                }, 16);
            });
            
            counted = true;
        }

        // Запуск счетчика при появлении в области видимости
        const statsSection = document.querySelector('.stats-section');
        const statsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    countStats();
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);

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