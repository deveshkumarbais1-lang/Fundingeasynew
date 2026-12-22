import AbstractView from './AbstractView.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';
import { openMockPaymentModal } from '../utils/mockPayment.js';

const PRICING_DATA = {
    founders: {
        defaultCycle: 'quarterly',
        onboardingFee: '₹4,999',
        onboardingNote: 'One-time upfront fee covering KYC verification, 9:16 pitch moderation, and Readiness Center setup.',
        successFee: '2.5% – 3.5%',
        successFeeNote: 'Post-closing success fee strictly once committed capital clears.',
        creditBackCallout: '100% Credit-Back: Upfront onboarding and subscription fees are credited against your final success fee upon closing.',
        ctaLabel: 'Launch Your Raise',
        ctaHref: '/signup?role=entrepreneur',
        plans: {
            quarterly: {
                price: '₹4,999',
                period: '/ quarter',
                monthlyEquiv: '₹1,666 / month equivalent',
                strikePrice: null,
                savingsBadge: null
            },
            yearly: {
                price: '₹14,999',
                period: '/ year',
                monthlyEquiv: '₹1,250 / month equivalent',
                strikePrice: '₹19,996/year',
                savingsBadge: 'Save ₹4,997 (25% off)'
            }
        },
        features: [
            'Verified startup KYC badge',
            '9:16 vertical pitch upload & moderation',
            'Readiness Center diagnostic & checklist',
            'Permission-gated Diligence Vault (VDR, up to 2 GB storage)',
            'Admin-mediated double opt-in investor introductions'
        ]
    },
    investors: {
        defaultCycle: 'yearly',
        tiers: [
            {
                id: 'angel',
                name: 'Solo Angel / Syndicate',
                eyebrow: 'Individual & Syndicate Access',
                recommended: false,
                ctaLabel: 'Start Angel Access',
                ctaHref: '/signup?role=investor',
                plans: {
                    quarterly: {
                        price: '₹5,999',
                        period: '/ quarter',
                        monthlyEquiv: '₹2,000 / month equivalent',
                        strikePrice: null,
                        savingsBadge: null
                    },
                    yearly: {
                        price: '₹19,999',
                        period: '/ year',
                        monthlyEquiv: '₹1,667 / month equivalent',
                        strikePrice: '₹23,996/year',
                        savingsBadge: 'Save ₹3,997 (~17% off)'
                    }
                },
                features: [
                    'Mandate-filtered 9:16 pitch feed',
                    'KYC-verified investor badge',
                    'Permission-gated VDR viewing access',
                    'Double opt-in founder introduction requests',
                    'Deal bookmarking & watchlist tracking'
                ]
            },
            {
                id: 'institutional',
                name: 'Institutional / Family Office',
                eyebrow: 'Full Fund & Multi-Seat Access',
                recommended: true,
                ctaLabel: 'Activate Institutional Workspace',
                ctaHref: '/signup?role=investor',
                plans: {
                    quarterly: {
                        price: '₹24,999',
                        period: '/ quarter',
                        monthlyEquiv: '₹8,333 / month equivalent',
                        strikePrice: null,
                        savingsBadge: null
                    },
                    yearly: {
                        price: '₹79,999',
                        period: '/ year',
                        monthlyEquiv: '₹6,667 / month equivalent',
                        strikePrice: '₹99,996/year',
                        savingsBadge: 'Save ₹19,997 (20% off)'
                    }
                },
                features: [
                    'Everything in Solo Angel / Syndicate',
                    'Multi-seat Controlled Diligence Workspace',
                    'Active deal pipeline & stage tracking',
                    'Collaborative VDR annotations & syndication tools',
                    'Priority admin-mediated deal coordination'
                ]
            }
        ]
    },
    policyNotice: 'No Refund Policy: All onboarding, quarterly, and yearly subscription payments are strictly non-refundable. Once paid, the amount will not be refunded under any circumstances. GST applicable as per Indian tax regulations.'
};

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("Pricing & Access | Funding Easy");
        this.founderCycle = PRICING_DATA.founders.defaultCycle;
        this.investorCycle = PRICING_DATA.investors.defaultCycle;
    }

    async getHtml() {
        const f = PRICING_DATA.founders;
        const fPlan = f.plans[this.founderCycle];

        return `
            ${Navbar()}
            <style>
                .fe-pricing-page {
                    background: #FAF8F4;
                    color: #0F172A;
                    padding: 64px 20px 84px;
                    min-height: 78vh;
                    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                }
                .fe-pricing-wrap {
                    max-width: 1120px;
                    margin: 0 auto;
                }
                .fe-pricing-hero {
                    text-align: center;
                    max-width: 700px;
                    margin: 0 auto 48px;
                }
                .fe-pricing-pill {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 5px 12px;
                    border-radius: 999px;
                    background: #F7F1E3;
                    border: 1px solid rgba(184, 137, 51, 0.28);
                    color: #8A641E;
                    font-size: 0.72rem;
                    font-weight: 700;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    margin-bottom: 14px;
                }
                .fe-pricing-hero h1 {
                    font-family: 'Lora', Georgia, serif;
                    font-size: clamp(2rem, 4vw, 2.75rem);
                    font-weight: 500;
                    color: #111827;
                    margin: 0 0 12px;
                    line-height: 1.15;
                }
                .fe-pricing-hero p {
                    font-size: 1rem;
                    color: #475569;
                    margin: 0;
                    line-height: 1.6;
                }
                .fe-pricing-section {
                    background: #F3EFE6;
                    border: 1px solid rgba(17, 24, 39, 0.07);
                    border-radius: 18px;
                    padding: 36px 32px;
                    margin-bottom: 32px;
                }
                .fe-pricing-section.light {
                    background: #FFFFFF;
                    box-shadow: 0 8px 28px rgba(15, 23, 42, 0.04);
                }
                .fe-sec-head {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 16px;
                    margin-bottom: 26px;
                }
                .fe-sec-head h2 {
                    font-family: 'Lora', Georgia, serif;
                    font-size: 1.65rem;
                    font-weight: 500;
                    margin: 4px 0 0;
                    color: #111827;
                }
                .fe-sec-kicker {
                    font-size: 0.72rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.08em;
                    color: #1C4B3D;
                }
                .fe-toggle-group {
                    display: inline-flex;
                    background: #E8E3D8;
                    border-radius: 999px;
                    padding: 4px;
                    gap: 4px;
                }
                .fe-toggle-btn {
                    border: none;
                    background: transparent;
                    color: #475569;
                    font-size: 0.84rem;
                    font-weight: 600;
                    padding: 8px 18px;
                    border-radius: 999px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .fe-toggle-btn.active {
                    background: #1C4B3D;
                    color: #FFFFFF;
                    box-shadow: 0 4px 12px rgba(28, 75, 61, 0.22);
                }
                .fe-founder-card {
                    background: #FFFFFF;
                    border: 1.5px solid #1C4B3D;
                    border-radius: 16px;
                    padding: 32px;
                    box-shadow: 0 12px 32px rgba(28, 75, 61, 0.08);
                    display: grid;
                    grid-template-columns: 1.05fr 0.95fr;
                    gap: 32px;
                    align-items: start;
                }
                .fe-investor-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 24px;
                }
                .fe-tier-card {
                    position: relative;
                    background: #FAF8F4;
                    border: 1px solid rgba(17, 24, 39, 0.1);
                    border-radius: 16px;
                    padding: 30px;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    transition: transform 0.2s ease, box-shadow 0.2s ease;
                }
                .fe-tier-card:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 14px 32px rgba(15, 23, 42, 0.07);
                }
                .fe-tier-card.recommended {
                    background: #FFFFFF;
                    border: 2px solid #1C4B3D;
                    box-shadow: 0 14px 36px rgba(28, 75, 61, 0.1);
                }
                .fe-rec-badge {
                    position: absolute;
                    top: -12px;
                    left: 24px;
                    background: #1C4B3D;
                    color: #FFFFFF;
                    font-size: 0.7rem;
                    font-weight: 700;
                    letter-spacing: 0.05em;
                    text-transform: uppercase;
                    padding: 4px 12px;
                    border-radius: 999px;
                }
                .fe-price-block {
                    transition: opacity 0.2s ease, transform 0.2s ease;
                    margin: 14px 0 18px;
                }
                .fe-price-block.is-updating {
                    opacity: 0.25;
                    transform: translateY(4px);
                }
                .fe-strike {
                    font-size: 0.9rem;
                    color: #94A3B8;
                    text-decoration: line-through;
                    margin-right: 8px;
                    font-weight: 500;
                }
                .fe-save-badge {
                    display: inline-block;
                    background: #ECFDF5;
                    border: 1px solid #A7F3D0;
                    color: #065F46;
                    font-size: 0.74rem;
                    font-weight: 700;
                    padding: 3px 9px;
                    border-radius: 999px;
                    vertical-align: middle;
                }
                .fe-price-main {
                    font-size: 2.25rem;
                    font-weight: 700;
                    color: #1C4B3D;
                    line-height: 1.15;
                    margin-top: 6px;
                }
                .fe-price-period {
                    font-size: 0.92rem;
                    font-weight: 500;
                    color: #64748B;
                }
                .fe-price-equiv {
                    font-size: 0.82rem;
                    color: #475569;
                    margin-top: 4px;
                }
                .fe-meta-strip {
                    background: #F8FAF9;
                    border: 1px solid #D1DFD8;
                    border-radius: 10px;
                    padding: 12px 14px;
                    margin-bottom: 14px;
                    font-size: 0.85rem;
                    color: #334155;
                }
                .fe-credit-callout {
                    background: #F7F1E3;
                    border: 1px solid rgba(184, 137, 51, 0.35);
                    border-left: 4px solid #B88933;
                    border-radius: 8px;
                    padding: 12px 14px;
                    font-size: 0.84rem;
                    color: #5C4312;
                    line-height: 1.5;
                    margin-bottom: 18px;
                }
                .fe-feature-list {
                    list-style: none;
                    padding: 0;
                    margin: 0 0 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 11px;
                    font-size: 0.9rem;
                    color: #334155;
                }
                .fe-feature-list li {
                    display: flex;
                    gap: 10px;
                    align-items: flex-start;
                }
                .fe-check {
                    color: #1C4B3D;
                    font-weight: 700;
                    flex-shrink: 0;
                }
                .fe-cta-primary {
                    display: block;
                    width: 100%;
                    text-align: center;
                    background: #1C4B3D;
                    color: #FFFFFF !important;
                    padding: 13px 20px;
                    border-radius: 8px;
                    font-weight: 600;
                    font-size: 0.94rem;
                    text-decoration: none;
                    transition: background 0.18s ease;
                }
                .fe-cta-primary:hover { background: #14372D; }
                .fe-cta-secondary {
                    display: block;
                    width: 100%;
                    text-align: center;
                    background: #FFFFFF;
                    color: #1C4B3D !important;
                    border: 1.5px solid #1C4B3D;
                    padding: 12px 20px;
                    border-radius: 8px;
                    font-weight: 600;
                    font-size: 0.94rem;
                    text-decoration: none;
                    transition: background 0.18s ease;
                }
                .fe-cta-secondary:hover { background: #EDF5F1; }
                .fe-policy-notice {
                    background: #FEF2F2;
                    border: 1px solid #FECACA;
                    border-left: 5px solid #B91C1C;
                    border-radius: 12px;
                    padding: 18px 22px;
                    font-size: 0.88rem;
                    color: #7F1D1D;
                    line-height: 1.6;
                }
                .fe-policy-notice a {
                    color: #7F1D1D;
                    font-weight: 700;
                    text-decoration: underline;
                }
                @media (max-width: 860px) {
                    .fe-pricing-section { padding: 24px 18px; }
                    .fe-founder-card,
                    .fe-investor-grid { grid-template-columns: 1fr; }
                }
            </style>

            <main id="main" class="fe-pricing-page">
                <div class="fe-pricing-wrap">
                    <div class="fe-pricing-hero">
                        <div class="fe-pricing-pill">✦ 100% Paid, Verified Private Capital Network</div>
                        <h1>Simple, transparent pricing for founders and investors</h1>
                        <p>No free tiers. Every participant completes paid onboarding and KYC verification to ensure high-signal, committed deal flow.</p>
                    </div>

                    <!-- SECTION 1: FOUNDERS & STARTUPS -->
                    <section class="fe-pricing-section" aria-labelledby="founders-pricing-heading">
                        <div class="fe-sec-head">
                            <div>
                                <div class="fe-sec-kicker">Side 1 · Paid Platform + Credit-Back Success Fee</div>
                                <h2 id="founders-pricing-heading">For Founders &amp; Startups</h2>
                            </div>
                            <div class="fe-toggle-group" role="group" aria-label="Founder billing cycle">
                                <button type="button" class="fe-toggle-btn ${this.founderCycle === 'quarterly' ? 'active' : ''}" data-founder-cycle="quarterly" aria-pressed="${this.founderCycle === 'quarterly'}">Quarterly</button>
                                <button type="button" class="fe-toggle-btn ${this.founderCycle === 'yearly' ? 'active' : ''}" data-founder-cycle="yearly" aria-pressed="${this.founderCycle === 'yearly'}">Yearly</button>
                            </div>
                        </div>

                        <div class="fe-founder-card">
                            <div>
                                <div style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#1C4B3D;">Platform &amp; VDR Subscription</div>
                                <div class="fe-price-block" id="founderPriceBlock">
                                    <div id="founderDiscountRow" style="min-height:24px;${fPlan.strikePrice ? '' : 'display:none;'}">
                                        <span class="fe-strike" id="founderStrike">${fPlan.strikePrice || ''}</span>
                                        <span class="fe-save-badge" id="founderBadge">${fPlan.savingsBadge || ''}</span>
                                    </div>
                                    <div class="fe-price-main"><span id="founderPrice">${fPlan.price}</span> <span class="fe-price-period" id="founderPeriod">${fPlan.period}</span></div>
                                    <div class="fe-price-equiv" id="founderEquiv">${fPlan.monthlyEquiv}</div>
                                </div>

                                <div class="fe-meta-strip">
                                    <strong>One-Time Onboarding / Readiness Fee:</strong> ${f.onboardingFee}
                                    <div style="font-size:0.79rem;color:#64748B;margin-top:3px;">${f.onboardingNote}</div>
                                </div>
                                <div class="fe-meta-strip">
                                    <strong>Post-Closing Success Fee:</strong> ${f.successFee}
                                    <div style="font-size:0.79rem;color:#64748B;margin-top:3px;">${f.successFeeNote}</div>
                                </div>
                                <div class="fe-credit-callout">
                                    <strong>${f.creditBackCallout.split(':')[0]}:</strong>${f.creditBackCallout.slice(f.creditBackCallout.indexOf(':') + 1)}
                                </div>
                            </div>

                            <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%;">
                                <div>
                                    <div style="font-size:0.84rem;font-weight:700;color:#0F172A;margin-bottom:14px;">Included Features</div>
                                    <ul class="fe-feature-list">
                                        ${f.features.map(item => `<li><span class="fe-check">✓</span><span>${item}</span></li>`).join('')}
                                    </ul>
                                </div>
                                <button type="button" id="founderMockPayBtn" class="fe-cta-primary" style="width:100%; border:none; cursor:pointer;">${f.ctaLabel}</button>
                            </div>
                        </div>
                    </section>

                    <!-- SECTION 2: INVESTORS & INSTITUTIONS -->
                    <section class="fe-pricing-section light" aria-labelledby="investors-pricing-heading">
                        <div class="fe-sec-head">
                            <div>
                                <div class="fe-sec-kicker">Side 2 · Verified Angel &amp; Institutional Tiers</div>
                                <h2 id="investors-pricing-heading">For Investors &amp; Institutions</h2>
                            </div>
                            <div class="fe-toggle-group" role="group" aria-label="Investor billing cycle">
                                <button type="button" class="fe-toggle-btn ${this.investorCycle === 'quarterly' ? 'active' : ''}" data-investor-cycle="quarterly" aria-pressed="${this.investorCycle === 'quarterly'}">Quarterly</button>
                                <button type="button" class="fe-toggle-btn ${this.investorCycle === 'yearly' ? 'active' : ''}" data-investor-cycle="yearly" aria-pressed="${this.investorCycle === 'yearly'}">Yearly</button>
                            </div>
                        </div>

                        <div class="fe-investor-grid">
                            ${PRICING_DATA.investors.tiers.map(tier => {
                                const plan = tier.plans[this.investorCycle];
                                return `
                                    <div class="fe-tier-card ${tier.recommended ? 'recommended' : ''}" data-tier-card="${tier.id}">
                                        ${tier.recommended ? '<span class="fe-rec-badge">Recommended</span>' : ''}
                                        <div>
                                            <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#1C4B3D;margin-bottom:4px;">${tier.eyebrow}</div>
                                            <h3 style="font-size:1.35rem;font-weight:700;margin:0;color:#0F172A;">${tier.name}</h3>

                                            <div class="fe-price-block" id="invPriceBlock-${tier.id}">
                                                <div id="invDiscountRow-${tier.id}" style="min-height:24px;${plan.strikePrice ? '' : 'display:none;'}">
                                                    <span class="fe-strike" id="invStrike-${tier.id}">${plan.strikePrice || ''}</span>
                                                    <span class="fe-save-badge" id="invBadge-${tier.id}">${plan.savingsBadge || ''}</span>
                                                </div>
                                                <div class="fe-price-main"><span id="invPrice-${tier.id}">${plan.price}</span> <span class="fe-price-period" id="invPeriod-${tier.id}">${plan.period}</span></div>
                                                <div class="fe-price-equiv" id="invEquiv-${tier.id}">${plan.monthlyEquiv}</div>
                                            </div>

                                            <ul class="fe-feature-list">
                                                ${tier.features.map(item => `<li><span class="fe-check">✓</span><span>${item}</span></li>`).join('')}
                                            </ul>
                                        </div>
                                        <button type="button" class="${tier.recommended ? 'fe-cta-primary' : 'fe-cta-secondary'} investor-mock-pay-btn" data-tier-id="${tier.id}" style="width:100%; cursor:pointer;">${tier.ctaLabel}</button>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </section>

                    <!-- REQUIRED NO REFUND NOTICE -->
                    <div class="fe-policy-notice" role="note" aria-label="No Refund Policy Notice">
                        <strong>No Refund Policy:</strong> All onboarding, quarterly, and yearly subscription payments are strictly non-refundable. Once paid, the amount will not be refunded under any circumstances. GST applicable as per Indian tax regulations. Read full details in our <a href="/terms" data-link>Terms of Service</a> and <a href="/refund-policy" data-link>Refund &amp; Cancellation Policy</a>.
                    </div>
                </div>
            </main>
            ${Footer()}
        `;
    }

    init() {
        const swapPrice = (blockEl, applyFn) => {
            if (!blockEl) { applyFn(); return; }
            blockEl.classList.add('is-updating');
            setTimeout(() => {
                applyFn();
                blockEl.classList.remove('is-updating');
            }, 120);
        };

        // Independent Founder Toggle
        document.querySelectorAll('[data-founder-cycle]').forEach(btn => {
            btn.addEventListener('click', () => {
                const cycle = btn.dataset.founderCycle;
                if (this.founderCycle === cycle) return;
                this.founderCycle = cycle;
                document.querySelectorAll('[data-founder-cycle]').forEach(b => {
                    const active = b.dataset.founderCycle === cycle;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-pressed', active ? 'true' : 'false');
                });
                const plan = PRICING_DATA.founders.plans[cycle];
                swapPrice(document.getElementById('founderPriceBlock'), () => {
                    const row = document.getElementById('founderDiscountRow');
                    const strike = document.getElementById('founderStrike');
                    const badge = document.getElementById('founderBadge');
                    const price = document.getElementById('founderPrice');
                    const period = document.getElementById('founderPeriod');
                    const equiv = document.getElementById('founderEquiv');
                    if (row) row.style.display = plan.strikePrice ? 'block' : 'none';
                    if (strike) strike.textContent = plan.strikePrice || '';
                    if (badge) badge.textContent = plan.savingsBadge || '';
                    if (price) price.textContent = plan.price;
                    if (period) period.textContent = plan.period;
                    if (equiv) equiv.textContent = plan.monthlyEquiv;
                });
            });
        });

        const parseRupees = (str) => parseInt(String(str || '').replace(/[^\d]/g, ''), 10) || 0;
        const founderPayBtn = document.getElementById('founderMockPayBtn');
        if (founderPayBtn) {
            founderPayBtn.addEventListener('click', () => {
                const cycle = this.founderCycle === 'yearly' ? 'Yearly' : 'Quarterly';
                const plan = PRICING_DATA.founders.plans[this.founderCycle];
                openMockPaymentModal({
                    planName: 'Founder Platform & VDR',
                    billingCycle: cycle,
                    amount: parseRupees(plan.price),
                    onboardingFee: parseRupees(PRICING_DATA.founders.onboardingFee),
                    role: 'founder'
                });
            });
        }
        document.querySelectorAll('.investor-mock-pay-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tier = PRICING_DATA.investors.tiers.find(t => t.id === btn.dataset.tierId);
                if (!tier) return;
                const cycle = this.investorCycle === 'yearly' ? 'Yearly' : 'Quarterly';
                const plan = tier.plans[this.investorCycle];
                openMockPaymentModal({
                    planName: tier.name,
                    billingCycle: cycle,
                    amount: parseRupees(plan.price),
                    onboardingFee: 0,
                    role: 'investor'
                });
            });
        });

        // Independent Investor Toggle
        document.querySelectorAll('[data-investor-cycle]').forEach(btn => {
            btn.addEventListener('click', () => {
                const cycle = btn.dataset.investorCycle;
                if (this.investorCycle === cycle) return;
                this.investorCycle = cycle;
                document.querySelectorAll('[data-investor-cycle]').forEach(b => {
                    const active = b.dataset.investorCycle === cycle;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-pressed', active ? 'true' : 'false');
                });
                PRICING_DATA.investors.tiers.forEach(tier => {
                    const plan = tier.plans[cycle];
                    swapPrice(document.getElementById(`invPriceBlock-${tier.id}`), () => {
                        const row = document.getElementById(`invDiscountRow-${tier.id}`);
                        const strike = document.getElementById(`invStrike-${tier.id}`);
                        const badge = document.getElementById(`invBadge-${tier.id}`);
                        const price = document.getElementById(`invPrice-${tier.id}`);
                        const period = document.getElementById(`invPeriod-${tier.id}`);
                        const equiv = document.getElementById(`invEquiv-${tier.id}`);
                        if (row) row.style.display = plan.strikePrice ? 'block' : 'none';
                        if (strike) strike.textContent = plan.strikePrice || '';
                        if (badge) badge.textContent = plan.savingsBadge || '';
                        if (price) price.textContent = plan.price;
                        if (period) period.textContent = plan.period;
                        if (equiv) equiv.textContent = plan.monthlyEquiv;
                    });
                });
            });
        });
    }
}
