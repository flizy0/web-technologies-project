document.addEventListener("DOMContentLoaded", () => {
    initStatsCounters();
    initCountdownTimer();
});

function initStatsCounters() {
    const counters = document.querySelectorAll("main dl dd:not([data-countdown])");
    if (!counters.length) return;

    const parseStat = (rawText) => {
        const text = rawText.trim();
        const match = text.match(/^([^\d.]*)([\d.,]+)(.*)$/);
        if (!match) return null;

        const [, prefix, numPart, suffix] = match;
        const cleanNum = parseFloat(numPart.replace(/,/g, ""));
        if (Number.isNaN(cleanNum)) return null;

        return { prefix, target: cleanNum, suffix, original: text };
    };

    const items = Array.from(counters)
        .map((el) => ({ el, meta: parseStat(el.textContent) }))
        .filter((item) => item.meta !== null);

    if (!items.length) return;

    const animateValue = ({ el, meta }) => {
        if (el.dataset.animated === "true") return;
        el.dataset.animated = "true";

        const duration = 900;
        const start = performance.now();

        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(meta.target * eased);

            el.textContent = `${meta.prefix}${current}${meta.suffix}`;

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = meta.original;
            }
        };

        requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) {
        items.forEach(animateValue);
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const found = items.find((i) => i.el === entry.target || i.el.contains(entry.target));
                if (found) {
                    animateValue(found);
                    observer.unobserve(found.el);
                }
            });
        },
        { threshold: 0.3 }
    );

    items.forEach(({ el }) => observer.observe(el));
}

function initCountdownTimer() {
    
    const TARGET_DATE = new Date("2026-12-31T18:00:00+05:00").getTime();

    const card = document.getElementById("countdown-card");
    if (!card) return;

    const daysEl = card.querySelector('[data-countdown="days"]');
    const hoursEl = card.querySelector('[data-countdown="hours"]');
    const minutesEl = card.querySelector('[data-countdown="minutes"]');
    const secondsEl = card.querySelector('[data-countdown="seconds"]');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    const updateTimer = () => {
        const diff = TARGET_DATE - Date.now();

        if (diff <= 0) {
            daysEl.textContent = "00";
            hoursEl.textContent = "00";
            minutesEl.textContent = "00";
            secondsEl.textContent = "00";
            clearInterval(timerId);
            return;
        }

        const totalSeconds = Math.floor(diff / 1000);
        const days = Math.floor(totalSeconds / 86400);
        const hours = Math.floor((totalSeconds % 86400) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        daysEl.textContent = String(days);
        hoursEl.textContent = pad(hours);
        minutesEl.textContent = pad(minutes);
        secondsEl.textContent = pad(seconds);
    };

    updateTimer();
    const timerId = setInterval(updateTimer, 1000);
}


