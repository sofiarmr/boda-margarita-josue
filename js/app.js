
/* Cuenta regresiva, música, animaciones y galería */

(() => {

    /* =====================================
       CUENTA REGRESIVA
    ===================================== */

    const target = new Date(
        '2027-03-27T00:00:00-06:00'
    ).getTime();

    function tick() {

        const left = Math.max(0, target - Date.now());

        const vals = {
            days: Math.floor(left / 86400000),
            hours: Math.floor(left / 3600000) % 24,
            minutes: Math.floor(left / 60000) % 60,
            seconds: Math.floor(left / 1000) % 60
        };

        for (const [id, v] of Object.entries(vals)) {

            const el = document.getElementById(id);

            if (el) {
                el.textContent = id === 'days'
                    ? String(v)
                    : String(v).padStart(2, '0');
            }
        }
    }

    tick();
    setInterval(tick, 1000);


    /* =====================================
       MÚSICA
    ===================================== */

    const music = document.getElementById('wedding-music');
    const button = document.getElementById('music-button');
    const icon = document.getElementById('music-icon');

    button?.addEventListener('click', async () => {

        if (!music) return;

        if (music.paused) {

            try {
                await music.play();

                button.classList.add('playing');

                if (icon) icon.textContent = '♫';

            } catch (e) {

                console.warn(
                    'No se pudo reproducir el audio', e
                );
            }

        } else {

            music.pause();

            button.classList.remove('playing');

            if (icon) icon.textContent = '♪';
        }
    });


    /* =====================================
       ANIMACIONES
    ===================================== */

    if ('IntersectionObserver' in window) {

        const obs = new IntersectionObserver(
            entries => entries.forEach(e => {

                if (e.isIntersecting) {

                    e.target.classList.add('visible');
                    e.target.classList.add('active');

                    obs.unobserve(e.target);
                }

            }),
            { threshold: .08 }
        );

        document.querySelectorAll('.reveal')
            .forEach(el => obs.observe(el));

    } else {

        document.querySelectorAll('.reveal')
            .forEach(el => {

                el.classList.add('visible', 'active');

            });
    }


    /* =====================================
       CARRUSEL DE LA PROPUESTA
    ===================================== */

    const root = document.getElementById('proposal-slider');

    if (!root) return;

    const holder = root.querySelector('.sequence-frame');
    const progress = root.querySelector('.proposal-progress');
    const indicator = root.querySelector('.gallery-indicator');

    if (!holder || !progress) return;

    const count = 12;
    const duration = 4000;
    const buttons = [];

    let current = 0;
    let transitionId = 0;
    let autoplay = null;
    let isVisible = false;


    /* ELIMINAR FONDOS PROVISIONALES */

    const style = document.createElement('style');

    style.textContent = `
        #proposal-slider .photo-placeholder {
            display: none !important;
        }

        #proposal-slider .sequence-frame,
        #proposal-slider .gallery-slide {
            background: transparent !important;
        }

        #proposal-slider .gallery-slide img {
            display: block !important;
            width: 100% !important;
            height: 100% !important;
            object-fit: contain !important;
            object-position: center !important;
        }
    `;

    document.head.appendChild(style);


    /* PRECARGAR LAS 12 FOTOGRAFÍAS */

    const photos = Array.from(
        { length: count },
        (_, i) => {

            const img = new Image();

            img.alt = 'Fotografía ' + (i + 1);

            img.src = 'assets/img/propuesta-' +
                String(i + 1).padStart(2, '0') +
                '.webp';

            return img;
        }
    );


    /* BOTONES NUMERADOS DEL 1 AL 12 */

    progress.replaceChildren();

    for (let i = 0; i < count; i++) {

        const b = document.createElement('button');

        b.type = 'button';
        b.className = 'proposal-step';

        b.setAttribute(
            'aria-label',
            'Fotografía ' + (i + 1)
        );

        b.textContent = i + 1;

        b.addEventListener('click', () => {

            navigate(i);

        });

        progress.append(b);
        buttons.push(b);
    }


    /* CAMBIAR FOTOGRAFÍA SIN PARPADEOS */

    async function show(i) {

        const index = ((i % count) + count) % count;

        const request = ++transitionId;

        const img = photos[index];

        try {

            await img.decode();

        } catch (error) {

            console.warn(
                'No se pudo cargar la fotografía ' +
                (index + 1),
                error
            );

            return;
        }

        if (request !== transitionId) return;

        const slide = document.createElement('div');

        slide.className = 'gallery-slide active';

        slide.append(img);

        holder.replaceChildren(slide);

        current = index;

        buttons.forEach((b, j) => {

            b.classList.toggle(
                'active',
                j === current
            );

            b.setAttribute(
                'aria-pressed',
                String(j === current)
            );
        });

        if (indicator) {

            indicator.textContent =
                (current + 1) + ' / ' + count;
        }
    }


    /* DETENER REPRODUCCIÓN AUTOMÁTICA */

    function stopAutoplay() {

        clearTimeout(autoplay);
        autoplay = null;
    }


    /* REPRODUCCIÓN AUTOMÁTICA */

    function restartAutoplay() {

        stopAutoplay();

        if (!isVisible || document.hidden) return;

        autoplay = setTimeout(async () => {

            await show(current + 1);

            restartAutoplay();

        }, duration);
    }


    /* NAVEGACIÓN MANUAL */

    async function navigate(index) {

        stopAutoplay();

        await show(index);

        restartAutoplay();
    }


    /* FLECHAS DE NAVEGACIÓN */

    root.querySelector('.gallery-prev')
        ?.addEventListener('click', () => {

            navigate(current - 1);

        });

    root.querySelector('.gallery-next')
        ?.addEventListener('click', () => {

            navigate(current + 1);

        });


    /* PAUSAR CUANDO EL CARRUSEL NO ESTÁ VISIBLE */

    if ('IntersectionObserver' in window) {

        const galleryObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    isVisible = entry.isIntersecting;

                    if (isVisible) {

                        restartAutoplay();

                    } else {

                        stopAutoplay();
                    }
                });
            },
            { threshold: 0.25 }
        );

        galleryObserver.observe(holder);

    } else {

        isVisible = true;
    }


    /* PAUSAR CUANDO SE CAMBIA DE PESTAÑA */

    document.addEventListener(
        'visibilitychange',
        () => {

            if (document.hidden) {

                stopAutoplay();

            } else {

                restartAutoplay();
            }
        }
    );


    /* INICIAR CARRUSEL */

    show(0).then(() => {

        restartAutoplay();

    });

})();
