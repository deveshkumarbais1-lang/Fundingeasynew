import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("Funding Easy — Verified Private Capital Matching");
    }

    async getHtml() {
        return `
            ${Navbar()}

            <style>
            .fe-home *, .fe-home *::before, .fe-home *::after {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
            }
            .fe-home {
                --bg-ivory: #FAF8F4;
                --bg-stone: #F3EFE6;
                --bg-white: #FFFFFF;
                --ink-primary: #111827;
                --ink-secondary: #475569;
                --ink-muted: #64748B;
                --emerald: #1C4B3D;
                --emerald-dark: #13362C;
                --gold: #B88933;
                --gold-bright: #D4AF37;
                --gold-soft: #F7F1E3;
                --border: rgba(17, 24, 39, 0.09);
                --shadow-sm: 0 4px 16px rgba(17, 24, 39, 0.04);
                --shadow-md: 0 14px 36px rgba(17, 24, 39, 0.07);
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                color: var(--ink-primary);
                background: var(--bg-ivory);
                overflow-x: hidden;
            }
            .fe-home h1, .fe-home h2.fe-serif {
                font-family: 'Lora', Georgia, serif;
                letter-spacing: -0.02em;
            }
            .fe-container {
                max-width: 1180px;
                margin: 0 auto;
                padding: 0 24px;
            }
            .fe-section {
                padding: 68px 0;
                scroll-margin-top: 84px;
            }
            .fe-section-stone {
                background: var(--bg-stone);
                border-top: 1px solid rgba(17, 24, 39, 0.05);
                border-bottom: 1px solid rgba(17, 24, 39, 0.05);
            }
            .fe-section-title {
                text-align: center;
                font-size: clamp(1.75rem, 3vw, 2.35rem);
                font-weight: 500;
                color: var(--ink-primary);
                margin-bottom: 40px;
            }

            /* Hero */
            .fe-hero {
                padding: 44px 0 56px;
                background: radial-gradient(circle at 80% 20%, rgba(212, 175, 55, 0.08), transparent 45%), var(--bg-ivory);
            }
            .fe-hero-grid {
                display: grid;
                grid-template-columns: 1.05fr 0.95fr;
                gap: 44px;
                align-items: center;
            }
            .fe-pill {
                display: inline-flex;
                align-items: center;
                gap: 7px;
                padding: 6px 13px;
                border-radius: 999px;
                background: var(--gold-soft);
                border: 1px solid rgba(184, 137, 51, 0.28);
                color: #8A641E;
                font-size: 0.7rem;
                font-weight: 700;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                margin-bottom: 20px;
            }
            .fe-hero h1 {
                font-size: clamp(2.45rem, 4.4vw, 3.6rem);
                line-height: 1.08;
                font-weight: 500;
                color: var(--ink-primary);
                margin-bottom: 18px;
            }
            .fe-hero h1 .fe-gold-text {
                color: var(--gold);
            }
            .fe-hero-sub {
                font-size: 1.02rem;
                line-height: 1.65;
                color: var(--ink-secondary);
                max-width: 500px;
                margin-bottom: 26px;
            }
            .fe-hero-ctas {
                display: flex;
                flex-wrap: wrap;
                gap: 12px;
                margin-bottom: 22px;
            }
            .fe-btn-emerald {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                padding: 13px 24px;
                border-radius: 8px;
                background: var(--emerald);
                color: #FFFFFF !important;
                font-size: 0.92rem;
                font-weight: 600;
                text-decoration: none;
                border: 1px solid var(--emerald);
                transition: background 0.18s ease, transform 0.18s ease;
            }
            .fe-btn-emerald:hover {
                background: var(--emerald-dark);
                transform: translateY(-1px);
            }
            .fe-btn-outline {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                padding: 13px 24px;
                border-radius: 8px;
                background: #FFFFFF;
                color: var(--ink-primary) !important;
                font-size: 0.92rem;
                font-weight: 600;
                text-decoration: none;
                border: 1px solid rgba(17, 24, 39, 0.18);
                transition: border-color 0.18s ease, transform 0.18s ease;
            }
            .fe-btn-outline:hover {
                border-color: var(--emerald);
                transform: translateY(-1px);
            }
            .fe-hero-trust {
                display: flex;
                align-items: center;
                gap: 10px;
                font-size: 0.82rem;
                color: var(--ink-secondary);
            }
            .fe-hero-visual {
                position: relative;
                border-radius: 18px;
                overflow: hidden;
                background: #E9E4D8;
                border: 1px solid rgba(17, 24, 39, 0.08);
                box-shadow: var(--shadow-md);
                min-height: 410px;
            }
            .fe-hero-visual img {
                width: 100%;
                height: 430px;
                object-fit: cover;
                object-position: center top;
                display: block;
            }
            .fe-float-card {
                position: absolute;
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(17, 24, 39, 0.08);
                border-radius: 12px;
                box-shadow: 0 10px 26px rgba(17, 24, 39, 0.12);
                padding: 12px 14px;
            }
            .fe-float-chart {
                left: 16px;
                bottom: 18px;
                width: 188px;
            }
            .fe-float-badges {
                right: 16px;
                bottom: 18px;
                display: flex;
                flex-direction: column;
                gap: 8px;
                align-items: flex-end;
            }
            .fe-float-mini {
                background: rgba(255, 255, 255, 0.95);
                border: 1px solid rgba(17, 24, 39, 0.08);
                border-radius: 10px;
                padding: 8px 12px;
                font-size: 0.76rem;
                font-weight: 600;
                color: var(--ink-primary);
                box-shadow: 0 8px 20px rgba(17, 24, 39, 0.1);
                display: flex;
                align-items: center;
                gap: 8px;
            }

            /* 4-Card Value Strip */
            .fe-grid-4 {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 18px;
            }
            .fe-value-card {
                background: var(--bg-white);
                border: 1px solid var(--border);
                border-radius: 12px;
                padding: 22px 20px;
                box-shadow: var(--shadow-sm);
            }
            .fe-num-badge {
                display: inline-block;
                font-size: 0.7rem;
                font-weight: 700;
                color: var(--gold);
                background: var(--gold-soft);
                padding: 3px 8px;
                border-radius: 6px;
                margin-bottom: 12px;
            }
            .fe-value-card h3 {
                font-size: 1rem;
                font-weight: 600;
                margin-bottom: 6px;
                color: var(--ink-primary);
            }
            .fe-value-card p {
                font-size: 0.84rem;
                color: var(--ink-secondary);
                line-height: 1.5;
            }

            /* Bifurcation Cards */
            .fe-bif-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 24px;
            }
            .fe-bif-card {
                border-radius: 16px;
                padding: 30px 28px 0 28px;
                display: grid;
                grid-template-columns: 1.1fr 0.9fr;
                gap: 16px;
                align-items: end;
                border: 1px solid var(--border);
                box-shadow: var(--shadow-sm);
                overflow: hidden;
                min-height: 270px;
            }
            .fe-bif-card.founders {
                background: linear-gradient(135deg, #EEF3F1 0%, #E3ECE8 100%);
            }
            .fe-bif-card.investors {
                background: linear-gradient(135deg, #FBF9F4 0%, #F3ECDC 100%);
            }
            .fe-bif-copy {
                padding-bottom: 28px;
            }
            .fe-bif-tag {
                display: inline-block;
                font-size: 0.7rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.06em;
                padding: 4px 9px;
                border-radius: 6px;
                margin-bottom: 12px;
                background: rgba(255, 255, 255, 0.78);
                color: var(--emerald);
            }
            .fe-bif-copy h2 {
                font-family: 'Lora', Georgia, serif;
                font-size: 1.55rem;
                font-weight: 500;
                line-height: 1.22;
                margin-bottom: 10px;
                color: var(--ink-primary);
            }
            .fe-bif-copy p {
                font-size: 0.87rem;
                line-height: 1.55;
                color: var(--ink-secondary);
                margin-bottom: 18px;
            }
            .fe-bif-media {
                position: relative;
                display: flex;
                justify-content: center;
                align-items: flex-end;
            }
            .fe-bif-media img {
                width: 100%;
                height: 225px;
                object-fit: cover;
                object-position: center top;
                border-radius: 12px 12px 0 0;
                display: block;
            }
            .fe-bif-pill {
                position: absolute;
                bottom: 12px;
                left: 10px;
                right: 10px;
                background: rgba(19, 54, 44, 0.92);
                color: #FFFFFF;
                padding: 7px 10px;
                border-radius: 8px;
                font-size: 0.74rem;
                font-weight: 600;
                text-align: center;
            }

            /* 4-Step Process */
            .fe-steps-line {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 20px;
                position: relative;
            }
            .fe-step-col {
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
            }
            .fe-step-circle {
                width: 38px;
                height: 38px;
                border-radius: 50%;
                background: var(--gold-soft);
                border: 1px solid rgba(184, 137, 51, 0.35);
                color: #8A641E;
                font-size: 0.82rem;
                font-weight: 700;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 14px;
            }
            .fe-step-col h3 {
                font-size: 0.98rem;
                font-weight: 600;
                margin-bottom: 6px;
            }
            .fe-step-col p {
                font-size: 0.82rem;
                color: var(--ink-secondary);
                line-height: 1.5;
                margin-bottom: 14px;
            }
            .fe-step-mock {
                width: 100%;
                background: #FFFFFF;
                border: 1px solid var(--border);
                border-radius: 10px;
                padding: 12px;
                text-align: left;
                box-shadow: var(--shadow-sm);
                min-height: 92px;
            }
            .fe-mock-title {
                font-size: 0.72rem;
                font-weight: 700;
                color: var(--ink-primary);
                margin-bottom: 8px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .fe-mock-bar {
                height: 8px;
                border-radius: 4px;
                background: #EDF2EF;
                margin-bottom: 6px;
            }
            .fe-mock-bar.accent {
                background: var(--emerald);
                width: 68%;
            }

            /* 3-Card Signal Grid */
            .fe-grid-3 {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 20px;
            }
            .fe-signal-card {
                background: #FFFFFF;
                border: 1px solid var(--border);
                border-radius: 12px;
                padding: 24px 22px;
                box-shadow: var(--shadow-sm);
            }
            .fe-signal-icon {
                width: 36px;
                height: 36px;
                border-radius: 8px;
                background: var(--gold-soft);
                color: var(--gold);
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 14px;
            }
            .fe-signal-card h3 {
                font-size: 1rem;
                font-weight: 600;
                margin-bottom: 6px;
            }
            .fe-signal-card p {
                font-size: 0.84rem;
                color: var(--ink-secondary);
                line-height: 1.55;
            }

            /* Security Split */
            .fe-sec-split {
                display: grid;
                grid-template-columns: 0.95fr 1.05fr;
                gap: 40px;
                align-items: center;
            }
            .fe-sec-points {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 16px;
                margin-top: 24px;
            }
            .fe-sec-point {
                display: flex;
                gap: 10px;
                align-items: flex-start;
            }
            .fe-sec-frame {
                background: #FFFFFF;
                border: 1px solid var(--border);
                border-radius: 14px;
                box-shadow: var(--shadow-md);
                overflow: hidden;
                display: grid;
                grid-template-columns: 130px 1fr;
                min-height: 230px;
            }
            .fe-sec-sidebar {
                background: var(--emerald-dark);
                padding: 16px 12px;
                color: #D1E3DC;
                font-size: 0.72rem;
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
            .fe-sec-main {
                padding: 18px;
                background: #F9FBFA;
            }

            /* Testimonials */
            .fe-quote-card {
                background: #FFFFFF;
                border: 1px solid var(--border);
                border-radius: 12px;
                padding: 24px;
                box-shadow: var(--shadow-sm);
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                gap: 18px;
            }
            .fe-quote-mark {
                font-family: 'Lora', Georgia, serif;
                font-size: 2rem;
                line-height: 1;
                color: var(--gold);
            }
            .fe-quote-author {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .fe-avatar-circle {
                width: 34px;
                height: 34px;
                border-radius: 50%;
                background: var(--emerald);
                color: #FFFFFF;
                font-size: 0.75rem;
                font-weight: 700;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }

            /* Pricing */
            .fe-pricing-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 24px;
                max-width: 860px;
                margin: 0 auto;
            }
            .fe-price-card {
                background: #FFFFFF;
                border: 1px solid var(--border);
                border-radius: 14px;
                padding: 28px;
                box-shadow: var(--shadow-sm);
                position: relative;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
            }
            .fe-price-card.featured {
                border: 1.5px solid var(--emerald);
                box-shadow: var(--shadow-md);
            }
            .fe-price-badge {
                position: absolute;
                top: -12px;
                left: 50%;
                transform: translateX(-50%);
                background: var(--emerald);
                color: #FFFFFF;
                font-size: 0.7rem;
                font-weight: 700;
                padding: 4px 12px;
                border-radius: 999px;
                white-space: nowrap;
            }
            .fe-price-list {
                list-style: none;
                margin: 18px 0 24px;
                display: flex;
                flex-direction: column;
                gap: 10px;
                font-size: 0.85rem;
                color: var(--ink-secondary);
            }

            /* Bottom CTA + Newsletter */
            .fe-cta-banner {
                background: linear-gradient(135deg, #13362C 0%, #1C4B3D 100%);
                color: #FFFFFF;
                padding: 44px 0;
            }
            .fe-cta-flex {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 24px;
            }
            .fe-btn-gold {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                padding: 13px 26px;
                border-radius: 8px;
                background: var(--gold-bright);
                color: #111827 !important;
                font-size: 0.92rem;
                font-weight: 700;
                text-decoration: none;
            }
            .fe-newsletter-band {
                background: var(--bg-stone);
                padding: 36px 0;
                border-top: 1px solid var(--border);
            }
            .fe-newsletter-wrap {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 20px;
            }
            .fe-newsletter-form {
                display: flex;
                gap: 10px;
                flex-wrap: wrap;
            }
            .fe-newsletter-input {
                padding: 11px 14px;
                border-radius: 8px;
                border: 1px solid rgba(17, 24, 39, 0.16);
                background: #FFFFFF;
                font-size: 0.88rem;
                min-width: 240px;
                color: var(--ink-primary);
            }
            .fe-newsletter-btn {
                padding: 11px 20px;
                border-radius: 8px;
                border: none;
                background: var(--emerald);
                color: #FFFFFF;
                font-size: 0.88rem;
                font-weight: 600;
                cursor: pointer;
            }

            /* Reveal visibility pre-scroll */
            .fe-reveal {
                opacity: 1;
                transform: translateY(0);
            }

            @media (max-width: 980px) {
                .fe-hero-grid,
                .fe-bif-grid,
                .fe-sec-split,
                .fe-pricing-grid {
                    grid-template-columns: 1fr;
                }
                .fe-grid-4,
                .fe-steps-line {
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                }
                .fe-grid-3 {
                    grid-template-columns: 1fr;
                }
            }
            @media (max-width: 600px) {
                .fe-section { padding: 48px 0; }
                .fe-grid-4,
                .fe-steps-line,
                .fe-bif-card,
                .fe-sec-points,
                .fe-sec-frame {
                    grid-template-columns: 1fr;
                }
                .fe-bif-card { padding: 24px 20px 20px; }
                .fe-bif-copy { padding-bottom: 8px; }
                .fe-hero-visual img { height: 340px; }
                .fe-newsletter-input { width: 100%; min-width: 0; }
            }
            </style>

            <main class="fe-home" id="main">
                <!-- 1. HERO SECTION -->
                <section class="fe-hero">
                    <div class="fe-container fe-hero-grid">
                        <div>
                            <div class="fe-pill">✦ Institutional-Grade Private Capital Platform</div>
                            <h1>Funding Easy.<br>Clear the <span class="fe-gold-text">path to growth.</span></h1>
                            <p class="fe-hero-sub">The trusted gateway connecting ambitious founders with verified, value-aligned institutional investors and strategic capital.</p>
                            <div class="fe-hero-ctas">
                                <a href="/signup?role=entrepreneur" class="fe-btn-emerald" data-link>Apply as Founder</a>
                                <a href="/signup?role=investor" class="fe-btn-outline" data-link>Apply as Investor</a>
                            </div>
                            <div class="fe-hero-trust">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B88933" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                                <span>Mandatory KYC verification &amp; 1:1 mediated introductions across India.</span>
                            </div>
                        </div>
                        <div class="fe-hero-visual">
                            <img src="/images/hero-founder.jpg" alt="Verified Founder presenting on Funding Easy">
                            <div class="fe-float-card fe-float-chart">
                                <div style="font-size:0.68rem;color:#64748B;font-weight:600;margin-bottom:2px;">Deal Flow Readiness</div>
                                <div style="font-size:1.15rem;font-weight:700;color:#111827;margin-bottom:6px;">100% KYC-Gated</div>
                                <svg width="100%" height="28" viewBox="0 0 160 28" fill="none" aria-hidden="true">
                                    <path d="M2 24 C 30 22, 48 14, 72 16 C 96 18, 122 8, 158 3" stroke="#B88933" stroke-width="2.5" stroke-linecap="round"/>
                                </svg>
                            </div>
                            <div class="fe-float-badges">
                                <div class="fe-float-mini">
                                    <span style="color:#B88933;">✓</span> Verified Institutional Access
                                </div>
                                <div class="fe-float-mini">
                                    <span style="color:#1C4B3D;">●</span> Curated Investor Network
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 2. 4-CARD VALUE STRIP -->
                <section style="padding: 0 0 56px;">
                    <div class="fe-container fe-grid-4">
                        <div class="fe-value-card fe-reveal">
                            <span class="fe-num-badge">01</span>
                            <h3>Fast &amp; Reliable</h3>
                            <p>Structured 9:16 video pitch intake and clear readiness milestones.</p>
                        </div>
                        <div class="fe-value-card fe-reveal">
                            <span class="fe-num-badge">02</span>
                            <h3>Trusted Platform</h3>
                            <p>Every founder and investor completes identity and entity KYC.</p>
                        </div>
                        <div class="fe-value-card fe-reveal">
                            <span class="fe-num-badge">03</span>
                            <h3>Curated Opportunities</h3>
                            <p>Mandate-matched introductions instead of cold mass outreach.</p>
                        </div>
                        <div class="fe-value-card fe-reveal">
                            <span class="fe-num-badge">04</span>
                            <h3>Mutual Growth</h3>
                            <p>Aligned incentives with 100% credit-back against your success fee upon closing.</p>
                        </div>
                    </div>
                </section>

                <!-- 3. BIFURCATION CARDS -->
                <section class="fe-section fe-section-stone">
                    <div class="fe-container fe-bif-grid">
                        <div class="fe-bif-card founders fe-reveal">
                            <div class="fe-bif-copy">
                                <span class="fe-bif-tag">For Founders</span>
                                <h2>Raise Capital with Confidence</h2>
                                <p>Complete verification, upload your 9:16 pitch video, and connect with mandate-fit investors when ready.</p>
                                <a href="/signup?role=entrepreneur" class="fe-btn-emerald" data-link>Apply as Founder</a>
                            </div>
                            <div class="fe-bif-media">
                                <img src="/images/card-entrepreneur.jpg" alt="Founder pitching on Funding Easy">
                                <div class="fe-bif-pill">100% Credit-Back on Close</div>
                            </div>
                        </div>
                        <div class="fe-bif-card investors fe-reveal">
                            <div class="fe-bif-copy">
                                <span class="fe-bif-tag" style="color:#8A641E;">For Investors</span>
                                <h2>Discover Promising Opportunities</h2>
                                <p>Review verified 9:16 founder pitches, shortlist startups, and enter permission-gated data rooms.</p>
                                <a href="/signup?role=investor" class="fe-btn-outline" data-link>Apply as Investor</a>
                            </div>
                            <div class="fe-bif-media">
                                <img src="/images/card-investor.jpg" alt="Institutional investor reviewing deal flow">
                                <div class="fe-bif-pill" style="background:rgba(138,100,30,0.92);">Direct Deal Room Access</div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 4. FOUR STEPS -->
                <section id="how-it-works" class="fe-section">
                    <div class="fe-container">
                        <h2 class="fe-serif fe-section-title fe-reveal">Four steps from verification to diligence</h2>
                        <div class="fe-steps-line">
                            <div class="fe-step-col fe-reveal">
                                <div class="fe-step-circle">01</div>
                                <h3>Apply &amp; Onboard</h3>
                                <p>Complete founder or investor registration and submit KYC verification.</p>
                                <div class="fe-step-mock">
                                    <div class="fe-mock-title"><span>Identity &amp; Entity</span><span style="color:#1C4B3D;">✓</span></div>
                                    <div class="fe-mock-bar accent"></div>
                                    <div class="fe-mock-bar" style="width:90%;"></div>
                                </div>
                            </div>
                            <div class="fe-step-col fe-reveal">
                                <div class="fe-step-circle">02</div>
                                <h3>Upload 9:16 Pitch</h3>
                                <p>Add your 9:16 elevator pitch video and supporting diligence documents.</p>
                                <div class="fe-step-mock">
                                    <div class="fe-mock-title"><span>Pitch Readiness</span><span style="color:#B88933;">9:16</span></div>
                                    <div class="fe-mock-bar" style="width:82%;background:#D4AF37;"></div>
                                    <div class="fe-mock-bar" style="width:60%;"></div>
                                </div>
                            </div>
                            <div class="fe-step-col fe-reveal">
                                <div class="fe-step-circle">03</div>
                                <h3>Diligence Review</h3>
                                <p>Verified investors evaluate pitches and request controlled data room access.</p>
                                <div class="fe-step-mock">
                                    <div class="fe-mock-title"><span>Investor Feed</span><span style="color:#1C4B3D;">Active</span></div>
                                    <div class="fe-mock-bar accent" style="width:76%;"></div>
                                    <div class="fe-mock-bar" style="width:55%;"></div>
                                </div>
                            </div>
                            <div class="fe-step-col fe-reveal">
                                <div class="fe-step-circle">04</div>
                                <h3>Close &amp; Connect</h3>
                                <p>Mutual opt-in unlocks mediated introductions and term-sheet coordination.</p>
                                <div class="fe-step-mock">
                                    <div class="fe-mock-title"><span>1:1 Introduction</span><span style="color:#1C4B3D;">Approved</span></div>
                                    <div class="fe-mock-bar accent" style="width:92%;"></div>
                                    <div class="fe-mock-bar" style="width:70%;"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 5. BUILT FOR SIGNAL OVER NOISE -->
                <section class="fe-section fe-section-stone">
                    <div class="fe-container">
                        <h2 class="fe-serif fe-section-title fe-reveal">Built for signal over noise</h2>
                        <div class="fe-grid-3">
                            <div class="fe-signal-card fe-reveal">
                                <div class="fe-signal-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                                </div>
                                <h3>High-Signal Deal Flow</h3>
                                <p>Only 100% readiness-complete, KYC-verified startups with uploaded video pitches go live to investors.</p>
                            </div>
                            <div class="fe-signal-card fe-reveal">
                                <div class="fe-signal-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
                                </div>
                                <h3>No Public Founder Directory</h3>
                                <p>Confidential company details stay unlisted from search engines and unverified visitors.</p>
                            </div>
                            <div class="fe-signal-card fe-reveal">
                                <div class="fe-signal-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                </div>
                                <h3>Structured Diligence</h3>
                                <p>Keep pitch videos, financial models, and NDA-gated documents organized in one workspace.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 6. VERIFIED PARTICIPANTS & PERMISSION-BASED ACCESS -->
                <section id="security" class="fe-section">
                    <div class="fe-container fe-sec-split">
                        <div class="fe-reveal">
                            <h2 class="fe-serif" style="font-size:clamp(1.75rem,3vw,2.3rem);font-weight:500;line-height:1.18;margin-bottom:14px;">Verified participants and permission-based access</h2>
                            <p style="font-size:0.95rem;color:var(--ink-secondary);line-height:1.65;">Every participant passes mandatory verification before entering the marketplace, and founders retain clear permission control over who views their materials.</p>
                            <div class="fe-sec-points">
                                <div class="fe-sec-point">
                                    <span style="color:var(--gold);font-weight:700;">✓</span>
                                    <div>
                                        <div style="font-size:0.88rem;font-weight:600;">Verified Participants</div>
                                        <div style="font-size:0.8rem;color:var(--ink-secondary);">Identity &amp; entity checks</div>
                                    </div>
                                </div>
                                <div class="fe-sec-point">
                                    <span style="color:var(--gold);font-weight:700;">✓</span>
                                    <div>
                                        <div style="font-size:0.88rem;font-weight:600;">Permission-Based Access</div>
                                        <div style="font-size:0.8rem;color:var(--ink-secondary);">Controlled deal rooms</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="fe-sec-frame fe-reveal">
                            <div class="fe-sec-sidebar">
                                <div style="font-weight:700;color:#FFFFFF;margin-bottom:6px;">Funding Easy</div>
                                <div style="background:rgba(255,255,255,0.12);padding:5px 8px;border-radius:5px;color:#FFFFFF;">Pitch Center</div>
                                <div style="padding:4px 8px;">Readiness</div>
                                <div style="padding:4px 8px;">Data Room</div>
                                <div style="padding:4px 8px;">Pipeline</div>
                            </div>
                            <div class="fe-sec-main">
                                <div style="font-size:0.84rem;font-weight:700;margin-bottom:10px;">Controlled Diligence Workspace</div>
                                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
                                    <div style="background:#FFFFFF;border:1px solid var(--border);border-radius:8px;padding:10px;">
                                        <div style="font-size:0.68rem;color:#64748B;">KYC Status</div>
                                        <div style="font-size:0.88rem;font-weight:700;color:#1C4B3D;">Verified</div>
                                    </div>
                                    <div style="background:#FFFFFF;border:1px solid var(--border);border-radius:8px;padding:10px;">
                                        <div style="font-size:0.68rem;color:#64748B;">Data Room</div>
                                        <div style="font-size:0.88rem;font-weight:700;color:#111827;">Permissioned</div>
                                    </div>
                                </div>
                                <div style="background:#FFFFFF;border:1px solid var(--border);border-radius:8px;padding:10px;font-size:0.76rem;color:#475569;">
                                    9:16 video pitches publish only after KYC &amp; 100% readiness approval.
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 7. TESTIMONIALS -->
                <section class="fe-section fe-section-stone">
                    <div class="fe-container">
                        <h2 class="fe-serif fe-section-title fe-reveal">What founders and investors value</h2>
                        <div class="fe-grid-3">
                            <div class="fe-quote-card fe-reveal">
                                <div>
                                    <div class="fe-quote-mark">“</div>
                                    <p style="font-size:0.88rem;color:var(--ink-secondary);line-height:1.6;">Funding Easy saved months of cold outreach by connecting us directly with mandate-aligned institutional investors.</p>
                                </div>
                                <div class="fe-quote-author">
                                    <div class="fe-avatar-circle">SJ</div>
                                    <div>
                                        <div style="font-size:0.84rem;font-weight:600;">Sarah Jenkins</div>
                                        <div style="font-size:0.76rem;color:var(--ink-muted);">CEO, Nexus Health</div>
                                    </div>
                                </div>
                            </div>
                            <div class="fe-quote-card fe-reveal">
                                <div>
                                    <div class="fe-quote-mark">“</div>
                                    <p style="font-size:0.88rem;color:var(--ink-secondary);line-height:1.6;">Having verified founders and 9:16 pitches in one structured feed makes initial deal screening remarkably efficient.</p>
                                </div>
                                <div class="fe-quote-author">
                                    <div class="fe-avatar-circle">SL</div>
                                    <div>
                                        <div style="font-size:0.84rem;font-weight:600;">Sarah Lim</div>
                                        <div style="font-size:0.76rem;color:var(--ink-muted);">Partner, Horizon Ventures</div>
                                    </div>
                                </div>
                            </div>
                            <div class="fe-quote-card fe-reveal">
                                <div>
                                    <div class="fe-quote-mark">“</div>
                                    <p style="font-size:0.88rem;color:var(--ink-secondary);line-height:1.6;">Permission-based data rooms ensured our financial models stayed confidential until mutual investor interest.</p>
                                </div>
                                <div class="fe-quote-author">
                                    <div class="fe-avatar-circle">RM</div>
                                    <div>
                                        <div style="font-size:0.84rem;font-weight:600;">Rohan Mehta</div>
                                        <div style="font-size:0.76rem;color:var(--ink-muted);">Founder, Aeris Climate</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 8. PRICING -->
                <section id="pricing" class="fe-section">
                    <div class="fe-container">
                        <h2 class="fe-serif fe-section-title fe-reveal">Transparent, outcome-aligned access</h2>
                        <div class="fe-pricing-grid">
                            <div class="fe-price-card featured fe-reveal">
                                <span class="fe-price-badge">100% Credit-Back</span>
                                <div>
                                    <h3 style="font-size:1.25rem;font-weight:700;margin-bottom:6px;">Founder Access</h3>
                                    <p style="font-size:0.85rem;color:var(--ink-secondary);">₹4,999 one-time onboarding + ₹4,999/quarter (or ₹14,999/year). 2.5%–3.5% success fee strictly upon closed capital.</p>
                                    <ul class="fe-price-list">
                                        <li>✓ KYC &amp; readiness verification</li>
                                        <li>✓ 9:16 elevator pitch video hosting</li>
                                        <li>✓ Controlled diligence workspace</li>
                                        <li>✓ 1:1 mediated investor introductions</li>
                                    </ul>
                                </div>
                                <a href="/signup?role=entrepreneur" class="fe-btn-emerald" data-link>Apply as Founder</a>
                            </div>
                            <div class="fe-price-card fe-reveal">
                                <div>
                                    <h3 style="font-size:1.25rem;font-weight:700;margin-bottom:6px;">Investor Access</h3>
                                    <p style="font-size:0.85rem;color:var(--ink-secondary);">Paid verified tiers starting at ₹5,999/quarter (or ₹19,999/year) for Solo Angels and ₹24,999/quarter (or ₹79,999/year) for Institutions.</p>
                                    <ul class="fe-price-list">
                                        <li>✓ Verified startup pitch feed</li>
                                        <li>✓ Mandate-based filtering &amp; watchlist</li>
                                        <li>✓ Permission-gated VDR requests</li>
                                        <li>✓ Dedicated admin deal coordination</li>
                                    </ul>
                                </div>
                                <a href="/pricing" class="fe-btn-outline" data-link>View Pricing Details</a>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 9. BOTTOM CONVERSION BANNER -->
                <section class="fe-cta-banner">
                    <div class="fe-container fe-cta-flex">
                        <div>
                            <h2 class="fe-serif" style="font-size:clamp(1.6rem,2.8vw,2.1rem);font-weight:500;margin-bottom:6px;color:#FFFFFF;">Ready to take the next step?</h2>
                            <p style="font-size:0.92rem;color:#D1E3DC;">Connect with KYC-verified founders and institutional investors today.</p>
                        </div>
                        <a href="/signup" class="fe-btn-gold" data-link>Get Started →</a>
                    </div>
                </section>

                <!-- 10. NEWSLETTER -->
                <section class="fe-newsletter-band">
                    <div class="fe-container fe-newsletter-wrap">
                        <div>
                            <div style="font-size:1rem;font-weight:700;color:var(--ink-primary);">Monthly Private-Market Brief</div>
                            <div style="font-size:0.84rem;color:var(--ink-secondary);">Curated sector notes and verified deal-flow insights.</div>
                        </div>
                        <div>
                            <form id="homeNewsletterForm" class="fe-newsletter-form" novalidate>
                                <input type="email" id="homeNewsletterEmail" class="fe-newsletter-input" placeholder="Work email address" required aria-label="Email address">
                                <button type="submit" id="homeNewsletterBtn" class="fe-newsletter-btn">Subscribe</button>
                            </form>
                            <div id="homeNewsletterMsg" style="margin-top:8px;font-size:0.82rem;min-height:18px;" role="status" aria-live="polite"></div>
                        </div>
                    </div>
                </section>
            </main>

            ${Footer()}
        `;
    }

    init() {
        const form = document.getElementById('homeNewsletterForm');
        const emailInput = document.getElementById('homeNewsletterEmail');
        const submitBtn = document.getElementById('homeNewsletterBtn');
        const msgEl = document.getElementById('homeNewsletterMsg');
        if (form && emailInput && submitBtn) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const email = emailInput.value.trim();
                const validEmail = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email);
                if (!validEmail) {
                    if (msgEl) {
                        msgEl.style.color = '#991b1b';
                        msgEl.textContent = 'Please enter a valid work email address (e.g. name@company.com).';
                    }
                    emailInput.focus();
                    return;
                }
                submitBtn.disabled = true;
                submitBtn.textContent = 'Subscribing...';
                if (msgEl) msgEl.textContent = '';

                try {
                    const res = await fetch('/api/newsletter', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-Requested-With': 'FundingEasy-SPA'
                        },
                        body: JSON.stringify({ email, source: 'homepage' })
                    });
                    const data = await res.json().catch(() => ({}));
                    if (res.ok && data.ok) {
                        submitBtn.textContent = 'Subscribed';
                        emailInput.value = '';
                        if (msgEl) {
                            msgEl.style.color = '#1c4b3d';
                            msgEl.textContent = '✓ Subscribed to the Monthly Private-Market Brief.';
                        }
                    } else {
                        submitBtn.disabled = false;
                        submitBtn.textContent = 'Subscribe';
                        if (msgEl) {
                            msgEl.style.color = '#991b1b';
                            msgEl.textContent = data.error || 'Could not subscribe right now. Please try again.';
                        }
                    }
                } catch {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Subscribe';
                    if (msgEl) {
                        msgEl.style.color = '#991b1b';
                        msgEl.textContent = 'Network error. Please try again.';
                    }
                }
            });
        }
    }
}
