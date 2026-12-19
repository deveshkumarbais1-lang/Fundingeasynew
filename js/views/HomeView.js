import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';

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
                --bg-dark: #f7faf8;
                --bg-surface: #edf3f0;
                --bg-surface-2: #ffffff;
                --bg-surface-3: #e3ece7;
                --text-primary: #111827;
                --text-secondary: #374151;
                --text-muted: #52606d;
                --accent: #2e6b59;
                --accent-hover: #235345;
                --accent-soft: rgba(46,107,89,0.10);
                --accent-glow: rgba(46,107,89,0.18);
                --border: rgba(17,24,39,0.09);
                --border-strong: rgba(17,24,39,0.16);
                --radius: 12px;
                --radius-sm: 8px;
                --radius-xs: 6px;
                --font: 'Inter', system-ui, -apple-system, sans-serif;
                --shadow-card: 0 8px 28px rgba(17,24,39,0.07);
                --shadow-glow: 0 6px 22px rgba(46,107,89,0.22);
                --transition: 200ms ease;

                font-family: var(--font);
                background: var(--bg-dark);
                color: var(--text-primary);
                line-height: 1.6;
                overflow-x: hidden;
                -webkit-font-smoothing: antialiased;
            }

            .fe-home::before {
                content: '';
                position: fixed;
                inset: 0;
                background-image:
                    linear-gradient(rgba(17,24,39,0.025) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(17,24,39,0.025) 1px, transparent 1px);
                background-size: 60px 60px;
                pointer-events: none;
                z-index: 0;
            }

            .fe-home section, .fe-home footer {
                position: relative;
                z-index: 1;
            }

            .fe-container {
                max-width: 1160px;
                margin: 0 auto;
                padding: 0 24px;
            }

            .fe-section-label {
                font-size: 0.7rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.12em;
                color: var(--accent);
                margin-bottom: 10px;
            }

            .fe-section-title {
                font-size: clamp(1.85rem, 3.6vw, 2.45rem);
                font-weight: 600;
                letter-spacing: -0.025em;
                line-height: 1.18;
                color: var(--text-primary);
                margin-bottom: 14px;
            }

            .fe-section-subtitle {
                font-size: 1rem;
                color: var(--text-secondary);
                max-width: 580px;
                line-height: 1.65;
            }

            /* Navbar (Deep Forest Emerald theme — distinct from black and off-white) */
            .navbar {
                position: sticky;
                top: 0;
                z-index: 100;
                background: rgba(28, 75, 61, 0.96);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                border-bottom: 1px solid rgba(255,255,255,0.16);
                padding: 0;
            }

            .navbar .container {
                display: flex;
                justify-content: space-between;
                align-items: center;
                height: 64px;
                max-width: 1160px;
                margin: 0 auto;
                padding: 0 24px;
            }

            .btn-nav-filled {
                padding: 7px 18px !important;
                border: 1px solid #ffffff !important;
                border-radius: 8px !important;
                color: #1c4b3d !important;
                background: #ffffff !important;
                font-size: 0.85rem !important;
                font-weight: 600 !important;
                transition: 200ms ease !important;
                text-decoration: none;
            }

            .btn-nav-filled:hover {
                background: #e4f0ec !important;
                border-color: #e4f0ec !important;
                color: #153a2f !important;
                box-shadow: 0 4px 16px rgba(0,0,0,0.15) !important;
            }

            @media (max-width: 768px) {
                .navbar .nav-links.mobile-open {
                    background: #1c4b3d !important;
                    border-bottom: 1px solid rgba(255,255,255,0.16);
                    box-shadow: 0 12px 28px rgba(0,0,0,0.28);
                }
            }

            /* Hero */
            .fe-hero {
                padding: 56px 0 84px;
                position: relative;
                overflow: hidden;
                background: linear-gradient(135deg, #f7faf8 0%, #edf4f0 60%, #e4efe9 100%);
            }

            .fe-hero::before {
                content: '';
                position: absolute;
                top: -200px;
                right: -150px;
                width: 680px;
                height: 680px;
                background: radial-gradient(circle, var(--accent-glow) 0%, transparent 65%);
                pointer-events: none;
                opacity: 0.35;
            }

            .fe-hero-grid {
                display: grid;
                grid-template-columns: 1.05fr 0.95fr;
                gap: 48px;
                align-items: center;
            }

            .fe-hero-portrait-wrap {
                position: relative;
                border-radius: 20px;
                overflow: hidden;
                background: linear-gradient(145deg, #e8f1ec 0%, #dcebe3 100%);
                border: 1px solid rgba(46,107,89,0.14);
                box-shadow: 0 18px 44px rgba(17,24,39,0.10);
                aspect-ratio: 4 / 4.1;
                max-height: 460px;
                width: 100%;
            }

            .fe-hero-portrait-img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: center top;
                display: block;
            }

            .fe-hero-float-badge {
                position: absolute;
                right: 18px;
                bottom: 18px;
                background: rgba(255,255,255,0.96);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(17,24,39,0.08);
                border-radius: 12px;
                padding: 12px 16px;
                display: flex;
                align-items: center;
                gap: 12px;
                box-shadow: 0 10px 28px rgba(17,24,39,0.12);
            }

            .fe-hero-float-icon {
                width: 34px;
                height: 34px;
                border-radius: 8px;
                background: var(--accent-soft);
                color: var(--accent);
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }

            .fe-hero-float-text {
                font-size: 0.78rem;
                font-weight: 700;
                line-height: 1.3;
                color: var(--text-primary);
            }

            /* Floating 4-Column Value Bar */
            .fe-value-bar-section {
                position: relative;
                z-index: 3;
                margin-top: -42px;
                margin-bottom: 36px;
            }

            .fe-value-bar {
                background: #ffffff;
                border: 1px solid var(--border);
                border-radius: 16px;
                box-shadow: 0 14px 36px rgba(17,24,39,0.08);
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                padding: 22px 12px;
            }

            .fe-value-item {
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
                padding: 6px 16px;
                border-right: 1px solid var(--border);
            }

            .fe-value-item:last-child {
                border-right: none;
            }

            .fe-value-icon {
                width: 36px;
                height: 36px;
                border-radius: 10px;
                background: var(--accent-soft);
                color: var(--accent);
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 10px;
            }

            .fe-value-title {
                font-size: 0.92rem;
                font-weight: 700;
                color: var(--text-primary);
                margin-bottom: 2px;
            }

            .fe-value-sub {
                font-size: 0.78rem;
                color: var(--text-muted);
            }

            /* Bifurcation Cards (For Entrepreneurs vs For Investors) */
            .fe-bifurcation {
                padding: 20px 0 64px;
            }

            .fe-bif-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 24px;
            }

            .fe-bif-card {
                border-radius: 18px;
                padding: 32px 0 0 32px;
                display: grid;
                grid-template-columns: 1.15fr 0.85fr;
                align-items: end;
                gap: 12px;
                overflow: hidden;
                border: 1px solid var(--border);
                box-shadow: var(--shadow-card);
                min-height: 290px;
                transition: transform var(--transition), box-shadow var(--transition);
            }

            .fe-bif-card:hover {
                transform: translateY(-3px);
                box-shadow: 0 16px 38px rgba(17,24,39,0.10);
            }

            .fe-bif-card.entrepreneur {
                background: linear-gradient(135deg, #edf2fb 0%, #e4ecf9 100%);
            }

            .fe-bif-card.investor {
                background: linear-gradient(135deg, #e7f4ed 0%, #ddf0e6 100%);
            }

            .fe-bif-content {
                padding-bottom: 32px;
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                justify-content: center;
                height: 100%;
            }

            .fe-bif-pill {
                display: inline-block;
                font-size: 0.72rem;
                font-weight: 700;
                padding: 5px 12px;
                border-radius: 999px;
                margin-bottom: 14px;
            }

            .fe-bif-card.entrepreneur .fe-bif-pill {
                background: rgba(29, 78, 216, 0.10);
                color: #1e40af;
            }

            .fe-bif-card.investor .fe-bif-pill {
                background: rgba(46, 107, 89, 0.14);
                color: #1c4b3d;
            }

            .fe-bif-title {
                font-size: 1.5rem;
                font-weight: 700;
                line-height: 1.2;
                letter-spacing: -0.02em;
                color: var(--text-primary);
                margin-bottom: 10px;
            }

            .fe-bif-desc {
                font-size: 0.88rem;
                color: var(--text-secondary);
                line-height: 1.55;
                margin-bottom: 20px;
            }

            .fe-bif-media {
                height: 100%;
                display: flex;
                align-items: flex-end;
                justify-content: flex-end;
            }

            .fe-bif-img {
                width: 100%;
                height: 250px;
                object-fit: cover;
                object-position: center top;
                border-top-left-radius: 14px;
                display: block;
            }

            .fe-cta-banner-section {
                padding: 20px 0 12px;
            }

            .fe-cta-banner {
                background: linear-gradient(135deg, #13352b 0%, #1c4b3d 65%, #245c4b 100%);
                color: #ffffff;
                border-radius: 16px;
                padding: 36px 40px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 24px;
                flex-wrap: wrap;
                box-shadow: 0 14px 34px rgba(19,53,43,0.22);
            }

            .fe-cta-banner h3 {
                font-size: 1.55rem;
                font-weight: 700;
                margin-bottom: 6px;
                color: #ffffff;
            }

            .fe-cta-banner p {
                font-size: 0.92rem;
                color: #cfe4dc;
                margin: 0;
            }

            .fe-cta-banner-btn {
                background: #ffffff;
                color: #13352b;
                padding: 13px 24px;
                border-radius: 8px;
                font-weight: 700;
                font-size: 0.9rem;
                text-decoration: none;
                display: inline-flex;
                align-items: center;
                gap: 8px;
                transition: transform var(--transition), box-shadow var(--transition);
            }

            .fe-cta-banner-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 20px rgba(0,0,0,0.18);
            }

            .fe-hero-eyebrow {
                font-size: 0.7rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.14em;
                color: var(--accent);
                margin-bottom: 18px;
                display: flex;
                align-items: center;
                gap: 8px;
            }

            .fe-hero-eyebrow::before {
                content: '';
                width: 24px;
                height: 1px;
                background: var(--accent);
            }

            .fe-hero-headline {
                font-size: clamp(2.4rem, 4.6vw, 3.35rem);
                font-weight: 700;
                letter-spacing: -0.03em;
                line-height: 1.08;
                margin-bottom: 20px;
                color: var(--text-primary);
            }

            .fe-hero-headline em {
                font-style: normal;
                color: var(--accent);
            }

            .fe-hero-desc {
                font-size: 1.05rem;
                color: var(--text-secondary);
                line-height: 1.7;
                margin-bottom: 32px;
                max-width: 500px;
            }

            .fe-hero-ctas {
                display: flex;
                gap: 14px;
                margin-bottom: 18px;
                flex-wrap: wrap;
            }

            .fe-btn {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                padding: 13px 26px;
                border-radius: var(--radius-sm);
                font-size: 0.92rem;
                font-weight: 600;
                text-decoration: none;
                transition: all var(--transition);
                cursor: pointer;
                border: 1px solid transparent;
                gap: 8px;
            }

            .fe-btn-primary {
                background: var(--accent);
                color: #fff;
                border-color: var(--accent);
            }

            .fe-btn-primary:hover {
                background: var(--accent-hover);
                box-shadow: var(--shadow-glow);
                transform: translateY(-2px);
            }

            .fe-btn-secondary {
                background: #ffffff;
                color: var(--text-primary);
                border-color: var(--border-strong);
            }

            .fe-btn-secondary:hover {
                border-color: var(--accent);
                color: var(--accent);
                background: var(--accent-soft);
            }

            .fe-hero-microcopy {
                font-size: 0.8rem;
                color: var(--text-muted);
                margin-bottom: 32px;
            }

            .fe-hero-pillars {
                display: flex;
                gap: 28px;
                flex-wrap: wrap;
                padding-top: 24px;
                border-top: 1px solid var(--border);
            }

            .fe-hero-pillar {
                display: flex;
                flex-direction: column;
            }

            .fe-hero-pillar-title {
                font-size: 0.95rem;
                font-weight: 600;
                color: var(--text-primary);
            }

            .fe-hero-pillar-sub {
                font-size: 0.75rem;
                color: var(--text-muted);
            }

            /* Hero product mockup */
            .fe-hero-mockup { position: relative; }
            .fe-mockup-glow {
                position: absolute;
                inset: -32px;
                background: radial-gradient(ellipse at center, var(--accent-glow) 0%, transparent 70%);
                opacity: 0.35;
                pointer-events: none;
                border-radius: 50%;
            }
            .fe-mockup-card {
                position: relative;
                background: var(--bg-surface);
                border: 1px solid var(--border);
                border-radius: var(--radius);
                overflow: hidden;
                box-shadow: var(--shadow-card);
            }
            .fe-mockup-header {
                padding: 14px 20px;
                border-bottom: 1px solid var(--border);
                display: flex;
                align-items: center;
                justify-content: space-between;
            }
            .fe-mockup-dots { display: flex; gap: 6px; }
            .fe-mockup-dot { width: 10px; height: 10px; border-radius: 50%; }
            .fe-mockup-body { padding: 20px; }
            .fe-match-card {
                background: #f4f7f5;
                border: 1px solid var(--border);
                border-radius: var(--radius-sm);
                padding: 18px;
                margin-bottom: 12px;
            }
            .fe-match-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 12px;
            }
            .fe-match-name { font-weight: 600; font-size: 0.95rem; color: var(--text-primary); }
            .fe-match-badge {
                font-size: 0.65rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.08em;
                padding: 3px 10px;
                border-radius: var(--radius-xs);
            }
            .fe-badge-accepted { background: rgba(22,101,52,0.12); color: #166534; }
            .fe-badge-reviewing { background: rgba(180,105,14,0.12); color: #9a5409; }
            .fe-match-details { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
            .fe-match-detail { font-size: 0.78rem; }
            .fe-match-detail-label { color: var(--text-muted); }
            .fe-match-detail-value { color: var(--text-secondary); font-weight: 500; }
            .fe-mockup-notification {
                background: var(--accent-soft);
                border: 1px solid rgba(58,117,99,0.2);
                border-radius: var(--radius-sm);
                padding: 12px 14px;
                display: flex;
                align-items: center;
                gap: 12px;
                font-size: 0.82rem;
            }
            .fe-notif-icon {
                width: 30px;
                height: 30px;
                border-radius: 50%;
                background: var(--accent);
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }
            .fe-notif-icon svg { width: 15px; height: 15px; color: #fff; }
            .fe-notif-text { color: var(--text-secondary); line-height: 1.4; }
            .fe-notif-text strong { color: var(--text-primary); }

            /* How It Works (clean 4-column single row) */
            .fe-how {
                padding: 64px 0;
                background: var(--bg-surface);
                border-top: 1px solid var(--border);
                border-bottom: 1px solid var(--border);
            }
            .fe-section-header-centered {
                text-align: center;
                margin-bottom: 40px;
            }
            .fe-section-header-centered .fe-section-subtitle {
                margin: 0 auto;
            }
            .fe-steps {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 20px;
            }
            .fe-step {
                background: var(--bg-surface-2);
                border: 1px solid var(--border);
                border-radius: var(--radius);
                padding: 28px 22px;
                transition: all var(--transition);
            }
            .fe-step:hover {
                border-color: var(--accent);
                transform: translateY(-3px);
            }
            .fe-step-number {
                font-size: 0.65rem;
                font-weight: 800;
                text-transform: uppercase;
                letter-spacing: 0.12em;
                color: var(--accent);
                margin-bottom: 16px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .fe-step-number::after {
                content: '';
                flex: 1;
                height: 1px;
                background: var(--border);
            }
            .fe-step-icon {
                width: 40px;
                height: 40px;
                border-radius: 10px;
                background: var(--accent-soft);
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 16px;
            }
            .fe-step-icon svg { width: 20px; height: 20px; color: var(--accent); stroke-width: 1.6; }
            .fe-step-title { font-size: 1.05rem; font-weight: 600; margin-bottom: 8px; color: var(--text-primary); }
            .fe-step-desc { font-size: 0.86rem; color: var(--text-secondary); line-height: 1.55; }

            /* Why Funding Easy (3 clean compact cards) */
            .fe-benefits {
                padding: 64px 0;
            }
            .fe-benefits-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 24px;
            }
            .fe-benefit-card {
                background: var(--bg-surface-2);
                border: 1px solid var(--border);
                border-radius: var(--radius);
                padding: 32px 26px;
                box-shadow: 0 2px 12px rgba(17,24,39,0.035);
                transition: all var(--transition);
            }
            .fe-benefit-card:hover {
                border-color: var(--border-strong);
                transform: translateY(-2px);
                box-shadow: var(--shadow-card);
            }
            .fe-benefit-kicker {
                font-size: 0.72rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.08em;
                color: var(--accent);
                margin-bottom: 12px;
            }
            .fe-benefit-title {
                font-size: 1.15rem;
                font-weight: 600;
                color: var(--text-primary);
                margin-bottom: 10px;
                line-height: 1.3;
            }
            .fe-benefit-desc {
                font-size: 0.9rem;
                color: var(--text-secondary);
                line-height: 1.6;
            }

            /* Trust & Access (Verified Participants & Permission-Based Access) */
            .fe-security {
                padding: 64px 0;
                background: var(--bg-surface);
                border-top: 1px solid var(--border);
                border-bottom: 1px solid var(--border);
            }
            .fe-security-features {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 20px;
                max-width: 840px;
                margin: 0 auto;
            }
            .fe-sec-feature {
                background: var(--bg-surface-2);
                border: 1px solid var(--border);
                border-radius: var(--radius);
                padding: 26px 24px;
            }
            .fe-sec-title { font-size: 1rem; font-weight: 600; color: var(--text-primary); margin-bottom: 8px; }
            .fe-sec-desc { font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55; }

            /* Testimonials (single 3-card row) */
            .fe-traction { padding: 64px 0; }
            .fe-testimonials-row {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 24px;
            }
            .fe-testimonial {
                background: var(--bg-surface-2);
                border: 1px solid var(--border);
                border-radius: var(--radius);
                padding: 28px;
                box-shadow: 0 2px 12px rgba(17,24,39,0.035);
                display: flex;
                flex-direction: column;
                justify-content: space-between;
            }
            .fe-testimonial-quote {
                font-size: 0.94rem;
                color: var(--text-secondary);
                line-height: 1.65;
                margin-bottom: 22px;
            }
            .fe-testimonial-author { display: flex; align-items: center; gap: 12px; }
            .fe-testimonial-avatar {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: var(--accent-soft);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.88rem;
                font-weight: 700;
                color: var(--accent);
                flex-shrink: 0;
            }
            .fe-testimonial-name { font-size: 0.9rem; font-weight: 600; color: var(--text-primary); }
            .fe-testimonial-role { font-size: 0.78rem; color: var(--text-muted); }

            /* Pricing */
            .fe-pricing {
                padding: 64px 0;
                background: var(--bg-surface);
                border-top: 1px solid var(--border);
                border-bottom: 1px solid var(--border);
            }
            .fe-pricing-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 24px;
                max-width: 880px;
                margin: 0 auto;
            }
            .fe-pricing-card {
                background: var(--bg-surface-2);
                border: 1px solid var(--border);
                border-radius: var(--radius);
                padding: 36px 30px;
                display: flex;
                flex-direction: column;
                transition: all var(--transition);
                position: relative;
            }
            .fe-pricing-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-card); }
            .fe-pricing-card.featured { border-color: var(--accent); }
            .fe-pricing-popular {
                position: absolute;
                top: -12px;
                left: 50%;
                transform: translateX(-50%);
                font-size: 0.65rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.1em;
                padding: 4px 14px;
                border-radius: var(--radius-xs);
                background: var(--accent);
                color: #fff;
                white-space: nowrap;
            }
            .fe-pricing-plan { font-size: 1.25rem; font-weight: 600; color: var(--text-primary); margin-bottom: 8px; }
            .fe-pricing-model {
                font-size: 0.88rem;
                color: var(--text-muted);
                margin-bottom: 24px;
                padding-bottom: 24px;
                border-bottom: 1px solid var(--border);
                min-height: 68px;
            }
            .fe-pricing-features {
                list-style: none;
                display: flex;
                flex-direction: column;
                gap: 12px;
                margin-bottom: 28px;
                flex-grow: 1;
            }
            .fe-pricing-features li {
                font-size: 0.88rem;
                color: var(--text-secondary);
                display: flex;
                align-items: flex-start;
                gap: 10px;
                line-height: 1.45;
            }
            .fe-check { width: 16px; height: 16px; color: var(--accent); flex-shrink: 0; margin-top: 2px; }

            /* Compact Newsletter Strip */
            .fe-newsletter-section {
                padding: 64px 0;
                text-align: center;
            }
            .fe-newsletter {
                max-width: 520px;
                margin: 0 auto;
            }
            .fe-newsletter-title { font-size: 1.15rem; font-weight: 600; color: var(--text-primary); margin-bottom: 6px; }
            .fe-newsletter-desc { font-size: 0.88rem; color: var(--text-muted); margin-bottom: 20px; }
            .fe-newsletter-form { display: flex; gap: 10px; }
            .fe-newsletter-input {
                flex: 1;
                padding: 12px 16px;
                background: #ffffff;
                border: 1px solid var(--border-strong);
                border-radius: var(--radius-sm);
                color: var(--text-primary);
                font-family: var(--font);
                font-size: 0.88rem;
            }
            .fe-newsletter-input:focus { outline: none; border-color: var(--accent); }
            .fe-newsletter-btn {
                padding: 12px 24px;
                background: var(--accent);
                color: #fff;
                border: none;
                border-radius: var(--radius-sm);
                font-weight: 600;
                font-size: 0.88rem;
                cursor: pointer;
                transition: all var(--transition);
                font-family: var(--font);
            }
            .fe-newsletter-btn:hover { background: var(--accent-hover); }

            /* Footer (Deep Forest Emerald anchor matching header) */
            .fe-footer {
                padding: 64px 0 36px;
                border-top: 1px solid rgba(17,24,39,0.12);
                background: #1c4b3d;
                color: #ecf4f1;
            }
            .fe-footer-grid {
                display: grid;
                grid-template-columns: 2fr 1fr 1fr 1fr;
                gap: 40px;
                margin-bottom: 44px;
            }
            .fe-footer-brand p { font-size: 0.85rem; color: #c7dcd5; line-height: 1.6; margin-bottom: 6px; max-width: 320px; }
            .fe-footer-heading { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #ffffff; margin-bottom: 16px; }
            .fe-footer-links { list-style: none; display: flex; flex-direction: column; gap: 10px; }
            .fe-footer-links a { font-size: 0.85rem; color: #d5e5df; text-decoration: none; transition: color var(--transition); }
            .fe-footer-links a:hover { color: #ffffff; }
            .fe-footer-bottom {
                padding-top: 24px;
                border-top: 1px solid rgba(255,255,255,0.16);
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 12px;
                font-size: 0.78rem;
                color: #c7dcd5;
            }

            /* Responsive */
            @media (max-width: 1024px) {
                .fe-hero-grid {
                    grid-template-columns: 1fr;
                    gap: 36px;
                }
                .fe-hero-portrait-wrap { max-width: 480px; margin: 0 auto; }
                .fe-value-bar { grid-template-columns: repeat(2, 1fr); gap: 16px; }
                .fe-value-item:nth-child(2n) { border-right: none; }
                .fe-bif-grid { grid-template-columns: 1fr; }
                .fe-steps { grid-template-columns: repeat(2, 1fr); }
                .fe-benefits-grid,
                .fe-testimonials-row { grid-template-columns: 1fr; }
                .fe-footer-grid { grid-template-columns: 1fr 1fr; gap: 28px; }
            }

            @media (max-width: 768px) {
                .fe-hero { padding: 40px 0 64px; }
                .fe-value-bar-section { margin-top: -28px; }
                .fe-value-bar { grid-template-columns: 1fr; }
                .fe-value-item { border-right: none; border-bottom: 1px solid var(--border); padding: 12px 8px; }
                .fe-value-item:last-child { border-bottom: none; }
                .fe-bif-card { grid-template-columns: 1fr; padding: 24px 24px 0 24px; }
                .fe-bif-content { padding-bottom: 12px; }
                .fe-bif-img { height: 220px; border-radius: 12px 12px 0 0; }
                .fe-cta-banner { padding: 28px 24px; }
                .fe-how, .fe-benefits, .fe-security, .fe-traction, .fe-pricing { padding: 48px 0; }
                .fe-hero-ctas { flex-direction: column; align-items: stretch; }
                .fe-steps,
                .fe-pricing-grid,
                .fe-security-features,
                .fe-footer-grid { grid-template-columns: 1fr; }
                .fe-newsletter-form { flex-direction: column; }
                .fe-footer-bottom { flex-direction: column; text-align: center; }
            }

            .fe-reveal {
                opacity: 0;
                transform: translateY(20px);
                transition: opacity 0.55s cubic-bezier(0.16,1,0.3,1), transform 0.55s cubic-bezier(0.16,1,0.3,1);
            }
            .fe-reveal.fe-visible { opacity: 1; transform: translateY(0); }
            </style>

            <div class="fe-home" id="main">

            <!-- SECTION 1: HERO -->
            <section class="fe-hero" id="hero">
                <div class="fe-container">
                    <div class="fe-hero-grid">
                        <div class="fe-hero-content">
                            <div class="fe-hero-eyebrow">KYC-Verified Private Capital Matching</div>
                            <h1 class="fe-hero-headline">Funding Easy.<br><em>Clear the path to growth.</em></h1>
                            <p class="fe-hero-desc">For entrepreneurs, access verified capital. For investors, discover vetted opportunities in a controlled, double opt-in workspace.</p>
                            <div class="fe-hero-ctas">
                                <a href="/signup?role=founder" class="fe-btn fe-btn-primary" data-link>I'm an Entrepreneur &rarr;</a>
                                <a href="/signup?role=investor" class="fe-btn fe-btn-secondary" data-link>I'm an Investor &rarr;</a>
                            </div>
                            <div class="fe-hero-microcopy">Free to apply · Private by default · No public profiles</div>
                        </div>

                        <div class="fe-hero-portrait-wrap">
                            <img src="/images/hero-founder.jpg" alt="Indian startup founder on Funding Easy" class="fe-hero-portrait-img">
                            <div class="fe-hero-float-badge">
                                <div class="fe-hero-float-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
                                </div>
                                <div class="fe-hero-float-text">Fueling Dreams.<br>Building Tomorrow.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- SECTION 1B: 4-COLUMN VALUE BAR -->
            <section class="fe-value-bar-section">
                <div class="fe-container">
                    <div class="fe-value-bar">
                        <div class="fe-value-item">
                            <div class="fe-value-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                            </div>
                            <div class="fe-value-title">Fast &amp; Simple</div>
                            <div class="fe-value-sub">Get started in minutes</div>
                        </div>
                        <div class="fe-value-item">
                            <div class="fe-value-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            </div>
                            <div class="fe-value-title">Trusted Platform</div>
                            <div class="fe-value-sub">KYC-verified &amp; transparent</div>
                        </div>
                        <div class="fe-value-item">
                            <div class="fe-value-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            </div>
                            <div class="fe-value-title">Curated Opportunities</div>
                            <div class="fe-value-sub">Quality over quantity</div>
                        </div>
                        <div class="fe-value-item">
                            <div class="fe-value-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z"/></svg>
                            </div>
                            <div class="fe-value-title">Mutual Growth</div>
                            <div class="fe-value-sub">For a stronger ecosystem</div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- SECTION 1C: BIFURCATION CARDS (ENTREPRENEURS vs INVESTORS) -->
            <section class="fe-bifurcation">
                <div class="fe-container">
                    <div class="fe-bif-grid">
                        <div class="fe-bif-card entrepreneur fe-reveal">
                            <div class="fe-bif-content">
                                <span class="fe-bif-pill">For Entrepreneurs</span>
                                <h2 class="fe-bif-title">Raise Capital with Confidence</h2>
                                <p class="fe-bif-desc">Upload your 9:16 founder pitch, connect with mandate-fit investors, and accelerate your business growth.</p>
                                <a href="/signup?role=founder" class="fe-btn fe-btn-primary" style="background:#1e40af;border-color:#1e40af;" data-link>Explore Opportunities &rarr;</a>
                            </div>
                            <div class="fe-bif-media">
                                <img src="/images/card-entrepreneur.jpg" alt="Entrepreneur raising capital" class="fe-bif-img">
                            </div>
                        </div>

                        <div class="fe-bif-card investor fe-reveal">
                            <div class="fe-bif-content">
                                <span class="fe-bif-pill">For Investors</span>
                                <h2 class="fe-bif-title">Discover Promising Opportunities</h2>
                                <p class="fe-bif-desc">Explore KYC-verified startups with structured diligence rooms and invest in high-conviction founders.</p>
                                <a href="/signup?role=investor" class="fe-btn fe-btn-primary" data-link>Explore Startups &rarr;</a>
                            </div>
                            <div class="fe-bif-media">
                                <img src="/images/card-investor.jpg" alt="Investor exploring startups" class="fe-bif-img">
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- SECTION 2: HOW IT WORKS (4-column balanced row) -->
            <section class="fe-how" id="how-it-works">
                <div class="fe-container">
                    <div class="fe-section-header-centered fe-reveal">
                        <div class="fe-section-label">How It Works</div>
                        <h2 class="fe-section-title">Four steps from verification to diligence</h2>
                        <p class="fe-section-subtitle">A structured workflow that protects founder confidentiality while giving investors pre-vetted deal flow.</p>
                    </div>
                    <div class="fe-steps">
                        <div class="fe-step fe-reveal">
                            <div class="fe-step-number">Step 01</div>
                            <div class="fe-step-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                            </div>
                            <h3 class="fe-step-title">Verify & Onboard</h3>
                            <p class="fe-step-desc">Complete KYC/AML screening and define your round details or investment mandate.</p>
                        </div>
                        <div class="fe-step fe-reveal">
                            <div class="fe-step-number">Step 02</div>
                            <div class="fe-step-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                            </div>
                            <h3 class="fe-step-title">Prepare Data Room</h3>
                            <p class="fe-step-desc">Upload your required 9:16 founder pitch video and mandatory diligence documents.</p>
                        </div>
                        <div class="fe-step fe-reveal">
                            <div class="fe-step-number">Step 03</div>
                            <div class="fe-step-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                            </div>
                            <h3 class="fe-step-title">Blind Mandate Match</h3>
                            <p class="fe-step-desc">Matched on stage, sector, ticket size, and geography before any identity is disclosed.</p>
                        </div>
                        <div class="fe-step fe-reveal">
                            <div class="fe-step-number">Step 04</div>
                            <div class="fe-step-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                            </div>
                            <h3 class="fe-step-title">Opt-In & Connect</h3>
                            <p class="fe-step-desc">Once both parties confirm interest, introductions and shared vault documents unlock.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- SECTION 3: WORKFLOW ADVANTAGES -->
            <section class="fe-benefits" id="benefits">
                <div class="fe-container">
                    <div class="fe-section-header-centered fe-reveal">
                        <div class="fe-section-label">Why Funding Easy</div>
                        <h2 class="fe-section-title">Built for signal over noise</h2>
                        <p class="fe-section-subtitle">Focused workflows for founders protecting their cap table and investors filtering for thesis alignment.</p>
                    </div>
                    <div class="fe-benefits-grid">
                        <div class="fe-benefit-card fe-reveal">
                            <div class="fe-benefit-kicker">Mandate Precision</div>
                            <h3 class="fe-benefit-title">No Off-Mandate Cold Decks</h3>
                            <p class="fe-benefit-desc">Structured profiles ensure investors only review startups inside their stage, sector, cheque, and regional criteria.</p>
                        </div>
                        <div class="fe-benefit-card fe-reveal">
                            <div class="fe-benefit-kicker">Confidentiality First</div>
                            <h3 class="fe-benefit-title">No Public Founder Directory</h3>
                            <p class="fe-benefit-desc">Personal contact details stay masked until both sides explicitly opt in to a mediated introduction.</p>
                        </div>
                        <div class="fe-benefit-card fe-reveal">
                            <div class="fe-benefit-kicker">Single Workspace</div>
                            <h3 class="fe-benefit-title">Pipeline, Meetings & Vault</h3>
                            <p class="fe-benefit-desc">Manage investor interest, coordinated intro calls, and document permissions from one centralized dashboard.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- SECTION 4: ACCESS & CONFIDENTIALITY (Verified Participants & Permission-Based Access only) -->
            <section class="fe-security" id="security">
                <div class="fe-container">
                    <div class="fe-section-header-centered fe-reveal">
                        <div class="fe-section-label">Access & Confidentiality</div>
                        <h2 class="fe-section-title">Verified participants and permission-based access</h2>
                        <p class="fe-section-subtitle">Sensitive raise materials are shared strictly through mutual opt-in between vetted parties.</p>
                    </div>
                    <div class="fe-security-features fe-reveal">
                        <div class="fe-sec-feature">
                            <div class="fe-sec-title">Verified Participants</div>
                            <div class="fe-sec-desc">Founders and investors complete identity verification before participating in matching.</div>
                        </div>
                        <div class="fe-sec-feature">
                            <div class="fe-sec-title">Permission-Based Access</div>
                            <div class="fe-sec-desc">Control who views your profile and diligence materials—shared only after mutual opt-in.</div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- SECTION 5: TESTIMONIALS -->
            <section class="fe-traction" id="traction">
                <div class="fe-container">
                    <div class="fe-section-header-centered fe-reveal">
                        <div class="fe-section-label">Network Perspectives</div>
                        <h2 class="fe-section-title">What founders and investors value</h2>
                    </div>
                    <div class="fe-testimonials-row fe-reveal">
                        <div class="fe-testimonial">
                            <p class="fe-testimonial-quote">"Double opt-in meant every investor we spoke with had already confirmed mandate fit. Zero wasted meetings during our seed raise."</p>
                            <div class="fe-testimonial-author">
                                <div class="fe-testimonial-avatar">RK</div>
                                <div>
                                    <div class="fe-testimonial-name">Ravi Krishnan</div>
                                    <div class="fe-testimonial-role">Co-founder & CEO, NovaPay · Bangalore</div>
                                </div>
                            </div>
                        </div>
                        <div class="fe-testimonial">
                            <p class="fe-testimonial-quote">"Every founder profile is structured around traction, burn, and round goals. Our team saves hours of manual screening every week."</p>
                            <div class="fe-testimonial-author">
                                <div class="fe-testimonial-avatar">SL</div>
                                <div>
                                    <div class="fe-testimonial-name">Sarah Lim</div>
                                    <div class="fe-testimonial-role">Partner, Horizon Ventures · Singapore</div>
                                </div>
                            </div>
                        </div>
                        <div class="fe-testimonial">
                            <p class="fe-testimonial-quote">"Granular vault permissions gave us peace of mind sharing our cap table and financials only with investors actively in diligence."</p>
                            <div class="fe-testimonial-author">
                                <div class="fe-testimonial-avatar">AP</div>
                                <div>
                                    <div class="fe-testimonial-name">Arjun Patel</div>
                                    <div class="fe-testimonial-role">CTO, HealthStack · Pre-Seed</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- SECTION 6: PRICING -->
            <section class="fe-pricing" id="pricing">
                <div class="fe-container">
                    <div class="fe-section-header-centered fe-reveal">
                        <div class="fe-section-label">Pricing</div>
                        <h2 class="fe-section-title">Transparent, outcome-aligned access</h2>
                        <p class="fe-section-subtitle">Founders apply free with written fee terms disclosed upfront. Investors join under verified mandate access.</p>
                    </div>

                    <div class="fe-pricing-grid fe-reveal">
                        <div class="fe-pricing-card featured">
                            <div class="fe-pricing-popular">For Founders</div>
                            <div class="fe-pricing-plan">Founder Access</div>
                            <div class="fe-pricing-model">Free to apply. Success fee applies only upon committed capital from a platform introduction, disclosed in writing before acceptance.</div>
                            <ul class="fe-pricing-features">
                                <li><svg class="fe-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> KYC verification & private profile</li>
                                <li><svg class="fe-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Mandate-fit investor matching</li>
                                <li><svg class="fe-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Permissioned diligence vault</li>
                                <li><svg class="fe-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Double opt-in introductions & pipeline</li>
                            </ul>
                            <a href="/signup?role=founder" class="fe-btn fe-btn-primary" data-link style="width:100%">Apply as Founder</a>
                        </div>

                        <div class="fe-pricing-card">
                            <div class="fe-pricing-plan">Investor Access</div>
                            <div class="fe-pricing-model">Eligibility thresholds, pricing, and verification terms are provided upon application review. Accredited & institutional investors only.</div>
                            <ul class="fe-pricing-features">
                                <li><svg class="fe-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Verified founder deal flow</li>
                                <li><svg class="fe-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Stage, sector & ticket filters</li>
                                <li><svg class="fe-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Controlled diligence workspace</li>
                                <li><svg class="fe-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Private review until you opt in</li>
                            </ul>
                            <a href="/signup?role=investor" class="fe-btn fe-btn-secondary" data-link style="width:100%">Apply as Investor</a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- SECTION 6B: READY CTA BANNER -->
            <section class="fe-cta-banner-section">
                <div class="fe-container">
                    <div class="fe-cta-banner fe-reveal">
                        <div>
                            <h3>Ready to take the next step?</h3>
                            <p>Join verified founders and mandate-fit investors on Funding Easy today.</p>
                        </div>
                        <a href="/signup" class="fe-cta-banner-btn" data-link>Get Started &rarr;</a>
                    </div>
                </div>
            </section>

            <!-- SECTION 7: NEWSLETTER -->
            <section class="fe-newsletter-section">
                <div class="fe-container">
                    <div class="fe-newsletter fe-reveal">
                        <div class="fe-newsletter-title">Monthly Private-Market Brief</div>
                        <div class="fe-newsletter-desc">Active investor themes and fundraising notes—no spam.</div>
                        <form class="fe-newsletter-form" id="homeNewsletterForm">
                            <input type="email" id="homeNewsletterEmail" class="fe-newsletter-input" placeholder="Work email address" required aria-label="Email address">
                            <button type="submit" id="homeNewsletterBtn" class="fe-newsletter-btn">Subscribe</button>
                        </form>
                    </div>
                </div>
            </section>

            <!-- SECTION 8: FOOTER -->
            <footer class="fe-footer">
                <div class="fe-container">
                    <div class="fe-footer-grid">
                        <div class="fe-footer-brand">
                            <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path d="M6 4V20H8V13H11C13.21 13 15 11.21 15 9C15 6.79 13.21 5 11 5H6Z" fill="#FFFFFF"/>
                                    <path d="M14 12L17 15L22 9" stroke="#48c78e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                                <span style="font-weight:700;font-size:1.05rem;color:#ffffff">Funding</span><span style="font-weight:400;font-size:1.05rem;color:#c2d0c9">Easy</span>
                            </div>
                            <p>Private, KYC-verified capital matching for founders and mandate-fit investors.</p>
                            <p>Funding Easy Technologies Pvt Ltd · support@fundingeasy.in</p>
                        </div>
                        <div>
                            <div class="fe-footer-heading">Platform</div>
                            <ul class="fe-footer-links">
                                <li><a href="#how-it-works">How It Works</a></li>
                                <li><a href="#security">Security</a></li>
                                <li><a href="#pricing">Pricing</a></li>
                                <li><a href="/login" data-link>Sign In</a></li>
                            </ul>
                        </div>
                        <div>
                            <div class="fe-footer-heading">Company</div>
                            <ul class="fe-footer-links">
                                <li><a href="/about" data-link>About</a></li>
                                <li><a href="/faq" data-link>FAQ</a></li>
                                <li><a href="/contact" data-link>Contact Support</a></li>
                            </ul>
                        </div>
                        <div>
                            <div class="fe-footer-heading">Legal</div>
                            <ul class="fe-footer-links">
                                <li><a href="/privacy" data-link>Privacy Policy</a></li>
                                <li><a href="/terms" data-link>Terms of Service</a></li>
                                <li><a href="/security" data-link>Security Overview</a></li>
                            </ul>
                        </div>
                    </div>

                    <div class="fe-footer-bottom">
                        <div>&copy; 2026 Funding Easy Technologies Pvt Ltd. All rights reserved.</div>
                        <div>Private by default · Double opt-in introductions</div>
                    </div>
                </div>
            </footer>

            </div>
        `;
    }

    init() {
        const reveals = document.querySelectorAll('.fe-reveal');
        if (reveals.length && 'IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry, i) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add('fe-visible');
                        }, i * 60);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

            reveals.forEach(el => observer.observe(el));
        } else {
            reveals.forEach(el => el.classList.add('fe-visible'));
        }

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const id = anchor.getAttribute('href').substring(1);
                const target = document.getElementById(id);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        const newsletterForm = document.getElementById('homeNewsletterForm');
        const newsletterBtn = document.getElementById('homeNewsletterBtn');
        const newsletterEmail = document.getElementById('homeNewsletterEmail');
        if (newsletterForm && newsletterBtn) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                if (newsletterEmail && !newsletterEmail.value.trim()) return;
                newsletterBtn.textContent = 'Subscribed ✓';
                newsletterBtn.style.background = '#2e5e50';
                newsletterBtn.disabled = true;
                if (newsletterEmail) newsletterEmail.value = '';
            });
        }
    }
}
