import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("Security | Funding Easy");
    }

    async getHtml() {
        return `
            ${Navbar()}
            <main class="container" style="padding: 80px 24px; max-width: 900px;">
                <div style="text-align: center; margin-bottom: 56px;">
                    <div style="font-size: 0.8rem; font-weight: 700; color: #2e6b59; text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 16px;">Enterprise-Grade Security</div>
                    <h1 style="font-size: clamp(2.1rem, 4vw, 3rem); font-weight: 600; color: #111827; margin-bottom: 20px; letter-spacing: -0.02em;">Protecting Your Data & Capital</h1>
                    <p style="font-size: 1.05rem; color: #374151; line-height: 1.65; max-width: 700px; margin: 0 auto;">We employ bank-level encryption, rigorous access controls, and comprehensive compliance frameworks to ensure the safety of all transactions and proprietary information.</p>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 28px; margin-bottom: 48px;">
                    <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 36px; box-shadow: 0 4px 18px rgba(17,24,39,0.04);">
                        <h3 style="font-size: 1.25rem; font-weight: 600; color: #111827; margin-bottom: 16px;">Data Encryption</h3>
                        <ul style="list-style: none; padding: 0; margin: 0; color: #374151; font-size: 0.95rem; line-height: 1.6;">
                            <li style="margin-bottom: 12px; display: flex; gap: 12px;"><span style="color: #2e6b59; font-weight: 700;">✓</span> AES-256 encryption for data at rest</li>
                            <li style="margin-bottom: 12px; display: flex; gap: 12px;"><span style="color: #2e6b59; font-weight: 700;">✓</span> TLS 1.3 for data in transit</li>
                            <li style="display: flex; gap: 12px;"><span style="color: #2e6b59; font-weight: 700;">✓</span> Secure key management infrastructure</li>
                        </ul>
                    </div>
                    
                    <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 36px; box-shadow: 0 4px 18px rgba(17,24,39,0.04);">
                        <h3 style="font-size: 1.25rem; font-weight: 600; color: #111827; margin-bottom: 16px;">Access Control</h3>
                        <ul style="list-style: none; padding: 0; margin: 0; color: #374151; font-size: 0.95rem; line-height: 1.6;">
                            <li style="margin-bottom: 12px; display: flex; gap: 12px;"><span style="color: #2e6b59; font-weight: 700;">✓</span> Role-Based Access Control (RBAC)</li>
                            <li style="margin-bottom: 12px; display: flex; gap: 12px;"><span style="color: #2e6b59; font-weight: 700;">✓</span> Multi-Factor Authentication (MFA)</li>
                            <li style="display: flex; gap: 12px;"><span style="color: #2e6b59; font-weight: 700;">✓</span> Comprehensive audit logging of all actions</li>
                        </ul>
                    </div>

                    <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 36px; box-shadow: 0 4px 18px rgba(17,24,39,0.04);">
                        <h3 style="font-size: 1.25rem; font-weight: 600; color: #111827; margin-bottom: 16px;">Compliance & KYC</h3>
                        <ul style="list-style: none; padding: 0; margin: 0; color: #374151; font-size: 0.95rem; line-height: 1.6;">
                            <li style="margin-bottom: 12px; display: flex; gap: 12px;"><span style="color: #2e6b59; font-weight: 700;">✓</span> Automated Anti-Money Laundering (AML) checks</li>
                            <li style="margin-bottom: 12px; display: flex; gap: 12px;"><span style="color: #2e6b59; font-weight: 700;">✓</span> Real-time identity verification</li>
                            <li style="display: flex; gap: 12px;"><span style="color: #2e6b59; font-weight: 700;">✓</span> PEP and sanctions list screening</li>
                        </ul>
                    </div>

                    <div style="background: #ffffff; border: 1px solid rgba(17,24,39,0.09); border-radius: 12px; padding: 36px; box-shadow: 0 4px 18px rgba(17,24,39,0.04);">
                        <h3 style="font-size: 1.25rem; font-weight: 600; color: #111827; margin-bottom: 16px;">Infrastructure Security</h3>
                        <ul style="list-style: none; padding: 0; margin: 0; color: #374151; font-size: 0.95rem; line-height: 1.6;">
                            <li style="margin-bottom: 12px; display: flex; gap: 12px;"><span style="color: #2e6b59; font-weight: 700;">✓</span> Hosted on ISO 27001 certified data centers</li>
                            <li style="margin-bottom: 12px; display: flex; gap: 12px;"><span style="color: #2e6b59; font-weight: 700;">✓</span> Continuous vulnerability scanning</li>
                            <li style="display: flex; gap: 12px;"><span style="color: #2e6b59; font-weight: 700;">✓</span> Annual independent penetration testing</li>
                        </ul>
                    </div>
                </div>
            </main>
            ${Footer()}
        `;
    }
}
