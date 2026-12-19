import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("Pricing & Access | Funding Easy");
    }

    async getHtml() {
        return `
            ${Navbar()}
            <main id="main" style="background: #f6f9f7; color: #0f172a; padding: 72px 24px 88px 24px; min-height: 75vh;">
                <div style="max-width: 1040px; margin: 0 auto;">
                    <div style="text-align: center; max-width: 660px; margin: 0 auto 48px auto;">
                        <div style="font-size: 0.75rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #1c4b3d; margin-bottom: 10px;">Transparent, Outcome-Aligned Access</div>
                        <h1 style="font-size: 2.35rem; font-weight: 700; color: #0f172a; margin: 0 0 12px 0; line-height: 1.2;">Simple, transparent pricing for founders and investors</h1>
                        <p style="font-size: 1rem; color: #475569; margin: 0; line-height: 1.6;">No upfront founder listing fees. Verified investor access with controlled diligence workspaces.</p>
                    </div>

                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; margin-bottom: 40px;">
                        <!-- Founder Tier -->
                        <div style="background: #ffffff; border: 1px solid #d1dfd8; border-radius: 14px; padding: 32px; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04); display: flex; flex-direction: column; justify-content: space-between;">
                            <div>
                                <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #1c4b3d; margin-bottom: 8px;">For Founders &amp; Startups</div>
                                <h2 style="font-size: 1.45rem; font-weight: 700; margin: 0 0 8px 0; color: #0f172a;">Success-Aligned Facilitation</h2>
                                <div style="font-size: 2rem; font-weight: 700; color: #1c4b3d; margin-bottom: 6px;">₹0 <span style="font-size: 0.9rem; font-weight: 500; color: #64748b;">upfront onboarding</span></div>
                                <p style="font-size: 0.9rem; color: #475569; line-height: 1.6; margin-bottom: 20px;">5–7% success fee applies strictly post-closing once committed capital clears. Zero charges if a round does not close.</p>
                                <ul style="list-style: none; padding: 0; margin: 0 0 28px 0; font-size: 0.9rem; color: #334155; display: flex; flex-direction: column; gap: 10px;">
                                    <li>✓ Free registration, Readiness Center &amp; 9:16 pitch upload</li>
                                    <li>✓ Identity &amp; Entity KYC verification included</li>
                                    <li>✓ Permission-gated Diligence Vault (VDR)</li>
                                    <li>✓ Admin-mediated, double opt-in investor introductions</li>
                                </ul>
                            </div>
                            <a href="/signup?role=founder" data-link style="display: block; text-align: center; background: #1c4b3d; color: #ffffff; padding: 12px 20px; border-radius: 8px; font-weight: 600; text-decoration: none;">Apply as Founder</a>
                        </div>

                        <!-- Investor Tier -->
                        <div style="background: #ffffff; border: 2px solid #1c4b3d; border-radius: 14px; padding: 32px; box-shadow: 0 12px 32px rgba(28, 75, 61, 0.08); display: flex; flex-direction: column; justify-content: space-between;">
                            <div>
                                <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #1c4b3d; margin-bottom: 8px;">For Institutional &amp; Accredited Investors</div>
                                <h2 style="font-size: 1.45rem; font-weight: 700; margin: 0 0 8px 0; color: #0f172a;">Controlled Diligence Workspace</h2>
                                <div style="font-size: 2rem; font-weight: 700; color: #1c4b3d; margin-bottom: 6px;">Complimentary <span style="font-size: 0.9rem; font-weight: 500; color: #64748b;">mandate evaluation</span></div>
                                <p style="font-size: 0.9rem; color: #475569; line-height: 1.6; margin-bottom: 20px;">Verified angels, VCs, and family offices receive curated pitch discovery free during onboarding, with paid workspace tiers for active multi-seat VDR syndication.</p>
                                <ul style="list-style: none; padding: 0; margin: 0 0 28px 0; font-size: 0.9rem; color: #334155; display: flex; flex-direction: column; gap: 10px;">
                                    <li>✓ Mandate-filtered 9:16 founder pitch feed</li>
                                    <li>✓ Mandatory investor KYC before founder engagement</li>
                                    <li>✓ Audit-logged Virtual Data Room (VDR) &amp; Deal Tracker</li>
                                    <li>✓ Dedicated Deal Coordination &amp; Meeting Manager</li>
                                </ul>
                            </div>
                            <a href="/signup?role=investor" data-link style="display: block; text-align: center; background: #1c4b3d; color: #ffffff; padding: 12px 20px; border-radius: 8px; font-weight: 600; text-decoration: none;">Apply as Investor</a>
                        </div>
                    </div>

                    <div style="background: #ffffff; border: 1px solid #d1dfd8; border-radius: 12px; padding: 20px 24px; font-size: 0.88rem; color: #475569; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                        <span>Questions about enterprise fund licensing, success fees, or refunds? Review our <a href="/refund-policy" data-link style="color:#1c4b3d; font-weight:600;">Refund &amp; Cancellation Policy</a>.</span>
                        <a href="/contact" data-link style="color: #1c4b3d; font-weight: 600; text-decoration: underline;">Contact Support →</a>
                    </div>
                </div>
            </main>
            ${Footer()}
        `;
    }
}
