import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("About Us | Funding Easy");
    }

    async getHtml() {
        return `
            ${Navbar()}
            <main class="container" style="padding: 80px 24px; max-width: 900px;">
                <div style="text-align: center; margin-bottom: 56px;">
                    <div style="font-size: 0.8rem; font-weight: 700; color: #2e6b59; text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 16px;">Our Mission</div>
                    <h1 style="font-size: clamp(2.1rem, 4vw, 3rem); font-weight: 600; color: #111827; margin-bottom: 20px; letter-spacing: -0.02em;">Democratizing Private Capital</h1>
                    <p style="font-size: 1.05rem; color: #374151; line-height: 1.65; max-width: 700px; margin: 0 auto;">We are building the definitive infrastructure for verified private market transactions, connecting high-growth startups with institutional and accredited investors through a secure, algorithmic matching engine.</p>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 28px; margin-bottom: 64px;">
                    <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 36px; box-shadow: 0 4px 18px rgba(17,24,39,0.04);">
                        <div style="width: 48px; height: 48px; background: rgba(46,107,89,0.10); border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px;">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2e6b59" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                        </div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; color: #111827; margin-bottom: 14px;">The Problem</h3>
                        <p style="font-size: 0.95rem; color: #374151; line-height: 1.6;">The private market is historically opaque, fragmented, and inefficient. Founders spend 6-9 months raising capital, while investors sift through thousands of unqualified pitch decks. Trust is low, and transaction costs are incredibly high.</p>
                    </div>
                    <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 36px; box-shadow: 0 4px 18px rgba(17,24,39,0.04);">
                        <div style="width: 48px; height: 48px; background: rgba(46,107,89,0.10); border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px;">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2e6b59" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                        </div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; color: #111827; margin-bottom: 14px;">Our Solution</h3>
                        <p style="font-size: 0.95rem; color: #374151; line-height: 1.6;">Funding Easy replaces cold outreach with programmatic matching. By enforcing strict KYC/AML on both sides and utilizing a secure data vault, we ensure that every introduction is highly relevant, verified, and ready for due diligence.</p>
                    </div>
                </div>

                <div style="text-align: center; margin-bottom: 48px;">
                    <h2 style="font-size: 2rem; font-weight: 600; color: #111827; margin-bottom: 24px;">Platform Standards</h2>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 24px; background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 40px; box-shadow: 0 4px 18px rgba(17,24,39,0.04);">
                        <div>
                            <div style="font-size: 2.3rem; font-weight: 700; color: #2e6b59; margin-bottom: 8px;">100%</div>
                            <div style="font-size: 0.85rem; color: #52606d; text-transform: uppercase; letter-spacing: 0.05em;">KYC-Verified Participants</div>
                        </div>
                        <div>
                            <div style="font-size: 2.3rem; font-weight: 700; color: #2e6b59; margin-bottom: 8px;">24–48h</div>
                            <div style="font-size: 0.85rem; color: #52606d; text-transform: uppercase; letter-spacing: 0.05em;">Avg. KYC Review</div>
                        </div>
                        <div>
                            <div style="font-size: 2.3rem; font-weight: 700; color: #2e6b59; margin-bottom: 8px;">1:1</div>
                            <div style="font-size: 0.85rem; color: #52606d; text-transform: uppercase; letter-spacing: 0.05em;">Mediated Introductions</div>
                        </div>
                    </div>
                </div>
                
            </main>
            ${Footer()}
        `;
    }
}
