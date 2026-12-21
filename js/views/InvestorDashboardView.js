import AbstractView from './AbstractView.js';
import SparklineChart from '../components/SparklineChart.js';
import { ACCESS_STATE, getActionStateToken } from '../utils/access_matrix.js';
import { apiRequest, clearLocalAuthStorage } from '../utils/api.js';

export default class InvestorDashboardView extends AbstractView {
    // Enums for strict state values
    static SEVERITY = {
        INFO: "info",
        WARNING: "warning",
        URGENT: "urgent",
        BLOCKED: "blocked",
    };
    static UPDATE_TYPE = {
        RECENT_CHANGE: "recent_change",
        RISK: "risk",
    };

    // Vector SVG Icons for premium dark mode aesthetics
    static ICONS = {
        HOME: `<svg class="nav-svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; vertical-align:middle; margin-right:8px;"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
        DISCOVER: `<svg class="nav-svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; vertical-align:middle; margin-right:8px;"><circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2 6.3-6.4 2.1 2-6.3z"/></svg>`,
        WATCHLIST: `<svg class="nav-svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; vertical-align:middle; margin-right:8px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
        DEALS: `<svg class="nav-svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; vertical-align:middle; margin-right:8px;"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
        DILIGENCE: `<svg class="nav-svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; vertical-align:middle; margin-right:8px;"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
        MEETINGS: `<svg class="nav-svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; vertical-align:middle; margin-right:8px;"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
        PORTFOLIO: `<svg class="nav-svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; vertical-align:middle; margin-right:8px;"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
        VDR: `<svg class="nav-svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; vertical-align:middle; margin-right:8px;"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>`,
        INSIGHTS: `<svg class="nav-svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; vertical-align:middle; margin-right:8px;"><line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/></svg>`,
        SEARCH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; display:block;"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
        BELL: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; display:block;"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
        SETTINGS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:12px; height:12px; display:inline-block; vertical-align:middle;"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
        PROFILE: `<svg class="nav-svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; vertical-align:middle; margin-right:8px;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
        ACCOUNT: `<svg class="nav-svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px; height:16px; vertical-align:middle; margin-right:8px;"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
        INFO: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:14px; height:14px; display:inline-block; vertical-align:middle; margin-right:4px;"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`
    };

    constructor() {
        super();
        this.setTitle("Investor Workspace | Funding Easy");
        // Initialize normalized dashboard state
        const rawPayload = {};
        this.state = this.normalizeDashboardData(rawPayload);
    }
    // Helper to retrieve inline SVG icons from the static ICONS map
    getIcon(name) {
        return InvestorDashboardView.ICONS[name] || '';
    }

    escapeHtml(val) {
        return String(val ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // Central Telemetry Utility for dashboard observability
    logTelemetry(event, data = {}) {
        const logEntry = {
            timestamp: new Date().toISOString(),
            activeTab: this.state.activeTab,
            event,
            data
        };
        console.log(`[Telemetry - Investor Dashboard]`, logEntry);
        this.state.telemetryLogs = this.state.telemetryLogs || [];
        this.state.telemetryLogs.unshift(logEntry);
        this.saveStateToLocalStorage();
    }

    // Primitives standardizers:
    renderStatCard(id, label, value, delta, context, colorVar) {
        return `
            <div class="metric-card metric-card-trigger" data-tab="${id}" style="cursor: pointer; background: #ffffff; border: 1px solid var(--inv-divider); padding: 14px 16px; border-radius: 10px; box-shadow: 0 2px 8px rgba(15,23,42,0.03); transition: transform 0.2s, box-shadow 0.2s;" onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 8px 20px rgba(15,23,42,0.07)'" onmouseout="this.style.transform='none';this.style.boxShadow='0 2px 8px rgba(15,23,42,0.03)'">
                <div class="metric-label" style="font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px; color: var(--inv-text-secondary);">${label}</div>
                <div style="display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap;">
                    <div class="metric-value" style="font-size: 1.45rem; color: var(${colorVar}); font-weight: 700; margin: 0; line-height: 1.15;">${value}</div>
                    ${delta ? `<span style="font-size: 0.68rem; font-weight: 600; background: rgba(28,75,61,0.10); color: #1c4b3d; padding: 2px 7px; border-radius: 999px;">${delta}</span>` : ''}
                </div>
                <div class="text-xs text-muted" style="margin-top: 6px; font-size: 0.72rem; color: var(--inv-text-secondary);">${context || 'Sourced / Flow'}</div>
            </div>
        `;
    }

    renderBadge(text, type = 'info') {
        let bg = 'rgba(17,24,39,0.06)';
        let border = 'var(--inv-divider)';
        let color = 'var(--inv-text-primary)';
        if (type === 'success') {
            bg = 'rgba(22, 101, 52, 0.10)';
            border = 'rgba(22, 101, 52, 0.25)';
            color = 'var(--inv-success)';
        } else if (type === 'warning') {
            bg = 'rgba(180, 83, 9, 0.10)';
            border = 'rgba(180, 83, 9, 0.25)';
            color = 'var(--inv-warning)';
        } else if (type === 'danger' || type === 'error' || type === 'urgent' || type === 'blocked') {
            bg = 'rgba(185, 28, 28, 0.10)';
            border = 'rgba(185, 28, 28, 0.25)';
            color = 'var(--inv-error)';
        } else if (type === 'premium') {
            bg = 'rgba(46, 107, 89, 0.10)';
            border = 'rgba(46, 107, 89, 0.25)';
            color = 'var(--inv-premium)';
        }
        return `<span class="badge" style="background: ${bg}; border: 1px solid ${border}; color: ${color}; padding: 3px 10px; font-size: 0.65rem; border-radius: 4px; font-weight: 600; white-space: nowrap; display: inline-flex; align-items: center; gap: 4px;">${text}</span>`;
    }

    renderEmptyState(title, description) {
        return `
            <div class="flex flex-col items-center justify-center text-muted" style="padding: 48px; text-align: center; border: 1px dashed var(--inv-divider); border-radius: 8px; margin: 32px; background: rgba(255,255,255,0.01);">
                <div style="font-size: 2.5rem; margin-bottom: 16px; opacity: 0.6;">📦</div>
                <h3 class="font-semibold" style="font-size: 1.1rem; color: var(--inv-text-primary); margin-bottom: 8px;">${title}</h3>
                <p style="font-size: 0.875rem; max-width: 320px; line-height: 1.5; color: var(--inv-text-secondary);">${description}</p>
            </div>
        `;
    }

    renderTableWrapper(headers, rowsHtml) {
        return `
            <div style="overflow-x: auto; width: 100%;">
                <table style="width: 100%; border-collapse: collapse; text-align: left; vertical-align: middle;">
                    <thead>
                        <tr style="border-bottom: 1px solid var(--inv-divider);">
                            ${headers.map(h => `<th style="padding: 12px 16px; color: var(--inv-text-secondary); font-size: 0.75rem; text-transform: uppercase; font-weight: 600;">${h}</th>`).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>
            </div>
        `;
    }

    // Transform raw payload into structured dashboard state
// Transform raw payload into structured dashboard state
    normalizeDashboardData(raw) {
        const data = raw || {};
        // Account data
        const account = {
            name: data.firmName || "Acme Ventures",
            tier: data.tier || "Series A",
            initials: "JD",
            mandates: [
                { name: "FinTech", active: true },
                { name: "AI/ML", active: true },
                { name: "HealthTech", active: false }
            ]
        };
        // KPI cards
        const kpi = (data.kpi || [
            { id: "discover", label: "New Deals in Discover", delta: "+1", context: "", sparklineData: [2,3,4,5,6,6,7], colorVar: '--inv-accent' },
            { id: "deals", label: "Deals in Diligence", delta: "", context: "Omega Shield data room updated", sparklineData: [0,0,0,0,0,0,1], colorVar: '--inv-warning' },
            { id: "meetings", label: "Meetings This Week", value: 1, delta: "", context: "Next: Aurora Climate (Today 2:00 PM)", sparklineData: [0,0,0,0,0,0,1], colorVar: '--inv-text-primary' },
        ]).map(k => ({
            ...k,
            sparklineData: k.sparklineData || [],
        }));
        // Opportunities list
        const opportunities = (data.opportunities || [
            {
                id: "opp1",
                name: "Omega Shield",
                matchPct: 94,
                stage: "Negotiation",
                thesisFit: "High",
                recentChange: "Updated term sheet",
                risk: "Low",
                accessState: ACCESS_STATE.OPEN_VDR,
                ctaLabel: "Open VDR",
            },
            {
                id: "opp2",
                name: "Zenith SaaS",
                matchPct: 94,
                stage: "Series A",
                thesisFit: "High",
                recentChange: "Matched 5d ago",
                risk: "Low",
                accessState: ACCESS_STATE.REQUEST_VDR,
                ctaLabel: "Request VDR",
            },
            {
                id: "opp3",
                name: "AeroSpace Logix",
                matchPct: 92,
                stage: "Seed",
                thesisFit: "Direct Fit",
                recentChange: "Sourced 2d ago",
                risk: "Medium",
                accessState: ACCESS_STATE.REQUEST_VDR,
                ctaLabel: "Request VDR",
            },
        ]);
        // Alerts queue
        const alerts = (data.alerts || [
            {
                id: "alert1",
                severity: "urgent",
                title: "KYC Escalation Required",
                counterparty: "John Vance",
                deadline: "2h",
                description: "Identity verification failed.",
                ctaLabel: "Resolve",
            },
            {
                id: "alert2",
                severity: "warning",
                title: "SLA Warning",
                counterparty: "Nova Health",
                deadline: "3d",
                description: "Document request pending.",
                ctaLabel: "Review",
            },
        ]);
        return { account, kpi, opportunities, alerts };
    }

    async getHtml() {
        return `
            <style>
                .inv-layout {
                    --inv-bg: #f7faf8;
                    --inv-surface: #ffffff;
                    --inv-surface-2: #edf3f0;
                    --inv-surface-hover: #e5eeea;
                    --inv-text-primary: #111827;
                    --inv-text-secondary: #52606d;
                    --inv-divider: rgba(17, 24, 39, 0.10);
                    --inv-accent: #2e6b59;
                    --inv-accent-hover: #235345;
                    --inv-premium: #2e6b59;
                    --inv-success: #166534;
                    --inv-warning: #9a5409;
                    --inv-error: #991b1b;
                }

                .inv-layout {
                    display: flex;
                    width: 100%;
                    height: 100vh; background: var(--inv-bg); color: var(--inv-text-primary);
                    font-family: 'Inter', sans-serif; overflow: hidden;
                }

                .inv-mobile-topbar {
                    display: none;
                }
                .inv-mobile-backdrop {
                    display: none;
                }

                @media (max-width: 1280px) {
                    .inv-right-rail { display: none !important; }
                }
                @media (max-width: 960px) {
                    .inv-layout {
                        flex-direction: column;
                        height: auto;
                        min-height: 100vh;
                        overflow: visible;
                        overflow-x: hidden;
                    }
                    .inv-mobile-topbar {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        padding: 12px 16px;
                        background: var(--inv-surface);
                        border-bottom: 1px solid var(--inv-divider);
                        position: sticky;
                        top: 0;
                        z-index: 900;
                        width: 100%;
                    }
                    .inv-mobile-nav-btn {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        width: 40px;
                        height: 40px;
                        border-radius: 8px;
                        border: 1px solid var(--inv-divider);
                        background: var(--inv-surface-2);
                        color: var(--inv-text-primary);
                        cursor: pointer;
                    }
                    .inv-left-rail {
                        position: fixed !important;
                        top: 0;
                        left: 0;
                        bottom: 0;
                        width: 260px !important;
                        max-width: 82vw;
                        height: 100vh !important;
                        transform: translateX(-100%);
                        transition: transform 0.25s ease;
                        z-index: 1001;
                        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
                    }
                    .inv-left-rail.mobile-open {
                        transform: translateX(0);
                    }
                    .inv-mobile-backdrop.active {
                        display: block;
                        position: fixed;
                        inset: 0;
                        background: rgba(0, 0, 0, 0.65);
                        z-index: 1000;
                    }
                    .inv-center {
                        width: 100%;
                        height: auto !important;
                        min-height: calc(100vh - 65px);
                        overflow-y: visible !important;
                    }
                    .global-top-bar {
                        position: static !important;
                        padding: 12px 16px;
                        justify-content: flex-end;
                        border-bottom: 1px solid var(--inv-divider);
                    }
                    .view-header {
                        padding: 16px !important;
                        flex-wrap: wrap;
                        gap: 12px;
                    }
                    .dash-grid,
                    .insights-grid {
                        grid-template-columns: 1fr !important;
                        padding: 16px !important;
                        gap: 16px !important;
                    }
                    .recent-activity-list,
                    .filter-chips-container {
                        padding-left: 16px !important;
                        padding-right: 16px !important;
                    }
                    .startup-card-inner {
                        flex-direction: column !important;
                        height: auto !important;
                    }
                    .video-section {
                        flex: 0 0 auto !important;
                        height: 220px;
                        border-right: none !important;
                        border-bottom: 1px solid var(--inv-divider);
                    }
                    .data-section {
                        padding: 16px !important;
                    }
                    .filter-sidebar {
                        width: min(380px, 100vw) !important;
                    }
                    .kanban-board {
                        padding: 16px !important;
                        height: auto !important;
                    }
                    .kanban-col {
                        flex: 0 0 280px !important;
                    }
                }

                /* Utilities */
                h1, h2, h3, p { margin: 0; padding: 0; }
                .text-sm { font-size: 0.875rem; } .text-xs { font-size: 0.75rem; }
                .font-medium { font-weight: 500; } .font-semibold { font-weight: 600; }
                .text-muted { color: var(--inv-text-secondary); }
                .flex { display: flex; } .flex-col { display: flex; flex-direction: column; }
                .items-center { align-items: center; } .justify-between { justify-content: space-between; }
                .gap-2 { gap: 8px; } .gap-3 { gap: 12px; } .gap-4 { gap: 16px; }
                .p-4 { padding: 16px; } .p-6 { padding: 24px; }
                
                /* Buttons */
                .btn {
                    padding: 8px 16px; border-radius: 6px; font-size: 0.875rem; font-weight: 600;
                    cursor: pointer; border: 1px solid transparent; transition: all 0.2s;
                    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
                }
                .btn:focus-visible, a:focus-visible, select:focus-visible, textarea:focus-visible, input:focus-visible, [role="button"]:focus-visible, [tabindex]:focus-visible {
                    outline: 2px solid var(--inv-accent) !important;
                    outline-offset: 3px !important;
                    box-shadow: 0 0 0 4px rgba(47, 107, 94, 0.25) !important;
                }
                .btn-sm { padding: 6px 12px; font-size: 0.75rem; }
                .btn-primary { background: var(--inv-accent); color: #fff; }
                .btn-primary:hover { background: var(--inv-accent-hover); }
                .btn-outline { background: transparent; border-color: var(--inv-divider); color: var(--inv-text-primary); }
                .btn-outline:hover { background: var(--inv-surface-2); }
                .btn-success { background: rgba(94, 143, 99, 0.1); color: var(--inv-success); border-color: var(--inv-success); }
                .btn-danger { background: rgba(168, 92, 104, 0.1); color: var(--inv-error); border-color: var(--inv-error); }

                /* Global Top Bar */
                .global-top-bar {
                    position: absolute; top: 16px; right: 24px; z-index: 50; display: flex; gap: 16px; align-items: center;
                }
                .global-action-btn {
                    width: 36px; height: 36px; border-radius: 50%; background: #ffffff;
                    border: 1px solid var(--inv-divider); display: flex; align-items: center; justify-content: center;
                    cursor: pointer; color: var(--inv-text-primary); transition: all 0.2s; position: relative;
                    box-shadow: 0 2px 6px rgba(17,24,39,0.06);
                }
                .global-action-btn:hover { background: var(--inv-surface-2); border-color: var(--inv-accent); }
                .bell-badge {
                    position: absolute; top: -2px; right: -2px; width: 10px; height: 10px; border-radius: 50%;
                    background: var(--inv-premium); border: 2px solid #ffffff;
                }
                .avatar-btn {
                    width: 36px; height: 36px; border-radius: 50%; background: var(--inv-accent); color: #ffffff; display: flex;
                    align-items: center; justify-content: center; font-weight: 600; font-size: 0.875rem; cursor: pointer;
                    border: 1px solid rgba(17,24,39,0.12);
                }
                .cmd-hint {
                    display: flex; align-items: center; gap: 6px; padding: 6px 12px; background: #ffffff;
                    border: 1px solid var(--inv-divider); border-radius: 6px; font-size: 0.75rem; color: var(--inv-text-secondary);
                    cursor: pointer; transition: border-color 0.2s;
                    box-shadow: 0 2px 6px rgba(17,24,39,0.05);
                }
                .cmd-hint:hover { border-color: var(--inv-accent); color: var(--inv-text-primary); }
                .cmd-key { background: var(--inv-surface-2); padding: 2px 6px; border-radius: 4px; border: 1px solid var(--inv-divider); font-weight: bold; color: var(--inv-text-primary); }

                /* Left Rail (Deep Forest Emerald platform brand theme) */
                .inv-left-rail { width: 256px; flex-shrink: 0; background: linear-gradient(180deg, #1c4b3d 0%, #14372d 100%); color: #ffffff; border-right: 1px solid rgba(255,255,255,0.10); display: flex; flex-direction: column; height: 100vh; position: relative; overflow-x: hidden; transition: width 0.3s ease; }
                .sidebar-toggle { position: absolute; top: 20px; right: 12px; width: 26px; height: 26px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #c7dcd5; border-radius: 6px; z-index: 10; }
                .sidebar-toggle:hover { background: rgba(255,255,255,0.12); color: #ffffff; }
                .account-identity { padding: 20px 20px 18px; background: rgba(0,0,0,0.10); border-bottom: 1px solid rgba(255,255,255,0.12); white-space: nowrap; }
                .account-identity h2 { color: #ffffff !important; }
                .account-identity .text-muted { color: #9fc4b6 !important; }
                .mandate-chip { display: inline-block; padding: 3px 8px; background: rgba(255,255,255,0.10); border: 1px solid rgba(255,255,255,0.18); border-radius: 5px; font-size: 0.66rem; color: #e2f0eb; margin: 0 4px 4px 0; cursor: pointer; transition: all 0.2s; }
                .mandate-chip.active { background: rgba(110,231,183,0.18); border-color: #6ee7b7; color: #ffffff; }
                .inv-nav-btn { padding: 9px 20px; color: #d1e3dc; text-decoration: none; font-weight: 500; font-size: 0.85rem; display: flex; align-items: center; justify-content: space-between; border-left: 3px solid transparent; cursor: pointer; white-space: nowrap; overflow: hidden; transition: all 0.16s ease; }
                .inv-nav-btn:hover { background: rgba(255,255,255,0.08); color: #ffffff; }
                .inv-nav-btn.active { background: rgba(255,255,255,0.14); color: #ffffff; font-weight: 600; border-left-color: #6ee7b7; }
                .nav-icon { width: 20px; display: inline-block; text-align: center; margin-right: 10px; font-size: 1rem; opacity: 0.9; }
                .nav-badge { background: rgba(255,255,255,0.22); color: #ffffff !important; padding: 2px 7px; border-radius: 12px; font-size: 0.66rem; font-weight: 700; }
                .nav-section { font-size: 0.64rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9fc4b6; font-weight: 700; margin: 16px 20px 6px 20px; white-space: nowrap; }
                .inv-left-rail select { background: rgba(255,255,255,0.12) !important; color: #ffffff !important; border-color: rgba(255,255,255,0.22) !important; }
                .inv-left-rail select option { background: #14372d; color: #ffffff; }
                .inv-cmd-grid { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 20px; padding: 0 28px 28px 28px; align-items: start; }
                .inv-cmd-grid > div { min-width: 0; }
                .inv-cmd-grid > div > div { min-width: 0; max-width: 100%; }
                .inv-stage-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-bottom: 14px; text-align: center; }
                .inv-kpi-strip { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; padding: 0 28px; margin-bottom: 20px; }
                @media (max-width: 1240px) { .inv-kpi-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
                @media (max-width: 1024px) { .inv-cmd-grid { grid-template-columns: minmax(0, 1fr); } .inv-kpi-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
                @media (max-width: 640px) { .inv-kpi-strip { grid-template-columns: minmax(0, 1fr); padding: 0 16px; } .inv-cmd-grid { padding: 0 16px 24px; } .inv-stage-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
                .discover-video-card { display: grid; grid-template-columns: 210px minmax(0, 1fr); gap: 20px; padding: 20px; align-items: stretch; }
                @media (max-width: 768px) { .discover-video-card { grid-template-columns: 1fr; padding: 16px; } .discover-video-card .video-section { max-width: 260px; margin: 0 auto; height: 340px !important; } }
                .inv-watchlist-grid { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: 20px; padding: 0 28px 32px 28px; align-items: start; }
                @media (max-width: 1080px) { .inv-watchlist-grid { grid-template-columns: minmax(0, 1fr); } }
                @media (max-width: 640px) { .inv-watchlist-grid { padding: 0 16px 24px; } }
                .inv-pipeline-grid { display: grid; grid-template-columns: minmax(0, 2.2fr) minmax(270px, 0.9fr); gap: 20px; padding: 20px 28px 32px; align-items: start; }
                .inv-vdr-grid { display: grid; grid-template-columns: minmax(0, 1.85fr) minmax(280px, 1fr); gap: 20px; padding: 0 28px 32px; align-items: start; }
                @media (max-width: 1080px) { .inv-vdr-grid { grid-template-columns: minmax(0, 1fr); } }
                @media (max-width: 640px) { .inv-vdr-grid { padding: 0 16px 24px; } }
                .inv-meetings-layout { display: grid; grid-template-columns: 310px minmax(0, 1fr); min-height: 100vh; background: var(--inv-bg); }
                .inv-meetings-sidebar { border-right: 1px solid var(--inv-divider); display: flex; flex-direction: column; background: #ffffff; }
                .inv-meetings-workspace { padding: 28px 32px 40px; min-width: 0; }
                .inv-meetings-prep-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 18px; margin-bottom: 20px; }
                .inv-meetings-crm-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 20px; align-items: start; }
                @media (max-width: 1024px) { .inv-meetings-layout { grid-template-columns: minmax(0, 1fr); } .inv-meetings-sidebar { border-right: none; border-bottom: 1px solid var(--inv-divider); } .inv-meetings-prep-grid, .inv-meetings-crm-grid { grid-template-columns: minmax(0, 1fr); } }
                @media (max-width: 640px) { .inv-meetings-workspace { padding: 18px 16px 32px; } }
                .inv-portfolio-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; padding: 0 28px; margin-bottom: 20px; }
                .inv-portfolio-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
                .inv-insights-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; padding: 0 28px; margin-bottom: 20px; }
                .inv-insights-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; padding: 0 28px 32px; align-items: start; }
                .inv-sector-alloc-row { display: grid; grid-template-columns: 160px minmax(0, 1fr); gap: 20px; align-items: center; }
                @media (max-width: 1200px) { .inv-portfolio-kpis, .inv-insights-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); } .inv-portfolio-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .inv-insights-grid { grid-template-columns: minmax(0, 1fr); } }
                @media (max-width: 640px) { .inv-portfolio-kpis, .inv-insights-kpis { grid-template-columns: minmax(0, 1fr); padding: 0 16px; } .inv-portfolio-grid { grid-template-columns: minmax(0, 1fr); } .inv-insights-grid { padding: 0 16px 24px; } .inv-sector-alloc-row { grid-template-columns: minmax(0, 1fr); justify-items: center; } }
                .inv-kanban-4col { display: grid; grid-template-columns: repeat(4, minmax(175px, 1fr)); gap: 14px; overflow-x: auto; padding-bottom: 8px; }
                @media (max-width: 1180px) { .inv-pipeline-grid { grid-template-columns: minmax(0, 1fr); } }
                @media (max-width: 640px) { .inv-pipeline-grid { padding: 16px; } .inv-kanban-4col { grid-template-columns: minmax(0, 1fr); } }

                /* Collapsed overrides */
                .collapsed-nav .inv-left-rail { width: 72px; }
                .collapsed-nav .inv-logo-full { display: none !important; }
                .collapsed-nav .inv-logo-compact { display: inline-flex !important; }
                .collapsed-nav .inv-brand-bar { flex-direction: column; align-items: center !important; justify-content: center !important; gap: 10px; padding: 14px 8px !important; }
                .collapsed-nav .sidebar-toggle { position: static; margin: 0 auto; }
                .collapsed-nav .account-identity { padding: 14px 8px; }
                .collapsed-nav .account-identity > div:first-child { justify-content: center !important; margin-bottom: 0 !important; }
                .collapsed-nav .account-identity > div:first-child > div:first-child,
                .collapsed-nav .account-identity h2,
                .collapsed-nav .account-identity .text-xs,
                .collapsed-nav .inv-mandate-header,
                .collapsed-nav #mandateTags,
                .collapsed-nav .mandate-chip { display: none !important; }
                .collapsed-nav .nav-section,
                .collapsed-nav .inv-avail-wrap,
                .collapsed-nav .nav-badge { display: none !important; }
                .collapsed-nav .inv-nav-btn { padding: 12px 0; justify-content: center; border-left-width: 3px; }
                .collapsed-nav .inv-nav-btn > span:first-child { font-size: 0; display: inline-flex; align-items: center; justify-content: center; }
                .collapsed-nav .nav-icon { margin-right: 0; font-size: 1.15rem; width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center; }

                /* Main Content */
                .inv-center { flex: 1; min-width: 0; position: relative; height: 100vh; display: flex; flex-direction: column; background: var(--inv-bg); overflow-y: auto; overflow-x: hidden; }
                .view-header { padding: 24px 196px 24px 32px; background: var(--inv-surface); border-bottom: 1px solid var(--inv-divider); position: sticky; top: 0; z-index: 20; display: flex; justify-content: space-between; align-items: center; }
                
                /* Home Dash */
                .dash-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px 32px; }
                .metric-card { background: var(--inv-surface); border: 1px solid var(--inv-divider); border-radius: 8px; padding: 20px; }
                .metric-value { font-size: 2rem; font-weight: 700; margin: 8px 0; color: var(--inv-text-primary); }
                .metric-label { font-size: 0.875rem; color: var(--inv-text-secondary); font-weight: 500; }
                .recent-activity-list { padding: 0 32px 32px 32px; }
                .activity-item { display: flex; gap: 16px; padding: 16px; border-bottom: 1px solid var(--inv-divider); }

                /* Insights Dashboard & Notifs */
                .notif-dropdown { position: absolute; top: 48px; right: 0; width: 320px; background: var(--inv-surface); border: 1px solid var(--inv-divider); border-radius: 8px; box-shadow: 0 10px 24px rgba(0,0,0,0.5); display: none; flex-direction: column; overflow: hidden; z-index: 100; cursor: default; }
                .notif-dropdown.active { display: flex; }
                .notif-item { padding: 12px 16px; border-bottom: 1px solid var(--inv-divider); font-size: 0.875rem; transition: background 0.2s; cursor: pointer; text-align: left; line-height: 1.4; color: var(--inv-text-primary); }
                .notif-item:hover { background: var(--inv-surface-2); }
                .notif-header { padding: 12px 16px; font-weight: 600; font-size: 0.875rem; border-bottom: 1px solid var(--inv-divider); background: var(--inv-surface-2); text-align: left; color: var(--inv-text-primary); }
                
                .avatar-dropdown { position: absolute; top: 48px; right: -8px; width: 220px; background: var(--inv-surface); border: 1px solid var(--inv-divider); border-radius: 8px; box-shadow: 0 10px 24px rgba(0,0,0,0.5); display: none; flex-direction: column; overflow: hidden; z-index: 100; cursor: default; }
                .avatar-dropdown.active { display: flex; }

                .search-wrapper { display: flex; align-items: center; gap: 8px; position: relative; }
                .search-input-top { width: 0; padding: 0; opacity: 0; height: 36px; border-radius: 18px; background: #ffffff; border: 1px solid transparent; font-size: 0.875rem; color: var(--inv-text-primary); outline: none; transition: all 0.3s ease; pointer-events: none; }
                .search-wrapper.open .search-input-top { width: 240px; padding: 0 16px; opacity: 1; border-color: var(--inv-divider); pointer-events: auto; }

                .insights-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; padding: 24px 32px; }
                .chart-card { background: var(--inv-surface); border: 1px solid var(--inv-divider); border-radius: 8px; padding: 24px; }
                .funnel-bar { height: 32px; background: rgba(46, 107, 89, 0.14); border-radius: 4px; margin-bottom: 16px; position: relative; border: 1px solid rgba(46, 107, 89, 0.35); display: flex; align-items: center; justify-content: space-between; overflow: visible; }
                .funnel-fill { height: 100%; background: var(--inv-accent); border-radius: 4px 0 0 4px; transition: width 0.3s; }
                .funnel-text { position: absolute; left: 12px; font-weight: 600; font-size: 0.875rem; color: #14211b; background: rgba(255,255,255,0.78); padding: 1px 6px; border-radius: 3px; text-shadow: none; pointer-events: none; white-space: nowrap; }
                .funnel-label { font-size: 0.875rem; color: var(--inv-text-secondary); font-weight: 500; white-space: nowrap; margin-right: 12px; z-index: 2; }
                .donut-chart { width: 160px; height: 160px; border-radius: 50%; background: conic-gradient(var(--inv-accent) 0% 45%, var(--inv-premium) 45% 75%, var(--inv-warning) 75% 90%, var(--inv-surface-2) 90% 100%); margin: 0 auto; position: relative; }
                .donut-hole { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 100px; height: 100px; background: var(--inv-surface); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-direction: column; }

                /* Portfolio Table */
                .wl-table { width: 100%; border-collapse: collapse; }
                .wl-table th { text-align: left; padding: 12px 16px; color: var(--inv-text-secondary); font-size: 0.75rem; text-transform: uppercase; border-bottom: 1px solid var(--inv-divider); }
                .wl-table td { padding: 16px; border-bottom: 1px solid var(--inv-divider); font-size: 0.875rem; vertical-align: middle; }
                
                /* Feed & Kanban */
                .feed-scroller { height: 100%; overflow-y: auto; scroll-snap-type: y proximity; scrollbar-width: none; background: #eef4f1; }
                .startup-snap-card { min-height: 460px; scroll-snap-align: start; display: flex; align-items: flex-start; justify-content: center; padding: 20px 24px 28px 24px; }
                .startup-card-inner { width: 100%; max-width: 900px; min-height: 440px; background: var(--inv-surface); border-radius: 12px; display: flex; overflow: hidden; border: 1px solid var(--inv-divider); transition: all 0.2s; opacity: 0.92; cursor: pointer; box-shadow: 0 8px 24px rgba(17,24,39,0.06); }
                .startup-card-inner.selected { opacity: 1; transform: scale(1); border-color: var(--inv-accent); box-shadow: inset 0 0 0 1px var(--inv-accent), 0 18px 38px rgba(17,24,39,0.12); }
                .video-section { flex: 0 0 320px; background: #1c2b26; position: relative; border-right: 1px solid var(--inv-divider); }
                .video-thumbnail { width: 100%; height: 100%; object-fit: cover; opacity: 0.85; }
                .data-section { flex: 1; padding: 24px 32px; display: flex; flex-direction: column; }
                
                .kanban-board { display: flex; gap: 24px; padding: 24px; overflow-x: auto; height: calc(100vh - 80px); }
                .kanban-col { flex: 0 0 340px; background: #eef4f1; border-radius: 8px; border: 1px dashed var(--inv-divider); display: flex; flex-direction: column; padding: 16px; }
                .kanban-card { background: var(--inv-surface); border: 1px solid var(--inv-divider); border-radius: 6px; padding: 16px; margin-bottom: 12px; cursor: pointer; box-shadow: 0 4px 6px rgba(0,0,0,0.1); transition: transform 0.1s; }
                .kanban-card.selected { border-color: var(--inv-accent); box-shadow: 0 0 0 1px var(--inv-accent); }

                /* Right Rail & VDR */
                .inv-right-rail { width: 360px; flex-shrink: 0; background: var(--inv-surface); border-left: 1px solid var(--inv-divider); height: 100vh; overflow-y: auto; display: flex; flex-direction: column; }
                .rail-header { padding: 16px 24px; background: var(--inv-surface-2); border-bottom: 1px solid var(--inv-divider); display: flex; align-items: center; gap: 8px; font-size: 0.75rem; font-weight: 600; }
                .panel-section { padding: 20px 24px; border-bottom: 1px solid var(--inv-divider); }
                .panel-title { font-size: 0.65rem; text-transform: uppercase; color: var(--inv-text-secondary); margin-bottom: 12px; font-weight: 600; }
                .vdr-item { display: flex; align-items: center; justify-content: space-between; padding: 10px; background: var(--inv-surface-2); border: 1px solid var(--inv-divider); border-radius: 6px; margin-bottom: 8px; font-size: 0.875rem; }
                .vdr-item:hover { border-color: var(--inv-text-secondary); }

                /* Command Palette Modal */
                .cmd-modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); z-index: 100; display: none; align-items: flex-start; justify-content: center; padding-top: 15vh; }
                .cmd-modal-overlay.active { display: flex; }
                .cmd-modal { width: 100%; max-width: 600px; background: var(--inv-surface); border: 1px solid var(--inv-divider); border-radius: 12px; box-shadow: 0 20px 40px rgba(0,0,0,0.5); overflow: hidden; }
                .cmd-input-wrap { padding: 16px 24px; border-bottom: 1px solid var(--inv-divider); display: flex; align-items: center; gap: 12px; }
                .cmd-input { background: transparent; border: none; outline: none; color: var(--inv-text-primary); font-size: 1.25rem; width: 100%; font-family: 'Inter'; }
                .cmd-results { max-height: 400px; overflow-y: auto; padding: 12px 0; }
                .cmd-res-item { padding: 12px 24px; display: flex; align-items: center; gap: 16px; cursor: pointer; transition: background 0.2s; }
                .cmd-res-item:hover { background: var(--inv-surface-2); }
                .cmd-res-item .icon { font-size: 1.25rem; color: var(--inv-text-secondary); }

                /* Filter Sidebar Overlay */
                .filter-sidebar-overlay {
                    position: fixed; top: 0; right: 0; bottom: 0; left: 0;
                    background: rgba(0,0,0,0.5); backdrop-filter: blur(4px);
                    z-index: 150; display: none; justify-content: flex-end;
                }
                .filter-sidebar-overlay.active { display: flex; }
                .filter-sidebar {
                    width: 380px; background: var(--inv-surface); height: 100%;
                    border-left: 1px solid var(--inv-divider); display: flex; flex-direction: column;
                    box-shadow: -10px 0 30px rgba(0,0,0,0.5);
                    transform: translateX(100%); transition: transform 0.3s ease;
                }
                .filter-sidebar-overlay.active .filter-sidebar { transform: translateX(0); }
                .filter-header { padding: 20px 24px; border-bottom: 1px solid var(--inv-divider); display: flex; justify-content: space-between; align-items: center; }
                .filter-section-title { font-size: 0.75rem; text-transform: uppercase; color: var(--inv-text-secondary); font-weight: 600; margin-bottom: 12px; }
                .filter-group { padding: 20px 24px; border-bottom: 1px solid var(--inv-divider); }
                .filter-select { width: 100%; padding: 8px 12px; background: var(--inv-bg); border: 1px solid var(--inv-divider); border-radius: 6px; color: var(--inv-text-primary); outline: none; }
                
                /* Filter chips */
                .filter-chips-container { display: flex; gap: 8px; flex-wrap: wrap; padding: 12px 32px; background: #edf3f0; border-bottom: 1px solid var(--inv-divider); }
                .filter-chip { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; background: var(--inv-surface-2); border: 1px solid var(--inv-divider); border-radius: 12px; font-size: 0.75rem; color: var(--inv-text-primary); }
                .filter-chip-remove { cursor: pointer; color: var(--inv-text-secondary); font-weight: bold; }
                .filter-chip-remove:hover { color: var(--inv-error); }

                /* Custom Dropdown Sorting */
                .custom-dropdown-container {
                    position: relative;
                    display: inline-block;
                }
                .custom-dropdown-menu {
                    display: none;
                    position: absolute;
                    top: 100%;
                    right: 0;
                    margin-top: 6px;
                    background: #ffffff;
                    border: 1px solid rgba(17, 24, 39, 0.12);
                    border-radius: 6px;
                    box-shadow: 0 12px 28px rgba(17, 24, 39, 0.12);
                    width: 220px;
                    z-index: 150;
                    overflow: hidden;
                }
                .custom-dropdown-menu.active {
                    display: block;
                }
                .dropdown-item {
                    padding: 10px 16px;
                    font-size: 0.825rem;
                    color: var(--text-primary);
                    cursor: pointer;
                    transition: background 0.2s, color 0.2s;
                    text-align: left;
                }
                .dropdown-item:hover {
                    background: var(--bg-hover);
                    color: var(--brand-primary);
                }
                .dropdown-item.selected {
                    background: var(--brand-primary-soft);
                    color: var(--brand-primary);
                    font-weight: 600;
                }
            </style>

            <div class="inv-layout" id="mainLayout">
                <div class="inv-mobile-topbar">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span style="font-weight:700; color:var(--inv-text-primary); font-size:1rem;">Funding Easy</span>
                        <span style="font-size:10px; color:var(--inv-text-secondary); text-transform:uppercase; letter-spacing:1px;">Investor</span>
                    </div>
                    <button type="button" id="invMobileNavBtn" class="inv-mobile-nav-btn" aria-label="Open navigation" aria-expanded="false" aria-controls="invLeftRail">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                    </button>
                </div>
                <div class="inv-mobile-backdrop" id="invMobileBackdrop"></div>
                <!-- DYNAMIC SHELL: LEFT RAIL -->
                <aside class="inv-left-rail" id="invLeftRail">
                    <div class="inv-brand-bar" style="display:flex; align-items:center; justify-content:space-between; padding: 16px 14px 14px 18px; border-bottom: 1px solid rgba(255,255,255,0.12);">
                        <a href="/dashboard/investor" data-link aria-label="Investor Dashboard Overview" style="display:inline-flex; align-items:center; text-decoration:none;">
                            <img src="/images/logo-white.svg" alt="Funding Easy" class="inv-logo-full" style="height:26px; width:auto; display:block;">
                            <svg class="inv-logo-compact" width="24" height="26" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:none; flex-shrink:0;">
                                <path d="M5 23L14.2 9.4C15.2 7.9 16.9 7 18.8 7H31L26.4 13.4H17.8L12.2 21.6L5 23Z" fill="#ffffff"/>
                                <path d="M11.4 31V22.2L16.8 15.6H28L23.8 21.4H17.8V28.2L11.4 31Z" fill="#ffffff"/>
                            </svg>
                        </a>
                        <button type="button" class="sidebar-toggle" id="sidebarToggle" aria-label="Toggle sidebar" style="position:static; background:none; border:none; font-size:1.15rem;">≡</button>
                    </div>
                    <div class="account-identity">
                        <div class="flex justify-between items-start mb-4" style="gap: 12px;">
                            <div>
                                <h2 id="invAccountName" style="font-size: 1.25rem; font-weight: 600; margin-bottom: 4px;">${this.state.account.name}</h2>
                                <span id="invAccountTier" class="text-xs flex items-center gap-1" style="color: #a7f3d0;"><span>★</span> ${this.state.account.tier} </span>
                            </div>
                            <div id="invRailAvatar" style="width: 32px; height: 32px; border-radius: 6px; background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.24); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.75rem; color: #ffffff; overflow: hidden;" title="Profile Avatar">${this.state.account.avatarDataUrl ? `<img src="${this.state.account.avatarDataUrl}" alt="Profile" style="width:100%;height:100%;object-fit:cover;">` : this.state.account.initials}</div>
                        </div>
                        <div class="flex justify-between items-center mb-2 inv-mandate-header">
                            <span class="text-xs text-muted" style="text-transform: uppercase; letter-spacing: 0.05em;">Mandate Filters</span>
                            <button type="button" id="editMandateBtn" title="Edit Mandates" style="background:none; border:none; padding:2px 4px; font-size: 0.75rem; color: #a7f3d0; cursor: pointer; display:inline-flex; align-items:center; gap:4px; font-family:inherit;">${this.getIcon('SETTINGS')} Edit</button>
                        </div>
                        <div class="flex flex-wrap" id="mandateTags" style="gap: 6px; white-space: normal;">
                            ${this.state.account.mandates.map(m => `<span class="mandate-chip ${m.active ? 'active' : ''}">✦ ${m.name}</span>`).join(' ')}
                        </div>
                    </div>

                    <div style="flex: 1; overflow-y: auto; padding-top: 8px;" id="navContainer">
                        <!-- Rendered by JS -->
                    </div>
                </aside>

                <!-- DYNAMIC: CENTER CONTAINER -->
                <main id="mainContainer" class="inv-center">
                    <!-- Global Actions -->
                    <div class="global-top-bar">
                        <div class="search-wrapper" id="searchWrapper">
                            <input type="text" class="search-input-top" id="topSearchInput" placeholder="Search deals, founders... ⌘K" aria-label="Search deals and founders">
                            <button type="button" class="global-action-btn" id="searchTriggerBtn" aria-label="Open search">${this.getIcon('SEARCH')}</button>
                        </div>
                        <div class="global-action-btn" id="bellBtn" role="button" tabindex="0" aria-label="Notifications">
                            ${this.getIcon('BELL')}<div class="bell-badge"></div>
                            <div class="notif-dropdown" id="notifDropdown">
                                <div class="notif-header" style="display:flex; justify-content:space-between; align-items:center;"><span>Notifications</span><span style="font-size:0.65rem; color:var(--inv-accent); cursor:pointer;">Mark all read</span></div>
                                ${this.state.alerts.map(alert => `
                                    <div class="notif-item">
                                        <div class="font-semibold text-sm" style="color:${alert.severity === 'urgent' ? 'var(--inv-error)' : alert.severity === 'warning' ? 'var(--inv-warning)' : 'var(--inv-success)'};">${alert.title}</div>
                                        <div class="text-xs text-muted mt-1">${alert.description}</div>
                                    </div>
                                `).join('')}
                                
                            </div>
                        </div>
                        <div style="position: relative;">
                            <button type="button" class="avatar-btn" id="avatarBtn" aria-label="Account menu" style="overflow:hidden;padding:0;">${this.state.account.avatarDataUrl ? `<img src="${this.state.account.avatarDataUrl}" alt="Profile" style="width:100%;height:100%;object-fit:cover;">` : (this.state.account.initials || 'JD')}</button>
                            <div class="avatar-dropdown" id="avatarDropdown">
                                <div class="notif-header" id="dropdownFullName">${this.state.account.fullName || 'Jane Sterling'}</div>
                                <div class="notif-item"><div class="font-semibold text-sm">KYC Status</div><div class="text-xs text-success mt-1" style="color: var(--inv-success);">Verified (Tier 1)</div></div>
                                <div class="notif-item" id="dropdownProfileBtn" style="cursor:pointer;"><div class="font-semibold text-sm">Investor Profile</div></div>
                                <div class="notif-item" id="dropdownEditMandateBtn" style="cursor:pointer;"><div class="font-semibold text-sm">Edit Mandate</div></div>
                                <div class="notif-item" id="dropdownAccountSettingsBtn" style="cursor:pointer;"><div class="font-semibold text-sm">Account Settings</div></div>
                                <div class="notif-item" style="border: none; cursor:pointer;" data-signout><div class="font-semibold text-sm" style="color: var(--inv-error);">Log Out</div></div>
                            </div>
                        </div>
                    </div>
                    
                    <div id="dynamicContent"></div>
                </main>

                <!-- DYNAMIC: RIGHT RAIL -->
                <aside id="rightRail" class="inv-right-rail"></aside>

                <!-- COMMAND PALETTE MODAL -->
                <div class="cmd-modal-overlay" id="cmdOverlay">
                    <div class="cmd-modal">
                        <div class="cmd-input-wrap">
                            <span style="font-size: 1.25rem;">🔍</span>
                            <input type="text" class="cmd-input" id="cmdInput" placeholder="Type to search deals, founders, meetings (Press Enter to select)" autocomplete="off">
                        </div>
                        <div class="cmd-results" id="cmdResults">
                            <div style="padding: 8px 24px; font-size: 0.75rem; font-weight: 600; color: var(--inv-text-secondary); text-transform: uppercase;">Recent Searches</div>
                            <div class="cmd-res-item" data-tab="deals" data-id="stripe"><span class="icon">🏢</span><div><div class="font-semibold">Stripe Financials Q4</div><div class="text-xs text-muted">Portfolio > Document Room</div></div></div>
                            <div class="cmd-res-item" data-tab="deals" data-id="omega"><span class="icon">👤</span><div><div class="font-semibold">Sarah K. (Omega Shield)</div><div class="text-xs text-muted">Founder Profile</div></div></div>
                            <div class="cmd-res-item" data-tab="insights"><span class="icon">📈</span><div><div class="font-semibold">LatAm SaaS Trends 2026</div><div class="text-xs text-muted">Insights > Sector Analysis</div></div></div>
                        </div>
                    </div>
                </div>

                <!-- EDIT MANDATE MODAL -->
                <div class="cmd-modal-overlay" id="editMandateModalOverlay">
                    <div class="cmd-modal" style="max-width: 480px; padding: 24px;" role="dialog" aria-modal="true" aria-labelledby="editMandateModalTitle">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                            <h3 id="editMandateModalTitle" style="margin:0; font-size:1.1rem; font-weight:700; color:var(--inv-text-primary);">Edit Investment Mandate</h3>
                            <button type="button" id="closeMandateModalBtn" aria-label="Close modal" style="background:none; border:none; font-size:1.3rem; cursor:pointer; color:var(--inv-text-secondary);">&times;</button>
                        </div>
                        <div style="margin-bottom:14px;">
                            <label for="mandateFundInput" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">Fund / Entity Name</label>
                            <input type="text" id="mandateFundInput" value="${this.state.account.name}" style="width:100%; padding:9px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem;">
                        </div>
                        <div style="margin-bottom:14px;">
                            <label for="mandateStageSelect" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">Primary Stage Focus</label>
                            <select id="mandateStageSelect" style="width:100%; padding:9px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem; background:#fff;">
                                ${['Pre-Seed', 'Seed', 'Series A', 'Series B'].map(s => `<option value="${s}" ${this.state.account.tier === s ? 'selected' : ''}>${s}</option>`).join('')}
                            </select>
                        </div>
                        <div style="margin-bottom:18px;">
                            <div style="font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:8px;">Sector Mandates</div>
                            <div id="mandateSectorCheckboxes" style="display:flex; flex-wrap:wrap; gap:8px;"></div>
                        </div>
                        <div style="display:flex; justify-content:flex-end; gap:10px;">
                            <button type="button" id="cancelMandateBtn" style="padding:8px 16px; border:1px solid var(--inv-divider); border-radius:8px; background:#fff; color:var(--inv-text-primary); font-size:0.85rem; cursor:pointer;">Cancel</button>
                            <button type="button" id="saveMandateBtn" style="padding:8px 18px; border:none; border-radius:8px; background:#1c4b3d; color:#fff; font-size:0.85rem; font-weight:600; cursor:pointer;">Save Mandate</button>
                        </div>
                    </div>
                </div>

                <!-- FILTER SIDEBAR OVERLAY -->
                <div class="filter-sidebar-overlay" id="filterSidebarOverlay">
                    <div class="filter-sidebar">
                        <div class="filter-header">
                            <h2 style="font-size: 1.15rem; font-weight: 600; color: var(--inv-text-primary);">Discover Filters</h2>
                            <button type="button" class="btn btn-outline btn-sm" id="closeFiltersBtn" aria-label="Close filters">✕</button>
                        </div>
                        <div style="flex: 1; overflow-y: auto;">
                            <!-- Sector Filter -->
                            <div class="filter-group">
                                <div class="filter-section-title">Sector Thesis</div>
                                <select class="filter-select" id="filterSector">
                                    <option value="All">All Sectors</option>
                                    <option value="FinTech">FinTech</option>
                                    <option value="Cybersecurity">Cybersecurity</option>
                                    <option value="SaaS">SaaS / Enterprise</option>
                                    <option value="HealthTech">HealthTech</option>
                                    <option value="ClimateTech">ClimateTech</option>
                                </select>
                            </div>
                            <!-- Stage Filter -->
                            <div class="filter-group">
                                <div class="filter-section-title">Investment Stage</div>
                                <select class="filter-select" id="filterStage">
                                    <option value="All">All Stages</option>
                                    <option value="Seed">Seed</option>
                                    <option value="Series A">Series A</option>
                                </select>
                            </div>
                            <!-- Revenue Band -->
                            <div class="filter-group">
                                <div class="filter-section-title">Revenue Band</div>
                                <select class="filter-select" id="filterRevenue">
                                    <option value="All">All Revenue Bands</option>
                                    <option value="mvp">Pre-Revenue / MVP (&lt; $10k MRR)</option>
                                    <option value="growth">Growth ($10k - $50k MRR)</option>
                                    <option value="scale">Scale ($50k+ MRR or $100k+ ARR)</option>
                                </select>
                            </div>
                            <!-- Check Size Target -->
                            <div class="filter-group">
                                <div class="filter-section-title">Target Raise / Check Size</div>
                                <select class="filter-select" id="filterCheckSize">
                                    <option value="All">All Ticket Sizes</option>
                                    <option value="small">Under $2M</option>
                                    <option value="large">Over $2M</option>
                                </select>
                            </div>
                            <!-- Diligence Readiness -->
                            <div class="filter-group">
                                <div class="filter-section-title">Diligence Readiness</div>
                                <select class="filter-select" id="filterReadiness">
                                    <option value="All">All Statuses</option>
                                    <option value="unlocked">Vault Unlocked</option>
                                    <option value="audited">Fully Audited / KYC Verified</option>
                                </select>
                            </div>
                        </div>
                        <div class="p-4 border-t flex gap-2" style="background: var(--inv-surface-2);">
                            <button class="btn btn-outline" style="flex: 1;" id="resetFiltersBtn">Reset All</button>
                            <button class="btn btn-primary" style="flex: 1;" id="applyFiltersBtn">Apply Filters</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    saveStateToLocalStorage() {
        try {
            localStorage.setItem('investor_dashboard_state', JSON.stringify(this.state));
        } catch (e) {
            console.error("Failed to save state to localStorage", e);
        }
    }

    getDefaultMeetings() {
        return [
            {
                id: 'm1',
                startupName: 'Aurora Climate',
                dealId: 'aurora',
                title: 'Intro Call & Tech Moat Review',
                time: 'Today, 2:00 PM PST',
                timestamp: '2026-06-03T14:00:00',
                duration: '45m',
                platform: 'Zoom',
                platformUrl: 'https://zoom.us/j/8839201928',
                status: 'confirmed',
                attendees: {
                    founder: 'Dr. Sarah Lin (Founder & Geospatial Scientist)',
                    partner: 'Jane Sterling (Lead Partner)',
                    coordinator: 'Mike Operations (Admin Coordinator)'
                },
                objective: 'Evaluate technical moat of satellite auditing model. Specifically dig into Sentinel-2 data resolution limitations and verify cloud correction logic.',
                teamContext: 'Founder previously built and sold a geospatial analytics company. Strong technical pedigree, need to assess go-to-market capability.',
                prepChecklist: [
                    { task: 'Review satellite validation report in VDR', done: true },
                    { task: 'Verify Cap Table commitments', done: false },
                    { task: 'Review spatial resolution limitations', done: false }
                ],
                previousInteractions: 'First matched via ClimateTech mandate 7 days ago. Founder accepted interest 1 day ago.',
                linkedDiligence: {
                    completedReviewsCount: 2,
                    missingFilesCount: 0,
                    staleDocsCount: 0,
                    vdrState: 'unlocked'
                },
                notes: '',
                notesTemplate: 'Objective: Assess Sentinel-2 resolution limits.\n\nMoat validation:\n\nGo-to-market plan:\n\nFollow-up items:\n- \n\nConviction:\n',
                convictionLog: null
            },
            {
                id: 'm2',
                startupName: 'AeroSpace Logix',
                dealId: 'acme',
                title: 'Follow-up on Q3 Financials',
                time: 'Tomorrow, 10:00 AM PST',
                timestamp: '2026-06-04T10:00:00',
                duration: '30m',
                platform: 'Zoom',
                platformUrl: '',
                status: 'pending',
                attendees: {
                    founder: 'John Vance (Founder)',
                    partner: 'Jane Sterling (Lead Partner)',
                    coordinator: 'Sarah Compliance (Admin Coordinator)'
                },
                objective: 'Go through the Q3 financials audit trail and clear the KYC verification blockers.',
                teamContext: 'Solid enterprise model, but compliance issues in cross-border settlements need clearance.',
                prepChecklist: [
                    { task: 'Request access to Q3 Financials', done: true },
                    { task: 'Review cross-border regulatory audit report', done: false }
                ],
                previousInteractions: 'Expressed interest 3 days ago. Video watched 45s.',
                linkedDiligence: {
                    completedReviewsCount: 1,
                    missingFilesCount: 2,
                    staleDocsCount: 1,
                    vdrState: 'locked'
                },
                notes: '',
                notesTemplate: 'Objective: Clear KYC verification blockers.\n\nAudit findings:\n\nAction items:\n- \n',
                convictionLog: null
            },
            {
                id: 'm3',
                startupName: 'Nexus Health',
                dealId: 'nexus',
                title: 'NHS Pilots Triage',
                time: 'June 5, 11:00 AM PST',
                timestamp: '2026-06-05T11:00:00',
                duration: '60m',
                platform: 'MS Teams',
                platformUrl: 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_Y2M...',
                status: 'rescheduled',
                attendees: {
                    founder: 'Dr. Sarah Lin (Founder)',
                    partner: 'Jane Sterling (Lead Partner)',
                    coordinator: 'Sarah Compliance (Admin Coordinator)'
                },
                objective: 'Review the 12 active NHS trust deployment SLA metrics.',
                teamContext: 'High growth but slow founder response rate.',
                prepChecklist: [
                    { task: 'Review NHS Pilot contracts in VDR', done: false }
                ],
                previousInteractions: 'Watchlisted 4 days ago. VDR access requested 2 days ago.',
                linkedDiligence: {
                    completedReviewsCount: 1,
                    missingFilesCount: 1,
                    staleDocsCount: 1,
                    vdrState: 'requested'
                },
                notes: '',
                notesTemplate: 'Objective: Review NHS deployment SLA metrics.\n\nTraction validation:\n\nSLA concerns:\n\nDecision:\n',
                convictionLog: null
            },
            {
                id: 'm4',
                startupName: 'Stripe',
                dealId: 'stripe',
                title: 'Late-Stage LP Briefing',
                time: 'Yesterday, 3:00 PM PST',
                timestamp: '2026-06-01T15:00:00',
                duration: '60m',
                platform: 'Zoom',
                platformUrl: 'https://zoom.us/j/123456789',
                status: 'completed',
                attendees: {
                    founder: 'John Collison (President)',
                    partner: 'Jane Sterling (Lead Partner)',
                    coordinator: 'Mike Operations (Admin Coordinator)'
                },
                objective: 'Evaluate Stripe pre-IPO round allocations and LP co-investment logic.',
                teamContext: 'Highly institutional deal, low risk, pure allocation negotiation.',
                prepChecklist: [
                    { task: 'Review allocations sheet', done: true }
                ],
                previousInteractions: 'Part of existing portfolio.',
                linkedDiligence: {
                    completedReviewsCount: 5,
                    missingFilesCount: 0,
                    staleDocsCount: 0,
                    vdrState: 'unlocked'
                },
                notes: 'Stripe is executing strongly. Pre-IPO allocation has been confirmed at $5M. We will distribute to LPs by Friday.',
                notesTemplate: '',
                convictionLog: 9
            },
            {
                id: 'm5',
                startupName: 'SpaceX',
                dealId: 'spacex',
                title: 'Secondary Shares Pricing Call',
                time: 'May 28, 4:00 PM PST',
                timestamp: '2026-05-28T16:00:00',
                duration: '30m',
                platform: 'Phone',
                platformUrl: 'tel:+15550199',
                status: 'cancelled',
                attendees: {
                    founder: 'Gwynne Shotwell (COO)',
                    partner: 'Jane Sterling (Lead Partner)',
                    coordinator: 'Mike Operations (Admin Coordinator)'
                },
                objective: 'Discuss pricing validation metrics for secondary share block purchase.',
                teamContext: 'Cancelled due to seller withdrawing the block shares from open market.',
                prepChecklist: [],
                previousInteractions: 'Existing portfolio.',
                linkedDiligence: {
                    completedReviewsCount: 3,
                    missingFilesCount: 0,
                    staleDocsCount: 0,
                    vdrState: 'unlocked'
                },
                notes: 'Seller pulled the block. Meeting cancelled.',
                notesTemplate: '',
                convictionLog: null
            }
        ];
    }

    init() {
        const saved = localStorage.getItem('investor_dashboard_state');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                const normalizedDefaults = this.normalizeDashboardData({});
                this.state = {
                    ...normalizedDefaults,
                    ...parsed,
                    account: { ...normalizedDefaults.account, ...(parsed.account || {}) },
                    filters: parsed.filters || {
                        sector: 'All',
                        stage: 'All',
                        revenue: 'All',
                        checkSize: 'All',
                        readiness: 'All'
                    }
                };

                // Fill in critical defaults if missing or undefined
                this.state.activeTab = this.state.activeTab || 'home';
                if (this.state.selectedDealId === undefined) this.state.selectedDealId = null;
                if (this.state.navCollapsed === undefined) this.state.navCollapsed = false;
                this.state.selectedMeetingId = this.state.selectedMeetingId || 'm1';
                this.state.calendarSyncStatus = this.state.calendarSyncStatus || 'error';
                this.state.meetingsFilter = this.state.meetingsFilter || 'upcoming';
                this.state.meetingsSearch = this.state.meetingsSearch || '';

                // Validate required arrays to prevent runtime mapping crashes
                const requiredArrays = ['kpi', 'opportunities', 'alerts', 'deals', 'portfolioDeals', 'meetings'];
                let hasBrokenArray = false;
                requiredArrays.forEach(key => {
                    if (!Array.isArray(this.state[key])) {
                        hasBrokenArray = true;
                    }
                });

                if (hasBrokenArray) {
                    localStorage.removeItem('investor_dashboard_state');
                } else {
                    this.syncLiveVerifiedStartups();
                    this.setupGlobalListeners();
                    this.render();
                    return;
                }
            } catch (e) {
                console.error("Failed to parse saved state", e);
                localStorage.removeItem('investor_dashboard_state');
            }
        }

        // --- 1. MOCK DATA STORE ---
        const normalized = this.normalizeDashboardData({});
        this.state = {
            ...normalized,
            activeTab: 'home',
            selectedDealId: null,
            navCollapsed: false,
            selectedMeetingId: 'm1',
            calendarSyncStatus: 'error',
            meetingsFilter: 'upcoming',
            meetingsSearch: '',
            meetings: this.getDefaultMeetings(),
            portfolioDeals: [
                { name: 'Stripe', sector: 'FinTech', tvpi: '14.5x', irr: '45%', mrr: '$150M', runway: 'Profitable', nextRound: 'IPO Prep', update: 'Added 5 new enterprise logos.' },
                { name: 'SpaceX', sector: 'DeepTech', tvpi: '22.0x', irr: '52%', mrr: 'N/A', runway: '36+ mos', nextRound: 'Q4 2026', update: 'Successful Starship orbital test.' },
                { name: 'Vercel', sector: 'DevTools', tvpi: '4.2x', irr: '118%', mrr: '$4M', runway: '24 mos', nextRound: 'Series E', update: 'Launched v0 generative UI tool.' },
                { name: 'Linear', sector: 'SaaS', tvpi: '3.8x', irr: '85%', mrr: '$1M', runway: '30 mos', nextRound: 'Series C', update: 'Crossed $1M MRR threshold.' }
            ],
            filters: {
                sector: 'All',
                stage: 'All',
                revenue: 'All',
                checkSize: 'All',
                readiness: 'All'
            },
            deals: [
                {
                    id: 'acme', name: 'AeroSpace Logix', founder: 'John Vance', location: 'Bangalore',
                    sector: 'FinTech', stage: 'Seed', ask: '$1.5M Equity', revenue: '$10k MRR',
                    match: 92, kyc: 'KYC Verified', thesis: 'API-first compliance automation for mid-market banks.',
                    evidence: 'Eliminates 80% of manual KYC overhead.',
                    thumb: '/images/card-entrepreneur.jpg',
                    dur: '01:45', viewed: 'Viewed 45s', status: 'discover', updates: [],
                    whyMatch: {
                        mandateFit: "Direct Sector & Stage Match",
                        thesis: "API-first compliance automation matches FinTech infrastructure thesis",
                        stage: "Perfect Seed stage match",
                        geography: "Bangalore hub falls under APAC sandbox mandate",
                        ticketSize: "$1.5M Ask fits check size policy ($1M-$3M)",
                        traction: "$10k MRR meets minimum Seed threshold"
                    },
                    growth: "22% MoM",
                    roundTarget: "$1.5M ($800k committed)",
                    verification: "Founder Verified",
                    videoStats: "Watched 45s (40%)",
                    vaultState: "locked",
                    vdrFiles: [
                        { name: "Pitch_Deck_v2.pdf", size: "2.4 MB", uploaded: "2d ago", state: "unlocked" },
                        { name: "Q3_Financials.xlsx", size: "1.8 MB", uploaded: "1d ago", state: "locked" },
                        { name: "Cap_Table_Detailed.pdf", size: "1.1 MB", uploaded: "5d ago", state: "locked" }
                    ],
                    responsiveness: "High (response < 12h)",
                    diligenceBlockers: ["Customer pipeline contracts verification pending"],
                    decisionTimeline: "Decision target: July 1",
                    crmActivity: [
                        { event: "Deal matched via mandate", user: "System", date: "4 days ago" },
                        { event: "Pitch video watched", user: "Jane Sterling (Investor)", date: "3 days ago" }
                    ],
                    nextAction: "Request access to Q3 Financials",
                    businessModel: "B2B SaaS (API Licensing)",
                    pilots: "5 Enterprise Pilots",
                    diligenceMetrics: {
                        completedReviews: 1,
                        missingFiles: ["Q3 Financials", "Cap Table Detailed"],
                        staleDocs: ["Pitch_Deck_v2.pdf (Updated 180d ago)"],
                        totalExpected: 3
                    },
                    convictionScore: 6,
                    stageHistory: [
                        { stage: "Sourced", timestamp: "May 20, 2026 10:00 AM", done: true },
                        { stage: "Intro Call Scheduled", timestamp: "--", done: false },
                        { stage: "Diligence / VDR Review", timestamp: "--", done: false },
                        { stage: "Term Sheet", timestamp: "--", done: false }
                    ],
                    adminHandoff: {
                        assignedAdmin: "Sarah Compliance",
                        slaCountdown: "Active (24h remaining)",
                        status: "Pending verification"
                    }
                },
                {
                    id: 'omega', name: 'Omega Shield', founder: 'Sarah K.', location: 'NYC',
                    sector: 'Cybersecurity', stage: 'Series A', ask: '$6M Equity', revenue: '$150k ARR',
                    match: 94, kyc: 'Verified', thesis: 'Quantum-resistant encryption for healthcare data.',
                    evidence: 'Pilot running in 3 major hospital networks. Full data room opened.',
                    thumb: '/images/card-entrepreneur.jpg',
                    dur: '03:45', viewed: 'Watched full', status: 'diligence', updates: ['Data Room access granted'],
                    whyMatch: {
                        mandateFit: "Strong Security Fit",
                        thesis: "Quantum-resistant encryption matches deep-tech cybersecurity thesis",
                        stage: "Series A matches mandate",
                        geography: "NYC fits US East Coast mandate",
                        ticketSize: "$6M Ask fits check size policy ($3M-$8M)",
                        traction: "$150k ARR meets growth requirements"
                    },
                    growth: "15% MoM",
                    roundTarget: "$6.0M ($4.2M committed)",
                    verification: "Fully Audited",
                    videoStats: "Watched full (100%)",
                    vaultState: "unlocked",
                    vdrFiles: [
                        { name: "Pitch_Deck_v2.pdf", size: "3.5 MB", uploaded: "4d ago", state: "unlocked" },
                        { name: "Financial_Model_Q4.xlsx", size: "4.2 MB", uploaded: "1d ago", state: "unlocked" },
                        { name: "IP_Audit_Report.pdf", size: "2.1 MB", uploaded: "5d ago", state: "unlocked" }
                    ],
                    responsiveness: "High (response < 12h)",
                    diligenceBlockers: [],
                    decisionTimeline: "Term Sheet target: June 15",
                    crmActivity: [
                        { event: "Deal matched via mandate", user: "System", date: "6 days ago" },
                        { event: "Watchlisted", user: "Jane Sterling (Investor)", date: "5 days ago" },
                        { event: "Data room access requested", user: "Jane Sterling (Investor)", date: "4 days ago" },
                        { event: "Data room access granted", user: "Sarah K. (Founder)", date: "3 days ago" }
                    ],
                    nextAction: "Finalize financial model audit",
                    businessModel: "Enterprise License + SaaS",
                    pilots: "3 Hospital Networks",
                    diligenceMetrics: {
                        completedReviews: 3,
                        missingFiles: [],
                        staleDocs: [],
                        totalExpected: 3
                    },
                    convictionScore: 8,
                    stageHistory: [
                        { stage: "Sourced", timestamp: "May 18, 2026 09:00 AM", done: true },
                        { stage: "Interest Expressed", timestamp: "May 19, 2026 11:30 AM", done: true },
                        { stage: "Intro Call Scheduled", timestamp: "May 21, 2026 02:00 PM", done: true },
                        { stage: "Diligence / VDR Review", timestamp: "May 23, 2026 09:15 AM", done: true }
                    ],
                    adminHandoff: {
                        assignedAdmin: "Sarah Compliance",
                        slaCountdown: "Completed (Audit Clear)",
                        status: "Approved"
                    }
                },
                {
                    id: 'synth', name: 'SynthOS', founder: 'Alex K.', location: 'San Francisco',
                    sector: 'SaaS', stage: 'Seed', ask: '$2M SAFE', revenue: '$5k MRR',
                    match: 88, kyc: 'KYC Verified', thesis: 'Generative AI wrappers for legacy enterprise software.',
                    evidence: 'Fast integration layer that gives 1990s ERP systems a conversational interface.',
                    thumb: '/images/card-entrepreneur.jpg',
                    dur: '01:20', viewed: 'Not watched', status: 'interest_sent', updates: [],
                    whyMatch: {
                        mandateFit: "AI Wrapper Fit",
                        thesis: "Enterprise SaaS integration thesis",
                        stage: "Seed stage matches mandate",
                        geography: "San Francisco fits Silicon Valley mandate",
                        ticketSize: "$2M Ask fits check size policy ($1M-$3M)",
                        traction: "Early MVP showing rapid initial pilot signups"
                    },
                    growth: "45% MoM",
                    roundTarget: "$2.0M SAFE ($1.1M committed)",
                    verification: "Founder Verified",
                    videoStats: "Not watched",
                    vaultState: "locked",
                    vdrFiles: [
                        { name: "Pitch_Deck_v1.pdf", size: "1.9 MB", uploaded: "3d ago", state: "unlocked" },
                        { name: "Tech_Architecture_Spec.pdf", size: "2.8 MB", uploaded: "2d ago", state: "locked" }
                    ],
                    responsiveness: "Medium (response < 24h)",
                    diligenceBlockers: ["Technical architecture review pending"],
                    decisionTimeline: "Decision target: July 10",
                    crmActivity: [
                        { event: "Deal matched via mandate", user: "System", date: "3 days ago" },
                        { event: "Expressed interest", user: "Jane Sterling (Investor)", date: "2 days ago" },
                        { event: "Founder accepted interest", user: "Alex K. (Founder)", date: "1 day ago" }
                    ],
                    nextAction: "Watch pitch video & request tech architecture",
                    businessModel: "SaaS Usage-Based",
                    pilots: "8 Enterprise Pilots",
                    diligenceMetrics: {
                        completedReviews: 1,
                        missingFiles: ["Tech Architecture Spec"],
                        staleDocs: [],
                        totalExpected: 2
                    },
                    convictionScore: 8,
                    stageHistory: [
                        { stage: "Sourced", timestamp: "May 22, 2026 10:45 AM", done: true },
                        { stage: "Interest Expressed", timestamp: "May 23, 2026 04:30 PM", done: true },
                        { stage: "Intro Call Scheduled", timestamp: "--", done: false },
                        { stage: "Diligence / VDR Review", timestamp: "--", done: false }
                    ],
                    adminHandoff: {
                        assignedAdmin: "Mike Operations",
                        slaCountdown: "Active (12h remaining)",
                        status: "Pending founder upload"
                    }
                },
                {
                    id: 'nexus', name: 'Nexus Health', founder: 'Dr. Sarah Lin', location: 'London',
                    sector: 'HealthTech', stage: 'Series A', ask: '$4M Equity', revenue: '$85k MRR',
                    match: 78, kyc: 'KYC Verified', thesis: 'AI triaging for overwhelmed public health clinics.',
                    evidence: 'Deployed in 12 NHS trusts. Saves 4 physician hours per week.',
                    thumb: '/images/card-entrepreneur.jpg',
                    dur: '03:15', viewed: 'Viewed 10s', status: 'watchlist', updates: ['Deck updated 2 hrs ago'],
                    whyMatch: {
                        mandateFit: "Moderate Fit",
                        thesis: "AI triaging matches health-tech thesis",
                        stage: "Series A matches mandate",
                        geography: "London fits UK/Europe expansion mandate",
                        ticketSize: "$4M Ask fits check size policy",
                        traction: "$85k MRR meets growth hurdle"
                    },
                    growth: "18% MoM",
                    roundTarget: "$4.0M ($2.0M committed)",
                    verification: "KYC Verified",
                    videoStats: "Watched 10s (5%)",
                    accessState: ACCESS_STATE.REQUEST_VDR,
                    vdrFiles: [
                        { name: "Pitch_Deck_NHS.pdf", size: "3.1 MB", uploaded: "5d ago", state: "unlocked" },
                        { name: "NHS_Pilot_Contracts.pdf", size: "4.5 MB", uploaded: "2d ago", state: "locked" }
                    ],
                    responsiveness: "Low (response > 48h)",
                    diligenceBlockers: ["SLA verification on pilot contracts"],
                    decisionTimeline: "Decision target: June 30",
                    crmActivity: [
                        { event: "Deal matched via mandate", user: "System", date: "5 days ago" },
                        { event: "Watchlisted", user: "Jane Sterling (Investor)", date: "4 days ago" },
                        { event: "Requested VDR Access", user: "Jane Sterling (Investor)", date: "2 days ago" }
                    ],
                    nextAction: "Follow up on VDR access request",
                    businessModel: "B2B SaaS (Contracted)",
                    pilots: "12 NHS Trusts",
                    diligenceMetrics: {
                        completedReviews: 1,
                        missingFiles: ["NHS Pilot Contracts"],
                        staleDocs: ["Pitch_Deck_NHS.pdf (Updated 180d ago)"],
                        totalExpected: 2
                    },
                    convictionScore: 4,
                    stageHistory: [
                        { stage: "Sourced", timestamp: "May 21, 2026 08:30 AM", done: true },
                        { stage: "Interest Expressed", timestamp: "May 22, 2026 11:15 AM", done: true },
                        { stage: "Intro Call Scheduled", timestamp: "--", done: false },
                        { stage: "Diligence / VDR Review", timestamp: "--", done: false }
                    ],
                    adminHandoff: {
                        assignedAdmin: "Sarah Compliance",
                        slaCountdown: "Stalled (>48h SLA warning)",
                        status: "Awaiting documents"
                    }
                },
                {
                    id: 'aurora', name: 'Aurora Climate', founder: 'Team of 3', location: 'Berlin',
                    sector: 'ClimateTech', stage: 'Series A', ask: '$5M Equity', revenue: '$120k ARR',
                    match: 65, kyc: 'Verified', thesis: 'Satellite-based carbon accounting verification.',
                    evidence: 'Proprietary models processing Sentinel-2 data to audit carbon offset claims globally.',
                    thumb: '/images/card-entrepreneur.jpg',
                    dur: '02:50', viewed: 'Watched full', status: 'intro_review', updates: ['Founder accepted interest'],
                    whyMatch: {
                        mandateFit: "Climate Mandate Fit",
                        thesis: "Satellite accounting matches climate carbon tracking thesis",
                        stage: "Series A matches mandate",
                        geography: "Berlin fits EU mandate",
                        ticketSize: "$5M Ask fits check size policy",
                        traction: "First pilot revenue established"
                    },
                    growth: "30% MoM",
                    roundTarget: "$5.0M ($3.0M committed)",
                    verification: "Fully Audited",
                    videoStats: "Watched full (100%)",
                    vaultState: "unlocked",
                    vdrFiles: [
                        { name: "Aurora_Deck_Q1.pdf", size: "2.7 MB", uploaded: "5d ago", state: "unlocked" },
                        { name: "Satellite_Validation_Report.pdf", size: "5.1 MB", uploaded: "3d ago", state: "unlocked" }
                    ],
                    responsiveness: "High (response < 12h)",
                    diligenceBlockers: ["Confirming validation methodology"],
                    decisionTimeline: "Meeting Scheduled (Today)",
                    crmActivity: [
                        { event: "Deal matched via mandate", user: "System", date: "7 days ago" },
                        { event: "Watchlisted", user: "Jane Sterling (Investor)", date: "6 days ago" },
                        { event: "Intro call scheduled", user: "Jane Sterling (Investor)", date: "Today" }
                    ],
                    nextAction: "Attend scheduled Intro Call",
                    businessModel: "Data Subscription (API)",
                    pilots: "4 Active Pilots",
                    diligenceMetrics: {
                        completedReviews: 2,
                        missingFiles: [],
                        staleDocs: [],
                        totalExpected: 2
                    },
                    convictionScore: 8,
                    stageHistory: [
                        { stage: "Sourced", timestamp: "May 19, 2026 11:20 AM", done: true },
                        { stage: "Interest Expressed", timestamp: "May 20, 2026 03:00 PM", done: true },
                        { stage: "Intro Call Scheduled", timestamp: "May 22, 2026 02:00 PM", done: true },
                        { stage: "Diligence / VDR Review", timestamp: "--", done: false }
                    ],
                    adminHandoff: {
                        assignedAdmin: "Mike Operations",
                        slaCountdown: "Active (Next milestone today)",
                        status: "Approved"
                    }
                },
                {
                    id: 'veridian', name: 'Veridian AI', founder: 'Dr. Elena Rostova', location: 'Seattle',
                    sector: 'ClimateTech', stage: 'Seed', ask: '$2.0M SAFE', revenue: '$12k MRR',
                    match: 91, kyc: 'KYC Verified', thesis: 'AI-driven crop yield optimization using high-resolution hyperspectral satellite imagery.',
                    evidence: 'Working with 3 major cooperative farms in Washington state, increasing yield by 14%.',
                    thumb: '/images/card-entrepreneur.jpg',
                    dur: '02:10', viewed: 'Not watched', status: 'discover', updates: [],
                    whyMatch: {
                        mandateFit: "Direct Climate & Agriculture Match",
                        thesis: "AI optimization for agriculture fits resource efficiency thesis",
                        stage: "Perfect Seed stage match",
                        geography: "US Pacific Northwest fits North American mandate",
                        ticketSize: "$2.0M Ask fits check size policy ($1M-$3M)",
                        traction: "Pilot revenue meets minimum Seed threshold"
                    },
                    growth: "19% MoM",
                    roundTarget: "$2.0M ($1.0M committed)",
                    verification: "Founder Verified",
                    videoStats: "Not watched",
                    vaultState: "locked",
                    vdrFiles: [
                        { name: "Veridian_Deck_Seed.pdf", size: "3.2 MB", uploaded: "3d ago", state: "unlocked" },
                        { name: "Financial_Forecast_v1.xlsx", size: "1.4 MB", uploaded: "2d ago", state: "locked" }
                    ],
                    responsiveness: "High (response < 12h)",
                    diligenceBlockers: [],
                    decisionTimeline: "Decision target: July 15",
                    crmActivity: [
                        { event: "Deal matched via mandate", user: "System", date: "2 days ago" }
                    ],
                    nextAction: "Request access to Financial Forecast",
                    businessModel: "SaaS (Annual Contracts)",
                    pilots: "3 Cooperative Farms",
                    diligenceMetrics: {
                        completedReviews: 1,
                        missingFiles: ["Financial Forecast"],
                        staleDocs: [],
                        totalExpected: 2
                    },
                    convictionScore: 7,
                    stageHistory: [
                        { stage: "Sourced", timestamp: "May 25, 2026 02:00 PM", done: true },
                        { stage: "Intro Call Scheduled", timestamp: "--", done: false },
                        { stage: "Diligence / VDR Review", timestamp: "--", done: false }
                    ],
                    adminHandoff: {
                        assignedAdmin: "Mike Operations",
                        slaCountdown: "Active (36h remaining)",
                        status: "Pending review"
                    }
                },
                {
                    id: 'nova', name: 'Nova Health', founder: 'Dr. Marcus Vance', location: 'Chicago',
                    sector: 'HealthTech', stage: 'Series A', ask: '$5.0M Equity', revenue: '$90k MRR',
                    match: 95, kyc: 'KYC Verified', thesis: 'Automated intake screening and triage utilizing clinical conversational models.',
                    evidence: 'Integrated with 5 regional health networks, reducing clinic waiting times by 35%.',
                    thumb: '/images/card-entrepreneur.jpg',
                    dur: '03:05', viewed: 'Watched 1m', status: 'discover', updates: [],
                    whyMatch: {
                        mandateFit: "Premium HealthTech Target",
                        thesis: "Clinical triage models match workflow automation thesis",
                        stage: "Perfect Series A match",
                        geography: "Midwest hub fits national scope policy",
                        ticketSize: "$5M Ask fits check size policy ($3M-$8M)",
                        traction: "$1.1M ARR meets Series A threshold"
                    },
                    growth: "25% MoM",
                    roundTarget: "$5.0M ($3.2M committed)",
                    verification: "Fully Audited",
                    videoStats: "Watched 1m (33%)",
                    vaultState: "locked",
                    vdrFiles: [
                        { name: "Nova_SeriesA_Deck.pdf", size: "4.1 MB", uploaded: "4d ago", state: "unlocked" },
                        { name: "HIPAA_Compliance_Report.pdf", size: "2.8 MB", uploaded: "2d ago", state: "locked" },
                        { name: "Cap_Table_Current.pdf", size: "1.2 MB", uploaded: "1d ago", state: "locked" }
                    ],
                    responsiveness: "High (response < 12h)",
                    diligenceBlockers: [],
                    decisionTimeline: "Decision target: July 8",
                    crmActivity: [
                        { event: "Deal matched via mandate", user: "System", date: "3 days ago" }
                    ],
                    nextAction: "Request HIPAA & Cap Table access",
                    businessModel: "SaaS per Practitioner",
                    pilots: "5 Health Networks",
                    diligenceMetrics: {
                        completedReviews: 1,
                        missingFiles: ["HIPAA Compliance Report", "Cap Table Current"],
                        staleDocs: [],
                        totalExpected: 3
                    },
                    convictionScore: 8,
                    stageHistory: [
                        { stage: "Sourced", timestamp: "May 24, 2026 10:30 AM", done: true },
                        { stage: "Intro Call Scheduled", timestamp: "--", done: false },
                        { stage: "Diligence / VDR Review", timestamp: "--", done: false }
                    ],
                    adminHandoff: {
                        assignedAdmin: "Sarah Compliance",
                        slaCountdown: "Active (48h remaining)",
                        status: "Pending verification"
                    }
                },
                {
                    id: 'cyberdyne', name: 'Cyberdyne Systems', founder: 'Miles Dyson', location: 'Austin',
                    sector: 'Cybersecurity', stage: 'Seed', ask: '$1.8M Equity', revenue: '$15k MRR',
                    match: 89, kyc: 'KYC Verified', thesis: 'Decentralized zero-trust key management networks for Edge computing networks.',
                    evidence: 'Working with 10 early design partners in defense and industrial manufacturing.',
                    thumb: '/images/card-entrepreneur.jpg',
                    dur: '01:50', viewed: 'Not watched', status: 'discover', updates: [],
                    whyMatch: {
                        mandateFit: "High-Priority Security Target",
                        thesis: "Zero-trust edge management aligns with security infrastructure thesis",
                        stage: "Perfect Seed match",
                        geography: "Austin fits US South/Texas mandate",
                        ticketSize: "$1.8M Ask fits check size policy ($1M-$3M)",
                        traction: "$15k MRR meets minimum requirements"
                    },
                    growth: "15% MoM",
                    roundTarget: "$1.8M ($1.0M committed)",
                    verification: "Founder Verified",
                    videoStats: "Not watched",
                    vaultState: "locked",
                    vdrFiles: [
                        { name: "Cyberdyne_KeyManager_Deck.pdf", size: "2.1 MB", uploaded: "5d ago", state: "unlocked" },
                        { name: "Security_Architecture_v2.pdf", size: "3.5 MB", uploaded: "2d ago", state: "locked" }
                    ],
                    responsiveness: "Medium (response < 24h)",
                    diligenceBlockers: [],
                    decisionTimeline: "Decision target: July 20",
                    crmActivity: [
                        { event: "Deal matched via mandate", user: "System", date: "5 days ago" }
                    ],
                    nextAction: "Request Security Architecture spec",
                    businessModel: "Developer Licensing (API)",
                    pilots: "10 Design Partners",
                    diligenceMetrics: {
                        completedReviews: 1,
                        missingFiles: ["Security Architecture v2"],
                        staleDocs: [],
                        totalExpected: 2
                    },
                    convictionScore: 6,
                    stageHistory: [
                        { stage: "Sourced", timestamp: "May 22, 2026 04:00 PM", done: true },
                        { stage: "Intro Call Scheduled", timestamp: "--", done: false },
                        { stage: "Diligence / VDR Review", timestamp: "--", done: false }
                    ],
                    adminHandoff: {
                        assignedAdmin: "Mike Operations",
                        slaCountdown: "Active (72h remaining)",
                        status: "Pending review"
                    }
                },
                {
                    id: 'starlight', name: 'Starlight Solar', founder: 'Hannah Arendt', location: 'Munich',
                    sector: 'ClimateTech', stage: 'Series A', ask: '$8.0M Equity', revenue: '$210k ARR',
                    match: 93, kyc: 'Verified', thesis: 'High-efficiency thin-film solar coatings for industrial warehouse facades.',
                    evidence: 'First pilot coating applied to a 10,000 sqm logistics center in Bavaria.',
                    thumb: '/images/card-entrepreneur.jpg',
                    dur: '02:40', viewed: 'Not watched', status: 'discover', updates: [],
                    whyMatch: {
                        mandateFit: "Strong Climate/DeepTech Match",
                        thesis: "Industrial solar coatings align with carbon reduction mandate",
                        stage: "Series A matches mandate",
                        geography: "Munich fits EU expansion sandbox",
                        ticketSize: "$8.0M Ask fits check size policy ($3M-$8M)",
                        traction: "ARR matches minimum threshold for hardware-enabled ClimateTech"
                    },
                    growth: "20% MoM",
                    roundTarget: "$8.0M ($4.5M committed)",
                    verification: "Fully Audited",
                    videoStats: "Not watched",
                    vaultState: "locked",
                    vdrFiles: [
                        { name: "Starlight_Solar_Deck.pdf", size: "3.8 MB", uploaded: "6d ago", state: "unlocked" },
                        { name: "Bavaria_Pilot_Report.pdf", size: "4.2 MB", uploaded: "3d ago", state: "locked" },
                        { name: "Patent_Portfolio.pdf", size: "1.9 MB", uploaded: "5d ago", state: "locked" }
                    ],
                    responsiveness: "High (response < 12h)",
                    diligenceBlockers: [],
                    decisionTimeline: "Decision target: July 12",
                    crmActivity: [
                        { event: "Deal matched via mandate", user: "System", date: "6 days ago" }
                    ],
                    nextAction: "Request Pilot Report & Patents access",
                    businessModel: "B2B Coating Services + Licensing",
                    pilots: "1 Industrial Logistics Hub",
                    diligenceMetrics: {
                        completedReviews: 1,
                        missingFiles: ["Bavaria Pilot Report", "Patent Portfolio"],
                        staleDocs: [],
                        totalExpected: 3
                    },
                    convictionScore: 8,
                    stageHistory: [
                        { stage: "Sourced", timestamp: "May 21, 2026 09:00 AM", done: true },
                        { stage: "Intro Call Scheduled", timestamp: "--", done: false },
                        { stage: "Diligence / VDR Review", timestamp: "--", done: false }
                    ],
                    adminHandoff: {
                        assignedAdmin: "Sarah Compliance",
                        slaCountdown: "Active (24h remaining)",
                        status: "Pending verification"
                    }
                },
                {
                    id: 'finflow', name: 'Finflow', founder: 'Linus Tan', location: 'Singapore',
                    sector: 'FinTech', stage: 'Seed', ask: '$1.2M SAFE', revenue: '$8k MRR',
                    match: 87, kyc: 'KYC Verified', thesis: 'Multi-currency cross-border settlement rails for Southeast Asian SMEs.',
                    evidence: '50 active SME merchants routing $500k monthly transaction volume.',
                    thumb: '/images/card-entrepreneur.jpg',
                    dur: '01:30', viewed: 'Not watched', status: 'discover', updates: [],
                    whyMatch: {
                        mandateFit: "APAC FinTech Match",
                        thesis: "SME cross-border payment rails fit trade settlement thesis",
                        stage: "Perfect Seed match",
                        geography: "Singapore hub fits Southeast Asia sandbox mandate",
                        ticketSize: "$1.2M SAFE Ask fits check size policy ($1M-$3M)",
                        traction: "Volume metrics exceed expectations for MVP stage"
                    },
                    growth: "28% MoM",
                    roundTarget: "$1.2M ($700k committed)",
                    verification: "Founder Verified",
                    videoStats: "Not watched",
                    vaultState: "locked",
                    vdrFiles: [
                        { name: "Finflow_APAC_Deck.pdf", size: "2.5 MB", uploaded: "4d ago", state: "unlocked" },
                        { name: "MAS_Regulatory_Compliance.pdf", size: "3.1 MB", uploaded: "3d ago", state: "locked" }
                    ],
                    responsiveness: "High (response < 12h)",
                    diligenceBlockers: [],
                    decisionTimeline: "Decision target: July 22",
                    crmActivity: [
                        { event: "Deal matched via mandate", user: "System", date: "4 days ago" }
                    ],
                    nextAction: "Request MAS Compliance report",
                    businessModel: "Transaction Take-Rate (0.5%)",
                    pilots: "50 SME Merchants",
                    diligenceMetrics: {
                        completedReviews: 1,
                        missingFiles: ["MAS Regulatory Compliance"],
                        staleDocs: [],
                        totalExpected: 2
                    },
                    convictionScore: 7,
                    stageHistory: [
                        { stage: "Sourced", timestamp: "May 23, 2026 11:00 AM", done: true },
                        { stage: "Intro Call Scheduled", timestamp: "--", done: false },
                        { stage: "Diligence / VDR Review", timestamp: "--", done: false }
                    ],
                    adminHandoff: {
                        assignedAdmin: "Mike Operations",
                        slaCountdown: "Active (48h remaining)",
                        status: "Pending review"
                    }
                },
                {
                    id: 'zenith', name: 'Zenith SaaS', founder: 'Robert Chen', location: 'San Francisco',
                    sector: 'SaaS', stage: 'Series A', ask: '$4.5M Equity', revenue: '$110k MRR',
                    match: 94, kyc: 'KYC Verified', thesis: 'Collaborative AI workspace for corporate legal teams to co-draft complex contracts.',
                    evidence: 'Active trials in 15 top-tier US corporate law firms.',
                    thumb: '/images/card-entrepreneur.jpg',
                    dur: '02:25', viewed: 'Not watched', status: 'discover', updates: [],
                    whyMatch: {
                        mandateFit: "Premium Enterprise SaaS Fit",
                        thesis: "AI workspace for corporate legal fits enterprise workflow thesis",
                        stage: "Perfect Series A match",
                        geography: "Silicon Valley matches North America mandate",
                        ticketSize: "$4.5M Ask fits check size policy ($3M-$8M)",
                        traction: "$1.3M ARR meets Series A scale threshold"
                    },
                    growth: "21% MoM",
                    roundTarget: "$4.5M ($2.5M committed)",
                    verification: "Founder Verified",
                    videoStats: "Not watched",
                    vaultState: "locked",
                    vdrFiles: [
                        { name: "Zenith_SeriesA_Deck.pdf", size: "3.4 MB", uploaded: "5d ago", state: "unlocked" },
                        { name: "Financial_Model_Zenith.xlsx", size: "2.5 MB", uploaded: "3d ago", state: "locked" },
                        { name: "Security_Audit_SOC2.pdf", size: "1.8 MB", uploaded: "2d ago", state: "locked" }
                    ],
                    responsiveness: "High (response < 12h)",
                    diligenceBlockers: [],
                    decisionTimeline: "Decision target: July 10",
                    crmActivity: [
                        { event: "Deal matched via mandate", user: "System", date: "5 days ago" }
                    ],
                    nextAction: "Request access to SOC2 & Financial Model",
                    businessModel: "SaaS Subscription (Per Seat)",
                    pilots: "15 Corporate Law Firms",
                    diligenceMetrics: {
                        completedReviews: 1,
                        missingFiles: ["Financial Model Zenith", "Security Audit SOC2"],
                        staleDocs: [],
                        totalExpected: 3
                    },
                    convictionScore: 8,
                    stageHistory: [
                        { stage: "Sourced", timestamp: "May 22, 2026 09:15 AM", done: true },
                        { stage: "Intro Call Scheduled", timestamp: "--", done: false },
                        { stage: "Diligence / VDR Review", timestamp: "--", done: false }
                    ],
                    adminHandoff: {
                        assignedAdmin: "Mike Operations",
                        slaCountdown: "Active (24h remaining)",
                        status: "Pending review"
                    }
                }
            ]
        };

        this.syncLiveVerifiedStartups();
        document.addEventListener('invSwitchVdrDeal', (e) => {
            if (e.detail) {
                this.state.selectedDealId = e.detail;
                this.saveStateToLocalStorage();
                this.render();
            }
        });
        document.addEventListener('invToast', (e) => {
            if (e.detail) this.showToast(e.detail, 'info');
        });
        document.addEventListener('change', (e) => {
            if (e.target && e.target.id === 'invAvailabilitySelect') {
                this.state.availabilityStatus = e.target.value;
                this.saveStateToLocalStorage();
                this.showToast(`Availability updated: ${e.target.value}`, 'success');
            }
        });
        this.setupGlobalListeners();
        this.render();
    }

    mergeLiveFeedList(liveItems) {
        if (!Array.isArray(liveItems) || !this.state || !Array.isArray(this.state.deals)) return false;
        const liveById = new Map();
        liveItems.forEach(item => {
            if (item && item.id) liveById.set(item.id, item);
        });
        let changed = false;
        // Remove any previously injected live-* item no longer present on live feed (unless investor already engaged)
        const kept = this.state.deals.filter(d => {
            if (d.id && d.id.startsWith('live-') && d.status === 'discover' && !liveById.has(d.id)) {
                changed = true;
                return false;
            }
            return true;
        });
        liveById.forEach((item, id) => {
            if (!kept.some(d => d.id === id)) {
                kept.unshift({
                    whyMatch: {
                        mandateFit: 'KYC & 100% Readiness Verified',
                        thesis: item.thesis || 'Verified founder pitch',
                        stage: `${item.stage || 'Seed'} round active`,
                        geography: item.location || 'India',
                        ticketSize: item.ask || '$1.5M',
                        traction: item.pilots || 'Verified metrics'
                    },
                    stageHistory: [{ stage: 'Verified Live Pitch', timestamp: 'Just now', done: true }],
                    ...item
                });
                changed = true;
            }
        });
        if (changed) {
            this.state.deals = kept;
        }
        return changed;
    }

    async syncLiveVerifiedStartups() {
        try {
            const rawLocal = localStorage.getItem('fe_live_pitches_v1');
            const localList = rawLocal ? JSON.parse(rawLocal) : [];
            if (Array.isArray(localList) && this.mergeLiveFeedList(localList)) {
                this.render();
            }
            const feedRes = await apiRequest('/api/investor/feed');
            if (!feedRes.fallbackToLocal && feedRes.ok && Array.isArray(feedRes.data?.startups)) {
                if (this.mergeLiveFeedList(feedRes.data.startups)) {
                    this.saveStateToLocalStorage();
                    this.render();
                }
            }
        } catch {
            // Ignore live feed sync errors
        }
    }

    recordInvestorInterestLocally(deal, action) {
        if (!deal || !deal.tenantId) return;
        try {
            const key = `fe_entrepreneur_state_v1_${deal.tenantId}`;
            const raw = localStorage.getItem(key);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (!parsed || !parsed.kycVerified || !parsed.published || !(parsed.pitch && parsed.pitch.videoFile)) return;
            const investorOrg = this.state?.account?.org || this.state?.account?.name || 'Climate Capital';
            if (!Array.isArray(parsed.pipeline)) parsed.pipeline = [];
            if (!Array.isArray(parsed.alerts)) parsed.alerts = [];
            const exists = parsed.pipeline.find(d => d.investor === investorOrg);
            if (!exists) {
                parsed.pipeline.unshift({
                    id: `deal-${Date.now()}`,
                    investor: investorOrg,
                    firmType: 'Verified Investor',
                    score: deal.match || 92,
                    stage: action === 'request_vdr' ? 'Diligence' : 'Requested Intro',
                    notes: action === 'request_vdr' ? 'Requested access to Diligence Vault.' : 'Investor watched live pitch and requested introduction.',
                    potentialAmount: '$500,000',
                    owner: 'Platform Admin',
                    lastUpdated: 'Just now',
                    nextAction: action === 'request_vdr' ? 'Grant Diligence Vault Access' : 'Approve Introduction Request',
                    urgency: 'high',
                    history: [{ time: 'Just now', action: `${investorOrg} expressed interest (${action})` }]
                });
                parsed.alerts.unshift({
                    id: `a-${Date.now()}`,
                    text: `${investorOrg} ${action === 'request_vdr' ? 'requested diligence vault access' : 'expressed interest and requested an introduction'}.`,
                    time: 'Just now',
                    count: 1,
                    actionTab: 'pipeline'
                });
                localStorage.setItem(key, JSON.stringify(parsed));
            }
        } catch {
            // Ignore storage errors
        }
    }

    setupGlobalListeners() {
        // Mobile Drawer Toggle
        const invMobileBtn = document.getElementById('invMobileNavBtn');
        const invLeftRail = document.getElementById('invLeftRail');
        const invBackdrop = document.getElementById('invMobileBackdrop');
        const closeInvMobileNav = () => {
            if (invLeftRail) invLeftRail.classList.remove('mobile-open');
            if (invBackdrop) invBackdrop.classList.remove('active');
            if (invMobileBtn) invMobileBtn.setAttribute('aria-expanded', 'false');
        };
        this.closeMobileNav = closeInvMobileNav;
        if (invMobileBtn && invLeftRail) {
            invMobileBtn.addEventListener('click', () => {
                const opening = !invLeftRail.classList.contains('mobile-open');
                invLeftRail.classList.toggle('mobile-open', opening);
                if (invBackdrop) invBackdrop.classList.toggle('active', opening);
                invMobileBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
            });
        }
        if (invBackdrop) {
            invBackdrop.addEventListener('click', closeInvMobileNav);
        }

        // Sidebar Toggle
        document.getElementById('sidebarToggle').addEventListener('click', () => {
            this.state.navCollapsed = !this.state.navCollapsed;
            const layout = document.getElementById('mainLayout');
            if (this.state.navCollapsed) layout.classList.add('collapsed-nav');
            else layout.classList.remove('collapsed-nav');
        });

        // Mandate Chips Toggle & Edit Mandate Modal
        const bindMandateChips = () => {
            document.querySelectorAll('.mandate-chip').forEach(chip => {
                chip.addEventListener('click', (e) => {
                    e.currentTarget.classList.toggle('active');
                    const name = e.currentTarget.textContent.replace('✦', '').trim();
                    const item = this.state.account.mandates.find(m => m.name === name);
                    if (item) item.active = e.currentTarget.classList.contains('active');
                });
            });
        };
        bindMandateChips();

        const mandateModal = document.getElementById('editMandateModalOverlay');
        const openMandateModal = () => {
            if (!mandateModal) return;
            const sectors = ['FinTech', 'AI/ML', 'HealthTech', 'SaaS', 'ClimateTech', 'DeepTech', 'EdTech'];
            const existingNames = new Set(this.state.account.mandates.map(m => m.name));
            this.state.account.mandates.forEach(m => { if (!sectors.includes(m.name)) sectors.push(m.name); });
            const box = document.getElementById('mandateSectorCheckboxes');
            if (box) {
                box.innerHTML = sectors.map(sec => {
                    const checked = existingNames.has(sec);
                    return `<label style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border:1px solid var(--inv-divider);border-radius:6px;font-size:0.8rem;cursor:pointer;"><input type="checkbox" value="${sec}" ${checked ? 'checked' : ''}> ${sec}</label>`;
                }).join('');
            }
            const fundIn = document.getElementById('mandateFundInput');
            const stageSel = document.getElementById('mandateStageSelect');
            if (fundIn) fundIn.value = this.state.account.name;
            if (stageSel) stageSel.value = this.state.account.tier;
            mandateModal.classList.add('active');
        };
        const closeMandateModal = () => {
            if (mandateModal) mandateModal.classList.remove('active');
        };
        const editMandateBtn = document.getElementById('editMandateBtn');
        if (editMandateBtn) editMandateBtn.addEventListener('click', openMandateModal);
        const dropdownProfileBtn = document.getElementById('dropdownProfileBtn');
        if (dropdownProfileBtn) dropdownProfileBtn.addEventListener('click', () => {
            const ad = document.getElementById('avatarDropdown');
            if (ad) ad.classList.remove('active');
            this.state.activeTab = 'profile';
            this.saveStateToLocalStorage();
            this.render();
        });
        const dropdownAccountSettingsBtn = document.getElementById('dropdownAccountSettingsBtn');
        if (dropdownAccountSettingsBtn) dropdownAccountSettingsBtn.addEventListener('click', () => {
            const ad = document.getElementById('avatarDropdown');
            if (ad) ad.classList.remove('active');
            this.state.activeTab = 'settings';
            this.saveStateToLocalStorage();
            this.render();
        });
        const dropdownEditMandateBtn = document.getElementById('dropdownEditMandateBtn');
        if (dropdownEditMandateBtn) dropdownEditMandateBtn.addEventListener('click', () => {
            const ad = document.getElementById('avatarDropdown');
            if (ad) ad.classList.remove('active');
            openMandateModal();
        });
        const closeMandateModalBtn = document.getElementById('closeMandateModalBtn');
        if (closeMandateModalBtn) closeMandateModalBtn.addEventListener('click', closeMandateModal);
        const cancelMandateBtn = document.getElementById('cancelMandateBtn');
        if (cancelMandateBtn) cancelMandateBtn.addEventListener('click', closeMandateModal);
        if (mandateModal) mandateModal.addEventListener('click', (e) => { if (e.target === mandateModal) closeMandateModal(); });
        const saveMandateBtn = document.getElementById('saveMandateBtn');
        if (saveMandateBtn) saveMandateBtn.addEventListener('click', () => {
            const fundVal = (document.getElementById('mandateFundInput')?.value || '').trim();
            const stageVal = document.getElementById('mandateStageSelect')?.value || this.state.account.tier;
            const checked = Array.from(document.querySelectorAll('#mandateSectorCheckboxes input[type="checkbox"]:checked')).map(cb => cb.value);
            if (fundVal) this.state.account.name = fundVal;
            this.state.account.tier = stageVal;
            if (checked.length > 0) {
                const prevActive = new Map(this.state.account.mandates.map(m => [m.name, m.active]));
                this.state.account.mandates = checked.map(name => ({ name, active: prevActive.has(name) ? prevActive.get(name) : true }));
            }
            const nameEl = document.getElementById('invAccountName');
            const tierEl = document.getElementById('invAccountTier');
            const tagsEl = document.getElementById('mandateTags');
            if (nameEl) nameEl.textContent = this.state.account.name;
            if (tierEl) tierEl.innerHTML = `<span>★</span> ${this.state.account.tier}`;
            if (tagsEl) {
                tagsEl.innerHTML = this.state.account.mandates.map(m => `<span class="mandate-chip ${m.active ? 'active' : ''}">✦ ${m.name}</span>`).join(' ');
                bindMandateChips();
            }
            try { localStorage.setItem('invAccountMandate', JSON.stringify(this.state.account)); } catch (_) {}
            closeMandateModal();
            if (typeof this.showToast === 'function') this.showToast('Investment mandate updated.', 'success');
        });

        // Command Palette Cmd+K
        const overlay = document.getElementById('cmdOverlay');
        const input = document.getElementById('cmdInput');
        const cmdResults = document.getElementById('cmdResults');
        const openCmd = () => { overlay.classList.add('active'); input.focus(); };
        const closeCmd = () => { overlay.classList.remove('active'); input.value = ''; };

        const searchWrapper = document.getElementById('searchWrapper');
        const searchTriggerBtn = document.getElementById('searchTriggerBtn');
        const topSearchInput = document.getElementById('topSearchInput');

        searchTriggerBtn.addEventListener('click', () => {
            searchWrapper.classList.toggle('open');
            if (searchWrapper.classList.contains('open')) topSearchInput.focus();
        });
        
        topSearchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                searchWrapper.classList.remove('open');
                topSearchInput.value = '';
                openCmd();
            }
        });
        
        topSearchInput.addEventListener('blur', () => {
            if (topSearchInput.value === '') searchWrapper.classList.remove('open');
        });

        overlay.addEventListener('click', (e) => { if (e.target === overlay) closeCmd(); });
        
        // Command Palette Input Search logic
        input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            if (!query) {
                cmdResults.innerHTML = `
                    <div style="padding: 8px 24px; font-size: 0.75rem; font-weight: 600; color: var(--inv-text-secondary); text-transform: uppercase;">Recent Searches</div>
                    <div class="cmd-res-item" data-tab="deals" data-id="stripe"><span class="icon">🏢</span><div><div class="font-semibold">Stripe Financials Q4</div><div class="text-xs text-muted">Portfolio > Document Room</div></div></div>
                    <div class="cmd-res-item" data-tab="deals" data-id="omega"><span class="icon">👤</span><div><div class="font-semibold">Sarah K. (Omega Shield)</div><div class="text-xs text-muted">Founder Profile</div></div></div>
                    <div class="cmd-res-item" data-tab="insights"><span class="icon">📈</span><div><div class="font-semibold">LatAm SaaS Trends 2026</div><div class="text-xs text-muted">Insights > Sector Analysis</div></div></div>
                `;
                return;
            }

            const items = [
                { title: 'Stripe', sub: 'Portfolio > Scale Performance', type: 'portfolio', tab: 'portfolio', icon: '🏢' },
                { title: 'SpaceX', sub: 'Portfolio > DeepTech', type: 'portfolio', tab: 'portfolio', icon: '🚀' },
                { title: 'Nexus Health', sub: 'Active Deal > HealthTech', type: 'deals', tab: 'deals', id: 'nexus', icon: '📁' },
                { title: 'AeroSpace Logix', sub: 'Active Deal > FinTech', type: 'deals', tab: 'deals', id: 'acme', icon: '📁' },
                { title: 'SynthOS', sub: 'Active Deal > SaaS', type: 'deals', tab: 'deals', id: 'synth', icon: '📁' },
                { title: 'Aurora Climate', sub: 'Watchlist > ClimateTech', type: 'watchlist', tab: 'watchlist', icon: '⭐' },
                { title: 'Meetings & Interactions', sub: 'Operations Calendar', type: 'meetings', tab: 'meetings', icon: '📅' },
                { title: 'Insights & Analytics', sub: 'Operations Insights', type: 'insights', tab: 'insights', icon: '📈' }
            ];

            const filtered = items.filter(it => it.title.toLowerCase().includes(query) || it.sub.toLowerCase().includes(query));

            if (filtered.length === 0) {
                cmdResults.innerHTML = `<div style="padding: 24px; text-align: center; color: var(--inv-text-secondary); font-size: 0.875rem;">No results found for "${this.escapeHtml(query)}"</div>`;
            } else {
                cmdResults.innerHTML = filtered.map((it, idx) => `
                    <div class="cmd-res-item ${idx === 0 ? 'selected' : ''}" data-tab="${it.tab}" data-id="${it.id || ''}" style="display: flex; align-items: center; gap: 16px; padding: 12px 24px; cursor: pointer; transition: background 0.2s;">
                        <span class="icon" style="font-size: 1.25rem;">${it.icon}</span>
                        <div>
                            <div class="font-semibold" style="color: var(--inv-text-primary);">${it.title}</div>
                            <div class="text-xs text-muted">${it.sub}</div>
                        </div>
                    </div>
                `).join('');
            }
        });

        // Add selection and keyboard navigation
        let activeIndex = 0;
        input.addEventListener('keydown', (e) => {
            const items = cmdResults.querySelectorAll('.cmd-res-item');
            if (!items.length) return;

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                items[activeIndex].classList.remove('selected');
                activeIndex = (activeIndex + 1) % items.length;
                items[activeIndex].classList.add('selected');
                items[activeIndex].scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                items[activeIndex].classList.remove('selected');
                activeIndex = (activeIndex - 1 + items.length) % items.length;
                items[activeIndex].classList.add('selected');
                items[activeIndex].scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'Enter') {
                e.preventDefault();
                const selected = items[activeIndex];
                if (selected) {
                    const tab = selected.dataset.tab;
                    const id = selected.dataset.id;
                    this.state.activeTab = tab;
                    if (id) this.state.selectedDealId = id;
                    closeCmd();
                    this.render();
                }
            }
        });

        cmdResults.addEventListener('click', (e) => {
            const item = e.target.closest('.cmd-res-item');
            if (item) {
                const tab = item.dataset.tab;
                const id = item.dataset.id;
                this.state.activeTab = tab;
                if (id) this.state.selectedDealId = id;
                closeCmd();
                this.render();
            }
        });

        document.addEventListener('keydown', (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                overlay.classList.contains('active') ? closeCmd() : openCmd();
            }
            if (e.key === 'Escape') closeCmd();
        });

        // Notifications Toggle
        const bellBtn = document.getElementById('bellBtn');
        const notifDropdown = document.getElementById('notifDropdown');
        bellBtn.addEventListener('click', (e) => {
            notifDropdown.classList.toggle('active');
            avatarDropdown.classList.remove('active');
            e.stopPropagation();
        });
        
        // Avatar Toggle
        const avatarBtn = document.getElementById('avatarBtn');
        const avatarDropdown = document.getElementById('avatarDropdown');
        avatarBtn.addEventListener('click', (e) => {
            avatarDropdown.classList.toggle('active');
            notifDropdown.classList.remove('active');
            e.stopPropagation();
        });

        // Interactive behavior for avatar dropdown menu items
        const avatarDropdownItems = document.querySelectorAll('#avatarDropdown .notif-item');
        avatarDropdownItems.forEach(item => {
            item.style.cursor = 'pointer';
            item.addEventListener('click', async (e) => {
                const text = e.currentTarget.textContent;
                if (text.includes('Log Out')) {
                    this.showToast('Logging out...');
                    await apiRequest('/api/auth/logout', { method: 'POST' });
                    clearLocalAuthStorage();
                    window.navigateTo('/login');
                } else {
                    this.showToast(`Navigating to ${text.trim()}...`);
                }
                avatarDropdown.classList.remove('active');
            });
        });

        document.addEventListener('click', (e) => {
            if (!bellBtn.contains(e.target)) notifDropdown.classList.remove('active');
            if (!avatarBtn.contains(e.target)) avatarDropdown.classList.remove('active');
        });

        // Filter Sidebar controls
        const filterOverlay = document.getElementById('filterSidebarOverlay');
        const filterSector = document.getElementById('filterSector');
        const filterStage = document.getElementById('filterStage');
        const filterRevenue = document.getElementById('filterRevenue');
        const filterCheckSize = document.getElementById('filterCheckSize');
        const filterReadiness = document.getElementById('filterReadiness');

        const openFilters = () => {
            filterSector.value = this.state.filters.sector;
            filterStage.value = this.state.filters.stage;
            filterRevenue.value = this.state.filters.revenue;
            filterCheckSize.value = this.state.filters.checkSize;
            filterReadiness.value = this.state.filters.readiness;
            filterOverlay.classList.add('active');
        };

        const closeFilters = () => {
            filterOverlay.classList.remove('active');
        };

        document.getElementById('closeFiltersBtn').addEventListener('click', closeFilters);
        filterOverlay.addEventListener('click', (e) => {
            if (e.target === filterOverlay) closeFilters();
        });

        document.getElementById('applyFiltersBtn').addEventListener('click', () => {
            this.state.filters.sector = filterSector.value;
            this.state.filters.stage = filterStage.value;
            this.state.filters.revenue = filterRevenue.value;
            this.state.filters.checkSize = filterCheckSize.value;
            this.state.filters.readiness = filterReadiness.value;
            closeFilters();
            this.saveStateToLocalStorage();
            this.render();
        });

        document.getElementById('resetFiltersBtn').addEventListener('click', () => {
            this.state.filters = {
                sector: 'All',
                stage: 'All',
                revenue: 'All',
                checkSize: 'All',
                readiness: 'All'
            };
            closeFilters();
            this.saveStateToLocalStorage();
            this.render();
        });

        document.body.addEventListener('click', (e) => {
            if (e.target.closest('#openFiltersBtn') || e.target.closest('.discover-filters-trigger')) {
                openFilters();
            }
            if (e.target.classList.contains('filter-chip-remove')) {
                const key = e.target.dataset.key;
                this.state.filters[key] = 'All';
                this.saveStateToLocalStorage();
                this.render();
            }
            // Save memo note
            if (e.target.id === 'saveMemoBtn') {
                const dealId = e.target.dataset.id;
                const deal = this.state.deals.find(d => d.id === dealId);
                const txt = document.getElementById('memoTextarea');
                if (deal && txt) {
                    deal.internalNotes = txt.value;
                    deal.crmActivity.unshift({
                        event: "Updated Internal Notes",
                        user: "Jane Sterling (Investor)",
                        date: "Just now"
                    });
                    this.showToast(`Internal notes saved for ${deal.name}.`);
                    this.saveStateToLocalStorage();
                    this.render();
                }
            }
            // Toggle match score drilldown
            const drilldownTrigger = e.target.closest('.match-drilldown-trigger');
            if (drilldownTrigger) {
                e.stopPropagation();
                const dealId = drilldownTrigger.dataset.id;
                const drilldownContainer = document.getElementById(`drilldown-${dealId}`);
                if (drilldownContainer) {
                    const isCollapsed = drilldownContainer.style.display === 'none';
                    drilldownContainer.style.display = isCollapsed ? 'block' : 'none';
                    const arrow = drilldownTrigger.querySelector('.arrow-indicator');
                    if (arrow) {
                        arrow.textContent = isCollapsed ? '▲' : '▼';
                    }
                }
            }
            // Update conviction score
            const convictionBtn = e.target.closest('.conviction-btn');
            if (convictionBtn) {
                const dealId = convictionBtn.dataset.id;
                const score = parseInt(convictionBtn.dataset.score);
                const deal = this.state.deals.find(d => d.id === dealId);
                if (deal) {
                    deal.convictionScore = score;
                    deal.crmActivity.unshift({
                        event: `Updated Conviction Score to ${score}/10`,
                        user: "Jane Sterling (Investor)",
                        date: "Just now"
                    });
                    this.showToast(`Conviction score updated to ${score}/10.`);
                    this.saveStateToLocalStorage();
                    this.render();
                }
            }
            // Nudge Coordinator
            const nudgeCoordBtn = e.target.closest('.nudge-coordinator-btn');
            if (nudgeCoordBtn) {
                const dealId = nudgeCoordBtn.dataset.id;
                const deal = this.state.deals.find(d => d.id === dealId);
                if (deal) {
                    const coordinator = deal.adminHandoff?.assignedAdmin || 'Sarah Compliance';
                    deal.crmActivity.unshift({
                        event: `Nudge Coordinator sent to ${coordinator}`,
                        user: "Jane Sterling (Investor)",
                        date: "Just now"
                    });
                    this.showToast(`Sent nudge reminder to ${coordinator}.`);
                    this.saveStateToLocalStorage();
                    this.render();
                }
            }
            // Click VDR file locked
            if (e.target.closest('.vdr-file-locked')) {
                const item = e.target.closest('.vdr-file-locked');
                const dealId = item.dataset.dealId;
                this.handleAction('request-vdr', dealId);
            }
            // Click VDR open file link
            if (e.target.closest('.vdr-file-link')) {
                const item = e.target.closest('.vdr-file-link');
                const name = item.dataset.name;
                this.showToast(`Downloading file: ${name}...`);
            }
            // Request custom document dialog simulation
            if (e.target.id === 'requestCustomDocBtn') {
                const dealId = e.target.dataset.id;
                const deal = this.state.deals.find(d => d.id === dealId);
                const docName = prompt("Enter the name of the custom document you wish to request (e.g., Tax Audits Q1):", "Tax Audits Q1");
                if (docName) {
                    deal.vdrFiles.push({
                        name: docName,
                        size: "Pending upload",
                        uploaded: "Requested just now",
                        state: "requested"
                    });
                    deal.crmActivity.unshift({
                        event: `Requested Custom Doc: ${docName}`,
                        user: "Jane Sterling (Investor)",
                        date: "Just now"
                    });
                    this.showToast(`Custom document "${docName}" requested from founder.`, 'warning');
                    this.saveStateToLocalStorage();
                    this.render();
                }
            }
            // Click metric card trigger
            const metricTrigger = e.target.closest('.metric-card-trigger');
            if (metricTrigger) {
                const tab = metricTrigger.dataset.tab;
                this.state.activeTab = tab;
                // Auto-select logic
                if (['discover', 'watchlist', 'deals'].includes(tab)) {
                    const validDeals = this.getDealsForTab(tab);
                    if (validDeals.length > 0 && !validDeals.find(d => d.id === this.state.selectedDealId)) {
                        this.state.selectedDealId = validDeals[0].id;
                    }
                }
                this.render();
            }

            // Edit Mandates settings toggle (inline cycle without raw window.prompt)
            if (e.target.id === 'editMandateBtn') {
                const mandates = this.state.account.mandates;
                const sectors = ['FinTech', 'AI/ML', 'HealthTech'];
                const existingInactive = mandates.find(m => !m.active);
                if (existingInactive) {
                    existingInactive.active = true;
                    this.showToast(`Activated ${existingInactive.name} mandate filter.`);
                } else {
                    const nextMissing = sectors.find(s => !mandates.some(m => m.name.toLowerCase() === s.toLowerCase()));
                    if (nextMissing) {
                        mandates.push({ name: nextMissing, active: true });
                        this.showToast(`Added ${nextMissing} to active mandates.`);
                    } else {
                        mandates[0].active = !mandates[0].active;
                        this.showToast(`Toggled ${mandates[0].name} mandate (${mandates[0].active ? 'Active' : 'Paused'}).`);
                    }
                }
                this.saveStateToLocalStorage();
                this.render();
            }

            // Home Sourcing Sector toggle buttons
            const sectorBtn = e.target.closest('[data-sector]');
            if (sectorBtn && this.state.activeTab === 'home') {
                const sec = sectorBtn.dataset.sector;
                this.state.homeFilterSector = sec;
                this.saveStateToLocalStorage();
                this.render();
            }
        });
    }

    handleAction(action, dealId) {
        const deal = this.state.deals.find(d => d.id === dealId);
        if (!deal) return;
        if (action === 'request-vdr') {
            deal.crmActivity = deal.crmActivity || [];
            deal.crmActivity.unshift({
                event: 'Requested VDR Access',
                user: 'Jane Sterling (Investor)',
                date: 'Just now'
            });
            if (deal.adminHandoff) {
                deal.adminHandoff.status = 'VDR Access Requested';
            }
            this.showToast(`VDR access request sent for ${deal.name}.`);
            this.saveStateToLocalStorage();
            this.render();
        }
    }

    // --- 2. CORE RENDER ENGINE ---
    render() {
        try {
            this.renderNav();
            const main = document.getElementById('dynamicContent');
            const rail = document.getElementById('rightRail');
            const layout = document.getElementById('mainLayout');

            main.innerHTML = '';
            rail.innerHTML = '';
            
            const noRailTabs = ['home', 'watchlist', 'deals', 'vdr', 'portfolio', 'insights', 'meetings', 'profile', 'settings'];
            if (noRailTabs.includes(this.state.activeTab)) {
                layout.classList.add('no-rail');
                rail.style.display = 'none';
            } else {
                layout.classList.remove('no-rail');
                rail.style.display = 'flex';
            }

            if (this.state.activeTab === 'home') {
                main.innerHTML = this.getHomeHtml();
            } else if (this.state.activeTab === 'discover') {
                main.innerHTML = this.getDiscoverHtml();
                rail.innerHTML = this.getRightRailHtml();
                this.attachDiscoverListeners();
            } else if (this.state.activeTab === 'watchlist') {
                main.innerHTML = this.getWatchlistHtml();
                this.attachListListeners();
            } else if (this.state.activeTab === 'deals') {
                main.innerHTML = this.getKanbanHtml();
                this.attachListListeners();
            } else if (this.state.activeTab === 'vdr') {
                main.innerHTML = this.getVdrHtml();
                if (this.attachVdrListeners) this.attachVdrListeners();
            } else if (this.state.activeTab === 'portfolio') {
                main.innerHTML = this.getPortfolioHtml();
                document.querySelectorAll('.portfolio-sector-pill').forEach(btn => {
                    btn.addEventListener('click', () => {
                        this.state.portfolioSectorFilter = btn.dataset.sector || 'All';
                        this.render();
                    });
                });
            } else if (this.state.activeTab === 'insights') {
                main.innerHTML = this.getInsightsHtml();
            } else if (this.state.activeTab === 'meetings') {
                main.innerHTML = this.getMeetingsHtml();
                this.attachMeetingsListeners();
            } else if (this.state.activeTab === 'profile') {
                main.innerHTML = this.getInvestorProfileHtml();
                this.attachProfileListeners();
            } else if (this.state.activeTab === 'settings') {
                main.innerHTML = this.getInvestorSettingsHtml();
                this.attachSettingsListeners();
            }
        } catch (e) {
            console.error("Render error in InvestorDashboardView:", e);
            const main = document.getElementById('dynamicContent');
            if (main) {
                main.innerHTML = `
                    <div style="padding: 32px; color: var(--inv-error); background: rgba(239, 68, 68, 0.05); border: 1px solid var(--inv-error); border-radius: 8px; margin: 32px;">
                        <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 8px;">Failed to render view</h2>
                        <p style="font-size: 0.875rem; margin-bottom: 16px;">An error occurred while loading this tab. You can try resetting the application state.</p>
                        <pre style="background: rgba(0,0,0,0.2); padding: 12px; border-radius: 4px; overflow-x: auto; font-family: monospace; font-size: 0.75rem;">${e.stack || e.message}</pre>
                        <button class="btn btn-primary btn-sm" onclick="localStorage.removeItem('investor_dashboard_state'); location.reload();" style="margin-top: 16px;">Reset Application State</button>
                    </div>
                `;
            }
        }
    }

    renderNav() {
        const counts = {
            discover: this.state.deals.filter(d => d.status === 'discover').length,
            watchlist: this.state.deals.filter(d => d.status === 'watchlist').length,
            deals: this.state.deals.filter(d => ['interest_sent', 'intro_review', 'diligence'].includes(d.status)).length,
            diligence: this.state.deals.filter(d => d.status === 'diligence').length,
            meetings: this.state.meetings.filter(m => m.status === 'pending' || m.status === 'confirmed').length
        };

        const navHtml = `
            <div class="inv-nav-btn ${this.state.activeTab === 'home' ? 'active' : ''}" data-tab="home">
                <span><span class="nav-icon">${this.getIcon('HOME')}</span>Home</span>
            </div>
            
            <div class="nav-section" style="padding-top: 12px; border-top: 1px solid var(--inv-divider); margin-top: 12px;">Opportunity Flow</div>
            <div class="inv-nav-btn ${this.state.activeTab === 'discover' ? 'active' : ''}" data-tab="discover">
                <span><span class="nav-icon">${this.getIcon('DISCOVER')}</span>Discover</span> ${counts.discover > 0 ? `<span class="nav-badge" style="background: var(--brand-secondary-soft); color: var(--inv-accent); font-weight: 700;">${counts.discover}</span>` : ''}
            </div>
            <div class="inv-nav-btn ${this.state.activeTab === 'watchlist' ? 'active' : ''}" data-tab="watchlist">
                <span><span class="nav-icon">${this.getIcon('WATCHLIST')}</span>Watchlist</span> ${counts.watchlist > 0 ? `<span class="nav-badge">${counts.watchlist}</span>` : ''}
            </div>
            <div class="inv-nav-btn ${this.state.activeTab === 'deals' && this.state.dealsFilterStage !== 'diligence' ? 'active' : ''}" data-tab="deals">
                <span><span class="nav-icon">${this.getIcon('DEALS')}</span>Active Deals</span> ${counts.deals > 0 ? `<span class="nav-badge">${counts.deals}</span>` : ''}
            </div>
            
            <div class="nav-section" style="padding-top: 12px; border-top: 1px solid var(--inv-divider); margin-top: 12px;">Operations</div>
            <div class="inv-nav-btn ${this.state.activeTab === 'vdr' ? 'active' : ''}" data-tab="vdr">
                <span><span class="nav-icon">${this.getIcon('VDR')}</span>Diligence (VDR)</span> ${counts.diligence > 0 ? `<span class="nav-badge" style="background: rgba(245, 158, 11, 0.1); color: var(--inv-warning); font-weight: 700;">${counts.diligence}</span>` : ''}
            </div>
            <div class="inv-nav-btn ${this.state.activeTab === 'meetings' ? 'active' : ''}" data-tab="meetings">
                <span><span class="nav-icon">${this.getIcon('MEETINGS')}</span>Meetings</span> ${counts.meetings > 0 ? `<span class="nav-badge" style="background: var(--brand-secondary-soft); color: var(--inv-accent); font-weight: 700;">${counts.meetings}</span>` : ''}
            </div>
            <div class="inv-nav-btn ${this.state.activeTab === 'portfolio' ? 'active' : ''}" data-tab="portfolio">
                <span><span class="nav-icon">${this.getIcon('PORTFOLIO')}</span>Portfolio</span>
            </div>
            <div class="nav-section" style="padding-top: 12px; border-top: 1px solid var(--inv-divider); margin-top: 12px;">Availability</div>
            <div class="inv-avail-wrap" style="padding: 4px 12px 10px 12px;">
                <select id="invAvailabilitySelect" aria-label="Investor availability status" style="width:100%; padding:6px 8px; border-radius:6px; border:1px solid var(--inv-divider); background:var(--inv-surface-2); color:var(--inv-text-primary); font-size:0.75rem;">
                    ${['Actively investing', 'Reviewing opportunities', 'Not currently investing', 'Temporarily unavailable'].map(opt => `<option value="${opt}" ${(this.state.availabilityStatus || 'Actively investing') === opt ? 'selected' : ''}>${opt}</option>`).join('')}
                </select>
            </div>
            <div class="inv-nav-btn ${this.state.activeTab === 'insights' ? 'active' : ''}" data-tab="insights">
                <span><span class="nav-icon">${this.getIcon('INSIGHTS')}</span>Insights</span>
            </div>
            <div class="nav-section" style="padding-top: 12px; border-top: 1px solid var(--inv-divider); margin-top: 12px;">Account</div>
            <div class="inv-nav-btn ${this.state.activeTab === 'profile' ? 'active' : ''}" data-tab="profile">
                <span><span class="nav-icon">${this.getIcon('PROFILE')}</span>Investor Profile</span>
            </div>
            <div class="inv-nav-btn ${this.state.activeTab === 'settings' ? 'active' : ''}" data-tab="settings">
                <span><span class="nav-icon">${this.getIcon('ACCOUNT')}</span>Account Settings</span>
            </div>
        `;
        document.getElementById('navContainer').innerHTML = navHtml;

        document.querySelectorAll('.inv-nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.state.activeTab = e.currentTarget.dataset.tab;
                if (e.currentTarget.dataset.stage) {
                    this.state.dealsFilterStage = e.currentTarget.dataset.stage;
                } else {
                    this.state.dealsFilterStage = null;
                }
                // Auto-select logic
                if (['discover', 'watchlist', 'deals'].includes(this.state.activeTab)) {
                    const validDeals = this.getDealsForTab(this.state.activeTab);
                    if (validDeals.length > 0 && !validDeals.find(d => d.id === this.state.selectedDealId)) {
                        this.state.selectedDealId = validDeals[0].id;
                    }
                }
                this.render();
                if (this.closeMobileNav) this.closeMobileNav();
            });
        });
    }

    getDealsForTab(tab) {
        if (tab === 'discover') return this.state.deals.filter(d => d.status === 'discover');
        if (tab === 'watchlist') return this.state.deals.filter(d => d.status === 'watchlist');
        if (tab === 'deals') return this.state.deals.filter(d => ['interest_sent', 'intro_review', 'diligence'].includes(d.status));
        return [];
    }

    getSortOrderLabel(sortOrder) {
        if (sortOrder === 'best_match') return 'Sort: Best Match';
        if (sortOrder === 'conviction') return 'Sort: Highest Conviction';
        if (sortOrder === 'ask_low') return 'Sort: Check Size (Low to High)';
        if (sortOrder === 'ask_high') return 'Sort: Check Size (High to Low)';
        if (sortOrder === 'growth') return 'Sort: Highest Growth';
        return 'Sort: Best Match';
    }

    // --- 3. VIEW TEMPLATES ---

    getVdrHtml() {
        const dealsWithVdr = this.state.deals.filter(d => Array.isArray(d.vdrFiles) && d.vdrFiles.length > 0);
        let deal = this.state.deals.find(d => d.id === this.state.selectedDealId);
        if (!deal) {
            deal = dealsWithVdr[0] || this.state.deals[0];
            if (deal) this.state.selectedDealId = deal.id;
        }
        if (!deal) {
            return `
                <div class="view-header" style="margin-bottom: 24px;">
                    <h1 style="font-size: 1.5rem; font-weight: 700; color: var(--inv-text-primary);">Data Room (VDR)</h1>
                    <p class="text-sm text-muted mt-1">No data rooms available yet.</p>
                </div>
            `;
        }

        const slug = (deal.name || 'Startup').replace(/[^a-zA-Z0-9]+/g, '_');
        const dealFiles = (Array.isArray(deal.vdrFiles) && deal.vdrFiles.length > 0)
            ? deal.vdrFiles.map((f, idx) => ({
                ...f,
                category: f.category || (f.name.endsWith('.xlsx') ? 'Financials' : (idx === 0 ? 'Technical' : 'Legal')),
                size: f.size || `${(1.8 + idx * 1.4).toFixed(1)} MB`,
                uploaded: f.uploaded || 'May 20'
            }))
            : [
                { name: `${slug}_Pitch_Deck.pdf`, category: 'Technical', size: '4.2 MB', uploaded: 'May 20', state: 'unlocked' },
                { name: `${slug}_Financials_Q2.xlsx`, category: 'Financials', size: '2.1 MB', uploaded: '10m ago', state: 'pending' },
                { name: `${slug}_Compliance_Cert.pdf`, category: 'Legal', size: '1.6 MB', uploaded: 'May 18', state: deal.vaultState === 'unlocked' ? 'unlocked' : 'locked' }
            ];

        const activeCat = this.state.vdrCategory || 'All Documents';
        const vdrCategories = ['All Documents', 'Financials', 'Technical', 'Legal', 'Pending Requests'];
        const filteredFiles = dealFiles.filter(f => {
            if (activeCat === 'All Documents') return true;
            if (activeCat === 'Pending Requests') return f.state !== 'unlocked';
            return f.category === activeCat;
        });

        const verifiedCount = dealFiles.filter(f => f.state === 'unlocked' || f.state === 'open').length;

        const dealSelectorHtml = this.state.deals.map(d =>
            `<option value="${d.id}" ${d.id === deal.id ? 'selected' : ''}>${d.name} • ${d.sector} (${(d.vdrFiles || []).length || 3} files)</option>`
        ).join('');

        const firstDoc = dealFiles[0] ? dealFiles[0].name : `${slug}_Deck.pdf`;
        const secondDoc = dealFiles[1] ? dealFiles[1].name : `${slug}_Financials.xlsx`;
        const thirdDoc = dealFiles[2] ? dealFiles[2].name : `${slug}_Compliance.pdf`;

        const auditLogs = Array.isArray(deal.vdrAuditLogs) ? deal.vdrAuditLogs : [
            { user: 'Jane Sterling', action: 'Downloaded', doc: secondDoc, time: '10 mins ago' },
            { user: 'Mike Operations', action: 'Viewed', doc: firstDoc, time: '2 hours ago' },
            { user: `${deal.founder || deal.name} (Founder)`, action: 'Uploaded', doc: thirdDoc, time: '1 day ago' }
        ];

        const permissions = Array.isArray(deal.vdrPermissions) ? deal.vdrPermissions : [
            { user: 'Jane Sterling (You)', role: 'Admin', access: 'Full Access' },
            { user: 'Mike Operations', role: 'Analyst', access: 'View Only' },
            { user: 'Legal Counsel', role: 'External', access: deal.vaultState === 'unlocked' ? 'View Only' : 'Revoked' },
            { user: `${deal.name} Founder`, role: 'External', access: 'Read / Write' }
        ];

        return `
            <div class="view-header" style="margin-bottom: 20px; padding-bottom: 16px;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; width: 100%; flex-wrap: wrap; gap: 12px;">
                    <div>
                        <button class="btn btn-outline btn-xs action-btn" data-action="back-to-deals" style="border-color: var(--inv-divider); margin-bottom: 8px; font-size: 0.72rem; padding: 3px 10px;">← Back to Deals</button>
                        <h1 style="font-size: 1.5rem; font-weight: 700; color: var(--inv-text-primary); margin: 0;">Data Room: ${deal.name}</h1>
                        <p class="text-sm text-muted mt-1" style="margin: 4px 0 6px 0;">Manage permissions, view audit logs, and review sensitive diligence documents.</p>
                        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-top: 8px;">
                            <select id="vdrDealSwitcher" style="padding: 6px 12px; border: 1px solid var(--inv-divider); border-radius: 8px; background: #ffffff; color: var(--inv-text-primary); font-size: 0.8rem; font-weight: 600;">
                                ${dealSelectorHtml}
                            </select>
                            <span style="display: inline-flex; align-items: center; gap: 6px; background: #edf6f1; border: 1px solid rgba(28,75,61,0.18); color: #1c4b3d; padding: 5px 10px; border-radius: 999px; font-size: 0.72rem; font-weight: 600;">
                                <span style="width: 6px; height: 6px; border-radius: 50%; background: #16a34a;"></span>
                                Secure VDR Active · ${verifiedCount} Files Verified
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="inv-vdr-grid">
                <!-- LEFT COLUMN: Document Repository + Audit Logs -->
                <div style="display: flex; flex-direction: column; gap: 20px; min-width: 0;">
                    <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 14px; align-items: center; flex-wrap: wrap; gap: 10px;">
                            <h3 class="font-semibold" style="font-size: 0.98rem; color: var(--inv-text-primary); margin: 0;">Document Repository <span style="font-size: 0.78rem; color: var(--inv-text-secondary); font-weight: 500;">(${filteredFiles.length})</span></h3>
                            <button class="btn btn-primary btn-sm action-btn" data-action="vdr-request-doc" style="background: #1c4b3d; border-color: #1c4b3d; color: #ffffff; font-weight: 600;">+ Request Document</button>
                        </div>

                        <!-- Category Tabs -->
                        <div style="display: flex; gap: 14px; border-bottom: 1px solid var(--inv-divider); margin-bottom: 14px; overflow-x: auto;">
                            ${vdrCategories.map(cat => {
                                const isSel = activeCat === cat;
                                return `<button type="button" class="vdr-cat-tab" data-cat="${cat}" style="background: transparent; border: none; border-bottom: 2px solid ${isSel ? '#1c4b3d' : 'transparent'}; color: ${isSel ? '#1c4b3d' : 'var(--inv-text-secondary)'}; font-weight: ${isSel ? '700' : '500'}; font-size: 0.76rem; padding: 6px 2px 8px; cursor: pointer; white-space: nowrap;">${cat}</button>`;
                            }).join('')}
                        </div>

                        <div style="display: flex; flex-direction: column; gap: 10px;">
                            ${filteredFiles.map(f => {
                                const isPdf = f.name.toLowerCase().endsWith('.pdf');
                                const isVerified = f.state === 'unlocked' || f.state === 'open';
                                return `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; background: #f9fbfa; border: 1px solid var(--inv-divider); border-radius: 8px; gap: 10px; flex-wrap: wrap;">
                                    <div style="display: flex; gap: 12px; align-items: center; min-width: 0;">
                                        <div style="width: 34px; height: 34px; border-radius: 6px; background: ${isPdf ? '#fef2f2' : '#edf6f1'}; color: ${isPdf ? '#b91c1c' : '#15803d'}; font-size: 0.65rem; font-weight: 800; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${isPdf ? 'PDF' : 'XLS'}</div>
                                        <div style="min-width: 0;">
                                            <div style="font-weight: 600; color: var(--inv-text-primary); font-size: 0.84rem; word-break: break-word;">${f.name}</div>
                                            <div style="font-size: 0.7rem; color: var(--inv-text-secondary); margin-top: 2px;">${f.size} · Uploaded ${f.uploaded} · <span style="color: ${isVerified ? '#15803d' : '#b45309'}; font-weight: 600;">${isVerified ? '✓ Verified' : 'Review Pending'}</span></div>
                                        </div>
                                    </div>
                                    <div style="display: flex; gap: 6px; flex-shrink: 0;">
                                        <button class="btn btn-outline btn-xs action-btn" data-action="vdr-view" data-file="${f.name}" style="padding: 5px 10px; font-size: 0.72rem; background: #ffffff;">👁 View</button>
                                        ${isVerified
                                            ? `<button class="btn btn-outline btn-xs action-btn" data-action="vdr-download" data-file="${f.name}" style="padding: 5px 10px; font-size: 0.72rem; background: #ffffff;">⬇ Download</button>`
                                            : `<button class="btn btn-primary btn-xs action-btn" data-action="vdr-verify-file" data-file="${f.name}" style="padding: 5px 10px; font-size: 0.72rem; background: #1c4b3d; border-color: #1c4b3d; color: #ffffff;">✓ Verify</button>`}
                                    </div>
                                </div>`;
                            }).join('')}
                            ${filteredFiles.length === 0 ? `<div class="text-muted text-sm text-center py-4">No documents in ${activeCat} for ${deal.name}.</div>` : ''}
                        </div>
                    </div>

                    <!-- Audit Logs -->
                    <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
                            <h3 class="font-semibold" style="font-size: 0.98rem; color: var(--inv-text-primary); margin: 0;">Audit Logs — ${deal.name}</h3>
                            <button class="btn btn-outline btn-xs action-btn" data-action="vdr-export-log" style="background: #ffffff; font-size: 0.72rem; padding: 4px 10px;">⬇ Export Log</button>
                        </div>
                        <div style="overflow-x: auto;">
                            <table style="width: 100%; border-collapse: collapse; font-size: 0.78rem; text-align: left;">
                                <thead>
                                    <tr style="border-bottom: 1px solid var(--inv-divider); color: var(--inv-text-secondary);">
                                        <th style="padding: 8px 6px;">User</th>
                                        <th style="padding: 8px 6px;">Action</th>
                                        <th style="padding: 8px 6px;">Document</th>
                                        <th style="padding: 8px 6px;">Time</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${auditLogs.map(log => `
                                        <tr style="border-bottom: 1px solid var(--inv-divider);">
                                            <td style="padding: 10px 6px; color: var(--inv-text-primary); font-weight: 600;">${log.user}</td>
                                            <td style="padding: 10px 6px;">
                                                <span style="background: ${log.action === 'Downloaded' ? '#eff6ff' : log.action === 'Uploaded' ? '#edf6f1' : '#f1f5f9'}; color: ${log.action === 'Downloaded' ? '#1d4ed8' : log.action === 'Uploaded' ? '#15803d' : '#334155'}; padding: 2px 8px; border-radius: 999px; font-size: 0.7rem; font-weight: 600;">${log.action}</span>
                                            </td>
                                            <td style="padding: 10px 6px; color: var(--inv-text-secondary);">${log.doc}</td>
                                            <td style="padding: 10px 6px; color: var(--inv-text-secondary); font-size: 0.72rem;">${log.time}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <!-- RIGHT COLUMN: Permissions & Access + VDR Security & Compliance -->
                <div style="display: flex; flex-direction: column; gap: 20px; min-width: 0;">
                    <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 16px; align-items: center;">
                            <h3 class="font-semibold" style="font-size: 0.98rem; color: var(--inv-text-primary); margin: 0;">Permissions &amp; Access</h3>
                            <button class="btn btn-outline btn-sm action-btn" data-action="vdr-invite" style="background: #ffffff; font-size: 0.74rem;">+ Invite User</button>
                        </div>
                        <div style="display: flex; flex-direction: column; gap: 12px;">
                            ${permissions.map(p => `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 12px; border-bottom: 1px dashed var(--inv-divider); gap: 8px;">
                                    <div>
                                        <div style="font-weight: 600; color: var(--inv-text-primary); font-size: 0.82rem;">${p.user} <span style="font-size: 0.68rem; color: var(--inv-text-secondary); font-weight: 500; margin-left: 4px;">${p.role}</span></div>
                                        <div style="font-size: 0.72rem; color: ${p.access === 'Revoked' ? '#b91c1c' : '#15803d'}; font-weight: 600; margin-top: 2px;">${p.access}</div>
                                    </div>
                                    <button class="btn btn-outline btn-xs action-btn" data-action="${p.access === 'Revoked' ? 'vdr-grant-perm' : 'vdr-edit-perm'}" style="padding: 4px 10px; font-size: 0.7rem; background: #ffffff;">${p.access === 'Revoked' ? 'Grant Access' : 'Edit'}</button>
                                </div>
                            `).join('')}
                        </div>
                        <div style="margin-top: 14px;">
                            <button class="btn btn-outline action-btn" data-action="vdr-revoke-all" style="width: 100%; color: #b91c1c; border-color: rgba(220,38,38,0.28); background: #fef2f2; font-size: 0.76rem; font-weight: 600;">⊘ Revoke External Access</button>
                        </div>
                    </div>

                    <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <h3 class="font-semibold" style="font-size: 0.95rem; color: var(--inv-text-primary); margin: 0 0 12px 0;">VDR Security &amp; Compliance</h3>
                        <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.78rem; color: var(--inv-text-secondary);">
                            <div>🔒 <strong>Watermarking:</strong> Enabled (${deal.name})</div>
                            <div>📜 <strong>NDA Status:</strong> ${deal.vaultState === 'unlocked' ? 'Executed &amp; Active' : 'Required Prior to Unlock'}</div>
                            <div>✓ <strong>Access Logs:</strong> Monitored 24/7</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    attachVdrListeners() {
        const switcher = document.getElementById('vdrDealSwitcher');
        if (switcher) {
            switcher.addEventListener('change', (e) => {
                this.state.selectedDealId = e.target.value;
                this.state.vdrCategory = 'All Documents';
                this.saveStateToLocalStorage();
                this.render();
            });
        }
        document.querySelectorAll('.vdr-cat-tab').forEach(tabBtn => {
            tabBtn.addEventListener('click', () => {
                this.state.vdrCategory = tabBtn.dataset.cat;
                this.render();
            });
        });
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const action = btn.dataset.action;
                if (action === 'back-to-deals') {
                    this.state.activeTab = 'deals';
                    this.saveStateToLocalStorage();
                    this.render();
                } else if (action === 'vdr-revoke-all') {
                    this.showToast('External VDR access revoked for this data room.', 'warning');
                } else if (action === 'vdr-invite') {
                    this.showToast('Invite collaborator modal opened.');
                } else if (action === 'vdr-edit-perm' || action === 'vdr-grant-perm') {
                    this.showToast('Updated collaborator permission state.', 'success');
                } else if (action === 'vdr-view') {
                    this.showToast(`Opening document: ${btn.dataset.file}`);
                } else if (action === 'vdr-download') {
                    this.showToast(`Downloading ${btn.dataset.file}...`);
                } else if (action === 'vdr-verify-file') {
                    const deal = this.state.deals.find(d => d.id === this.state.selectedDealId);
                    if (deal && Array.isArray(deal.vdrFiles)) {
                        const f = deal.vdrFiles.find(x => x.name === btn.dataset.file);
                        if (f) f.state = 'unlocked';
                    }
                    this.showToast(`Verified ${btn.dataset.file}`, 'success');
                    this.render();
                } else if (action === 'vdr-request-doc') {
                    this.showToast('Document request sent to founder workspace.');
                } else if (action === 'vdr-export-log') {
                    this.showToast('Audit log CSV exported.');
                }
            });
        });
    }

    getHomeHtml() {

        const activeSector = this.state.homeFilterSector || 'All';
        const sectors = ['All', 'FinTech', 'Cybersecurity', 'SaaS', 'HealthTech', 'ClimateTech'];
        
        // Dynamic filters based on selected homeFilterSector
        const filterFn = (d) => activeSector === 'All' || d.sector === activeSector;

        const discoverCount = this.state.deals.filter(d => d.status === 'discover' && filterFn(d)).length;
        const diligenceCount = this.state.deals.filter(d => d.status === 'diligence' && filterFn(d)).length;
        const activeDealsCount = this.state.deals.filter(d => ['interest_sent', 'intro_review', 'diligence'].includes(d.status) && filterFn(d)).length;
        const watchlistCount = this.state.deals.filter(d => d.status === 'watchlist' && filterFn(d)).length;
        
        const meetingsToday = this.state.meetings.filter(m => {
            const matchesTime = m.time.toLowerCase().includes('today');
            const linkedDeal = this.state.deals.find(d => d.id === m.dealId);
            const matchesSector = activeSector === 'All' || (linkedDeal && linkedDeal.sector === activeSector);
            return matchesTime && matchesSector;
        }).length;

        // Dynamic capital committed context based on active sector
        let committedAmt = "$14.20M";
        let holdingsCount = 4;
        let poolDetail = "LP Pools A, B & C";
        if (activeSector === 'FinTech') {
            committedAmt = "$6.20M";
            holdingsCount = 2;
            poolDetail = "LP Pool A (FinTech Segment)";
        } else if (activeSector === 'Cybersecurity') {
            committedAmt = "$0.00M";
            holdingsCount = 0;
            poolDetail = "No active holdings in sector";
        } else if (activeSector === 'SaaS') {
            committedAmt = "$0.00M";
            holdingsCount = 0;
            poolDetail = "No active holdings in sector";
        } else if (activeSector === 'HealthTech') {
            committedAmt = "$0.00M";
            holdingsCount = 0;
            poolDetail = "No active holdings in sector";
        } else if (activeSector === 'ClimateTech') {
            committedAmt = "$8.00M";
            holdingsCount = 2;
            poolDetail = "LP Pool B (CleanTech Segment)";
        }

        // Dynamic risk alerts list (sector filtered)
        const allRiskAlerts = [
            { id: 'nexus', name: 'Nexus Health VDR Delay', desc: 'Dr. Marcus Vance has not responded to document request for 48 hours.', severity: 'URGENT', time: 'Due 2h ago', assignee: 'Sarah Compliance', action: 'deals', actionLabel: 'Nudge Founder', sector: 'HealthTech' },
            { id: 'aurora', name: 'Aurora Climate Meeting', desc: 'Founder has not confirmed the scheduled Sync Call (Today, 2:00 PM).', severity: 'WARNING', time: 'Today, 2:00 PM', assignee: 'Jane Doe', action: 'confirm-zoom', actionLabel: 'Confirm Zoom', sector: 'ClimateTech' },
            { id: 'acme', name: 'AeroSpace Logix KYC Compliance', desc: 'Identity check failed Plaid verify. Requires coordinator triage.', severity: 'BLOCKED', time: 'Pending 1d', assignee: 'Sarah Compliance', action: 'deals', actionLabel: 'Review Files', sector: 'FinTech' }
        ];
        const riskAlerts = allRiskAlerts.filter(a => activeSector === 'All' || a.sector === activeSector);

        return `
                        <!-- Primary Info & Header -->
                        <div style="margin-bottom: 16px; padding: 0 28px;">
                            <div class="view-header" style="position: relative; background: transparent; border-bottom: 1px solid var(--inv-divider); padding: 20px 196px 16px 0; margin-bottom: 14px;">
                                <div>
                                    <h1 style="font-size: 1.45rem; font-weight: 700; color: var(--inv-text-primary); margin: 0 0 4px 0;">Investor Command Center</h1>
                                    <p class="text-sm text-muted" style="margin: 0 0 10px 0;">Monitor pipeline velocity, diligence risk, founder responsiveness, and scheduled interactions.</p>
                                    <div style="display: inline-flex; align-items: center; gap: 10px; background: #edf6f1; border: 1px solid rgba(28,75,61,0.16); padding: 4px 12px; border-radius: 999px; font-size: 0.74rem;">
                                        <span style="color: #1c4b3d; font-weight: 600; display: inline-flex; align-items: center; gap: 6px;">
                                            <span style="display:inline-block; width:7px; height:7px; background:#16a34a; border-radius:50%;"></span>
                                            System Nominal
                                        </span>
                                        <span style="color: rgba(28,75,61,0.3);">·</span>
                                        <span class="text-muted" id="lastSyncTimestamp">Last synced: Just now</span>
                                    </div>
                                </div>
                            </div>
                        </div>

            <div class="flex items-center gap-2" style="margin-bottom: 18px; padding: 0 28px; flex-wrap: wrap;">
                <span class="text-xs text-muted font-semibold" style="text-transform: uppercase; letter-spacing: 0.06em; margin-right: 6px;">Filter Sourced Feed:</span>
                ${sectors.map(sec => {
                    const isActive = activeSector === sec;
                    const style = isActive
                        ? 'background: #1c4b3d; border-color: #1c4b3d; color: #ffffff; font-weight: 600;'
                        : 'background: #ffffff; border-color: var(--inv-divider); color: var(--inv-text-secondary);';
                    return `<button class="btn btn-sm btn-outline" data-sector="${sec}" style="border-radius: 999px; padding: 5px 14px; font-size: 0.75rem; transition: all 0.2s; ${style}">${sec}</button>`;
                }).join('')}
            </div>

            <!-- 6-Card Executive KPI Row -->
            <div class="inv-kpi-strip">
                ${this.renderStatCard('portfolio', 'Capital Committed', committedAmt, '', `Across ${holdingsCount} holdings`, '--inv-text-primary')}
                ${this.renderStatCard('discover', 'New Matches', discoverCount, '+2 yesterday', 'Sourced deals', '--inv-accent')}
                ${this.renderStatCard('deals', 'Deals in Review', activeDealsCount, '+1 this week', 'Active pipeline flow', '--inv-text-primary')}
                ${this.renderStatCard('vdr', 'Diligence Active', diligenceCount, '', `${diligenceCount} in data room`, '--inv-warning')}
                ${this.renderStatCard('meetings', 'Meetings Today', meetingsToday, '', 'Scheduled interactions', '--inv-text-primary')}
                ${this.renderStatCard('deals', 'SLA Risk Alerts', riskAlerts.length, '', `${riskAlerts.length} Active alerts`, '--inv-error')}
            </div>

            <!-- Multi-Zone Command Console -->
            <div class="inv-cmd-grid">
                <!-- LEFT COLUMN: Operational Risk Queue, Pipeline Stage Distribution, Portfolio Performance -->
                <div style="display: flex; flex-direction: column; gap: 20px;">
                    <!-- Operational Risk Queue -->
                    <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 18px 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <h3 class="font-semibold mb-3" style="font-size: 0.95rem; color: var(--inv-text-primary); display: flex; align-items: center; justify-content: space-between; margin-top: 0;">
                            <span style="display: flex; align-items: center; gap: 8px;">⚠ Operational Risk Queue</span>
                            <span style="font-size: 0.72rem; color: var(--inv-error); font-weight: 600;">Active Alerts: ${riskAlerts.length}</span>
                        </h3>
                        <div style="overflow-x: auto;">
                            <table style="width: 100%; border-collapse: collapse; font-size: 0.78rem; text-align: left; vertical-align: middle;">
                                <thead>
                                    <tr style="border-bottom: 1px solid var(--inv-divider);">
                                        <th style="padding: 8px 6px; color: var(--inv-text-secondary); font-weight: 600;">Issue</th>
                                        <th style="padding: 8px 6px; color: var(--inv-text-secondary); font-weight: 600;">Severity / Timing</th>
                                        <th style="padding: 8px 6px; color: var(--inv-text-secondary); font-weight: 600;">Assignee</th>
                                        <th style="padding: 8px 6px; color: var(--inv-text-secondary); font-weight: 600; text-align: right;">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${riskAlerts.length === 0 ? `
                                        <tr><td colspan="4" style="padding: 20px 8px; text-align: center; color: var(--inv-text-secondary);">No alerts — pipeline running clean ✓</td></tr>
                                    ` : riskAlerts.map(alert => {
                                        const sevBg = alert.severity === 'URGENT' || alert.severity === 'BLOCKED' ? 'rgba(220,38,38,0.10)' : 'rgba(217,119,6,0.10)';
                                        const sevColor = alert.severity === 'URGENT' || alert.severity === 'BLOCKED' ? '#b91c1c' : '#b45309';
                                        const safeAction = alert.actionLabel === 'Nudge Founder' ? 'Inspect VDR' : alert.actionLabel;
                                        return `
                                        <tr style="border-bottom: 1px solid var(--inv-divider);">
                                            <td style="padding: 10px 6px;">
                                                <div style="font-weight: 600; color: var(--inv-text-primary);">${alert.name}</div>
                                                <div class="text-xs text-muted" style="font-size: 0.7rem; margin-top: 2px;">${alert.desc}</div>
                                            </td>
                                            <td style="padding: 10px 6px; white-space: nowrap;">
                                                <div><span style="font-size: 0.64rem; background: ${sevBg}; color: ${sevColor}; padding: 2px 7px; border-radius: 4px; font-weight: 700;">${alert.severity}</span></div>
                                                <div class="text-xs text-muted" style="font-size: 0.68rem; margin-top: 3px;">${alert.time}</div>
                                            </td>
                                            <td style="padding: 10px 6px; color: var(--inv-text-primary); font-weight: 500;">${alert.assignee}</td>
                                            <td style="padding: 10px 6px; text-align: right; white-space: nowrap;">
                                                <div style="display: inline-flex; gap: 6px; justify-content: flex-end;">
                                                    <button type="button" class="btn btn-outline btn-sm metric-card-trigger" data-tab="${alert.action === 'confirm-zoom' ? 'meetings' : 'vdr'}" style="font-size: 0.7rem; padding: 4px 10px; border-radius: 6px;">${safeAction}</button>
                                                    <button type="button" class="btn btn-outline btn-sm" onclick="document.dispatchEvent(new CustomEvent('invToast', { detail: 'Alert snoozed for 24 hours.' }));" style="font-size: 0.7rem; padding: 4px 10px; border-radius: 6px;">Snooze</button>
                                                </div>
                                            </td>
                                        </tr>`;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Pipeline Stage Distribution -->
                    <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 18px 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <h3 class="font-semibold mb-3" style="font-size: 0.95rem; color: var(--inv-text-primary); margin-top: 0;">📊 Pipeline Stage Distribution</h3>
                        <div class="inv-stage-grid">
                            <div class="metric-card-trigger" data-tab="discover" style="background: #edf6f1; padding: 12px 8px; border-radius: 8px; border: 1px solid rgba(28,75,61,0.16); cursor: pointer;">
                                <div class="text-xs text-muted" style="margin-bottom: 4px; font-weight: 600;">Sourced</div>
                                <div style="font-size: 1.35rem; font-weight: 700; color: #1c4b3d;">${discoverCount}</div>
                                <div style="font-size: 0.65rem; color: #1c4b3d; margin-top: 4px;">+2 this week</div>
                            </div>
                            <div class="metric-card-trigger" data-tab="watchlist" style="background: #f8faf9; padding: 12px 8px; border-radius: 8px; border: 1px solid var(--inv-divider); cursor: pointer;">
                                <div class="text-xs text-muted" style="margin-bottom: 4px; font-weight: 600;">Watchlist</div>
                                <div style="font-size: 1.35rem; font-weight: 700; color: var(--inv-text-primary);">${watchlistCount}</div>
                                <div style="font-size: 0.65rem; color: var(--inv-text-secondary); margin-top: 4px;">0 change</div>
                            </div>
                            <div class="metric-card-trigger" data-tab="deals" style="background: #eef4fa; padding: 12px 8px; border-radius: 8px; border: 1px solid rgba(30,64,175,0.14); cursor: pointer;">
                                <div class="text-xs text-muted" style="margin-bottom: 4px; font-weight: 600;">Active Review</div>
                                <div style="font-size: 1.35rem; font-weight: 700; color: #1e40af;">${activeDealsCount}</div>
                                <div style="font-size: 0.65rem; color: #1e40af; margin-top: 4px;">+1 this week</div>
                            </div>
                            <div class="metric-card-trigger" data-tab="vdr" style="background: #f8faf9; padding: 12px 8px; border-radius: 8px; border: 1px solid var(--inv-divider); cursor: pointer;">
                                <div class="text-xs text-muted" style="margin-bottom: 4px; font-weight: 600;">Diligence/VDR</div>
                                <div style="font-size: 1.35rem; font-weight: 700; color: var(--inv-text-primary);">${diligenceCount}</div>
                                <div style="font-size: 0.65rem; color: var(--inv-text-secondary); margin-top: 4px;">In data room</div>
                            </div>
                        </div>
                        <div class="text-xs" style="background: #fef9ec; border: 1px solid #f5dfa6; color: #784b06; padding: 10px 14px; border-radius: 8px; line-height: 1.45; display: flex; align-items: center; gap: 10px;">
                            <span style="font-size: 0.95rem;">⚡</span>
                            <div><strong>Velocity Note:</strong> Average sourced to diligence timeline is <strong>12.7 days</strong>. Clean compliance paths resolve <strong>4.1 days faster</strong>.</div>
                        </div>
                    </div>

                    <!-- Portfolio Performance -->
                    <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 18px 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <h3 class="font-semibold mb-3" style="font-size: 0.95rem; color: var(--inv-text-primary); display: flex; justify-content: space-between; margin-top: 0;">
                            <span>💼 Portfolio Performance</span>
                            <span class="text-xs text-muted" style="font-weight: normal;">Active Holdings: ${holdingsCount}</span>
                        </h3>
                        <div style="display: flex; flex-direction: column; gap: 8px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; background: #f9fbfa; border: 1px solid var(--inv-divider); padding: 10px 14px; border-radius: 8px; font-size: 0.78rem;">
                                <div>
                                    <div style="font-weight: 600; color: var(--inv-text-primary);">NovaPay India</div>
                                    <div class="text-xs text-muted" style="font-size: 0.7rem; margin-top: 2px;">Series A • $4.8M ARR • Profitable</div>
                                </div>
                                <span style="color: #1c4b3d; font-weight: 700; font-size: 0.78rem; background: #edf6f1; padding: 3px 8px; border-radius: 6px;">TVPI 3.4x</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center; background: #f9fbfa; border: 1px solid var(--inv-divider); padding: 10px 14px; border-radius: 8px; font-size: 0.78rem;">
                                <div>
                                    <div style="font-weight: 600; color: var(--inv-text-primary);">GreenGrid Energy</div>
                                    <div class="text-xs text-muted" style="font-size: 0.7rem; margin-top: 2px;">Seed • 24 mo Runway • CleanTech</div>
                                </div>
                                <span style="color: #1c4b3d; font-weight: 700; font-size: 0.78rem; background: #edf6f1; padding: 3px 8px; border-radius: 6px;">TVPI 2.1x</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- RIGHT COLUMN: Thesis Matches & Watchlist Decision Queue -->
                <div style="display: flex; flex-direction: column; gap: 20px;">
                    <!-- Thesis Matches (Ranked Opportunities) -->
                    <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 18px 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <h3 class="font-semibold mb-3" style="font-size: 0.95rem; color: #1c4b3d; display: flex; align-items: center; justify-content: space-between; margin-top: 0;">
                            <span>✦ Thesis Matches (Ranked Opportunities)</span>
                            <span class="text-xs text-muted font-normal">Updated 10m ago</span>
                        </h3>
                        <div style="overflow-x: auto;">
                            <table style="width: 100%; border-collapse: collapse; font-size: 0.78rem; text-align: left; vertical-align: middle;">
                                <thead>
                                    <tr style="border-bottom: 1px solid var(--inv-divider);">
                                        <th style="padding: 8px 6px; color: var(--inv-text-secondary); font-weight: 600;">Company / Fit</th>
                                        <th style="padding: 8px 6px; color: var(--inv-text-secondary); font-weight: 600;">Match Score</th>
                                        <th style="padding: 8px 6px; color: var(--inv-text-secondary); font-weight: 600;">Stage</th>
                                        <th style="padding: 8px 6px; color: var(--inv-text-secondary); font-weight: 600; text-align: right;">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${this.state.deals.filter(d => d.status === 'discover' && filterFn(d)).length === 0 ? `
                                        <tr><td colspan="4" style="padding: 20px 6px; text-align: center; color: var(--inv-text-secondary);">No new matches in this sector.</td></tr>
                                    ` : this.state.deals.filter(d => d.status === 'discover' && filterFn(d)).map((op, idx) => {
                                        const token = getActionStateToken(op.accessState || 'request-vdr');
                                        const styleClass = token.style === 'primary' ? 'btn-primary' : (token.style === 'secondary' ? 'btn-outline' : `btn-${token.style}`);
                                        const badgeColors = ['#1c4b3d', '#0f172a', '#0369a1', '#4338ca', '#b45309', '#2e6b59'];
                                        const monogramBg = badgeColors[idx % badgeColors.length];
                                        const monogram = (op.name || 'S').slice(0, 2).toUpperCase();
                                        const explainHtml = `
                                            <div id="drilldown-${op.id}" class="match-drilldown-container" style="display: none; background: #f8fbf9; border: 1px solid var(--inv-accent); border-radius: 8px; padding: 12px; margin: 4px 0 8px; font-size: 0.74rem; line-height: 1.4;">
                                                <div style="font-weight: 600; color: var(--inv-accent); margin-bottom: 6px;">Mandate Match Breakdown:</div>
                                                <div class="flex justify-between" style="border-bottom: 1px solid var(--inv-divider); padding: 4px 0;"><span>Sector Fit:</span> <strong style="color: var(--inv-success);">Direct Match (${op.sector})</strong></div>
                                                <div class="flex justify-between" style="border-bottom: 1px solid var(--inv-divider); padding: 4px 0;"><span>Check Size:</span> <strong>Fits Check Policy ($1M-$3M)</strong></div>
                                                <div class="flex justify-between" style="padding: 4px 0;"><span>Traction:</span> <strong>${op.revenue || '$10k MRR'} (${op.growth || '10% MoM'})</strong></div>
                                            </div>
                                        `;
                                        return `
                                            <tr style="border-bottom: 1px solid var(--inv-divider);">
                                                <td style="padding: 10px 6px;">
                                                    <div style="display: flex; align-items: center; gap: 10px;">
                                                        <div style="width: 30px; height: 30px; border-radius: 8px; background: ${monogramBg}; color: #ffffff; font-weight: 700; font-size: 0.7rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${monogram}</div>
                                                        <div>
                                                            <div style="font-weight: 600; color: var(--inv-text-primary);">${op.name}</div>
                                                            <div class="text-xs text-muted" style="font-size: 0.68rem;">${op.thesis || 'Mandate-aligned'}</div>
                                                            <button class="match-drilldown-trigger" data-id="${op.id}" style="background: transparent; border: none; color: var(--inv-accent); font-size: 0.68rem; font-weight: 600; cursor: pointer; padding: 2px 0 0 0;">View Details ▼</button>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td style="padding: 10px 6px; white-space: nowrap;">
                                                    <span style="font-size: 0.72rem; background: #edf6f1; border: 1px solid rgba(28,75,61,0.20); color: #1c4b3d; padding: 3px 8px; border-radius: 6px; font-weight: 700;">${op.match}% Match</span>
                                                </td>
                                                <td style="padding: 10px 6px;">
                                                    <div style="color: var(--inv-text-primary); font-weight: 600;">${op.stage}</div>
                                                    <div class="text-xs text-muted" style="font-size: 0.68rem;">${op.ask || '$2.0M SAFE'}</div>
                                                </td>
                                                <td style="padding: 10px 6px; text-align: right; white-space: nowrap;">
                                                    <button class="btn ${styleClass} btn-sm action-btn" data-action="${token.action}" data-id="${op.id}" title="${token.tooltip}" ${token.disabled ? 'disabled' : ''} style="font-size: 0.7rem; padding: 5px 10px; border-radius: 6px;">${token.label}</button>
                                                </td>
                                            </tr>
                                            <tr><td colspan="4" style="padding: 0; border: none;">${explainHtml}</td></tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Watchlist Decision Queue -->
                    <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 18px 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        ${this.getWatchlistHeaderHtml()}
                        ${this.getWatchlistTableHtml()}
                    </div>
                </div>
            </div>
        `;
    }

    getInsightsHtml() {
        const discoverCount = this.state.deals.filter(d => d.status === 'discover').length;
        const watchlistCount = this.state.deals.filter(d => d.status === 'watchlist').length;
        const activeCount = this.state.deals.filter(d => ['interest_sent', 'intro_review', 'diligence'].includes(d.status)).length;
        const diligenceCount = this.state.deals.filter(d => d.status === 'diligence').length;
        const passedCount = this.state.deals.filter(d => d.status === 'passed').length;

        const activePct = Math.round(((activeCount + 80) / 342) * 100);
        const diligencePct = Math.round(((diligenceCount + 14) / 342) * 100);

        const funnelRows = [
            { label: 'Sourced / Discovery', sub: '342 Deals', width: 100, conv: '100%', color: '#1c4b3d' },
            { label: 'Active Pipeline', sub: `${activeCount + 80} Deals`, width: Math.max(24, activePct * 2.2), conv: `${activePct}%`, color: '#245c4b' },
            { label: 'Diligence & VDR', sub: `${diligenceCount + 14} Deals`, width: 32, conv: `${diligencePct}%`, color: '#2e6b59' },
            { label: 'Term Sheets Issued', sub: '12 Deals', width: 22, conv: '85.7%', color: '#3b826d' },
            { label: 'Closed Won', sub: '4 Deals', width: 12, conv: '1.17%', color: '#16a34a' }
        ];

        const velocityRows = [
            { stage: 'Match → Request Intro', days: '4.2 days', pct: 84, color: '#1c4b3d', target: 'Target: <5.0d · Peer: 6.1d' },
            { stage: 'Intro → Diligence Unlock', days: '8.5 days', pct: 85, color: '#16a34a', target: 'Target: <10.0d · Peer: 9.8d' },
            { stage: 'Diligence → Term Sheet', days: '15.2 days', pct: 95, color: '#d97706', target: 'Target: <14.0d · Peer: 18.4d' },
            { stage: 'Term Sheet → Close', days: '12.0 days', pct: 80, color: '#2e6b59', target: 'Target: <15.0d · Peer: 14.5d' }
        ];

        return `
            <div class="view-header" style="margin-bottom: 16px; padding-bottom: 16px;">
                <div>
                    <h1 style="font-size: 1.5rem; font-weight: 700; color: var(--inv-text-primary); margin: 0;">Insights &amp; Analytics</h1>
                    <p class="text-sm text-muted mt-1" style="margin: 4px 0 0 0;">Portfolio funnel metrics, decision velocity, sector allocation, and sourcing momentum.</p>
                </div>
            </div>

            <!-- Controls Bar -->
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0 28px; margin-bottom: 18px; flex-wrap: wrap; gap: 10px;">
                <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                    <select style="padding: 6px 12px; border: 1px solid var(--inv-divider); border-radius: 8px; background: #ffffff; color: var(--inv-text-primary); font-size: 0.78rem; font-weight: 600;">
                        <option>LTM (Last 12 Months)</option>
                        <option>Last 6 Months</option>
                        <option>Quarter to Date</option>
                    </select>
                    <span style="background: #edf6f1; border: 1px solid rgba(28,75,61,0.18); color: #1c4b3d; padding: 5px 12px; border-radius: 999px; font-size: 0.74rem; font-weight: 600;">✓ Compared to Top-Decile VC Benchmark</span>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <button type="button" class="btn btn-outline btn-sm" onclick="document.dispatchEvent(new CustomEvent('invToast', { detail: 'Analytics report export queued.' }))" style="background: #ffffff; font-size: 0.74rem;">⬇ Export Analytics PDF/CSV</button>
                    <button type="button" class="btn btn-outline btn-sm" onclick="document.dispatchEvent(new CustomEvent('invToast', { detail: 'Analytics metrics refreshed.' }))" style="background: #ffffff; font-size: 0.74rem;">↻ Refresh Data</button>
                </div>
            </div>

            <!-- 4-Card KPI Strip -->
            <div class="inv-insights-kpis">
                <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 16px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                    <div style="font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--inv-text-secondary);">Conversion Rate (Sourced → Closed)</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--inv-text-primary); margin: 6px 0 4px;">1.17%</div>
                    <div style="font-size: 0.72rem; color: #15803d; font-weight: 600;">+0.2% vs. peer benchmark</div>
                </div>
                <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 16px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px;">
                        <span style="font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--inv-text-secondary);">Avg. Decision Velocity</span>
                        <span style="font-size: 0.64rem; font-weight: 700; background: #edf6f1; color: #1c4b3d; padding: 2px 7px; border-radius: 999px;">-12% cycle time</span>
                    </div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: #1c4b3d; margin: 6px 0 4px;">27.9 Days</div>
                    <div style="font-size: 0.72rem; color: var(--inv-text-secondary);">4.1 days faster than industry avg</div>
                </div>
                <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 16px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                    <div style="font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--inv-text-secondary);">Total Active Pipeline Value</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--inv-text-primary); margin: 6px 0 4px;">$42.50M</div>
                    <div style="font-size: 0.72rem; color: #15803d; font-weight: 600;">Across ${activeCount + 80} active deals · +18% QoQ</div>
                </div>
                <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 16px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                    <div style="font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--inv-text-secondary);">Term Sheet Win Rate</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--inv-text-primary); margin: 6px 0 4px;">33.3%</div>
                    <div style="font-size: 0.72rem; color: var(--inv-text-secondary);">4 of 12 issued closed won · +5% YoY</div>
                </div>
            </div>

            <!-- 2-Column Main Analytics Grid -->
            <div class="inv-insights-grid">
                <!-- LEFT COLUMN: Funnel + Sector Distribution -->
                <div style="display: flex; flex-direction: column; gap: 20px; min-width: 0;">
                    <!-- Funnel -->
                    <div class="chart-card" style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                            <h3 class="font-semibold" style="font-size: 0.98rem; margin: 0;">Pipeline Conversion Funnel (LTM)</h3>
                            <span class="text-xs text-muted">Stage Conversion</span>
                        </div>
                        <div style="display: flex; flex-direction: column; gap: 10px;">
                            ${funnelRows.map(r => `
                                <div style="display: grid; grid-template-columns: 125px minmax(0, 1fr) 48px; gap: 10px; align-items: center;">
                                    <div>
                                        <div style="font-size: 0.76rem; font-weight: 600; color: var(--inv-text-primary);">${r.label}</div>
                                        <div style="font-size: 0.68rem; color: var(--inv-text-secondary);">${r.sub}</div>
                                    </div>
                                    <div style="display: flex; justify-content: center;">
                                        <div style="width: ${r.width}%; height: 26px; background: ${r.color}; border-radius: 6px; transition: width 0.3s;"></div>
                                    </div>
                                    <div style="text-align: right; font-size: 0.78rem; font-weight: 700; color: var(--inv-text-primary);">${r.conv}</div>
                                </div>
                            `).join('')}
                        </div>
                        <div style="text-align: center; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--inv-divider);">
                            <button type="button" class="btn btn-outline btn-xs" onclick="document.dispatchEvent(new CustomEvent('invToast', { detail: 'Stage drop-off breakdown opened.' }))" style="font-size: 0.72rem; background: #ffffff;">View Drop-off Analysis</button>
                        </div>
                    </div>

                    <!-- Sector Distribution & Allocation -->
                    <div class="chart-card" style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <h3 class="font-semibold mb-4" style="font-size: 0.98rem; margin-top: 0;">Sector Distribution &amp; Allocation</h3>
                        <div class="inv-sector-alloc-row">
                            <div class="donut-chart" style="width: 150px; height: 150px; margin: 0 auto;">
                                <div class="donut-hole" style="width: 96px; height: 96px;">
                                    <span class="font-semibold" style="font-size: 1.05rem;">342</span>
                                    <span class="text-xs text-muted" style="font-size: 0.65rem;">$42.5M Value</span>
                                </div>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.78rem;">
                                <div style="display: flex; justify-content: space-between;"><span><span style="color: #1c4b3d;">■</span> <strong>FinTech</strong></span><span>45% ($19.1M)</span></div>
                                <div style="display: flex; justify-content: space-between;"><span><span style="color: #2e6b59;">■</span> <strong>SaaS</strong></span><span>30% ($12.8M)</span></div>
                                <div style="display: flex; justify-content: space-between;"><span><span style="color: #d97706;">■</span> <strong>DeepTech</strong></span><span>15% ($6.4M)</span></div>
                                <div style="display: flex; justify-content: space-between;"><span><span style="color: #0369a1;">■</span> <strong>HealthTech</strong></span><span>7% ($3.0M)</span></div>
                                <div style="display: flex; justify-content: space-between;"><span><span style="color: #94a3b8;">■</span> <strong>Other</strong></span><span>3% ($1.2M)</span></div>
                            </div>
                        </div>
                        <div style="margin-top: 14px; padding-top: 10px; border-top: 1px solid var(--inv-divider); font-size: 0.74rem; color: var(--inv-text-secondary);">
                            Concentration Index: <strong style="color: #15803d;">Well Diversified</strong>
                        </div>
                    </div>
                </div>

                <!-- RIGHT COLUMN: Decision Velocity Breakdown + Momentum + Strategic Insights -->
                <div style="display: flex; flex-direction: column; gap: 20px; min-width: 0;">
                    <!-- Decision Velocity Breakdown -->
                    <div class="chart-card" style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <h3 class="font-semibold mb-4" style="font-size: 0.98rem; margin-top: 0;">Decision Velocity Breakdown</h3>
                        <div style="display: flex; flex-direction: column; gap: 12px;">
                            ${velocityRows.map(v => `
                                <div>
                                    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.78rem; margin-bottom: 4px;">
                                        <span style="font-weight: 600; color: var(--inv-text-primary);">${v.stage}</span>
                                        <span style="font-weight: 700; color: ${v.color};">${v.days}</span>
                                    </div>
                                    <div style="height: 6px; background: #edf3f0; border-radius: 999px; overflow: hidden; margin-bottom: 3px;">
                                        <div style="width: ${v.pct}%; height: 100%; background: ${v.color}; border-radius: 999px;"></div>
                                    </div>
                                    <div style="font-size: 0.66rem; color: var(--inv-text-secondary);">${v.target}</div>
                                </div>
                            `).join('')}
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--inv-divider); padding-top: 12px; margin-top: 14px; font-size: 0.8rem;">
                            <span style="font-weight: 700;">Total Decision Span</span>
                            <span><strong style="color: #1c4b3d;">27.9 days</strong> <span class="text-xs text-muted">(4.1d faster)</span></span>
                        </div>
                    </div>

                    <!-- Pipeline Activity & Sourcing Momentum -->
                    <div class="chart-card" style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
                            <h3 class="font-semibold" style="font-size: 0.98rem; margin: 0;">Pipeline Activity &amp; Sourcing Momentum</h3>
                            <span style="font-size: 0.68rem; background: #edf6f1; color: #1c4b3d; padding: 3px 8px; border-radius: 6px; font-weight: 600;">Peak: Fri (22) &amp; Sat (25)</span>
                        </div>
                        <div class="flex" style="position: relative; height: 168px;">
                            <div style="position: absolute; left: 0; top: 0; bottom: 0; width: 28px; display: flex; flex-direction: column; justify-content: space-between; text-align: right; font-size: 0.72rem; color: var(--inv-text-secondary); padding-right: 6px; border-right: 1px solid var(--inv-divider);">
                                <span>25</span><span>12</span><span style="margin-bottom: 18px;">0</span>
                            </div>
                            <div style="display: flex; align-items: flex-end; gap: 14px; margin-left: 38px; flex: 1; height: 146px; border-bottom: 1px solid var(--inv-divider);">
                                <div style="flex: 1; background: #1c4b3d; height: 40%; border-radius: 6px 6px 0 0; display: flex; justify-content: center; align-items: flex-start; padding-top: 6px; color: #fff; font-size: 0.72rem; font-weight: 700;">10</div>
                                <div style="flex: 1; background: #1c4b3d; height: 60%; border-radius: 6px 6px 0 0; display: flex; justify-content: center; align-items: flex-start; padding-top: 6px; color: #fff; font-size: 0.72rem; font-weight: 700;">15</div>
                                <div style="flex: 1; background: #2e6b59; height: 34%; border-radius: 6px 6px 0 0; display: flex; justify-content: center; align-items: flex-start; padding-top: 6px; color: #fff; font-size: 0.72rem; font-weight: 700;">8</div>
                                <div style="flex: 1; background: #1c4b3d; height: 72%; border-radius: 6px 6px 0 0; display: flex; justify-content: center; align-items: flex-start; padding-top: 6px; color: #fff; font-size: 0.72rem; font-weight: 700;">18</div>
                                <div style="flex: 1; background: #1c4b3d; height: 88%; border-radius: 6px 6px 0 0; display: flex; justify-content: center; align-items: flex-start; padding-top: 6px; color: #fff; font-size: 0.72rem; font-weight: 700;">22</div>
                                <div style="flex: 1; background: #14372d; height: 100%; border-radius: 6px 6px 0 0; display: flex; justify-content: center; align-items: flex-start; padding-top: 6px; color: #fff; font-size: 0.72rem; font-weight: 700;">25</div>
                            </div>
                        </div>
                        <div class="flex justify-between text-xs text-muted mt-2" style="margin-left: 38px;">
                            <span style="flex: 1; text-align: center;">Mon</span>
                            <span style="flex: 1; text-align: center;">Tue</span>
                            <span style="flex: 1; text-align: center;">Wed</span>
                            <span style="flex: 1; text-align: center;">Thu</span>
                            <span style="flex: 1; text-align: center;">Fri</span>
                            <span style="flex: 1; text-align: center;">Sat</span>
                        </div>
                    </div>

                    <!-- Strategic Insights Card -->
                    <div style="background: #fef9ec; border: 1px solid #f5dfa6; border-radius: 12px; padding: 16px 18px; font-size: 0.76rem; color: #784b06; line-height: 1.55;">
                        <div style="font-weight: 700; margin-bottom: 6px; display: flex; align-items: center; gap: 6px;">💡 Strategic Insights</div>
                        <ul style="margin: 0; padding-left: 18px;">
                            <li>Diligence velocity improved by <strong>1.8 days</strong> following VDR checklist automation.</li>
                            <li><strong>DeepTech</strong> deals show 24% higher progression rate to diligence.</li>
                            <li><strong>Attention:</strong> Legal review currently averages +2.4 days over SLA.</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }

    // Watchlist Header: KPI strip for decision queue
    getWatchlistHeaderHtml() {
        const watchlistDeals = this.state.deals.filter(d => d.status === 'watchlist');
        const onWatchlist = watchlistDeals.length;
        const updatedToday = watchlistDeals.filter(d => d.lastTouch && new Date(d.lastTouch).toDateString() === new Date().toDateString()).length;
        const needsReview = watchlistDeals.filter(d => d.needsReview).length;
        const promoted = watchlistDeals.filter(d => d.promoted).length;
        return `
            <div class="flex items-center justify-between mb-4" style="padding: 8px 0; flex-wrap: wrap; gap: 10px;">
                <h3 class="font-semibold" style="font-size: 1.05rem; color: var(--inv-text-primary); margin: 0;">Watchlist Decision Queue</h3>
                <div class="flex gap-2 text-sm" style="flex-wrap: wrap;">
                    <span class="badge" style="background: var(--brand-secondary-soft); color: var(--inv-text-primary); padding: 4px 8px; border-radius: 6px;">On watchlist: ${onWatchlist}</span>
                    <span class="badge" style="background: var(--brand-primary-soft); color: var(--inv-text-primary); padding: 4px 8px; border-radius: 6px;">Updated today: ${updatedToday}</span>
                    <span class="badge" style="background: var(--warning-soft); color: var(--inv-warning); padding: 4px 8px; border-radius: 6px;">Needs review: ${needsReview}</span>
                    <span class="badge" style="background: var(--success-soft); color: var(--inv-success); padding: 4px 8px; border-radius: 6px;">Promoted this week: ${promoted}</span>
                </div>
            </div>
        `;
    }

    // Watchlist Table: list of opportunities with rationale and actions
    getWatchlistTableHtml() {
        const rows = this.state.deals.filter(d => d.status === 'watchlist').map(d => {
            const reason = d.reason || '—';
            const lastTouch = d.lastTouch ? new Date(d.lastTouch).toLocaleDateString() : '—';
            return `
                <tr class="border-b border-divider" style="background: var(--inv-surface);"><td class="p-2" style="color: var(--inv-text-primary); font-weight: 600;">${d.name}</td><td class="p-2 text-xs text-muted">${reason}</td><td class="p-2 text-xs text-muted">${lastTouch}</td><td class="p-2 text-right">
                    <button class="btn btn-primary btn-xs" style="margin-right:4px;" onclick="alert('Promote ${d.name}');">Promote</button>
                    <button class="btn btn-outline btn-xs" style="margin-right:4px;" onclick="alert('Pass ${d.name}');">Pass</button>
                    <button class="btn btn-outline btn-xs" onclick="alert('Schedule follow‑up for ${d.name}');">Schedule</button>
                </td></tr>
            `;
        }).join('');
        return `
            <div style="overflow-x: auto;">
                <table class="w-full" style="border-collapse: collapse; font-size: 0.85rem;">
                <thead>
                    <tr class="border-b border-divider" style="background: var(--inv-surface-2);">
                        <th class="p-2 text-left" style="color: var(--inv-text-secondary);">Startup</th>
                        <th class="p-2 text-left" style="color: var(--inv-text-secondary);">Why on watchlist</th>
                        <th class="p-2 text-left" style="color: var(--inv-text-secondary);">Last touch</th>
                        <th class="p-2 text-right" style="color: var(--inv-text-secondary);">Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows || `<tr><td colspan="4" class="p-4 text-center text-muted">No watchlist items.</td></tr>`}
                </tbody>
            </table>
            </div>
        `;
    }

    getPortfolioHtml() {
        const allHoldings = Array.isArray(this.state.portfolioDeals) ? this.state.portfolioDeals : [];
        const activeSector = this.state.portfolioSectorFilter || 'All';
        const sectors = ['All', ...Array.from(new Set(allHoldings.map(d => d.sector).filter(Boolean)))];
        const filteredHoldings = activeSector === 'All' ? allHoldings : allHoldings.filter(d => d.sector === activeSector);

        const rollupStats = {
            totalInvested: "$12.00M",
            currentValue: "$18.50M",
            avgTvpi: "1.54x",
            netIrr: "32.4%"
        };

        const bannerGradients = [
            'linear-gradient(135deg, #13352b 0%, #1c4b3d 60%, #2e6b59 100%)',
            'linear-gradient(135deg, #0f172a 0%, #1e3a34 65%, #245c4b 100%)',
            'linear-gradient(135deg, #1c4b3d 0%, #14372d 65%, #0f172a 100%)',
            'linear-gradient(135deg, #1e293b 0%, #1c4b3d 100%)'
        ];

        let cardsHtml = '';
        filteredHoldings.forEach((d, idx) => {
            const isWarning = d.runway !== 'Profitable' && parseInt(d.runway) <= 12;
            const statusColor = d.runway === 'Profitable' ? '#15803d' : (isWarning ? '#b91c1c' : '#b45309');
            const riskFlag = isWarning
                ? `<span style="font-size: 0.64rem; background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; padding: 3px 8px; border-radius: 999px; font-weight: 700;">⚠ RUNWAY RISK</span>`
                : `<span style="font-size: 0.64rem; background: #edf6f1; color: #15803d; border: 1px solid rgba(28,75,61,0.18); padding: 3px 8px; border-radius: 999px; font-weight: 700;">✓ SECURE COMPLIANCE</span>`;
            const monogram = (d.name || 'CO').slice(0, 2).toUpperCase();
            const grad = bannerGradients[idx % bannerGradients.length];

            cardsHtml += `
                <div class="metric-card" style="border: 1px solid var(--inv-divider); padding: 0; border-radius: 12px; background: #ffffff; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 2px 10px rgba(15,23,42,0.04);">
                    <div style="height: 86px; background: ${grad}; padding: 14px 16px; display: flex; justify-content: space-between; align-items: flex-end; color: #ffffff;">
                        <span style="font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; background: rgba(255,255,255,0.14); padding: 3px 8px; border-radius: 999px;">${d.sector || 'Portfolio'}</span>
                        <span style="font-size: 0.72rem; font-weight: 700; color: #a7f3d0;">IRR ${d.irr || '—'}</span>
                    </div>

                    <div style="padding: 16px; display: flex; flex-direction: column; gap: 12px; flex: 1;">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <div style="width: 34px; height: 34px; border-radius: 8px; background: #1c4b3d; color: #ffffff; font-weight: 700; font-size: 0.78rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${monogram}</div>
                            <div style="min-width: 0;">
                                <h4 style="font-size: 1rem; font-weight: 700; color: var(--inv-text-primary); margin: 0;">${d.name}</h4>
                                <span class="text-xs text-muted">${d.sector}</span>
                            </div>
                        </div>

                        <div style="background: #edf6f1; border: 1px solid rgba(28,75,61,0.16); border-radius: 8px; padding: 6px 10px; display: flex; justify-content: space-between; align-items: center; font-size: 0.76rem;">
                            <span style="color: #1c4b3d; font-weight: 600;">Valuation Multiple</span>
                            <strong style="color: #1c4b3d; font-size: 0.92rem;">${d.tvpi} TVPI</strong>
                        </div>

                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 0.74rem; border-top: 1px dashed var(--inv-divider); border-bottom: 1px dashed var(--inv-divider); padding: 10px 0;">
                            <div><div class="text-muted" style="font-size: 0.66rem;">Scale MRR</div><strong style="color: var(--inv-text-primary);">${d.mrr}</strong></div>
                            <div><div class="text-muted" style="font-size: 0.66rem;">Burn Runway</div><strong style="color: ${statusColor};">${d.runway}</strong></div>
                            <div><div class="text-muted" style="font-size: 0.66rem;">Next Round</div><strong style="color: var(--inv-text-primary);">${d.nextRound}</strong></div>
                            <div><div class="text-muted" style="font-size: 0.66rem;">LP Tier</div><strong style="color: var(--inv-text-primary);">Pool A</strong></div>
                        </div>

                        <div class="text-xs text-muted" style="line-height: 1.45; flex: 1;">
                            <strong style="color: var(--inv-text-primary);">Latest Update:</strong> ${d.update}
                        </div>

                        <div class="flex justify-between items-center" style="padding-top: 6px; gap: 8px;">
                            ${riskFlag}
                            <button class="btn btn-outline btn-xs" onclick="document.dispatchEvent(new CustomEvent('invToast', { detail: 'Portfolio ledger preview opened for ${d.name}.' }))" style="font-size: 0.7rem; padding: 4px 10px; background: #ffffff;">Ledger</button>
                        </div>
                    </div>
                </div>
            `;
        });

        if (!cardsHtml) {
            cardsHtml = `<div class="text-muted text-center p-6" style="grid-column: 1 / -1; padding: 40px; border: 1px dashed var(--inv-divider); border-radius: 12px; background: #ffffff;">No active holdings currently managed in this sector.</div>`;
        }

        const otherHoldings = allHoldings.filter(d => activeSector === 'All' || d.sector !== activeSector);

        return `
            <div class="view-header flex justify-between items-center" style="margin-bottom: 20px;">
                <div>
                    <h1 style="font-size: 1.5rem; font-weight: 700; color: var(--inv-text-primary); margin: 0;">Portfolio Monitoring</h1>
                    <p class="text-sm text-muted mt-1" style="margin: 4px 0 0 0;">Real-time performance rollup, burn rates, and TVPI analytics of active fund holdings.${activeSector !== 'All' ? ` · Sector Focus: ${activeSector}` : ''}</p>
                </div>
                <button class="btn btn-primary btn-sm" onclick="document.dispatchEvent(new CustomEvent('invToast', { detail: 'LP report export queued for download.' }))" style="background: #1c4b3d; border-color: #1c4b3d; color: #ffffff; font-weight: 600;">Generate LP Report</button>
            </div>

            <!-- 4-Card Fund Rollup Metrics Row -->
            <div class="inv-portfolio-kpis">
                <div class="metric-card" style="background: #ffffff; border: 1px solid var(--inv-divider); padding: 16px 18px; border-radius: 12px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                    <div class="metric-label" style="font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">Total Committed Capital</div>
                    <div class="metric-value" style="font-size: 1.5rem; color: var(--inv-text-primary); font-weight: 700; margin: 4px 0;">${rollupStats.totalInvested}</div>
                    <div class="text-xs text-muted">Across ${allHoldings.length} active holdings</div>
                </div>
                <div class="metric-card" style="background: #ffffff; border: 1px solid var(--inv-divider); padding: 16px 18px; border-radius: 12px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                    <div class="metric-label" style="font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">Current NAV</div>
                    <div class="metric-value" style="font-size: 1.5rem; color: #1c4b3d; font-weight: 700; margin: 4px 0;">${rollupStats.currentValue}</div>
                    <div class="text-xs" style="color: #15803d; font-weight: 600;">+54% net appreciation</div>
                </div>
                <div class="metric-card" style="background: #ffffff; border: 1px solid var(--inv-divider); padding: 16px 18px; border-radius: 12px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                    <div class="metric-label" style="font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">Average TVPI</div>
                    <div class="metric-value" style="font-size: 1.5rem; color: #15803d; font-weight: 700; margin: 4px 0;">${rollupStats.avgTvpi}</div>
                    <div class="text-xs text-muted">LTM weighted average</div>
                </div>
                <div class="metric-card" style="background: #ffffff; border: 1px solid var(--inv-divider); padding: 16px 18px; border-radius: 12px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                    <div class="metric-label" style="font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">Fund Net IRR</div>
                    <div class="metric-value" style="font-size: 1.5rem; color: var(--inv-text-primary); font-weight: 700; margin: 4px 0;">${rollupStats.netIrr}</div>
                    <div class="text-xs text-muted">Top-decile institutional benchmark</div>
                </div>
            </div>

            <!-- Sector Filter Pills -->
            <div style="display: flex; gap: 8px; padding: 0 28px; margin-bottom: 18px; flex-wrap: wrap;">
                ${sectors.map(sec => {
                    const isSel = activeSector === sec;
                    const count = sec === 'All' ? allHoldings.length : allHoldings.filter(d => d.sector === sec).length;
                    return `<button type="button" class="btn btn-sm btn-outline portfolio-sector-pill" data-sector="${sec}" style="border-radius: 999px; padding: 5px 14px; font-size: 0.75rem; font-weight: ${isSel ? '700' : '500'}; background: ${isSel ? '#edf6f1' : '#ffffff'}; border-color: ${isSel ? '#1c4b3d' : 'var(--inv-divider)'}; color: ${isSel ? '#1c4b3d' : 'var(--inv-text-secondary)'};">${sec === 'All' ? 'All Sectors' : sec} (${count})</button>`;
                }).join('')}
            </div>

            <!-- Holding Cards Grid -->
            <div style="padding: 0 28px 24px;">
                <h3 class="font-semibold" style="font-size: 0.98rem; color: var(--inv-text-primary); margin-bottom: 14px;">Active Holdings Details${activeSector !== 'All' ? ` — ${activeSector} Focus` : ''}</h3>
                <div class="inv-portfolio-grid">
                    ${cardsHtml}
                </div>
            </div>

            <!-- Bottom Summary Strip -->
            <div style="padding: 0 28px 32px;">
                <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 14px 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                    <div style="font-size: 0.82rem; font-weight: 600; color: var(--inv-text-primary);">
                        ${activeSector === 'All' ? 'Active Fund Holdings Summary' : `Other Active Holdings (${otherHoldings.map(h => h.name).join(' · ') || 'None'})`}
                    </div>
                    <div style="display: flex; gap: 6px; align-items: center;">
                        ${allHoldings.slice(0, 4).map(h => `<span style="width: 26px; height: 26px; border-radius: 6px; background: #1c4b3d; color: #ffffff; font-size: 0.64rem; font-weight: 700; display: inline-flex; align-items: center; justify-content: center;" title="${h.name}">${(h.name || 'CO').slice(0, 2).toUpperCase()}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    getDiscoverHtml() {
        // Apply filters
        let deals = this.getDealsForTab('discover').filter(d => {
            if (this.state.filters.sector !== 'All' && d.sector !== this.state.filters.sector) return false;
            if (this.state.filters.stage !== 'All' && d.stage !== this.state.filters.stage) return false;
            
            if (this.state.filters.revenue !== 'All') {
                const rev = d.revenue.toLowerCase();
                if (this.state.filters.revenue === 'mvp') {
                    if (rev.includes('arr') || (rev.includes('mrr') && parseInt(rev.replace(/\D/g, '')) > 5)) return false;
                } else if (this.state.filters.revenue === 'growth') {
                    if (!rev.includes('mrr') || parseInt(rev.replace(/\D/g, '')) < 10 || parseInt(rev.replace(/\D/g, '')) > 50) return false;
                } else if (this.state.filters.revenue === 'scale') {
                    if (rev.includes('arr')) {
                        // e.g. $150k ARR
                    } else if (rev.includes('mrr')) {
                        if (parseInt(rev.replace(/\D/g, '')) < 50) return false;
                    } else {
                        return false;
                    }
                }
            }

            if (this.state.filters.checkSize !== 'All') {
                const ask = d.ask.toLowerCase();
                const askVal = parseFloat(ask.replace(/[^0-9.]/g, ''));
                if (this.state.filters.checkSize === 'small') {
                    if (askVal >= 2.0) return false;
                } else if (this.state.filters.checkSize === 'large') {
                    if (askVal < 2.0) return false;
                }
            }

            if (this.state.filters.readiness !== 'All') {
                if (this.state.filters.readiness === 'unlocked' && d.vaultState !== 'unlocked') return false;
                if (this.state.filters.readiness === 'audited' && d.verification !== 'Fully Audited') return false;
            }

            return true;
        });

        // Apply sorting
        const sortOrder = this.state.sortOrder || 'best_match';
        if (sortOrder === 'best_match') {
            deals.sort((a, b) => b.match - a.match);
        } else if (sortOrder === 'conviction') {
            deals.sort((a, b) => (b.convictionScore || 0) - (a.convictionScore || 0));
        } else if (sortOrder === 'ask_low') {
            const getAskVal = (d) => parseFloat(d.ask.replace(/[^0-9.]/g, '')) || 0;
            deals.sort((a, b) => getAskVal(a) - getAskVal(b));
        } else if (sortOrder === 'ask_high') {
            const getAskVal = (d) => parseFloat(d.ask.replace(/[^0-9.]/g, '')) || 0;
            deals.sort((a, b) => getAskVal(b) - getAskVal(a));
        } else if (sortOrder === 'growth') {
            const getGrowthVal = (d) => parseFloat(d.growth.replace(/[^0-9.]/g, '')) || 0;
            deals.sort((a, b) => getGrowthVal(b) - getGrowthVal(a));
        }

        // Setup filter header & chips
        let chipsHtml = '';
        const activeFilters = Object.entries(this.state.filters).filter(([key, val]) => val !== 'All');
        if (activeFilters.length > 0) {
            chipsHtml = `<div class="filter-chips-container">`;
            activeFilters.forEach(([key, val]) => {
                let displayVal = val;
                if (val === 'mvp') displayVal = '< $10k MRR';
                if (val === 'growth') displayVal = '$10k-$50k MRR';
                if (val === 'scale') displayVal = '$50k+ MRR/ARR';
                if (val === 'small') displayVal = 'Under $2M Raise';
                if (val === 'large') displayVal = 'Over $2M Raise';
                chipsHtml += `
                    <div class="filter-chip">
                        <span> ${key.charAt(0).toUpperCase() + key.slice(1)}: ${displayVal} </span>
                        &nbsp;
                        <span class="filter-chip-remove" data-key="${key}" style="cursor: pointer;"> ✕ </span>
                    </div>
                `;
            });
            chipsHtml += `</div>`;
        }

        let header = `
            <div class="view-header" style="position: sticky; top: 0; background: var(--inv-surface); border-bottom: 1px solid var(--inv-divider); width: 100%; z-index: 20; padding-right: 196px;">
                <div class="flex justify-between items-center w-full" style="padding: 4px 0;">
                    <h1 style="font-size: 1.25rem; font-weight: 600;">Discover Feed</h1>
                    <!-- Unified Premium Toolbar -->
                    <div class="flex items-center" style="background: rgba(255, 255, 255, 0.02); border: 1px solid var(--inv-divider); border-radius: 6px; padding: 2px 6px; box-shadow: 0 2px 8px rgba(0,0,0,0.2);">
                        <button class="btn btn-outline btn-sm discover-filters-trigger" id="openFiltersBtn" style="border: none; background: transparent; color: var(--inv-text-primary); font-weight: 500; padding: 6px 12px; font-size: 0.8rem;">⚙️ Filters ${activeFilters.length > 0 ? `(${activeFilters.length})` : ''}</button>
                        <span style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); border: 0;"> </span>
                        <div style="width: 1px; height: 16px; background: var(--inv-divider); margin: 0 8px;"></div>
                        <span style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); border: 0;"> </span>
                        <!-- Premium Custom Dropdown sorting -->
                        <div class="custom-dropdown-container" style="z-index: 120;">
                            <button id="discoverSortDropdownBtn" class="btn btn-outline btn-sm" style="border: none; background: transparent; color: var(--inv-text-primary); gap: 6px; min-width: 170px; justify-content: space-between; font-weight: 500; padding: 6px 12px; font-size: 0.8rem;">
                                <span>${this.getSortOrderLabel(sortOrder)}</span>
                                <span style="font-size: 0.55rem; color: var(--inv-text-secondary);">▼</span>
                            </button>
                            <div id="discoverSortDropdownMenu" class="custom-dropdown-menu" style="right: -6px;">
                                <div class="dropdown-item ${sortOrder === 'best_match' ? 'selected' : ''}" data-value="best_match">Sort: Best Match</div>
                                <div class="dropdown-item ${sortOrder === 'conviction' ? 'selected' : ''}" data-value="conviction">Sort: Highest Conviction</div>
                                <div class="dropdown-item ${sortOrder === 'ask_low' ? 'selected' : ''}" data-value="ask_low">Sort: Check Size (Low to High)</div>
                                <div class="dropdown-item ${sortOrder === 'ask_high' ? 'selected' : ''}" data-value="ask_high">Sort: Check Size (High to Low)</div>
                                <div class="dropdown-item ${sortOrder === 'growth' ? 'selected' : ''}" data-value="growth">Sort: Highest Growth</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            ${chipsHtml}
        `;

        if (deals.length === 0) return header + `<div class="flex items-center justify-center h-full text-muted" style="min-height: 400px;">No startups match the selected filters.</div>`;

        let scroller = `<div class="feed-scroller" id="feedScroller" style="height: calc(100vh - 120px);">`;
        deals.forEach((d, idx) => {
            const isSelected = this.state.selectedDealId === d.id || (!this.state.selectedDealId && idx === 0);
                        // VDR state badge - Outcome-Oriented Gating Labels
            let vaultBadge = '';
            if (d.vaultState === 'unlocked') {
                vaultBadge = `<span class="badge badge-success" style="padding: 3px 10px; font-size: 0.65rem; white-space: nowrap;">🗂️ VDR Available</span>`;
            } else if (d.vaultState === 'requested') {
                vaultBadge = `<span class="badge badge-warning" style="padding: 3px 10px; font-size: 0.65rem; white-space: nowrap;">⏳ VDR Access Requested</span>`;
            } else {
                const missingCount = d.diligenceMetrics.missingFiles.length;
                if (missingCount > 0) {
                    vaultBadge = `<span class="badge badge-secondary" style="padding: 3px 10px; font-size: 0.65rem; white-space: nowrap; background: rgba(255,255,255,0.05); color: var(--inv-text-secondary); border: 1px solid var(--inv-divider);">⚠️ ${missingCount} Diligence Items Needed</span>`;
                } else if (d.diligenceMetrics.staleDocs.length > 0) {
                    vaultBadge = `<span class="badge badge-secondary" style="padding: 3px 10px; font-size: 0.65rem; white-space: nowrap; background: rgba(255,255,255,0.05); color: var(--inv-text-secondary); border: 1px solid var(--inv-divider);">⏳ ${d.diligenceMetrics.staleDocs.length} Documents Need Refresh</span>`;
                } else {
                    vaultBadge = `<span class="badge badge-secondary" style="padding: 3px 10px; font-size: 0.65rem; white-space: nowrap; background: rgba(255,255,255,0.05); color: var(--inv-text-secondary); border: 1px solid var(--inv-divider);">🔐 VDR Gated</span>`;
                }
            }

            // Trust badge and taxonomy definitions
            let trustBadgeText = 'Verified Founder';
            if (d.verification === 'Fully Audited' || d.verification === 'Audited Financials') {
                trustBadgeText = 'Audited Financials';
            }

            // VDR Button
            let vdrButtonHtml = '';
            if (d.vaultState === 'locked') {
                vdrButtonHtml = `<button class="btn btn-outline action-btn" data-action="request_vdr" data-id="${d.id}" style="padding: 6px 14px; border-color: var(--inv-warning); color: var(--inv-warning); font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; white-space: nowrap;"> Request Access </button>`;
            } else if (d.vaultState === 'requested') {
                vdrButtonHtml = `<button class="btn btn-outline action-btn" data-action="nudge-vdr" data-id="${d.id}" style="padding: 6px 14px; border-color: var(--inv-warning); color: var(--inv-warning); font-size: 0.72rem; font-weight: 600; text-transform: uppercase; opacity: 0.8; letter-spacing: 0.5px; white-space: nowrap;"> Nudge Founder </button>`;
            } else {
                vdrButtonHtml = `<button class="btn btn-outline action-btn" data-action="open_vdr" data-id="${d.id}" style="padding: 6px 14px; border-color: var(--inv-success); color: var(--inv-success); font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; white-space: nowrap;"> Enter Data Room </button>`;
            }

            scroller += `
                <div class="startup-snap-card" data-id="${d.id}" style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; margin-bottom: 18px; overflow: hidden; box-shadow: 0 2px 10px rgba(15,23,42,0.04); transition: all 0.2s;">
                    <div class="discover-video-card">
                        <!-- LEFT: ALWAYS-VISIBLE 9:16 PITCH VIDEO PLAYER -->
                        <div class="video-section" style="position: relative; width: 100%; height: 340px; background: linear-gradient(160deg, #102a22 0%, #1c4b3d 55%, #0f172a 100%); border-radius: 10px; overflow: hidden; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; padding: 12px; color: #ffffff;" data-id="${d.id}" data-duration="45">
                            ${d.videoUrl ? `<video class="pitch-video-element" src="${this.escapeHtml(d.videoUrl)}" playsinline preload="metadata" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: none; z-index: 2;"></video>` : ''}
                            ${d.thumb ? `<img src="${d.thumb}" alt="${d.name || 'Startup'} pitch thumbnail" class="video-thumbnail" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.38; z-index: 1;">` : ''}
                            <div style="position: relative; z-index: 4; display: flex; justify-content: space-between; align-items: center; gap: 6px;">
                                <span style="background: rgba(0,0,0,0.55); backdrop-filter: blur(6px); padding: 3px 8px; border-radius: 999px; font-size: 0.65rem; font-weight: 600;">9:16 Pitch</span>
                                <span class="watch-progress-badge" style="background: rgba(110,231,183,0.18); border: 1px solid rgba(110,231,183,0.35); color: #d1fae5; padding: 3px 8px; border-radius: 999px; font-size: 0.63rem; font-weight: 600;">📺 ${d.videoStats || 'Ready (0:45)'}</span>
                            </div>
                            <div class="play-btn-overlay" style="position: absolute; top: 48%; left: 50%; transform: translate(-50%, -50%); width: 52px; height: 52px; border-radius: 50%; background: rgba(255,255,255,0.92); color: #1c4b3d; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; font-weight: 700; box-shadow: 0 8px 24px rgba(0,0,0,0.3); cursor: pointer; z-index: 6;">▶</div>
                            <div style="position: relative; z-index: 4;">
                                <div class="pitch-caption-overlay" style="font-size: 0.72rem; line-height: 1.38; color: #f1f5f9; background: rgba(15,23,42,0.72); backdrop-filter: blur(6px); padding: 8px 10px; border-radius: 8px; margin-bottom: 8px;">
                                    <strong>${d.founder}:</strong> "${(d.thesis || 'Building scalable category infrastructure.').slice(0, 92)}"
                                </div>
                                <div class="video-controls-overlay" style="display: flex; align-items: center; gap: 8px;">
                                    <div class="video-progress-bar-container" style="flex: 1; height: 5px; background: rgba(255,255,255,0.28); border-radius: 999px; overflow: hidden; cursor: pointer;">
                                        <div class="video-progress-fill" style="width: 0%; height: 100%; background: #6ee7b7; transition: width 0.2s linear;"></div>
                                    </div>
                                    <span class="video-time-display" style="font-size: 0.65rem; font-weight: 600; color: #e2e8f0; white-space: nowrap;">0:00 / 0:45</span>
                                </div>
                            </div>
                        </div>

                        <!-- RIGHT: DEAL DETAILS, METRICS & ACTIONS -->
                        <div style="display: flex; flex-direction: column; justify-content: space-between; min-width: 0;">
                            <div>
                                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; margin-bottom: 10px;">
                                    <div>
                                        <div class="flex items-center gap-2 mb-1" style="flex-wrap: wrap;">
                                            <h2 style="font-size: 1.2rem; font-weight: 700; color: var(--inv-text-primary); margin: 0;">${d.name}</h2>
                                            <span style="background: #edf6f1; border: 1px solid rgba(28,75,61,0.22); color: #1c4b3d; padding: 2px 8px; border-radius: 999px; font-size: 0.68rem; font-weight: 700;">★ ${d.match}% Fit</span>
                                            <span style="background: #f1f5f9; padding: 2px 8px; border-radius: 999px; color: var(--inv-text-secondary); font-size: 0.68rem; font-weight: 600;">${d.sector}</span>
                                            <span style="background: rgba(22,163,74,0.10); color: #15803d; padding: 2px 8px; border-radius: 999px; font-size: 0.68rem; font-weight: 600;">✓ ${trustBadgeText}</span>
                                        </div>
                                        <div class="text-xs text-muted">${d.founder} • ${d.location}</div>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                                        ${vaultBadge}
                                        ${vdrButtonHtml}
                                    </div>
                                </div>

                                <div style="display: flex; gap: 20px; flex-wrap: wrap; font-size: 0.8rem; color: var(--inv-text-primary); padding: 10px 14px; background: #f8faf9; border: 1px solid var(--inv-divider); border-radius: 8px; margin-bottom: 12px;">
                                    <div><span class="text-muted">Ask:</span> <strong>${d.ask}</strong></div>
                                    <div><span class="text-muted">Revenue:</span> <strong style="color: #15803d;">${d.revenue}</strong> <span class="text-xs opacity-75">(${d.growth})</span></div>
                                    <div><span class="text-muted">Model:</span> <strong>${d.businessModel}</strong></div>
                                </div>

                                <p style="font-size: 0.84rem; color: var(--inv-text-secondary); line-height: 1.5; margin-bottom: 14px;"><strong style="color: var(--inv-text-primary);">Investment Thesis:</strong> ${d.thesis}</p>

                                <div style="background: #f8faf9; border: 1px solid var(--inv-divider); border-radius: 8px; padding: 10px 12px; font-size: 0.75rem; margin-bottom: 14px;">
                                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                                        <span style="font-weight: 700; color: var(--inv-text-secondary); text-transform: uppercase; font-size: 0.64rem; letter-spacing: 0.5px;">Diligence Checklist</span>
                                        <span style="font-size: 0.7rem; color: var(--inv-text-secondary);">Responsiveness: <strong style="color: #15803d;">${d.responsiveness}</strong></span>
                                    </div>
                                    <div style="display: flex; gap: 8px; width: 100%;">
                                        <div style="flex: 1; background: rgba(22,163,74,0.08); border: 1px solid rgba(22,163,74,0.2); padding: 6px; border-radius: 6px; text-align: center; color: #15803d; font-weight: 700;">✔ Verified: ${d.diligenceMetrics.completedReviews}</div>
                                        <div style="flex: 1; background: #ffffff; border: 1px solid var(--inv-divider); padding: 6px; border-radius: 6px; text-align: center; color: ${d.diligenceMetrics.staleDocs.length > 0 ? '#b45309' : 'var(--inv-text-secondary)'}; font-weight: 600;">⏳ Stale: ${d.diligenceMetrics.staleDocs.length}</div>
                                        <div style="flex: 1; background: #ffffff; border: 1px solid var(--inv-divider); padding: 6px; border-radius: 6px; text-align: center; color: ${d.diligenceMetrics.missingFiles.length > 0 ? '#b91c1c' : 'var(--inv-text-secondary)'}; font-weight: 600;">⚠ Missing: ${d.diligenceMetrics.missingFiles.length}</div>
                                    </div>
                                </div>
                            </div>

                            <div style="display: flex; justify-content: flex-end; gap: 8px; padding-top: 10px; border-top: 1px solid var(--inv-divider); flex-wrap: wrap;">
                                <button class="btn btn-primary action-btn" data-action="request_intro" data-id="${d.id}" style="padding: 7px 14px; font-weight: 600; font-size: 0.75rem;">Request Intro</button>
                                <button class="btn btn-outline action-btn" data-action="watchlist" data-id="${d.id}" title="Shortlist" style="padding: 7px 12px; font-size: 0.75rem;">⭐ Watchlist</button>
                                <button class="btn btn-outline action-btn" data-action="pass" data-id="${d.id}" title="Pass" style="padding: 7px 12px; font-size: 0.75rem; border-color: rgba(220,38,38,0.25); color: #b91c1c;">✕ Pass</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
        scroller += `<div style="height: 100px;"></div></div>`;
        return header + scroller;
    }

        getWatchlistHtml() {
        let allWatchlistDeals = this.getDealsForTab('watchlist');
        
        // Semantic Filtering
        const filter = this.state.watchlistFilter || 'all';
        let deals = allWatchlistDeals;
        
        if (filter === 'recent') {
            deals = allWatchlistDeals.filter(d => d.updates && d.updates.length > 0);
        } else if (filter === 'review') {
            deals = allWatchlistDeals.filter(d => !d.reason || d.reason === 'No interaction yet');
        } else if (filter === 'priority') {
            deals = allWatchlistDeals.filter(d => d.match >= 90);
        }
        
        // Chronological activity log from watchlist deals
        const logs = [
            { startup: "Nexus Health", event: "Founder uploaded HIPAA compliance cert", time: "2h ago", icon: "📁" },
            { startup: "Aurora Climate", event: "Intro call scheduled by Mike Operations", time: "Today, 10:00 AM", icon: "📅" },
            { startup: "Starlight Solar", event: "Bavaria Pilot Report updated in VDR", time: "Yesterday", icon: "📄" },
            { startup: "Finflow", event: "MAS Regulatory audit report approved", time: "2 days ago", icon: "🛡️" }
        ];

        const selectedDeal = deals.find(d => d.id === this.state.selectedDealId) || deals[0] || allWatchlistDeals[0] || this.state.deals[0];
        const selMonogram = selectedDeal ? (selectedDeal.name || 'S').slice(0, 2).toUpperCase() : 'FE';
        const selVdrFiles = (selectedDeal && Array.isArray(selectedDeal.vdrFiles) && selectedDeal.vdrFiles.length > 0)
            ? selectedDeal.vdrFiles
            : [
                { name: 'Pitch_Deck_v2.pdf', state: 'open' },
                { name: 'Q3_Financials.xlsx', state: 'locked' },
                { name: 'Cap_Table_Detailed.pdf', state: 'locked' }
            ];
        const selHistory = (selectedDeal && Array.isArray(selectedDeal.stageHistory) && selectedDeal.stageHistory.length > 0)
            ? selectedDeal.stageHistory
            : [
                { stage: 'Sourced', timestamp: 'May 20, 2026 · 10:30 AM', done: true },
                { stage: 'Intro Call Scheduled', timestamp: 'Pending opt-in', done: false },
                { stage: 'Diligence / VDR Review', timestamp: 'Awaiting VDR', done: false },
                { stage: 'Term Sheet', timestamp: '—', done: false }
            ];

        let html = `
            <div class="view-header flex justify-between items-center" style="margin-bottom: 20px;">
                <div>
                    <h1 style="font-size: 1.5rem; font-weight: 700; color: var(--inv-text-primary); margin: 0;">Watchlist Monitoring</h1>
                    <p class="text-sm text-muted mt-1" style="margin: 4px 0 0 0;">Track passive watchlist opportunities, monitor chronological updates, and promote candidates.</p>
                </div>
                <button class="btn btn-outline btn-sm" onclick="document.dispatchEvent(new CustomEvent('invToast', { detail: 'Watchlist CSV export prepared.' }))" style="background: #ffffff; border-color: var(--inv-divider); color: var(--inv-text-primary); font-weight: 600;">⬇ Export CSV</button>
            </div>
            
            <div class="inv-watchlist-grid">
                <!-- LEFT COLUMN: Monitored Opportunities + Watchlist Activity Feed -->
                <div style="display: flex; flex-direction: column; gap: 20px; min-width: 0;">
                    <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
                            <h3 class="font-semibold" style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--inv-text-secondary); margin: 0;">Monitored Opportunities (${deals.length})</h3>
                        </div>
                        
                        <!-- Segmented Filter Tabs -->
                        <div style="display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap;">
                            <button class="btn btn-sm action-btn wl-filter-btn" data-action="wl-filter" data-filter="all" style="border-radius: 8px; padding: 5px 12px; font-size: 0.74rem; font-weight: 600; background: ${filter === 'all' ? '#edf6f1' : '#ffffff'}; border: 1px solid ${filter === 'all' ? '#1c4b3d' : 'var(--inv-divider)'}; color: ${filter === 'all' ? '#1c4b3d' : 'var(--inv-text-secondary)'};">All Opportunities</button>
                            <button class="btn btn-sm action-btn wl-filter-btn" data-action="wl-filter" data-filter="recent" style="border-radius: 8px; padding: 5px 12px; font-size: 0.74rem; font-weight: 600; background: ${filter === 'recent' ? '#edf6f1' : '#ffffff'}; border: 1px solid ${filter === 'recent' ? '#1c4b3d' : 'var(--inv-divider)'}; color: ${filter === 'recent' ? '#1c4b3d' : 'var(--inv-text-secondary)'};">Recently Updated</button>
                            <button class="btn btn-sm action-btn wl-filter-btn" data-action="wl-filter" data-filter="review" style="border-radius: 8px; padding: 5px 12px; font-size: 0.74rem; font-weight: 600; background: ${filter === 'review' ? '#edf6f1' : '#ffffff'}; border: 1px solid ${filter === 'review' ? '#1c4b3d' : 'var(--inv-divider)'}; color: ${filter === 'review' ? '#1c4b3d' : 'var(--inv-text-secondary)'};">Needs Review</button>
                            <button class="btn btn-sm action-btn wl-filter-btn" data-action="wl-filter" data-filter="priority" style="border-radius: 8px; padding: 5px 12px; font-size: 0.74rem; font-weight: 600; background: ${filter === 'priority' ? '#edf6f1' : '#ffffff'}; border: 1px solid ${filter === 'priority' ? '#1c4b3d' : 'var(--inv-divider)'}; color: ${filter === 'priority' ? '#1c4b3d' : 'var(--inv-text-secondary)'};">High Priority</button>
                        </div>

                        <div style="overflow-x: auto;">
                            <table class="wl-table" style="width: 100%; border-collapse: collapse;">
                                <thead>
                                    <tr style="border-bottom: 1px solid var(--inv-divider);">
                                        <th style="padding: 10px 8px; color: var(--inv-text-secondary); font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.04em; text-align: left;">Startup</th>
                                        <th style="padding: 10px 8px; color: var(--inv-text-secondary); font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.04em; text-align: left;">Thesis Fit</th>
                                        <th style="padding: 10px 8px; color: var(--inv-text-secondary); font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.04em; text-align: left;">Match Score</th>
                                        <th style="padding: 10px 8px; color: var(--inv-text-secondary); font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.04em; text-align: right;">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${deals.length === 0 ? `
                                        <tr>
                                            <td colspan="4" style="padding: 24px; text-align: center; color: var(--inv-text-secondary);">
                                                No opportunities found for the selected filter.
                                            </td>
                                        </tr>
                                    ` : deals.map(d => {
                                        const isSel = selectedDeal && selectedDeal.id === d.id;
                                        return `
                                        <tr style="border-bottom: 1px solid var(--inv-divider); cursor: pointer; background: ${isSel ? '#f4f9f6' : 'transparent'};" class="wl-row ${isSel ? 'selected' : ''}" data-id="${d.id}">
                                            <td style="padding: 12px 8px;">
                                                <div style="font-weight: 700; color: var(--inv-text-primary);">${d.name}</div>
                                                <div class="text-xs text-muted">${d.stage} • ${d.sector}</div>
                                            </td>
                                            <td style="padding: 12px 8px; color: var(--inv-text-secondary); font-size: 0.76rem; line-height: 1.4;">
                                                ${d.thesis || 'Direct Sector Fit'}
                                            </td>
                                            <td style="padding: 12px 8px; white-space: nowrap;">
                                                <span style="font-size: 0.72rem; background: #edf6f1; border: 1px solid rgba(28,75,61,0.22); color: #1c4b3d; padding: 3px 8px; border-radius: 6px; font-weight: 700;">
                                                    ${d.match}% Match
                                                </span>
                                            </td>
                                            <td style="padding: 12px 8px; text-align: right; white-space: nowrap;">
                                                <div style="display: inline-flex; gap: 6px; justify-content: flex-end;">
                                                    <button class="btn btn-outline btn-xs action-btn" data-action="pass" data-id="${d.id}" style="border-color: var(--inv-divider); color: var(--inv-text-secondary); font-size: 0.7rem; padding: 5px 10px; border-radius: 6px;">Pass</button>
                                                    <button class="btn btn-primary btn-xs action-btn" data-action="request_intro" data-id="${d.id}" style="background: #1c4b3d; border-color: #1c4b3d; color: #ffffff; font-size: 0.7rem; padding: 5px 10px; border-radius: 6px; font-weight: 600;">Promote to Active</button>
                                                </div>
                                            </td>
                                        </tr>
                                    `; }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    
                    <!-- Watchlist Activity Feed -->
                    <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                        <h3 class="font-semibold mb-4" style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--inv-text-secondary); margin-top: 0;">Watchlist Activity Feed</h3>
                        <div style="display: flex; flex-direction: column; gap: 14px;">
                            ${logs.map(log => `
                                <div style="display: flex; gap: 12px; font-size: 0.8rem; border-bottom: 1px dashed var(--inv-divider); padding-bottom: 12px;">
                                    <div style="width: 8px; height: 8px; border-radius: 50%; background: #1c4b3d; margin-top: 6px; flex-shrink: 0;"></div>
                                    <div style="flex: 1;">
                                        <span style="font-weight: 700; color: var(--inv-text-primary);">${log.startup}:</span>
                                        <span style="color: var(--inv-text-secondary);">${log.event}</span>
                                        <div class="text-xs text-muted" style="margin-top: 3px; font-size: 0.7rem;">${log.time}</div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <!-- RIGHT COLUMN: Selected for Review Inspector Panel -->
                <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 20px; box-shadow: 0 2px 10px rgba(15,23,42,0.04); min-width: 0;">
                    <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 12px; margin-bottom: 16px; border-bottom: 1px solid var(--inv-divider);">
                        <span style="font-size: 0.85rem; font-weight: 600; color: var(--inv-text-secondary);">Selected for Review</span>
                        <span style="font-size: 0.75rem; color: var(--inv-text-secondary);">Watchlist Inspector</span>
                    </div>

                    ${selectedDeal ? `
                        <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px;">
                            <div style="display: flex; align-items: center; gap: 12px;">
                                <div style="width: 40px; height: 40px; border-radius: 10px; background: #1c4b3d; color: #ffffff; font-weight: 700; font-size: 0.9rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${selMonogram}</div>
                                <div>
                                    <div style="font-size: 1.05rem; font-weight: 700; color: var(--inv-text-primary);">${selectedDeal.name}</div>
                                    <div class="text-xs text-muted">${selectedDeal.stage} • ${selectedDeal.sector}</div>
                                </div>
                            </div>
                            <span style="font-size: 0.8rem; font-weight: 700; color: #1c4b3d; background: #edf6f1; padding: 4px 10px; border-radius: 8px;">${selectedDeal.match}% Fit</span>
                        </div>

                        <button class="btn btn-primary action-btn" data-action="request_intro" data-id="${selectedDeal.id}" style="width: 100%; background: #1c4b3d; border-color: #1c4b3d; color: #ffffff; font-weight: 600; padding: 10px 14px; border-radius: 8px; margin-bottom: 18px;">Express Interest to Advance</button>

                        <div style="margin-bottom: 16px;">
                            <div style="font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--inv-text-secondary); margin-bottom: 8px;">Raise &amp; Traction</div>
                            <div style="display: flex; flex-direction: column; gap: 6px; font-size: 0.78rem;">
                                <div style="display: flex; justify-content: space-between;"><span class="text-muted">Instrument</span><strong>${selectedDeal.ask || 'Priced Equity'}</strong></div>
                                <div style="display: flex; justify-content: space-between;"><span class="text-muted">Revenue</span><strong>${selectedDeal.revenue || 'Pre-revenue'}</strong></div>
                                <div style="display: flex; justify-content: space-between;"><span class="text-muted">Business Model</span><strong>${selectedDeal.businessModel || 'B2B SaaS'}</strong></div>
                                <div style="display: flex; justify-content: space-between;"><span class="text-muted">Validation</span><strong>${selectedDeal.growth || 'Verified'}</strong></div>
                            </div>
                        </div>

                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-top: 1px solid var(--inv-divider); border-bottom: 1px solid var(--inv-divider); margin-bottom: 16px;">
                            <span style="font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--inv-text-secondary);">Conviction Level</span>
                            <span style="font-size: 0.78rem; font-weight: 700; background: #fef9ec; border: 1px solid #f5dfa6; color: #925408; padding: 2px 10px; border-radius: 6px;">${selectedDeal.convictionScore || 7} / 10</span>
                        </div>

                        <div style="background: #f8faf9; border: 1px solid var(--inv-divider); border-radius: 10px; padding: 14px; margin-bottom: 16px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                                <span style="font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--inv-text-secondary);">Virtual Data Room</span>
                                <span style="font-size: 0.66rem; font-weight: 700; color: var(--inv-text-secondary);">${selectedDeal.vaultState === 'unlocked' ? '🔓 UNLOCKED' : '🔒 LOCKED'}</span>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px;">
                                ${selVdrFiles.slice(0, 3).map(f => `
                                    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.74rem; color: var(--inv-text-primary);">
                                        <span>📄 ${f.name}</span>
                                        <span style="color: var(--inv-text-secondary); font-size: 0.7rem;">${f.state === 'open' ? 'Open' : '🔒 Locked'}</span>
                                    </div>
                                `).join('')}
                            </div>
                            <button class="btn btn-outline btn-sm action-btn" data-action="request_vdr" data-id="${selectedDeal.id}" style="width: 100%; background: #ffffff; border-color: var(--inv-divider); color: var(--inv-text-primary); font-weight: 600;">Request Vault Access</button>
                        </div>

                        <div>
                            <div style="font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--inv-text-secondary); margin-bottom: 10px;">Stage History</div>
                            <div style="display: flex; flex-direction: column; gap: 10px;">
                                ${selHistory.map(sh => `
                                    <div style="display: flex; align-items: flex-start; gap: 10px; font-size: 0.76rem;">
                                        <span style="width: 8px; height: 8px; border-radius: 50%; margin-top: 5px; flex-shrink: 0; background: ${sh.done ? '#1c4b3d' : '#cbd5e1'};"></span>
                                        <div>
                                            <div style="font-weight: ${sh.done ? '700' : '500'}; color: ${sh.done ? 'var(--inv-text-primary)' : 'var(--inv-text-secondary)'};">${sh.stage}</div>
                                            <div class="text-xs text-muted" style="font-size: 0.68rem;">${sh.timestamp || ''}</div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : '<div class="text-sm text-muted">Select an opportunity to inspect details.</div>'}
                </div>
            </div>
        `;
        return html;
    }

        getKanbanHtml() {
        const deals = this.getDealsForTab('deals');
        // Mock a live deal for demonstration of Kanban improvements
        if (deals.length > 0 && !deals.find(d => d.status === 'live_deals')) {
            const dToMove = deals.find(d => d.status === 'diligence');
            if (dToMove) { dToMove.status = 'live_deals'; dToMove.closingDate = 'Oct 15, 2026'; }
        }

        const cols = [
            { id: 'interest_sent', title: 'Interest Sent', benchmark: '85% conversion to intro' }, 
            { id: 'intro_review', title: 'Intro Under Review', benchmark: '4.2 days avg duration' }, 
            { id: 'diligence', title: 'Due Diligence', benchmark: '15.2 days avg duration' },
            { id: 'live_deals', title: 'Live Deals', benchmark: 'Closing imminent' }
        ];

        const activeFilterStage = this.state.dealsFilterStage;

        const selectedDeal = deals.find(d => d.id === this.state.selectedDealId) || deals[0] || this.state.deals[0];
        const selMonogram = selectedDeal ? (selectedDeal.name || 'S').slice(0, 2).toUpperCase() : 'FE';
        const selVdrFiles = (selectedDeal && Array.isArray(selectedDeal.vdrFiles) && selectedDeal.vdrFiles.length > 0)
            ? selectedDeal.vdrFiles
            : [
                { name: 'Pitch_Deck_v1.pdf', state: 'open' },
                { name: 'Tech_Architecture_Spec.pdf', state: 'locked' }
            ];
        const selHistory = (selectedDeal && Array.isArray(selectedDeal.stageHistory) && selectedDeal.stageHistory.length > 0)
            ? selectedDeal.stageHistory
            : [
                { stage: 'Sourced', timestamp: 'May 22, 2026 · 10:40 AM', done: true },
                { stage: 'Interest Expressed', timestamp: 'May 23, 2026 · 03:30 PM', done: true }
            ];

        let html = `
            <div class="view-header" style="margin-bottom: 0; padding-bottom: 16px;">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%; flex-wrap: wrap; gap: 12px;">
                    <div>
                        <h1 style="font-size: 1.5rem; font-weight: 700; color: var(--inv-text-primary); margin: 0;">Active Pipeline</h1>
                        <p class="text-sm text-muted mt-1" style="margin: 4px 0 0 0;">Manage negotiation stages, VDR checklists, and founder response SLAs.</p>
                    </div>
                    <div class="flex items-center gap-2" style="background: #fef9ec; border: 1px solid #f5dfa6; padding: 6px 12px; border-radius: 8px; font-size: 0.72rem; color: #784b06;">
                        <span style="font-weight: 700;">⚡ Funnel Velocity:</span>
                        <span>12.7 days sourced-to-diligence (Benchmark: 16 days)</span>
                    </div>
                </div>
            </div>

            <div class="inv-pipeline-grid">
                <!-- LEFT: 4-Column Kanban Board -->
                <div class="inv-kanban-4col" style="min-width: 0;">
        `;

        cols.forEach(col => {
            const colDeals = deals.filter(d => d.status === col.id);
            const isHighlightedColumn = activeFilterStage === col.id;
            const columnStyle = isHighlightedColumn ? 'border-color: #1c4b3d; background: #edf6f1;' : '';

            html += `
                <div class="kanban-col" style="background: #f5f8f6; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 12px; min-height: 380px; display: flex; flex-direction: column; ${columnStyle}">
                    <div class="kanban-header" style="display:flex; flex-direction:column; gap:3px; margin-bottom:12px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; font-weight:700; font-size:0.86rem;">
                            <span style="color: var(--inv-text-primary);">${col.title}</span>
                            <span style="background: #ffffff; padding: 2px 8px; border-radius: 999px; font-size: 0.72rem; color: var(--inv-text-primary); border: 1px solid var(--inv-divider);">${colDeals.length}</span>
                        </div>
                        <span style="font-size: 0.66rem; color: var(--inv-text-secondary);">${col.benchmark}</span>
                    </div>
            `;

            if (colDeals.length === 0) {
                html += `
                    <div style="flex: 1; border: 1px dashed #cbd5e1; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 24px 12px; color: var(--inv-text-secondary); background: rgba(255,255,255,0.5);">
                        <div style="font-size: 1.25rem; margin-bottom: 6px; opacity: 0.7;">📄</div>
                        <div style="font-weight: 600; font-size: 0.76rem; color: var(--inv-text-primary);">${col.id === 'diligence' ? '0 deals in diligence' : col.id === 'live_deals' ? '0 live deals' : 'No deals in stage'}</div>
                        <div style="font-size: 0.66rem; margin-top: 3px;">${col.id === 'diligence' ? 'Advance intro deals to initiate diligence' : 'No active closings'}</div>
                    </div>
                `;
            }

            colDeals.forEach(d => {
                const isSel = selectedDeal && selectedDeal.id === d.id;
                let contextActionHtml = '';
                if (d.status === 'interest_sent') {
                    contextActionHtml = `
                        <div style="margin-top: 8px; display: flex; gap: 6px;">
                            <button class="btn btn-outline btn-sm action-btn" data-action="ping-founder" data-id="${d.id}" style="flex: 1; font-size: 0.68rem; padding: 5px 6px; border-color: var(--inv-divider); background: #ffffff;">View Status</button>
                            <button class="btn btn-outline btn-sm action-btn" data-action="pass" data-id="${d.id}" style="border-color: rgba(220,38,38,0.25); color: #b91c1c; background: #ffffff; font-size: 0.68rem; padding: 5px 8px;">Pass</button>
                        </div>
                        <div style="font-size: 0.64rem; color: #925408; margin-top: 6px; background: #fef9ec; padding: 4px 6px; border-radius: 5px; border: 1px solid #f5dfa6;">⏳ Responsiveness: ${d.responsiveness}</div>
                    `;
                } else if (d.status === 'intro_review') {
                    contextActionHtml = `
                        <div style="margin-top: 8px; display: flex; gap: 6px;">
                            <button class="btn btn-primary btn-sm action-btn" data-action="schedule-intro" data-id="${d.id}" style="flex: 1; font-size: 0.68rem; padding: 6px 8px; background: #1c4b3d; border-color: #1c4b3d; color: #ffffff; font-weight: 600;">Schedule Meeting</button>
                        </div>
                        <div style="font-size: 0.64rem; color: #15803d; margin-top: 6px; background: #edf6f1; padding: 4px 6px; border-radius: 5px; border: 1px solid rgba(28,75,61,0.18);">📅 Next: Intro call ready</div>
                    `;
                } else if (d.status === 'diligence') {
                    let missingAlert = '';
                    if (d.diligenceMetrics && d.diligenceMetrics.missingFiles.length > 0) {
                        missingAlert = `<div style="font-size: 0.64rem; color: #b91c1c; background: #fef2f2; border: 1px solid #fecaca; padding: 4px 6px; border-radius: 5px; margin-top: 6px;">⚠️ Missing ${d.diligenceMetrics.missingFiles.length} Files</div>`;
                    }
                    contextActionHtml = `
                        <div style="margin-top: 8px; display: flex; gap: 6px;">
                            <button class="btn btn-primary btn-sm action-btn" data-action="open_vdr" data-id="${d.id}" style="flex: 1; background: #1c4b3d; border-color: #1c4b3d; color: #ffffff; font-size: 0.68rem; padding: 6px 8px; font-weight: 600;">Review Docs</button>
                        </div>
                        ${missingAlert}
                    `;
                } else if (d.status === 'live_deals') {
                    contextActionHtml = `
                        <div style="margin-top: 8px; display: flex; gap: 6px;">
                            <button class="btn btn-primary btn-sm action-btn" data-action="issue-term-sheet" data-id="${d.id}" style="flex: 1; font-size: 0.68rem; padding: 6px 8px; background: #1c4b3d; border-color: #1c4b3d; color: #ffffff; font-weight: 600;">Issue Term Sheet</button>
                        </div>
                        <div style="font-size: 0.64rem; color: #15803d; margin-top: 6px; font-weight: 700; background: #edf6f1; padding: 4px 6px; border-radius: 5px; border: 1px solid rgba(28,75,61,0.18);">🎯 Closing: ${d.closingDate || 'TBD'}</div>
                    `;
                }

                html += `
                    <div class="kanban-card ${isSel ? 'selected' : ''}" data-id="${d.id}" style="padding: 12px; background: #ffffff; border: 1px solid ${isSel ? '#1c4b3d' : 'var(--inv-divider)'}; border-radius: 10px; margin-bottom: 10px; cursor: pointer; transition: all 0.2s; box-shadow: 0 2px 6px rgba(15,23,42,0.04);">
                        <div class="flex justify-between mb-2" style="align-items: flex-start; gap: 6px;">
                            <div>
                                <div class="font-semibold text-sm" style="color: var(--inv-text-primary); margin-bottom: 2px;">${d.name}</div>
                                <div style="font-size: 0.66rem; color: var(--inv-text-secondary);">${d.stage} • ${d.sector}</div>
                            </div>
                            <span style="background: #edf6f1; border: 1px solid rgba(28,75,61,0.20); color: #1c4b3d; padding: 2px 6px; border-radius: 6px; font-size: 0.64rem; font-weight: 700; white-space: nowrap;">${d.match}%</span>
                        </div>
                        <div style="display: flex; gap: 10px; font-size: 0.68rem; color: var(--inv-text-primary); margin-bottom: 6px; border-top: 1px dashed var(--inv-divider); padding-top: 6px; flex-wrap: wrap;">
                            <div><span class="text-muted">Ask:</span> <strong>${d.ask}</strong></div>
                            <div><span class="text-muted">Rev:</span> <strong style="color: #15803d;">${d.revenue}</strong></div>
                        </div>
                        <div style="border-top: 1px solid var(--inv-divider); padding-top: 4px; margin-top: 6px;">
                            ${contextActionHtml}
                        </div>
                    </div>
                `;
            });
            html += `</div>`;
        });

        html += `
                </div>

                <!-- RIGHT: Active Deal Tracker Inspector Panel -->
                <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 18px; box-shadow: 0 2px 10px rgba(15,23,42,0.04); min-width: 0;">
                    <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 10px; margin-bottom: 14px; border-bottom: 1px solid var(--inv-divider);">
                        <span style="font-size: 0.85rem; font-weight: 700; color: var(--inv-text-primary);">Active Deal Tracker</span>
                        <span style="font-size: 0.7rem; color: var(--inv-text-secondary);">Inspector</span>
                    </div>

                    ${selectedDeal ? `
                        <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px;">
                            <div style="display: flex; align-items: center; gap: 10px;">
                                <div style="width: 36px; height: 36px; border-radius: 8px; background: #1c4b3d; color: #ffffff; font-weight: 700; font-size: 0.82rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${selMonogram}</div>
                                <div>
                                    <div style="font-size: 1rem; font-weight: 700; color: var(--inv-text-primary);">${selectedDeal.name}</div>
                                    <div class="text-xs text-muted">${selectedDeal.stage} • ${selectedDeal.sector}</div>
                                </div>
                            </div>
                            <span style="font-size: 0.76rem; font-weight: 700; color: #1c4b3d; background: #edf6f1; padding: 3px 8px; border-radius: 6px;">${selectedDeal.match}% Match</span>
                        </div>

                        <button class="btn btn-primary action-btn" data-action="request_intro" data-id="${selectedDeal.id}" style="width: 100%; background: #1c4b3d; border-color: #1c4b3d; color: #ffffff; font-weight: 600; padding: 9px 12px; border-radius: 8px; margin-bottom: 16px; font-size: 0.78rem;">Express Interest to Advance</button>

                        <div style="margin-bottom: 14px;">
                            <div style="font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--inv-text-secondary); margin-bottom: 8px;">Raise &amp; Traction</div>
                            <div style="display: flex; flex-direction: column; gap: 6px; font-size: 0.75rem;">
                                <div style="display: flex; justify-content: space-between;"><span class="text-muted">Instrument</span><strong>${selectedDeal.ask || 'SAFE'}</strong></div>
                                <div style="display: flex; justify-content: space-between;"><span class="text-muted">Revenue</span><strong>${selectedDeal.revenue || 'Pre-revenue'}</strong></div>
                                <div style="display: flex; justify-content: space-between;"><span class="text-muted">Business Model</span><strong>${selectedDeal.businessModel || 'B2B SaaS'}</strong></div>
                                <div style="display: flex; justify-content: space-between;"><span class="text-muted">Validation</span><strong>${selectedDeal.growth || 'Verified'}</strong></div>
                            </div>
                        </div>

                        <div style="padding: 10px 0; border-top: 1px solid var(--inv-divider); border-bottom: 1px solid var(--inv-divider); margin-bottom: 14px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                                <span style="font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--inv-text-secondary);">Conviction Level</span>
                                <span style="font-size: 0.75rem; font-weight: 700; background: #fef9ec; border: 1px solid #f5dfa6; color: #925408; padding: 2px 9px; border-radius: 6px;">★ ${selectedDeal.convictionScore || 8} / 10</span>
                            </div>
                            <div style="display: flex; gap: 4px;">
                                ${[2, 4, 6, 8, 10].map(s => {
                                    const isScore = (selectedDeal.convictionScore || 8) === s;
                                    return `<button type="button" class="btn btn-outline btn-sm conviction-btn" data-id="${selectedDeal.id}" data-score="${s}" style="flex: 1; padding: 4px 0; font-size: 0.7rem; border-color: ${isScore ? '#1c4b3d' : 'var(--inv-divider)'}; background: ${isScore ? '#edf6f1' : '#ffffff'}; color: ${isScore ? '#1c4b3d' : 'var(--inv-text-primary)'}; font-weight: ${isScore ? '700' : '500'};">${s}</button>`;
                                }).join('')}
                            </div>
                        </div>

                        <div style="background: #f8faf9; border: 1px solid var(--inv-divider); border-radius: 10px; padding: 12px; margin-bottom: 14px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                                <span style="font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--inv-text-secondary);">Virtual Data Room</span>
                                <span style="font-size: 0.64rem; font-weight: 700; color: var(--inv-text-secondary);">${selectedDeal.vaultState === 'unlocked' ? '🔓 UNLOCKED' : '🔒 LOCKED'}</span>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 6px; margin-bottom: 10px;">
                                ${selVdrFiles.slice(0, 2).map(f => `
                                    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.72rem; color: var(--inv-text-primary);">
                                        <span>📄 ${f.name}</span>
                                        <span style="color: var(--inv-text-secondary); font-size: 0.68rem;">${f.state === 'open' ? 'Open' : '🔒 Locked'}</span>
                                    </div>
                                `).join('')}
                            </div>
                            <button class="btn btn-outline btn-sm action-btn" data-action="request_vdr" data-id="${selectedDeal.id}" style="width: 100%; background: #ffffff; border-color: var(--inv-divider); color: var(--inv-text-primary); font-weight: 600; font-size: 0.74rem;">Request Vault Access</button>
                        </div>

                        <div style="margin-bottom: 14px;">
                            <div style="font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--inv-text-secondary); margin-bottom: 8px;">Stage History</div>
                            <div style="display: flex; flex-direction: column; gap: 8px;">
                                ${selHistory.map(sh => `
                                    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; font-size: 0.73rem;">
                                        <div style="display: flex; align-items: flex-start; gap: 8px;">
                                            <span style="width: 7px; height: 7px; border-radius: 50%; margin-top: 5px; flex-shrink: 0; background: ${sh.done ? '#1c4b3d' : '#cbd5e1'};"></span>
                                            <div>
                                                <div style="font-weight: ${sh.done ? '700' : '500'}; color: var(--inv-text-primary);">${sh.stage}</div>
                                                <div class="text-xs text-muted" style="font-size: 0.66rem;">${sh.timestamp || ''}</div>
                                            </div>
                                        </div>
                                        ${sh.done ? '<span style="color:#15803d;font-size:0.68rem;font-weight:600;">✓ Done</span>' : ''}
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        ${selectedDeal.diligenceMetrics ? `
                        <div style="background: #f8faf9; border: 1px solid var(--inv-divider); border-radius: 10px; padding: 12px; margin-bottom: 14px; font-size: 0.73rem;">
                            <div style="font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--inv-text-secondary); margin-bottom: 8px;">Diligence Audit Checklist</div>
                            <div style="display: flex; justify-content: space-between; align-items: center; color: #15803d; font-weight: 600;">
                                <span>Review Completion</span>
                                <span>${selectedDeal.diligenceMetrics.completedReviews} of ${selectedDeal.diligenceMetrics.totalExpected || 3} Approved</span>
                            </div>
                        </div>
                        ` : ''}

                        ${selectedDeal.adminHandoff ? `
                        <div style="background: #f8faf9; border: 1px solid var(--inv-divider); border-radius: 10px; padding: 12px; margin-bottom: 14px; font-size: 0.73rem;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                                <span style="font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--inv-text-secondary);">Admin Coordination</span>
                                <span style="font-size: 0.62rem; background: #edf6f1; color: #1c4b3d; padding: 2px 6px; border-radius: 4px; font-weight: 700;">OPS</span>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 5px; margin-bottom: 8px;">
                                <div style="display: flex; justify-content: space-between;"><span class="text-muted">Coordinator</span><strong>${selectedDeal.adminHandoff.assignedAdmin}</strong></div>
                                <div style="display: flex; justify-content: space-between;"><span class="text-muted">SLA Status</span><strong style="color: #15803d;">${selectedDeal.adminHandoff.slaCountdown}</strong></div>
                                <div style="display: flex; justify-content: space-between;"><span class="text-muted">State</span><strong>${selectedDeal.adminHandoff.status}</strong></div>
                            </div>
                            <button type="button" class="btn btn-outline btn-sm nudge-coordinator-btn" data-id="${selectedDeal.id}" style="width: 100%; background: #ffffff; border-color: var(--inv-divider); font-size: 0.72rem; font-weight: 600;">💬 Nudge Coordinator</button>
                        </div>
                        ` : ''}

                        <div style="border-top: 1px solid var(--inv-divider); padding-top: 12px;">
                            <div style="font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--inv-text-secondary); margin-bottom: 8px;">Private Notes</div>
                            <textarea id="memoTextarea" placeholder="Type internal memo... Use #tags to categorize." style="width: 100%; min-height: 72px; padding: 8px 10px; background: #f9fbfa; border: 1px solid var(--inv-divider); border-radius: 8px; color: var(--inv-text-primary); resize: vertical; font-size: 0.76rem; margin-bottom: 8px;">${this.escapeHtml(selectedDeal.internalNotes || '')}</textarea>
                            <div style="display: flex; gap: 8px;">
                                <span class="mandate-chip" style="background: #f1f5f9; color: var(--inv-text-primary); border-color: var(--inv-divider); margin: 0;" onclick="const tx = document.getElementById('memoTextarea'); if (tx) { tx.value += ' #high-conviction'; }">+ Add Tag</span>
                                <button type="button" class="btn btn-outline btn-sm" id="saveMemoBtn" data-id="${selectedDeal.id}" style="margin-left: auto; font-size: 0.72rem;">Save Note</button>
                            </div>
                        </div>
                    ` : '<div class="text-sm text-muted">Select a deal to inspect details.</div>'}
                </div>
            </div>
        `;
        return html;


    }

    getMeetingsHtml() {
        const meetings = this.state.meetings || [];
        const filter = this.state.meetingsFilter || 'upcoming';
        const search = (this.state.meetingsSearch || '').toLowerCase();

        // Apply filters & search
        const filteredMeetings = meetings.filter(m => {
            const matchesSearch = m.startupName.toLowerCase().includes(search) || 
                                 m.title.toLowerCase().includes(search) || 
                                 (m.attendees && m.attendees.founder.toLowerCase().includes(search));
            
            const isHistorical = m.status === 'completed' || m.status === 'cancelled';
            if (filter === 'upcoming') {
                return matchesSearch && !isHistorical;
            } else {
                return matchesSearch && isHistorical;
            }
        });

        // Sync Status Bar
        let syncStatusHtml = '';
        if (this.state.calendarSyncStatus === 'error') {
            syncStatusHtml = `
                <div class="calendar-sync-banner error" style="background: var(--danger-soft); border: 1px solid var(--danger); padding: 10px 14px; border-radius: 6px; margin: 16px; font-size: 0.72rem; display: flex; align-items: center; justify-content: space-between; color: var(--danger);">
                    <span>${this.getIcon('INFO')} Calendar sync failed (Auth expired)</span>
                    <button class="btn btn-sm btn-outline reconnect-calendar-btn" style="padding: 2px 6px; font-size: 0.65rem; border-color: var(--danger); color: var(--danger); background: var(--danger-soft); font-weight: 600;">Reconnect</button>
                </div>
            `;
        } else if (this.state.calendarSyncStatus === 'loading') {
            syncStatusHtml = `
                <div class="calendar-sync-banner loading" style="background: var(--warning-soft); border: 1px solid var(--warning); padding: 10px 14px; border-radius: 6px; margin: 16px; font-size: 0.72rem; display: flex; align-items: center; justify-content: space-between; color: var(--warning);">
                    <span>${this.getIcon('LOADING')} Syncing Google Calendar...</span>
                </div>
            `;
        } else {
            syncStatusHtml = `
                <div class="calendar-sync-banner synced" style="background: var(--success-soft); border: 1px solid var(--success); padding: 10px 14px; border-radius: 6px; margin: 16px; font-size: 0.72rem; display: flex; align-items: center; justify-content: space-between; color: var(--success);">
                    <span>${this.getIcon('CHECK')} Calendar Synced (Google Calendar)</span>
                    <span style="font-size: 0.65rem; opacity: 0.7; font-weight: 600; cursor: pointer;" class="disconnect-calendar-btn" title="Disconnect sync for test validation">[Disconnect]</span>
                </div>
            `;
        }

        // Left sidebar meetings list
        let queueHtml = '';
        if (filteredMeetings.length === 0) {
            queueHtml = `
                <div class="flex flex-col items-center justify-center text-muted" style="min-height: 200px; padding: 24px; text-align: center;">
                    <div style="font-size: 1.5rem; margin-bottom: 8px;">${this.getIcon('CALENDAR')}</div>
                    <div style="font-size: 0.8rem; font-weight: 500;">No meetings found</div>
                    <div style="font-size: 0.7rem; opacity: 0.6; margin-top: 4px;">Try checking another tab or clearing search.</div>
                </div>
            `;
        } else {
            filteredMeetings.forEach(m => {
                const isSelected = this.state.selectedMeetingId === m.id;
                
                // Status badge logic
                let badgeClass = 'badge';
                const mStatus = String(m.status || 'pending');
                let statusLabel = mStatus.toUpperCase();
                if (m.status === 'confirmed') {
                    badgeClass = 'badge badge-success';
                } else if (m.status === 'pending') {
                    badgeClass = 'badge badge-warning';
                } else if (m.status === 'rescheduled') {
                    badgeClass = 'badge badge-info';
                } else if (m.status === 'completed') {
                    badgeClass = 'badge badge-secondary';
                } else if (m.status === 'cancelled') {
                    badgeClass = 'badge badge-danger';
                }

                queueHtml += `
                    <div class="meeting-list-card ${isSelected ? 'selected' : ''}" data-id="${m.id}" style="padding: 14px; border: 1px solid ${isSelected ? '#1c4b3d' : 'var(--inv-divider)'}; background: ${isSelected ? '#f4f9f6' : '#ffffff'}; border-radius: 10px; margin-bottom: 10px; cursor: pointer; transition: all 0.2s;">
                        <div class="flex justify-between items-start mb-1.5" style="gap: 8px;">
                            <h4 style="font-size: 0.88rem; font-weight: 700; color: var(--inv-text-primary); margin: 0;">${m.startupName}</h4>
                            <span class="${badgeClass}" style="font-size: 0.58rem; padding: 2px 7px; border-radius: 999px; font-weight: 700;">${statusLabel}</span>
                        </div>
                        <div class="text-xs text-muted mb-2" style="font-size: 0.75rem;">${m.title}</div>
                        <div class="text-xs text-secondary flex items-center gap-2" style="font-size: 0.7rem;">
                            <span>${m.time}</span>
                            <span>•</span>
                            <span>${m.duration} via ${m.platform}</span>
                        </div>
                    </div>
                `;
            });
        }

        // Selected Meeting Workspace details
        const m = meetings.find(x => x.id === this.state.selectedMeetingId) || filteredMeetings[0] || meetings[0];
        let workspaceHtml = '';

        if (!m) {
            workspaceHtml = `
                <div class="flex flex-col items-center justify-center text-muted h-full" style="min-height: 400px;">
                    <div style="font-size: 3rem; margin-bottom: 16px;">${this.getIcon('CALENDAR')}</div>
                    <h3>No Meeting Selected</h3>
                    <p style="font-size: 0.85rem; max-width: 320px; text-align: center; margin-top: 8px;">Select a meeting from the calendar column to open the workspace.</p>
                </div>
            `;
        } else {
            // Diligence Checklist HTML
            const prepTotal = (m.prepChecklist || []).length;
            const prepDone = (m.prepChecklist || []).filter(i => i.done).length;
            const prepPct = prepTotal > 0 ? Math.round((prepDone / prepTotal) * 100) : 0;
            let checklistHtml = '';
            if (prepTotal > 0) {
                m.prepChecklist.forEach((item, idx) => {
                    checklistHtml += `
                        <div class="prep-checklist-item" data-meeting-id="${m.id}" data-idx="${idx}" style="display: flex; align-items: center; gap: 10px; padding: 8px 10px; background: #f9fbfa; border: 1px solid var(--inv-divider); border-radius: 8px; font-size: 0.78rem; cursor: pointer; transition: background 0.2s;">
                            <input type="checkbox" ${item.done ? 'checked' : ''} style="cursor: pointer; accent-color: #1c4b3d;">
                            <span style="text-decoration: ${item.done ? 'line-through' : 'none'}; color: ${item.done ? 'var(--inv-text-secondary)' : 'var(--inv-text-primary)'};">${item.task}</span>
                        </div>
                    `;
                });
            } else {
                checklistHtml = `<div class="text-xs text-muted italic">No preparation items defined for this meeting type.</div>`;
            }

            // Post-Meeting CRM Sync check
            const linkedDeal = this.state.deals.find(d => d.id === m.dealId);
            const currentConviction = linkedDeal ? (linkedDeal.convictionScore || 0) : (m.convictionLog || 0);
            
            // Diligence Context Summary
            let diligenceStateHtml = '';
            if (linkedDeal) {
                let vdrBadgeStyle = '';
                if (linkedDeal.vaultState === 'unlocked') {
                    vdrBadgeStyle = 'color: var(--inv-success); font-weight: bold;';
                } else if (linkedDeal.vaultState === 'requested') {
                    vdrBadgeStyle = 'color: var(--inv-warning); font-weight: bold;';
                } else {
                    vdrBadgeStyle = 'color: var(--inv-text-secondary); font-weight: bold;';
                }

                const vaultStateVal = String(linkedDeal.vaultState || 'locked');
                const met = linkedDeal.diligenceMetrics || { completedReviews: 0, totalExpected: 3, missingFiles: [] };
                const missingArr = Array.isArray(met.missingFiles) ? met.missingFiles : [];

                diligenceStateHtml = `
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <div class="flex justify-between" style="font-size: 0.75rem;">
                            <span class="text-muted">Data Room Access:</span>
                            <span style="${vdrBadgeStyle}">${vaultStateVal.toUpperCase()}</span>
                        </div>
                        <div class="flex justify-between" style="font-size: 0.75rem;">
                            <span class="text-muted">Completed Reviews:</span>
                            <strong>${met.completedReviews || 0} / ${met.totalExpected || 3} Docs</strong>
                        </div>
                        <div class="flex justify-between" style="font-size: 0.75rem;">
                            <span class="text-muted">Missing Materials:</span>
                            <span style="color: ${missingArr.length > 0 ? 'var(--inv-error)' : 'var(--inv-success)'};">
                                ${missingArr.length} outstanding
                            </span>
                        </div>
                    </div>
                `;
            } else {
                diligenceStateHtml = `
                    <div class="text-xs text-muted">No linked active opportunity. Briefing is portfolio-only.</div>
                `;
            }

            // Status Badge
            let statusBadge = '';
            if (m.status === 'confirmed') {
                statusBadge = `<span class="badge badge-success" style="padding: 3px 10px; font-size: 0.65rem;">CONFIRMED</span>`;
            } else if (m.status === 'pending') {
                statusBadge = `<span class="badge badge-warning" style="padding: 3px 10px; font-size: 0.65rem;">PENDING CONFIRMATION</span>`;
            } else if (m.status === 'rescheduled') {
                statusBadge = `<span class="badge badge-info" style="padding: 3px 10px; font-size: 0.65rem;">RESCHEDULED</span>`;
            } else if (m.status === 'completed') {
                statusBadge = `<span class="badge badge-secondary" style="padding: 3px 10px; font-size: 0.65rem;">COMPLETED</span>`;
            } else if (m.status === 'cancelled') {
                statusBadge = `<span class="badge badge-danger" style="padding: 3px 10px; font-size: 0.65rem;">CANCELLED</span>`;
            }

            // Primary Zoom CTA button
            let ctaButtonHtml = '';
            if (m.status === 'cancelled') {
                ctaButtonHtml = `<button class="btn btn-outline" disabled style="opacity: 0.5; cursor: not-allowed;">Meeting Cancelled</button>`;
            } else if (m.status === 'completed') {
                ctaButtonHtml = `<button class="btn btn-outline" style="border-color: var(--inv-success); color: var(--inv-success); cursor: default;">✓ Session Completed</button>`;
            } else if (!m.platformUrl) {
                ctaButtonHtml = `
                    <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 4px;">
                        <button class="btn btn-outline meetings-cta-action-btn" data-action="request-zoom-link" data-id="${m.id}" style="border-color: var(--inv-warning); color: var(--inv-warning); font-size: 0.75rem;">${this.getIcon('INFO')} Request Zoom Link</button>
                    </div>
                `;
            } else {
                const safeUrl = /^https:\/\//i.test(String(m.platformUrl || '')) ? m.platformUrl : 'https://zoom.us/';
                ctaButtonHtml = `<a href="${this.escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="background: var(--inv-accent); color:#fff; font-weight:700; border-radius: 6px;">Join Zoom Call</a>`;
            }

            const initialsOf = (name) => String(name || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
            workspaceHtml = `
                <!-- Meeting Workspace Header -->
                <div style="display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 18px; padding-right: 170px; margin-bottom: 20px; border-bottom: 1px solid var(--inv-divider); flex-wrap: wrap; gap: 14px;">
                    <div>
                        <div class="flex items-center gap-3 mb-1.5" style="flex-wrap: wrap;">
                            <h1 style="font-size: 1.6rem; font-weight: 700; color: var(--inv-text-primary); margin:0;">${m.startupName}</h1>
                            ${statusBadge}
                        </div>
                        <div class="text-sm text-muted" style="margin-bottom: 4px;">${m.title}</div>
                        <div class="text-xs text-secondary">${m.time} • ${m.duration} via ${m.platform}</div>
                    </div>
                    <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 8px;">
                        ${ctaButtonHtml}
                        ${linkedDeal ? `
                            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                                <button class="btn btn-sm btn-outline meetings-cta-action-btn" data-action="view-profile" data-id="${m.dealId}" style="font-size: 0.72rem; padding: 5px 10px; background: #ffffff;">👤 View Founder Profile</button>
                                <button class="btn btn-sm btn-outline meetings-cta-action-btn" data-action="open-diligence" data-id="${m.dealId}" style="font-size: 0.72rem; padding: 5px 10px; background: #ffffff;">📂 Open Diligence Context</button>
                            </div>
                        ` : ''}
                    </div>
                </div>

                <!-- Attendees & Roles -->
                <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 16px 18px; margin-bottom: 18px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                    <h3 class="text-xs font-semibold mb-3 uppercase text-muted" style="letter-spacing: 0.5px; margin-top: 0;">Attendees &amp; Roles</h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px;">
                        <div class="flex items-center gap-3">
                            <div style="width: 34px; height: 34px; border-radius: 50%; background: #edf6f1; color: #1c4b3d; font-weight: 700; font-size: 0.75rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${initialsOf(m.attendees.founder)}</div>
                            <div>
                                <div class="text-sm font-semibold">${m.attendees.founder}</div>
                                <div class="text-xs text-muted">Founder &amp; Speaker</div>
                            </div>
                        </div>
                        <div class="flex items-center gap-3">
                            <div style="width: 34px; height: 34px; border-radius: 50%; background: #eff6ff; color: #1d4ed8; font-weight: 700; font-size: 0.75rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${initialsOf(m.attendees.partner)}</div>
                            <div>
                                <div class="text-sm font-semibold">${m.attendees.partner}</div>
                                <div class="text-xs text-muted">Lead Partner</div>
                            </div>
                        </div>
                        <div class="flex items-center gap-3">
                            <div style="width: 34px; height: 34px; border-radius: 50%; background: #f1f5f9; color: #334155; font-weight: 700; font-size: 0.75rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${initialsOf(m.attendees.coordinator)}</div>
                            <div>
                                <div class="text-sm font-semibold">${m.attendees.coordinator}</div>
                                <div class="text-xs text-muted">Admin Coordinator</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 2x2 Prep & Context Grid -->
                <div class="inv-meetings-prep-grid">
                    <div style="display: flex; flex-direction: column; gap: 16px;">
                        <div style="background: #ffffff; padding: 18px; border-radius: 12px; border: 1px solid var(--inv-divider); box-shadow: 0 2px 8px rgba(15,23,42,0.03); flex: 1;">
                            <h3 class="text-xs font-semibold mb-2 uppercase text-muted" style="letter-spacing: 0.5px; margin-top: 0;">Objective</h3>
                            <p class="text-sm" style="line-height: 1.55; color: var(--inv-text-primary); margin: 0;">${m.objective}</p>
                        </div>
                        <div style="background: #ffffff; padding: 18px; border-radius: 12px; border: 1px solid var(--inv-divider); box-shadow: 0 2px 8px rgba(15,23,42,0.03); flex: 1;">
                            <h3 class="text-xs font-semibold mb-2 uppercase text-muted" style="letter-spacing: 0.5px; margin-top: 0;">Team Context</h3>
                            <p class="text-sm" style="line-height: 1.55; color: var(--inv-text-primary); margin: 0;">${m.teamContext}</p>
                        </div>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 16px;">
                        <div style="background: #ffffff; padding: 18px; border-radius: 12px; border: 1px solid var(--inv-divider); box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; gap: 10px;">
                                <h3 class="text-xs font-semibold uppercase text-muted" style="letter-spacing: 0.5px; margin: 0;">Prep Checklist</h3>
                                <div style="display: flex; align-items: center; gap: 8px;">
                                    <div style="width: 56px; height: 5px; background: #e2e8f0; border-radius: 999px; overflow: hidden;"><div style="width: ${prepPct}%; height: 100%; background: #1c4b3d;"></div></div>
                                    <span style="font-size: 0.72rem; font-weight: 700; color: var(--inv-text-primary);">${prepDone}/${prepTotal}</span>
                                </div>
                            </div>
                            <div class="flex flex-col gap-2">${checklistHtml}</div>
                        </div>

                        <div style="background: #ffffff; padding: 18px; border-radius: 12px; border: 1px solid var(--inv-divider); box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                            <h3 class="text-xs font-semibold mb-3 uppercase text-muted" style="letter-spacing: 0.5px; margin-top: 0;">Diligence &amp; Matching Context</h3>
                            <div style="background: #f8faf9; border: 1px solid var(--inv-divider); border-radius: 8px; padding: 12px; margin-bottom: 10px;">
                                ${diligenceStateHtml}
                            </div>
                            <div style="font-size: 0.74rem; line-height: 1.45; color: var(--inv-text-secondary); background: #f8faf9; border: 1px solid var(--inv-divider); padding: 10px 12px; border-radius: 8px;">
                                <strong>Previous Interaction:</strong> ${m.previousInteractions}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Live Meeting Notes -->
                <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; overflow: hidden; margin-bottom: 18px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 18px; background: #f8faf9; border-bottom: 1px solid var(--inv-divider); flex-wrap: wrap; gap: 10px;">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <h3 class="text-xs font-semibold uppercase text-muted" style="margin: 0; letter-spacing: 0.5px;">Live Meeting Notes</h3>
                            <select id="meetingTemplateSelector" data-meeting-id="${m.id}" style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 6px; color: var(--inv-text-primary); font-size: 0.74rem; padding: 4px 8px; outline: none; cursor: pointer;">
                                <option value="" disabled selected>Load Template...</option>
                                <option value="default">Default Prep Template</option>
                                <option value="tech">Technical Audit Template</option>
                                <option value="gtm">GTM &amp; Traction Template</option>
                                <option value="blank">Blank Sheet</option>
                            </select>
                        </div>
                        <div id="notesSaveIndicator" style="font-size: 0.72rem; color: #15803d; font-weight: 600; display: flex; align-items: center; gap: 6px;">
                            <span id="notesIndicatorDot" style="width: 6px; height: 6px; border-radius: 50%; background: #16a34a;"></span>
                            <span id="notesIndicatorText">Autosaved to CRM</span>
                        </div>
                    </div>
                    <div style="padding: 14px 18px;">
                        <textarea id="meetingLiveNotesArea" data-meeting-id="${m.id}" placeholder="Type meeting notes here... autosaves continuously." style="width: 100%; height: 150px; background: transparent; border: none; color: var(--inv-text-primary); resize: vertical; outline: none; font-family: 'Inter', sans-serif; font-size: 0.84rem; line-height: 1.6;">${m.notes || ''}</textarea>
                    </div>
                </div>

                <!-- Post-Meeting CRM Handoff -->
                <div style="background: #ffffff; border: 1px solid var(--inv-divider); border-radius: 12px; padding: 18px 20px; box-shadow: 0 2px 8px rgba(15,23,42,0.03);">
                    <div class="flex justify-between items-center mb-3" style="flex-wrap: wrap; gap: 10px;">
                        <h3 class="text-xs font-semibold uppercase text-muted" style="letter-spacing: 0.5px; margin: 0;">Post-Meeting CRM Handoff</h3>
                        ${linkedDeal ? `<button class="btn btn-sm btn-outline meetings-cta-action-btn" data-action="reschedule-meeting" data-id="${m.id}" style="font-size: 0.72rem; padding: 4px 10px; background: #ffffff;">Reschedule Meeting</button>` : ''}
                    </div>
                    <div class="inv-meetings-crm-grid">
                        <div>
                            <div class="flex justify-between items-center mb-2">
                                <span style="font-size: 0.78rem; font-weight: 600; color: var(--inv-text-primary);">Log Conviction Score</span>
                                <strong id="convictionSliderDisplay" style="color: #1c4b3d; font-size: 0.95rem;">${currentConviction}/10</strong>
                            </div>
                            <div class="flex items-center gap-3">
                                <input type="range" id="postConvictionSlider" min="1" max="10" value="${currentConviction || 5}" style="flex: 1; accent-color: #1c4b3d; cursor: pointer;">
                                <button class="btn btn-primary btn-sm meetings-cta-action-btn" data-action="log-conviction" data-meeting-id="${m.id}" data-deal-id="${m.dealId}" style="white-space: nowrap; padding: 6px 12px; font-size: 0.72rem; background: #1c4b3d; border-color: #1c4b3d;">Log Score</button>
                            </div>
                        </div>
                        <div>
                            <div style="font-size: 0.78rem; font-weight: 600; color: var(--inv-text-primary); margin-bottom: 8px;">Trigger CRM Handoff Action</div>
                            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                                ${linkedDeal && linkedDeal.status !== 'interest_sent' ? `<button class="btn btn-outline btn-sm meetings-cta-action-btn" data-action="request_intro" data-id="${m.dealId}" style="font-size: 0.72rem; padding: 6px 10px; background: #ffffff;">Request Intro</button>` : ''}
                                ${linkedDeal && linkedDeal.vaultState !== 'unlocked' ? `<button class="btn btn-outline btn-sm meetings-cta-action-btn" data-action="request_vdr" data-id="${m.dealId}" style="border-color: #d97706; color: #b45309; font-size: 0.72rem; padding: 6px 10px; background: #ffffff;">Request VDR</button>` : ''}
                                ${linkedDeal && linkedDeal.status !== 'pass' ? `<button class="btn btn-outline btn-sm meetings-cta-action-btn" data-action="pass" data-id="${m.dealId}" style="border-color: rgba(220,38,38,0.28); color: #b91c1c; font-size: 0.72rem; padding: 6px 10px; background: #ffffff;">Pass</button>` : ''}
                                <button class="btn btn-outline btn-sm meetings-cta-action-btn" data-action="follow-up-meeting" data-id="${m.dealId}" style="font-size: 0.72rem; padding: 6px 10px; background: #ffffff;">Schedule Follow-up</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        return `
            <div class="inv-meetings-layout">
                <div class="inv-calendar-sidebar inv-meetings-sidebar">
                    <div style="padding: 20px; border-bottom: 1px solid var(--inv-divider);">
                        <h2 style="font-size: 1.2rem; font-weight: 700; margin: 0 0 12px 0; color: var(--inv-text-primary);">Meeting Manager</h2>
                        <div class="flex items-center gap-2 mb-3" style="width: 100%;">
                            <input type="text" id="meetingsSearchInput" value="${this.state.meetingsSearch || ''}" placeholder="Search meetings or founders..." style="flex: 1; padding: 8px 12px; font-size: 0.8rem; background: #f8faf9; border: 1px solid var(--inv-divider); border-radius: 8px; color: var(--inv-text-primary); outline: none;">
                        </div>
                        <div class="flex gap-1" style="background: #f1f5f9; border-radius: 8px; padding: 3px;">
                            <button class="meetings-filter-btn ${filter === 'upcoming' ? 'active' : ''}" data-filter="upcoming" style="flex: 1; background: ${filter === 'upcoming' ? '#1c4b3d' : 'transparent'}; border: none; border-radius: 6px; padding: 6px 0; font-size: 0.75rem; color: ${filter === 'upcoming' ? '#ffffff' : 'var(--inv-text-secondary)'}; font-weight: 600; cursor: pointer; outline: none;">Upcoming</button>
                            <button class="meetings-filter-btn ${filter === 'history' ? 'active' : ''}" data-filter="history" style="flex: 1; background: ${filter === 'history' ? '#1c4b3d' : 'transparent'}; border: none; border-radius: 6px; padding: 6px 0; font-size: 0.75rem; color: ${filter === 'history' ? '#ffffff' : 'var(--inv-text-secondary)'}; font-weight: 600; cursor: pointer; outline: none;">History</button>
                        </div>
                    </div>

                    ${syncStatusHtml}

                    <div style="flex: 1; overflow-y: auto; padding: 0 20px 24px;">
                        ${queueHtml}
                    </div>
                </div>

                <div class="inv-meetings-workspace">
                    ${workspaceHtml}
                </div>
            </div>
        `;
    }

    getRightRailHtml() {
        if (!this.state.selectedDealId || ['home', 'portfolio', 'insights', 'meetings'].includes(this.state.activeTab)) {
            return `<div class="flex items-center justify-center h-full text-muted">No selection</div>`;
        }

        const deal = this.state.deals.find(d => d.id === this.state.selectedDealId);
        if (!deal) return `<div class="flex items-center justify-center h-full text-muted">No selection</div>`;

        let vdrHtml = '';
        if (deal.vdrFiles && deal.vdrFiles.length > 0) {
            let filesHtml = '';
            deal.vdrFiles.forEach(f => {
                let fileAction = '';
                let fileIcon = '📄';
                if (f.name.endsWith('.pdf')) fileIcon = '📑';
                else if (f.name.endsWith('.xlsx') || f.name.endsWith('.xls')) fileIcon = '📊';

                let fileStateLabel = '';
                if (deal.vaultState === 'unlocked' || f.state === 'unlocked') {
                    fileStateLabel = `<span style="color: var(--inv-success); font-size: 0.75rem;">Open ⤓</span>`;
                    fileAction = `style="cursor: pointer;" class="vdr-file-link" data-name="${f.name}" data-deal-id="${deal.id}"`;
                } else if (deal.vaultState === 'requested' || f.state === 'requested') {
                    fileStateLabel = `<span style="color: var(--inv-warning); font-size: 0.75rem;">Requested ⏳</span>`;
                } else {
                    fileStateLabel = `<span style="color: var(--inv-text-secondary); font-size: 0.75rem;">Locked 🔒</span>`;
                    fileAction = `class="vdr-file-locked" data-name="${f.name}" data-deal-id="${deal.id}" style="cursor: pointer;"`;
                }

                filesHtml += `
                    <div class="vdr-item" ${fileAction}>
                        <div>
                            <span style="font-weight: 500; color: var(--inv-text-primary);">${fileIcon} ${f.name}</span>
                            <div class="text-xs text-muted" style="margin-top: 2px;">${f.size} • ${f.uploaded}</div>
                        </div>
                        ${fileStateLabel}
                    </div>
                `;
            });

            if (deal.vaultState === 'unlocked') {
                vdrHtml = `
                    <div class="panel-section" style="background: rgba(94, 143, 99, 0.05); border-bottom: 1px solid var(--inv-success);">
                        <div class="panel-title" style="color: var(--inv-success); display:flex; justify-content:space-between; align-items:center;">
                            <span>Virtual Data Room</span>
                            <span style="font-size: 0.65rem; background: rgba(94, 143, 99, 0.2); padding: 2px 6px; border-radius: 4px;">UNLOCKED</span>
                        </div>
                        <div style="display:flex; flex-direction:column; gap:8px;">
                            ${filesHtml}
                        </div>
                        <button class="btn btn-outline btn-sm w-full mt-3" id="requestCustomDocBtn" data-id="${deal.id}" style="width: 100%; margin-top: 12px; border-color: var(--inv-success); color: var(--inv-success);">Request Custom Document</button>
                    </div>
                `;
            } else if (deal.vaultState === 'requested') {
                vdrHtml = `
                    <div class="panel-section" style="background: rgba(245, 158, 11, 0.05); border-bottom: 1px solid var(--inv-warning);">
                        <div class="panel-title" style="color: var(--inv-warning); display:flex; justify-content:space-between; align-items:center;">
                            <span>Virtual Data Room</span>
                            <span style="font-size: 0.65rem; background: rgba(245, 158, 11, 0.2); padding: 2px 6px; border-radius: 4px;">PENDING ACCESS</span>
                        </div>
                        <div style="display:flex; flex-direction:column; gap:8px; opacity: 0.6; pointer-events: none;">
                            ${filesHtml}
                        </div>
                        <button class="btn btn-primary btn-sm w-full mt-3 action-btn" data-action="nudge-vdr" data-id="${deal.id}" style="width: 100%; margin-top: 12px; background: var(--inv-warning); border-color: var(--inv-warning); color: #000;">Nudge Founder for Access</button>
                    </div>
                `;
            } else {
                vdrHtml = `
                    <div class="panel-section" style="background: rgba(255,255,255,0.02); border-bottom: 1px solid var(--inv-divider);">
                        <div class="panel-title" style="color: var(--inv-text-secondary); display:flex; justify-content:space-between; align-items:center;">
                            <span>Virtual Data Room</span>
                            <span style="font-size: 0.65rem; background: rgba(255,255,255,0.05); padding: 2px 6px; border-radius: 4px; border: 1px solid var(--inv-divider);">${this.getIcon('INFO')} LOCKED</span>
                        </div>
                        <div style="padding: 12px; background: rgba(0,0,0,0.2); border: 1px dashed var(--inv-divider); border-radius: 6px; text-align: center; margin-bottom: 12px;">
                            <p style="font-size: 0.75rem; color: var(--inv-text-secondary); line-height: 1.4; margin: 0;">The startup's financial modeling and contracts vault is secure. Request access to begin deep diligence.</p>
                        </div>
                        <div style="display:flex; flex-direction:column; gap:8px; opacity: 0.6; pointer-events: none;">
                            ${filesHtml}
                        </div>
                        <button class="btn btn-primary btn-sm w-full mt-3 action-btn" data-action="request_vdr" data-id="${deal.id}" style="width: 100%; margin-top: 12px; background: var(--inv-accent);">Request Vault Access</button>
                    </div>
                `;
            }
        }

        let activityHtml = '';
        if (deal.crmActivity && deal.crmActivity.length > 0) {
            let timelineItems = '';
            deal.crmActivity.forEach(act => {
                timelineItems += `
                    <div style="display: flex; gap: 10px; font-size: 0.75rem; margin-bottom: 12px;">
                        <span style="color: var(--inv-premium);">${this.getIcon('INFO')}</span>
                        <div style="flex: 1;">
                            <div style="font-weight: 500; color: var(--inv-text-primary);">${act.event}</div>
                            <div style="color: var(--inv-text-secondary); font-size: 0.65rem; margin-top: 2px;">${act.user} • ${act.date}</div>
                        </div>
                    </div>
                `;
            });
            activityHtml = `
                <div class="panel-section" style="border-bottom: 1px solid var(--inv-divider);">
                    <div class="panel-title">Activity Timeline</div>
                    <div style="max-height: 180px; overflow-y: auto; padding-right: 4px; display:flex; flex-direction:column;">
                        ${timelineItems}
                    </div>
                </div>
            `;
        }

        // Generate stage history HTML
        let stageHistoryHtml = '';
        if (deal.stageHistory && deal.stageHistory.length > 0) {
            let steps = deal.stageHistory.map((step) => {
                const dotColor = step.done ? 'var(--inv-success)' : 'var(--inv-divider)';
                const borderStyle = step.done ? 'var(--inv-success)' : 'var(--inv-text-secondary)';
                const textColor = step.done ? 'var(--inv-text-primary)' : 'var(--inv-text-secondary)';
                const fontW = step.done ? 'bold' : 'normal';
                return `
                    <div style="position: relative; margin-bottom: 16px; font-size: 0.75rem; padding-left: 6px;">
                        <div style="position: absolute; left: -25px; top: 3px; width: 10px; height: 10px; border-radius: 50%; background: ${dotColor}; border: 1px solid ${borderStyle}; box-shadow: ${step.done ? '0 0 6px var(--inv-success)' : 'none'}; z-index: 5;"></div>
                        <div style="font-weight: ${fontW}; color: ${textColor}; display: flex; justify-content: space-between;">
                            <span>${step.stage}</span>
                            ${step.done ? `<span style="color: var(--inv-success); font-size: 0.65rem;">✓ Done</span>` : ''}
                        </div>
                        <div style="font-size: 0.65rem; color: var(--inv-text-secondary); margin-top: 2px;">${step.timestamp}</div>
                    </div>
                `;
            }).join('');

            stageHistoryHtml = `
                <div class="panel-section" style="border-bottom: 1px solid var(--inv-divider);">
                    <div class="panel-title">Stage History</div>
                    <div style="position: relative; padding-left: 20px; border-left: 2px solid var(--inv-divider); margin-left: 8px; margin-top: 12px; margin-bottom: 4px;">
                        ${steps}
                    </div>
                </div>
            `;
        }

        // Generate admin handoff HTML
        let handoffHtml = '';
        if (deal.adminHandoff) {
            const isUrgent = deal.adminHandoff.slaCountdown.toLowerCase().includes('stall') || deal.adminHandoff.slaCountdown.toLowerCase().includes('warning');
            const slaColor = isUrgent ? 'var(--inv-error)' : 'var(--inv-success)';
            handoffHtml = `
                <div class="panel-section" style="border-bottom: 1px solid var(--inv-divider); background: rgba(59, 130, 246, 0.02);">
                    <div class="panel-title" style="display:flex; justify-content:between; align-items:center; width: 100%;">
                        <span>Admin Coordination Handoff</span>
                        <span style="font-size: 0.6rem; background: rgba(59, 130, 246, 0.1); color: #3b82f6; padding: 1px 4px; border-radius: 2px; margin-left: auto;">OPERATIONS</span>
                    </div>
                    <div style="font-size: 0.75rem; display: flex; flex-direction: column; gap: 8px; margin-top: 10px;">
                        <div class="flex justify-between">
                            <span class="text-muted">Assigned Coordinator:</span>
                            <span style="font-weight: 600; color: var(--inv-text-primary);">${deal.adminHandoff.assignedAdmin}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-muted">SLA Status:</span>
                            <span style="font-weight: 600; color: ${slaColor};">${deal.adminHandoff.slaCountdown}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-muted">Operational State:</span>
                            <span style="font-weight: 600; color: var(--inv-premium);">${deal.adminHandoff.status}</span>
                        </div>
                        <button class="btn btn-outline btn-sm nudge-coordinator-btn" data-id="${deal.id}" style="width: 100%; margin-top: 8px; justify-content: center; font-size: 0.7rem; border-color: var(--inv-divider); color: var(--inv-text-primary);">
                            💬 Nudge Coordinator
                        </button>
                    </div>
                </div>
            `;
        }

        // Generate diligence checklist HTML
        let diligenceChecklistHtml = '';
        if (deal.diligenceMetrics) {
            const met = deal.diligenceMetrics;
            diligenceChecklistHtml = `
                <div class="panel-section" style="border-bottom: 1px solid var(--inv-divider);">
                    <div class="panel-title">Diligence Audit checklist</div>
                    <div style="font-size: 0.75rem; display: flex; flex-direction: column; gap: 8px; margin-top: 10px;">
                        <div class="flex justify-between items-center" style="background: rgba(94, 143, 99, 0.05); padding: 8px; border-radius: 4px; border: 1px solid rgba(94, 143, 99, 0.2);">
                            <span style="font-weight: 500; color: var(--inv-success);">Review Completion Status:</span>
                            <span style="font-weight: bold; color: var(--inv-success);">${met.completedReviews} of ${met.totalExpected || 3} Files Approved</span>
                        </div>
                        
                        ${met.missingFiles && met.missingFiles.length > 0 ? `
                            <div style="background: rgba(239, 68, 68, 0.03); border: 1px solid rgba(239, 68, 68, 0.15); border-radius: 4px; padding: 8px;">
                                <div style="font-weight: 600; color: var(--inv-error); font-size: 0.68rem; text-transform: uppercase; margin-bottom: 4px; display:flex; align-items:center; gap:4px;">
                                    <span>⚠️</span> Missing Required Documents (${met.missingFiles.length})
                                </div>
                                <ul style="margin: 0; padding-left: 14px; color: var(--inv-text-secondary); display:flex; flex-direction:column; gap:2px;">
                                    ${met.missingFiles.map(file => `<li>${file}</li>`).join('')}
                                </ul>
                            </div>
                        ` : ''}

                        ${met.staleDocs && met.staleDocs.length > 0 ? `
                            <div style="background: rgba(245, 158, 11, 0.03); border: 1px solid rgba(245, 158, 11, 0.15); border-radius: 4px; padding: 8px;">
                                <div style="font-weight: 600; color: var(--inv-warning); font-size: 0.68rem; text-transform: uppercase; margin-bottom: 4px; display:flex; align-items:center; gap:4px;">
                                    <span>⏳</span> Stale Documents Check (${met.staleDocs.length})
                                </div>
                                <ul style="margin: 0; padding-left: 14px; color: var(--inv-text-secondary); display:flex; flex-direction:column; gap:2px;">
                                    ${met.staleDocs.map(file => `<li style="word-break: break-all;">${file}</li>`).join('')}
                                </ul>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;
        }

        // Generate conviction matrix HTML
        const score = deal.convictionScore || 0;
        const convictionScoreHtml = `
            <div class="panel-section" style="border-bottom: 1px solid var(--inv-divider);">
                <div class="panel-title">Conviction Level</div>
                <div style="margin-top: 10px;">
                    <div class="flex justify-between items-center mb-2" style="font-size: 0.75rem;">
                        <span class="text-muted">My Conviction:</span>
                        <span style="font-weight: bold; color: var(--inv-premium); font-size: 0.85rem;">★ ${score}/10</span>
                    </div>
                    <div style="display: flex; gap: 4px; justify-content: space-between;">
                        ${[2, 4, 6, 8, 10].map(s => {
                            const isSel = score === s;
                            const bg = isSel ? 'var(--brand-primary-soft)' : 'transparent';
                            const text = isSel ? 'var(--inv-accent)' : 'var(--inv-text-primary)';
                            const border = isSel ? 'var(--inv-accent)' : 'var(--inv-divider)';
                            return `
                                <button class="btn btn-outline btn-sm conviction-btn" 
                                        data-id="${deal.id}" 
                                        data-score="${s}" 
                                        style="flex: 1; padding: 6px 0; border-color: ${border}; background: ${bg}; color: ${text}; font-weight: ${isSel ? 'bold' : 'normal'}; min-width: 0;">
                                    ${s}
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
        `;

        return `
            <div class="rail-header">
                <div class="live-dot" style="${['discover','watchlist'].includes(deal.status) ? '' : 'background:var(--inv-success); box-shadow:0 0 8px var(--inv-success)'}"></div> 
                ${['discover','watchlist'].includes(deal.status) ? 'Selected for review' : 'Active Deal Tracker'}
            </div>
            
            <div class="panel-section" style="background: rgba(255,255,255,0.02);">
                <div class="flex justify-between items-start mb-2"><h2 style="font-size: 1.25rem; font-weight: 600;">${deal.name}</h2><span style="color: var(--inv-premium); font-size: 0.75rem; font-weight: 600;">${deal.match}% Match</span></div>
                <div class="text-xs text-muted mb-4">${deal.sector} • ${deal.stage} • ${deal.location}</div>
                ${deal.status === 'watchlist' ? `<button class="btn btn-primary btn-sm w-full action-btn" data-action="request_intro" data-id="${deal.id}" style="width: 100%;">Express Interest to Advance</button>` : ''}
            </div>

            <div class="panel-section">
                <div class="panel-title">Raise & Traction</div>
                <div class="data-row flex justify-between"><span class="text-muted text-sm">Instrument</span><span class="font-medium text-sm">${deal.ask.includes('SAFE') ? 'SAFE' : 'Priced Equity'}</span></div>
                <div class="data-row flex justify-between mt-2"><span class="text-muted text-sm">Revenue</span><span class="font-medium text-sm text-success" style="color: var(--inv-success);">${deal.revenue} (${deal.growth})</span></div>
                <div class="data-row flex justify-between mt-2"><span class="text-muted text-sm">Business Model</span><span class="font-medium text-sm">${deal.businessModel || 'N/A'}</span></div>
                <div class="data-row flex justify-between mt-2"><span class="text-muted text-sm">Validation State</span><span class="font-medium text-sm">${deal.pilots || 'N/A'}</span></div>
            </div>

            ${convictionScoreHtml}

            ${vdrHtml}

            ${diligenceChecklistHtml}

            ${stageHistoryHtml}

            ${handoffHtml}

            ${activityHtml}

            <div class="panel-section" style="border-bottom: none; flex: 1; display: flex; flex-direction: column;">
                <div class="flex justify-between items-center mb-3">
                    <div class="panel-title" style="margin: 0;">Private Notes</div>
                    <div style="background: var(--inv-surface-2); padding: 2px; border-radius: 4px; display: flex;"><span style="font-size: 0.65rem; padding: 2px 8px; background: var(--inv-surface); border-radius: 2px;">Firm</span><span style="font-size: 0.65rem; padding: 2px 8px; color: var(--inv-text-secondary);">Private</span></div>
                </div>
                <textarea id="memoTextarea" placeholder="Type internal memo... Use #tags to categorize." style="flex: 1; min-height: 100px; width: 100%; padding: 12px; background: var(--inv-bg); border: 1px solid var(--inv-divider); border-radius: 6px; color: var(--inv-text-primary); resize: none; font-size: 0.875rem; margin-bottom: 12px;">${deal.internalNotes || ''}</textarea>
                <div class="flex gap-2">
                    <span class="mandate-chip" onclick="const tx = document.getElementById('memoTextarea'); if (tx) { tx.value += ' #high-conviction'; }">+ Add Tag</span>
                    <button class="btn btn-outline btn-sm" id="saveMemoBtn" data-id="${deal.id}" style="margin-left: auto;">Save Note</button>
                </div>
            </div>
        `;
    }

    attachDiscoverListeners() {
        const scroller = document.getElementById('feedScroller');
        if (scroller) {
            let scrollTimeout;
            scroller.addEventListener('scroll', () => {
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => {
                    let closest = null, minDistance = Infinity;
                    document.querySelectorAll('.startup-snap-card').forEach(card => {
                        const dist = Math.abs(card.getBoundingClientRect().top);
                        if (dist < minDistance) { minDistance = dist; closest = card.dataset.id; }
                    });
                    if (closest && closest !== this.state.selectedDealId) {
                        this.state.selectedDealId = closest;
                        this.render();
                    }
                }, 100);
            });
        }

        // Custom Sort dropdown toggle listener
        const sortDropdownBtn = document.getElementById('discoverSortDropdownBtn');
        const sortDropdownMenu = document.getElementById('discoverSortDropdownMenu');
        if (sortDropdownBtn && sortDropdownMenu) {
            sortDropdownBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                sortDropdownMenu.classList.toggle('active');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!sortDropdownBtn.contains(e.target) && !sortDropdownMenu.contains(e.target)) {
                    sortDropdownMenu.classList.remove('active');
                }
            });

            // Handle sorting option clicks
            sortDropdownMenu.querySelectorAll('.dropdown-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const value = item.dataset.value;
                    this.state.sortOrder = value;
                    sortDropdownMenu.classList.remove('active');
                    
                    // Reset selected card to first item after sorting
                    const sortedDeals = this.getDealsForTab('discover');
                    let deals = sortedDeals.filter(d => {
                        if (this.state.filters.sector !== 'All' && d.sector !== this.state.filters.sector) return false;
                        if (this.state.filters.stage !== 'All' && d.stage !== this.state.filters.stage) return false;
                        if (this.state.filters.revenue !== 'All') {
                            const rev = d.revenue.toLowerCase();
                            if (this.state.filters.revenue === 'mvp') {
                                if (rev.includes('arr') || (rev.includes('mrr') && parseInt(rev.replace(/\D/g, '')) > 5)) return false;
                            } else if (this.state.filters.revenue === 'growth') {
                                if (!rev.includes('mrr') || parseInt(rev.replace(/\D/g, '')) < 10 || parseInt(rev.replace(/\D/g, '')) > 50) return false;
                            } else if (this.state.filters.revenue === 'scale') {
                                if (rev.includes('arr')) {} else if (rev.includes('mrr')) {
                                    if (parseInt(rev.replace(/\D/g, '')) < 50) return false;
                                } else return false;
                            }
                        }
                        if (this.state.filters.checkSize !== 'All') {
                            const ask = d.ask.toLowerCase();
                            const askVal = parseFloat(ask.replace(/[^0-9.]/g, ''));
                            if (this.state.filters.checkSize === 'small') {
                                if (askVal >= 2.0) return false;
                            } else if (this.state.filters.checkSize === 'large') {
                                if (askVal < 2.0) return false;
                            }
                        }
                        if (this.state.filters.readiness !== 'All') {
                            if (this.state.filters.readiness === 'unlocked' && d.vaultState !== 'unlocked') return false;
                            if (this.state.filters.readiness === 'audited' && d.verification !== 'Fully Audited') return false;
                        }
                        return true;
                    });
                    
                    if (value === 'best_match') {
                        deals.sort((a, b) => b.match - a.match);
                    } else if (value === 'conviction') {
                        deals.sort((a, b) => (b.convictionScore || 0) - (a.convictionScore || 0));
                    } else if (value === 'ask_low') {
                        const getAskVal = (d) => parseFloat(d.ask.replace(/[^0-9.]/g, '')) || 0;
                        deals.sort((a, b) => getAskVal(a) - getAskVal(b));
                    } else if (value === 'ask_high') {
                        const getAskVal = (d) => parseFloat(d.ask.replace(/[^0-9.]/g, '')) || 0;
                        deals.sort((a, b) => getAskVal(b) - getAskVal(a));
                    } else if (value === 'growth') {
                        const getGrowthVal = (d) => parseFloat(d.growth.replace(/[^0-9.]/g, '')) || 0;
                        deals.sort((a, b) => getGrowthVal(b) - getGrowthVal(a));
                    }

                    if (deals.length > 0) {
                        this.state.selectedDealId = deals[0].id;
                    } else {
                        this.state.selectedDealId = null;
                    }

                    this.saveStateToLocalStorage();
                    this.render();
                });
            });
        }

        // Interactive video player handlers (supports both uploaded <video> assets and interactive 9:16 pitch reel playback)
        document.querySelectorAll('.video-section').forEach(sec => {
            const video = sec.querySelector('.pitch-video-element');
            const playBtn = sec.querySelector('.play-btn-overlay');
            const videoControls = sec.querySelector('.video-controls-overlay');
            const thumbnail = sec.querySelector('.video-thumbnail');
            const progressFill = sec.querySelector('.video-progress-fill');
            const timeDisplay = sec.querySelector('.video-time-display');
            const card = sec.closest('.startup-snap-card');
            const watchBadge = card ? card.querySelector('.watch-progress-badge') : null;
            const dealId = sec.dataset.id;
            const totalDuration = parseInt(sec.dataset.duration || '45', 10);
            let simTime = 0;
            let simTimer = null;

            const formatTime = (t) => {
                const m = Math.floor(t / 60);
                const s = Math.floor(t % 60).toString().padStart(2, '0');
                return `${m}:${s}`;
            };

            const updateSimProgress = () => {
                const pct = Math.min(100, (simTime / totalDuration) * 100);
                if (progressFill) progressFill.style.width = `${pct}%`;
                if (timeDisplay) timeDisplay.textContent = `${formatTime(simTime)} / ${formatTime(totalDuration)}`;
                const deal = this.state.deals.find(d => d.id === dealId);
                if (deal) {
                    const secInt = Math.round(simTime);
                    const pctInt = Math.round(pct);
                    deal.videoStats = pctInt >= 100 ? 'Watched full (100%)' : `Watched ${secInt}s (${pctInt}%)`;
                    if (watchBadge) watchBadge.textContent = `📺 ${deal.videoStats}`;
                }
            };

            const stopSim = () => {
                if (simTimer) {
                    clearInterval(simTimer);
                    simTimer = null;
                }
                if (playBtn) playBtn.style.display = 'flex';
            };
            sec._stopSim = stopSim;

            sec.addEventListener('click', (e) => {
                e.stopPropagation();

                const progressContainer = e.target.closest('.video-progress-bar-container');
                if (progressContainer) {
                    const rect = progressContainer.getBoundingClientRect();
                    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                    if (video && video.duration) {
                        video.currentTime = pct * video.duration;
                    } else {
                        simTime = pct * totalDuration;
                        updateSimProgress();
                    }
                    return;
                }

                if (!video) {
                    if (simTimer) {
                        stopSim();
                        this.saveStateToLocalStorage();
                    } else {
                        document.querySelectorAll('.video-section').forEach(other => {
                            if (other !== sec && typeof other._stopSim === 'function') other._stopSim();
                        });
                        if (playBtn) playBtn.style.display = 'none';
                        if (simTime >= totalDuration) simTime = 0;
                        simTimer = setInterval(() => {
                            simTime += 0.5;
                            if (simTime >= totalDuration) {
                                simTime = totalDuration;
                                updateSimProgress();
                                stopSim();
                                this.saveStateToLocalStorage();
                            } else {
                                updateSimProgress();
                            }
                        }, 500);
                    }
                    return;
                }

                if (video.paused) {
                    // Pause other videos
                    document.querySelectorAll('.pitch-video-element').forEach(v => {
                        if (v !== video && !v.paused) {
                            v.pause();
                            const pBtn = v.closest('.video-section')?.querySelector('.play-btn-overlay');
                            if (pBtn) pBtn.style.display = 'flex';
                        }
                    });

                    video.style.display = 'block';
                    if (thumbnail) thumbnail.style.display = 'none';
                    if (playBtn) playBtn.style.display = 'none';
                    if (videoControls) videoControls.style.display = 'flex';
                    const playPromise = video.play();
                    if (playPromise && typeof playPromise.catch === 'function') {
                        playPromise.catch(() => {
                            if (playBtn) playBtn.style.display = 'flex';
                            if (thumbnail) thumbnail.style.display = 'block';
                        });
                    }
                } else {
                    video.pause();
                    if (playBtn) playBtn.style.display = 'flex';
                }
            });

            if (video) {
                video.addEventListener('timeupdate', () => {
                    const progressBar = sec.querySelector('.video-progress-fill');
                    const timeDisplay = sec.querySelector('.video-time-display');
                    
                    if (video.duration) {
                        const pct = (video.currentTime / video.duration) * 100;
                        if (progressBar) progressBar.style.width = `${pct}%`;
                        
                        const formatTime = (time) => {
                            const m = Math.floor(time / 60);
                            const s = Math.floor(time % 60).toString().padStart(2, '0');
                            return `${m}:${s}`;
                        };
                        if (timeDisplay) timeDisplay.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
                        
                        const dealId = sec.dataset.id;
                        const deal = this.state.deals.find(d => d.id === dealId);
                        if (deal) {
                            const watchSec = Math.round(video.currentTime);
                            const watchPct = Math.round(pct);
                            deal.videoStats = `Watched ${watchSec}s (${watchPct}%)`;
                            
                            const card = sec.closest('.startup-card-inner');
                            if (card) {
                                const watchBadge = card.querySelector('.watch-progress-badge');
                                if (watchBadge) {
                                    watchBadge.textContent = `📺 Watched ${watchSec}s (${watchPct}%)`;
                                }
                            }
                        }
                    }
                });

                video.addEventListener('pause', () => {
                    playBtn.style.display = 'flex';
                    this.saveStateToLocalStorage();
                });

                video.addEventListener('ended', () => {
                    const dealId = sec.dataset.id;
                    const deal = this.state.deals.find(d => d.id === dealId);
                    if (deal) {
                        deal.videoStats = "Watched full (100%)";
                        const card = sec.closest('.startup-card-inner');
                        if (card) {
                            const watchBadge = card.querySelector('.watch-progress-badge');
                            if (watchBadge) {
                                watchBadge.textContent = `📺 Watched full (100%)`;
                            }
                        }
                    }
                    playBtn.style.display = 'flex';
                    this.saveStateToLocalStorage();
                });
            }
        });

        this.attachListListeners();
    }

        attachListListeners() {
        // Handle whole-card clicks for drilldown/selection
        document.querySelectorAll('.wl-row, .kanban-card, .startup-card-inner').forEach(el => {
            el.addEventListener('click', (e) => {
                if (e.target.closest('.action-btn')) return; // let the action btn handler take it
                if (e.target.closest('.match-drilldown-trigger')) return; // drilldown trigger
                
                const id = el.closest('[data-id]') ? el.closest('[data-id]').dataset.id : null;
                if (id) {
                    this.state.selectedDealId = id;
                    this.saveStateToLocalStorage();
                    this.render();
                }
            });
        });

        // Handle specific action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation(); // prevent bubbling to card
                
                const action = btn.dataset.action;
                const filter = btn.dataset.filter;
                
                if (action === 'wl-filter') {
                    this.state.watchlistFilter = filter;
                    this.saveStateToLocalStorage();
                    this.render();
                    return;
                }

                const id = btn.dataset.id;
                const deal = this.state.deals.find(d => d.id === id);
                if (!deal) return;

                if (action === 'watchlist') {
                    deal.status = 'watchlist';
                    deal.crmActivity.unshift({ event: "Added to Shortlist", user: "Jane Sterling (Investor)", date: "Just now" });
                    deal.reason = 'Shortlisted for mandate review';
                    deal.lastTouch = 'Shortlisted just now';
                    this.showToast(`${deal.name} added to shortlist/watchlist.`);
                    this.logTelemetry('DEAL_SHORTLISTED', { dealId: id, name: deal.name });
                } else if (action === 'request_intro') {
                    deal.status = 'interest_sent';
                    deal.updates.unshift('Interest sent just now');
                    deal.crmActivity.unshift({ event: "Interest Expressed / Intro Requested", user: "Jane Sterling (Investor)", date: "Just now" });
                    if (deal.tenantId) {
                        apiRequest('/api/investor/interest', { method: 'POST', body: { tenantId: deal.tenantId, action: 'request_intro' } });
                        this.recordInvestorInterestLocally(deal, 'request_intro');
                    }
                    this.showToast(`Introduction request sent for ${deal.name}.`);
                    this.logTelemetry('DEAL_STAGE_PROMOTED', { dealId: id, name: deal.name, targetStage: 'interest_sent' });
                } else if (action === 'pass') {
                    deal.status = 'passed';
                    deal.crmActivity.unshift({ event: "Passed on deal", user: "Jane Sterling (Investor)", date: "Just now" });
                    this.showToast(`${deal.name} archived/passed.`);
                    this.logTelemetry('DEAL_ARCHIVED', { dealId: id, name: deal.name });
                } else if (action === 'request_vdr') {
                    deal.vaultState = 'requested';
                    deal.updates.unshift('VDR access requested');
                    deal.crmActivity.unshift({ event: "Requested VDR access", user: "Jane Sterling (Investor)", date: "Just now" });
                    if (deal.tenantId) {
                        apiRequest('/api/investor/interest', { method: 'POST', body: { tenantId: deal.tenantId, action: 'request_vdr' } });
                        this.recordInvestorInterestLocally(deal, 'request_vdr');
                    }
                    this.showToast(`Diligence vault access requested from ${deal.founder}.`, 'warning');
                    this.logTelemetry('VDR_ACCESS_REQUESTED', { dealId: id, name: deal.name, founder: deal.founder });
                } else if (action === 'nudge-vdr') {
                    deal.crmActivity.unshift({ event: "Nudge sent for VDR access", user: "Jane Sterling (Investor)", date: "Just now" });
                    this.showToast(`System nudge sent to ${deal.founder} for document verification.`, 'warning');
                    this.logTelemetry('VDR_NUDGE_SENT', { dealId: id, name: deal.name });
                } else if (action === 'open_vdr') {
                    this.showToast(`Opening VDR Document Room for ${deal.name}.`);
                    deal.status = 'diligence';
                    this.state.selectedDealId = deal.id;
                    this.state.activeTab = 'vdr';
                    this.logTelemetry('VDR_ROOM_OPENED', { dealId: id, name: deal.name });
                } else if (action === 'ping-founder') {
                    this.showToast(`Ping sent to ${deal.name} founder.`);
                } else if (action === 'schedule-intro') {
                    this.showToast(`Scheduling intro with ${deal.name}.`);
                } else if (action === 'issue-term-sheet') {
                    this.showToast(`Term sheet drafted for ${deal.name}.`);
                }

                if (this.state.activeTab === 'discover' && (action === 'pass' || action === 'request_intro' || action === 'watchlist')) {
                    const remaining = this.getDealsForTab('discover');
                    this.state.selectedDealId = remaining.length > 0 ? remaining[0].id : null;
                }

                this.saveStateToLocalStorage();
                this.render();
                if (this.closeMobileNav) this.closeMobileNav();
            });
        });
    }
 
    showToast(message, type = 'success') {
        this.logTelemetry('TOAST_NOTIFICATION', { message, type });
        const toast = document.createElement('div');
        toast.style.position = 'fixed';
        toast.style.bottom = '24px';
        toast.style.right = '24px';
        toast.style.background = type === 'success' ? 'var(--inv-success)' : 'var(--inv-warning)';
        toast.style.color = '#fff';
        toast.style.padding = '12px 24px';
        toast.style.borderRadius = '6px';
        toast.style.fontSize = '0.875rem';
        toast.style.fontWeight = '600';
        toast.style.boxShadow = '0 10px 24px rgba(0,0,0,0.3)';
        toast.style.zIndex = '1000';
        toast.style.display = 'flex';
        toast.style.alignItems = 'center';
        toast.style.gap = '8px';
        const iconSpan = document.createElement('span');
        iconSpan.textContent = type === 'success' ? '✓' : 'ℹ';
        const textSpan = document.createElement('span');
        textSpan.textContent = String(message ?? '');
        toast.appendChild(iconSpan);
        toast.appendChild(textSpan);
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.5s ease';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

    attachMeetingsListeners() {
        // 1. Meeting selection handler
        document.querySelectorAll('.meeting-list-card').forEach(card => {
            card.addEventListener('click', () => {
                this.state.selectedMeetingId = card.dataset.id;
                this.saveStateToLocalStorage();
                this.render();
            });
        });

        // 2. Search filter handler with focus protection
        const searchInput = document.getElementById('meetingsSearchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.state.meetingsSearch = e.target.value;
                this.saveStateToLocalStorage();
                
                const cursorPosition = e.target.selectionStart;
                this.render();
                
                const newSearchInput = document.getElementById('meetingsSearchInput');
                if (newSearchInput) {
                    newSearchInput.focus();
                    newSearchInput.setSelectionRange(cursorPosition, cursorPosition);
                }
            });
        }

        // 3. Tab filter buttons
        document.querySelectorAll('.meetings-filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.state.meetingsFilter = btn.dataset.filter;
                this.saveStateToLocalStorage();
                this.render();
            });
        });

        // 4. Calendar Sync Status interactions
        const reconnectBtn = document.querySelector('.reconnect-calendar-btn');
        if (reconnectBtn) {
            reconnectBtn.addEventListener('click', () => {
                this.state.calendarSyncStatus = 'loading';
                this.saveStateToLocalStorage();
                this.render();
                
                setTimeout(() => {
                    this.state.calendarSyncStatus = 'synced';
                    this.saveStateToLocalStorage();
                    this.showToast('Calendar connection established successfully!');
                    this.render();
                }, 1500);
            });
        }

        const disconnectBtn = document.querySelector('.disconnect-calendar-btn');
        if (disconnectBtn) {
            disconnectBtn.addEventListener('click', () => {
                this.state.calendarSyncStatus = 'error';
                this.saveStateToLocalStorage();
                this.showToast('Calendar connection disconnected for QA testing.', 'info');
                this.render();
            });
        }

        // 5. Prep Checklist Items toggling
        document.querySelectorAll('.prep-checklist-item').forEach(item => {
            item.addEventListener('click', (e) => {
                // Prevent double execution if clicking the checkbox input directly
                if (e.target.tagName === 'INPUT') return;
                
                const meetingId = item.dataset.meetingId;
                const idx = parseInt(item.dataset.idx);
                const m = this.state.meetings.find(x => x.id === meetingId);
                if (m && m.prepChecklist && m.prepChecklist[idx]) {
                    const task = m.prepChecklist[idx];
                    task.done = !task.done;
                    this.saveStateToLocalStorage();
                    this.showToast(`Checked: "${task.task}"`);
                    this.render();
                }
            });
            
            // If clicking directly on checkbox input
            const checkbox = item.querySelector('input[type="checkbox"]');
            if (checkbox) {
                checkbox.addEventListener('change', (e) => {
                    const meetingId = item.dataset.meetingId;
                    const idx = parseInt(item.dataset.idx);
                    const m = this.state.meetings.find(x => x.id === meetingId);
                    if (m && m.prepChecklist && m.prepChecklist[idx]) {
                        const task = m.prepChecklist[idx];
                        task.done = checkbox.checked;
                        this.saveStateToLocalStorage();
                        this.showToast(`Checked: "${task.task}"`);
                        this.render();
                    }
                });
            }
        });

        // 6. Live Notes textarea auto-saving simulation
        const notesArea = document.getElementById('meetingLiveNotesArea');
        if (notesArea) {
            let saveTimeout;
            notesArea.addEventListener('input', (e) => {
                const meetingId = notesArea.dataset.meetingId;
                const m = this.state.meetings.find(x => x.id === meetingId);
                if (m) {
                    m.notes = e.target.value;
                    this.saveStateToLocalStorage();

                    // Update UI indicator to "Saving..."
                    const dot = document.getElementById('notesIndicatorDot');
                    const text = document.getElementById('notesIndicatorText');
                    if (dot && text) {
                        dot.style.background = 'var(--inv-warning)';
                        text.textContent = 'Saving...';
                    }

                    clearTimeout(saveTimeout);
                    saveTimeout = setTimeout(() => {
                        const savedDot = document.getElementById('notesIndicatorDot');
                        const savedText = document.getElementById('notesIndicatorText');
                        if (savedDot && savedText) {
                            savedDot.style.background = 'var(--inv-success)';
                            savedText.textContent = '✓ Autosaved';
                        }
                    }, 800);
                }
            });
        }

        // 7. Live Notes template selector
        const templateSelector = document.getElementById('meetingTemplateSelector');
        if (templateSelector) {
            templateSelector.addEventListener('change', (e) => {
                const meetingId = templateSelector.dataset.meetingId;
                const value = e.target.value;
                const m = this.state.meetings.find(x => x.id === meetingId);
                if (m) {
                    let notes = '';
                    if (value === 'default') {
                        notes = m.notesTemplate || 'Objective: Assess preparation items.\n\nNotes:\n- \n';
                    } else if (value === 'tech') {
                        notes = 'Objective: Assess Sentinel-2 resolution limits and cloud mask algorithms.\n\nKey findings:\n- Spatial resolution parameters:\n- Technical debt / patents:\n- Go-to-market plan:\n\nNext steps:\n';
                    } else if (value === 'gtm') {
                        notes = 'Objective: Assess go-to-market and sales velocity.\n\nMetrics:\n- ARR/MRR scaling:\n- ACV / expansion dynamics:\n- Customer churn rate:\n\nConviction:\n';
                    } else if (value === 'blank') {
                        notes = '';
                    }

                    m.notes = notes;
                    this.saveStateToLocalStorage();
                    this.showToast('Meeting notes template loaded successfully.');
                    this.render();
                }
            });
        }

        // 8. Conviction score Capture & Update
        const convictionSlider = document.getElementById('postConvictionSlider');
        const convictionDisplay = document.getElementById('convictionSliderDisplay');
        if (convictionSlider && convictionDisplay) {
            convictionSlider.addEventListener('input', (e) => {
                convictionDisplay.textContent = `${e.target.value}/10`;
            });
        }

        // 9. Interactive CRM Action buttons
        document.querySelectorAll('.meetings-cta-action-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                const dealId = btn.dataset.id;
                const meetingId = btn.dataset.meetingId;

                if (action === 'log-conviction') {
                    const slider = document.getElementById('postConvictionSlider');
                    const val = slider ? parseInt(slider.value) : 5;
                    
                    // Update meeting logger
                    const currentMeeting = this.state.meetings.find(x => x.id === meetingId);
                    if (currentMeeting) {
                        currentMeeting.convictionLog = val;
                    }

                    // Update main deals collection if linked
                    const deal = this.state.deals.find(d => d.id === dealId);
                    if (deal) {
                        deal.convictionScore = val;
                        deal.crmActivity.unshift({
                            event: `Logged conviction score at ${val}/10`,
                            user: 'Jane Sterling (Partner)',
                            date: 'Today'
                        });
                    }

                    this.saveStateToLocalStorage();
                    this.showToast(`Logged conviction rating: ${val}/10 successfully.`);
                    this.render();
                } 
                else if (action === 'request_intro') {
                    const deal = this.state.deals.find(d => d.id === dealId);
                    if (deal) {
                        deal.status = 'interest_sent';
                        deal.crmActivity.unshift({
                            event: 'Expressed interest (Request Intro)',
                            user: 'Jane Sterling (Partner)',
                            date: 'Today'
                        });
                        this.saveStateToLocalStorage();
                        this.showToast(`Interest request sent to ${deal.name}.`);
                        this.render();
                    }
                } 
                else if (action === 'request_vdr') {
                    const deal = this.state.deals.find(d => d.id === dealId);
                    if (deal) {
                        deal.vaultState = 'requested';
                        deal.crmActivity.unshift({
                            event: 'Requested VDR Access keys',
                            user: 'Jane Sterling (Partner)',
                            date: 'Today'
                        });
                        this.saveStateToLocalStorage();
                        this.showToast(`Requested VDR Access for ${deal.name}.`);
                        this.render();
                    }
                } 
                else if (action === 'pass') {
                    const deal = this.state.deals.find(d => d.id === dealId);
                    if (deal) {
                        deal.status = 'pass';
                        deal.crmActivity.unshift({
                            event: 'Passed on opportunity',
                            user: 'Jane Sterling (Partner)',
                            date: 'Today'
                        });
                        this.saveStateToLocalStorage();
                        this.showToast(`Opportunity marked as Passed.`);
                        this.render();
                    }
                } 
                else if (action === 'follow-up-meeting') {
                    // Create a follow-up meeting scheduled 7 days in the future
                    const parentMeeting = this.state.meetings.find(x => x.dealId === dealId) || {};
                    const followUpId = 'm_' + Date.now();
                    const newMeeting = {
                        id: followUpId,
                        startupName: parentMeeting.startupName || 'Follow-up Startup',
                        dealId: dealId,
                        title: 'Follow-up Diligence Synch',
                        time: 'June 10, 10:00 AM PST',
                        timestamp: '2026-06-10T10:00:00',
                        duration: '30m',
                        platform: 'Zoom',
                        platformUrl: 'https://zoom.us/j/9998887776',
                        status: 'confirmed',
                        attendees: {
                            founder: parentMeeting.attendees ? parentMeeting.attendees.founder : 'Founder',
                            partner: 'Jane Sterling (Lead Partner)',
                            coordinator: 'Mike Operations (Admin Coordinator)'
                        },
                        objective: 'Deep dive into secondary audit model findings, address team context challenges.',
                        teamContext: 'Further clarification required post-first call.',
                        prepChecklist: [
                            { task: 'Check cap table allocation details', done: false },
                            { task: 'Prepare secondary Term Sheet conditions', done: false }
                        ],
                        previousInteractions: 'First call completed today. Logged follow-up meeting.',
                        linkedDiligence: parentMeeting.linkedDiligence || {
                            completedReviewsCount: 1,
                            missingFilesCount: 0,
                            staleDocsCount: 0,
                            vdrState: 'unlocked'
                        },
                        notes: '',
                        notesTemplate: 'Objective: Follow up on diligence findings.\n\nDiligence verification:\n\nDraft Terms:\n',
                        convictionLog: null
                    };

                    this.state.meetings.push(newMeeting);
                    this.state.selectedMeetingId = followUpId;
                    this.state.meetingsFilter = 'upcoming';
                    
                    const deal = this.state.deals.find(d => d.id === dealId);
                    if (deal) {
                        deal.crmActivity.unshift({
                            event: 'Scheduled follow-up diligence meeting',
                            user: 'Jane Sterling (Partner)',
                            date: 'Today'
                        });
                    }

                    this.saveStateToLocalStorage();
                    this.showToast('Follow-up meeting scheduled & added to queue.');
                    this.render();
                }
               
                if (action === 'reschedule-meeting') {
                    const currentMeeting = this.state.meetings.find(x => x.id === meetingId);
                    if (currentMeeting) {
                        currentMeeting.status = 'rescheduled';
                        currentMeeting.time = 'June 12, 10:00 AM PST';
                        
                        const deal = this.state.deals.find(d => d.id === currentMeeting.dealId);
                        if (deal) {
                            deal.crmActivity.unshift({
                                event: 'Rescheduled meeting to June 12',
                                user: 'Jane Sterling (Partner)',
                                date: 'Today'
                            });
                        }

                        this.saveStateToLocalStorage();
                        this.showToast('Rescheduled meeting to June 12. Notification sent.');
                        this.render();
                    }
                } 
                else if (action === 'view-profile') {
                    this.state.activeTab = 'discover';
                    this.state.selectedDealId = dealId;
                    this.saveStateToLocalStorage();
                    this.render();
                } 
                else if (action === 'open-diligence') {
                    this.state.activeTab = 'discover';
                    this.state.selectedDealId = dealId;
                    this.saveStateToLocalStorage();
                    this.render();
                    // Auto-toggle matching drilldown container open visually after tab load
                    setTimeout(() => {
                        const container = document.getElementById(`drilldown-${dealId}`);
                        if (container) {
                            container.style.display = 'block';
                        }
                    }, 50);
                }
                else if (action === 'request-zoom-link') {
                    const currentMeeting = this.state.meetings.find(x => x.id === meetingId);
                    if (currentMeeting) {
                        currentMeeting.status = 'confirmed';
                        currentMeeting.platformUrl = 'https://zoom.us/j/999123456';
                        this.saveStateToLocalStorage();
                        this.showToast('Zoom link generated and synced!');
                        this.render();
                    }
                }

        });
    });
}

    getInvestorProfileHtml() {
        const a = this.state.account || {};
        const p = a.profile || {};
        const fullName = a.fullName || 'Jane Sterling';
        const designation = p.designation || 'Managing Partner';
        const email = p.email || 'investor@fundingeasy.in';
        const phone = p.phone || '+91 98765 43210';
        const linkedin = p.linkedin || 'https://linkedin.com/in/janesterling';
        const cityOptions = ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Hyderabad', 'Pune', 'Chennai', 'Ahmedabad', 'Kolkata', 'Jaipur', 'Kochi', 'Chandigarh', 'Pan-India', 'Global / Cross-Border'];
        const selectedCities = Array.isArray(p.geographies) && p.geographies.length
            ? p.geographies
            : (p.geography ? cityOptions.filter(c => p.geography.includes(c)) : ['Bengaluru', 'Mumbai', 'Delhi NCR']);
        const geoSummaryText = selectedCities.length ? selectedCities.join(', ') : 'Select target cities...';
        const investorType = p.investorType || 'Institutional VC';
        const ticketSize = p.ticketSize || '₹50L – ₹5Cr';
        const bio = p.bio || 'Backing category-defining Indian FinTech, AI/ML, and HealthTech founders from Pre-Seed through Series A with active diligence and governance support.';
        const avatarHtml = a.avatarDataUrl
            ? `<img src="${a.avatarDataUrl}" alt="Profile picture" style="width:100%;height:100%;object-fit:cover;">`
            : `<span style="font-size:1.6rem;font-weight:700;color:#ffffff;">${a.initials || 'JD'}</span>`;

        return `
            <div style="padding: 64px 32px 48px; width: 100%; max-width: 1160px;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:24px;">
                    <div>
                        <h1 style="font-size:1.5rem; font-weight:700; color:var(--inv-text-primary); margin:0 0 4px 0;">Investor Profile</h1>
                        <p style="font-size:0.86rem; color:var(--inv-text-secondary); margin:0;">Manage your fund identity, photo, investment thesis, and verified credentials.</p>
                    </div>
                    <span style="display:inline-flex; align-items:center; gap:6px; padding:6px 12px; border-radius:999px; background:#ecfdf5; border:1px solid #a7f3d0; color:#065f46; font-size:0.78rem; font-weight:600;">✓ KYC Verified · Tier 1</span>
                </div>

                <div style="background:#ffffff; border:1px solid var(--inv-divider); border-radius:14px; padding:24px; margin-bottom:20px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:20px;">
                    <div style="display:flex; align-items:center; gap:18px;">
                        <div id="invProfileAvatarPreview" style="width:76px; height:76px; border-radius:16px; background:#1c4b3d; display:flex; align-items:center; justify-content:center; overflow:hidden; border:2px solid #d1dfd8; flex-shrink:0;">
                            ${avatarHtml}
                        </div>
                        <div>
                            <div id="invProfileDisplayName" style="font-size:1.05rem; font-weight:700; color:var(--inv-text-primary);">${fullName}</div>
                            <div id="invProfileDisplaySub" style="font-size:0.85rem; color:var(--inv-text-secondary); margin-top:2px;">${designation} · ${a.name || 'Acme Ventures'}</div>
                            <div style="font-size:0.76rem; color:#64748b; margin-top:4px;">PNG, JPG or WebP · Max 2 MB</div>
                        </div>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <input type="file" id="invAvatarFileInput" accept="image/png,image/jpeg,image/webp" style="display:none;">
                        <button type="button" id="changeAvatarBtn" style="padding:9px 16px; border:none; border-radius:8px; background:#1c4b3d; color:#ffffff; font-size:0.84rem; font-weight:600; cursor:pointer;">Change Photo</button>
                        <button type="button" id="removeAvatarBtn" style="padding:9px 14px; border:1px solid var(--inv-divider); border-radius:8px; background:#ffffff; color:var(--inv-text-primary); font-size:0.84rem; cursor:pointer;">Remove</button>
                    </div>
                </div>

                <form id="investorProfileForm" style="background:#ffffff; border:1px solid var(--inv-divider); border-radius:14px; padding:26px;">
                    <h2 style="font-size:1rem; font-weight:700; color:var(--inv-text-primary); margin:0 0 18px 0;">Investor &amp; Fund Details</h2>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:16px; margin-bottom:16px;">
                        <div>
                            <label for="profFullName" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">Full Name</label>
                            <input id="profFullName" type="text" value="${fullName}" style="width:100%; padding:10px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem;">
                        </div>
                        <div>
                            <label for="profDesignation" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">Designation / Title</label>
                            <input id="profDesignation" type="text" value="${designation}" style="width:100%; padding:10px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem;">
                        </div>
                        <div>
                            <label for="profFirmName" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">Fund / Firm Name</label>
                            <input id="profFirmName" type="text" value="${a.name || 'Acme Ventures'}" style="width:100%; padding:10px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem;">
                        </div>
                        <div>
                            <label for="profEmail" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">Official Email</label>
                            <input id="profEmail" type="email" value="${email}" style="width:100%; padding:10px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem;">
                        </div>
                        <div>
                            <label for="profPhone" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">Phone / WhatsApp</label>
                            <input id="profPhone" type="tel" value="${phone}" style="width:100%; padding:10px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem;">
                        </div>
                        <div>
                            <label for="profLinkedin" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">LinkedIn Profile</label>
                            <input id="profLinkedin" type="url" value="${linkedin}" style="width:100%; padding:10px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem;">
                        </div>
                        <div>
                            <label for="profInvestorType" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">Investor Category</label>
                            <select id="profInvestorType" style="width:100%; padding:10px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem; background:#fff;">
                                ${['Institutional VC', 'Family Office', 'Angel Investor', 'Syndicate Lead'].map(t => `<option value="${t}" ${investorType === t ? 'selected' : ''}>${t}</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label for="profTicketSize" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">Typical Ticket Size</label>
                            <select id="profTicketSize" style="width:100%; padding:10px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem; background:#fff;">
                                ${['₹10L – ₹50L', '₹50L – ₹5Cr', '₹5Cr – ₹25Cr', '₹25Cr+'].map(t => `<option value="${t}" ${ticketSize === t ? 'selected' : ''}>${t}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                    <div style="margin-bottom:16px; position:relative;" id="profGeoWrap">
                        <label for="profGeoDropdownBtn" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">Target Geography (Cities)</label>
                        <button type="button" id="profGeoDropdownBtn" aria-expanded="false" aria-haspopup="listbox" style="width:100%; padding:10px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem; background:#ffffff; color:var(--inv-text-primary); display:flex; align-items:center; justify-content:space-between; gap:8px; cursor:pointer; text-align:left;">
                            <span id="profGeoSummary" style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${geoSummaryText}</span>
                            <span style="font-size:0.75rem; color:var(--inv-text-secondary); flex-shrink:0;">▾</span>
                        </button>
                        <div id="profGeoDropdownMenu" style="display:none; position:absolute; left:0; right:0; top:calc(100% + 4px); background:#ffffff; border:1px solid var(--inv-divider); border-radius:10px; box-shadow:0 12px 28px rgba(15,23,42,0.12); padding:10px; z-index:120; max-height:240px; overflow-y:auto;">
                            <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:6px;">
                                ${cityOptions.map((city, idx) => `
                                    <label for="profGeoCity_${idx}" style="display:flex; align-items:center; gap:8px; padding:6px 8px; border-radius:6px; font-size:0.84rem; color:var(--inv-text-primary); cursor:pointer;">
                                        <input id="profGeoCity_${idx}" type="checkbox" class="prof-geo-checkbox" value="${city}" ${selectedCities.includes(city) ? 'checked' : ''} style="width:15px; height:15px; accent-color:#1c4b3d;">
                                        <span>${city}</span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                        <div id="profGeoChips" style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
                            ${selectedCities.map(c => `<span style="padding:3px 9px; border-radius:999px; background:#edf5f1; border:1px solid #cce0d6; color:#1c4b3d; font-size:0.75rem; font-weight:600;">${c}</span>`).join('')}
                        </div>
                    </div>
                    <div style="margin-bottom:20px;">
                        <label for="profBio" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">Investment Thesis &amp; Bio</label>
                        <textarea id="profBio" rows="3" style="width:100%; padding:10px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem; resize:vertical;">${bio}</textarea>
                    </div>
                    <div style="display:flex; justify-content:flex-end;">
                        <button type="submit" id="saveInvestorProfileBtn" style="padding:10px 22px; border:none; border-radius:8px; background:#1c4b3d; color:#ffffff; font-size:0.88rem; font-weight:600; cursor:pointer;">Save Profile</button>
                    </div>
                </form>
            </div>
        `;
    }

    attachProfileListeners() {
        const fileInput = document.getElementById('invAvatarFileInput');
        const changeBtn = document.getElementById('changeAvatarBtn');
        const removeBtn = document.getElementById('removeAvatarBtn');
        const syncAvatarDom = () => {
            const url = this.state.account.avatarDataUrl;
            const initials = this.state.account.initials || 'JD';
            const preview = document.getElementById('invProfileAvatarPreview');
            const topBtn = document.getElementById('avatarBtn');
            const railAvatar = document.getElementById('invRailAvatar');
            if (preview) preview.innerHTML = url ? `<img src="${url}" alt="Profile picture" style="width:100%;height:100%;object-fit:cover;">` : `<span style="font-size:1.6rem;font-weight:700;color:#ffffff;">${initials}</span>`;
            if (topBtn) topBtn.innerHTML = url ? `<img src="${url}" alt="Profile" style="width:100%;height:100%;object-fit:cover;">` : initials;
            if (railAvatar) railAvatar.innerHTML = url ? `<img src="${url}" alt="Profile" style="width:100%;height:100%;object-fit:cover;">` : initials;
        };

        if (changeBtn && fileInput) {
            changeBtn.addEventListener('click', () => fileInput.click());
            fileInput.addEventListener('change', (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
                    if (typeof this.showToast === 'function') this.showToast('Please select a PNG, JPG, or WebP image.', 'error');
                    return;
                }
                if (file.size > 2 * 1024 * 1024) {
                    if (typeof this.showToast === 'function') this.showToast('Profile image must be under 2 MB.', 'error');
                    return;
                }
                const reader = new FileReader();
                reader.onload = () => {
                    this.state.account.avatarDataUrl = reader.result;
                    this.saveStateToLocalStorage();
                    syncAvatarDom();
                    if (typeof this.showToast === 'function') this.showToast('Profile picture updated.', 'success');
                };
                reader.readAsDataURL(file);
            });
        }

        if (removeBtn) {
            removeBtn.addEventListener('click', () => {
                this.state.account.avatarDataUrl = null;
                this.saveStateToLocalStorage();
                syncAvatarDom();
                if (typeof this.showToast === 'function') this.showToast('Profile picture removed.', 'info');
            });
        }

        const geoBtn = document.getElementById('profGeoDropdownBtn');
        const geoMenu = document.getElementById('profGeoDropdownMenu');
        const geoWrap = document.getElementById('profGeoWrap');
        const updateGeoDisplay = () => {
            const picked = Array.from(document.querySelectorAll('.prof-geo-checkbox:checked')).map(cb => cb.value);
            const sumEl = document.getElementById('profGeoSummary');
            const chipsEl = document.getElementById('profGeoChips');
            if (sumEl) sumEl.textContent = picked.length ? picked.join(', ') : 'Select target cities...';
            if (chipsEl) chipsEl.innerHTML = picked.map(c => `<span style="padding:3px 9px; border-radius:999px; background:#edf5f1; border:1px solid #cce0d6; color:#1c4b3d; font-size:0.75rem; font-weight:600;">${c}</span>`).join('');
            return picked;
        };
        if (geoBtn && geoMenu) {
            geoBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = geoMenu.style.display === 'block';
                geoMenu.style.display = isOpen ? 'none' : 'block';
                geoBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
            });
            document.querySelectorAll('.prof-geo-checkbox').forEach(cb => {
                cb.addEventListener('change', updateGeoDisplay);
            });
            document.addEventListener('click', (e) => {
                if (geoWrap && !geoWrap.contains(e.target)) {
                    geoMenu.style.display = 'none';
                    geoBtn.setAttribute('aria-expanded', 'false');
                }
            });
        }

        const form = document.getElementById('investorProfileForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const fullName = (document.getElementById('profFullName')?.value || '').trim();
                const firmName = (document.getElementById('profFirmName')?.value || '').trim();
                if (fullName) {
                    this.state.account.fullName = fullName;
                    const parts = fullName.split(/\s+/).filter(Boolean);
                    this.state.account.initials = parts.length >= 2 ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase() : fullName.slice(0, 2).toUpperCase();
                }
                if (firmName) this.state.account.name = firmName;
                const pickedCities = Array.from(document.querySelectorAll('.prof-geo-checkbox:checked')).map(cb => cb.value);
                this.state.account.profile = {
                    designation: (document.getElementById('profDesignation')?.value || '').trim(),
                    email: (document.getElementById('profEmail')?.value || '').trim(),
                    phone: (document.getElementById('profPhone')?.value || '').trim(),
                    linkedin: (document.getElementById('profLinkedin')?.value || '').trim(),
                    investorType: document.getElementById('profInvestorType')?.value || 'Institutional VC',
                    ticketSize: document.getElementById('profTicketSize')?.value || '₹50L – ₹5Cr',
                    geographies: pickedCities,
                    geography: pickedCities.join(', '),
                    bio: (document.getElementById('profBio')?.value || '').trim()
                };
                this.saveStateToLocalStorage();
                const nameEl = document.getElementById('invAccountName');
                const ddName = document.getElementById('dropdownFullName');
                const dispName = document.getElementById('invProfileDisplayName');
                const dispSub = document.getElementById('invProfileDisplaySub');
                if (nameEl) nameEl.textContent = this.state.account.name;
                if (ddName) ddName.textContent = this.state.account.fullName;
                if (dispName) dispName.textContent = this.state.account.fullName;
                if (dispSub) dispSub.textContent = `${this.state.account.profile.designation || 'Managing Partner'} · ${this.state.account.name}`;
                syncAvatarDom();
                if (typeof this.showToast === 'function') this.showToast('Investor profile saved.', 'success');
            });
        }
    }

    getInvestorSettingsHtml() {
        const s = this.state.settings || {
            dealAlerts: true,
            weeklyDigest: true,
            vdrAlerts: true,
            meetingReminders: true,
            ndaAutoEnforce: true,
            visibility: 'Admin-Mediated Intros Only'
        };
        return `
            <div style="padding: 64px 32px 48px; width: 100%; max-width: 1160px;">
                <div style="margin-bottom:24px;">
                    <h1 style="font-size:1.5rem; font-weight:700; color:var(--inv-text-primary); margin:0 0 4px 0;">Account Settings</h1>
                    <p style="font-size:0.86rem; color:var(--inv-text-secondary); margin:0;">Configure security, deal notifications, privacy controls, and workspace preferences.</p>
                </div>

                <div style="display:grid; gap:20px;">
                    <div style="background:#ffffff; border:1px solid var(--inv-divider); border-radius:14px; padding:24px;">
                        <h2 style="font-size:1rem; font-weight:700; color:var(--inv-text-primary); margin:0 0 14px 0;">Security &amp; Authentication</h2>
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding:12px 0; border-bottom:1px solid var(--inv-divider);">
                            <div>
                                <div style="font-size:0.88rem; font-weight:600; color:var(--inv-text-primary);">Two-Factor Authentication (2FA)</div>
                                <div style="font-size:0.78rem; color:var(--inv-text-secondary);">Active on account sign-ins and VDR approvals</div>
                            </div>
                            <span style="padding:4px 10px; border-radius:999px; background:#ecfdf5; color:#065f46; font-size:0.75rem; font-weight:600;">Enabled</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding-top:14px;">
                            <div>
                                <div style="font-size:0.88rem; font-weight:600; color:var(--inv-text-primary);">Password &amp; Session Control</div>
                                <div style="font-size:0.78rem; color:var(--inv-text-secondary);">Reset your password or sign out of your current session</div>
                            </div>
                            <div style="display:flex; gap:10px;">
                                <a href="/forgot-password" data-link style="padding:8px 14px; border:1px solid var(--inv-divider); border-radius:8px; background:#ffffff; color:var(--inv-text-primary); text-decoration:none; font-size:0.82rem; font-weight:600;">Reset Password</a>
                                <button type="button" data-signout style="padding:8px 14px; border:1px solid #fecaca; border-radius:8px; background:#fef2f2; color:#991b1b; font-size:0.82rem; font-weight:600; cursor:pointer;">Sign Out</button>
                            </div>
                        </div>
                    </div>

                    <div style="background:#ffffff; border:1px solid var(--inv-divider); border-radius:14px; padding:24px;">
                        <h2 style="font-size:1rem; font-weight:700; color:var(--inv-text-primary); margin:0 0 14px 0;">Notification &amp; Digest Preferences</h2>
                        <label style="display:flex; align-items:center; justify-content:space-between; padding:10px 0; border-bottom:1px solid var(--inv-divider); cursor:pointer;">
                            <span style="font-size:0.88rem; color:var(--inv-text-primary);">New KYC-Verified Pitch Alerts</span>
                            <input type="checkbox" id="setDealAlerts" ${s.dealAlerts ? 'checked' : ''} style="width:16px;height:16px;accent-color:#1c4b3d;">
                        </label>
                        <label style="display:flex; align-items:center; justify-content:space-between; padding:10px 0; border-bottom:1px solid var(--inv-divider); cursor:pointer;">
                            <span style="font-size:0.88rem; color:var(--inv-text-primary);">Weekly Mandate Digest</span>
                            <input type="checkbox" id="setWeeklyDigest" ${s.weeklyDigest ? 'checked' : ''} style="width:16px;height:16px;accent-color:#1c4b3d;">
                        </label>
                        <label style="display:flex; align-items:center; justify-content:space-between; padding:10px 0; border-bottom:1px solid var(--inv-divider); cursor:pointer;">
                            <span style="font-size:0.88rem; color:var(--inv-text-primary);">VDR Document Access Updates</span>
                            <input type="checkbox" id="setVdrAlerts" ${s.vdrAlerts ? 'checked' : ''} style="width:16px;height:16px;accent-color:#1c4b3d;">
                        </label>
                        <label style="display:flex; align-items:center; justify-content:space-between; padding:10px 0; cursor:pointer;">
                            <span style="font-size:0.88rem; color:var(--inv-text-primary);">Scheduled Meeting Reminders</span>
                            <input type="checkbox" id="setMeetingReminders" ${s.meetingReminders ? 'checked' : ''} style="width:16px;height:16px;accent-color:#1c4b3d;">
                        </label>
                    </div>

                    <div style="background:#ffffff; border:1px solid var(--inv-divider); border-radius:14px; padding:24px;">
                        <h2 style="font-size:1rem; font-weight:700; color:var(--inv-text-primary); margin:0 0 14px 0;">Privacy &amp; Confidentiality</h2>
                        <div style="margin-bottom:14px;">
                            <label for="setVisibility" style="display:block; font-size:0.78rem; font-weight:600; color:var(--inv-text-secondary); margin-bottom:6px;">Investor Identity Visibility</label>
                            <select id="setVisibility" style="width:100%; padding:10px 12px; border:1px solid var(--inv-divider); border-radius:8px; font-size:0.88rem; background:#fff;">
                                ${['Admin-Mediated Intros Only', 'Verified Founders Only'].map(v => `<option value="${v}" ${s.visibility === v ? 'selected' : ''}>${v}</option>`).join('')}
                            </select>
                        </div>
                        <label style="display:flex; align-items:center; justify-content:space-between; padding:10px 0; cursor:pointer;">
                            <span style="font-size:0.88rem; color:var(--inv-text-primary);">Auto-Enforce Mutual NDA Before VDR Access</span>
                            <input type="checkbox" id="setNdaAutoEnforce" ${s.ndaAutoEnforce ? 'checked' : ''} style="width:16px;height:16px;accent-color:#1c4b3d;">
                        </label>
                        <div style="margin-top:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                            <div style="font-size:0.8rem; color:var(--inv-text-secondary);">
                                <a href="/privacy" data-link style="color:#1c4b3d;font-weight:600;">Privacy Policy</a> · <a href="/grievance-redressal" data-link style="color:#1c4b3d;font-weight:600;">Grievance Redressal</a>
                            </div>
                            <button type="button" id="saveInvestorSettingsBtn" style="padding:10px 22px; border:none; border-radius:8px; background:#1c4b3d; color:#ffffff; font-size:0.88rem; font-weight:600; cursor:pointer;">Save Settings</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    attachSettingsListeners() {
        const saveBtn = document.getElementById('saveInvestorSettingsBtn');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                this.state.settings = {
                    dealAlerts: Boolean(document.getElementById('setDealAlerts')?.checked),
                    weeklyDigest: Boolean(document.getElementById('setWeeklyDigest')?.checked),
                    vdrAlerts: Boolean(document.getElementById('setVdrAlerts')?.checked),
                    meetingReminders: Boolean(document.getElementById('setMeetingReminders')?.checked),
                    ndaAutoEnforce: Boolean(document.getElementById('setNdaAutoEnforce')?.checked),
                    visibility: document.getElementById('setVisibility')?.value || 'Admin-Mediated Intros Only'
                };
                this.saveStateToLocalStorage();
                if (typeof this.showToast === 'function') this.showToast('Account settings saved.', 'success');
            });
        }
    }
}
    


