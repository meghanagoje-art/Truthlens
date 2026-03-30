document.addEventListener('DOMContentLoaded', () => {
    const loginForm   = document.getElementById('loginForm');
    const emailInput  = document.getElementById('email');
    const passInput   = document.getElementById('password');
    const loginBtn    = document.getElementById('loginBtn');
    const btnText     = document.getElementById('btnText');
    const btnIcon     = document.getElementById('btnIcon');
    const loginCard   = document.getElementById('loginCard');
    const errorBox    = document.getElementById('loginError');
    const errorText   = document.getElementById('loginErrorText');

    /* ── Helpers ── */
    function showError(msg) {
        errorText.textContent = msg;
        errorBox.style.display = 'flex';
        emailInput.classList.add('error');
        passInput.classList.add('error');
        loginCard.classList.add('shake');
        setTimeout(() => loginCard.classList.remove('shake'), 500);
    }

    function clearError() {
        errorBox.style.display = 'none';
        emailInput.classList.remove('error');
        passInput.classList.remove('error');
    }

    function setLoading(on) {
        if (on) {
            loginBtn.disabled = true;
            btnText.textContent = 'Verifying…';
            btnIcon.outerHTML = `<span class="spinner" id="btnIcon"></span>`;
        } else {
            loginBtn.disabled = false;
            btnText.textContent = 'Access System';
            document.getElementById('btnIcon').outerHTML = `
                <svg id="btnIcon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>`;
        }
    }

    function setSuccess() {
        loginBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        loginBtn.style.boxShadow  = '0 8px 24px rgba(16,185,129,0.4)';
        btnText.textContent = 'Access Granted!';
        document.getElementById('btnIcon').outerHTML = `
            <svg id="btnIcon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"/>
            </svg>`;
    }

    /* ── Clear errors on typing ── */
    [emailInput, passInput].forEach(el => el.addEventListener('input', clearError));

    /* ── Submit ── */
    loginForm.addEventListener('submit', e => {
        e.preventDefault();
        clearError();

        const email = emailInput.value.trim();
        const pass  = passInput.value;

        if (!email) { showError('Please enter your email address.'); return; }
        if (!pass)  { showError('Please enter your password.');        return; }

        setLoading(true);

        // Simulate network latency for a polished feel (~1s)
        setTimeout(() => {
            // ── Accept ANY non-empty credentials (demo mode) ──
            sessionStorage.setItem('loggedIn', 'true');
            sessionStorage.setItem('userEmail', email);

            setSuccess();

            // Brief success flash → redirect
            setTimeout(() => window.location.href = 'dashboard.html', 700);
        }, 1000);
    });
});
