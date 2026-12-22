document.addEventListener('DOMContentLoaded', () => {
    // PARALLAX DEL HERO //
    const heroMujer = document.querySelector('.hero-mujer');
    const capasParallax = document.querySelectorAll('.hero-mujer .parallax-layer');

    if (heroMujer && capasParallax.length > 0) {
        heroMujer.addEventListener('mousemove', (e) => {
            const rect = heroMujer.getBoundingClientRect();
            //calcula posicion del raton desde el centro//
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            capasParallax.forEach((capa) => {
                const speed = parseFloat(capa.dataset.speed) || 20;
                const moveX = x * speed;
                const moveY = y * speed;

                capa.style.transform = 'translate3d(' + moveX + 'px, ' + moveY + 'px, 0)';
            });
        });

        //cuando el raton sale de la imagen, todo vuelve suavemente al centro//
        heroMujer.addEventListener('mouseleave', () => {
            capasParallax.forEach((capa) => {
                capa.style.transform = 'translate3d(0, 0, 0)';
            });
        });
    }


    // CARROUSEL //
    const container = document.querySelector('.container');
    const carrouselFotos = document.querySelector('.carrousel-fotos');
    const totalCarrousels = document.querySelectorAll('.carrousel').length;
    const buttons = document.querySelectorAll('.btn-carrousel');

    //si está el carrousel en otrs pagina//
    if (container && carrouselFotos && buttons.length >= 2) {
        let currentPosition = 0;
        let currentMargin = 0;
        let carrouselsPerPage = 4;
        let carrouselsCount = totalCarrousels - carrouselsPerPage;

        function setParams(i) {
            if (i < 551) {
                carrouselsPerPage = 1;
            } else if (i < 901) {
                carrouselsPerPage = 2;
            } else if (i < 1101) {
                carrouselsPerPage = 3;
            } else {
                carrouselsPerPage = 4;
            }

            carrouselsCount = Math.max(0, totalCarrousels - carrouselsPerPage);

            if (currentPosition > carrouselsCount) {
                currentPosition = carrouselsCount;
            }

            currentMargin = -currentPosition * (100 / carrouselsPerPage);
            carrouselFotos.style.marginLeft = currentMargin + '%';

            buttons[0].classList.toggle('inactive', currentPosition <= 0);
            buttons[1].classList.toggle('inactive', currentPosition >= carrouselsCount);
        }

        function checkWidth() {
            setParams(container.offsetWidth);
        }

        function carrouselLeft() {
            if (currentPosition < carrouselsCount) {
                currentMargin -= 100 / carrouselsPerPage;
                carrouselFotos.style.marginLeft = currentMargin + '%';
                currentPosition++;
            }
            buttons[0].classList.toggle('inactive', currentPosition <= 0);
            buttons[1].classList.toggle('inactive', currentPosition >= carrouselsCount)
        }

        function carrouselRight() {
            if (currentPosition > 0) {
                currentMargin += 100 / carrouselsPerPage;
                carrouselFotos.style.marginLeft = currentMargin + '%';
                currentPosition--;
            }
            buttons[0].classList.toggle('inactive', currentPosition <= 0);
            buttons[1].classList.toggle('inactive', currentPosition >= carrouselsCount)
        }

        buttons[0].addEventListener('click', carrouselRight);
        buttons[1].addEventListener('click', carrouselLeft);

        window.addEventListener('resize', checkWidth);
        setParams(container.offsetHeight);
    }



    // FOLDER SECCIÓN 'SOBRE NOSOTROS' //
    const seguimiento = document.getElementById('parallax');
    const frontFolder = document.getElementById('front-folder');
    const folderWrapper = document.getElementById('folder-wrapper');
    const sheets = document.querySelectorAll('.sheet-section');
    const innerImagenes = document.querySelectorAll('.parallax-inner-img');
    const menuLinks = document.querySelectorAll('.link-menu');

    if (seguimiento && frontFolder && folderWrapper) {
        const clamp = (val, min = 0, max = 1) => Math.min(Math.max(val, min), max);

        function updateParallaxFolder() {
            const rect = seguimiento.getBoundingClientRect();
            const scrollabelDistance = seguimiento.offsetHeight - window.innerHeight;

            const scrolled = -rect.top;
            const progress = clamp(scrolled / scrollabelDistance);

            // PARALLAX DE PROFUNDIDAD DEL FOLDER //
            const folderShiftY = (0.5 - progress) * 20;
            folderWrapper.style.transform = 'translateY(' + folderShiftY + ' px)';

            // APERTURA 3D DE TAPA DELANTERA  (ocurre entre el 0% y el 22% del scroll) //
            const openProgress = clamp(progress / 0.22);
            const rotateAngle = openProgress * -78; // se abre hacia abajo con perpectiva 3D//
            const frontTranslateY = openProgress * 90;
            const frontOpacity = 1 - clamp((openProgress - 0.55) / 0.45);

            frontFolder.style.transform = 'rotateX(' + rotateAngle + 'deg) translateY(' + frontTranslateY + 'px)';
            frontFolder.style.opacity = frontOpacity;

            // APARICIÓN ESCALONADA DE LAS HOJAS INTERIORES (del 22% a 100% del scroll) //
            // Hoja 0 ya apareceal abrir la taap, el resto suben progresivamente //
            const sheetStages = [
                { start: 0.22, end: 0.46 }, // Aparece hoja 1: Nuestra Historia //
                { start: 0.48, end: 0.72 }, // Aparece hoja 2: Estilo //
                { start: 0.74, end: 0.96 }  // Aparece hoja 3: Nuestras Tiendas //
            ];

            sheetStages.forEach((stage, i) => {
                const sheet = sheets[i + 1]; // índices 1, 2, 3 //
                const sheetProgress = clamp((progress - stage.start) / (stage.end - stage.start));

                // efecto suavizado al subir cada hoja ///
                const eased = 1 - Math.pow(1 - sheetProgress, 3);

                const translateY = (1 - eased) * 115;
                sheet.style.transform = 'translate3d(0, ' + translateY + '%, 0)';

                // parallax en la imagen interior de cada hoja mientras sube //
                const img = innerImagenes[i + 1];
                if (img) {
                    const imgParallax = (1 - eased) * -35;
                    img.style.transform = 'translate3d(0, ${imgParallax}px, 0)';
                }
            });

            // Parallax en img de primera hoja /
            if (innerImagenes[0]) {
                const firstImgOffset = clamp(progress / 0.35) * -25;
                innerImagenes[0].style.transform = 'translate3d(0, ' + firstImgOffset + 'px, 0)';
            }

            // SEÑALIZACIÓN DE MENÚ IZQUIERDO SEGÚN HOJA ACTIVA //
            let activeStep = 0;
            if (progress >= 0.74) {
                activeStep = 3;
            } else if (progress >= 0.48) {
                activeStep = 2;
            } else if (progress >= 0.22) {
                activeStep = 1;
            } else {
                activeStep = 0;
            }

            menuLinks.forEach((link, idx) => {
                link.classList.toggle('active', idx === activeStep);
            });
        }

        // para añadir fluidez //
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    updateParallaxFolder();
                    ticking = false;
                });
                ticking = true
            }
        }, { passive: true });

        // para cargar al estado inicial //
        updateParallaxFolder();

        // Añadir la navegación directa desde el menú izquierdo //
        const targetProgressPoints = [0.21, 0.47, 0.73, 0.97];

        menuLinks.forEach((link) => {
            link.addEventListener('click', () => {
                const step = parseInt(link.dataset.step, 10);
                const scrollabelDistance = seguimiento.offsetHeight - window.innerHeight;
                const trackTop = seguimiento.offsetTop;
                const targetScrollY = trackTop + (scrollabelDistance * targetProgressPoints[step]);

                window.scrollTo({
                    top: targetScrollY,
                    behavior: 'smooth'
                });
            });
        });

    } //cierra el if//








    //cierre//
})










