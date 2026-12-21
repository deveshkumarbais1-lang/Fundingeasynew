import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("Success Stories | Funding Easy");
    }

    async getHtml() {
        return `
            ${Navbar()}
            <main class="container" style="padding: 80px 24px; max-width: 900px;">
                <div style="text-align: center; margin-bottom: 56px;">
                    <div style="font-size: 0.8rem; font-weight: 700; color: #2e6b59; text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 16px;">Traction</div>
                    <h1 style="font-size: clamp(2.1rem, 4vw, 3rem); font-weight: 600; color: #111827; margin-bottom: 20px; letter-spacing: -0.02em;">Success Stories</h1>
                    <p style="font-size: 1.05rem; color: #374151; line-height: 1.65; max-width: 700px; margin: 0 auto;">See how top founders are accelerating their fundraises and investors are accessing high-quality, verified deal flow.</p>
                </div>

                <div style="display: grid; grid-template-columns: 1fr; gap: 28px; margin-bottom: 64px;">
                    <!-- Story 1 -->
                    <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 40px; display: flex; gap: 28px; align-items: center; box-shadow: 0 4px 18px rgba(17,24,39,0.04);">
                        <div style="flex: 1;">
                            <div style="color: #2e6b59; font-size: 1.5rem; margin-bottom: 14px;">"</div>
                            <p style="font-size: 1.05rem; color: #111827; line-height: 1.6; font-style: italic; margin-bottom: 22px;">"Funding Easy cut our seed round timeline from 6 months to just 6 weeks. The quality of intros we received were exactly aligned with our sector and ticket size requirements. It's the most efficient way to raise capital today."</p>
                            <div>
                                <div style="font-weight: 600; color: #111827;">Sarah Jenkins</div>
                                <div style="font-size: 0.85rem; color: #52606d;">CEO, Nexus Health (Raised ₹20 Cr Seed)</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Story 2 -->
                    <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 40px; display: flex; gap: 28px; align-items: center; box-shadow: 0 4px 18px rgba(17,24,39,0.04);">
                        <div style="flex: 1;">
                            <div style="color: #2e6b59; font-size: 1.5rem; margin-bottom: 14px;">"</div>
                            <p style="font-size: 1.05rem; color: #111827; line-height: 1.6; font-style: italic; margin-bottom: 22px;">"As an institutional LP, sifting through hundreds of unqualified pitch decks was a massive drain on our resources. Funding Easy's verification and programmatic matching ensures we only look at highly curated, de-risked deal flow."</p>
                            <div>
                                <div style="font-weight: 600; color: #111827;">Sarah Lim</div>
                                <div style="font-size: 0.85rem; color: #52606d;">Partner, Horizon Ventures</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div style="text-align: center; padding: 44px 32px; background: #edf3f0; border: 1px solid rgba(46,107,89,0.22); border-radius: 12px;">
                    <h2 style="font-size: 1.75rem; font-weight: 600; color: #111827; margin-bottom: 14px;">Ready to be our next success story?</h2>
                    <p style="font-size: 1rem; color: #374151; margin-bottom: 28px;">Join thousands of founders and investors on the verified network.</p>
                    <a href="/signup" data-link style="display: inline-block; padding: 14px 32px; background: #2e6b59; color: #fff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 1rem;">Apply Now</a>
                </div>
            </main>
            ${Footer()}
        `;
    }
}
