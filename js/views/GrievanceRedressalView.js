import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("Grievance Redressal | Funding Easy");
    }

    async getHtml() {
        return `
            ${Navbar()}
            <main id="main" style="background: #f6f9f7; color: #0f172a; padding: 72px 24px 88px 24px; min-height: 75vh;">
                <article style="max-width: 780px; margin: 0 auto; background: #ffffff; border: 1px solid #d1dfd8; border-radius: 14px; padding: 40px 36px; line-height: 1.75;">
                    <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #1c4b3d; margin-bottom: 8px;">User Protection &amp; Compliance</div>
                    <h1 style="font-size: 2rem; font-weight: 700; margin: 0 0 8px 0; color: #0f172a;">Grievance Redressal Policy</h1>
                    <p style="font-size: 0.88rem; color: #64748b; margin: 0 0 28px 0;">Published in accordance with applicable Indian Information Technology &amp; Digital Personal Data Protection standards.</p>

                    <div style="background: #f8faf9; border: 1px solid #d1dfd8; border-radius: 10px; padding: 20px 24px; margin-bottom: 24px;">
                        <h2 style="font-size: 1.1rem; color: #1c4b3d; margin: 0 0 10px 0;">Designated Grievance Officer</h2>
                        <p style="margin: 0 0 6px 0; color: #0f172a;"><strong>Name:</strong> Aarav Sharma, Head of Compliance &amp; Grievance Redressal</p>
                        <p style="margin: 0 0 6px 0; color: #334155;"><strong>Email:</strong> <a href="mailto:support@fundingeasy.in" style="color:#1c4b3d; font-weight:600;">support@fundingeasy.in</a> (Subject: <em>Grievance Escalation</em>)</p>
                        <p style="margin: 0 0 6px 0; color: #334155;"><strong>Entity:</strong> Funding Easy Technologies Pvt Ltd, Level 12, Tower B, Cyber City, Gurugram, Haryana 122002, India</p>
                        <p style="margin: 0; color: #334155;"><strong>Support Hours:</strong> Monday – Friday, 9:30 AM – 6:30 PM IST</p>
                    </div>

                    <h2 style="font-size: 1.2rem; color: #1c4b3d; margin: 24px 0 8px 0;">Resolution Timeline &amp; SLA</h2>
                    <ul style="color: #334155; padding-left: 20px;">
                        <li><strong>Acknowledgment:</strong> Within <strong>24–48 business hours</strong> with a unique tracking ticket ID.</li>
                        <li><strong>Investigation &amp; Resolution:</strong> Within <strong>15 business days</strong> from receipt of complete details.</li>
                        <li><strong>Data &amp; Privacy Requests:</strong> Account deletion, KYC data correction, and VDR access revocations are prioritized under our <a href="/privacy" data-link style="color:#1c4b3d; font-weight:600;">Privacy Policy</a>.</li>
                    </ul>

                    <div style="margin-top: 28px;">
                        <a href="/contact" data-link style="display: inline-block; background: #1c4b3d; color: #ffffff; padding: 11px 22px; border-radius: 8px; text-decoration: none; font-weight: 600;">Submit a Grievance Ticket</a>
                    </div>
                </article>
            </main>
            ${Footer()}
        `;
    }
}
