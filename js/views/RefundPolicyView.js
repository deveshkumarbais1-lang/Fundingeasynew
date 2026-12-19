import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("Refund & Cancellation Policy | Funding Easy");
    }

    async getHtml() {
        return `
            ${Navbar()}
            <main id="main" style="background: #f6f9f7; color: #0f172a; padding: 72px 24px 88px 24px; min-height: 75vh;">
                <article style="max-width: 780px; margin: 0 auto; background: #ffffff; border: 1px solid #d1dfd8; border-radius: 14px; padding: 40px 36px; line-height: 1.75;">
                    <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #1c4b3d; margin-bottom: 8px;">Legal &amp; Billing Policy</div>
                    <h1 style="font-size: 2rem; font-weight: 700; margin: 0 0 8px 0; color: #0f172a;">Refund &amp; Cancellation Policy</h1>
                    <p style="font-size: 0.88rem; color: #64748b; margin: 0 0 28px 0;">Last updated: June 3, 2026 · Funding Easy Technologies Pvt Ltd</p>

                    <h2 style="font-size: 1.2rem; color: #1c4b3d; margin: 24px 0 8px 0;">1. Founder Onboarding &amp; Success Fees</h2>
                    <p style="color: #334155;">Founder registration, KYC verification, Readiness Center access, and pitch video uploads carry <strong>no upfront listing fee</strong>. A success-aligned facilitation fee applies strictly post-closing once committed capital clears. If a fundraising round does not close, no facilitation fee is charged.</p>

                    <h2 style="font-size: 1.2rem; color: #1c4b3d; margin: 24px 0 8px 0;">2. Controlled Diligence Workspace Subscriptions</h2>
                    <p style="color: #334155;">Paid institutional workspace subscriptions may be cancelled at any time from Account Settings to prevent future billing cycles. Initial workspace activations are eligible for a full refund within <strong>7 calendar days</strong> of purchase provided no Virtual Data Room (VDR) diligence downloads or formal introduction handoffs have occurred.</p>

                    <h2 style="font-size: 1.2rem; color: #1c4b3d; margin: 24px 0 8px 0;">3. Duplicate or Unauthorized Charges</h2>
                    <p style="color: #334155;">Any duplicate or erroneous charge will be refunded in full to the original payment method within <strong>5–7 business days</strong> upon verification.</p>

                    <h2 style="font-size: 1.2rem; color: #1c4b3d; margin: 24px 0 8px 0;">4. How to Request a Refund</h2>
                    <p style="color: #334155;">Email <a href="mailto:support@fundingeasy.in" style="color:#1c4b3d; font-weight:600;">support@fundingeasy.in</a> with your registered email address, transaction reference ID, and reason for request, or submit a ticket via <a href="/contact" data-link style="color:#1c4b3d; font-weight:600;">Contact Support</a>.</p>
                </article>
            </main>
            ${Footer()}
        `;
    }
}
