import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("How It Works | Funding Easy");
    }

    async getHtml() {
        return `
            ${Navbar()}
            <main class="container" style="padding: 80px 24px; max-width: 900px;">
                <div style="text-align: center; margin-bottom: 56px;">
                    <div style="font-size: 0.8rem; font-weight: 700; color: #2e6b59; text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 16px;">The Process</div>
                    <h1 style="font-size: clamp(2.1rem, 4vw, 3rem); font-weight: 600; color: #111827; margin-bottom: 20px; letter-spacing: -0.02em;">How Funding Easy Works</h1>
                    <p style="font-size: 1.05rem; color: #374151; line-height: 1.65; max-width: 600px; margin: 0 auto;">A seamless, secure, and programmatic approach to private capital matching.</p>
                </div>

                <div style="position: relative; max-width: 600px; margin: 0 auto;">
                    <!-- Line -->
                    <div style="position: absolute; left: 24px; top: 0; bottom: 0; width: 2px; background: rgba(46,107,89,0.22);"></div>

                    <!-- Step 1 -->
                    <div style="position: relative; padding-left: 64px; margin-bottom: 44px;">
                        <div style="position: absolute; left: 8px; top: 0; width: 32px; height: 32px; background: #2e6b59; border-radius: 50%; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.95rem; border: 4px solid #f7faf8;">1</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; color: #111827; margin-bottom: 12px; line-height: 32px;">Create & Verify Profile</h3>
                        <p style="font-size: 0.95rem; color: #374151; line-height: 1.6; margin-bottom: 16px;">Sign up as a Founder or Investor. Complete our mandatory KYC/AML screening and upload necessary corporate or accreditation documents.</p>
                        <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); padding: 14px 16px; border-radius: 8px; font-size: 0.85rem; color: #52606d; box-shadow: 0 2px 10px rgba(17,24,39,0.03);">Est. time: 5-10 minutes. Verification takes 24-48 hours.</div>
                    </div>

                    <!-- Step 2 -->
                    <div style="position: relative; padding-left: 64px; margin-bottom: 44px;">
                        <div style="position: absolute; left: 8px; top: 0; width: 32px; height: 32px; background: #2e6b59; border-radius: 50%; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.95rem; border: 4px solid #f7faf8;">2</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; color: #111827; margin-bottom: 12px; line-height: 32px;">Algorithmic Matching</h3>
                        <p style="font-size: 0.95rem; color: #374151; line-height: 1.6;">Once verified, our engine aligns startup data (sector, stage, raise amount, traction) with investor mandates (ticket size, geo-preference, stage focus) to generate highly targeted introductions.</p>
                    </div>

                    <!-- Step 3 -->
                    <div style="position: relative; padding-left: 64px; margin-bottom: 44px;">
                        <div style="position: absolute; left: 8px; top: 0; width: 32px; height: 32px; background: #2e6b59; border-radius: 50%; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.95rem; border: 4px solid #f7faf8;">3</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; color: #111827; margin-bottom: 12px; line-height: 32px;">Secure Data Room Access</h3>
                        <p style="font-size: 0.95rem; color: #374151; line-height: 1.6;">Investors review the teaser and request access to the secure data room. Founders retain granular control over who views their proprietary information, pitch decks, and financial models.</p>
                    </div>

                    <!-- Step 4 -->
                    <div style="position: relative; padding-left: 64px;">
                        <div style="position: absolute; left: 8px; top: 0; width: 32px; height: 32px; background: #2e6b59; border-radius: 50%; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.95rem; border: 4px solid #f7faf8;">4</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; color: #111827; margin-bottom: 12px; line-height: 32px;">Coordination & Term Sheets</h3>
                        <p style="font-size: 0.95rem; color: #374151; line-height: 1.6;">Upon mutual interest, our platform facilitates the communication layer, standardizes due diligence workflows, and assists in moving the deal toward the term sheet stage efficiently.</p>
                    </div>
                </div>
                
                <div style="margin-top: 64px; text-align: center;">
                    <a href="/signup" data-link style="display: inline-block; padding: 14px 32px; background: #2e6b59; color: #fff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 1rem;">Get Started Today</a>
                </div>
            </main>
            ${Footer()}
        `;
    }
}
