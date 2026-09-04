/* ================= script.js ================= */
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ================================================================
    // 1. THEME TOGGLE
    // ================================================================
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');

    let currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    themeToggle.addEventListener('click', function() {
        const html = document.documentElement;
        if (html.getAttribute('data-theme') === 'dark') {
            html.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            html.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    });

    // ================================================================
    // 2. NAVBAR SCROLL EFFECT
    // ================================================================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });

    // ================================================================
    // 3. MOBILE MENU
    // ================================================================
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');

    function toggleMobileMenu(open) {
        const isOpen = open !== undefined ? open : !mobileMenu.classList.contains('open');
        mobileMenu.classList.toggle('open', isOpen);
        mobileOverlay.classList.toggle('open', isOpen);
        hamburger.classList.toggle('open', isOpen);
        hamburger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    hamburger.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMobileMenu();
    });

    mobileOverlay.addEventListener('click', function() {
        toggleMobileMenu(false);
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            toggleMobileMenu(false);
        });
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
            toggleMobileMenu(false);
        }
    });

    // ================================================================
    // 4. ACTIVE NAV LINK
    // ================================================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        let current = '';
        const scrollPos = window.scrollY + 150;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    window.addEventListener('load', updateActiveLink);

    // ================================================================
    // 5. BACK TO TOP
    // ================================================================
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 600) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }, { passive: true });

    backToTop.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ================================================================
    // 6. SCROLL REVEAL
    // ================================================================
    const revealElements = document.querySelectorAll('.featured-item, .about, .service, .menu-card, .gallery__item, .testimonial');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal', 'in-view');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });

    // ================================================================
    // 7. STATS COUNTER
    // ================================================================
    const statNumbers = document.querySelectorAll('.stat__number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'), 10);
                if (!isNaN(target) && target > 0) {
                    animateCounter(el, target);
                }
                statsObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => statsObserver.observe(el));

    function animateCounter(el, target) {
        let current = 0;
        const increment = Math.ceil(target / 50);
        const stepTime = 1200 / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = current;
            }
        }, stepTime);
    }

    // ================================================================
    // 8. MENU FILTERING
    // ================================================================
    const tabs = document.querySelectorAll('.menu__tab');
    const menuCards = document.querySelectorAll('.menu-card');
    const menuEmpty = document.getElementById('menuEmpty');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            let visibleCount = 0;
            menuCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hide');
                    visibleCount++;
                } else {
                    card.classList.add('hide');
                }
            });
            if (visibleCount === 0) {
                menuEmpty.removeAttribute('hidden');
            } else {
                menuEmpty.setAttribute('hidden', '');
            }
        });
    });

    // ================================================================
    // 9. SAVE/HEART BUTTON
    // ================================================================
    const saveButtons = document.querySelectorAll('.menu-card__save');
    saveButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('saved');
            const icon = this.querySelector('i');
            if (this.classList.contains('saved')) {
                icon.classList.remove('fa-regular');
                icon.classList.add('fa-solid');
                showToast('Added to favourites! ❤️');
            } else {
                icon.classList.remove('fa-solid');
                icon.classList.add('fa-regular');
                showToast('Removed from favourites');
            }
        });
    });

    // ================================================================
    // 10. GALLERY LIGHTBOX
    // ================================================================
    const galleryItems = document.querySelectorAll('.gallery__item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let lightboxImages = [];
    let currentLightboxIndex = 0;

    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        const caption = item.getAttribute('data-caption') || '';
        lightboxImages.push({
            src: img.src,
            alt: img.alt,
            caption: caption
        });
        item.addEventListener('click', function() {
            openLightbox(index);
        });
    });

    function openLightbox(index) {
        currentLightboxIndex = index;
        updateLightboxImage();
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function updateLightboxImage() {
        const data = lightboxImages[currentLightboxIndex];
        lightboxImg.src = data.src;
        lightboxImg.alt = data.alt;
        lightboxCaption.textContent = data.caption;
    }

    function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }

    function prevImage() {
        currentLightboxIndex = (currentLightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
        updateLightboxImage();
    }

    function nextImage() {
        currentLightboxIndex = (currentLightboxIndex + 1) % lightboxImages.length;
        updateLightboxImage();
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', prevImage);
    lightboxNext.addEventListener('click', nextImage);

    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'ArrowRight') nextImage();
    });

    lightbox.addEventListener('click', function(e) {
        if (e.target === this) closeLightbox();
    });

    // ================================================================
    // 11. TESTIMONIAL CAROUSEL
    // ================================================================
    const track = document.getElementById('testimonialTrack');
    const testimonials = track.querySelectorAll('.testimonial');
    const dotsContainer = document.getElementById('testimonialDots');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');

    let currentSlide = 0;
    const totalSlides = testimonials.length;

    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }

    const dots = dotsContainer.querySelectorAll('span');

    function goToSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        currentSlide = index;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    }

    function nextSlide() { goToSlide(currentSlide + 1); }
    function prevSlide() { goToSlide(currentSlide - 1); }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    let autoRotate = setInterval(nextSlide, 5000);
    const carousel = document.querySelector('.testimonial-carousel');
    carousel.addEventListener('mouseenter', () => clearInterval(autoRotate));
    carousel.addEventListener('mouseleave', () => {
        clearInterval(autoRotate);
        autoRotate = setInterval(nextSlide, 5000);
    });

    // ================================================================
    // 12. CART FUNCTIONALITY
    // ================================================================
    let cart = JSON.parse(localStorage.getItem('zaayka_cart')) || [];

    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartToggle = document.getElementById('cartToggle');
    const cartClose = document.getElementById('cartClose');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartBadge = document.getElementById('cartBadge');
    const checkoutBtn = document.getElementById('checkoutBtn');

    function openCart() {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        renderCart();
    }

    function closeCart() {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    cartToggle.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && cartSidebar.classList.contains('open')) {
            closeCart();
        }
    });

    document.querySelectorAll('.menu-card__add-cart').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const name = this.getAttribute('data-name');
            const price = parseInt(this.getAttribute('data-price'), 10);

            const existing = cart.find(item => item.name === name);
            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({ name, price, qty: 1 });
            }

            saveCart();
            updateBadge();
            renderCart();
            showToast(`${name} added to cart! 🛒`);

            this.textContent = '✓ Added';
            this.classList.add('in-cart');
            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.classList.remove('in-cart');
            }, 1500);
        });
    });

    function removeFromCart(name) {
        cart = cart.filter(item => item.name !== name);
        saveCart();
        updateBadge();
        renderCart();
        showToast('Item removed from cart');
    }

    function updateQty(name, delta) {
        const item = cart.find(i => i.name === name);
        if (item) {
            item.qty += delta;
            if (item.qty <= 0) {
                removeFromCart(name);
                return;
            }
            saveCart();
            updateBadge();
            renderCart();
        }
    }

    function saveCart() {
        localStorage.setItem('zaayka_cart', JSON.stringify(cart));
    }

    function updateBadge() {
        const total = cart.reduce((sum, item) => sum + item.qty, 0);
        cartBadge.textContent = total;
        if (total > 0) {
            cartBadge.classList.add('bump');
            setTimeout(() => cartBadge.classList.remove('bump'), 300);
        }
    }

    function renderCart() {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="cart-sidebar__empty">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <p>Your cart is empty</p>
                    <p style="font-size:13px; margin-top:4px;">Add some delicious dishes!</p>
                </div>
            `;
            cartTotal.textContent = 'Rs 0';
            return;
        }

        let html = '';
        let total = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.qty;
            total += itemTotal;
            html += `
                <div class="cart-item">
                    <div class="cart-item__info">
                        <div class="cart-item__name">${item.name}</div>
                        <div class="cart-item__price">Rs ${item.price}</div>
                    </div>
                    <div class="cart-item__qty">
                        <button onclick="window._updateQty('${item.name}', -1)">−</button>
                        <span>${item.qty}</span>
                        <button onclick="window._updateQty('${item.name}', 1)">+</button>
                    </div>
                    <button class="cart-item__remove" onclick="window._removeFromCart('${item.name}')">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
        });

        cartItems.innerHTML = html;
        cartTotal.textContent = `Rs ${total}`;
    }

    window._updateQty = updateQty;
    window._removeFromCart = removeFromCart;

    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            showToast('Your cart is empty!');
            return;
        }
        const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        showToast(`Order placed! Total: Rs ${total}. Thank you! 🎉`);
        cart = [];
        saveCart();
        updateBadge();
        renderCart();
        setTimeout(closeCart, 1000);
    });

    updateBadge();
    renderCart();

    // ================================================================
    // 13. BOOKING FORM
    // ================================================================
    const bookingForm = document.getElementById('bookingForm');
    const bookingModal = document.getElementById('bookingModal');
    const modalMessage = document.getElementById('modalMessage');
    const modalClose = document.getElementById('modalClose');

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;
        const fields = this.querySelectorAll('input[required], select[required]');
        fields.forEach(field => {
            const errorSpan = field.closest('.form-field').querySelector('.form-error');
            if (field.value.trim() === '') {
                field.closest('.form-field').classList.add('invalid');
                if (errorSpan) errorSpan.textContent = 'This field is required';
                isValid = false;
            } else {
                field.closest('.form-field').classList.remove('invalid');
                if (errorSpan) errorSpan.textContent = '';
            }
            if (field.type === 'email' && field.value.trim() !== '') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(field.value.trim())) {
                    field.closest('.form-field').classList.add('invalid');
                    if (errorSpan) errorSpan.textContent = 'Please enter a valid email';
                    isValid = false;
                }
            }
            if (field.id === 'bookPhone' && field.value.trim() !== '') {
                const phoneRegex = /^[0-9+\-() ]{7,15}$/;
                if (!phoneRegex.test(field.value.trim())) {
                    field.closest('.form-field').classList.add('invalid');
                    if (errorSpan) errorSpan.textContent = 'Enter a valid phone number';
                    isValid = false;
                }
            }
            if (field.id === 'bookDate' && field.value.trim() !== '') {
                const selectedDate = new Date(field.value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                if (selectedDate < today) {
                    field.closest('.form-field').classList.add('invalid');
                    if (errorSpan) errorSpan.textContent = 'Please select today or a future date';
                    isValid = false;
                }
            }
        });

        if (isValid) {
            const name = document.getElementById('bookName').value.trim() || 'Guest';
            modalMessage.textContent = `Thank you, ${name}! We've saved your table. A confirmation text is on its way.`;
            bookingModal.classList.add('open');
            bookingForm.reset();
        } else {
            showToast('Please fix the errors in the form.');
        }
    });

    modalClose.addEventListener('click', function() {
        bookingModal.classList.remove('open');
    });

    bookingModal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('open');
        }
    });

    // ================================================================
    // 14. CONTACT FORM
    // ================================================================
    const contactForm = document.getElementById('contactForm');
    const contactSuccess = document.getElementById('contactSuccess');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;
        const fields = this.querySelectorAll('input[required], textarea[required]');
        fields.forEach(field => {
            const errorSpan = field.closest('.form-field').querySelector('.form-error');
            if (field.value.trim() === '') {
                field.closest('.form-field').classList.add('invalid');
                if (errorSpan) errorSpan.textContent = 'This field is required';
                isValid = false;
            } else {
                field.closest('.form-field').classList.remove('invalid');
                if (errorSpan) errorSpan.textContent = '';
            }
            if (field.type === 'email' && field.value.trim() !== '') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(field.value.trim())) {
                    field.closest('.form-field').classList.add('invalid');
                    if (errorSpan) errorSpan.textContent = 'Please enter a valid email';
                    isValid = false;
                }
            }
        });

        if (isValid) {
            contactSuccess.removeAttribute('hidden');
            contactForm.reset();
            setTimeout(() => {
                contactSuccess.setAttribute('hidden', '');
            }, 5000);
        } else {
            showToast('Please fix the errors in the form.');
        }
    });

    // ================================================================
    // 15. TOAST NOTIFICATION
    // ================================================================
    function showToast(message, duration = 2500) {
        let toast = document.querySelector('.toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toast._hideTimeout);
        toast._hideTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, duration);
    }

    // ================================================================
    // 16. SMOOTH SCROLL FOR ANCHOR LINKS
    // ================================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 10;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                history.pushState(null, null, href);
            }
        });
    });

    // ================================================================
    // 17. DYNAMIC YEAR IN FOOTER
    // ================================================================
    const footerYear = document.querySelector('.footer__bottom p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.textContent = `© ${currentYear} Zaayka Restaurant. All rights reserved.`;
    }

    console.log('🎉 Zaayka Restaurant website fully loaded with cart functionality!');
});