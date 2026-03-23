/* ============================================
   ASEESH KUMAR - PORTFOLIO JAVASCRIPT
   Animations, Interactivity & Effects
   ============================================ */

// ---------- Zipper Preloader ----------
(function() {
    const preloader = document.getElementById('preloader');
    const zipSlider = document.getElementById('zipSlider');
    const zipTeeth = document.querySelector('.zip-teeth');
    if (!preloader || !zipSlider) return;

    // Animate zip slider down
    let progress = 0;
    const zipInterval = setInterval(() => {
        progress += 1.2;
        if (progress > 100) progress = 100;
        zipSlider.style.top = progress + '%';
        if (zipTeeth) {
            zipTeeth.style.setProperty('--zip-progress', progress + '%');
        }
        if (progress >= 100) clearInterval(zipInterval);
    }, 20);

    // When page fully loads, unzip and reveal
    window.addEventListener('load', () => {
        // Ensure slider reaches bottom first
        setTimeout(() => {
            zipSlider.style.top = '100%';
            if (zipTeeth) zipTeeth.style.setProperty('--zip-progress', '100%');

            // Start unzipping
            setTimeout(() => {
                preloader.classList.add('unzip');
                document.body.classList.remove('loading');

                // Remove preloader from DOM after animation
                setTimeout(() => {
                    preloader.classList.add('done');
                    setTimeout(() => preloader.remove(), 500);
                }, 800);
            }, 300);
        }, 400);
    });
})();

