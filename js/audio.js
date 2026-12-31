
(() => {
    "use strict";

    let enabled = true;
    let audioContext = null;

    const audioFiles = {
        background: new Audio("assets/audio/background.wav"),
        launch: new Audio("assets/audio/fireworks-10-shoot.mp3"),
        explosion: new Audio("assets/audio/explosions-and-firecrackers.mp3"),
        gift: new Audio("assets/audio/gift-open.wav"),
        finale: new Audio("assets/audio/finale.wav")
    };

    // Audio configuration
    audioFiles.background.loop = true;
    audioFiles.background.volume = 0.12;

    audioFiles.launch.volume = 0.22;
    audioFiles.explosion.volume = 0.30;
    audioFiles.gift.volume = 0.35;
    audioFiles.finale.volume = 0.35;

    Object.values(audioFiles).forEach(audio => {
        audio.preload = "auto";
    });

    let lastLaunch = 0;
    let lastExplosion = 0;

    // ----------------------------------
    // GENERATED SOUND FALLBACK
    // ----------------------------------

    function initAudio() {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) return false;

        if (!audioContext) {
            audioContext = new AudioContextClass();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume().catch(() => {});
        }

        return true;
    }

    function playTone({
        frequency = 440,
        endFrequency = frequency,
        duration = 0.3,
        volume = 0.05,
        type = "sine"
    } = {}) {
        if (!enabled || !initAudio()) return;

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const now = audioContext.currentTime;

        oscillator.type = type;

        oscillator.frequency.setValueAtTime(frequency, now);
        oscillator.frequency.exponentialRampToValueAtTime(
            Math.max(1, endFrequency),
            now + duration
        );

        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            now + duration
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start(now);
        oscillator.stop(now + duration);
    }

    // ----------------------------------
    // PLAY CUSTOM AUDIO
    // ----------------------------------

    function playFile(audio, fallback) {
        if (!enabled) return;

        audio.currentTime = 0;

        const promise = audio.play();

        if (promise) {
            promise.catch(() => {
                if (fallback) fallback();
            });
        }
    }

    // ----------------------------------
    // AUDIO ACTIVATION
    // ----------------------------------

    function activate() {
        enabled = true;
        initAudio();

        playFile(audioFiles.background);

        return true;
    }

    // ----------------------------------
    // SOUND TOGGLE
    // ----------------------------------

    function toggle() {
        enabled = !enabled;

        if (enabled) {
            initAudio();
            playFile(audioFiles.background);
        } else {
            Object.values(audioFiles).forEach(audio => {
                audio.pause();
            });
        }

        return enabled;
    }

    // ----------------------------------
    // FIREWORK SOUNDS
    // ----------------------------------

    function launch() {
        const now = performance.now();

        // Prevent excessive repeated launch recordings.
        if (now - lastLaunch < 2200) return;

        lastLaunch = now;

        playFile(audioFiles.launch, () => {
            playTone({
                frequency: 180,
                endFrequency: 520,
                duration: 0.35,
                volume: 0.035
            });
        });
    }

    function explosion() {
        const now = performance.now();

        // Prevent overlapping explosion recordings.
        if (now - lastExplosion < 650) return;

        lastExplosion = now;

        playFile(audioFiles.explosion, () => {
            playTone({
                frequency: 100,
                endFrequency: 35,
                duration: 0.55,
                volume: 0.06,
                type: "triangle"
            });
        });
    }

    // ----------------------------------
    // GIFT OPENING
    // ----------------------------------

    function giftOpen() {
        playFile(audioFiles.gift, () => {
            playTone({
                frequency: 550,
                endFrequency: 1100,
                duration: 0.8,
                volume: 0.06
            });
        });
    }

    // ----------------------------------
    // GRAND FINALE
    // ----------------------------------

    function finale() {
        playFile(audioFiles.finale, () => {
            playTone({
                frequency: 220,
                endFrequency: 880,
                duration: 1.2,
                volume: 0.08
            });
        });
    }

    // ----------------------------------
    // PUBLIC CONTROLS
    // ----------------------------------

    window.AudioEngine = {
        activate,
        toggle,
        launch,
        explosion,
        giftOpen,
        finale,
        isEnabled: () => enabled
    };

})();
