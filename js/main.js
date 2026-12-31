
(() => {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {

        const gsap = window.gsap;
        const SplitTextPlugin = window.SplitText;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        // ==========================================
        // DATE MODE
        // ==========================================

        const TEST_DATE_MODE = false;
        const TEST_DATE = new Date(2026, 11, 31, 23, 59, 50);

        function getCurrentStartDate() {
            return TEST_DATE_MODE ? new Date(TEST_DATE) : new Date();
        }

        // ----------------------------------
        // ELEMENTS
        // ----------------------------------

        const welcomeScreen = document.getElementById("app");
        const nameScreen = document.getElementById("name-screen");
        const countdownScreen = document.getElementById("countdown-screen");
        const celebrationScreen = document.getElementById("celebration-screen");

        const nameForm = document.getElementById("name-form");
        const nameInput = document.getElementById("visitor-name");
        const nameError = document.getElementById("name-error");

        const countdownName = document.getElementById("countdown-name");
        const countdownDays = document.getElementById("countdown-days");
        const countdownHours = document.getElementById("countdown-hours");
        const countdownMinutes = document.getElementById("countdown-minutes");
        const countdownSeconds = document.getElementById("countdown-seconds");

        const giftButton = document.getElementById("gift-button");
        const giftContainer = document.getElementById("gift-container");
        const greetingCard = document.getElementById("greeting-card");

        const celebrationHeading = document.getElementById("celebration-heading");
        const wishText = document.getElementById("wish-text");
        const greetingSignature = document.querySelector(".greeting-signature");

        const soundToggle = document.getElementById("sound-toggle");

        let visitorName = "";
        let countdownInterval = null;
        let giftOpened = false;

        // ----------------------------------
        // PERSONALIZED GREETING
        // ----------------------------------

        function getGreetingName(name) {
            const wishModule = window.NewYearWishes;

            if (
                wishModule &&
                typeof wishModule.getGreetingName === "function"
            ) {
                return wishModule.getGreetingName(name);
            }

            return name;
        }

        // ----------------------------------
        // SCREEN MANAGEMENT
        // ----------------------------------

        function showScreen(screen) {
            [
                welcomeScreen,
                nameScreen,
                countdownScreen,
                celebrationScreen
            ].forEach(item => {
                if (item) item.hidden = true;
            });

            if (screen) screen.hidden = false;
        }

        // ----------------------------------
        // SOUND
        // ----------------------------------

        function updateSoundButton(isEnabled) {
            if (!soundToggle) return;

            soundToggle.classList.toggle("is-on", isEnabled);
            soundToggle.setAttribute("aria-pressed", String(isEnabled));
            soundToggle.setAttribute(
                "aria-label",
                isEnabled ? "Turn sound off" : "Turn sound on"
            );

            const label = soundToggle.querySelector(".sound-label");
            if (label) label.textContent = isEnabled ? "Sound On" : "Sound Off";
        }

        if (soundToggle && window.AudioEngine) {
            updateSoundButton(window.AudioEngine.isEnabled());

            function activateSound(event) {
                if (soundToggle.contains(event.target)) return;

                if (window.AudioEngine.isEnabled()) {
                    window.AudioEngine.activate();
                }

                document.removeEventListener("pointerdown", activateSound);
                document.removeEventListener("keydown", activateSound);
            }

            document.addEventListener("pointerdown", activateSound);
            document.addEventListener("keydown", activateSound);

            soundToggle.addEventListener("click", () => {
                updateSoundButton(window.AudioEngine.toggle());
            });
        }

        // ----------------------------------
        // FIREWORKS
        // ----------------------------------

        window.Fireworks?.start();

        // ----------------------------------
        // WELCOME ANIMATION
        // ----------------------------------

        function showNameScreen() {
            showScreen(nameScreen);

            if (gsap && !prefersReducedMotion) {
                gsap.fromTo(".name-content",
                    { autoAlpha: 0, y: 35, scale: .96 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: .9,
                        ease: "power3.out"
                    }
                );
            }

            nameInput?.focus({ preventScroll: true });
        }

        function runWelcomeAnimation() {
            const title = document.querySelector(".title-line");

            if (!gsap || prefersReducedMotion) {
                showNameScreen();
                return;
            }

            if (SplitTextPlugin) {
                gsap.registerPlugin(SplitTextPlugin);
            }

            let titleSplit = null;

            if (SplitTextPlugin && title) {
                try {
                    titleSplit = SplitTextPlugin.create(title, {
                        type: "chars",
                        charsClass: "char"
                    });
                } catch (error) {
                    console.warn("SplitText initialization failed:", error);
                }
            }

            gsap.set(".welcome-kicker", { autoAlpha: 0, y: 20 });
            gsap.set(".title-year", { autoAlpha: 0, scale: .65, y: 50 });
            gsap.set(".sparkle", { autoAlpha: 0, scale: 0, rotation: -35 });
            gsap.set(".welcome-subtitle, .loading-status", {
                autoAlpha: 0,
                y: 20
            });

            if (titleSplit?.chars?.length) {
                gsap.set(titleSplit.chars, {
                    autoAlpha: 0,
                    y: 45,
                    rotationX: -55
                });
            } else {
                gsap.set(".title-line", { autoAlpha: 0, y: 35 });
            }

            const intro = gsap.timeline({
                defaults: { ease: "power3.out" },
                onComplete: showNameScreen
            });

            intro.to(".welcome-kicker", {
                autoAlpha: 1,
                y: 0,
                duration: .75
            });

            if (titleSplit?.chars?.length) {
                intro.to(titleSplit.chars, {
                    autoAlpha: 1,
                    y: 0,
                    rotationX: 0,
                    duration: .75,
                    stagger: .045,
                    ease: "back.out(1.5)"
                }, "-=.2");
            } else {
                intro.to(".title-line", {
                    autoAlpha: 1,
                    y: 0,
                    duration: .9
                }, "-=.2");
            }

            intro.to(".title-year", {
                autoAlpha: 1,
                scale: 1,
                y: 0,
                duration: 1.25,
                ease: "expo.out"
            }, "-=.25");

            intro.to(".sparkle--left", {
                autoAlpha: 1,
                scale: 1,
                rotation: 0,
                duration: .65
            }, "-=.65");

            intro.to(".sparkle--right", {
                autoAlpha: 1,
                scale: 1,
                rotation: 0,
                duration: .65
            }, "<.12");

            intro.to(".welcome-subtitle", {
                autoAlpha: 1,
                y: 0,
                duration: .8
            });

            intro.to(".loading-status", {
                autoAlpha: 1,
                y: 0,
                duration: .65
            }, "-=.25");

            intro.call(() => {
                window.Fireworks?.grandFinale();

                if (window.AudioEngine?.isEnabled()) {
                    window.AudioEngine.finale();
                }
            }, null, "+=.2");

            gsap.to(".sparkle--left", {
                y: -13, x: -5, rotation: 14,
                duration: 2.5, ease: "sine.inOut",
                repeat: -1, yoyo: true
            });

            gsap.to(".sparkle--right", {
                y: 12, x: 5, rotation: -15,
                duration: 2.8, ease: "sine.inOut",
                repeat: -1, yoyo: true
            });

            gsap.to(".loading-dot", {
                scale: 1.7, opacity: .55,
                duration: .8, repeat: -1, yoyo: true
            });
        }

        // ----------------------------------
        // COUNTDOWN
        // ----------------------------------

        function padNumber(number) {
            return String(number).padStart(2, "0");
        }

        function startCountdown(initialDate) {
            const targetDate = new Date(2027, 0, 1, 0, 0, 0, 0);

            const realStartTime = Date.now();
            const simulatedStartTime = initialDate.getTime();

            showScreen(countdownScreen);

            if (countdownName) {
                countdownName.textContent = visitorName;
            }

            function updateCountdown() {
                const now = TEST_DATE_MODE
                    ? new Date(
                        simulatedStartTime + Date.now() - realStartTime
                    )
                    : new Date();

                const difference = targetDate.getTime() - now.getTime();

                if (difference <= 0) {
                    clearInterval(countdownInterval);
                    countdownInterval = null;
                    showCelebration();
                    return;
                }

                const days = Math.floor(difference / 86400000);
                const hours = Math.floor((difference % 86400000) / 3600000);
                const minutes = Math.floor((difference % 3600000) / 60000);
                const seconds = Math.floor((difference % 60000) / 1000);

                if (countdownDays) countdownDays.textContent = padNumber(days);
                if (countdownHours) countdownHours.textContent = padNumber(hours);
                if (countdownMinutes) countdownMinutes.textContent = padNumber(minutes);
                if (countdownSeconds) countdownSeconds.textContent = padNumber(seconds);
            }

            updateCountdown();
            countdownInterval = setInterval(updateCountdown, 250);
        }

        // ----------------------------------
        // CELEBRATION
        // ----------------------------------

        function showCelebration() {
            if (countdownInterval) {
                clearInterval(countdownInterval);
                countdownInterval = null;
            }

            showScreen(celebrationScreen);

            giftOpened = false;

            if (giftContainer) {
                giftContainer.hidden = false;

                if (gsap) {
                    gsap.set(giftContainer, { clearProps: "all" });
                }
            }

            if (greetingCard) {
                greetingCard.hidden = true;

                if (gsap) {
                    gsap.set(greetingCard, { clearProps: "all" });
                }
            }

            if (wishText) {
                wishText.replaceChildren();
            }

            if (greetingSignature) {
                greetingSignature.style.opacity = "";
                greetingSignature.style.visibility = "";
                greetingSignature.style.transform = "";
            }

            if (celebrationHeading) {
                celebrationHeading.textContent =
                    `Happy New Year, ${getGreetingName(visitorName)}!`;
            }

            if (gsap && !prefersReducedMotion) {
                gsap.fromTo(".celebration-content",
                    { autoAlpha: 0, y: 30, scale: .95 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 1.1,
                        ease: "power3.out"
                    }
                );
            }

            window.Fireworks?.grandFinale();

            if (window.AudioEngine?.isEnabled()) {
                window.AudioEngine.finale();
            }
        }

        // ----------------------------------
        // NAME FORM
        // ----------------------------------

        if (nameForm) {
            nameForm.addEventListener("submit", event => {
                event.preventDefault();

                const enteredName = nameInput?.value.trim() || "";

                if (!enteredName) {
                    if (nameError) {
                        nameError.textContent = "Please enter your name first.";
                        nameError.hidden = false;
                    }

                    nameInput?.focus();
                    return;
                }

                visitorName = enteredName;

                if (nameError) {
                    nameError.textContent = "";
                    nameError.hidden = true;
                }

                if (window.AudioEngine?.isEnabled()) {
                    window.AudioEngine.activate();
                }

                updateSoundButton(
                    window.AudioEngine?.isEnabled() ?? false
                );

                const now = getCurrentStartDate();

                const countdownStart = new Date(
                    2026, 11, 31, 23, 59, 50, 0
                );

                const targetDate = new Date(
                    2027, 0, 1, 0, 0, 0, 0
                );

                if (now >= targetDate) {
                    showCelebration();

                } else if (now >= countdownStart) {
                    startCountdown(now);

                } else {
                    startCountdown(now);
                }
            });
        }

        // ----------------------------------
        // RANDOM WISHES
        // ----------------------------------

        const fallbackWishes = [
            "May your heart stay peaceful, your mind stay fearless, and your journey stay full of possibilities. Wishing you an extraordinary 2027!",

            "May 2027 bring you new opportunities, beautiful memories, genuine happiness, and the courage to chase every dream.",

            "A new year means a fresh chapter. May yours be filled with success, meaningful friendships, endless growth, and unforgettable moments.",

            "May every challenge make you stronger, every opportunity take you further, and every day give you a reason to smile.",

            "Here's to 365 new chances, countless beautiful moments, bigger dreams, and a year that exceeds your expectations!"
        ];

        function getRandomWish() {
            const wishModule = window.NewYearWishes;

            if (
                wishModule &&
                typeof wishModule.getRandomWish === "function"
            ) {
                return wishModule.getRandomWish();
            }

            return fallbackWishes[
                Math.floor(Math.random() * fallbackWishes.length)
            ];
        }

        function getPersonalizedWish(name) {
            const wishModule = window.NewYearWishes;

            if (
                wishModule &&
                typeof wishModule.getWishForName === "function"
            ) {
                return wishModule.getWishForName(name);
            }

            return getRandomWish();
        }

        // ----------------------------------
        // CINEMATIC WORD-BY-WORD WISH
        // ----------------------------------

        function animateWishText(element, message) {
            if (!element) return;

            element.replaceChildren();

            const words = message.trim().split(/\s+/);
            const wordElements = [];

            words.forEach((word, index) => {
                const wordSpan = document.createElement("span");

                wordSpan.className = "wish-word";
                wordSpan.textContent = word;

                element.appendChild(wordSpan);
                wordElements.push(wordSpan);

                if (index < words.length - 1) {
                    element.appendChild(document.createTextNode(" "));
                }
            });

            if (!gsap || prefersReducedMotion) {
                wordElements.forEach(word => {
                    word.style.opacity = "1";
                    word.style.visibility = "visible";
                    word.style.transform = "none";
                    word.style.filter = "none";
                });

                if (greetingSignature) {
                    greetingSignature.style.opacity = "1";
                    greetingSignature.style.visibility = "visible";
                    greetingSignature.style.transform = "none";
                }

                return;
            }

            if (greetingSignature) {
                gsap.set(greetingSignature, {
                    autoAlpha: 0,
                    y: 15
                });
            }

            const wishTimeline = gsap.timeline();

            wishTimeline.fromTo(
                wordElements,
                {
                    autoAlpha: 0,
                    y: 18,
                    filter: "blur(6px)"
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    filter: "blur(0px)",
                    duration: 0.5,
                    stagger: 0.09,
                    ease: "power3.out"
                }
            );

            if (greetingSignature) {
                wishTimeline.to(greetingSignature, {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.7,
                    ease: "power2.out"
                }, "-=0.1");
            }
        }

        // ----------------------------------
        // OPEN GIFT AND REVEAL LETTER
        // ----------------------------------

        if (giftButton) {
            giftButton.addEventListener("click", () => {
                if (giftOpened) return;

                giftOpened = true;

                if (celebrationHeading) {
                    celebrationHeading.textContent =
                        `Happy New Year, ${getGreetingName(visitorName)}!`;
                }

                const wish = getPersonalizedWish(visitorName);

                if (wishText) {
                    wishText.replaceChildren();
                }

                if (greetingSignature) {
                    greetingSignature.textContent =
                        "With warm wishes, Abhi ❤️";

                    greetingSignature.style.opacity = "0";
                    greetingSignature.style.visibility = "hidden";
                }

                if (window.AudioEngine?.isEnabled()) {
                    window.AudioEngine.giftOpen();
                }

                if (gsap && !prefersReducedMotion) {
                    gsap.to(giftContainer, {
                        scale: .5,
                        autoAlpha: 0,
                        y: -30,
                        duration: .45,
                        ease: "back.in(1.7)",

                        onComplete: () => {
                            giftContainer.hidden = true;
                            greetingCard.hidden = false;

                            gsap.fromTo(greetingCard,
                                {
                                    autoAlpha: 0,
                                    y: 25,
                                    rotation: -1
                                },
                                {
                                    autoAlpha: 1,
                                    y: 0,
                                    rotation: 0,
                                    duration: 1.2,
                                    ease: "power3.out",

                                    onComplete: () => {
                                        animateWishText(wishText, wish);
                                    }
                                }
                            );
                        }
                    });
                } else {
                    giftContainer.hidden = true;
                    greetingCard.hidden = false;

                    animateWishText(wishText, wish);
                }

                window.Fireworks?.grandFinale();
            });
        }

        // ----------------------------------
        // INITIALIZE
        // ----------------------------------

        showScreen(welcomeScreen);
        runWelcomeAnimation();

    });

})();
