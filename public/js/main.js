// Main JavaScript file for HAVIET Foods website

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize animations
    initializeAnimations();
    

    
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const mobileCloseBtn = document.querySelector('.mobile-close-btn');
    const body = document.body;
    
    function closeMobileMenu() {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        body.classList.remove('menu-open');
        body.style.overflow = '';
    }
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            body.classList.toggle('menu-open');
            
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        });
        
        // Close menu when clicking on close button
        if (mobileCloseBtn) {
            mobileCloseBtn.addEventListener('click', closeMobileMenu);
        }
        
        // Close menu when clicking on menu items (but not submenu toggles)
        const menuItems = document.querySelectorAll('.nav-menu a');
        menuItems.forEach(item => {
            item.addEventListener('click', function(e) {
                // Don't close menu if clicking on submenu toggle
                if (e.target.classList.contains('submenu-toggle')) {
                    return;
                }
                
                // Check if this is a submenu item (child of .submenu)
                const isSubmenuItem = this.closest('.submenu');
                
                // On mobile, prevent navigation for parent items with submenus
                const navItem = this.closest('.nav-item');
                if (navItem && navItem.classList.contains('has-submenu') && !isSubmenuItem) {
                    e.preventDefault();
                    e.stopPropagation();
                    return;
                }
                
                // If it's a submenu item, let it navigate and close menu
                if (isSubmenuItem) {
                    closeMobileMenu();
                } else {
                    closeMobileMenu();
                }
            });
        });
        
        // Handle mobile submenu toggles - both icon and text area
        const submenuToggles = document.querySelectorAll('.submenu-toggle');
        const submenuItems = document.querySelectorAll('.nav-item.has-submenu a');
        
        // Handle clicks on submenu toggle icons
        submenuToggles.forEach(toggle => {
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                const navItem = this.closest('.nav-item');
                toggleSubmenu(navItem);
            });
        });
        
        // Handle clicks on the entire menu item text area (for mobile)
        submenuItems.forEach(item => {
            item.addEventListener('click', function(e) {
                // Only handle on mobile and if not clicking on the toggle icon
                if (window.innerWidth <= 768 && !e.target.classList.contains('submenu-toggle')) {
                    // Check if this is a submenu item (child of .submenu)
                    const isSubmenuItem = this.closest('.submenu');
                    
                    if (!isSubmenuItem) {
                        // This is a main menu item, toggle submenu
                        e.preventDefault();
                        e.stopPropagation();
                        const navItem = this.closest('.nav-item');
                        toggleSubmenu(navItem);
                    }
                    // If it's a submenu item, let it navigate normally
                }
            });
        });
        
        // Function to toggle submenu
        function toggleSubmenu(navItem) {
            // Close other open submenus
            const openSubmenus = document.querySelectorAll('.nav-item.has-submenu.open');
            openSubmenus.forEach(openItem => {
                if (openItem !== navItem) {
                    openItem.classList.remove('open');
                }
            });
            
            // Toggle current submenu
            navItem.classList.toggle('open');
        }
        
        // Close all submenus when menu is closed
        function closeAllSubmenus() {
            const openSubmenus = document.querySelectorAll('.nav-item.has-submenu.open');
            openSubmenus.forEach(item => {
                item.classList.remove('open');
            });
        }
        
        // Close submenus when mobile menu is closed
        const originalCloseMobileMenu = closeMobileMenu;
        closeMobileMenu = function() {
            originalCloseMobileMenu();
            closeAllSubmenus();
        };
        

        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                closeMobileMenu();
            }
        });
    }
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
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
    
    // Search functionality with animation
    const searchForm = document.querySelector('.search-container');
    if (searchForm) {
        const searchInput = searchForm.querySelector('.search-input');
        const searchBtn = searchForm.querySelector('.search-btn');
        
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const searchTerm = searchInput.value.trim();
            
            if (searchTerm) {
                // Add loading animation
                searchBtn.innerHTML = '<div class="loading"></div>';
                
                setTimeout(() => {
                    // Redirect to search results page
                    window.location.href = `/tim-kiem?q=${encodeURIComponent(searchTerm)}`;
                }, 1000);
            }
        });
        
        // Search input focus effect
        searchInput.addEventListener('focus', function() {
            searchForm.style.transform = 'scale(1.05)';
            searchForm.style.boxShadow = '0 5px 20px rgba(255,255,255,0.3)';
        });
        
        searchInput.addEventListener('blur', function() {
            searchForm.style.transform = 'scale(1)';
            searchForm.style.boxShadow = 'none';
        });
    }
    
    // Product image lazy loading with fade effect
    const productImages = document.querySelectorAll('.product-item img, .news-thumbnail img');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.style.opacity = '0';
                    img.style.transform = 'scale(0.8)';
                    
                    setTimeout(() => {
                        img.src = img.dataset.src || img.src;
                        img.style.transition = 'all 0.6s ease';
                        img.style.opacity = '1';
                        img.style.transform = 'scale(1)';
                    }, 200);
                    
                    imageObserver.unobserve(img);
                }
            });
        });
        
        productImages.forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Newsletter subscription with animation
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email && isValidEmail(email)) {
                // Add success animation
                const submitBtn = this.querySelector('button');
                const originalText = submitBtn.textContent;
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Thành công!';
                submitBtn.style.background = '#27ae60';
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    emailInput.value = '';
                }, 2000);
                
                showNotification('Đăng ký thành công!', 'success');
            } else {
                showNotification('Vui lòng nhập email hợp lệ!', 'error');
            }
        });
    }
    
    // Contact form validation with animation
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[name="name"]').value.trim();
            const email = this.querySelector('input[name="email"]').value.trim();
            const message = this.querySelector('textarea[name="message"]').value.trim();
            
            if (!name || !email || !message) {
                showNotification('Vui lòng điền đầy đủ thông tin!', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Vui lòng nhập email hợp lệ!', 'error');
                return;
            }
            
            // Add loading animation
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<div class="loading"></div> Đang gửi...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Gửi thành công!';
                submitBtn.style.background = '#27ae60';
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    this.reset();
                }, 2000);
            }, 1500);
            
            showNotification('Gửi tin nhắn thành công!', 'success');
        });
    }
    
    // Back to top button with smooth animation
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    document.body.appendChild(backToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Sidebar menu hover effects
    const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
    sidebarLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // News sidebar hover effects
    const newsItems = document.querySelectorAll('.news-sidebar-item');
    newsItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    });
    
    // Logo animation on page load
    const logo = document.querySelector('.logo-circle');
    if (logo) {
        logo.addEventListener('animationend', function() {
            this.style.animation = 'logoPulse 2s ease-in-out infinite';
        });
    }
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Initialize animations function
    function initializeAnimations() {
        // Animate elements on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animateElements = document.querySelectorAll('.product-item, .news-item, .job-item, .distribution-item');
        animateElements.forEach(el => {
            observer.observe(el);
        });
    }
    
    // Utility functions
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type} animate__animated animate__fadeInRight`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Hide notification after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            notification.classList.add('animate__fadeOutRight');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // Add CSS for enhanced notifications and back to top button
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification.success {
            background: linear-gradient(135deg, #27ae60, #2ecc71);
        }
        
        .notification.error {
            background: linear-gradient(135deg, #e74c3c, #c0392b);
        }
        
        .back-to-top {
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 5px 20px rgba(231, 76, 60, 0.3);
        }
        
        .back-to-top.show {
            opacity: 1;
            visibility: visible;
        }
        
        .back-to-top:hover {
            background: linear-gradient(135deg, var(--accent-color), var(--primary-color));
            transform: translateY(-3px) scale(1.1);
            box-shadow: 0 8px 25px rgba(231, 76, 60, 0.4);
        }
        
        .search-container {
            transition: all 0.3s ease;
        }
        
        .product-item img,
        .news-thumbnail img {
            transition: all 0.6s ease;
        }
        
        .sidebar-menu a,
        .news-sidebar-item {
            transition: all 0.3s ease;
        }
        
        /* Mobile menu body styles */
        body.menu-open {
            overflow: hidden;
        }
        
        /* Mobile menu animations */
        @keyframes slideInLeft {
            from {
                transform: translateX(-100%);
            }
            to {
                transform: translateX(0);
            }
        }
        
        @keyframes slideOutLeft {
            from {
                transform: translateX(0);
            }
            to {
                transform: translateX(-100%);
            }
        }
        
        @keyframes slideInDown {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}); 