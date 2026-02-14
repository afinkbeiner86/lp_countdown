const CONFIG = {
    PROGRESS_START: { month: 0, day: 1 },
    EVENT_START: { month: 11, day: 27 },
    EVENT_END: { month: 11, day: 30 },
};

function updateUI() {
    const now = new Date();
    let currentYear = now.getFullYear();

    let startOfProgress = new Date(currentYear, CONFIG.PROGRESS_START.month, CONFIG.PROGRESS_START.day).getTime();
    let eventStart = new Date(currentYear, CONFIG.EVENT_START.month, CONFIG.EVENT_START.day).getTime();
    let eventEnd = new Date(currentYear, CONFIG.EVENT_END.month, CONFIG.EVENT_END.day).getTime();


    const timer = document.getElementById("timer");
    const title = document.getElementById("system-status");
    const body = document.body;
    const targetInfo = document.getElementById("target-info");

    // --- STATE MACHINE ---

    if (now.getTime() >= eventStart && now.getTime() < eventEnd) {
        // EVENT IN PROGRESS
        body.classList.add("event-active");
        title.innerText = "SYSTEM_BREACH: EVENT_IN_PROGRESS";
        timer.innerText = "CRITICAL_STATE";
        updateProgressBar(100);
        targetInfo.innerText = "> TARGET_SEQ: ACTIVE_EVENT";

    } else {
        // STATE: COUNTDOWN TO EVENT
        body.classList.remove("event-active");
        title.innerText = "LP_EVENT_INIT";

        if (now.getTime() >= eventEnd) {
            currentYear++;
            eventStart = new Date(currentYear, CONFIG.EVENT_START.month, CONFIG.EVENT_START.day).getTime();
            startOfProgress = new Date(currentYear, CONFIG.PROGRESS_START.month, CONFIG.PROGRESS_START.day).getTime();
        }

        targetInfo.innerText = `> TARGET_SEQ: DEC_27_${currentYear}`;

        const diff = eventStart - now.getTime();
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        timer.innerText = `${String(d).padStart(2, '0')}:${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

        const totalRange = eventStart - startOfProgress;
        const elapsed = now.getTime() - startOfProgress;
        const percent = Math.min(Math.max((elapsed / totalRange) * 100, 0), 100);
        updateProgressBar(percent);
    }
}

function updateProgressBar(percent) {
    const fill = document.getElementById("progress-fill");
    const text = document.getElementById("percent-text");
    if (fill) fill.style.width = percent.toFixed(2) + "%";
    if (text) text.innerText = percent.toFixed(2) + "%";
}

updateUI();
setInterval(updateUI, 1000);