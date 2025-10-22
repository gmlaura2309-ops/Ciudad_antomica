document.addEventListener('DOMContentLoaded', function() {
    
    // =========================================================================
    // 1. Lógica del Menú de Navegación Responsive
    // =========================================================================
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('open');
            menuToggle.classList.toggle('open');
            document.body.classList.toggle('menu-open');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (mainNav.classList.contains('open')) {
                    menuToggle.click(); // Cierra el menú al hacer clic en un enlace
                }
            });
        });
    }

    // =========================================================================
    // 2. Lógica del Carrusel (Slider) de Microcuentos
    // =========================================================================
    const carousels = document.querySelectorAll('.grupo-carusel');

    carousels.forEach(carousel => {
        const container = carousel.querySelector('.contenedor-tarjetas-elementos');
        const prevButton = carousel.querySelector('.prev-button');
        const nextButton = carousel.querySelector('.next-button');
        const paginationContainer = carousel.querySelector('.carousel-pagination');
        const items = container.querySelectorAll('.item-tabla-periodica');
        
        if (items.length === 0) return;

        let currentIndex = 0;

        // Crear Paginación (Puntos)
        items.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                scrollToItem(index);
            });
            paginationContainer.appendChild(dot);
        });

        const dots = paginationContainer.querySelectorAll('.dot');

        // Función para desplazar el carrusel a un ítem específico
        const scrollToItem = (index) => {
            if (index < 0) {
                currentIndex = 0;
            } else if (index >= items.length) {
                currentIndex = items.length - 1;
            } else {
                currentIndex = index;
            }

            const scrollPosition = items[currentIndex].offsetLeft;
            container.scrollTo({
                left: scrollPosition,
                behavior: 'smooth'
            });
            updatePagination();
        };

        // Función para actualizar los puntos de paginación
        const updatePagination = () => {
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        };

        // Manejadores de eventos para los botones
        if (prevButton) {
            prevButton.addEventListener('click', () => {
                scrollToItem(currentIndex - 1);
            });
        }
        
        if (nextButton) {
            nextButton.addEventListener('click', () => {
                scrollToItem(currentIndex + 1);
            });
        }

        // Manejador de evento para el scroll manual (táctil o con ratón)
        let scrollTimeout;
        container.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                // Determina el ítem visible más cercano
                let closestIndex = 0;
                let minDistance = Infinity;
                const containerScrollLeft = container.scrollLeft;
                const containerWidth = container.clientWidth;
                
                items.forEach((item, index) => {
                    const itemCenter = item.offsetLeft + (item.clientWidth / 2);
                    const containerCenter = containerScrollLeft + (containerWidth / 2);
                    const distance = Math.abs(itemCenter - containerCenter);

                    if (distance < minDistance) {
                        minDistance = distance;
                        closestIndex = index;
                    }
                });

                if (closestIndex !== currentIndex) {
                    currentIndex = closestIndex;
                    updatePagination();
                }

            }, 100); 
        });

        // Inicializar la paginación al cargar
        updatePagination();
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const carousels = document.querySelectorAll('.grupo-carusel');

    carousels.forEach(carousel => {
        const container = carousel.querySelector('.contenedor-tarjetas-elementos');
        const prevButton = carousel.querySelector('.prev-button');
        const nextButton = carousel.querySelector('.next-button');
        const paginationContainer = carousel.querySelector('.carousel-pagination');

        function updatePagination() {
            paginationContainer.innerHTML = '';
            
            if (window.innerWidth >= 768) {
                return; 
            }

            const totalItems = container.children.length;
            const itemWidth = container.children[0] ? container.children[0].offsetWidth : 0;
            const currentIndex = Math.round(container.scrollLeft / itemWidth);

            for (let i = 0; i < totalItems; i++) {
                const dot = document.createElement('div');
                dot.classList.add('carousel-dot');
                
                if (i === currentIndex) {
                    dot.classList.add('active');
                }
                
                dot.addEventListener('click', () => {
                    container.scrollTo({
                        left: i * itemWidth,
                        behavior: 'smooth'
                    });
                });

                paginationContainer.appendChild(dot);
            }
        }
        
        function scrollCarousel(direction) {
            const itemWidth = container.children[0].offsetWidth + 20;
            const scrollDistance = itemWidth * direction;
            
            container.scrollBy({
                left: scrollDistance,
                behavior: 'smooth'
            });
        }

        if (prevButton) {
            prevButton.addEventListener('click', () => scrollCarousel(-1));
        }
        if (nextButton) {
            nextButton.addEventListener('click', () => scrollCarousel(1));
        }

        container.addEventListener('scroll', updatePagination);

        updatePagination(); 
        window.addEventListener('resize', updatePagination);
    });
});