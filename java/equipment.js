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

        // Интерактивная схема настройки
        const processNodes = document.querySelectorAll('.process-node');
        
        processNodes.forEach(node => {
            node.addEventListener('click', () => {
                // Закрываем все узлы
                processNodes.forEach(otherNode => {
                    if (otherNode !== node && otherNode.classList.contains('active')) {
                        otherNode.classList.remove('active');
                    }
                });
                
                node.classList.toggle('active');
            });
        });

        // Виртуальный диагностический центр
        const diagnosticCards = document.querySelectorAll('.diagnostic-card');
        const diagnosticResults = document.querySelectorAll('.diagnostic-result');
        
        diagnosticCards.forEach(card => {
            card.addEventListener('click', () => {
                const diagnosticType = card.getAttribute('data-diagnostic');
                
                // Убираем активный класс со всех карточек и результатов
                diagnosticCards.forEach(c => c.classList.remove('active'));
                diagnosticResults.forEach(r => r.classList.remove('active'));
                
                // Добавляем активный класс к выбранной карточке и соответствующему результату
                card.classList.add('active');
                document.getElementById(`${diagnosticType}-result`).classList.add('active');
            });
        });

        // Калькулятор экономии
        document.getElementById('calculateSavings').addEventListener('click', function() {
            const objectType = parseFloat(document.getElementById('objectType').value);
            const objectArea = parseFloat(document.getElementById('objectArea').value);
            const energyCost = parseFloat(document.getElementById('energyCost').value);
            const equipmentCount = parseFloat(document.getElementById('equipmentCount').value);
            
            // Расчет экономии
            const baseSavings = 0.15; // Базовая экономия 15%
            const adjustedSavings = baseSavings * objectType * equipmentCount;
            const monthlySavings = energyCost * adjustedSavings;
            const yearlySavings = monthlySavings * 12;
            
            // Расчет окупаемости (стоимость настройки примерно 10% от годовой экономии)
            const setupCost = yearlySavings * 0.1;
            const roiPeriod = Math.ceil(setupCost / monthlySavings);
            
            // Обновление результатов
            document.getElementById('monthlySavings').textContent = `${Math.round(monthlySavings).toLocaleString()} ₸`;
            document.getElementById('yearlySavings').textContent = `${Math.round(yearlySavings).toLocaleString()} ₸`;
            document.getElementById('roiPeriod').textContent = roiPeriod;
            
            // Показываем результаты
            document.getElementById('savingsResults').style.display = 'grid';
            
            // Анимация появления результатов
            const resultCards = document.querySelectorAll('.result-card');
            resultCards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    card.style.transition = 'all 0.5s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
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
                    stat.textContent = Math.floor(current);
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