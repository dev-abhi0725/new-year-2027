
(() => {
    "use strict";

    const canvas = document.getElementById("fireworks-canvas");

    if (!canvas) {
        console.warn("Fireworks canvas not found.");
        return;
    }

    const ctx = canvas.getContext("2d", {
        alpha: true,
        desynchronized: true
    });

    if (!ctx) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
        canvas.style.display = "none";

        window.Fireworks = {
            start() {},
            stop() {},
            grandFinale() {}
        };

        return;
    }

    // ----------------------------------
    // PERFORMANCE SETTINGS
    // ----------------------------------

    const mobile = () => window.innerWidth <= 600;

    const settings = {
        mobile: {
            dpr: 1,
            fps: 30,
            maxParticles: 120,
            normalParticles: 18,
            bigParticles: 32,
            launchMin: 1700,
            launchMax: 2400,
            finaleCount: 4
        },

        desktop: {
            dpr: 1.25,
            fps: 40,
            maxParticles: 200,
            normalParticles: 24,
            bigParticles: 38,
            launchMin: 1500,
            launchMax: 2200,
            finaleCount: 6
        }
    };

    const COLORS = [
        "#E8C477",
        "#C9A4F0",
        "#F8F2FF",
        "#E7A5D5",
        "#B79AF7"
    ];

    let width = 0;
    let height = 0;
    let dpr = 1;

    let rockets = [];
    let particles = [];
    let finaleQueue = [];

    let started = false;
    let animationId = null;
    let lastFrame = 0;
    let nextLaunch = 0;
    let launchCount = 0;

    const random = (min, max) =>
        Math.random() * (max - min) + min;

    const color = () =>
        COLORS[Math.floor(Math.random() * COLORS.length)];

    const getSettings = () =>
        mobile() ? settings.mobile : settings.desktop;

    // ----------------------------------
    // RESIZE CANVAS
    // ----------------------------------

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;

        dpr = Math.min(
            window.devicePixelRatio || 1,
            getSettings().dpr
        );

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);
    }

    // ----------------------------------
    // LAUNCH FIREWORK + AUDIO
    // ----------------------------------

    function launchFirework(big = false) {

        if (rockets.length >= 5) return;

        const x = random(width * 0.15, width * 0.85);

        rockets.push({
            x,
            y: height + 10,

            oldX: x,
            oldY: height + 10,

            vx: random(-0.6, 0.6),
            vy: -random(7, 9),

            targetY: random(height * 0.15, height * 0.45),

            color: color(),
            big
        });

        // Play launch sound.
        window.AudioEngine?.launch();
    }

    // ----------------------------------
    // CREATE EXPLOSION + AUDIO
    // ----------------------------------

    function explode(rocket) {

        const config = getSettings();

        // Play explosion sound.
        window.AudioEngine?.explosion();

        const count = rocket.big
            ? config.bigParticles
            : config.normalParticles;

        const max = config.maxParticles;

        for (let i = 0; i < count; i++) {

            if (particles.length >= max) break;

            const angle =
                (Math.PI * 2 * i) / count +
                random(-0.05, 0.05);

            const speed = random(1.5, rocket.big ? 4.5 : 3.5);

            const life = random(35, 65);

            particles.push({
                x: rocket.x,
                y: rocket.y,

                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,

                color: rocket.color,

                size: random(1.3, 2.4),

                life,
                maxLife: life
            });
        }
    }

    // ----------------------------------
    // UPDATE ROCKETS
    // ----------------------------------

    function updateRockets(step) {

        for (let i = rockets.length - 1; i >= 0; i--) {

            const rocket = rockets[i];

            rocket.oldX = rocket.x;
            rocket.oldY = rocket.y;

            rocket.x += rocket.vx * step;
            rocket.y += rocket.vy * step;

            rocket.vy += 0.11 * step;

            if (
                rocket.y <= rocket.targetY ||
                rocket.vy >= -1
            ) {
                explode(rocket);
                rockets.splice(i, 1);
            }
        }
    }

    // ----------------------------------
    // UPDATE PARTICLES
    // ----------------------------------

    function updateParticles(step) {

        for (let i = particles.length - 1; i >= 0; i--) {

            const p = particles[i];

            p.vx *= Math.pow(0.985, step);
            p.vy *= Math.pow(0.985, step);

            p.vy += 0.035 * step;

            p.x += p.vx * step;
            p.y += p.vy * step;

            p.life -= step;

            if (p.life <= 0) {
                particles.splice(i, 1);
            }
        }
    }

    // ----------------------------------
    // DRAW ROCKETS
    // ----------------------------------

    function drawRockets() {

        ctx.lineWidth = 1.5;

        for (const rocket of rockets) {

            ctx.strokeStyle = rocket.color;
            ctx.globalAlpha = 0.8;

            ctx.beginPath();

            ctx.moveTo(rocket.oldX, rocket.oldY);
            ctx.lineTo(rocket.x, rocket.y);

            ctx.stroke();
        }

        ctx.globalAlpha = 1;
    }

    // ----------------------------------
    // DRAW PARTICLES
    // ----------------------------------

    function drawParticles() {

        for (const particleColor of COLORS) {

            ctx.beginPath();

            for (const p of particles) {

                if (p.color !== particleColor) continue;

                const progress = p.life / p.maxLife;

                const radius = Math.max(
                    0.3,
                    p.size * progress
                );

                ctx.moveTo(p.x + radius, p.y);

                ctx.arc(
                    p.x,
                    p.y,
                    radius,
                    0,
                    Math.PI * 2
                );
            }

            ctx.fillStyle = particleColor;
            ctx.globalAlpha = 0.85;
            ctx.fill();
        }

        ctx.globalAlpha = 1;
    }

    // ----------------------------------
    // GRAND FINALE
    // ----------------------------------

    function grandFinale() {

        if (!started) start();

        const count = getSettings().finaleCount;
        const now = performance.now();

        for (let i = 0; i < count; i++) {

            finaleQueue.push({
                time: now + i * 300
            });
        }
    }

    function processFinale(now) {

        for (let i = finaleQueue.length - 1; i >= 0; i--) {

            if (now >= finaleQueue[i].time) {

                launchFirework(true);

                finaleQueue.splice(i, 1);
            }
        }
    }

    // ----------------------------------
    // MAIN ANIMATION LOOP
    // ----------------------------------

    function animate(timestamp) {

        animationId = null;

        if (!started || document.hidden) return;

        animationId = requestAnimationFrame(animate);

        const config = getSettings();
        const frameDuration = 1000 / config.fps;

        if (timestamp - lastFrame < frameDuration) return;

        const delta = Math.min(
            timestamp - lastFrame || 16.67,
            33.34
        );

        const step = delta / 16.67;

        lastFrame = timestamp;

        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
        ctx.fillRect(0, 0, width, height);

        ctx.globalCompositeOperation = "lighter";

        if (timestamp >= nextLaunch) {

            launchCount++;

            const big = launchCount % 4 === 0;

            launchFirework(big);

            nextLaunch = timestamp + random(
                config.launchMin,
                config.launchMax
            );
        }

        processFinale(timestamp);

        updateRockets(step);
        updateParticles(step);

        drawRockets();
        drawParticles();

        ctx.globalCompositeOperation = "source-over";
    }

    // ----------------------------------
    // PUBLIC CONTROLS
    // ----------------------------------

    function start() {

        if (started) return;

        started = true;

        lastFrame = performance.now();
        nextLaunch = lastFrame + 500;

        if (!document.hidden) {
            animationId = requestAnimationFrame(animate);
        }
    }

    function stop() {

        started = false;

        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }

        rockets.length = 0;
        particles.length = 0;
        finaleQueue.length = 0;

        ctx.clearRect(0, 0, width, height);
    }

    // ----------------------------------
    // BROWSER EVENTS
    // ----------------------------------

    window.addEventListener(
        "resize",
        resizeCanvas,
        { passive: true }
    );

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            if (animationId !== null) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }

        } else if (started && animationId === null) {

            lastFrame = performance.now();
            animationId = requestAnimationFrame(animate);
        }
    });

    // ----------------------------------
    // INITIALIZE
    // ----------------------------------

    resizeCanvas();

    window.Fireworks = {
        start,
        stop,
        grandFinale
    };

})();
