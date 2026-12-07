// Course detail pages: scroll-driven 3D route map, stat count-up and reveal animations.

// PLACEHOLDER routes ([lng, lat]) around Rujište / Prenj until the real GPX tracks are available.
const ROUTES = {
    green: [
        [17.9580, 43.4615], [17.9505, 43.4655], [17.9440, 43.4712], [17.9372, 43.4768],
        [17.9318, 43.4835], [17.9290, 43.4901], [17.9335, 43.4962], [17.9418, 43.4995],
        [17.9512, 43.4981], [17.9590, 43.4930], [17.9662, 43.4868], [17.9705, 43.4795],
        [17.9688, 43.4720], [17.9630, 43.4660], [17.9580, 43.4615]
    ],
    yellow: [
        [17.9580, 43.4615], [17.9500, 43.4680], [17.9405, 43.4760], [17.9300, 43.4840],
        [17.9180, 43.4905], [17.9060, 43.4930], [17.8975, 43.4870], [17.8920, 43.4770],
        [17.8850, 43.4650], [17.8760, 43.4530], [17.8655, 43.4400], [17.8540, 43.4260],
        [17.8420, 43.4100], [17.8300, 43.3930], [17.8190, 43.3740], [17.8120, 43.3560],
        [17.8078, 43.3438]
    ],
    blue: [
        [17.9580, 43.4615], [17.9490, 43.4700], [17.9380, 43.4790], [17.9260, 43.4880],
        [17.9150, 43.4980], [17.9040, 43.5080], [17.8930, 43.5170], [17.8840, 43.5250],
        [17.8760, 43.5200], [17.8700, 43.5100], [17.8660, 43.4980], [17.8620, 43.4850],
        [17.8580, 43.4700], [17.8530, 43.4550], [17.8470, 43.4400], [17.8400, 43.4240],
        [17.8320, 43.4070], [17.8240, 43.3890], [17.8160, 43.3700], [17.8110, 43.3560],
        [17.8078, 43.3438]
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    initReveal();
    initRouteMap();
});

function initReveal() {
    document.documentElement.classList.add('has-reveal');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            const counter = entry.target.querySelector('[data-count]');
            if (counter) countUp(counter);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
}

