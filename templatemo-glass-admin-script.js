/* ============================================
   TemplateMo 3D Glassmorphism Dashboard
   Fixed & Secured Script - v2.0
============================================ */

(function() {
    'use strict';

    // ============================================
    // Theme Toggle
    // ============================================
    function initThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        if (!themeToggle) return;

        const iconSun = themeToggle.querySelector('.icon-sun');
        const iconMoon = themeToggle.querySelector('.icon-moon');
        
        function setTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
            
            if (iconSun && iconMoon) {
                if (theme === 'light') {
                    iconSun.style.display = 'none';
                    iconMoon.style.display = 'block';
                } else {
                    iconSun.style.display = 'block';
                    iconMoon.style.display = 'none';
                }
            }
        }
        
        const savedTheme = localStorage.getItem('theme') || 'dark';
        setTheme(savedTheme);
        
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            setTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }

    // ============================================
    // 3D Tilt Effect
    // ============================================
    function initTiltEffect() {
        document.querySelectorAll('.glass-card-3d').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            });
        });
    }

    // ============================================
    // Animated Counters
    // ============================================
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * easeOut);
            
            element.textContent = (element.dataset.prefix || '') + 
                                 current.toLocaleString() + 
                                 (element.dataset.suffix || '');
            
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    function initCounters() {
        document.querySelectorAll('.stat-value').forEach(counter => {
            const text = counter.textContent;
            const value = parseInt(text.replace(/[^0-9]/g, ''));
            if (text.includes('$')) counter.dataset.prefix = '$';
            if (text.includes('%')) counter.dataset.suffix = '%';
            animateCounter(counter, value);
        });
    }

    // ============================================
    // SECURITY FIX: Advanced Form & Email Validation
    // ============================================
    function initFormValidation() {
        const forms = document.querySelectorAll('form[data-validate], #secureRegisterForm, #secureLoginForm');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('.form-input');

            // Add real-time "clear error" listeners
            inputs.forEach(input => {
                input.addEventListener('input', () => {
                    input.classList.remove('is-invalid');
                    const errorDisplay = form.querySelector(`#${input.id}Error`) || form.querySelector('.login-error-msg');
                    if (errorDisplay) errorDisplay.style.display = 'none';
                });
            });

            form.addEventListener('submit', (e) => {
                let isValid = true;
                const requiredInputs = form.querySelectorAll('.form-input[required]');
                
                // 1. Reset all invalid states before checking
                inputs.forEach(input => input.classList.remove('is-invalid'));

                // 2. Basic Required Check
                requiredInputs.forEach(input => {
                    if (!input.value.trim()) {
                        isValid = false;
                        input.classList.add('is-invalid');
                    }
                });

                // 3. Robust Email Pattern Check
                const emailInput = form.querySelector('input[type="email"]');
                if (emailInput && emailInput.value) {
                    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                    if (!emailRegex.test(emailInput.value.trim())) {
                        isValid = false;
                        emailInput.classList.add('is-invalid');
                    }
                }

                // 4. Password Matching Logic
                const password = form.querySelector('#password');
                const confirm = form.querySelector('#confirm-password');
                const passErrorMsg = document.getElementById('passwordError');

                if (password && confirm) {
                    if (password.value !== confirm.value) {
                        isValid = false;
                        confirm.classList.add('is-invalid');
                        if (passErrorMsg) passErrorMsg.style.display = 'block';
                    }
                }

                if (!isValid) {
                    e.preventDefault(); // This stops the email from "blocking" incorrectly
                    console.error('Validation failed: Correct errors to proceed.');
                } else {
                    console.log('Form validated. Redirecting...');
                    // Handle redirect if data-redirect attribute exists
                    if (form.dataset.redirect) {
                        e.preventDefault();
                        window.location.href = form.dataset.redirect;
                    }
                }
            });
        });
    }

    // ============================================
    // Mobile Menu & Transitions
    // ============================================
    function initMobileMenu() {
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const sidebar = document.getElementById('sidebar');
        if (menuToggle && sidebar) {
            menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
            document.addEventListener('click', (e) => {
                if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                    sidebar.classList.remove('open');
                }
            });
        }
    }

    function initPageTransitions() {
        document.querySelectorAll('a[href$=".html"]').forEach(link => {
            link.addEventListener('click', (e) => {
                if (link.hostname !== window.location.hostname || link.target === "_blank") return;
                e.preventDefault();
                document.body.style.opacity = '0';
                setTimeout(() => window.location.href = link.getAttribute('href'), 300);
            });
        });
        window.addEventListener('load', () => document.body.style.opacity = '1');
    }

    // ============================================
    // Initialize
    // ============================================
    function init() {
        initThemeToggle();
        initTiltEffect();
        initCounters();
        initMobileMenu();
        initFormValidation();
        initPageTransitions();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();