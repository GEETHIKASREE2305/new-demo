// Demo functionality for the casino website template

// Login Modal Functions - Define globally so onclick can access them
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('loginPassword');
    const toggleBtn = document.querySelector('.toggle-password i');
    
    if (passwordInput && toggleBtn) {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            toggleBtn.classList.remove('fa-eye');
            toggleBtn.classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            toggleBtn.classList.remove('fa-eye-slash');
            toggleBtn.classList.add('fa-eye');
        }
    }
}

// Demo notification function
function showDemoNotification() {
    const notification = document.createElement('div');
    notification.textContent = 'Demo request sent! (This is a demo feature)';
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #17a2b8;
        color: #fff;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        font-weight: bold;
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Carousel Functions
let currentCarouselSlide = 0;

function scrollPromoCarousel(direction) {
    const promoSlides = document.querySelector('.promo-slides');
    if (!promoSlides) return;
    
    const totalSlides = document.querySelectorAll('.promo-slide').length;
    currentCarouselSlide = (currentCarouselSlide + direction + totalSlides) % totalSlides;
    scrollToSlide(currentCarouselSlide);
}

function scrollToSlide(index) {
    const promoSlides = document.querySelector('.promo-slides');
    if (!promoSlides) return;
    
    const slideWidth = promoSlides.offsetWidth;
    promoSlides.scrollTo({
        left: index * slideWidth,
        behavior: 'smooth'
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Odds update simulation
    function updateOdds() {
        const oddsButtons = document.querySelectorAll('.odds-btn:not(.locked):not(:disabled)');
        oddsButtons.forEach(btn => {
            if (Math.random() > 0.95) { // 5% chance to update
                const currentValue = parseFloat(btn.textContent);
                if (!isNaN(currentValue)) {
                    const change = (Math.random() - 0.5) * 0.1;
                    const newValue = (currentValue + change).toFixed(2);
                    btn.textContent = newValue;
                    
                    // Flash effect
                    btn.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        btn.style.transform = 'scale(1)';
                    }, 200);
                }
            }
        });
    }

    // Update odds every 2 seconds
    setInterval(updateOdds, 2000);

    // Click handlers for odds buttons
    document.querySelectorAll('.odds-btn:not(.locked):not(:disabled)').forEach(btn => {
        btn.addEventListener('click', function() {
            const odds = this.textContent;
            showNotification(`Selected odds: ${odds} (Demo - No actual betting)`);
            
            // Visual feedback
            this.style.boxShadow = '0 0 15px #ffd700';
            setTimeout(() => {
                this.style.boxShadow = 'none';
            }, 500);
        });
    });

    // Navigation handlers
    document.querySelectorAll('.sport-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.sport-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            showNotification(`Viewing ${this.textContent.trim()} (Demo)`);
        });
    });

    // Sports nav buttons
    document.querySelectorAll('.sport-nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.sport-nav-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            showNotification(`Loading ${this.textContent.trim()} matches... (Demo)`);
        });
    });

    // Market buttons
    document.querySelectorAll('.market-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification(`Opening ${this.textContent} market (Demo - Not functional)`);
        });
    });

    // Trending game cards
    document.querySelectorAll('.play-btn, .play-btn-small').forEach(btn => {
        btn.addEventListener('click', function() {
            const gameName = this.closest('.card-overlay').querySelector('h4').textContent;
            showNotification(`Loading ${gameName}... (Demo - Game not available)`);
        });
    });

    // Modal form submission
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const ageConfirm = document.getElementById('ageConfirm');
            if (!ageConfirm || !ageConfirm.checked) {
                showNotification('Please confirm you are 18+ and accept terms', 'error');
                return;
            }
            showNotification('Demo Mode - Login disabled', 'warning');
            setTimeout(() => {
                closeLoginModal();
            }, 1500);
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('loginModal');
        if (e.target === modal) {
            closeLoginModal();
        }
    });

    // Demo button
    const demoBtn = document.querySelector('.btn-demo');
    if (demoBtn) {
        demoBtn.addEventListener('click', function() {
            showNotification('You are already in DEMO mode!', 'info');
        });
    }

    // APK download button
    const apkBtn = document.querySelector('.btn-apk');
    if (apkBtn) {
        apkBtn.addEventListener('click', function() {
            showNotification('APK download not available in demo', 'warning');
        });
    }

    // Favorite/Bookmark icons
    document.querySelectorAll('.fa-star, .fa-bookmark').forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('far');
            this.classList.toggle('fas');
            const action = this.classList.contains('fas') ? 'Added to' : 'Removed from';
            showNotification(`${action} favorites (Demo)`);
        });
    });

    // Live streaming icons
    document.querySelectorAll('.fa-tv').forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.stopPropagation();
            showNotification('Live streaming not available in demo', 'warning');
        });
    });

    // Chart/Stats icons
    document.querySelectorAll('.fa-chart-line').forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.stopPropagation();
            showNotification('Statistics view (Demo - Not functional)', 'info');
        });
    });

    // Winner announcement animation
    animateWinnerAmounts();

    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notification
        const existing = document.querySelector('.notification');
        if (existing) {
            existing.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '80px',
            right: '20px',
            background: type === 'error' ? '#dc3545' : type === 'warning' ? '#ffc107' : type === 'info' ? '#17a2b8' : '#28a745',
            color: type === 'warning' ? '#000' : '#fff',
            padding: '15px 25px',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
            zIndex: '10000',
            animation: 'slideIn 0.3s ease-out',
            fontSize: '0.9rem',
            fontWeight: 'bold',
            maxWidth: '300px'
        });

        document.body.appendChild(notification);

        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }

        @keyframes pulse {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.05);
            }
        }
    `;
    document.head.appendChild(style);

    // Animate winner amounts
    function animateWinnerAmounts() {
        const amounts = document.querySelectorAll('.winner-item .amount');
        amounts.forEach((amount, index) => {
            setTimeout(() => {
                amount.style.animation = 'pulse 0.5s ease-in-out';
            }, index * 200);
        });
        
        // Repeat every 10 seconds
        setTimeout(animateWinnerAmounts, 10000);
    }

    // Promotional Carousel - Auto-scroll
    const promoSlides = document.querySelector('.promo-slides');
    const totalSlides = document.querySelectorAll('.promo-slide').length;

    if (promoSlides && totalSlides > 0) {
        setInterval(() => {
            currentCarouselSlide = (currentCarouselSlide + 1) % totalSlides;
            scrollToSlide(currentCarouselSlide);
        }, 5000);
    }

    // Responsive menu toggle for mobile
    const menuToggle = document.createElement('button');
    menuToggle.className = 'mobile-menu-toggle';
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    menuToggle.style.cssText = `
        display: none;
        position: fixed;
        top: 15px;
        right: 15px;
        background: #0a4d2e;
        border: 2px solid #ffd700;
        color: #fff;
        padding: 10px 15px;
        border-radius: 5px;
        cursor: pointer;
        z-index: 1001;
        font-size: 1.2rem;
    `;

    // Show on mobile
    if (window.innerWidth <= 768) {
        menuToggle.style.display = 'block';
        document.body.appendChild(menuToggle);
        
        menuToggle.addEventListener('click', function() {
            const nav = document.querySelector('.main-nav');
            if (nav.style.display === 'none' || nav.style.display === '') {
                nav.style.display = 'flex';
                nav.style.position = 'fixed';
                nav.style.top = '60px';
                nav.style.right = '15px';
                nav.style.background = '#0a4d2e';
                nav.style.padding = '15px';
                nav.style.borderRadius = '8px';
                nav.style.flexDirection = 'column';
                nav.style.zIndex = '1000';
                this.innerHTML = '<i class="fas fa-times"></i>';
            } else {
                nav.style.display = 'none';
                this.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }

    // Console message
    console.log('%c🎰 Casino Demo Website', 'color: #ffd700; font-size: 20px; font-weight: bold;');
    console.log('%cThis is a static demo template - no actual gambling functionality', 'color: #28a745; font-size: 14px;');
    console.log('%cFor educational and portfolio purposes only', 'color: #17a2b8; font-size: 12px;');
});
