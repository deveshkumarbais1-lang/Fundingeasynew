import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("FAQ | Funding Easy");
    }

    async getHtml() {
        return `
            ${Navbar()}
            <main class="container" style="padding: 80px 24px; max-width: 800px;">
                <div style="text-align: center; margin-bottom: 56px;">
                    <div style="font-size: 0.8rem; font-weight: 700; color: #2e6b59; text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 16px;">Support & Knowledge</div>
                    <h1 style="font-size: clamp(2.1rem, 4vw, 3rem); font-weight: 600; color: #111827; margin-bottom: 20px; letter-spacing: -0.02em;">Frequently Asked Questions</h1>
                    <p style="font-size: 1.05rem; color: #374151; line-height: 1.65; max-width: 600px; margin: 0 auto;">Everything you need to know about the platform, our verification process, and matching algorithms.</p>
                </div>
                
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    <!-- FAQ 1 -->
                    <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 32px; box-shadow: 0 4px 16px rgba(17,24,39,0.04);">
                        <h3 style="font-size: 1.2rem; font-weight: 600; color: #111827; margin-bottom: 14px;">How does Funding Easy verify startups and investors?</h3>
                        <p style="font-size: 0.95rem; color: #374151; line-height: 1.6;">Our multi-step verification process involves checking corporate registrations (CIN/GST) for startups and conducting KYC/AML checks for investors. We also verify proof of funds and operational history to ensure all participants meet our stringent criteria.</p>
                    </div>
                    
                    <!-- FAQ 2 -->
                    <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 32px; box-shadow: 0 4px 16px rgba(17,24,39,0.04);">
                        <h3 style="font-size: 1.2rem; font-weight: 600; color: #111827; margin-bottom: 14px;">What is the typical timeline for matching?</h3>
                        <p style="font-size: 0.95rem; color: #374151; line-height: 1.6;">Once your profile is verified (typically 24-48 hours), our matching algorithm begins identifying suitable counterparts. First introductions generally happen within 5-7 business days, depending on your sector and funding requirements.</p>
                    </div>
                    
                    <!-- FAQ 3 -->
                    <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 32px; box-shadow: 0 4px 16px rgba(17,24,39,0.04);">
                        <h3 style="font-size: 1.2rem; font-weight: 600; color: #111827; margin-bottom: 14px;">Is my data secure?</h3>
                        <p style="font-size: 0.95rem; color: #374151; line-height: 1.6;">Absolutely. All documents are encrypted at rest using AES-256 and data in transit is protected via TLS 1.3. We operate a zero-tolerance policy for data leaks and never share your proprietary information with unauthorized third parties.</p>
                    </div>
                    
                    <!-- FAQ 4 -->
                    <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 32px; box-shadow: 0 4px 16px rgba(17,24,39,0.04);">
                        <h3 style="font-size: 1.2rem; font-weight: 600; color: #111827; margin-bottom: 14px;">What are the fees associated with Funding Easy?</h3>
                        <p style="font-size: 0.95rem; color: #374151; line-height: 1.6;">Funding Easy is a 100% paid, verified platform. Founders pay a ₹4,999 one-time onboarding fee plus ₹4,999/quarter (or ₹14,999/year) and a 2.5%–3.5% post-closing success fee with 100% credit-back of upfront fees upon close. Investors choose between Solo Angel / Syndicate (₹5,999/quarter or ₹19,999/year) and Institutional / Family Office (₹24,999/quarter or ₹79,999/year). All fees are strictly non-refundable; GST applies. <a href="/pricing" data-link style="color: #2e6b59; text-decoration: underline; font-weight: 600;">View Pricing</a></p>
                    </div>
                </div>
                
                <div style="margin-top: 56px; text-align: center; padding: 44px 32px; background: #edf3f0; border: 1px solid rgba(46,107,89,0.22); border-radius: 12px;">
                    <h3 style="font-size: 1.2rem; font-weight: 600; color: #111827; margin-bottom: 12px;">Still have questions?</h3>
                    <p style="font-size: 0.95rem; color: #374151; margin-bottom: 24px;">Our support team is available Monday – Friday, 9:30 AM – 6:30 PM IST to assist you.</p>
                    <a href="/contact" data-link style="display: inline-block; padding: 12px 24px; background: #2e6b59; color: #fff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 0.95rem;">Contact Support</a>
                </div>
            </main>
            ${Footer()}
        `;
    }
}
