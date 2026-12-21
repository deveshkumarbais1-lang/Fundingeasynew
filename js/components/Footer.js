export default function Footer() {
    return `
        <style>
            .fe-shared-footer {
                background: #133329;
                color: #e6f0ec;
                padding: 56px 0 32px 0;
                border-top: 1px solid rgba(255, 255, 255, 0.08);
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            }
            .fe-shared-footer-container {
                max-width: 1180px;
                margin: 0 auto;
                padding: 0 24px;
            }
            .fe-shared-footer-grid {
                display: grid;
                grid-template-columns: 1.8fr 1fr 1fr 1.2fr;
                gap: 40px;
                margin-bottom: 40px;
            }
            .fe-shared-footer-brand p {
                font-size: 0.85rem;
                color: #c7dcd5;
                line-height: 1.6;
                max-width: 300px;
                margin: 0 0 10px 0;
            }
            .fe-shared-footer-heading {
                font-size: 0.72rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.08em;
                color: #a7f3d0;
                margin-bottom: 14px;
            }
            .fe-shared-footer-links {
                list-style: none;
                padding: 0;
                margin: 0;
            }
            .fe-shared-footer-links li {
                margin-bottom: 9px;
            }
            .fe-shared-footer-links a {
                font-size: 0.85rem;
                color: #e6f0ec;
                text-decoration: none;
                transition: color 0.15s;
            }
            .fe-shared-footer-links a:hover {
                color: #ffffff;
                text-decoration: underline;
            }
            .fe-shared-footer-bottom {
                padding-top: 22px;
                border-top: 1px solid rgba(255, 255, 255, 0.12);
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 12px;
                font-size: 0.78rem;
                color: #b5cfc6;
            }
            @media (max-width: 900px) {
                .fe-shared-footer-grid {
                    grid-template-columns: 1fr 1fr;
                    gap: 28px;
                }
            }
            @media (max-width: 560px) {
                .fe-shared-footer-grid {
                    grid-template-columns: 1fr;
                    gap: 24px;
                }
                .fe-shared-footer-links a {
                    display: inline-flex;
                    align-items: center;
                    min-height: 44px;
                }
            }
        </style>
        <footer class="fe-shared-footer">
            <div class="fe-shared-footer-container">
                <div class="fe-shared-footer-grid">
                    <div class="fe-shared-footer-brand">
                        <div style="margin-bottom:14px;">
                            <a href="/" data-link aria-label="Funding Easy Home" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;">
                                <svg width="28" height="28" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="flex-shrink:0;">
                                    <path d="M7 22.5L15.2 10.2C16.2 8.7 17.9 7.8 19.7 7.8H30.5L26.2 13.8H18.4L13.4 21.2L7 22.5Z" fill="#e2c074"/>
                                    <path d="M12.5 30.2V22.2L17.6 15.8H27.8L23.9 21.4H18.4V27.6L12.5 30.2Z" fill="#ffffff"/>
                                </svg>
                                <span style="font-family:'Inter',-apple-system,BlinkMacSystemFont,sans-serif;font-size:1.2rem;font-weight:700;letter-spacing:-0.025em;display:inline-flex;align-items:baseline;gap:4px;">
                                    <span style="color:#ffffff;">Funding</span><span style="color:#e2c074;">Easy</span>
                                </span>
                            </a>
                        </div>
                        <p>Private, KYC-verified capital matching for founders and mandate-fit investors.</p>
                        <p>Funding Easy Technologies Pvt Ltd · <a href="mailto:support@fundingeasy.in" style="color:#a7f3d0;text-decoration:none;">support@fundingeasy.in</a></p>
                    </div>
                    <div>
                        <div class="fe-shared-footer-heading">Platform</div>
                        <ul class="fe-shared-footer-links">
                            <li><a href="/#how-it-works" data-link>How It Works</a></li>
                            <li><a href="/#security" data-link>Security</a></li>
                            <li><a href="/pricing" data-link>Pricing</a></li>
                            <li><a href="/success" data-link>Success Stories</a></li>
                            <li><a href="/login" data-link>Sign In</a></li>
                        </ul>
                    </div>
                    <div>
                        <div class="fe-shared-footer-heading">Company</div>
                        <ul class="fe-shared-footer-links">
                            <li><a href="/about" data-link>About</a></li>
                            <li><a href="/faq" data-link>FAQ</a></li>
                            <li><a href="/contact" data-link>Contact Support</a></li>
                            <li><a href="/grievance-redressal" data-link>Grievance Redressal</a></li>
                        </ul>
                    </div>
                    <div>
                        <div class="fe-shared-footer-heading">Legal &amp; Compliance</div>
                        <ul class="fe-shared-footer-links">
                            <li><a href="/privacy" data-link>Privacy Policy</a></li>
                            <li><a href="/terms" data-link>Terms of Service</a></li>
                            <li><a href="/refund-policy" data-link>Refund &amp; Cancellation</a></li>
                            <li><a href="/risk-disclosure" data-link>Risk Disclosure</a></li>
                            <li><a href="/security" data-link>Security Overview</a></li>
                        </ul>
                    </div>
                </div>
                <div class="fe-shared-footer-bottom">
                    <div>&copy; 2026 Funding Easy Technologies Pvt Ltd. All rights reserved.</div>
                    <div>Private by default · Double opt-in introductions · <a href="https://www.fundingeasy.in" style="color:#a7f3d0;text-decoration:none;">www.fundingeasy.in</a></div>
                </div>
            </div>
        </footer>
    `;
}
