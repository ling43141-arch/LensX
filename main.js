// Main JavaScript for Smart Glasses Website
class SmartGlassesApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupParticles();
        this.setupScrollAnimations();
        this.setupVideoPlayer();
        this.setupProductViewer();
        this.setupMobileMenu();
        this.setupSmoothScrolling();
    }

    // Setup particles background using Pixi.js
    setupParticles() {
        const canvas = document.getElementById('particles-canvas');
        if (!canvas) return;

        const app = new PIXI.Application({
            view: canvas,
            width: window.innerWidth,
            height: window.innerHeight,
            transparent: true,
            antialias: true
        });

        const particles = [];
        const particleCount = 50;

        // Create particles
        for (let i = 0; i < particleCount; i++) {
            const particle = new PIXI.Graphics();
            particle.beginFill(0x007AFF, 0.1);
            particle.drawCircle(0, 0, Math.random() * 3 + 1);
            particle.endFill();
            
            particle.x = Math.random() * app.screen.width;
            particle.y = Math.random() * app.screen.height;
            particle.vx = (Math.random() - 0.5) * 0.5;
            particle.vy = (Math.random() - 0.5) * 0.5;
            
            app.stage.addChild(particle);
            particles.push(particle);
        }

        // Animate particles
        app.ticker.add(() => {
            particles.forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                if (particle.x < 0) particle.x = app.screen.width;
                if (particle.x > app.screen.width) particle.x = 0;
                if (particle.y < 0) particle.y = app.screen.height;
                if (particle.y > app.screen.height) particle.y = 0;
            });
        });

        // Resize handler
        window.addEventListener('resize', () => {
            app.renderer.resize(window.innerWidth, window.innerHeight);
        });
    }

    // Setup scroll animations using Anime.js
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Add stagger animation for feature cards
                    if (entry.target.classList.contains('feature-card')) {
                        const cards = document.querySelectorAll('.feature-card');
                        const index = Array.from(cards).indexOf(entry.target);
                        
                        anime({
                            targets: entry.target,
                            translateY: [30, 0],
                            opacity: [0, 1],
                            duration: 800,
                            delay: index * 100,
                            easing: 'easeOutQuart'
                        });
                    }
                }
            });
        }, observerOptions);

        // Observe all reveal elements
        document.querySelectorAll('.reveal').forEach(el => {
            observer.observe(el);
        });

        // Animate elements on load
        anime({
            targets: '.reveal',
            translateY: [50, 0],
            opacity: [0, 1],
            duration: 1000,
            delay: anime.stagger(200),
            easing: 'easeOutQuart'
        });
    }

    // Setup video player functionality
    setupVideoPlayer() {
        const playBtn = document.getElementById('play-btn');
        const videoControls = document.getElementById('video-controls');
        const playPauseBtn = document.getElementById('play-pause');
        const progressBar = document.getElementById('progress-bar');
        const videoPlayer = document.getElementById('video-player');

        let isPlaying = false;

        playBtn?.addEventListener('click', () => {
            this.playVideo();
        });

        playPauseBtn?.addEventListener('click', () => {
            if (isPlaying) {
                this.pauseVideo();
            } else {
                this.playVideo();
            }
        });

        // Simulate video progress
        let progress = 0;
        const updateProgress = () => {
            if (isPlaying) {
                progress += 0.5;
                if (progress > 100) progress = 0;
                progressBar.style.width = progress + '%';
                requestAnimationFrame(updateProgress);
            }
        };

        this.playVideo = () => {
            isPlaying = true;
            playBtn.style.display = 'none';
            videoControls.style.display = 'block';
            videoPlayer.innerHTML = `
                <div class="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                    <div class="text-center text-white">
                        <div class="animate-spin w-16 h-16 mx-auto mb-4 border-4 border-white/30 border-t-white rounded-full"></div>
                        <p class="text-lg">视频播放中...</p>
                    </div>
                </div>
            `;
            updateProgress();
        };

        this.pauseVideo = () => {
            isPlaying = false;
            const playIcon = playPauseBtn.querySelector('svg path');
            playIcon.setAttribute('d', 'M8 5v14l11-7z'); // Play icon
        };
    }

    // Setup product viewer
    setupProductViewer() {
        const viewBtns = document.querySelectorAll('.view-btn');
        const productImage = document.getElementById('product-image');

        viewBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                viewBtns.forEach(b => {
                    b.classList.remove('bg-blue-600');
                    b.classList.add('bg-gray-300');
                });
                btn.classList.remove('bg-gray-300');
                btn.classList.add('bg-blue-600');

                // Update image with animation
                const newImageSrc = btn.getAttribute('data-image');
                
                anime({
                    targets: productImage,
                    opacity: [1, 0],
                    scale: [1, 0.9],
                    duration: 300,
                    easing: 'easeInQuart',
                    complete: () => {
                        productImage.src = newImageSrc;
                        anime({
                            targets: productImage,
                            opacity: [0, 1],
                            scale: [0.9, 1],
                            duration: 300,
                            easing: 'easeOutQuart'
                        });
                    }
                });
            });
        });
    }

    // Setup mobile menu
    setupMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const nav = document.querySelector('nav');

        mobileMenuBtn?.addEventListener('click', () => {
            // Create mobile menu if it doesn't exist
            let mobileMenu = document.getElementById('mobile-menu');
            
            if (!mobileMenu) {
                mobileMenu = document.createElement('div');
                mobileMenu.id = 'mobile-menu';
                mobileMenu.className = 'md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-4';
                mobileMenu.innerHTML = `
                    <a href="#home" class="block text-gray-700 hover:text-blue-600 transition-colors">首页</a>
                    <a href="features.html" class="block text-gray-700 hover:text-blue-600 transition-colors">功能</a>
                    <a href="specs.html" class="block text-gray-700 hover:text-blue-600 transition-colors">规格</a>
                    <button class="w-full bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors">预约体验</button>
                `;
                nav.appendChild(mobileMenu);
            }

            // Toggle menu visibility
            if (mobileMenu.style.display === 'none' || !mobileMenu.style.display) {
                mobileMenu.style.display = 'block';
                anime({
                    targets: mobileMenu,
                    opacity: [0, 1],
                    translateY: [-20, 0],
                    duration: 300,
                    easing: 'easeOutQuart'
                });
            } else {
                anime({
                    targets: mobileMenu,
                    opacity: [1, 0],
                    translateY: [0, -20],
                    duration: 300,
                    easing: 'easeInQuart',
                    complete: () => {
                        mobileMenu.style.display = 'none';
                    }
                });
            }
        });
    }

    // Setup smooth scrolling
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SmartGlassesApp();
});

// Add hover effects for feature cards
document.addEventListener('DOMContentLoaded', () => {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            anime({
                targets: card,
                translateY: -10,
                scale: 1.02,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            anime({
                targets: card,
                translateY: 0,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add button click animations
document.addEventListener('click', (e) => {
    if (e.target.matches('button') || e.target.closest('button')) {
        const button = e.target.matches('button') ? e.target : e.target.closest('button');
        
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        anime({
            targets: ripple,
            scale: [0, 2],
            opacity: [1, 0],
            duration: 600,
            easing: 'easeOutQuart',
            complete: () => {
                ripple.remove();
            }
        });
    }
});