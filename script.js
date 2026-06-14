document.addEventListener('DOMContentLoaded', function() {

    // ==================== TEMA OSCURO ====================
    const themeToggle = document.getElementById('themeToggle');
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });

    // ==================== SCROLL SUAVE ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ==================== CONTADORES ====================
    function animateCounters() {
        document.querySelectorAll('.counter').forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            let count = 0;
            const increment = Math.ceil(target / 60);
            const timer = setInterval(() => {
                count += increment;
                if (count >= target) {
                    count = target;
                    clearInterval(timer);
                }
                counter.textContent = count + (target === 98 ? '%' : '+');
            }, 35);
        });
    }

    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animateCounters();
            statsObserver.disconnect();
        }
    }, { threshold: 0.5 });

    statsObserver.observe(document.getElementById('estadisticas'));

    // ==================== TESTIMONIOS ====================
    const testimonials = [
        {
            name: "María González",
            comment: "Llevé a mi perro con una infección grave y lo salvaron. El trato es excelente y muy profesionales.",
            rating: "★★★★★"
        },
        {
            name: "Carlos Ramírez",
            comment: "La cirugía de mi gata fue un éxito. Muy atentos y explicaron todo con detalle. ¡Recomendados!",
            rating: "★★★★★"
        },
        {
            name: "Ana Pérez",
            comment: "El grooming de mi perro quedó espectacular. Muy limpios y mi mascota quedó feliz.",
            rating: "★★★★☆"
        },
        {
            name: "José Martínez",
            comment: "Atención 24/7 cuando mi perro tuvo una emergencia. Gracias equipo de Samil Vet RD.",
            rating: "★★★★★"
        },
        {
            name: "Laura Sánchez",
            comment: "Excelente servicio. Vacunas, chequeos y siempre nos dan consejos útiles para el cuidado.",
            rating: "★★★★★"
        }
    ];

    function populateTestimonials() {
        const inner = document.querySelector('.carousel-inner');
        inner.innerHTML = '';

        for (let i = 0; i < testimonials.length; i += 2) {  // 2 testimonios por slide (mejor en móvil)
            let html = `
                <div class="carousel-item ${i === 0 ? 'active' : ''}">
                    <div class="row justify-content-center">`;

            for (let j = 0; j < 2 && i + j < testimonials.length; j++) {
                const t = testimonials[i + j];
                html += `
                    <div class="col-md-6 col-lg-5 mb-4">
                        <div class="testimonial-card text-center">
                            <p>"${t.comment}"</p>
                            <div class="client-name">${t.name}</div>
                            <div class="rating">${t.rating}</div>
                        </div>
                    </div>`;
            }

            html += `</div></div>`;
            inner.innerHTML += html;
        }
    }

    populateTestimonials();

    // ==================== VOLVER ARRIBA ====================
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        backToTop.style.display = window.scrollY > 500 ? 'block' : 'none';
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==================== FORMULARIO ====================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            new bootstrap.Modal(document.getElementById('successModal')).show();
            this.reset();
        });
    }
});