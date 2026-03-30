// Make available globally
window.fillPrompt = function (text) {
    const input = document.getElementById('claimInput');
    input.value = text;
    input.focus();
    document.getElementById('sendBtn').disabled = false;
};

window.resetChat = function () {
    const chatHistory = document.getElementById('chatHistory');
    const emptyState = document.getElementById('emptyState');
    // Clear chat history, keeping empty state
    chatHistory.innerHTML = '';
    chatHistory.appendChild(emptyState);
    emptyState.classList.remove('hidden');
};

document.addEventListener('DOMContentLoaded', () => {

    // --- SETUP CSS DEFAULTS FOR CHARTS ---
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // --- LOGIN LOGIC ---
    const loginForm = document.getElementById('loginForm');
    const loginView = document.getElementById('loginView');
    const dashboardView = document.getElementById('dashboardView');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const btn = loginForm.querySelector('button');
            const originalText = btn.innerHTML;

            btn.innerHTML = `
                <div style="width: 16px; height: 16px; border: 2px solid white; border-top-color: transparent; border-radius: 50%; animation: spin 1s linear infinite;"></div>
                <span>Establishing Secure Link...</span>
            `;

            // Simulate Authentication Delay and fade UI
            setTimeout(() => {
                loginView.classList.add('hidden');
                dashboardView.classList.replace('hidden', 'fade-in');
            }, 1200);
        });
    }

    // --- DASHBOARD LOGIC ---
    const form = document.getElementById('analysisForm');
    const input = document.getElementById('claimInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatHistory = document.getElementById('chatHistory');
    const emptyState = document.getElementById('emptyState');
    const deepThinkToggle = document.getElementById('deepThinkToggle');
    const modeFast = document.getElementById('modeFast');
    const modeDeep = document.getElementById('modeDeep');

    // Auto-resize textarea
    input.addEventListener('input', function () {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        sendBtn.disabled = this.value.trim() === '';
    });

    // Enter to submit (Shift+Enter for newline)
    input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (!sendBtn.disabled) form.dispatchEvent(new Event('submit'));
        }
    });

    // Toggle styling header
    deepThinkToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            modeDeep.classList.add('active');
            modeFast.classList.remove('active');
        } else {
            modeDeep.classList.remove('active');
            modeFast.classList.add('active');
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;

        // Add user message
        addUserMessage(text);

        // Reset input
        input.value = '';
        input.style.height = 'auto';
        sendBtn.disabled = true;
        emptyState.classList.add('hidden');

        // Add AI thinking state
        const isDeepThink = deepThinkToggle.checked;
        const msgId = 'msg-' + Date.now();
        addAITemplateMessage(msgId, isDeepThink);

        // Simulate processing
        simulateAnalysis(msgId, isDeepThink);
    });

    function addUserMessage(text) {
        const wrapper = document.createElement('div');
        wrapper.className = 'message-wrapper user fade-in';
        wrapper.innerHTML = `
            <div class="message">
                <div class="message-avatar shadow-glow" style="background:var(--text-primary);color:var(--bg-color);">AG</div>
                <div class="message-content" style="font-weight: 500;">${escapeHTML(text)}</div>
            </div>
        `;
        chatHistory.appendChild(wrapper);
        scrollToBottom();
    }

    function addAITemplateMessage(id, isDeepThink) {
        const wrapper = document.createElement('div');
        wrapper.className = 'message-wrapper ai fade-in';
        wrapper.id = id;

        let thinkingHTML = '';
        if (isDeepThink) {
            thinkingHTML = `
                <div class="thinking-block" id="think-${id}">
                    <div class="thinking-header">
                        <svg width="18" height="18" class="spin" viewBox="0 0 24 24" fill="none" stroke="url(#paint0_linear)" stroke-width="2" style="animation: spin 2s linear infinite;"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>
                        Thinking Deeply...
                    </div>
                    <div class="thinking-steps">
                        <div class="step active" id="ts-1-${id}">Extracting claims and gathering metadata</div>
                        <div class="step" id="ts-2-${id}">Cross-referencing global databases and fact-checks</div>
                        <div class="step" id="ts-3-${id}">Analyzing sentiment, context depth, and generating comparison graphs</div>
                        <div class="step" id="ts-4-${id}">Synthesizing final verdict, multi-source evidence, and news images</div>
                    </div>
                </div>
            `;
        } else {
            thinkingHTML = `
                <div class="thinking-header fade-in" id="think-${id}" style="color: var(--text-muted); margin-bottom: 16px;">
                    <span class="spinner" style="display:inline-block; width:12px; height:12px; border:2px solid var(--text-muted); border-top-color:transparent; border-radius:50%; animation: spin 1s infinite;"></span>
                    Smart Scanning Sources...
                </div>
            `;
        }

        wrapper.innerHTML = `
            <div class="message">
                <div class="message-avatar shadow-glow">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                </div>
                <div class="message-content" style="width: 100%;">
                    ${thinkingHTML}
                    <div class="results-container" id="results-${id}"></div>
                </div>
            </div>
        `;
        chatHistory.appendChild(wrapper);
        scrollToBottom();
    }

    function simulateAnalysis(msgId, isDeepThink) {
        const scenarios = ['false', 'misleading', 'true'];
        const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];

        let delay = isDeepThink ? 6500 : 2500;

        if (isDeepThink) {
            setTimeout(() => { updateStep(msgId, 1, 2); }, 1500);
            setTimeout(() => { updateStep(msgId, 2, 3); }, 3000);
            setTimeout(() => { updateStep(msgId, 3, 4); }, 4500);
            setTimeout(() => {
                document.getElementById(`ts-4-${msgId}`).className = 'step done';
                document.querySelector(`#think-${msgId} .thinking-header`).innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Deep Analysis Complete`;
            }, 6000);
        }

        setTimeout(() => {
            if (!isDeepThink) {
                const thinkEl = document.getElementById(`think-${msgId}`);
                if (thinkEl) thinkEl.style.display = 'none';
            }

            renderResultsInContainer(`results-${msgId}`, scenario, msgId);
            scrollToBottom();
        }, delay);
    }

    function updateStep(msgId, oldStep, newStep) {
        const oldEl = document.getElementById(`ts-${oldStep}-${msgId}`);
        const newEl = document.getElementById(`ts-${newStep}-${msgId}`);
        if (oldEl) oldEl.className = 'step done';
        if (newEl) {
            newEl.className = 'step active';
            scrollToBottom();
        }
    }

    function renderResultsInContainer(containerId, scenario, msgId) {
        const container = document.getElementById(containerId);
        const template = document.getElementById('resultsTemplate').content.cloneNode(true);

        // Data payload
        const data = {
            'false': {
                verdict: "Likely False", class: "false", score: 88, chartColor: '#ef4444',
                img: "https://picsum.photos/seed/" + msgId + "f/400/200",
                explanation: "The core assertions do not match established facts. Claims are largely fabricated or significantly distorted from reality. Visual evidence also appears artificially generated.",
                compareData: [2, 18, 4], // Supports, Contradicts, Neutral
                claims: [{ status: "false", text: "New legisation overrides existing laws completely.", reason: "No such legislation exists in any verified public record." }],
                evidence: [{ name: "AP News", type: "contradicts", snippet: "Rumors fabricated with no factual basis." }]
            },
            'misleading': {
                verdict: "Misleading Context", class: "misleading", score: 74, chartColor: '#f59e0b',
                img: "https://picsum.photos/seed/" + msgId + "m/400/200",
                explanation: "Elements of truth are combined with omitted context. The narrative pushes a specific angle not supported by full data.",
                compareData: [12, 10, 8],
                claims: [{ status: "true", text: "Figures dropped by 20%.", reason: "Confirmed by financial records." }, { status: "misleading", text: "Caused entirely by the new policy.", reason: "Trend began prior to policy enactment." }],
                evidence: [{ name: "FactCheck.org", type: "contradicts", snippet: "Cherry-picked data ignores broader economic market trends." }]
            },
            'true': {
                verdict: "Likely True", class: "true", score: 92, chartColor: '#10b981',
                img: "https://picsum.photos/seed/" + msgId + "t/400/200",
                explanation: "Information heavily aligns with verified, trusted sources and official records. The overall sentiment reporting is largely positive.",
                compareData: [25, 2, 6],
                claims: [{ status: "true", text: "Global health metrics hit a new positive threshold.", reason: "Confirmed deeply by global monitoring agencies." }],
                evidence: [{ name: "Reuters Health", type: "supports", snippet: "Official health records exactly match the numbers reported." }]
            }
        };

        const result = data[scenario];

        template.querySelector('.verdict-badge').textContent = result.verdict;
        template.querySelector('.verdict-badge').className = `verdict-badge ${result.class}`;
        template.querySelector('.explanation').textContent = result.explanation;
        template.querySelector('.confidence-value').textContent = 0; // for anim

        const thumb = template.querySelector('.news-thumbnail');
        thumb.src = result.img;
        thumb.style.display = 'block';

        // Claims
        const claimsList = template.querySelector('.claims-list');
        result.claims.forEach(claim => {
            claimsList.innerHTML += `<div class="claim-item ${claim.status}"><div class="claim-text">"${claim.text}"</div><div class="claim-reason">${claim.reason}</div></div>`;
        });

        // Evidence
        const evidenceGrid = template.querySelector('.evidence-grid');
        result.evidence.forEach(ev => {
            const tag = ev.type === 'supports' ? 'Supports' : 'Contradicts';
            evidenceGrid.innerHTML += `<div class="evidence-source"><div class="evidence-header"><div class="source-name"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>${ev.name}</div><span class="source-tag ${ev.type}">${tag}</span></div><div class="evidence-snippet">"${ev.snippet}"</div></div>`;
        });

        // Unique IDs for charting
        const confCanvasId = `conf-${msgId}`;
        const compCanvasId = `comp-${msgId}`;
        template.querySelector('.confidence-chart').id = confCanvasId;
        template.querySelector('.comparison-chart').id = compCanvasId;

        container.appendChild(template);

        // Animate Charts
        const valEl = container.querySelector('.confidence-value');
        animateValue(valEl, 0, result.score, 1500);
        renderDoughnutChart(confCanvasId, result.score, result.chartColor);
        renderBarChart(compCanvasId, result.compareData);
        scrollToBottom();
    }

    function renderDoughnutChart(canvasId, score, color) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [score, 100 - score],
                    backgroundColor: [color, 'rgba(255, 255, 255, 0.05)'],
                    borderWidth: 0,
                    borderRadius: [{ outerStart: 10, outerEnd: 10, innerStart: 10, innerEnd: 10 }, 0]
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false, cutout: '80%', rotation: -90, circumference: 180,
                plugins: { tooltip: { enabled: false }, legend: { enabled: false } },
                animation: { animateScale: true, animateRotate: true, duration: 1500, easing: 'easeOutQuart' }
            }
        });
    }

    function renderBarChart(canvasId, dataVals) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Supporting', 'Contradicting', 'Neutral'],
                datasets: [{
                    label: 'Number of Sources',
                    data: dataVals,
                    backgroundColor: ['#10b981', '#ef4444', '#6b7280'],
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' } },
                    x: { grid: { display: false } }
                },
                plugins: {
                    legend: { display: false }
                },
                animation: {
                    delay: 500, // delay for stagger effect
                    duration: 1000
                }
            }
        });
    }

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
    }

    function scrollToBottom() {
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function escapeHTML(str) {
        const p = document.createElement('p');
        p.appendChild(document.createTextNode(str));
        return p.innerHTML;
    }
});