document.addEventListener('DOMContentLoaded', () => {
    // ---------- Custom Cursor & Glow Effect ----------
    const cursorDot = document.getElementById('customCursorDot');
    const cursorOutline = document.getElementById('customCursorOutline');
    const cursorGlow = document.getElementById('cursorGlow');
    
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let outlineX = mouseX;
    let outlineY = mouseY;
    
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            if (cursorDot) {
                cursorDot.style.left = mouseX + 'px';
                cursorDot.style.top = mouseY + 'px';
            }
            if (cursorGlow) {
                cursorGlow.style.left = mouseX + 'px';
                cursorGlow.style.top = mouseY + 'px';
            }
        });

        const animateOutline = () => {
            if (cursorOutline) {
                outlineX += (mouseX - outlineX) * 0.15;
                outlineY += (mouseY - outlineY) * 0.15;
                cursorOutline.style.left = outlineX + 'px';
                cursorOutline.style.top = outlineY + 'px';
            }
            requestAnimationFrame(animateOutline);
        };
        animateOutline();

        // Icon Cycling
        const cursorIcon = document.getElementById('customCursorIcon');
        if (cursorIcon) {
            const icons = [
                '<span style="font-family: monospace; font-weight: 800; font-size: 14px;">{ }</span>',
                '<span style="font-family: monospace; font-weight: 800; font-size: 14px;">&lt;/&gt;</span>',
                '<span style="font-family: monospace; font-weight: 800; font-size: 14px;">++</span>',
                '<span style="font-family: monospace; font-weight: 800; font-size: 13px;">def</span>',
                '<span style="font-family: monospace; font-weight: 800; font-size: 14px;">=&gt;</span>',
                '<span style="font-family: monospace; font-weight: 800; font-size: 14px;">::</span>',
                '<span style="font-family: monospace; font-weight: 800; font-size: 14px;">===</span>'
            ];
            let iconIndex = 0;
            setInterval(() => {
                cursorIcon.style.opacity = '0';
                setTimeout(() => {
                    iconIndex = (iconIndex + 1) % icons.length;
                    cursorIcon.innerHTML = icons[iconIndex];
                    cursorIcon.style.opacity = '1';
                }, 150);
            }, 3000);
        }

        // Add hover effect for interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, textarea, .project-card, .nav-toggle');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursorOutline?.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorOutline?.classList.remove('hover'));
        });
    }

    // ---------- Navbar Scroll ----------
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero');

    window.addEventListener('scroll', () => {
        // Navbar background
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ---------- Mobile Navigation ----------
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navLinks');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('open');
            document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
        });

        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ---------- Typewriter Effect ----------
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
        const roles = [
            'AI & ML Engineer'
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function type() {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 60;
            } else {
                typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 120;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typeSpeed = 500;
            }

            // Subtle pulse effect during typing (blue)
            typewriterElement.parentElement.style.textShadow = isDeleting ? 'none' : '0 0 10px rgba(59, 130, 246, 0.4)';

            setTimeout(type, typeSpeed);
        }
        
        // Minor glitch effect randomly
        setInterval(() => {
            if (Math.random() > 0.95) {
                typewriterElement.style.opacity = '0.7';
                setTimeout(() => typewriterElement.style.opacity = '1', 50);
            }
        }, 1000);

        type();
    }

    // ---------- Scroll Animations ----------
    const animatedElements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));

    // ---------- Skill Bar Animation ----------
    const skillFills = document.querySelectorAll('.skill-fill');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillFills.forEach(fill => skillObserver.observe(fill));

    // ---------- Counter Animation ----------
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 40;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 40);
    }

    statNumbers.forEach(num => counterObserver.observe(num));

    // ---------- Hero Particles ----------
    const particlesContainer = document.getElementById('heroParticles');
    if (particlesContainer) {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (6 + Math.random() * 6) + 's';
            particle.style.width = (2 + Math.random() * 3) + 'px';
            particle.style.height = particle.style.width;
            const colors = ['#3b82f6', '#06b6d4', '#60a5fa', '#ffffff'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particlesContainer.appendChild(particle);
        }
    }

    // ---------- Contact Form (Formspree) ----------
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('formSubmitBtn');
            const result = document.getElementById('formResult');
            const originalContent = btn.innerHTML;

            // Loading state
            btn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
            btn.disabled = true;

            try {
                const formData = new FormData(contactForm);
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    btn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
                    btn.style.background = 'linear-gradient(135deg, #00cec9, #00b894)';
                    result.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent successfully.';
                    result.className = 'form-result form-result-success';
                    contactForm.reset();
                } else {
                    const data = await response.json();
                    if (Object.hasOwn(data, 'errors')) {
                        throw new Error(data["errors"].map(error => error["message"]).join(", "));
                    } else {
                        throw new Error('Something went wrong');
                    }
                }
            } catch (error) {
                btn.innerHTML = '<span>Failed to Send</span><i class="fas fa-times"></i>';
                btn.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
                result.innerHTML = '<i class="fas fa-exclamation-circle"></i> ' + error.message;
                result.className = 'form-result form-result-error';
            }

            setTimeout(() => {
                btn.innerHTML = originalContent;
                btn.style.background = '';
                btn.disabled = false;
                result.className = 'form-result';
                result.innerHTML = '';
            }, 4000);
        });
    }

    // ---------- Certifications Carousel ----------
    const certsCarousel = document.getElementById('certsCarousel');
    const certsPrevBtn = document.getElementById('certsPrevBtn');
    const certsNextBtn = document.getElementById('certsNextBtn');

    if (certsCarousel) {
        const updateActiveCard = () => {
            const carouselCenter = certsCarousel.getBoundingClientRect().left + certsCarousel.offsetWidth / 2;
            let closestCard = null;
            let closestDistance = Infinity;

            certsCarousel.querySelectorAll('.cert-card').forEach(card => {
                const cardCenter = card.getBoundingClientRect().left + card.offsetWidth / 2;
                const distance = Math.abs(carouselCenter - cardCenter);
                
                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestCard = card;
                }
            });

            certsCarousel.querySelectorAll('.cert-card').forEach(card => {
                card.classList.remove('active');
            });
            
            if (closestCard) {
                closestCard.classList.add('active');
            }
        };

        // Update active card on scroll
        certsCarousel.addEventListener('scroll', updateActiveCard);
        
        // Initial setup to run after layout settles
        setTimeout(updateActiveCard, 100);

        if (certsPrevBtn && certsNextBtn) {
            certsNextBtn.addEventListener('click', () => {
                const cardWidth = certsCarousel.querySelector('.cert-card').offsetWidth;
                certsCarousel.scrollBy({ left: cardWidth + 32, behavior: 'smooth' });
            });
            
            certsPrevBtn.addEventListener('click', () => {
                const cardWidth = certsCarousel.querySelector('.cert-card').offsetWidth;
                certsCarousel.scrollBy({ left: -(cardWidth + 32), behavior: 'smooth' });
            });
        }
    }

    // ---------- Smooth Anchor Scrolling ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ========== PREMIUM ANIMATIONS ==========

    // ---------- 3D Tilt Effect on Cards ----------
    if (window.innerWidth > 768) {
        const tiltElements = document.querySelectorAll('.skill-category, .project-card, .contact-card, .about-info-item');
        
        tiltElements.forEach(el => {
            el.classList.add('tilt-3d');
            
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -8;
                const rotateY = ((x - centerX) / centerX) * 8;
                el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
                el.style.transition = 'transform 0.5s ease';
                setTimeout(() => { el.style.transition = 'transform 0.1s ease-out'; }, 500);
            });
        });
    }

    // ---------- Parallax on Background Blobs ----------
    const blobs = document.querySelectorAll('.glass-blob');
    if (blobs.length > 0 && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            blobs.forEach((blob, i) => {
                const speed = 0.02 + (i * 0.015);
                const yOffset = scrollY * speed;
                const xOffset = Math.sin(scrollY * 0.001 + i) * 20;
                blob.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
            });
        }, { passive: true });
    }

    // ---------- Magnetic Button Effect ----------
    if (window.innerWidth > 768) {
        const magneticBtns = document.querySelectorAll('.btn-primary, .btn-outline, .nav-cta');
        
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    // ---------- Project Image Parallax on Hover ----------
    if (window.innerWidth > 768) {
        document.querySelectorAll('.project-image img').forEach(img => {
            const card = img.closest('.project-card');
            if (card) {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width - 0.5) * -15;
                    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -15;
                    img.style.transform = `scale(1.08) translate(${x}px, ${y}px)`;
                });
                card.addEventListener('mouseleave', () => {
                    img.style.transform = '';
                });
            }
        });
    }
});
