import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';
import { apiRequest } from '../utils/api.js';

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("KYC & Verification | Funding Easy");
    }

    async getHtml() {
        const role = localStorage.getItem('userRole') || 'entrepreneur';
        
        return `
            <style>
                .onboard-shell { min-height: 100vh; background: radial-gradient(circle at 80% 0%, rgba(46, 107, 89, 0.10) 0%, transparent 50%), #f7faf8; }
                .onboard-card { background: #ffffff; border: 1px solid rgba(17, 24, 39, 0.10); border-radius: 16px; overflow: hidden; box-shadow: 0 16px 40px rgba(17, 24, 39, 0.07); }
                .onboard-card input:not([type="file"]),
                .onboard-card select { background: #f9fbfa !important; border: 1px solid rgba(17, 24, 39, 0.18) !important; color: #111827 !important; }
                @media (max-width: 640px) {
                    .onboard-body { padding: 28px 20px !important; }
                    .onboard-two-col { grid-template-columns: 1fr !important; }
                }
            </style>
            <div class="onboard-shell">
            ${Navbar({ simplified: true })}
            <main class="container" style="padding: 64px 20px 80px; max-width: 800px;">
                <div style="text-align: center; margin-bottom: 40px;">
                    <div style="font-size: 0.78rem; font-weight: 700; color: #2e6b59; text-transform: uppercase; margin-bottom: 12px; letter-spacing: 0.08em;">KYC/AML Secure Enrollment</div>
                    <h2 style="font-size: clamp(1.9rem, 4vw, 2.5rem); margin-bottom: 14px; font-weight: 600; color: var(--text-primary);">Secure Onboarding & Verification</h2>
                    <p style="font-size: 1.05rem; color: var(--text-secondary); line-height: 1.6;">
                        Funding Easy operates a zero-tolerance policy for unverified profiles. <br>
                        Please complete the required KYC/AML verification steps below, or defer KYC to finish later from your dashboard.
                    </p>
                </div>

                <div class="onboard-card">
                    
                    <!-- Progress Header -->
                    <div style="display: grid; grid-template-columns: 1fr 1fr; border-bottom: 1px solid var(--border-subtle); background: #edf3f0;">
                        <div id="step1-tab" style="padding: 20px; border-bottom: 2px solid var(--accent-primary); color: var(--text-primary); font-weight: 600; text-align: center;">
                            Step 2 of 3: Verify Identity
                        </div>
                        <div id="step2-tab" style="padding: 20px; border-bottom: 2px solid transparent; color: var(--text-muted); font-weight: 500; text-align: center;">
                            Step 3 of 3: Entity Verification
                        </div>
                    </div>

                    <div class="onboard-body" style="padding: 44px;">
                        
                        <!-- STEP 1: Personal KYC -->
                        <div id="step1-content">
                            <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 24px; color: var(--text-primary);">Proof of Identity</h3>
                            
                            <form id="kycForm1" novalidate>
                                <div id="kyc1Error" role="alert" style="display: none; margin-bottom: 20px; padding: 12px 16px; border-radius: var(--radius-sm); background: #fef2f2; border: 1px solid rgba(185, 28, 28, 0.3); color: #991b1b; font-size: 0.875rem; font-weight: 500;"></div>
                                <div class="onboard-two-col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 24px;">
                                    <div>
                                        <label for="kycIdType" style="display: block; font-size: 0.875rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px;">Government ID Type</label>
                                        <select id="kycIdType" style="width: 100%; padding: 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                                            <option value="aadhaar">Aadhaar Card (India)</option>
                                            <option value="pan">PAN Card (India)</option>
                                            <option value="passport">Passport (Global)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label for="kycIdNumber" style="display: block; font-size: 0.875rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px;">ID Number</label>
                                        <input id="kycIdNumber" type="text" placeholder="12-digit Aadhaar (e.g. 1234 5678 9012)" style="width: 100%; padding: 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);" required>
                                    </div>
                                </div>

                                <div style="margin-bottom: 32px;">
                                    <label for="kycIdFile" style="display: block; font-size: 0.875rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px;">Upload ID Document (Front & Back)</label>
                                    <div style="border: 1px dashed var(--border-subtle); padding: 40px 24px; text-align: center; border-radius: var(--radius-sm); background: var(--bg-base);">
                                        <div style="font-size: 2rem; color: var(--text-muted); margin-bottom: 12px;">📄</div>
                                        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 12px;">Upload a clear scan or photo in PDF, JPG, PNG, or WEBP format (512 B – 10 MB).</p>
                                        <input id="kycIdFile" data-doc-label="Proof of Identity" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp" required style="font-size: 0.875rem;">
                                    </div>
                                </div>

                                <button type="submit" class="kyc-submit-btn" style="background: var(--accent-primary); color: #fff; border: none; padding: 12px 32px; border-radius: var(--radius-sm); font-size: 1rem; font-weight: 500; cursor: pointer; width: 100%;">
                                    Submit Phase 1
                                </button>
                            </form>
                        </div>

                        <!-- STEP 2: Business/Entity KYC -->
                        <div id="step2-content" style="display: none;">
                            <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 24px; color: var(--text-primary);">
                                ${role === 'entrepreneur' ? 'Startup Operations Verification' : 'Investor Entity & Funds Verification'}
                            </h3>
                            
                            <form id="kycForm2" novalidate>
                                <div id="kyc2Error" role="alert" style="display: none; margin-bottom: 20px; padding: 12px 16px; border-radius: var(--radius-sm); background: #fef2f2; border: 1px solid rgba(185, 28, 28, 0.3); color: #991b1b; font-size: 0.875rem; font-weight: 500;"></div>
                                ${role === 'entrepreneur' ? `
                                    <div style="margin-bottom: 24px;">
                                        <label for="kycDocReg" style="display: block; font-size: 0.875rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px;">Business Registration Document (CIN/GST/Incorporation)</label>
                                        <input id="kycDocReg" data-doc-label="Business Registration Document" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp" required style="width: 100%; padding: 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                                    </div>
                                    <div style="margin-bottom: 24px;">
                                        <label for="kycDocOps" style="display: block; font-size: 0.875rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px;">Proof of Business Operations (Bank Statement/Invoice)</label>
                                        <input id="kycDocOps" data-doc-label="Proof of Business Operations" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp" required style="width: 100%; padding: 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                                    </div>
                                ` : `
                                    <div style="margin-bottom: 24px;">
                                        <label for="kycDocNetWorth" style="display: block; font-size: 0.875rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px;">Net Worth Declaration or Fund Structure Document</label>
                                        <input id="kycDocNetWorth" data-doc-label="Net Worth Declaration or Fund Structure Document" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp" required style="width: 100%; padding: 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                                    </div>
                                    <div style="margin-bottom: 24px;">
                                        <label for="kycDocBank" style="display: block; font-size: 0.875rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px;">Bank Account Verification Statement</label>
                                        <input id="kycDocBank" data-doc-label="Bank Account Verification Statement" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp" required style="width: 100%; padding: 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                                    </div>
                                `}
                                <p style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 18px;">Accepted formats: PDF, JPG, PNG, or WEBP (min 512 B, max 10 MB per document).</p>

                                <div style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 32px; padding: 16px; background: #fef7ea; border-left: 3px solid #b45309; border-radius: 6px;">
                                    <div style="color: #b45309; font-size: 1.25rem;">🔒</div>
                                    <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">
                                        All compliance documents are stored privately and reviewed strictly by authorized verification administrators. Your data will never be shared with other users.
                                    </p>
                                </div>

                                <button type="submit" class="kyc-submit-btn" style="background: var(--accent-primary); color: #fff; border: none; padding: 12px 32px; border-radius: var(--radius-sm); font-size: 1rem; font-weight: 500; cursor: pointer; width: 100%;">
                                    Complete Verification
                                </button>
                            </form>
                        </div>
                        
                        <!-- PENDING STATE -->
                        <div id="pending-content" style="display: none; text-align: center; padding: 48px 0;">
                            <div style="font-size: 3rem; margin-bottom: 20px;">⏳</div>
                            <h3 style="font-size: 1.5rem; font-weight: 600; margin-bottom: 12px; color: var(--text-primary);">Verification in Progress</h3>
                            <p style="font-size: 0.96rem; color: var(--text-secondary); line-height: 1.6; max-width: 440px; margin: 0 auto 28px auto;">
                                Our compliance team is reviewing your documents (typically 24–48 hours). You can continue to your dashboard now to set up your company profile, pitch, and vault while verification is pending.
                            </p>
                            <div style="display: flex; flex-direction: column; align-items: center; gap: 12px;">
                                <a href="/dashboard/entrepreneur" data-link style="display: inline-block; background: #1c4b3d; color: #ffffff; text-decoration: none; padding: 12px 26px; border-radius: var(--radius-sm); font-size: 0.95rem; font-weight: 600;">
                                    Continue to Dashboard (Verification Pending) &rarr;
                                </a>
                                <!-- Simulating approval for MVP purposes -->
                                <button id="simulateApprovalBtn" style="background: transparent; color: var(--text-muted); border: 1px solid var(--border-subtle); padding: 7px 14px; border-radius: var(--radius-sm); font-size: 0.8rem; cursor: pointer;">
                                    [Dev Tool: Simulate Approval]
                                </button>
                            </div>
                        </div>

                        <!-- DEFERRED KYC OPTION -->
                        <div id="defer-kyc-section" style="margin-top: 28px; padding-top: 24px; border-top: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;">
                            <span style="font-size: 0.85rem; color: var(--text-muted);">Not ready to upload KYC documents right now?</span>
                            <button type="button" id="deferKycBtn" style="background: #edf3f0; color: #111827; border: 1px solid rgba(17, 24, 39, 0.16); padding: 10px 20px; border-radius: var(--radius-sm); font-size: 0.875rem; font-weight: 600; cursor: pointer;">
                                Complete KYC Later &rarr;
                            </button>
                        </div>

                    </div>
                </div>
            </main>
            </div>
        `;
    }

    init() {
        const form1 = document.getElementById('kycForm1');
        const form2 = document.getElementById('kycForm2');
        
        const step1Tab = document.getElementById('step1-tab');
        const step2Tab = document.getElementById('step2-tab');
        
        const step1Content = document.getElementById('step1-content');
        const step2Content = document.getElementById('step2-content');
        const pendingContent = document.getElementById('pending-content');
        
        const simulateApprovalBtn = document.getElementById('simulateApprovalBtn');
        const deferKycBtn = document.getElementById('deferKycBtn');
        const deferKycSection = document.getElementById('defer-kyc-section');

        const idTypeSelect = document.getElementById('kycIdType');
        const idNumberInput = document.getElementById('kycIdNumber');
        const idFileInput = document.getElementById('kycIdFile');
        const kyc1Error = document.getElementById('kyc1Error');
        const kyc2Error = document.getElementById('kyc2Error');

        const showError = (el, msg) => {
            if (!el) return;
            el.textContent = msg;
            el.style.display = 'block';
        };
        const hideError = (el) => {
            if (!el) return;
            el.textContent = '';
            el.style.display = 'none';
        };

        const ID_RULES = {
            aadhaar: {
                placeholder: '12-digit Aadhaar (e.g. 1234 5678 9012)',
                test: (v) => /^\d{12}$/.test(v.replace(/[\s-]/g, '')),
                msg: 'Enter a valid 12-digit Aadhaar number.'
            },
            pan: {
                placeholder: '10-character PAN (e.g. ABCDE1234F)',
                test: (v) => /^[A-Z]{5}\d{4}[A-Z]$/.test(v.trim().toUpperCase()),
                msg: 'Enter a valid 10-character PAN number (e.g. ABCDE1234F).'
            },
            passport: {
                placeholder: 'Passport number (6-12 letters/digits)',
                test: (v) => /^[A-Z0-9]{6,12}$/.test(v.trim().toUpperCase()),
                msg: 'Enter a valid alphanumeric Passport number (6-12 characters).'
            }
        };

        if (idTypeSelect && idNumberInput) {
            idTypeSelect.addEventListener('change', () => {
                const rule = ID_RULES[idTypeSelect.value];
                if (rule) idNumberInput.placeholder = rule.placeholder;
                hideError(kyc1Error);
            });
        }

        const ALLOWED_EXT = {
            pdf: 'application/pdf',
            jpg: 'image/jpeg',
            jpeg: 'image/jpeg',
            png: 'image/png',
            webp: 'image/webp'
        };

        async function validateKycDocumentFile(file, label) {
            if (!file) return `Please upload a valid document for ${label}.`;
            if (file.size < 512) {
                return `${label} appears empty or too small (${file.size} bytes). Upload a legible PDF or image scan.`;
            }
            if (file.size > 10 * 1024 * 1024) {
                return `${label} exceeds the 10 MB upload limit.`;
            }
            const ext = (file.name.split('.').pop() || '').toLowerCase();
            const expectedMime = ALLOWED_EXT[ext];
            if (!expectedMime) {
                return `Unsupported file format for ${label} (.${ext || 'unknown'}). Upload PDF, JPG, PNG, or WEBP only.`;
            }
            if (file.type && file.type !== expectedMime && !(ext === 'jpg' && file.type === 'image/jpeg')) {
                return `${label} MIME type (${file.type}) does not match .${ext}. Upload a genuine PDF, JPG, PNG, or WEBP file.`;
            }
            const buf = await file.slice(0, 12).arrayBuffer();
            const b = new Uint8Array(buf);
            const isPdf = b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46 && b[4] === 0x2D;
            const isPng = b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47;
            const isJpg = b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF;
            const isWebp = b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 &&
                           b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50;
            const sigOk = (ext === 'pdf' && isPdf) ||
                          (ext === 'png' && isPng) ||
                          ((ext === 'jpg' || ext === 'jpeg') && isJpg) ||
                          (ext === 'webp' && isWebp);
            if (!sigOk) {
                return `${label} failed content verification—file bytes are not a valid ${ext.toUpperCase()} document.`;
            }
            return null;
        }

        // Immediate file selection guard on all KYC file inputs
        document.querySelectorAll('#kycForm1 input[type="file"], #kycForm2 input[type="file"]').forEach((input) => {
            input.addEventListener('change', async () => {
                const targetErr = input.closest('#kycForm1') ? kyc1Error : kyc2Error;
                hideError(targetErr);
                const file = input.files && input.files[0];
                if (!file) return;
                const err = await validateKycDocumentFile(file, input.dataset.docLabel || 'Document');
                if (err) {
                    input.value = '';
                    showError(targetErr, err);
                }
            });
        });

        // Check if already in pending state
        if (localStorage.getItem('kycStatus') === 'pending_review') {
            showPendingState();
        }

        form1.addEventListener('submit', async (e) => {
            e.preventDefault();
            hideError(kyc1Error);

            const rule = ID_RULES[idTypeSelect ? idTypeSelect.value : 'aadhaar'];
            if (rule && (!idNumberInput || !rule.test(idNumberInput.value))) {
                showError(kyc1Error, rule.msg);
                return;
            }

            const file = idFileInput && idFileInput.files && idFileInput.files[0];
            const fileErr = await validateKycDocumentFile(file, 'Proof of Identity');
            if (fileErr) {
                if (idFileInput) idFileInput.value = '';
                showError(kyc1Error, fileErr);
                return;
            }

            // Transition to Step 2
            step1Content.style.display = 'none';
            step2Content.style.display = 'block';
            
            step1Tab.style.borderBottomColor = 'transparent';
            step1Tab.style.color = 'var(--text-muted)';
            
            step2Tab.style.borderBottomColor = 'var(--accent-primary)';
            step2Tab.style.color = 'var(--text-primary)';
        });

        const syncLocalFounderKyc = (verified) => {
            try {
                const tenantKey = localStorage.getItem('userTenantId') || 'tenant-acme';
                const storageKey = `fe_entrepreneur_state_v1_${tenantKey}`;
                const raw = localStorage.getItem(storageKey);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && typeof parsed === 'object') {
                        parsed.kycVerified = Boolean(verified);
                        if (!parsed.kycVerified) parsed.published = false;
                        localStorage.setItem(storageKey, JSON.stringify(parsed));
                    }
                }
            } catch {
                // Ignore local storage errors
            }
        };

        form2.addEventListener('submit', async (e) => {
            e.preventDefault();
            hideError(kyc2Error);

            const fileInputs = Array.from(form2.querySelectorAll('input[type="file"]'));
            for (const input of fileInputs) {
                const file = input.files && input.files[0];
                const err = await validateKycDocumentFile(file, input.dataset.docLabel || 'Entity Document');
                if (err) {
                    input.value = '';
                    showError(kyc2Error, err);
                    return;
                }
            }

            localStorage.setItem('kycStatus', 'pending_review');
            syncLocalFounderKyc(false);
            await apiRequest('/api/founder/kyc', { method: 'POST', body: { status: 'pending_review' } });
            showPendingState();
        });

        simulateApprovalBtn.addEventListener('click', async () => {
            const role = localStorage.getItem('userRole') || 'entrepreneur';
            const res = await apiRequest('/api/founder/kyc', { method: 'POST', body: { status: 'pending_review' } });
            if (res.ok) {
                localStorage.setItem('kycStatus', 'pending_review');
                syncLocalFounderKyc(false);
            }
            alert('Your KYC submission is queued for administrator review. You can continue building your workspace in pending-review mode until approved.');
            window.navigateTo(`/dashboard/${role}`);
        });

        if (deferKycBtn) {
            deferKycBtn.addEventListener('click', async () => {
                localStorage.setItem('kycStatus', 'pending');
                syncLocalFounderKyc(false);
                await apiRequest('/api/founder/kyc', { method: 'POST', body: { status: 'pending' } });
                const role = localStorage.getItem('userRole') || 'entrepreneur';
                window.navigateTo(`/dashboard/${role}`);
            });
        }

        function showPendingState() {
            step1Tab.style.borderBottomColor = 'transparent';
            step2Tab.style.borderBottomColor = 'transparent';
            step1Content.style.display = 'none';
            step2Content.style.display = 'none';
            if (deferKycSection) deferKycSection.style.display = 'none';
            pendingContent.style.display = 'block';
            
            document.querySelector('.container h2').innerText = "We're verifying your profile";
        }
    }
}
