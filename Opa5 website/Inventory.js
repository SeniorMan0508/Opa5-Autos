// ── HAMBURGER ──
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // ── CAROUSEL ──
        const carousels = {};

        function initCarousel(id, total) {
            carousels[id] = { current: 0, total };

            const dotsContainer = document.getElementById(`dots-${id}`);
            for (let i = 0; i < total; i++) {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(id, i));
                dotsContainer.appendChild(dot);
            }
        }

        function updateCarousel(id) {
            const { current, total } = carousels[id];
            const track = document.getElementById(`track-${id}`);
            track.style.transform = `translateX(-${current * 100}%)`;

            document.getElementById(`counter-${id}`).textContent = `${current + 1} / ${total}`;

            const dots = document.getElementById(`dots-${id}`).querySelectorAll('.dot');
            dots.forEach((d, i) => d.classList.toggle('active', i === current));
        }

        function moveSlide(id, dir) {
            const c = carousels[id];
            c.current = (c.current + dir + c.total) % c.total;
            updateCarousel(id);
        }

        function goToSlide(id, index) {
            carousels[id].current = index;
            updateCarousel(id);
        }

        // Init all carousels
        initCarousel('1', 13);
        initCarousel('2', 6);
        initCarousel('3', 11);
        initCarousel('4', 17);
        // initCarousel('5', 10);
        //initCarousel('6', 10);
        initCarousel('7', 10);
        initCarousel('8', 7);
        initCarousel('9', 9);
        //initCarousel('10', 15);
        initCarousel('11', 7);
        initCarousel('12', 11);
        initCarousel('13', 7);
        initCarousel('14', 7);
        initCarousel('15', 6);
        initCarousel('16', 11);
        initCarousel('17', 4);
        initCarousel('18', 5);
        initCarousel('19', 6);
        initCarousel('20', 8);
        initCarousel('21', 7);
        initCarousel('22', 5);
        initCarousel('23', 8);
        initCarousel('24', 6);
        initCarousel('25', 5);
        initCarousel('26', 7);
        initCarousel('27', 6);
        initCarousel('28', 5);
        //initCarousel('29', 5);
        initCarousel('30', 4);
        initCarousel('31', 4);
        initCarousel('32', 6);
        initCarousel('33', 9);
        initCarousel('34', 10);
        initCarousel('35', 9);

        
