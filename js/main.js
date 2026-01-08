

(function() {
    'use strict';

    const $ = (selector, parent = document) => parent.querySelector(selector);
    const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

    function initMobileMenu() {
        const menuToggle = $('.menu-toggle');
        const header = $('.site-header');
        const body = document.body;
        const overlay = $('#menuOverlay');
        const dropdowns = $$('.has-dropdown');

        if (!menuToggle) return;

        function toggleMenu(isOpen) {
            if (isOpen) {
                header.classList.add('menu-open');
                body.classList.add('menu-open');
                if (overlay) {
                    overlay.classList.add('active');
                    overlay.setAttribute('aria-hidden', 'false');
                }
                menuToggle.setAttribute('aria-expanded', 'true');
            } else {
                header.classList.remove('menu-open');
                body.classList.remove('menu-open');
                if (overlay) {
                    overlay.classList.remove('active');
                    overlay.setAttribute('aria-hidden', 'true');
                }
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        }

        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            const isOpen = header.classList.contains('menu-open');
            toggleMenu(!isOpen);
        });

        // Handle overlay click to close menu
        if (overlay) {
            overlay.addEventListener('click', function() {
                toggleMenu(false);
            });
        }

        // Handle dropdowns in mobile menu
        dropdowns.forEach(dropdown => {
            const trigger = dropdown.querySelector('a');
            if (!trigger) return;

            trigger.addEventListener('click', function(e) {
                if (window.innerWidth <= 991) {
                    e.preventDefault();
                    e.stopPropagation();
                    dropdown.classList.toggle('open');
                    trigger.setAttribute('aria-expanded', dropdown.classList.contains('open'));
                }
            });
        });

        // Close menu when clicking outside or on escape key
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 991 && 
                header.classList.contains('menu-open') &&
                !header.contains(e.target) &&
                !overlay?.contains(e.target)) {
                toggleMenu(false);
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && header.classList.contains('menu-open')) {
                toggleMenu(false);
            }
        });
    }


    function initSearch() {
        const searchContainer = $('.search-container');
        const searchButton = $('.search-button');
        const searchInput = $('.search-input');

        if (!searchButton || !searchContainer) return;

        searchButton.addEventListener('click', function() {
            searchContainer.classList.toggle('active');
            if (searchContainer.classList.contains('active')) {
                searchInput.focus();
            }
        });

        // Close search on outside click
        document.addEventListener('click', function(e) {
            if (!searchContainer.contains(e.target) && 
                searchContainer.classList.contains('active')) {
                searchContainer.classList.remove('active');
            }
        });
    }


    function initProductGallery() {
        const mainImage = $('#productMainImage');
        const thumbnails = $$('.thumbnail');
        const prevBtn = $('.gallery-prev');
        const nextBtn = $('.gallery-next');
        const dotsContainer = $('#imageDots');

        if (!mainImage || thumbnails.length === 0) return;

        // Image sources - you can modify these paths
        const imageSources = [
            './images/slider-image-2.png',
            './images/slider-image.jpg',
            './images/thumbnail-1.jpg',
            './images/thumbnail-2.jpg',
            './images/thumbnail-3.jpg',
            './images/thumbnail-4.jpg',
            './images/thumbnail-1.jpg',
            './images/thumbnail-2.jpg'
        ];

        let currentIndex = 0;

     
        if (dotsContainer) {
            imageSources.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (index === 0) dot.classList.add('active');
                dot.setAttribute('data-index', index);
                dot.setAttribute('role', 'tab');
                dot.setAttribute('tabindex', '0');
                dotsContainer.appendChild(dot);
            });

            const dots = $$('.dot', dotsContainer);
            
            // Dot click handlers
            dots.forEach(dot => {
                dot.addEventListener('click', () => {
                    const index = parseInt(dot.getAttribute('data-index'));
                    updateGallery(index);
                });
            });
        }

        function updateGallery(index) {
            if (index < 0 || index >= imageSources.length) return;
            
            currentIndex = index;
            
            // Update main image
            mainImage.style.opacity = '0';
            setTimeout(() => {
                mainImage.src = imageSources[index];
                mainImage.style.opacity = '1';
            }, 150);

            // Update thumbnails
            thumbnails.forEach((thumb, i) => {
                if (i === index) {
                    thumb.classList.add('active');
                    thumb.setAttribute('aria-selected', 'true');
                    thumb.setAttribute('tabindex', '0');
                } else {
                    thumb.classList.remove('active');
                    thumb.setAttribute('aria-selected', 'false');
                    thumb.setAttribute('tabindex', '-1');
                }
            });

            // Update dots
            const dots = $$('.dot', dotsContainer);
            dots.forEach((dot, i) => {
                if (i === index) {
                    dot.classList.add('active');
                    dot.setAttribute('aria-selected', 'true');
                } else {
                    dot.classList.remove('active');
                    dot.setAttribute('aria-selected', 'false');
                }
            });
        }

        // Thumbnail click handlers
        thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', () => {
                updateGallery(index);
            });

            // Keyboard navigation
            thumb.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    updateGallery(index);
                }
            });
        });

        // Previous button
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                const newIndex = currentIndex > 0 ? currentIndex - 1 : imageSources.length - 1;
                updateGallery(newIndex);
            });
        }

        // Next button
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                const newIndex = currentIndex < imageSources.length - 1 ? currentIndex + 1 : 0;
                updateGallery(newIndex);
            });
        }

        // Keyboard arrow navigation
        document.addEventListener('keydown', (e) => {
            if ($('.product-section') && 
                (e.target.closest('.product-section') || document.activeElement === mainImage)) {
                if (e.key === 'ArrowLeft') {
                    const newIndex = currentIndex > 0 ? currentIndex - 1 : imageSources.length - 1;
                    updateGallery(newIndex);
                } else if (e.key === 'ArrowRight') {
                    const newIndex = currentIndex < imageSources.length - 1 ? currentIndex + 1 : 0;
                    updateGallery(newIndex);
                }
            }
        });
    }

    function initSubscriptionPlans() {
        const planRadios = $$('input[name="subscriptionPlan"]');
        const plans = $$('.subscription-plan');

        planRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                const planType = this.value;
                
                plans.forEach(plan => {
                    plan.classList.remove('active');
                    if (plan.getAttribute('data-plan-type') === planType) {
                        plan.classList.add('active');
                    }
                });
            });
        });
    }

    function initAddToCart() {
        const form = $('#purchaseForm');
        const addToCartBtn = $('#addToCartBtn');

        if (!form || !addToCartBtn) return;

        function updateCartLink() {
            const subscriptionPlan = $('input[name="subscriptionPlan"]:checked')?.value || 'single';
            let fragrance = '';

            if (subscriptionPlan === 'single') {
                fragrance = $('input[name="singleFragrance"]:checked')?.value || 'original';
            } else {
                const frag1 = $('input[name="doubleFragrance1"]:checked')?.value || 'original';
                const frag2 = $('input[name="doubleFragrance2"]:checked')?.value || 'original';
                fragrance = `${frag1}-${frag2}`;
            }


            const baseUrl = 'https://www.google.com';
            const cartUrl = `${baseUrl}?plan=${subscriptionPlan}&fragrance=${fragrance}`;
            
            if (addToCartBtn.tagName === 'A') {
                addToCartBtn.href = cartUrl;
            } else {
                addToCartBtn.setAttribute('data-cart-url', cartUrl);
            }

            // Update button text to show selection (optional)
            const planText = subscriptionPlan === 'single' ? 'Single' : 'Double';
            const fragText = subscriptionPlan === 'single' 
                ? fragrance.charAt(0).toUpperCase() + fragrance.slice(1)
                : `${frag1.charAt(0).toUpperCase() + frag1.slice(1)} & ${frag2.charAt(0).toUpperCase() + frag2.slice(1)}`;
        }

        // Update on form changes
        form.addEventListener('change', updateCartLink);

        // Handle form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const cartUrl = addToCartBtn.getAttribute('data-cart-url') || 
                          addToCartBtn.href || 
                          '#cart';
            
            console.log('Add to cart:', cartUrl);
            
         
            alert(`Adding to cart: ${cartUrl}`);
        });

        // Initial update
        updateCartLink();
    }

    function initFragranceSelection() {
        const fragranceOptions = $$('.fragrance-option');

        fragranceOptions.forEach(option => {
            const radio = option.querySelector('input[type="radio"]');
            if (!radio) return;

            radio.addEventListener('change', function() {
                // Remove active class from siblings
                const siblings = $$(`input[name="${this.name}"]`);
                siblings.forEach(sibling => {
                    const parent = sibling.closest('.fragrance-option');
                    if (parent) parent.classList.remove('active');
                });

                // Add active class to selected
                option.classList.add('active');
            });
        });
    }


    function initAccordion() {
        const accordionTriggers = $$('.accordion-trigger');

        accordionTriggers.forEach(trigger => {
            trigger.addEventListener('click', function() {
                const isExpanded = this.getAttribute('aria-expanded') === 'true';
                const accordionItem = this.parentElement;
                const panel = accordionItem.querySelector('.accordion-panel');
                const content = panel?.querySelector('.accordion-content');

                if (!panel || !content) return;

                // Toggle current accordion
                if (!isExpanded) {
                    // Opening
                    this.setAttribute('aria-expanded', 'true');
                    accordionItem.classList.add('active');
                    
                    // Set max-height to actual height for smooth animation
                    panel.style.maxHeight = '0px';
                    // Force reflow
                    panel.offsetHeight;
                    
                    // Expand
                    requestAnimationFrame(() => {
                        panel.style.maxHeight = panel.scrollHeight + 'px';
                    });
                } else {
                    // Closing
                    this.setAttribute('aria-expanded', 'false');
                    
                    // Collapse
                    panel.style.maxHeight = panel.scrollHeight + 'px';
                    // Force reflow
                    panel.offsetHeight;
                    
                    requestAnimationFrame(() => {
                        panel.style.maxHeight = '0px';
                        setTimeout(() => {
                            accordionItem.classList.remove('active');
                            if (!accordionItem.classList.contains('active')) {
                                panel.style.maxHeight = null;
                            }
                        }, 400);
                    });
                }
            });
        });
    }

    function initCountUp() {
        const statsSection = $('#statsSection');
        if (!statsSection) return;

        const statValues = $$('.stat-value');
        let hasAnimated = false;

        function animateValue(element, start, end, duration) {
            const range = end - start;
            const increment = range / (duration / 16); // 60fps
            let current = start;

            const timer = setInterval(() => {
                current += increment;
                if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                    element.textContent = Math.round(end);
                    clearInterval(timer);
                } else {
                    element.textContent = Math.round(current);
                }
            }, 16);
        }

        function checkVisibility() {
            const rect = statsSection.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

            if (isVisible && !hasAnimated) {
                hasAnimated = true;

                statValues.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target')) || 0;
                    stat.textContent = '0';
                    animateValue(stat, 0, target, 2000); // 2 second animation
                });
            }
        }

        // Check on scroll
        window.addEventListener('scroll', checkVisibility, { passive: true });
        
        // Check on load
        checkVisibility();

        // Also check for hero stats
        const heroStats = $$('.hero-content .stat-number');
        heroStats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target')) || 0;
            stat.textContent = '0';
            setTimeout(() => {
                animateValue(stat, 0, target, 2000);
            }, 300);
        });
    }


    function initLazyLoading() {
        if ('loading' in HTMLImageElement.prototype) {
            // Native lazy loading supported
            const images = $$('img[loading="lazy"]');
            images.forEach(img => {
                img.addEventListener('load', function() {
                    this.classList.add('loaded');
                });
                
                // If already loaded
                if (img.complete) {
                    img.classList.add('loaded');
                }
            });
        } else {
            // Fallback: Intersection Observer
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                });
            });

            $$('img[loading="lazy"]').forEach(img => {
                if (img.dataset.src) {
                    imageObserver.observe(img);
                } else {
                    img.classList.add('loaded');
                }
            });
        }
    }

    function initSmoothScroll() {
        $$('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#' || href === '#0') return;

                const target = $(href);
                if (target) {
                    e.preventDefault();
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    function init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        // Initialize all features
        initMobileMenu();
        initSearch();
        initProductGallery();
        initSubscriptionPlans();
        initAddToCart();
        initFragranceSelection();
        initAccordion();
        initCountUp();
        initLazyLoading();
        initSmoothScroll();

        console.log('GTG Website initialized successfully');
    }

    // Start initialization
    init();

    // Re-initialize on resize (for responsive features)
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Close mobile menu on resize to desktop
            if (window.innerWidth > 991) {
                const header = $('.site-header');
                const body = document.body;
                const overlay = $('#menuOverlay');
                if (header && header.classList.contains('menu-open')) {
                    header.classList.remove('menu-open');
                    body.classList.remove('menu-open');
                    if (overlay) {
                        overlay.classList.remove('active');
                        overlay.setAttribute('aria-hidden', 'true');
                    }
                }
            }
        }, 250);
    }, { passive: true });

})();

