// Demo / Mock Payment Gateway Modal for Funding Easy
// Replace with live Razorpay / Stripe SDK once payment gateway approval is complete.

export function openMockPaymentModal({
    planName = 'Platform Plan',
    billingCycle = 'Quarterly',
    amount = 4999,
    onboardingFee = 0,
    role = 'founder',
    onSuccess = null
} = {}) {
    const existing = document.getElementById('feMockPaymentModal');
    if (existing) existing.remove();

    const subtotal = Number(amount) + Number(onboardingFee);
    const gst = Math.round(subtotal * 0.18);
    const total = subtotal + gst;
    const fmt = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

    const overlay = document.createElement('div');
    overlay.id = 'feMockPaymentModal';
    overlay.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.62); backdrop-filter:blur(4px); display:flex; align-items:center; justify-content:center; z-index:10000; padding:16px;';

    overlay.innerHTML = `
        <div role="dialog" aria-modal="true" aria-label="Demo Payment Checkout" style="background:#fff; border-radius:16px; max-width:460px; width:100%; overflow:hidden; box-shadow:0 28px 70px rgba(15,23,42,0.28); border:1px solid #dce6e1; font-family:Inter,system-ui,sans-serif;">
            <div style="background:#1c4b3d; color:#fff; padding:18px 22px; display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <div style="font-size:0.7rem; text-transform:uppercase; letter-spacing:0.08em; color:#a7f3d0; font-weight:700;">Demo Payment Gateway</div>
                    <div style="font-size:1.05rem; font-weight:700; margin-top:2px;">${planName}</div>
                </div>
                <button type="button" id="feMockPayClose" aria-label="Close checkout" style="background:rgba(255,255,255,0.14); border:none; color:#fff; width:30px; height:30px; border-radius:8px; cursor:pointer; font-size:15px;">✕</button>
            </div>

            <div id="feMockPayBody" style="padding:20px 22px;">
                <div style="background:#f8faf9; border:1px solid #dce6e1; border-radius:10px; padding:12px 14px; font-size:0.84rem; color:#334155; display:flex; flex-direction:column; gap:6px; margin-bottom:16px;">
                    <div style="display:flex; justify-content:space-between;"><span>${planName} (${billingCycle})</span><strong style="color:#0f172a;">${fmt(amount)}</strong></div>
                    ${onboardingFee > 0 ? `<div style="display:flex; justify-content:space-between;"><span>One-Time Onboarding Fee</span><strong style="color:#0f172a;">${fmt(onboardingFee)}</strong></div>` : ''}
                    <div style="display:flex; justify-content:space-between;"><span>GST (18%)</span><strong style="color:#0f172a;">${fmt(gst)}</strong></div>
                    <div style="border-top:1px solid #dce6e1; padding-top:6px; margin-top:2px; display:flex; justify-content:space-between; font-size:0.95rem;">
                        <strong style="color:#0f172a;">Total Payable</strong>
                        <strong style="color:#1c4b3d;">${fmt(total)}</strong>
                    </div>
                </div>

                <div style="margin-bottom:14px;">
                    <div style="font-size:0.75rem; font-weight:700; text-transform:uppercase; color:#64748b; letter-spacing:0.04em; margin-bottom:8px;">Select Demo Method</div>
                    <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
                        <button type="button" class="fe-pay-method active" data-method="UPI" style="padding:9px 8px; border-radius:8px; border:1.5px solid #1c4b3d; background:#ecfdf5; color:#1c4b3d; font-size:0.8rem; font-weight:600; cursor:pointer;">UPI</button>
                        <button type="button" class="fe-pay-method" data-method="Card" style="padding:9px 8px; border-radius:8px; border:1px solid #cbd5e1; background:#fff; color:#334155; font-size:0.8rem; font-weight:600; cursor:pointer;">Card</button>
                        <button type="button" class="fe-pay-method" data-method="NetBanking" style="padding:9px 8px; border-radius:8px; border:1px solid #cbd5e1; background:#fff; color:#334155; font-size:0.8rem; font-weight:600; cursor:pointer;">NetBanking</button>
                    </div>
                </div>

                <div id="feMockPayMethodHint" style="font-size:0.78rem; color:#475569; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px 12px; margin-bottom:14px;">
                    Simulated UPI ID: <strong>demo@fundingeasy</strong> — no real money will be charged.
                </div>

                <label style="display:flex; align-items:flex-start; gap:8px; font-size:0.78rem; color:#475569; margin-bottom:16px; cursor:pointer;">
                    <input type="checkbox" id="feMockNoRefundAck" style="margin-top:2px; accent-color:#1c4b3d;">
                    <span>I understand this is a <strong>mock checkout</strong> and that real payments are strictly non-refundable.</span>
                </label>

                <button type="button" id="feMockPaySubmit" style="width:100%; padding:12px; border:none; border-radius:10px; background:#1c4b3d; color:#fff; font-size:0.9rem; font-weight:700; cursor:pointer;">Pay ${fmt(total)} (Demo)</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);
    let selectedMethod = 'UPI';
    const close = () => overlay.remove();
    overlay.querySelector('#feMockPayClose').addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

    const hintEl = overlay.querySelector('#feMockPayMethodHint');
    overlay.querySelectorAll('.fe-pay-method').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedMethod = btn.dataset.method;
            overlay.querySelectorAll('.fe-pay-method').forEach(b => {
                const active = b === btn;
                b.style.border = active ? '1.5px solid #1c4b3d' : '1px solid #cbd5e1';
                b.style.background = active ? '#ecfdf5' : '#fff';
                b.style.color = active ? '#1c4b3d' : '#334155';
            });
            if (selectedMethod === 'UPI') {
                hintEl.innerHTML = 'Simulated UPI ID: <strong>demo@fundingeasy</strong> — no real money will be charged.';
            } else if (selectedMethod === 'Card') {
                hintEl.innerHTML = 'Simulated Test Card: <strong>•••• •••• •••• 4242</strong> — no real money will be charged.';
            } else {
                hintEl.innerHTML = 'Simulated Bank: <strong>Funding Easy Demo Bank</strong> — no real money will be charged.';
            }
        });
    });

    const submitBtn = overlay.querySelector('#feMockPaySubmit');
    const ack = overlay.querySelector('#feMockNoRefundAck');
    submitBtn.addEventListener('click', () => {
        if (!ack.checked) {
            ack.focus();
            hintEl.innerHTML = '<span style="color:#b91c1c; font-weight:600;">Please tick the acknowledgment box to continue.</span>';
            return;
        }
        submitBtn.disabled = true;
        submitBtn.textContent = 'Processing demo payment…';
        setTimeout(() => {
            const txnId = `FE-DEMO-${Date.now().toString(36).toUpperCase()}`;
            const record = { txnId, planName, billingCycle, role, amount, onboardingFee, gst, total, method: selectedMethod, paidAt: new Date().toISOString() };
            try {
                const history = JSON.parse(localStorage.getItem('fe_demo_payments') || '[]');
                history.unshift(record);
                localStorage.setItem('fe_demo_payments', JSON.stringify(history));
                localStorage.setItem('fe_demo_active_plan', JSON.stringify(record));
            } catch (_) {}

            overlay.querySelector('#feMockPayBody').innerHTML = `
                <div style="text-align:center; padding:12px 4px;">
                    <div style="width:52px; height:52px; border-radius:50%; background:#ecfdf5; color:#15803d; display:flex; align-items:center; justify-content:center; font-size:24px; margin:0 auto 12px;">✓</div>
                    <h3 style="margin:0 0 6px; font-size:1.15rem; color:#0f172a;">Demo Payment Successful</h3>
                    <p style="margin:0 0 14px; font-size:0.84rem; color:#475569;">Your <strong>${planName}</strong> (${billingCycle}) demo receipt has been recorded.</p>
                    <div style="background:#f8faf9; border:1px solid #dce6e1; border-radius:10px; padding:10px 14px; font-size:0.8rem; color:#334155; text-align:left; margin-bottom:16px;">
                        <div><strong>Transaction ID:</strong> ${txnId}</div>
                        <div><strong>Method:</strong> ${selectedMethod} (Mock)</div>
                        <div><strong>Total Paid:</strong> ${fmt(total)} (incl. 18% GST)</div>
                    </div>
                    <button type="button" id="feMockPayDone" style="width:100%; padding:11px; border:none; border-radius:10px; background:#1c4b3d; color:#fff; font-size:0.88rem; font-weight:700; cursor:pointer;">Done</button>
                </div>
            `;
            overlay.querySelector('#feMockPayDone').addEventListener('click', () => {
                close();
                if (typeof onSuccess === 'function') onSuccess(record);
            });
        }, 700);
    });
}
