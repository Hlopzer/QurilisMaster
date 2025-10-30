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

        // Интерактивная схема электропроводки
        const schemeElements = document.querySelectorAll('.scheme-element');
        const schemeInfos = document.querySelectorAll('.scheme-info');
        
        schemeElements.forEach(element => {
            element.addEventListener('click', () => {
                const elementId = element.getAttribute('data-element');
                
                // Убираем активный класс со всех элементов и информации
                schemeElements.forEach(el => el.classList.remove('active'));
                schemeInfos.forEach(info => info.classList.remove('active'));
                
                // Добавляем активный класс к выбранному элементу и соответствующей информации
                element.classList.add('active');
                document.getElementById(`${elementId}-info`).classList.add('active');
            });
        });

        // Калькулятор электрической нагрузки
        document.getElementById('calculateLoad').addEventListener('click', function() {
            const roomType = parseFloat(document.getElementById('roomType').value);
            const roomArea = parseFloat(document.getElementById('roomArea').value);
            const roomCount = parseFloat(document.getElementById('roomCount').value);
            
            // Расчет базовой нагрузки
            let baseLoad = roomArea * roomCount * roomType * 0.5;
            
            // Добавление нагрузки от выбранных приборов
            const appliances = document.querySelectorAll('.appliance-list input[type="checkbox"]:checked');
            let applianceLoad = 0;
            
            appliances.forEach(appliance => {
                applianceLoad += parseFloat(appliance.value);
            });
            
            // Общая нагрузка с коэффициентом одновременности
            const totalLoad = (baseLoad + applianceLoad) * 0.7;
            
            const result = document.getElementById('loadResult');
            
            if (totalLoad < 5000) {
                result.textContent = `Примерная нагрузка: ${totalLoad.toFixed(0)} Вт. Рекомендуется однофазное подключение (220В).`;
            } else {
                result.textContent = `Примерная нагрузка: ${totalLoad.toFixed(0)} Вт. Рекомендуется трехфазное подключение (380В).`;
            }
            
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

        // FAQ аккордеон
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            question.addEventListener('click', () => {
                // Закрываем все открытые вопросы
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Открываем/закрываем текущий вопрос
                item.classList.toggle('active');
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