function countUp(el) {
    const target = Number(el.dataset.count);
    const start = performance.now();
    const duration = 1200;

    const tick = now => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en');
        if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

function initRouteMap() {
    const section = document.querySelector('[data-route]');
    if (!section || typeof maplibregl === 'undefined') return;

    const coords = ROUTES[section.dataset.route];
    const totalKm = Number(section.dataset.distance);
    const color = getComputedStyle(section).getPropertyValue('--race').trim();
    const kmEl = section.querySelector('[data-route-km]');
    const clipEl = section.querySelector('[data-route-clip]');
    const stops = [...section.querySelectorAll('[data-km]')];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Cumulative distance along the route, so progress moves at an even pace.
    const cumulative = [0];
    for (let i = 1; i < coords.length; i++) {
        cumulative.push(cumulative[i - 1] + distance(coords[i - 1], coords[i]));
    }
    const length = cumulative[cumulative.length - 1];

    const map = new maplibregl.Map({
        container: section.querySelector('.route-map'),
        style: {
            version: 8,
            sources: {
                satellite: {
                    type: 'raster',
                    tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
                    tileSize: 256,
                    maxzoom: 18,
                    attribution: 'Imagery © Esri'
                },
                terrain: {
                    type: 'raster-dem',
                    tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
                    encoding: 'terrarium',
                    tileSize: 256,
                    maxzoom: 15,
                    attribution: 'Terrain: Mapzen, AWS Terrain Tiles'
                }
            },
            layers: [{ id: 'satellite', type: 'raster', source: 'satellite' }],
            terrain: { source: 'terrain', exaggeration: 1.4 }
        },
        center: coords[0],
        zoom: 12.6,
        pitch: 62,
        bearing: -20,
        interactive: false,
        attributionControl: { compact: true }
    });

    let loaded = false;
    let target = 0;
    let current = 0;
    let running = false;

    map.on('load', () => {
        map.addSource('route-full', { type: 'geojson', data: line(coords) });
        map.addSource('route-done', { type: 'geojson', data: line([coords[0], coords[0]]) });
        map.addSource('runner', { type: 'geojson', data: point(coords[0]) });

        const round = { 'line-join': 'round', 'line-cap': 'round' };
        map.addLayer({ id: 'route-full', type: 'line', source: 'route-full', layout: round,
            paint: { 'line-color': '#ffffff', 'line-opacity': 0.5, 'line-width': 2, 'line-dasharray': [2, 2] } });
        map.addLayer({ id: 'route-done-casing', type: 'line', source: 'route-done', layout: round,
            paint: { 'line-color': '#ffffff', 'line-width': 8 } });
        map.addLayer({ id: 'route-done', type: 'line', source: 'route-done', layout: round,
            paint: { 'line-color': color, 'line-width': 5 } });
        map.addLayer({ id: 'runner', type: 'circle', source: 'runner',
            paint: { 'circle-radius': 7, 'circle-color': color, 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 3 } });

        if (window.innerWidth > 900) map.setPadding({ left: 440, top: 0, right: 0, bottom: 0 });
        loaded = true;

        if (reduceMotion) {
            render(1, false);
            map.fitBounds(bounds(coords), { padding: 80, duration: 0 });
        } else {
            render(current, true);
        }
    });

    if (reduceMotion) {
        render(1, false);
        return;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    function onScroll() {
        target = scrollProgress();
        if (!running) {
            running = true;
            requestAnimationFrame(frame);
        }
    }

    // Eases the drawn route towards the scroll position.
    function frame() {
        current += (target - current) * 0.12;
        if (Math.abs(target - current) < 0.0005) current = target;
        render(current, true);
        if (current !== target) {
            requestAnimationFrame(frame);
        } else {
            running = false;
        }
    }

    // Maps scroll position to route progress so each chapter lines up with its km mark.
    function scrollProgress() {
        const sectionRect = section.getBoundingClientRect();
        const y = -sectionRect.top;
        const half = window.innerHeight / 2;
        const points = stops.map(el => {
            const rect = el.getBoundingClientRect();
            return { y: rect.top - sectionRect.top + rect.height / 2 - half, p: Number(el.dataset.km) / totalKm };
        });

        if (y <= points[0].y) return points[0].p;
        for (let i = 1; i < points.length; i++) {
            if (y <= points[i].y) {
                const t = (y - points[i - 1].y) / (points[i].y - points[i - 1].y);
                return points[i - 1].p + t * (points[i].p - points[i - 1].p);
            }
        }
        return points[points.length - 1].p;
    }

    function render(p, moveCamera) {
        kmEl.textContent = (p * totalKm).toFixed(1);
        clipEl.setAttribute('width', p * 600);
        if (!loaded) return;

        const { position, index } = positionAt(p);
        map.getSource('route-done').setData(line([...coords.slice(0, index), position]));
        map.getSource('runner').setData(point(position));
        if (moveCamera) map.jumpTo({ center: position, bearing: -20 + p * 80 });
    }

    function positionAt(p) {
        const d = p * length;
        let i = 1;
        while (i < coords.length - 1 && cumulative[i] < d) i++;
        const segment = cumulative[i] - cumulative[i - 1] || 1;
        const t = Math.min(Math.max((d - cumulative[i - 1]) / segment, 0), 1);
        const [a, b] = [coords[i - 1], coords[i]];
        return { position: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], index: i };
    }
}

function distance(a, b) {
    const x = (b[0] - a[0]) * Math.cos(((a[1] + b[1]) / 2) * Math.PI / 180);
    const y = b[1] - a[1];
    return Math.sqrt(x * x + y * y);
}

function line(coordinates) {
    return { type: 'Feature', geometry: { type: 'LineString', coordinates } };
}

function point(coordinates) {
    return { type: 'Feature', geometry: { type: 'Point', coordinates } };
}

function bounds(coords) {
    const lngs = coords.map(c => c[0]);
    const lats = coords.map(c => c[1]);
    return [[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]];
}
