/**
 * hanmortis.top - 交互脚本
 * 功能：打字机效果 | 滚动渐入动画 | 背景粒子 | 导航栏效果
 */

// ============================================================
// 1. 打字机效果
// ============================================================
(function initTypewriter() {
    const el = document.getElementById('typewriter');
    const phrases = [
        'AI/ML 技术探索者',
        'RAG 检索增强生成实践者',
        '多智能体协作系统构建者',
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function type() {
        const current = phrases[phraseIndex];

        if (isDeleting) {
            el.textContent = current.substring(0, charIndex - 1);
            charIndex--;
        } else {
            el.textContent = current.substring(0, charIndex + 1);
            charIndex++;
        }

        // 速度控制
        if (!isDeleting && charIndex === current.length) {
            // 打完一个词，停顿
            typingSpeed = 1800;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // 删除完毕，切换下一个
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 400;
        } else {
            typingSpeed = isDeleting ? 40 : 80;
        }

        setTimeout(type, typingSpeed);
    }

    // 初始延迟后启动
    setTimeout(type, 800);
})();


// ============================================================
// 2. 滚动渐入动画 (Intersection Observer)
// ============================================================
(function initScrollReveal() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px',
        }
    );

    // 观察所有带 fade-in 类的元素
    document.querySelectorAll('.fade-in').forEach((el) => {
        observer.observe(el);
    });
})();


// ============================================================
// 3. 导航栏滚动效果
// ============================================================
(function initNavbar() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
})();


// ============================================================
// 4. 背景粒子系统
// ============================================================
(function initParticles() {
    const container = document.getElementById('bgParticles');
    const maxParticles = 40;

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // 随机位置
        const x = Math.random() * 100;
        particle.style.left = x + '%';

        // 随机大小
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        // 随机动画时长 (8-20s)
        const duration = Math.random() * 12 + 8;
        particle.style.animationDuration = duration + 's';

        // 随机延迟
        particle.style.animationDelay = Math.random() * 10 + 's';

        // 随机透明度
        const opacity = Math.random() * 0.4 + 0.1;
        particle.style.opacity = opacity;

        // 偶尔用紫色
        if (Math.random() > 0.7) {
            particle.style.background = '#8b5cf6';
        }

        container.appendChild(particle);

        // 动画结束后移除并创建新的
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
            createParticle();
        }, duration * 1000 + 200);
    }

    // 初始创建粒子
    for (let i = 0; i < maxParticles; i++) {
        setTimeout(() => createParticle(), Math.random() * 3000);
    }
})();


// ============================================================
// 5. 平滑导航滚动（移动端菜单）
// ============================================================
(function initSmoothNav() {
    document.querySelectorAll('.nav-links a').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                const offset = 80; // 导航栏高度
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // Hero 按钮也做平滑滚动
    document.querySelectorAll('.hero-btns a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
})();
