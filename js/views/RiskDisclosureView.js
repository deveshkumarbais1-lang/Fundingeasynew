import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("Risk Disclosure | Funding Easy");
    }

    async getHtml() {
        return `
            ${Navbar()}
            <main id="main" style="background: #f6f9f7; color: #0f172a; padding: 72px 24px 88px 24px; min-height: 75vh;">
                <article style="max-width: 780px; margin: 0 auto; background: #ffffff; border: 1px solid #d1dfd8; border-radius: 14px; padding: 40px 36px; line-height: 1.75;">
                    <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #b45309; margin-bottom: 8px;">Important Private-Market Notice</div>
                    <h1 style="font-size: 2rem; font-weight: 700; margin: 0 0 8px 0; color: #0f172a;">Private-Market Risk Disclosure</h1>
                    <p style="font-size: 0.88rem; color: #64748b; margin: 0 0 28px 0;">Last updated: June 3, 2026 · Funding Easy Technologies Pvt Ltd</p>

                    <div style="background: #fffbeb; border: 1px solid #fde68a; border-left: 4px solid #d97706; padding: 14px 16px; border-radius: 6px; margin-bottom: 24px; font-size: 0.92rem; color: #78350f;">
                        <strong>No SEBI-Registered Investment Advice:</strong> Funding Easy is a private capital matching and diligence infrastructure provider. It is <strong>not</strong> a SEBI-registered investment advisor, broker-dealer, merchant banker, or recognized stock exchange. Nothing on this platform constitutes an offer to sell, solicitation to buy, or recommendation of any security.
                    </div>

                    <h2 style="font-size: 1.2rem; color: #1c4b3d; margin: 24px 0 8px 0;">1. High Risk &amp; Capital Loss</h2>
                    <p style="color: #334155;">Investments in early-stage startups and private companies carry substantial risk, including the <strong>complete loss of invested capital</strong>. Historical traction or founder projections do not guarantee future performance.</p>

                    <h2 style="font-size: 1.2rem; color: #1c4b3d; margin: 24px 0 8px 0;">2. Illiquidity &amp; Long Horizon</h2>
                    <p style="color: #334155;">Private securities lack a public secondary market and may remain illiquid for 5–10+ years, with contractual transfer restrictions and lock-in periods.</p>

                    <h2 style="font-size: 1.2rem; color: #1c4b3d; margin: 24px 0 8px 0;">3. Dilution &amp; Independent Diligence</h2>
                    <p style="color: #334155;">Subsequent financing rounds may dilute existing ownership. While Funding Easy performs identity and entity KYC checks, investors are solely responsible for independent financial, legal, and tax due diligence before committing capital.</p>

                    <h2 style="font-size: 1.2rem; color: #1c4b3d; margin: 24px 0 8px 0;">4. Questions</h2>
                    <p style="color: #334155;">For compliance inquiries, contact <a href="mailto:support@fundingeasy.in" style="color:#1c4b3d; font-weight:600;">support@fundingeasy.in</a>.</p>
                </article>
            </main>
            ${Footer()}
        `;
    }
}
