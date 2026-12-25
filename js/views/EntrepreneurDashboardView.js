import AbstractView from './AbstractView.js';
import DonutChart from '../components/DonutChart.js';
import { apiRequest } from '../utils/api.js';

// SVG Icons mapping (Lucide-like replacements)
const ICONS = {
    overview: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>`,
    readiness: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,
    profile: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    pitch: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 7a2 2 0 0 0-2.45-1.45L16 7V5a2 2 0 0 0-2-2H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2l4.55 1.45A2 2 0 0 0 23 17V7z"></path></svg>`,
    documents: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`,
    pipeline: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
    meetings: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
    insights: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`,
    settings: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,
    lock: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`,
    alert: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`
};

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("Founder OS | Funding Easy");
        
        const storedKyc = (typeof localStorage !== 'undefined' ? localStorage.getItem('kycStatus') : null);
        this.state = {
            activeTab: 'overview',
            kycVerified: storedKyc === 'verified',
            published: false,
            profileState: 'Draft', // Enum: 'Draft', 'Action Required', 'Under Review', 'Private Matching', 'Live', 'Paused'

            company: {
                name: '',
                hq: '',
                tagline: '',
                sector: '',
                stage: '',
                story: '',
                usp: '',
                competition: '',
                gtm: '',
                team: []
            },
            
            financials: {
                status: '',
                mrr: '',
                burn: '',
                runway: '',
                traction: ''
            },
            
            raise: {
                target: '',
                roundType: '',
                valuation: '',
                equity: '',
                useOfFunds: '',
                narrative: ''
            },
            
            pitch: {
                videoFile: null,
                thumbnail: '',
                transcript: '',
                scriptReviewed: false
            },
            
            documents: [],
            
            pipeline: [],
            meetings: [],
            alerts: [],
            
            settingsPlan: 'Venture Growth',
            creditsIntros: 3,
            creditsVaults: 2,
            identityMasking: true,
            requireNDA: true,
            emailNotifs: true,
            smsNotifs: false,
            matchNotifs: true,
            
            selectedDealId: null,
            selectedMeetingId: null,
            previewMode: false
        };

        const tenantKey = (typeof localStorage !== 'undefined' && localStorage.getItem('userTenantId')) || 'tenant-acme';
        this.tenantId = tenantKey;
        this.storageKey = `fe_entrepreneur_state_v1_${tenantKey}`;
        this.loadPersistedState();
        this.enforceLiveGating();
    }

    isReadyToPublish() {
        return Boolean(this.state.kycVerified && this.getOpenBlockers().length === 0 && this.getReadinessScore() === 100);
    }

    isWorkspaceLive() {
        return Boolean(this.isReadyToPublish() && this.state.published);
    }

    enforceLiveGating() {
        if (this.state.kycVerified && Array.isArray(this.state.documents)) {
            const mandatoryDocs = this.state.documents.filter(d => d.type === 'Mandatory');
            if (mandatoryDocs.length === 0) {
                this.state.documents.push(
                    { id: `doc-kyc-reg-${this.tenantId}`, name: 'Business_Registration_Cert.pdf', category: 'Governance', type: 'Mandatory', status: 'Approved', size: '1.1MB', date: 'Just now', sharedWith: [] },
                    { id: `doc-kyc-ops-${this.tenantId}`, name: 'Operating_Proof_Statement.pdf', category: 'Financials', type: 'Mandatory', status: 'Approved', size: '940KB', date: 'Just now', sharedWith: [] }
                );
            }
        }
        if (!this.state.kycVerified || !this.isPitchComplete() || this.getOpenBlockers().length > 0) {
            this.state.published = false;
        }
        if (!this.isWorkspaceLive()) {
            this.state.pipeline = [];
            this.state.meetings = [];
            this.state.alerts = [];
            if (Array.isArray(this.state.documents)) {
                this.state.documents.forEach(d => { d.sharedWith = []; });
            }
        }
        this.syncLiveFeedRegistry();
    }

    syncLiveFeedRegistry() {
        try {
            if (typeof localStorage === 'undefined') return;
            const raw = localStorage.getItem('fe_live_pitches_v1');
            const list = raw ? JSON.parse(raw) : [];
            const filtered = Array.isArray(list) ? list.filter(item => item && item.tenantId !== this.tenantId) : [];

            if (this.isWorkspaceLive()) {
                const leadFounder = (Array.isArray(this.state.company?.team) && this.state.company.team[0]?.name) || 'Verified Founder';
                filtered.unshift({
                    id: `live-${this.tenantId}`,
                    tenantId: this.tenantId,
                    name: this.state.company?.name || 'Startup',
                    founder: leadFounder,
                    location: this.state.company?.hq || 'India',
                    sector: this.state.company?.sector || 'Technology',
                    stage: this.state.company?.stage || 'Seed',
                    ask: `${this.state.raise?.target || '$1.5M'} ${this.state.raise?.roundType || 'Seed'}`,
                    revenue: this.state.financials?.mrr || 'Pre-revenue',
                    match: 93,
                    kyc: 'KYC Verified',
                    thesis: this.state.company?.tagline || this.state.company?.usp || 'Verified founder pitch.',
                    evidence: this.state.company?.usp || this.state.financials?.traction || '',
                    thumb: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                    dur: '02:00',
                    viewed: 'Pitch Uploaded',
                    status: 'discover',
                    updates: [],
                    growth: 'Live',
                    roundTarget: `${this.state.raise?.target || '$1.5M'} (${this.state.raise?.equity || 'Equity'})`,
                    verification: 'Founder Verified',
                    videoStats: `Pitch Live (${this.state.pitch?.videoFile?.name || '9:16 Video'})`,
                    vaultState: 'locked',
                    vdrFiles: (this.state.documents || []).map(d => ({ name: d.name, size: d.size, uploaded: d.date, state: 'locked' })),
                    responsiveness: 'Verified Active',
                    diligenceBlockers: [],
                    decisionTimeline: 'Active Round',
                    crmActivity: [{ event: 'Pitch verified & published live', user: 'System', date: 'Just now' }],
                    nextAction: 'Request Intro & Vault Access',
                    businessModel: this.state.company?.sector || 'B2B',
                    pilots: this.state.financials?.traction || '',
                    diligenceMetrics: {
                        completedReviews: (this.state.documents || []).filter(d => d.status === 'Approved').length,
                        missingFiles: [],
                        staleDocs: [],
                        totalExpected: Math.max(1, (this.state.documents || []).length)
                    },
                    convictionScore: 7
                });
            }
            localStorage.setItem('fe_live_pitches_v1', JSON.stringify(filtered));
        } catch {
            // Ignore local storage errors
        }
    }

    applyWorkspacePayload(workspace) {
        if (!workspace || typeof workspace !== 'object') return;
        if (workspace.tenantId) {
            this.tenantId = workspace.tenantId;
            this.storageKey = `fe_entrepreneur_state_v1_${workspace.tenantId}`;
        }
        if (workspace.company) {
            this.state.company = {
                ...this.state.company,
                ...workspace.company,
                team: Array.isArray(workspace.company.team) ? workspace.company.team : this.state.company.team
            };
        }
        if (workspace.financials) this.state.financials = { ...this.state.financials, ...workspace.financials };
        if (workspace.raise) this.state.raise = { ...this.state.raise, ...workspace.raise };
        if (workspace.pitch) this.state.pitch = { ...this.state.pitch, ...workspace.pitch };
        if (Array.isArray(workspace.documents)) this.state.documents = workspace.documents;
        if (Array.isArray(workspace.pipeline)) this.state.pipeline = workspace.pipeline;
        if (Array.isArray(workspace.meetings)) this.state.meetings = workspace.meetings;
        if (Array.isArray(workspace.alerts)) this.state.alerts = workspace.alerts;
        ['kycVerified', 'published', 'availabilityStatus', 'settingsPlan', 'creditsIntros', 'creditsVaults', 'identityMasking', 'requireNDA', 'emailNotifs', 'smsNotifs', 'matchNotifs'].forEach(k => {
            if (workspace[k] !== undefined) this.state[k] = workspace[k];
        });
        if (Array.isArray(workspace.offers)) this.state.offers = workspace.offers;
        this.enforceLiveGating();
    }

    async syncWorkspaceToServer() {
        const res = await apiRequest('/api/founder/workspace', {
            method: 'PUT',
            body: {
                company: this.state.company,
                financials: this.state.financials,
                raise: this.state.raise,
                pitch: {
                    thumbnail: this.state.pitch.thumbnail,
                    transcript: this.state.pitch.transcript
                },
                pipeline: this.state.pipeline,
                meetings: this.state.meetings,
                alerts: this.state.alerts,
                identityMasking: this.state.identityMasking,
                requireNDA: this.state.requireNDA,
                emailNotifs: this.state.emailNotifs,
                smsNotifs: this.state.smsNotifs,
                matchNotifs: this.state.matchNotifs,
                availabilityStatus: this.state.availabilityStatus || 'Actively fundraising',
                offers: Array.isArray(this.state.offers) ? this.state.offers : [],
                published: this.state.published
            }
        });
        if (!res.fallbackToLocal && res.ok && res.data?.workspace) {
            this.applyWorkspacePayload(res.data.workspace);
        }
        return res;
    }

    updateSidebarIdentity() {
        const leadName = (this.state.company?.team && this.state.company.team[0]?.name) || 'John Doe';
        const initials = leadName.split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0].toUpperCase()).join('') || 'FE';
        const companyName = this.state.company?.name || 'Acme Corp';
        const avEl = document.getElementById('sidebarFounderAvatar');
        const nameEl = document.getElementById('sidebarFounderName');
        const compEl = document.getElementById('sidebarFounderCompany');
        if (avEl) avEl.textContent = initials;
        if (nameEl) nameEl.textContent = leadName;
        if (compEl) compEl.textContent = `${companyName} • Founder`;
    }

    loadPersistedState() {
        try {
            const raw = localStorage.getItem(this.storageKey);
            if (!raw) return;
            const saved = JSON.parse(raw);
            if (!saved || typeof saved !== 'object') return;
            if (saved.company) {
                this.state.company = { ...this.state.company, ...saved.company };
                if (Array.isArray(saved.company.team)) this.state.company.team = saved.company.team;
            }
            if (saved.financials) this.state.financials = { ...this.state.financials, ...saved.financials };
            if (saved.raise) this.state.raise = { ...this.state.raise, ...saved.raise };
            if (saved.pitch) this.state.pitch = { ...this.state.pitch, ...saved.pitch };
            if (Array.isArray(saved.documents)) this.state.documents = saved.documents;
            if (Array.isArray(saved.pipeline)) this.state.pipeline = saved.pipeline;
            if (Array.isArray(saved.meetings)) this.state.meetings = saved.meetings;
            if (Array.isArray(saved.alerts)) this.state.alerts = saved.alerts;
            ['kycVerified', 'published', 'settingsPlan', 'creditsIntros', 'creditsVaults', 'identityMasking', 'requireNDA', 'emailNotifs', 'smsNotifs', 'matchNotifs'].forEach(k => {
                if (saved[k] !== undefined) this.state[k] = saved[k];
            });
            const storedKyc = localStorage.getItem('kycStatus');
            if (storedKyc !== null) {
                this.state.kycVerified = storedKyc === 'verified';
            }
        } catch (err) {
            console.warn('Unable to load persisted dashboard state:', err);
        }
    }

    persistState() {
        try {
            this.enforceLiveGating();
            const snapshot = {
                kycVerified: this.state.kycVerified,
                published: this.state.published,
                company: this.state.company,
                financials: this.state.financials,
                raise: this.state.raise,
                pitch: this.state.pitch,
                documents: this.state.documents,
                pipeline: this.state.pipeline,
                meetings: this.state.meetings,
                alerts: this.state.alerts,
                settingsPlan: this.state.settingsPlan,
                creditsIntros: this.state.creditsIntros,
                creditsVaults: this.state.creditsVaults,
                identityMasking: this.state.identityMasking,
                requireNDA: this.state.requireNDA,
                emailNotifs: this.state.emailNotifs,
                smsNotifs: this.state.smsNotifs,
                matchNotifs: this.state.matchNotifs
            };
            localStorage.setItem(this.storageKey, JSON.stringify(snapshot));
        } catch (err) {
            console.warn('Unable to persist dashboard state:', err);
        }
    }

    escapeAttr(val) {
        return String(val ?? '')
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    escapeHtml(val) {
        return String(val ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    isProfileComplete() {
        const c = this.state.company;
        return !!(c.name && c.hq && c.tagline && c.sector && c.stage && c.story && c.usp && c.competition && c.gtm && c.team.length > 0);
    }

    isFinancialsComplete() {
        const f = this.state.financials;
        return !!(f.status && f.mrr && f.burn && f.runway && f.traction);
    }

    isRaiseComplete() {
        const r = this.state.raise;
        return !!(r.target && r.roundType && r.valuation && r.equity && r.useOfFunds && r.narrative);
    }

    isPitchComplete() {
        return !!this.state.pitch.videoFile;
    }

    getMandatoryDocStats() {
        const mandatory = this.state.documents.filter(d => d.type === 'Mandatory');
        const approved = mandatory.filter(d => d.status === 'Approved');
        const percent = mandatory.length > 0 ? Math.round((approved.length / mandatory.length) * 100) : 0;
        return { total: mandatory.length, approved: approved.length, percent };
    }

    isDocsComplete() {
        const stats = this.getMandatoryDocStats();
        return stats.total > 0 && stats.approved === stats.total;
    }

    getReadinessScore() {
        let score = 0;
        if (this.state.kycVerified) score += 15;
        if (this.isProfileComplete()) score += 25;
        if (this.isFinancialsComplete()) score += 20;
        if (this.isRaiseComplete()) score += 15;
        if (this.isPitchComplete()) score += 15;
        if (this.isDocsComplete()) score += 10;
        return score;
    }

    getOpenBlockers() {
        const blockers = [];
        if (!this.state.kycVerified) blockers.push("KYC verification in progress");
        if (!this.isProfileComplete()) blockers.push("Startup story & team details incomplete");
        if (!this.isFinancialsComplete()) blockers.push("Financial statements & metrics missing");
        if (!this.isRaiseComplete()) blockers.push("Raise goal details missing");
        if (!this.isPitchComplete()) blockers.push("Elevator pitch video not uploaded");
        if (!this.isDocsComplete()) blockers.push("Mandatory diligence documents not approved");
        return blockers;
    }

    getProfileState() {
        const blockers = this.getOpenBlockers();
        if (!this.state.kycVerified && blockers.length > 1) {
            return { id: 'Draft', type: 'warning', text: 'Draft (Unpublished)', action: 'Action Required', description: 'Complete your profile to go live.' };
        }
        if (blockers.length > 0) {
            return { id: 'Action Required', type: 'danger', text: `Not discoverable — ${blockers.length} required item${blockers.length > 1 ? 's' : ''}`, action: 'Action Required', description: blockers[0].toLowerCase().includes("pitch") ? "Your profile cannot go live until a founder pitch video is uploaded." : `${blockers[0]} is required. Your profile cannot go live until all criteria are met.` };
        }
        if (this.state.kycVerified && !this.state.published) {
            return { id: 'Under Review', type: 'success', text: 'Startup Profile Ready', action: 'Ready', description: 'All checklist parameters are met. Go live to open matchmaking loops with live investors.' };
        }
        if (this.state.published && this.state.settingsPlan === 'Private') {
            return { id: 'Private Matching', type: 'success', text: 'Private Matching', action: 'Live', description: 'Profile is matching privately.' };
        }
        if (this.state.published) {
            return { id: 'Live', type: 'success', text: 'Live & Matching', action: 'Live', description: 'Your profile is live to investors.' };
        }
        return { id: 'Draft', type: 'warning', text: 'Draft (Unpublished)', action: 'Action Required', description: 'Complete your profile.' };
    }

    getNextStepAction() {
        let description = "Upload your founder pitch video (9:16) to publish your profile.";
        let buttonLabel = "Record & Upload";
        let targetTab = "pitch";

        if (!this.state.kycVerified) {
            description = "Complete identity verification so matched investors can request access to your diligence materials.";
            targetTab = "settings";
            buttonLabel = "Verify Identity";
        } else if (!this.isProfileComplete()) {
            description = "Add your team details and founder story so investors have full context on your company.";
            targetTab = "profile";
            buttonLabel = "Complete Profile";
        } else if (!this.isFinancialsComplete()) {
            description = "Enter your revenue status, burn rate, and runway months to complete investor matching data.";
            targetTab = "profile";
            buttonLabel = "Enter Financials";
        } else if (!this.isRaiseComplete()) {
            description = "Specify your target raise, valuation expectations, and milestone goals for matched investors.";
            targetTab = "profile";
            buttonLabel = "Setup Raise";
        } else if (!this.isPitchComplete()) {
            description = "Upload your 9:16 founder pitch video to make your startup discoverable in the investor feed.";
            targetTab = "pitch";
            buttonLabel = "Record & Upload";
        } else if (!this.isDocsComplete()) {
            description = "Upload your incorporation documents and cap table to finalize your diligence vault.";
            targetTab = "documents";
            buttonLabel = "Upload Diligence";
        }

        return { description, buttonLabel, targetTab };
    }

    getGlobalBannerHtml() {
        const state = this.getProfileState();
        if (state.id === 'Live' || state.id === 'Private Matching') return '';
        
        let bannerContent = '';
        const blockers = this.getOpenBlockers();
        
        if (state.id === 'Draft' || state.id === 'Action Required') {
            const nextStep = this.getNextStepAction();
            const remainingLabel = `${blockers.length} blocker${blockers.length === 1 ? '' : 's'} remaining`;

            bannerContent = `
                <div class="founder-next-step-banner" style="background: var(--bg-surface); border: 1px solid var(--border-subtle); border-left: 4px solid var(--brand-secondary); border-radius: 12px; padding: 20px 24px; margin-bottom: 24px;">
                    <div style="flex: 1; min-width: 240px;">
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px; flex-wrap: wrap;">
                            <span style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--brand-secondary); background: var(--brand-secondary-soft); padding: 3px 10px; border-radius: 999px;">Next Step</span>
                            <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 500;">${remainingLabel} before launch</span>
                        </div>
                        <h4 style="color: var(--text-primary); font-weight: 600; margin: 0 0 4px 0; font-size: 1.05rem;">Complete setup to unlock discovery</h4>
                        <p style="color: var(--text-secondary); font-size: 0.88rem; margin: 0; line-height: 1.45;">${nextStep.description}</p>
                    </div>
                    <div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center; flex-shrink: 0;">
                        <button class="btn btn-primary nav-trigger" data-target="${nextStep.targetTab}" style="font-size: 0.85rem; padding: 9px 18px; font-weight: 600;">${nextStep.buttonLabel}</button>
                        <button class="btn btn-secondary nav-trigger" data-target="readiness" style="font-size: 0.85rem; padding: 9px 16px; font-weight: 600; background: transparent; border: 1px solid var(--border-subtle); color: var(--text-primary);">Go to readiness</button>
                    </div>
                </div>
            `;
        } else if (state.id === 'Under Review') {
            bannerContent = `
                <div class="founder-next-step-banner" style="background: var(--warning-soft); border: 1px solid var(--warning); padding: 20px 24px; border-radius: 12px; margin-bottom: 24px;">
                    <div style="display: flex; gap: 14px; align-items: flex-start; flex: 1; min-width: 240px;">
                        <div style="color: var(--warning); flex-shrink: 0; padding-top: 2px;">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                        </div>
                        <div>
                            <h4 style="color: var(--text-primary); font-weight: 600; margin: 0 0 4px 0; font-size: 1rem;">Startup Profile Ready</h4>
                            <p style="color: var(--text-secondary); font-size: 0.875rem; margin: 0;">All criteria met. Publish your profile to open matching loops.</p>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="bannerPublishBtn" style="font-size: 0.85rem; padding: 9px 18px; font-weight: 600; flex-shrink: 0;">Publish Profile</button>
                </div>
            `;
        } else if (state.id === 'Paused') {
             bannerContent = `
                <div class="founder-next-step-banner" style="background: var(--surface-2); border: 1px solid var(--border-subtle); padding: 20px 24px; border-radius: 12px; margin-bottom: 24px;">
                    <div style="display: flex; gap: 14px; align-items: flex-start; flex: 1; min-width: 240px;">
                        <div style="color: var(--text-secondary); flex-shrink: 0; padding-top: 2px;">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
                        </div>
                        <div>
                            <h4 style="color: var(--text-primary); font-weight: 600; margin: 0 0 4px 0; font-size: 1rem;">Profile Paused</h4>
                            <p style="color: var(--text-secondary); font-size: 0.875rem; margin: 0;">Your profile is hidden from all investors. No new matches will be generated.</p>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="bannerResumeBtn" style="font-size: 0.85rem; padding: 9px 18px; font-weight: 600; flex-shrink: 0;">Resume Matching</button>
                </div>
            `;
        }
        
        return bannerContent;
    }
    async getHtml() {
        return `
            <style>
                .founder-dashboard {
                  --app-bg: #f7faf8;
                  --sidebar-bg: #edf3f0;
                  --surface: #ffffff;
                  --surface-2: #f4f7f5;
                  --surface-hover: #e5eeea;
                  --text: #111827;
                  --text-secondary: #374151;
                  --text-muted: #52606d;
                  --border: rgba(17, 24, 39, 0.10);
                  --border-subtle: var(--border);
                  --accent: #2e6b59;
                  --accent-hover: #235345;
                  --accent-soft: rgba(46, 107, 89, 0.10);
                  --success: #166534;
                  --success-soft: rgba(22, 101, 52, 0.11);
                  --warning: #9a5409;
                  --warning-soft: rgba(180, 83, 9, 0.11);
                  --danger: #991b1b;
                  --danger-soft: rgba(185, 28, 28, 0.10);
                }
                .founder-layout {
                    display: flex;
                    height: 100vh;
                    width: 100%;
                    background: var(--app-bg);
                    overflow: hidden;
                }
                
                /* Sidebar spec */
                .founder-sidebar {
                    width: 260px;
                    flex-shrink: 0;
                    background: var(--bg-sidebar);
                    border-right: 1px solid var(--border-subtle);
                    display: flex;
                    flex-direction: column;
                    height: 100vh;
                    z-index: 10;
                }
                .nav-section-title {
                    font-size: 11px;
                    text-transform: uppercase;
                    letter-spacing: 0.08em;
                    color: var(--text-muted);
                    font-weight: 600;
                    margin: 12px 24px 4px 24px;
                }
                .founder-nav-btn {
                    padding: 0 24px;
                    height: 34px;
                    color: var(--text-secondary);
                    text-decoration: none;
                    font-weight: 500;
                    font-size: 0.85rem;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    transition: all 0.2s ease;
                    border-left: 3px solid transparent;
                }

                /* Button styles scoped to dashboard */
                .btn-primary {
                    background: var(--accent, #2e6b59);
                    color: #ffffff;
                    border: none;
                    font-weight: 600;
                }
                .btn-primary:hover {
                    background: var(--accent-hover, #235345);
                    color: #ffffff;
                }
                .btn-primary:disabled {
                    opacity: 0.55;
                    cursor: not-allowed;
                }
                .founder-mobile-topbar {
                    display: none;
                }
                .founder-sidebar-backdrop {
                    display: none;
                }
                .founder-kpi-grid {
                    display: grid;
                    grid-template-columns: repeat(4, minmax(0, 1fr));
                    gap: 16px;
                    margin-bottom: 24px;
                }
                .founder-kpi-card {
                    background: var(--bg-surface);
                    border: 1px solid var(--border-subtle);
                    border-radius: 12px;
                    padding: 18px 20px;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    gap: 8px;
                    text-align: left;
                    cursor: pointer;
                    transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.15s ease;
                    font-family: inherit;
                }
                .founder-kpi-card:hover {
                    border-color: var(--brand-secondary);
                    box-shadow: 0 6px 18px rgba(17, 24, 39, 0.06);
                    transform: translateY(-1px);
                }
                .founder-next-step-banner {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 20px;
                    flex-wrap: wrap;
                }
                .founder-overview-grid {
                    display: grid;
                    grid-template-columns: 1fr 340px;
                    gap: 32px;
                }
                .founder-readiness-summary {
                    display: grid;
                    grid-template-columns: 1.5fr 1fr;
                    gap: 32px;
                }
                .founder-readiness-donut {
                    border-left: 1px solid var(--divider);
                    padding-left: 32px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                }
                .founder-profile-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 24px;
                    margin-bottom: 32px;
                }
                .founder-span-2 {
                    grid-column: span 2;
                }
                .founder-team-row {
                    display: grid;
                    grid-template-columns: 1fr 1.5fr 2fr auto;
                    gap: 16px;
                    align-items: center;
                }
                .founder-pitch-grid {
                    display: grid;
                    grid-template-columns: 1.2fr 0.8fr;
                    gap: 32px;
                }
                .founder-pitch-preview-pane {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    border-left: 1px solid var(--divider);
                    padding-left: 32px;
                }
                .founder-pitch-uploaded-grid {
                    display: grid;
                    grid-template-columns: 1fr 1.5fr;
                    gap: 32px;
                    margin-bottom: 32px;
                }
                .founder-insights-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 24px;
                    margin-bottom: 24px;
                }
                .founder-meeting-grid {
                    display: grid;
                    grid-template-columns: 1.5fr 1fr;
                    gap: 40px;
                }
                .founder-meeting-deliverables {
                    border-left: 1px solid var(--divider);
                    padding-left: 32px;
                }
                .founder-header-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 16px;
                    flex-wrap: wrap;
                    margin-bottom: 24px;
                    padding-bottom: 20px;
                    border-bottom: 1px solid var(--border-subtle);
                    gap: 20px;
                    flex-wrap: wrap;
                    width: 100%;
                }
                .founder-header-title {
                    flex: 1;
                    min-width: 280px;
                }
                .founder-header-actions {
                    display: flex;
                    gap: 12px;
                    align-items: center;
                    margin-top: 8px;
                    flex-wrap: wrap;
                    flex-shrink: 0;
                    min-height: 40px;
                }
                .founder-table-wrap {
                    width: 100%;
                    overflow-x: auto;
                }
                /* Ghost / secondary button */
                .btn-ghost {
                    background: var(--surface-2);
                    color: var(--text-secondary);
                    border: 1px solid var(--border-subtle);
                    border-radius: 8px;
                    padding: 8px 18px;
                    font-size: 0.875rem;
                    font-weight: 500;
                    cursor: pointer;
                    transition: background 0.2s ease;
                }
                .btn-ghost:hover {
                    background: var(--surface-hover);
                }
                .btn-text {
                    background: transparent;
                    color: var(--text);
                    border: none;
                }
                .btn-text:hover {
                    color: var(--accent); /* stronger hover */
                }

                .founder-nav-btn:hover {
                    background: var(--bg-hover);
                    color: var(--text-primary);
                }
                .founder-nav-btn.active {
                    background: var(--accent-soft); /* subtle background */
                    color: var(--accent);
                    border-left-color: transparent; /* no loud border */
                    font-weight: 600;
                }
                .founder-main {
                    flex: 1;
                    min-width: 0;
                    padding: 32px 36px 72px 36px;
                    overflow-y: auto;
                    height: 100vh;
                    position: relative;
                }
                
                /* Component Styles */
                .founder-card {
                    background: var(--bg-surface);
                    border-radius: 18px; /* Consistent premium card radius */
                    border: 1px solid rgba(17, 24, 39, 0.09); /* Spec neutral border */
                    box-shadow: 0 4px 18px rgba(17, 24, 39, 0.045);
                    padding: 24px;
                    margin-bottom: 24px;
                }
                
                .readiness-row {
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr 1fr;
                    padding: 20px 24px;
                    border-bottom: 1px solid var(--border-subtle);
                    align-items: center;
                }
                .readiness-row:last-child { border-bottom: none; }
                
                .kanban-board {
                    display: flex;
                    gap: 20px;
                    overflow-x: auto;
                    padding-bottom: 24px;
                }
                .kanban-col {
                    min-width: 320px;
                    background: var(--bg-surface);
                    border-radius: 12px;
                    border: 1px solid var(--border-subtle);
                    display: flex;
                    flex-direction: column;
                    max-height: 800px;
                }
                .kanban-header {
                    padding: 16px;
                    border-bottom: 1px solid var(--border-subtle);
                    font-weight: 600;
                    display: flex;
                    justify-content: space-between;
                }
                .kanban-cards {
                    padding: 16px;
                    overflow-y: auto;
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }
                .investor-card {
                    background: var(--bg-base);
                    border: 1px solid var(--border-subtle);
                    padding: 16px;
                    border-radius: 8px;
                }

                .profile-subtab, .settings-subtab { display: none; }
                .profile-subtab.active { display: block; }
                .settings-subtab.active { display: flex; flex-direction: column; gap: 20px; }
                
                .access-dropdown summary::-webkit-details-marker {
                    display: none;
                }
                .access-dropdown summary {
                    list-style: none;
                    outline: none;
                }
                
                .founder-subtab-bar {
                    display: inline-flex;
                    gap: 6px;
                    padding: 5px;
                    background: #edf3f0;
                    border: 1px solid var(--border-subtle);
                    border-radius: 10px;
                    margin-bottom: 24px;
                    flex-wrap: wrap;
                }
                .subtab-trigger, .settings-trigger {
                    background: transparent;
                    border: none;
                    color: var(--text-secondary);
                    font-weight: 500;
                    font-size: 0.85rem;
                    cursor: pointer;
                    padding: 8px 16px;
                    border-radius: 7px;
                    transition: background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
                    font-family: inherit;
                }
                .subtab-trigger:hover, .settings-trigger:hover {
                    color: var(--text-primary);
                    background: rgba(255, 255, 255, 0.55);
                }
                .subtab-trigger.active, .settings-trigger.active {
                    background: var(--bg-surface);
                    color: var(--brand-secondary);
                    font-weight: 600;
                    box-shadow: 0 1px 4px rgba(17, 24, 39, 0.08);
                }

                .modal-overlay {
                    position: fixed; inset: 0; background: rgba(17, 24, 39, 0.55); z-index: 1000; display: none; justify-content: center; align-items: center;
                }
                .modal-content {
                    background: var(--bg-surface); padding: 40px; border-radius: 20px; border: 1px solid rgba(17, 24, 39, 0.12); box-shadow: 0 20px 50px rgba(17, 24, 39, 0.18); width: 100%; max-width: 700px; max-height: 90vh; overflow-y: auto;
                }

                .fab-support {
                    position: fixed;
                    bottom: 32px;
                    right: 32px;
                    background: #2e6b59;
                    color: #ffffff;
                    width: 56px;
                    height: 56px;
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    cursor: pointer;
                    box-shadow: 0 8px 24px rgba(17, 24, 39, 0.18);
                    z-index: 100;
                    transition: transform 0.2s ease, background-color 0.2s ease;
                }
                .fab-support:hover {
                    transform: scale(1.05);
                }

                .deal-stepper {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-top: 24px;
                    margin-bottom: 24px;
                    position: relative;
                }
                .deal-stepper::before {
                    content: '';
                    position: absolute;
                    top: 50%;
                    left: 20px;
                    right: 20px;
                    height: 2px;
                    background: var(--border-subtle);
                    z-index: 0;
                }
                .stepper-step {
                    position: relative;
                    z-index: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 8px;
                    background: var(--bg-surface);
                    padding: 0 8px;
                }
                .stepper-icon {
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    background: var(--bg-base);
                    border: 2px solid var(--border-subtle);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1rem;
                }
                .stepper-step.active .stepper-icon {
                    border-color: var(--brand-secondary);
                    background: var(--brand-secondary-soft);
                    color: var(--brand-secondary);
                }
                .stepper-step.completed .stepper-icon {
                    border-color: var(--success);
                    background: var(--success);
                    color: white;
                }
                .stepper-label {
                    font-size: 0.75rem;
                    color: var(--text-muted);
                    font-weight: 500;
                }
                .stepper-step.active .stepper-label {
                    color: var(--brand-secondary);
                }

                .file-upload-card {
                    background: var(--bg-surface); padding: 48px; border-radius: 12px; border: 1px dashed var(--border-subtle); text-align: center; margin-bottom: 32px; transition: border-color 0.2s;
                }
                .file-upload-card:hover {
                    border-color: var(--brand-secondary);
                }
                
                .toast-alert {
                    position: fixed; bottom: 24px; right: 24px; background: var(--bg-surface); border-left: 4px solid var(--brand-secondary); padding: 16px 24px; border-radius: 6px; box-shadow: var(--shadow-lg); z-index: 9999; display: flex; align-items: center; gap: 12px; animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }

                /* Semantic status chip classes */
                .status-success {
                    background: var(--success-soft);
                    color: var(--success);
                    border: 1px solid color-mix(in srgb, currentColor 55%, transparent);
                    padding: 4px 8px;
                    border-radius: 6px;
                    font-size: 0.75rem;
                }
                .status-warning {
                    background: var(--warning-soft);
                    color: var(--warning);
                    border: 1px solid color-mix(in srgb, currentColor 55%, transparent);
                    padding: 4px 8px;
                    border-radius: 6px;
                    font-size: 0.75rem;
                    font-weight: 500;
                }
                .status-danger {
                    background: var(--danger-soft);
                    color: var(--danger);
                    border: 1px solid color-mix(in srgb, currentColor 55%, transparent);
                    padding: 4px 8px;
                    border-radius: 6px;
                    font-size: 0.75rem;
                }
                /* Urgency badge */
                .urgency-high {
                    background: var(--warning-soft);
                    color: var(--warning);
                    border-left: 3px solid var(--warning);
                    padding: 4px 8px;
                    border-radius: 4px;
                    font-weight: 600;
                    font-size: 0.75rem;
                }
                @media (max-width: 960px) {
                    .founder-layout {
                        flex-direction: column;
                        height: auto;
                        min-height: 100vh;
                        overflow: visible;
                        overflow-x: hidden;
                    }
                    .founder-mobile-topbar {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        padding: 12px 16px;
                        background: var(--bg-sidebar);
                        border-bottom: 1px solid var(--border-subtle);
                        position: sticky;
                        top: 0;
                        z-index: 900;
                        width: 100%;
                    }
                    .founder-mobile-nav-btn {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        width: 40px;
                        height: 40px;
                        border-radius: 8px;
                        border: 1px solid var(--border-subtle);
                        background: var(--surface-2, #1d2330);
                        color: var(--text-primary);
                        cursor: pointer;
                    }
                    .founder-sidebar {
                        position: fixed;
                        top: 0;
                        left: 0;
                        bottom: 0;
                        width: 260px;
                        max-width: 82vw;
                        height: 100vh;
                        transform: translateX(-100%);
                        transition: transform 0.25s ease;
                        z-index: 1001;
                        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
                    }
                    .founder-sidebar.mobile-open {
                        transform: translateX(0);
                    }
                    .founder-sidebar-backdrop.active {
                        display: block;
                        position: fixed;
                        inset: 0;
                        background: rgba(0, 0, 0, 0.65);
                        z-index: 1000;
                    }
                    .founder-main {
                        width: 100%;
                        padding: 20px 16px 88px 16px;
                        height: auto;
                        overflow-y: visible;
                    }
                    .founder-kpi-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
                        gap: 12px !important;
                    }
                    .founder-overview-grid,
                    .founder-pitch-grid,
                    .founder-pitch-uploaded-grid,
                    .founder-meeting-grid {
                        grid-template-columns: 1fr !important;
                        gap: 20px !important;
                    }
                    .founder-pitch-preview-pane,
                    .founder-meeting-deliverables {
                        border-left: none !important;
                        padding-left: 0 !important;
                        border-top: 1px solid var(--divider);
                        padding-top: 24px;
                    }
                }
                @media (max-width: 768px) {
                    .founder-header-row {
                        margin-bottom: 24px;
                        gap: 16px;
                    }
                    .founder-header-title {
                        min-width: 0;
                        width: 100%;
                    }
                    .founder-header-actions {
                        width: 100%;
                    }
                    .readiness-row,
                    .founder-readiness-summary,
                    .founder-profile-grid,
                    .founder-team-row,
                    .founder-insights-grid,
                    .action-task-row {
                        grid-template-columns: 1fr !important;
                        gap: 12px !important;
                    }
                    .founder-span-2 {
                        grid-column: span 1 !important;
                    }
                    .founder-readiness-donut {
                        border-left: none !important;
                        padding-left: 0 !important;
                        border-top: 1px solid var(--divider);
                        padding-top: 24px;
                    }
                    .readiness-row > div:last-child {
                        text-align: left !important;
                    }
                    .founder-card,
                    #profileForm {
                        padding: 20px !important;
                    }
                    .kanban-col {
                        min-width: 280px !important;
                    }
                    .modal-content {
                        padding: 20px !important;
                        margin: 12px;
                    }
                    .fab-support {
                        bottom: 16px;
                        right: 16px;
                        width: 48px;
                        height: 48px;
                    }
                }
            </style>

            <div class="founder-layout founder-dashboard">
                <div class="founder-mobile-topbar">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <a href="/dashboard/entrepreneur" data-link aria-label="Founder Dashboard Overview" style="display:flex; align-items:center; text-decoration:none;">
                            <img src="/images/logo-light.png" alt="Funding Easy" style="height:28px; width:auto; display:block;">
                        </a>
                        <div style="font-size:9px; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px; font-weight:700;">Founder OS</div>
                    </div>
                    <button type="button" id="founderMobileNavBtn" class="founder-mobile-nav-btn" aria-label="Open navigation" aria-expanded="false" aria-controls="founderSidebar">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                    </button>
                </div>
                <div class="founder-sidebar-backdrop" id="founderSidebarBackdrop"></div>
                
                <!-- FounderSidebar Component -->
                <aside class="founder-sidebar" id="founderSidebar">
                    <div style="padding: 16px 20px; border-bottom: 1px solid var(--border-subtle); display:flex; flex-direction:column; align-items:flex-start; gap:4px; margin-bottom: 4px;">
                        <a href="/dashboard/entrepreneur" data-link aria-label="Founder Dashboard Overview" style="display:block; text-decoration:none;">
                            <img src="/images/logo-light.png" alt="Funding Easy" style="height:32px; width:auto; display:block;">
                        </a>
                        <div style="font-size:10px; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px; font-weight: 700; padding-left:2px;">Founder OS</div>
                    </div>
                    <div style="flex: 1; overflow-y: auto; padding-bottom: 8px;">
                        <div class="nav-section-title">Command</div>
                        <a href="#" data-tab="overview" class="founder-nav-btn active">${ICONS.overview} Overview</a>
                        <a href="#" data-tab="readiness" class="founder-nav-btn">${ICONS.readiness} Readiness Center</a>
                        
                        <div class="nav-section-title">Data Room</div>
                        <a href="#" data-tab="profile" class="founder-nav-btn">${ICONS.profile} Company Profile</a>
                        <a href="#" data-tab="pitch" class="founder-nav-btn">${ICONS.pitch} Pitch Center</a>
                        <a href="#" data-tab="documents" class="founder-nav-btn">${ICONS.documents} Documents Vault</a>
                        
                        <div class="nav-section-title">Operations</div>
                        <a href="#" data-tab="pipeline" class="founder-nav-btn">${ICONS.pipeline} Investor Pipeline</a>
                        <a href="#" data-tab="meetings" class="founder-nav-btn">${ICONS.meetings} Meetings</a>
                        <a href="#" data-tab="insights" class="founder-nav-btn">${ICONS.insights} Analytics</a>
                        
                        <div class="nav-section-title">Account</div>
                        <a href="#" data-tab="settings" class="founder-nav-btn">${ICONS.settings} Settings & Billing</a>
                    </div>
                    
                    <div style="padding: 12px 16px; border: 1px solid var(--border-subtle); background: var(--bg-surface); border-radius: 12px; margin: 12px 16px 16px 16px;">
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                            <div id="sidebarFounderAvatar" style="width: 36px; height: 36px; border-radius: 50%; background: var(--brand-secondary-soft); display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.85rem; color: var(--brand-secondary); border:1px solid rgba(15, 107, 111, 0.2);">JD</div>
                            <div>
                                <div id="sidebarFounderName" style="font-size: 0.875rem; font-weight: 600; color:var(--text-primary); line-height: 1.2;">John Doe</div>
                                <div id="sidebarFounderCompany" style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Acme Corp • Founder</div>
                            </div>
                        </div>
                        <a href="/login" id="founderSignOutBtn" data-signout style="color: var(--danger); text-decoration: none; font-size: 0.8rem; font-weight: 600; display:inline-flex; align-items:center; gap:8px;">${ICONS.lock} Sign Out</a>
                    </div>
                </aside>

                <!-- Main Content Area -->
                <main class="founder-main">
                    <!-- FounderDashboardHeader Component -->
                    <div id="founderHeader"></div>
                    <!-- Tabs Content Wrapper -->
                    <div id="founderTabContent"></div>
                </main>

                <!-- Support FAB -->
                <button type="button" class="fab-support" id="supportFab" title="Support Chat" aria-label="Support Chat" style="border:none;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                </button>

                <div class="modal-overlay" id="previewModal"></div>
                <div class="modal-overlay" id="detailsModal"></div>
                <div class="modal-overlay" id="meetingModal"></div>
                <div class="modal-overlay" id="metricModal"></div>
                <div id="founderToastContainer" style="position: fixed; bottom: 24px; right: 24px; z-index: 99999;"></div>
            </div>
        `;
    }

    getHeaderHtml() {
        const state = this.getProfileState();
        
        const kycState = this.state.kycVerified ? 
            `<span class="status-success" style="padding:4px 12px; font-size: 0.75rem;">KYC Verified</span>` :
            `<span class="status-danger" style="padding:4px 12px; font-size: 0.75rem;">KYC Unverified</span>`;

        const isPitchTab = this.state.activeTab === 'pitch';
        const breadcrumbHtml = isPitchTab ? 
            `<div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.05em; margin-bottom:12px; font-weight: 600;">Founder OS / Pitch Center</div>` : '';
            
        const pageTitle = isPitchTab ? 'Pitch Center' : this.getTabTitle();
        const helperText = isPitchTab ? 
            'Publish and manage your founder elevator video pitch.' : 
            (this.state.published ? 'Operational overview for your live fundraising workflow.' : 'Complete your profile, manage diligence, and prepare for investor engagement.');

        return `
            <div class="founder-header-row">
                <div class="founder-header-title">
                    ${breadcrumbHtml}
                    <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 8px; flex-wrap: wrap;">
                        <h1 style="font-size: 1.85rem; font-weight: 600; color:var(--text-primary); margin:0; letter-spacing: -0.02em;">${pageTitle}</h1>
                        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                            ${kycState}
                            <span class="status-${state.type}" style="padding:4px 12px; font-size: 0.75rem;">${state.text}</span>
                        </div>
                    </div>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin:0; padding-top: 4px;">${helperText}</p>
                </div>
                <div class="founder-header-actions">
                    ${this.getHeaderActionButtonHtml()}
                </div>
            </div>
        `;
    }

    getTabTitle() {
        const titles = {
            'overview': 'Overview & Tasks',
            'readiness': 'Readiness Center',
            'profile': 'Company Data Room',
            'pitch': 'Elevator Pitch Center',
            'documents': 'Diligence Documents Vault',
            'pipeline': 'Investor Pipeline Tracker',
            'meetings': 'Coordinated Meetings',
            'insights': 'Fundraising Analytics',
            'settings': 'Settings & Billing'
        };
        return titles[this.state.activeTab] || 'Dashboard';
    }

    getHeaderActionButtonHtml() {
        // Tab-specific actions
        if (this.state.activeTab === 'profile') {
            return `
                <button id="headerSaveProfileBtn" class="btn btn-primary" style="font-size:0.875rem; min-height: 38px;">Save Changes</button>
                <button id="headerPreviewProfileBtn" class="btn btn-ghost" style="font-size:0.875rem; min-height:38px;">Preview Profile</button>`;
        }
        if (this.state.activeTab === 'documents') {
            return `<button id="headerUploadDocBtn" class="btn btn-primary" style="font-size:0.875rem; min-height: 38px;">+ Upload Document</button>`;
        }
        if (this.state.activeTab === 'meetings') {
            return `<button id="headerCalendarSyncBtn" class="btn btn-secondary" style="font-size:0.875rem; min-height: 38px;">Sync Calendar</button>`;
        }
        if (this.state.activeTab === 'pitch') {
            return `<button id="headerPreviewProfileBtn" class="btn btn-ghost" style="font-size:0.875rem; min-height:38px;">Preview Profile</button>`;
        }
        // When not published and pitch is missing on command/other views, show explicit upload CTA
        if (!this.state.published && !this.isPitchComplete()) {
            return `
                <button id="headerUploadPitchBtn" class="btn btn-primary" style="font-size:0.875rem; min-height:38px;">Upload Founder Pitch Video</button>
                <button id="headerPreviewProfileBtn" class="btn btn-ghost" style="font-size:0.875rem; min-height:38px;">Preview Profile</button>`;
        }
        // Publish / Go live when no pitch blocker
        if (!this.state.published) {
            const hasBlockers = this.getOpenBlockers().length > 0;
            return `
                <button id="headerPublishGoLiveBtn" class="btn btn-primary" ${hasBlockers ? 'disabled' : ''} style="font-size:0.875rem; min-height: 38px;${hasBlockers ? ' opacity:0.5; cursor:not-allowed;' : ''}">Publish &amp; Go Live</button>
                <button id="headerPreviewProfileBtn" class="btn btn-ghost" style="font-size:0.875rem; min-height:38px;">Preview Profile</button>`;
        }
        // Live state
        return `<span style="background:var(--brand-secondary-soft); border:1px solid var(--brand-secondary); color:var(--brand-secondary); padding:8px 16px; border-radius:4px; font-size:0.875rem; font-weight:600;">System Live &amp; Matching</span>`;
    }

    getActiveTabHtml() {
        switch (this.state.activeTab) {
            case 'overview': return this.getOverviewTabHtml();
            case 'readiness': return this.getReadinessTabHtml();
            case 'profile': return this.getProfileTabHtml();
            case 'pitch': return this.getPitchTabHtml();
            case 'documents': return this.getDocumentsTabHtml();
            case 'pipeline': return this.getPipelineTabHtml();
            case 'meetings': return this.getMeetingsTabHtml();
            case 'insights': return this.getInsightsTabHtml();
            case 'settings': return this.getSettingsTabHtml();
            default: return `<h3>Tab under construction</h3>`;
        }
    }

    getOverviewTabHtml() {
        const isLive = this.isWorkspaceLive();
        const readinessScore = this.getReadinessScore();
        const blockers = this.getOpenBlockers();
        const activeDeals = isLive ? this.state.pipeline.filter(d => d.stage !== 'Closed Lost').length : 0;
        const upcomingMeets = isLive ? this.state.meetings.filter(m => m.status === 'Scheduled').length : 0;
        const requestedDocsCount = isLive ? this.state.pipeline.filter(d => d.stage === 'Diligence').length : 0;
        const setupTasks = !isLive ? this.getPreLiveTasks() : [];
        const alertCount = isLive ? this.state.alerts.length : setupTasks.length;

        const kpis = [
            {
                label: 'Profile Readiness',
                value: `${readinessScore}%`,
                note: blockers.length === 0 ? '100% milestones verified' : `${blockers.length} blocker${blockers.length === 1 ? '' : 's'} remaining`,
                target: 'readiness',
                tone: blockers.length === 0 ? 'var(--success)' : 'var(--brand-secondary)'
            },
            {
                label: isLive ? 'Active Deals' : 'Private Matches',
                value: `${activeDeals}`,
                note: isLive ? 'Investors in active pipeline' : 'Unlocks at 100% live readiness',
                target: 'pipeline',
                tone: isLive ? 'var(--text-primary)' : 'var(--text-muted)'
            },
            {
                label: 'Diligence Requests',
                value: `${requestedDocsCount}`,
                note: !isLive ? 'Requires KYC & pitch live' : (requestedDocsCount === 0 ? 'No pending requests' : `${requestedDocsCount} pending vault review`),
                target: 'documents',
                tone: requestedDocsCount > 0 ? 'var(--warning)' : 'var(--text-muted)'
            },
            {
                label: 'Upcoming Meetings',
                value: `${upcomingMeets}`,
                note: !isLive ? 'Requires KYC & pitch live' : (upcomingMeets === 0 ? 'Calendar open' : 'Scheduled founder calls'),
                target: 'meetings',
                tone: isLive ? 'var(--text-primary)' : 'var(--text-muted)'
            }
        ];

        return `
            <div class="founder-kpi-grid">
                ${kpis.map(k => `
                    <button type="button" class="founder-kpi-card nav-trigger" data-target="${k.target}">
                        <span style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em;">${k.label}</span>
                        <span style="font-size: 1.75rem; font-weight: 700; color: ${k.tone}; font-variant-numeric: tabular-nums; line-height: 1.1;">${k.value}</span>
                        <span style="font-size: 0.8rem; color: var(--text-secondary);">${k.note}</span>
                    </button>
                `).join('')}
            </div>

            ${this.getGlobalBannerHtml()}

            <div class="founder-card" style="margin-bottom: 0;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 20px; flex-wrap: wrap;">
                    <div>
                        <h3 style="font-size: 1.15rem; font-weight: 600; margin: 0 0 4px 0; color: var(--text-primary); font-family: 'Lora', serif;">${isLive ? 'Priority Next Steps' : 'Required Before Launch'}</h3>
                        <p style="font-size: 0.84rem; color: var(--text-muted); margin: 0;">${isLive ? 'Action items from matched investors and diligence workflows.' : 'Complete KYC verification and 100% readiness (including your 9:16 pitch) to enter the investor pipeline.'}</p>
                    </div>
                    <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-secondary); background: #edf3f0; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--border-subtle);">${alertCount} Open</span>
                </div>
                <div style="display: flex; flex-direction: column; gap: 12px;">
                    ${this.getActionCenterRowsHtml()}
                </div>
            </div>
        `;
    }

    getPreLiveTasks() {
        const tasks = [];
        if (!this.state.kycVerified) {
            tasks.push({
                id: 'pre-kyc',
                text: 'Complete Founder & Entity KYC Verification before your pitch can go live.',
                meta: 'Required for publishing',
                badge: 'KYC PENDING',
                isOnboard: true,
                actionTab: 'settings',
                btnLabel: 'Complete KYC'
            });
        }
        if (!this.isPitchComplete()) {
            tasks.push({
                id: 'pre-pitch',
                text: 'Upload your 9:16 founder elevator pitch video to reach 100% readiness.',
                meta: `${this.getReadinessScore()}% profile readiness`,
                badge: 'REQUIRED',
                isOnboard: false,
                actionTab: 'pitch',
                btnLabel: 'Upload Pitch'
            });
        }
        if (!this.isProfileComplete() || !this.isFinancialsComplete() || !this.isRaiseComplete()) {
            tasks.push({
                id: 'pre-profile',
                text: 'Finish remaining Company Profile, Financials, and Raise target details.',
                meta: 'Mandatory profile fields',
                badge: 'INCOMPLETE',
                isOnboard: false,
                actionTab: 'profile',
                btnLabel: 'Complete Profile'
            });
        }
        if (!this.isDocsComplete()) {
            tasks.push({
                id: 'pre-docs',
                text: 'Verify or upload mandatory diligence documents in your Documents Vault.',
                meta: 'Diligence compliance',
                badge: 'REQUIRED',
                isOnboard: false,
                actionTab: 'documents',
                btnLabel: 'Open Vault'
            });
        }
        if (this.isReadyToPublish() && !this.state.published) {
            tasks.push({
                id: 'pre-pub',
                text: 'KYC verified and 100% readiness complete. Publish your profile to go live to investors.',
                meta: '100% ready',
                badge: 'READY',
                isOnboard: false,
                actionTab: 'readiness',
                btnLabel: 'Publish Live'
            });
        }
        return tasks;
    }

    getActionCenterRowsHtml() {
        if (!this.isWorkspaceLive()) {
            const tasks = this.getPreLiveTasks();
            if (tasks.length === 0) {
                return `<p style="font-size:0.875rem; color:var(--text-muted); text-align: center; padding: 20px 0; margin: 0;">All requirements complete. Publish your profile to unlock investor discovery.</p>`;
            }
            return tasks.map(t => `
                <div class="action-task-row" style="background: #f9fbfa; padding: 16px 20px; border-radius: 10px; border: 1px solid rgba(17,24,39,0.08); display: grid; grid-template-columns: minmax(0, 1fr) auto 136px; align-items: center; gap: 20px;">
                    <div style="min-width: 0; display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                        <span style="font-size: 0.92rem; font-weight: 600; color: var(--text-primary);">${t.text}</span>
                        <span class="urgency-high">${t.badge}</span>
                    </div>
                    <div style="font-size: 0.8rem; color: var(--text-muted); white-space: nowrap;">
                        <span>${t.meta}</span>
                    </div>
                    <div style="display: flex; align-items: center; justify-content: flex-end;">
                        <button type="button" class="btn btn-primary ${t.isOnboard ? 'onboard-trigger' : 'nav-trigger'}" data-target="${t.actionTab}" style="padding: 8px 14px; font-size: 0.8rem; font-weight: 600; min-height: 36px; width: 100%; text-align: center;">${t.btnLabel}</button>
                    </div>
                </div>
            `).join('');
        }

        if (this.state.alerts.length === 0) {
            return `<p style="font-size:0.875rem; color:var(--text-muted); text-align: center; padding: 20px 0; margin: 0;">Live on investor feed — no open investor diligence tasks yet.</p>`;
        }
        
        return this.state.alerts.map(a => {
            const urgencyBadge = a.count ? `<span class="urgency-high">HIGH PRIORITY</span>` : '';
            const countText = `${a.count || 1} file${(a.count || 1) === 1 ? '' : 's'}`;
            
            return `
                <div class="action-task-row" style="background: #f9fbfa; padding: 16px 20px; border-radius: 10px; border: 1px solid rgba(17,24,39,0.08); display: grid; grid-template-columns: minmax(0, 1fr) auto 128px; align-items: center; gap: 20px; transition: all 0.2s ease;" onmouseover="this.style.background='#edf3f0'; this.style.borderColor='rgba(46,107,89,0.25)';" onmouseout="this.style.background='#f9fbfa'; this.style.borderColor='rgba(17,24,39,0.08)';">
                    <div style="min-width: 0; display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                        <span style="font-size: 0.92rem; font-weight: 600; color: var(--text-primary);">${a.text}</span>
                        ${urgencyBadge}
                    </div>
                    <div style="font-size: 0.8rem; color: var(--text-muted); white-space: nowrap;">
                        <span style="font-weight: 500; color: var(--text-secondary);">${countText}</span>
                        <span style="margin: 0 6px; color: var(--border-subtle);">·</span>
                        <span>${a.time}</span>
                    </div>
                    <div style="display: flex; align-items: center; justify-content: flex-end;">
                        <button class="btn btn-primary nav-trigger" data-target="${a.actionTab}" style="padding: 8px 14px; font-size: 0.8rem; font-weight: 600; min-height: 36px; width: 100%; text-align: center;">Review Task</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    getReadinessTabHtml() {
        const score = this.getReadinessScore();
        const blockers = this.getOpenBlockers();
        const docStats = this.getMandatoryDocStats();

        const checklistItems = [
            {
                title: '1. Identity & Entity Verification',
                desc: 'Founder KYC and business entity screening required before publishing.',
                badge: this.state.kycVerified ? `<span class="status-success">Verified</span>` : `<span class="status-danger">Action Required</span>`,
                btnLabel: this.state.kycVerified ? 'Settings' : 'Verify KYC',
                target: 'settings'
            },
            {
                title: '2. Company Profile & Story',
                desc: 'Core venture details, product tagline, target sector, and founding team.',
                badge: this.isProfileComplete() ? `<span class="status-success">Complete</span>` : `<span class="status-warning">Incomplete</span>`,
                btnLabel: this.isProfileComplete() ? 'Edit' : 'Complete',
                target: 'profile'
            },
            {
                title: '3. Financials & Traction',
                desc: 'Revenue status, monthly burn rate, runway, and traction highlights.',
                badge: this.isFinancialsComplete() ? `<span class="status-success">Complete</span>` : `<span class="status-warning">Missing Info</span>`,
                btnLabel: 'Manage',
                target: 'profile',
                subtab: 'financials'
            },
            {
                title: '4. Funding Round Goals',
                desc: 'Target raise amount, round structure, valuation band, and use of funds.',
                badge: this.isRaiseComplete() ? `<span class="status-success">Complete</span>` : `<span class="status-warning">Missing Info</span>`,
                btnLabel: 'Edit',
                target: 'profile',
                subtab: 'raise'
            },
            {
                title: '5. 9:16 Video Pitch Upload',
                desc: 'Vertical founder elevator pitch required for investor feed discovery.',
                badge: this.isPitchComplete() ? `<span class="status-success">Uploaded</span>` : `<span class="status-warning">Required</span>`,
                btnLabel: this.isPitchComplete() ? 'Manage' : 'Upload',
                target: 'pitch'
            },
            {
                title: '6. Diligence Documents Vault',
                desc: `${docStats.approved} of ${docStats.total} mandatory diligence documents approved.`,
                badge: this.isDocsComplete() ? `<span class="status-success">Approved</span>` : `<span class="status-warning">${docStats.percent}% Ready</span>`,
                btnLabel: 'Open Vault',
                target: 'documents'
            }
        ];

        const checklistRowsHtml = checklistItems.map(item => `
            <div class="readiness-row" style="grid-template-columns: minmax(0, 1fr) auto auto; gap: 20px; padding: 18px 24px;">
                <div>
                    <h4 style="font-weight: 600; font-size: 0.96rem; margin: 0 0 4px 0; color:var(--text-primary);">${item.title}</h4>
                    <p style="font-size: 0.84rem; color: var(--text-secondary); margin:0;">${item.desc}</p>
                </div>
                <div>${item.badge}</div>
                <div style="text-align: right;">
                    <button class="btn btn-secondary nav-trigger" data-target="${item.target}" ${item.subtab ? `data-subtab="${item.subtab}"` : ''} style="font-size: 0.8rem; padding: 7px 14px; min-height: 34px;">${item.btnLabel}</button>
                </div>
            </div>
        `).join('');

        const blockersListHtml = blockers.map(b => `<li style="display:inline-flex; align-items:center; gap:8px; color:var(--text-secondary);">${ICONS.alert} <span>${b}</span></li>`).join('');

        return `
            <div class="founder-card" style="padding: 0; overflow: hidden; margin-bottom: 24px;">
                <div style="padding: 20px 24px; background: #edf3f0; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
                    <div>
                        <h3 style="font-size: 1.1rem; font-weight: 600; color: var(--text-primary); margin: 0 0 2px 0; font-family: 'Lora', serif;">Launch Readiness Checklist</h3>
                        <p style="font-size: 0.82rem; color: var(--text-muted); margin: 0;">Track every requirement needed before your round goes live to investors.</p>
                    </div>
                    <span class="status-${blockers.length === 0 ? 'success' : 'warning'}" style="padding: 5px 12px; font-weight: 600;">${score}% Complete</span>
                </div>
                ${checklistRowsHtml}
            </div>

            <div id="readinessBlockersSection" class="founder-card founder-readiness-summary" style="padding: 28px 32px; margin-bottom: 0; transition: all 0.4s ease;">
                <div>
                    <h3 style="font-size:1.15rem; font-weight:600; color:var(--text-primary); margin: 0 0 8px 0; font-family: 'Lora', serif;">Publish Verification</h3>
                    <p style="font-size:0.875rem; color:var(--text-secondary); margin: 0 0 16px 0;">Resolve the remaining requirements below to publish your startup for investor discovery.</p>
                    <ul style="list-style:none; padding:0; margin:0; font-size:0.875rem; color:var(--text-primary); display:flex; flex-direction:column; gap:10px;">
                        ${blockersListHtml || '<li style="display:inline-flex; align-items:center; gap:8px; color:var(--success); font-weight:600;"><span>✓</span> All launch criteria complete. Ready to publish.</li>'}
                    </ul>
                </div>
                <div class="founder-readiness-donut">
                    <div style="font-size:0.8rem; font-weight:600; text-transform:uppercase; letter-spacing:0.04em; color:var(--text-muted); margin-bottom:10px;">Readiness Score</div>
                    ${new DonutChart({percentage: score, size: 140, strokeWidth: 12, colorVar: '--brand-secondary'}).render()}
                    <button id="publishGoLiveActionBtn" class="btn btn-primary" ${blockers.length > 0 ? 'disabled' : ''} style="width:100%; padding:10px 16px; font-weight:600; margin-top: 16px;${blockers.length > 0 ? ' opacity:0.5; cursor:not-allowed;' : ''}">
                        ${this.state.published ? 'Published & Live' : 'Publish Profile'}
                    </button>
                </div>
            </div>
        `;
    }

    getProfileTabHtml() {
        const teamRowsHtml = this.state.company.team.map((t, idx) => `
            <div class="founder-team-row" style="background:var(--bg-surface-2); padding:14px 16px; border-radius:8px; border:1px solid var(--border-subtle); margin-bottom:10px;">
                <div style="font-size:0.875rem; font-weight:600; color:var(--text-primary);">${this.escapeHtml(t.name)}</div>
                <div style="font-size:0.85rem; color:var(--text-secondary);">${this.escapeHtml(t.role)}</div>
                <div style="font-size:0.78rem; color:var(--text-muted);">${this.escapeHtml(t.bio)}</div>
                <button type="button" class="remove-team-btn" data-index="${idx}" aria-label="Remove ${this.escapeAttr(t.name)}" style="background:transparent; border:none; color:var(--danger); font-size:1.05rem; cursor:pointer;">✕</button>
            </div>
        `).join('');

        return `
            <div class="founder-subtab-bar" role="tablist">
                <button type="button" class="subtab-trigger active" data-subtab="basic">Basic Info</button>
                <button type="button" class="subtab-trigger" data-subtab="team">Founders &amp; Team</button>
                <button type="button" class="subtab-trigger" data-subtab="financials">Financials &amp; Traction</button>
                <button type="button" class="subtab-trigger" data-subtab="raise">Raise Goals</button>
            </div>

            <form id="profileForm" class="founder-card" style="padding: 28px 32px; margin-bottom: 0;">
                
                <div id="subtab-basic" class="profile-subtab active">
                    <h3 style="font-size: 1.1rem; font-weight: 600; margin: 0 0 4px 0; color:var(--text-primary); font-family: 'Lora', serif;">Company Overview</h3>
                    <p style="font-size: 0.84rem; color:var(--text-muted); margin: 0 0 22px 0;">Core startup positioning presented to matched investors.</p>
                    <div class="founder-profile-grid">
                        <div>
                            <label for="profName" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Startup Legal Name</label>
                            <input type="text" id="profName" value="${this.escapeAttr(this.state.company.name)}" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                        </div>
                        <div>
                            <label for="profHq" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">HQ Location</label>
                            <input type="text" id="profHq" value="${this.escapeAttr(this.state.company.hq)}" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                        </div>
                        <div class="founder-span-2">
                            <label for="profTagline" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Product One-Line Tagline</label>
                            <input type="text" id="profTagline" value="${this.escapeAttr(this.state.company.tagline)}" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                        </div>
                        <div>
                            <label for="profSector" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Target Sector</label>
                            <input type="text" id="profSector" value="${this.escapeAttr(this.state.company.sector)}" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                        </div>
                        <div>
                            <label for="profStage" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Company Round Stage</label>
                            <select id="profStage" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                                <option ${this.state.company.stage === 'Pre-Seed' ? 'selected' : ''}>Pre-Seed</option>
                                <option ${this.state.company.stage === 'Seed' ? 'selected' : ''}>Seed</option>
                                <option ${this.state.company.stage === 'Series A' ? 'selected' : ''}>Series A</option>
                            </select>
                        </div>
                        <div class="founder-span-2">
                            <label for="profUsp" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Unique Value Proposition (USP)</label>
                            <input type="text" id="profUsp" value="${this.escapeAttr(this.state.company.usp)}" placeholder="What makes your product meaningfully stronger?" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                        </div>
                        <div class="founder-span-2">
                            <label for="profCompetition" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Competitors &amp; Alternatives</label>
                            <input type="text" id="profCompetition" value="${this.escapeAttr(this.state.company.competition)}" placeholder="Primary market alternatives" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                        </div>
                        <div class="founder-span-2">
                            <label for="profGtm" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Go-To-Market (GTM) Strategy</label>
                            <textarea id="profGtm" style="width: 100%; height: 84px; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary); resize:none;">${this.escapeHtml(this.state.company.gtm)}</textarea>
                        </div>
                    </div>
                </div>

                <div id="subtab-team" class="profile-subtab">
                    <h3 style="font-size: 1.1rem; font-weight: 600; margin: 0 0 4px 0; color:var(--text-primary); font-family: 'Lora', serif;">Founders &amp; Leadership</h3>
                    <p style="font-size: 0.84rem; color:var(--text-muted); margin: 0 0 22px 0;">Highlight founding background, domain expertise, and leadership roles.</p>
                    
                    <div style="margin-bottom: 24px;">
                        <label for="profStory" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Founder Story &amp; Origin</label>
                        <textarea id="profStory" style="width: 100%; height: 110px; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary); resize: none;">${this.escapeHtml(this.state.company.story)}</textarea>
                    </div>

                    <h4 style="font-weight:600; color:var(--text-primary); margin:0 0 12px 0; font-size:0.95rem;">Active Team Members</h4>
                    <div id="teamContainer" style="margin-bottom:20px;">
                        ${teamRowsHtml}
                    </div>

                    <div style="background:var(--bg-surface-2); padding:20px; border-radius:10px; border:1px solid var(--border-subtle); margin-top:16px;">
                        <h4 style="font-weight:600; color:var(--text-primary); margin:0 0 14px 0; font-size:0.875rem;">Add Team Member</h4>
                        <div class="founder-profile-grid" style="gap:14px; margin-bottom:14px;">
                            <div>
                                <label for="addTeamName" style="display: block; font-size: 0.78rem; font-weight:600; color: var(--text-secondary); margin-bottom: 6px;">Full Name</label>
                                <input type="text" id="addTeamName" style="width: 100%; padding: 9px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary); font-size:0.875rem;">
                            </div>
                            <div>
                                <label for="addTeamRole" style="display: block; font-size: 0.78rem; font-weight:600; color: var(--text-secondary); margin-bottom: 6px;">Role / Title</label>
                                <input type="text" id="addTeamRole" style="width: 100%; padding: 9px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary); font-size:0.875rem;">
                            </div>
                        </div>
                        <div style="margin-bottom:14px;">
                            <label for="addTeamBio" style="display: block; font-size: 0.78rem; font-weight:600; color: var(--text-secondary); margin-bottom: 6px;">Background Summary</label>
                            <input type="text" id="addTeamBio" placeholder="e.g. Ex-FinTech engineering lead, 2x founder" style="width: 100%; padding: 9px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary); font-size:0.875rem;">
                        </div>
                        <button type="button" id="addTeamActionBtn" class="btn btn-secondary" style="font-size:0.85rem;">Add Member</button>
                    </div>
                </div>

                <div id="subtab-financials" class="profile-subtab">
                    <h3 style="font-size: 1.1rem; font-weight: 600; margin: 0 0 4px 0; color:var(--text-primary); font-family: 'Lora', serif;">Financial Metrics &amp; Traction</h3>
                    <p style="font-size: 0.84rem; color:var(--text-muted); margin: 0 0 22px 0;">Provide accurate revenue, burn, and runway figures for investor evaluation.</p>
                    <div class="founder-profile-grid">
                        <div>
                            <label for="profRevStatus" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Revenue Status <span style="color: var(--danger);">*</span></label>
                            <select id="profRevStatus" required style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                                <option value="">Select Status...</option>
                                <option value="Pre-revenue" ${this.state.financials.status === 'Pre-revenue' ? 'selected' : ''}>Pre-revenue</option>
                                <option value="Paid Pilots" ${this.state.financials.status === 'Paid Pilots' ? 'selected' : ''}>Paid Pilots</option>
                                <option value="revenue" ${this.state.financials.status === 'revenue' ? 'selected' : ''}>Revenue Generating</option>
                                <option value="Profitable" ${this.state.financials.status === 'Profitable' ? 'selected' : ''}>Profitable</option>
                            </select>
                        </div>
                        <div>
                            <label for="profMrr" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Monthly Recurring Revenue (MRR) <span style="color: var(--danger);">*</span></label>
                            <input id="profMrr" required type="text" value="${this.escapeAttr(this.state.financials.mrr)}" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                        </div>
                        <div>
                            <label for="profBurn" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Monthly Burn Rate <span style="color: var(--danger);">*</span></label>
                            <input id="profBurn" required type="text" value="${this.escapeAttr(this.state.financials.burn)}" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                        </div>
                        <div>
                            <label for="profRunway" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Runway Estimate (Months)</label>
                            <input id="profRunway" type="number" value="${this.escapeAttr(this.state.financials.runway)}" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                        </div>
                        <div class="founder-span-2">
                            <label for="profTraction" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Traction &amp; Customer Growth Summary</label>
                            <textarea id="profTraction" style="width: 100%; height: 96px; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary); resize: none;">${this.escapeHtml(this.state.financials.traction)}</textarea>
                        </div>
                    </div>
                </div>

                <div id="subtab-raise" class="profile-subtab">
                    <h3 style="font-size: 1.1rem; font-weight: 600; margin: 0 0 4px 0; color:var(--text-primary); font-family: 'Lora', serif;">Raise Details &amp; Growth Plan</h3>
                    <p style="font-size: 0.84rem; color:var(--text-muted); margin: 0 0 22px 0;">Define your capital target, round structure, and deployment plan.</p>
                    <div class="founder-profile-grid">
                        <div>
                            <label for="profRaiseTarget" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Target Round Amount <span style="color: var(--danger);">*</span></label>
                            <input id="profRaiseTarget" required type="text" value="${this.escapeAttr(this.state.raise.target)}" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                        </div>
                        <div>
                            <label for="profRaiseType" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Round Stage</label>
                            <select id="profRaiseType" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                                <option ${this.state.raise.roundType === 'Pre-Seed' ? 'selected' : ''}>Pre-Seed</option>
                                <option ${this.state.raise.roundType === 'Seed' ? 'selected' : ''}>Seed</option>
                                <option ${this.state.raise.roundType === 'Series A' ? 'selected' : ''}>Series A</option>
                            </select>
                        </div>
                        <div>
                            <label for="profValuation" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Pre-Money Valuation</label>
                            <input id="profValuation" type="text" value="${this.escapeAttr(this.state.raise.valuation)}" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                        </div>
                        <div>
                            <label for="profEquity" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Equity Offered</label>
                            <input id="profEquity" type="text" value="${this.escapeAttr(this.state.raise.equity)}" style="width: 100%; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary);">
                        </div>
                        <div class="founder-span-2">
                            <label for="profUseOfFunds" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Use of Funds</label>
                            <textarea id="profUseOfFunds" style="width: 100%; height: 80px; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary); resize: none;">${this.escapeHtml(this.state.raise.useOfFunds)}</textarea>
                        </div>
                        <div class="founder-span-2">
                            <label for="profRaiseNarrative" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px;">Milestone Growth Narrative</label>
                            <textarea id="profRaiseNarrative" placeholder="Key milestones unlocked over the next 18 months" style="width: 100%; height: 96px; padding: 11px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary); resize: none;">${this.escapeHtml(this.state.raise.narrative)}</textarea>
                        </div>
                    </div>
                </div>

                <div style="display: flex; justify-content: flex-end; gap: 12px; border-top:1px solid var(--divider); padding-top:20px; margin-top:24px; flex-wrap: wrap;">
                    <button type="button" id="saveDraftProfileBtn" class="btn btn-secondary" style="padding: 10px 22px; min-height: 40px;">Save Draft</button>
                    <button type="submit" class="btn btn-primary" style="padding: 10px 22px; min-height: 40px;">Save &amp; Validate</button>
                </div>
            </form>
        `;
    }

    getPitchTabHtml() {
        const hasPitch = !!this.state.pitch.videoFile;

        const uploadStateView = !hasPitch ? `
            <div class="founder-card founder-pitch-grid" style="padding: 28px 32px; margin-bottom: 24px;">
                <div>
                    <h3 style="font-size: 1.2rem; font-weight: 600; margin: 0 0 8px 0; color: var(--text-primary); font-family: 'Lora', serif;">Upload 9:16 Elevator Pitch</h3>
                    <p style="color: var(--text-secondary); font-size: 0.875rem; margin: 0 0 20px 0; line-height: 1.5;">Upload your vertical founder pitch video. Uploaded videos remain unlisted until your KYC verification and profile are published to the investor feed.</p>
                    
                    <div id="pitchUploadCard" style="border: 2px dashed var(--border-subtle); background: var(--bg-base); padding: 28px; border-radius: 12px; text-align: center; cursor: pointer; transition: border-color 0.2s;" onmouseover="this.style.borderColor='var(--brand-secondary)'" onmouseout="this.style.borderColor='var(--border-subtle)'">
                        <input type="file" id="pitchVideoUploader" style="display: none;" accept="video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm" aria-label="Upload founder pitch video">
                        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="var(--brand-secondary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 10px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                        <h4 style="font-size: 0.92rem; font-weight: 600; color: var(--text-primary); margin: 0 0 4px 0;">Drag &amp; drop your vertical pitch</h4>
                        <p style="font-size: 0.78rem; color: var(--text-muted); margin: 0 0 14px 0;">MP4, MOV, or WebM · Under 3 minutes · Max 500MB</p>
                        <button id="browseVideoBtn" type="button" class="btn btn-secondary" style="font-size: 0.82rem; padding: 7px 16px; min-height: 34px;">Browse Files</button>
                    </div>
                    <div id="pitchUploadError" role="alert" style="display: none; margin-top: 12px; padding: 10px 14px; border-radius: 8px; background: var(--danger-soft); border: 1px solid var(--danger); color: var(--danger); font-size: 0.82rem; font-weight: 500;"></div>
                </div>
                <div class="founder-pitch-preview-pane">
                    <div style="width: 132px; height: 224px; background: #eef4f1; border: 2px dashed rgba(46,107,89,0.28); border-radius: 12px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line></svg>
                        <span style="font-size: 0.68rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em;">9:16 Frame</span>
                    </div>
                    <span style="font-size: 0.78rem; color: var(--text-muted); margin-top: 12px; font-weight: 500;">No video uploaded yet</span>
                </div>
            </div>
        ` : `
            <div class="founder-pitch-uploaded-grid" style="margin-bottom: 24px;">
                <div class="founder-card" style="padding:24px; display:flex; flex-direction:column; align-items:center; margin-bottom: 0;">
                    <div style="position:relative; width:100%; max-width:260px; aspect-ratio:9/16; background:#111827; border-radius:12px; overflow:hidden; display:flex; align-items:center; justify-content:center; border:2px solid var(--brand-secondary);">
                        <div id="mockVideoPlayBtn" style="width:60px; height:60px; border-radius:50%; background:var(--brand-secondary); display:flex; align-items:center; justify-content:center; font-size:1.35rem; color:#ffffff; cursor:pointer; z-index:10; border:2px solid #fff;">▶</div>
                        <div style="position:absolute; bottom:12px; left:12px; right:12px; z-index:5; background:rgba(17,24,39,0.78); padding:8px 10px; border-radius:6px; display:flex; flex-direction:column; gap:4px;">
                            <div style="font-size:0.75rem; font-weight:600; color:#fff;">${this.escapeHtml(this.state.company.name)} Pitch</div>
                            <div style="width:100%; height:4px; background:rgba(255,255,255,0.28); border-radius:2px; overflow:hidden;">
                                <div style="width:30%; height:100%; background:#48c78e;"></div>
                            </div>
                        </div>
                    </div>
                    <div style="margin-top:16px; text-align:center;">
                        <div style="font-weight:600; font-size:0.875rem; color:var(--text-primary);">${this.escapeHtml(this.state.pitch.videoFile.name)}</div>
                        <div style="font-size:0.75rem; color:var(--text-muted); margin-top:4px;">${this.escapeHtml(this.state.pitch.videoFile.size)} • Uploaded ${this.escapeHtml(this.state.pitch.videoFile.date)}</div>
                        <button id="deletePitchBtn" class="btn btn-secondary" style="margin-top:14px; color:var(--danger); border-color:var(--danger-soft); font-size:0.78rem; padding:6px 14px; min-height: 32px;">Remove Video</button>
                    </div>
                </div>

                <div style="display:flex; flex-direction:column; gap:20px;">
                    <div class="founder-card" style="padding:24px; margin-bottom: 0;">
                        <h4 style="font-weight:600; color:var(--text-primary); margin:0 0 12px 0;">Thumbnail Frame</h4>
                        <div style="display:flex; gap:12px;">
                            <div class="thumb-opt ${this.state.pitch.thumbnail === 'mock_cover_1.jpg' ? 'selected' : ''}" data-thumb="mock_cover_1.jpg" style="width:64px; aspect-ratio:9/16; background:#1c4b3d; color:#ffffff; border-radius:6px; border:2px solid ${this.state.pitch.thumbnail === 'mock_cover_1.jpg' ? 'var(--brand-secondary)' : 'transparent'}; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:0.7rem; font-weight:600;">Cover 1</div>
                            <div class="thumb-opt ${this.state.pitch.thumbnail === 'mock_cover_2.jpg' ? 'selected' : ''}" data-thumb="mock_cover_2.jpg" style="width:64px; aspect-ratio:9/16; background:#2e6b59; color:#ffffff; border-radius:6px; border:2px solid ${this.state.pitch.thumbnail === 'mock_cover_2.jpg' ? 'var(--brand-secondary)' : 'transparent'}; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:0.7rem; font-weight:600;">Cover 2</div>
                            <div class="thumb-opt ${this.state.pitch.thumbnail === 'mock_cover_3.jpg' ? 'selected' : ''}" data-thumb="mock_cover_3.jpg" style="width:64px; aspect-ratio:9/16; background:#374151; color:#ffffff; border-radius:6px; border:2px solid ${this.state.pitch.thumbnail === 'mock_cover_3.jpg' ? 'var(--brand-secondary)' : 'transparent'}; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:0.7rem; font-weight:600;">Cover 3</div>
                        </div>
                    </div>

                    <div class="founder-card" style="padding:24px; flex:1; display:flex; flex-direction:column; margin-bottom: 0;">
                        <label for="profTranscript" style="font-weight:600; color:var(--text-primary); margin-bottom:10px; display:block;">Pitch Summary &amp; Transcript</label>
                        <textarea id="profTranscript" style="width: 100%; flex:1; min-height: 120px; padding: 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary); resize: none; font-size:0.875rem; font-family:inherit; line-height:1.5;">${this.escapeHtml(this.state.pitch.transcript)}</textarea>
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px; gap:12px; flex-wrap:wrap;">
                            <span style="font-size:0.75rem; color:var(--text-muted);">Shown alongside your pitch in investor review views.</span>
                            <button id="saveTranscriptBtn" class="btn btn-secondary" style="font-size:0.78rem; padding:6px 14px; min-height: 32px;">Save Transcript</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        return `
            ${uploadStateView}

            <div class="founder-pitch-grid" style="align-items: start;">
                <div class="founder-card" style="margin-bottom: 0; padding: 28px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; gap: 12px; flex-wrap: wrap;">
                        <h3 style="font-size: 1.1rem; font-weight: 600; color: var(--text-primary); font-family: 'Lora', serif; margin: 0;">Submission Status</h3>
                        <span class="${hasPitch ? 'status-success' : 'status-warning'}" style="font-weight: 600;">${hasPitch ? 'Video Uploaded' : 'Upload Required'}</span>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 10px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; background: #f9fbfa; border: 1px solid var(--border-subtle); border-radius: 8px; font-size: 0.86rem;">
                            <span style="font-weight: 500; color: var(--text-primary);">Vertical 9:16 video asset</span>
                            <span class="${hasPitch ? 'status-success' : 'status-danger'}">${hasPitch ? 'Ready' : 'Missing'}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; background: #f9fbfa; border: 1px solid var(--border-subtle); border-radius: 8px; font-size: 0.86rem;">
                            <span style="font-weight: 500; color: var(--text-primary);">KYC publish eligibility</span>
                            <span class="${this.state.kycVerified ? 'status-success' : 'status-warning'}">${this.state.kycVerified ? 'Verified' : 'KYC Pending'}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; background: #f9fbfa; border: 1px solid var(--border-subtle); border-radius: 8px; font-size: 0.86rem;">
                            <span style="font-weight: 500; color: var(--text-primary);">Investor feed visibility</span>
                            <span class="${this.isWorkspaceLive() ? 'status-success' : (hasPitch && !this.state.kycVerified ? 'status-danger' : 'status-warning')}">${this.isWorkspaceLive() ? 'Live on Feed' : (hasPitch && !this.state.kycVerified ? 'Unlisted — Complete KYC to Go Live' : 'Unlisted Draft')}</span>
                        </div>
                    </div>
                    ${hasPitch && !this.state.kycVerified ? `
                        <div style="margin-top: 14px; padding: 14px; border-radius: 8px; background: var(--danger-soft); border: 1px solid var(--danger); display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
                            <span style="font-size: 0.82rem; color: var(--danger); font-weight: 500;">Your pitch video is saved privately, but KYC verification is required before investors can view it.</span>
                            <button type="button" class="btn btn-primary onboard-trigger" style="font-size: 0.78rem; padding: 6px 14px; min-height: 32px;">Complete KYC</button>
                        </div>
                    ` : ''}
                </div>
                
                <div class="founder-card" style="margin-bottom: 0; padding: 28px;">
                    <h3 style="font-size: 1.1rem; font-weight: 600; color: var(--text-primary); font-family: 'Lora', serif; margin: 0 0 16px 0;">Recording Best Practices</h3>
                    <div style="display: flex; flex-direction: column; gap: 12px;">
                        <div style="background: #f9fbfa; border: 1px solid var(--border-subtle); padding: 14px 16px; border-radius: 8px;">
                            <h4 style="font-size: 0.86rem; font-weight: 600; color: var(--text-primary); margin: 0 0 4px 0;">Clear Hook &amp; Ask</h4>
                            <p style="font-size: 0.78rem; color: var(--text-secondary); margin: 0; line-height: 1.45;">Open with the core problem, state traction metrics within the first 20 seconds, and close with your round target.</p>
                        </div>
                        <div style="background: #f9fbfa; border: 1px solid var(--border-subtle); padding: 14px 16px; border-radius: 8px;">
                            <h4 style="font-size: 0.86rem; font-weight: 600; color: var(--text-primary); margin: 0 0 4px 0;">Framing &amp; Audio</h4>
                            <p style="font-size: 0.78rem; color: var(--text-secondary); margin: 0; line-height: 1.45;">Record vertically (9:16) in a quiet, well-lit room under 3 minutes for optimal completion by reviewing investors.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getDocumentsTabHtml() {
        const isLive = this.isWorkspaceLive();
        const totalDocs = this.state.documents.length;
        const approvedDocs = this.state.documents.filter(d => d.status === 'Approved').length;
        const sharedDocs = isLive ? this.state.documents.filter(d => Array.isArray(d.sharedWith) && d.sharedWith.length > 0).length : 0;
        const activeFilter = this.docFilter || 'all';
        const normalizeDocCategory = (cat) => {
            const c = String(cat || '').trim().toLowerCase();
            if (c === 'financials' || c === 'financial documents') return 'financial documents';
            if (c === 'governance' || c === 'company registration' || c === 'company documents') return 'company registration';
            if (c === 'legal' || c === 'legal documents') return 'legal documents';
            if (c === 'pitch' || c === 'pitch documents') return 'pitch documents';
            if (c === 'operations' || c === 'business operations') return 'business operations';
            return c || 'other';
        };
        const filteredDocs = this.state.documents.filter(d => {
            if (activeFilter === 'all') return true;
            if (activeFilter === 'Approved') return d.status === 'Approved';
            if (activeFilter === 'Pending') return d.status !== 'Approved';
            return normalizeDocCategory(d.category) === normalizeDocCategory(activeFilter);
        });

        const rowsHtml = filteredDocs.length === 0
            ? `<tr><td colspan="6" style="padding: 28px 20px; text-align: center; font-size: 0.875rem; color: var(--text-muted);">No documents match the selected filter.</td></tr>`
            : filteredDocs.map(d => {
            const statusBadge = d.status === 'Approved' ? 
                `<span class="status-success">Approved</span>` : 
                `<span class="status-warning">Pending Review</span>`;
                
            const matchedDeals = isLive ? this.state.pipeline.filter(deal => deal.stage !== 'Closed Lost') : [];
            const shareCheckboxesHtml = matchedDeals.map(deal => {
                const isShared = d.sharedWith.includes(deal.investor);
                return `
                    <label style="display:flex; align-items:center; gap:8px; font-size:0.78rem; color:var(--text-primary); padding:6px 10px; border-radius:6px; cursor:pointer; width: 100%; transition: background 0.15s;" onmouseover="this.style.background='#edf3f0';" onmouseout="this.style.background='transparent';">
                        <input type="checkbox" class="doc-share-toggle" data-doc-id="${d.id}" data-investor="${deal.investor}" ${isShared ? 'checked' : ''} style="accent-color: var(--brand-secondary); cursor: pointer; width: 14px; height: 14px;">
                        <span>${deal.investor}</span>
                    </label>
                `;
            }).join('');

            const sharedCount = isLive ? d.sharedWith.length : 0;
            const accessTriggerHtml = sharedCount === 0 ? `
                <div style="display:inline-flex; align-items:center; gap:6px; font-size:0.75rem; color:var(--text-muted); background:var(--bg-surface-2); border:1px solid var(--border-subtle); padding:6px 12px; border-radius:6px; font-weight:500; min-height:32px;">
                    ${ICONS.lock}
                    <span>Private</span>
                    <span style="font-size: 9px; color: var(--text-muted); opacity: 0.6;">▼</span>
                </div>
            ` : `
                <div style="display:inline-flex; align-items:center; gap:6px; font-size:0.75rem; color:var(--brand-secondary); background:var(--brand-secondary-soft); border:1px solid rgba(46, 107, 89, 0.25); padding:6px 12px; border-radius:6px; font-weight:600; min-height:32px;">
                    <span>Shared (${sharedCount} VC${sharedCount === 1 ? '' : 's'})</span>
                    <span style="font-size: 9px; color: var(--brand-secondary); opacity: 0.8;">▼</span>
                </div>
            `;

            const dropdownMatrixHtml = !isLive
                ? `<span class="status-warning" style="white-space:nowrap;">Unlisted until live</span>`
                : `
                <details class="access-dropdown" style="position: relative; display: inline-block;">
                    <summary style="list-style: none; outline: none; cursor: pointer;">
                        ${accessTriggerHtml}
                    </summary>
                    <div class="access-popover" style="position: absolute; right: 0; top: calc(100% + 6px); background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 4px; z-index: 100; min-width: 220px; box-shadow: 0 12px 28px rgba(17,24,39,0.12);">
                        <div style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 4px; border-bottom: 1px solid var(--border-subtle); padding-bottom: 6px; letter-spacing: 0.05em;">Investor Access Control</div>
                        ${shareCheckboxesHtml || '<span style="font-size:0.75rem; color:var(--text-muted); padding: 4px;">No active matches</span>'}
                        <div style="margin-top: 6px; padding-top: 8px; border-top: 1px solid var(--border-subtle); display: flex; flex-direction: column; gap: 6px;">
                            <label style="font-size: 0.72rem; color: var(--text-secondary); display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                                <span>Access expiry</span>
                                <select class="doc-expiry-select" data-doc-id="${d.id}" style="padding: 3px 6px; font-size: 0.72rem; border: 1px solid var(--border-subtle); border-radius: 4px; background: var(--bg-base); color: var(--text-primary);">
                                    <option value="" ${!d.expiresAt ? 'selected' : ''}>No expiry</option>
                                    <option value="3">3 days</option>
                                    <option value="7">7 days</option>
                                    <option value="30">30 days</option>
                                </select>
                            </label>
                            <label style="display: flex; align-items: center; gap: 6px; font-size: 0.72rem; color: var(--text-secondary); cursor: pointer;">
                                <input type="checkbox" class="doc-download-toggle" data-doc-id="${d.id}" ${d.allowDownload !== false ? 'checked' : ''} style="accent-color: var(--brand-secondary); width: 13px; height: 13px;">
                                <span>Allow investor downloads</span>
                            </label>
                        </div>
                    </div>
                </details>
            `;

            return `
                <tr style="border-bottom: 1px solid var(--border-subtle);">
                    <td style="padding: 16px 20px; font-size: 0.875rem; font-weight: 600; color:var(--text-primary);">${this.escapeHtml(d.name)} <span style="font-size:0.75rem; font-weight:400; color:var(--text-muted); margin-left:4px;">(${this.escapeHtml(d.size)})</span></td>
                    <td style="padding: 16px 20px; font-size: 0.85rem; color: var(--text-secondary);">${this.escapeHtml(d.category)}</td>
                    <td style="padding: 16px 20px; font-size: 0.85rem; color: var(--text-secondary);">${this.escapeHtml(d.type)}</td>
                    <td style="padding: 16px 20px;">${statusBadge}</td>
                    <td style="padding: 16px 20px;">${dropdownMatrixHtml}</td>
                    <td style="padding: 16px 20px; white-space: nowrap;">
                        <div style="display:inline-flex; align-items:center; gap:6px;">
                            <button type="button" class="btn btn-secondary doc-view-btn" data-doc-id="${d.id}" style="min-height:30px; padding:4px 10px; font-size:0.75rem;">View</button>
                            ${sharedCount > 0 ? `<button type="button" class="btn btn-secondary doc-revoke-all-btn" data-doc-id="${d.id}" style="min-height:30px; padding:4px 10px; font-size:0.75rem; color:#b45309; border-color:rgba(180,83,9,0.3);">Revoke</button>` : ''}
                            <button type="button" class="btn btn-secondary doc-delete-btn" data-doc-id="${d.id}" style="min-height:30px; padding:4px 10px; font-size:0.75rem; color:#b91c1c; border-color:rgba(185,28,28,0.28);">Delete</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        const filterPills = [
            { id: 'all', label: `All (${totalDocs})` },
            { id: 'Company Registration', label: 'Registration' },
            { id: 'Financial Documents', label: 'Financials' },
            { id: 'Pitch Documents', label: 'Pitch Docs' },
            { id: 'Business Operations', label: 'Operations' },
            { id: 'Legal Documents', label: 'Legal' },
            { id: 'Other', label: 'Other' },
            { id: 'Approved', label: `Approved (${approvedDocs})` },
            { id: 'Pending', label: `Pending (${totalDocs - approvedDocs})` }
        ].map(f => {
            const isActive = activeFilter === f.id;
            return `<button type="button" class="doc-filter-btn" data-filter="${f.id}" style="padding:6px 14px; border-radius:999px; font-size:0.78rem; font-weight:600; cursor:pointer; border:1px solid ${isActive ? 'var(--brand-secondary)' : 'var(--border-subtle)'}; background:${isActive ? 'var(--brand-secondary)' : 'var(--bg-surface)'}; color:${isActive ? '#fff' : 'var(--text-secondary)'}; transition:all 0.15s;">${f.label}</button>`;
        }).join('');

        return `
            <div class="founder-kpi-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr)); margin-bottom: 24px;">
                <div class="founder-kpi-card" style="cursor: default;">
                    <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em;">Vault Files</span>
                    <span style="font-size: 1.65rem; font-weight: 700; color: var(--text-primary); font-variant-numeric: tabular-nums;">${totalDocs}</span>
                </div>
                <div class="founder-kpi-card" style="cursor: default;">
                    <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em;">Verified Documents</span>
                    <span style="font-size: 1.65rem; font-weight: 700; color: var(--success); font-variant-numeric: tabular-nums;">${approvedDocs}</span>
                </div>
                <div class="founder-kpi-card" style="cursor: default;">
                    <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em;">Actively Shared</span>
                    <span style="font-size: 1.65rem; font-weight: 700; color: var(--brand-secondary); font-variant-numeric: tabular-nums;">${sharedDocs}</span>
                </div>
            </div>

            <div class="file-upload-card" id="docDropZone" style="background: var(--bg-surface); border: 1.5px dashed rgba(46, 107, 89, 0.35); padding: 28px 24px; border-radius: 14px; text-align: center; margin-bottom: 24px; transition: border-color 0.2s, background 0.2s; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 8px;" onmouseover="this.style.borderColor='var(--brand-secondary)'; this.style.background='#f9fbfa';" onmouseout="this.style.borderColor='rgba(46, 107, 89, 0.35)'; this.style.background='var(--bg-surface)';">
                <div style="width: 42px; height: 42px; border-radius: 10px; background: var(--brand-secondary-soft); display: flex; align-items: center; justify-content: center; color: var(--brand-secondary); margin-bottom: 4px;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                </div>
                <h4 style="font-size:1rem; font-weight:600; color:var(--text-primary); margin:0;">Upload Diligence Documents</h4>
                <p style="font-size:0.84rem; color:var(--text-secondary); margin:0; max-width: 460px;">Select a document category first. Supported formats: PDF, XLSX, CSV, or ZIP up to 100MB.</p>
                <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:10px; margin-top:8px;">
                    <select id="vaultDocCategory" aria-label="Document category" style="min-height:36px; padding:6px 12px; border:1px solid var(--border-subtle); border-radius:8px; background:var(--bg-base); color:var(--text-primary); font-size:0.84rem;">
                        <option value="">Select Category *</option>
                        <option value="Company Registration">Company Registration</option>
                        <option value="Financial Documents">Financial Documents</option>
                        <option value="Pitch Documents">Pitch Documents</option>
                        <option value="Business Operations">Business Operations</option>
                        <option value="Legal Documents">Legal Documents</option>
                        <option value="Other">Other</option>
                    </select>
                    <input type="file" id="vaultDocUploader" style="display:none;" accept=".pdf,.xlsx,.csv,.zip" aria-label="Upload diligence vault document">
                    <button type="button" id="browseVaultBtn" class="btn btn-secondary" style="min-height: 36px; padding: 7px 16px; font-size: 0.84rem;">Select File</button>
                </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:14px;">
                <div style="display:flex; flex-wrap:wrap; gap:8px;">${filterPills}</div>
                <span style="font-size:0.78rem; color:var(--text-muted);">${filteredDocs.length} of ${totalDocs} document${totalDocs === 1 ? '' : 's'} shown</span>
            </div>

            <div class="founder-table-wrap founder-card" style="padding: 0; overflow-x: auto; margin-bottom: 0;">
                <table style="width: 100%; min-width: 760px; text-align: left; border-collapse: collapse;">
                    <thead>
                        <tr style="border-bottom: 1px solid var(--border-subtle); background: #edf3f0;">
                            <th style="padding: 14px 20px; font-size: 0.72rem; text-transform: uppercase; color: var(--text-muted); font-weight: 700; letter-spacing: 0.04em;">Document</th>
                            <th style="padding: 14px 20px; font-size: 0.72rem; text-transform: uppercase; color: var(--text-muted); font-weight: 700; letter-spacing: 0.04em;">Category</th>
                            <th style="padding: 14px 20px; font-size: 0.72rem; text-transform: uppercase; color: var(--text-muted); font-weight: 700; letter-spacing: 0.04em;">Requirement</th>
                            <th style="padding: 14px 20px; font-size: 0.72rem; text-transform: uppercase; color: var(--text-muted); font-weight: 700; letter-spacing: 0.04em;">Verification</th>
                            <th style="padding: 14px 20px; font-size: 0.72rem; text-transform: uppercase; color: var(--text-muted); font-weight: 700; letter-spacing: 0.04em;">Investor Access</th>
                            <th style="padding: 14px 20px; font-size: 0.72rem; text-transform: uppercase; color: var(--text-muted); font-weight: 700; letter-spacing: 0.04em;">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>
            </div>
        `;
    }

    getPipelineTabHtml() {
        const parseAmount = (str) => {
            if (!str) return 0;
            return parseInt(str.replace(/[^0-9]/g, '')) || 0;
        };

        const formatAmount = (num) => {
            if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
            if (num >= 1000) return `$${(num / 1000).toFixed(0)}K`;
            return `$${num}`;
        };

        const isLive = this.isWorkspaceLive();
        const readinessScore = this.getReadinessScore();
        const blockers = this.getOpenBlockers();
        const activePipeline = isLive ? this.state.pipeline.filter(d => d.stage !== 'Closed Lost') : [];
        const diligenceCount = activePipeline.filter(d => d.stage === 'Diligence').length;
        const totalPipelineVal = activePipeline.reduce((sum, d) => sum + parseAmount(d.potentialAmount), 0);

        if (!isLive) {
            let lockTitle = 'Investor Pipeline Locked Until 100% Readiness & KYC';
            let lockDesc = `Complete all profile requirements and KYC verification (currently ${readinessScore}% ready) before your startup appears on the investor discovery feed or generates pipeline interest.`;
            let ctaHtml = `<button class="btn btn-primary nav-trigger" data-target="readiness" style="font-size: 0.85rem; padding: 9px 18px;">View Launch Checklist</button>`;

            if (!this.state.kycVerified && this.isPitchComplete()) {
                lockTitle = 'KYC Verification Required Before Pipeline Opens';
                lockDesc = 'Your 9:16 video pitch is uploaded as an unlisted draft. Complete KYC verification so your pitch goes live to investors and opens pipeline activity.';
                ctaHtml = `<button type="button" class="btn btn-primary onboard-trigger" style="font-size: 0.85rem; padding: 9px 18px;">Complete KYC Verification</button>`;
            } else if (!this.isPitchComplete()) {
                lockTitle = 'Video Pitch Required to Enter Investor Discovery';
                lockDesc = `You have not uploaded your 9:16 elevator pitch video yet (${readinessScore}% readiness). Investors cannot view or show interest in your startup until your pitch and 100% readiness checklist are complete.`;
                ctaHtml = `<button class="btn btn-primary nav-trigger" data-target="pitch" style="font-size: 0.85rem; padding: 9px 18px;">Upload 9:16 Pitch Video</button>`;
            } else if (this.isReadyToPublish() && !this.state.published) {
                lockTitle = 'Profile 100% Ready — Publish to Start Matching';
                lockDesc = 'KYC verification, profile details, and your 9:16 pitch video are complete. Publish your startup to enter the live investor discovery feed.';
                ctaHtml = `<button type="button" id="pipelinePublishBtn" class="btn btn-primary" style="font-size: 0.85rem; padding: 9px 18px;">Publish Profile Live</button>`;
            }

            return `
                <div class="founder-kpi-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr)); margin-bottom: 24px;">
                    <div class="founder-kpi-card" style="cursor: default;">
                        <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em;">Active Matches</span>
                        <span style="font-size: 1.65rem; font-weight: 700; color: var(--text-muted); font-variant-numeric: tabular-nums;">0</span>
                    </div>
                    <div class="founder-kpi-card" style="cursor: default;">
                        <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em;">In Diligence</span>
                        <span style="font-size: 1.65rem; font-weight: 700; color: var(--text-muted); font-variant-numeric: tabular-nums;">0</span>
                    </div>
                    <div class="founder-kpi-card" style="cursor: default;">
                        <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em;">Indicated Capital</span>
                        <span style="font-size: 1.65rem; font-weight: 700; color: var(--text-muted); font-variant-numeric: tabular-nums;">$0</span>
                    </div>
                </div>

                <div class="founder-card" style="padding: 40px 32px; text-align: center; margin-bottom: 0;">
                    <div style="width: 48px; height: 48px; border-radius: 12px; background: #edf3f0; color: var(--brand-secondary); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 14px;">
                        ${ICONS.lock}
                    </div>
                    <h3 style="font-size: 1.2rem; font-weight: 600; color: var(--text-primary); margin: 0 0 8px 0; font-family: 'Lora', serif;">${lockTitle}</h3>
                    <p style="font-size: 0.9rem; color: var(--text-secondary); margin: 0 auto 22px auto; max-width: 560px; line-height: 1.55;">${lockDesc}</p>
                    <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
                        ${ctaHtml}
                        ${blockers.length > 0 ? `<button class="btn btn-secondary nav-trigger" data-target="readiness" style="font-size: 0.85rem; padding: 9px 16px;">Check Readiness (${readinessScore}%)</button>` : ''}
                    </div>
                </div>
            `;
        }

        const coordinationNotice = `
            <div style="background: var(--brand-secondary-soft); border: 1px solid rgba(46, 107, 89, 0.28); color: var(--text-primary); padding: 14px 20px; border-radius: 10px; margin-bottom: 24px; font-size: 0.85rem;">
                <strong style="color: var(--brand-secondary);">Platform-Coordinated Opt-In:</strong>
                <span style="color: var(--text-secondary); margin-left: 4px;">Your KYC-verified profile and pitch video are live. Investors review your pitch privately and request coordinated introductions here.</span>
            </div>
        `;

        const stages = ['Matched', 'Requested Intro', 'Intro Approved', 'Meeting Scheduled', 'Diligence', 'Closed Won', 'Closed Lost'];
        const visibleStages = stages.filter(stage => this.state.pipeline.some(d => d.stage === stage));
        const stageColumnsHtml = visibleStages.map(stage => {
            const deals = this.state.pipeline.filter(d => d.stage === stage);
            const totalVal = deals.reduce((sum, d) => sum + parseAmount(d.potentialAmount), 0);
            const totalPotentialStr = totalVal > 0 ? formatAmount(totalVal) : '';

            const cardsHtml = deals.map(d => {
                const isActionable = d.urgency === 'high';
                const actionBtnClass = isActionable ? 'btn-primary' : 'btn-secondary';

                return `
                    <div class="investor-card" style="background: #f9fbfa; border: 1px solid var(--border-subtle); padding: 16px; border-radius: 10px; border-top: 2px solid ${stage === 'Closed Won' ? 'var(--success)' : stage === 'Closed Lost' ? 'var(--danger)' : 'var(--brand-secondary)'};">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px; gap: 8px;">
                            <h4 style="font-size: 0.92rem; font-weight: 600; color:var(--text-primary); margin:0;">${this.escapeHtml(d.investor)}</h4>
                            <span style="font-size: 0.82rem; font-weight: 700; color: var(--text-primary); white-space: nowrap; font-variant-numeric: tabular-nums;">${this.escapeHtml(d.potentialAmount)}</span>
                        </div>
                        
                        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 10px; flex-wrap: wrap;">
                            <span style="font-size: 0.7rem; font-weight: 600; color: var(--brand-secondary); background: var(--brand-secondary-soft); padding: 2px 8px; border-radius: 4px;">${d.score}% Fit</span>
                            <span style="font-size: 0.7rem; font-weight: 500; color: var(--text-muted);">${this.escapeHtml(d.firmType)}</span>
                        </div>
 
                        <p style="font-size: 0.78rem; color: var(--text-secondary); margin: 0 0 12px 0; line-height: 1.45;">
                            ${this.escapeHtml(d.notes)}
                        </p>
 
                        <div style="font-size: 0.72rem; color: var(--text-muted); margin-bottom: 12px; border-top: 1px solid var(--border-subtle); padding-top: 8px;">
                            Updated ${this.escapeHtml(d.lastUpdated)}
                        </div>
 
                        <div class="task-card-inline-actions">
                            <button class="deal-action-trigger-btn btn ${actionBtnClass}" data-deal-id="${d.id}" style="flex: 1; font-size: 0.78rem; font-weight: 600; min-height: 34px; padding: 6px 12px; border-radius: 6px;">
                                ${this.escapeHtml(d.nextAction)}
                            </button>
                            <button class="view-deal-details-btn btn btn-secondary" data-deal-id="${d.id}" title="View Details" aria-label="View deal details" style="width: 34px; height: 34px; min-height: 34px; min-width: 34px; padding: 0; display: inline-flex; align-items: center; justify-content: center; border-radius: 6px; flex-shrink: 0;">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');

            const potentialBadge = totalPotentialStr ? `<span style="font-size:0.72rem; color:var(--text-secondary); background:var(--bg-surface); border:1px solid var(--border-subtle); padding:2px 8px; border-radius:999px; font-weight:600; font-variant-numeric: tabular-nums;">${totalPotentialStr}</span>` : '';

            let colBorder = 'var(--brand-secondary)';
            if (stage === 'Closed Won') colBorder = 'var(--success)';
            else if (stage === 'Closed Lost') colBorder = 'var(--danger)';

            return `
                <div class="kanban-col" style="background: var(--bg-surface); border: 1px solid var(--border-subtle); border-top: 3px solid ${colBorder}; min-width: 290px; flex: 1; border-radius: 12px; display: flex; flex-direction: column; max-height: 760px;">
                    <div class="kanban-header" style="padding: 14px 16px; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items: center; gap: 8px; background: #edf3f0; border-top-left-radius: 9px; border-top-right-radius: 9px;">
                        <div>
                            <div style="color:var(--text-primary); font-size:0.875rem; font-weight:600;">${stage}</div>
                            <div style="font-size: 0.72rem; color: var(--text-muted); font-weight: 500;">${deals.length} investor${deals.length === 1 ? '' : 's'}</div>
                        </div>
                        ${potentialBadge}
                    </div>
                    <div class="kanban-cards" style="padding: 14px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 12px;">
                        ${cardsHtml}
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="founder-kpi-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr)); margin-bottom: 20px;">
                <div class="founder-kpi-card" style="cursor: default;">
                    <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em;">Active Matches</span>
                    <span style="font-size: 1.65rem; font-weight: 700; color: var(--text-primary); font-variant-numeric: tabular-nums;">${activePipeline.length}</span>
                </div>
                <div class="founder-kpi-card" style="cursor: default;">
                    <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em;">In Diligence</span>
                    <span style="font-size: 1.65rem; font-weight: 700; color: var(--brand-secondary); font-variant-numeric: tabular-nums;">${diligenceCount}</span>
                </div>
                <div class="founder-kpi-card" style="cursor: default;">
                    <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em;">Indicated Capital</span>
                    <span style="font-size: 1.65rem; font-weight: 700; color: var(--text-primary); font-variant-numeric: tabular-nums;">${formatAmount(totalPipelineVal)}</span>
                </div>
            </div>

            ${coordinationNotice}

            <div class="kanban-board">
                ${stageColumnsHtml || '<div class="founder-card" style="width:100%; text-align:center; padding:48px; color:var(--text-muted);">Your KYC-verified profile and pitch video are live. Confirmed investor interest and matched deals appear here as investors review your pitch.</div>'}
            </div>

            <div class="founder-card" style="margin-top: 24px; margin-bottom: 0; padding: 24px 28px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:14px;">
                    <div>
                        <h3 style="font-size:1.1rem; font-weight:600; color:var(--text-primary); margin:0 0 2px 0; font-family:'Lora', serif;">Investment Offers</h3>
                        <p style="font-size:0.82rem; color:var(--text-muted); margin:0;">Formal offers are tracked separately from initial investor interest and are not treated as completed funding.</p>
                    </div>
                </div>
                <div class="founder-table-wrap" style="margin-bottom:16px;">
                    <table style="width:100%; min-width:520px; text-align:left; border-collapse:collapse;">
                        <thead>
                            <tr style="border-bottom:1px solid var(--border-subtle); background:#edf3f0;">
                                <th style="padding:10px 14px; font-size:0.72rem; text-transform:uppercase; color:var(--text-muted);">Investor</th>
                                <th style="padding:10px 14px; font-size:0.72rem; text-transform:uppercase; color:var(--text-muted);">Amount</th>
                                <th style="padding:10px 14px; font-size:0.72rem; text-transform:uppercase; color:var(--text-muted);">Valuation</th>
                                <th style="padding:10px 14px; font-size:0.72rem; text-transform:uppercase; color:var(--text-muted);">Status</th>
                                <th style="padding:10px 14px; font-size:0.72rem; text-transform:uppercase; color:var(--text-muted);">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${(Array.isArray(this.state.offers) && this.state.offers.length > 0)
                                ? this.state.offers.map(o => `
                                    <tr style="border-bottom:1px solid var(--border-subtle);">
                                        <td style="padding:10px 14px; font-weight:600; font-size:0.85rem; color:var(--text-primary);">${this.escapeHtml(o.investor)}</td>
                                        <td style="padding:10px 14px; font-size:0.85rem; color:var(--text-primary);">${this.escapeHtml(o.amount)}</td>
                                        <td style="padding:10px 14px; font-size:0.85rem; color:var(--text-secondary);">${this.escapeHtml(o.valuation || 'TBD')}</td>
                                        <td style="padding:10px 14px;"><span class="${o.status === 'Accepted' ? 'status-success' : o.status === 'Declined' ? 'status-danger' : 'status-warning'}">${this.escapeHtml(o.status)}</span></td>
                                        <td style="padding:10px 14px; font-size:0.8rem; color:var(--text-muted);">${this.escapeHtml(o.date || 'Today')}</td>
                                    </tr>`).join('')
                                : `<tr><td colspan="5" style="padding:18px; text-align:center; color:var(--text-muted); font-size:0.85rem;">No formal offers recorded yet.</td></tr>`}
                        </tbody>
                    </table>
                </div>
                <form id="recordOfferForm" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:10px; align-items:end;">
                    <input id="offerInvestor" type="text" placeholder="Investor / Fund" required style="padding:8px 10px; border:1px solid var(--border-subtle); border-radius:6px; background:var(--bg-base); color:var(--text-primary); font-size:0.84rem;">
                    <input id="offerAmount" type="text" placeholder="Amount (e.g. ₹50L)" required style="padding:8px 10px; border:1px solid var(--border-subtle); border-radius:6px; background:var(--bg-base); color:var(--text-primary); font-size:0.84rem;">
                    <input id="offerValuation" type="text" placeholder="Valuation (optional)" style="padding:8px 10px; border:1px solid var(--border-subtle); border-radius:6px; background:var(--bg-base); color:var(--text-primary); font-size:0.84rem;">
                    <select id="offerStatus" style="padding:8px 10px; border:1px solid var(--border-subtle); border-radius:6px; background:var(--bg-base); color:var(--text-primary); font-size:0.84rem;">
                        <option>Under Review</option>
                        <option>Negotiation</option>
                        <option>Agreement Pending</option>
                        <option>Accepted</option>
                        <option>Declined</option>
                    </select>
                    <button type="submit" class="btn btn-primary" style="padding:8px 14px; font-size:0.84rem;">Record Offer</button>
                </form>
            </div>
        `;
    }

    getMeetingsTabHtml() {
        if (!this.isWorkspaceLive()) {
            return `
                <div class="founder-card" style="padding:48px 32px; text-align:center; color:var(--text-secondary); margin-bottom: 0;">
                    <h3 style="font-size:1.15rem; font-weight:600; color:var(--text-primary); margin:0 0 8px 0; font-family:'Lora', serif;">No Coordinated Meetings Yet</h3>
                    <p style="font-size:0.88rem; color:var(--text-muted); margin:0 auto 18px auto; max-width:500px;">Investor meetings can only be scheduled once KYC verification, 100% profile readiness, and your 9:16 video pitch are live.</p>
                    <button class="btn btn-secondary nav-trigger" data-target="readiness" style="font-size:0.84rem;">Review Launch Readiness</button>
                </div>
            `;
        }

        const listHtml = this.state.meetings.map(m => {
            const checklistHtml = m.deliverables.map((d, idx) => `
                <label style="display:flex; align-items:center; gap:12px; padding:11px 14px; background: #f9fbfa; border: 1px solid var(--border-subtle); border-radius: 8px; margin-bottom: 8px; cursor:pointer; transition: background 0.15s;" onmouseover="this.style.background='#edf3f0';" onmouseout="this.style.background='#f9fbfa';">
                    <input type="checkbox" class="deliverable-check" data-meet-id="${m.id}" data-idx="${idx}" ${d.done ? 'checked' : ''} style="width: 16px; height: 16px; accent-color: var(--brand-secondary); cursor: pointer;">
                    <span style="font-size:0.86rem; font-weight:500; color:var(--text-primary); ${d.done ? 'text-decoration:line-through; color:var(--text-muted);' : ''}">${this.escapeHtml(d.task)}</span>
                </label>
            `).join('');

            return `
                <div class="founder-card founder-meeting-grid" style="padding:28px; margin-bottom:24px;">
                    <div>
                        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px; flex-wrap:wrap;">
                            <span class="status-success">${this.escapeHtml(m.status)}</span>
                            <span style="font-size:0.85rem; color:var(--text-muted); font-weight:500;">${this.escapeHtml(m.date)}</span>
                        </div>
                        <h3 style="font-size:1.2rem; font-weight:600; color:var(--text-primary); margin: 0 0 8px 0; font-family:'Lora', serif;">${this.escapeHtml(m.title)}</h3>
                        <p style="font-size:0.875rem; color:var(--text-secondary); margin: 0 0 20px 0; line-height:1.5;">${this.escapeHtml(m.notes || 'No prep notes added yet.')}</p>
                        
                        <div style="display:flex; gap:12px; flex-wrap:wrap;">
                            <a href="${this.escapeAttr(m.zoomUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size:0.85rem; padding:9px 18px; min-height: 38px;">Join Call</a>
                            <button class="edit-meeting-notes-btn btn btn-secondary" data-meet-id="${m.id}" style="font-size:0.85rem; padding:9px 18px; min-height: 38px;">Notes &amp; Outcome</button>
                        </div>
                    </div>
                    
                    <div class="founder-meeting-deliverables">
                        <h4 style="font-weight:600; color:var(--text-primary); margin: 0 0 14px 0; font-size:0.92rem;">Action Deliverables</h4>
                        ${checklistHtml}
                    </div>
                </div>
            `;
        }).join('');

        return `
            ${listHtml || '<div class="founder-card" style="padding:48px; text-align:center; color:var(--text-muted);">No coordinated meetings scheduled yet. Confirmed investor introductions appear here automatically.</div>'}
        `;
    }

    getInsightsTabHtml() {
        const isLive = this.isWorkspaceLive();
        const activeShareCount = isLive ? this.state.documents.reduce((acc, d) => acc + (Array.isArray(d.sharedWith) ? d.sharedWith.length : 0), 0) : 0;
        const sharedDocsCount = isLive ? this.state.documents.filter(d => Array.isArray(d.sharedWith) && d.sharedWith.length > 0).length : 0;
        const activePipelineCount = isLive ? this.state.pipeline.filter(d => d.stage !== 'Closed Lost').length : 0;
        const approvedIntros = isLive ? this.state.pipeline.filter(d => d.stage !== 'Matched').length : 0;
        const acceptancePct = isLive && this.state.pipeline.length > 0 ? Math.round((approvedIntros / this.state.pipeline.length) * 100) : 0;
        const pitchViews = isLive ? Math.max(0, activePipelineCount) : 0;
        const completionPct = isLive && pitchViews > 0 ? 100 : 0;

        return `
            ${!isLive ? `
                <div style="background: #edf3f0; border: 1px solid var(--border-subtle); border-left: 4px solid var(--brand-secondary); padding: 14px 20px; border-radius: 10px; margin-bottom: 20px; font-size: 0.85rem; color: var(--text-secondary);">
                    <strong style="color: var(--brand-secondary);">Pre-Launch Workspace:</strong> Analytics remain at zero until your KYC-verified profile, 100% readiness checklist, and 9:16 video pitch are live.
                </div>
            ` : ''}
            <div class="founder-insights-grid">
                <div class="founder-card metric-click-trigger" data-metric="profile-views" style="cursor:pointer; margin-bottom: 0; padding: 24px;">
                    <h4 style="font-size:0.75rem; font-weight:600; text-transform:uppercase; color:var(--text-muted); letter-spacing:0.05em; margin: 0 0 10px 0;">Investor Pitch Views</h4>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; gap: 12px;">
                        <div>
                            <div style="font-size:2rem; font-weight:600; color:var(--text-primary); line-height:1.1; margin-bottom:4px; font-variant-numeric: tabular-nums;">${pitchViews}</div>
                            <p style="font-size:0.8rem; color:var(--text-secondary); margin:0;">${isLive ? 'Verified investor views' : 'Locked until pitch goes live'}</p>
                        </div>
                        <span style="font-size:0.78rem; font-weight:600; color:var(--brand-secondary);">Inspect →</span>
                    </div>
                </div>

                <div class="founder-card metric-click-trigger" data-metric="pitch-views" style="cursor:pointer; margin-bottom: 0; padding: 24px;">
                    <h4 style="font-size:0.75rem; font-weight:600; text-transform:uppercase; color:var(--text-muted); letter-spacing:0.05em; margin: 0 0 10px 0;">Pitch Completion Rate</h4>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; gap: 12px;">
                        <div>
                            <div style="font-size:2rem; font-weight:600; color:var(--text-primary); line-height:1.1; margin-bottom:4px; font-variant-numeric: tabular-nums;">${completionPct}%</div>
                            <p style="font-size:0.8rem; color:var(--text-secondary); margin:0;">${isLive ? 'Average investor watch depth' : 'Requires uploaded live pitch'}</p>
                        </div>
                        <span style="font-size:0.78rem; font-weight:600; color:var(--brand-secondary);">Inspect →</span>
                    </div>
                </div>

                <div class="founder-card metric-click-trigger" data-metric="dataroom-requests" style="cursor:pointer; margin-bottom: 0; padding: 24px;">
                    <h4 style="font-size:0.75rem; font-weight:600; text-transform:uppercase; color:var(--text-muted); letter-spacing:0.05em; margin: 0 0 10px 0;">Active Vault Shares</h4>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; gap: 12px;">
                        <div>
                            <div style="font-size:2rem; font-weight:600; color:var(--text-primary); line-height:1.1; margin-bottom:4px; font-variant-numeric: tabular-nums;">${activeShareCount}</div>
                            <p style="font-size:0.8rem; color:var(--text-secondary); margin:0;">Across ${sharedDocsCount} shared document${sharedDocsCount === 1 ? '' : 's'}</p>
                        </div>
                        <span style="font-size:0.78rem; font-weight:600; color:var(--brand-secondary);">Manage →</span>
                    </div>
                </div>

                <div class="founder-card metric-click-trigger" data-metric="acceptance-rate" style="cursor:pointer; margin-bottom: 0; padding: 24px;">
                    <h4 style="font-size:0.75rem; font-weight:600; text-transform:uppercase; color:var(--text-muted); letter-spacing:0.05em; margin: 0 0 10px 0;">Intro Acceptance Rate</h4>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; gap: 12px;">
                        <div>
                            <div style="font-size:2rem; font-weight:600; color:var(--text-primary); line-height:1.1; margin-bottom:4px; font-variant-numeric: tabular-nums;">${acceptancePct}%</div>
                            <p style="font-size:0.8rem; color:var(--text-secondary); margin:0;">${approvedIntros} of ${isLive ? this.state.pipeline.length : 0} matched VCs</p>
                        </div>
                        <span style="font-size:0.78rem; font-weight:600; color:var(--brand-secondary);">Details →</span>
                    </div>
                </div>
            </div>

            <div class="founder-card" style="margin-bottom: 0; padding: 28px 32px;">
                <h3 style="font-size:1.15rem; font-weight:600; color:var(--text-primary); margin: 0 0 6px 0; font-family: 'Lora', Georgia, serif;">Investor Discovery Funnel</h3>
                <p style="font-size:0.84rem; color:var(--text-muted); margin: 0 0 22px 0;">Progression from live pitch views through formal diligence access.</p>
                <div style="display:flex; flex-direction:column; gap:16px;">
                    <div>
                        <div style="display:flex; justify-content:space-between; font-size:0.84rem; margin-bottom:6px; color:var(--text-primary);">
                            <span>Live Pitch Views</span>
                            <span style="font-variant-numeric: tabular-nums; font-weight: 600;">${pitchViews} VCs</span>
                        </div>
                        <div style="height:8px; background:#e6ede9; border-radius:4px; overflow:hidden;">
                            <div style="width:${pitchViews > 0 ? 100 : 0}%; height:100%; background:var(--brand-secondary); border-radius:4px;"></div>
                        </div>
                    </div>
                    <div>
                        <div style="display:flex; justify-content:space-between; font-size:0.84rem; margin-bottom:6px; color:var(--text-primary);">
                            <span>Full Pitch Watched</span>
                            <span style="font-variant-numeric: tabular-nums; font-weight: 600;">${completionPct}%</span>
                        </div>
                        <div style="height:8px; background:#e6ede9; border-radius:4px; overflow:hidden;">
                            <div style="width:${completionPct}%; height:100%; background:var(--brand-secondary); border-radius:4px;"></div>
                        </div>
                    </div>
                    <div>
                        <div style="display:flex; justify-content:space-between; font-size:0.84rem; margin-bottom:6px; color:var(--text-primary);">
                            <span>Active Pipeline Matches</span>
                            <span style="font-variant-numeric: tabular-nums; font-weight: 600;">${activePipelineCount} VCs</span>
                        </div>
                        <div style="height:8px; background:#e6ede9; border-radius:4px; overflow:hidden;">
                            <div style="width:${Math.min(100, activePipelineCount * 20)}%; height:100%; background:var(--success); border-radius:4px;"></div>
                        </div>
                    </div>
                    <div>
                        <div style="display:flex; justify-content:space-between; font-size:0.84rem; margin-bottom:6px; color:var(--text-primary);">
                            <span>Vault Access Granted</span>
                            <span style="font-variant-numeric: tabular-nums; font-weight: 600;">${sharedDocsCount} Document${sharedDocsCount === 1 ? '' : 's'} Shared</span>
                        </div>
                        <div style="height:8px; background:#e6ede9; border-radius:4px; overflow:hidden;">
                            <div style="width:${sharedDocsCount > 0 ? Math.min(100, sharedDocsCount * 20) : 0}%; height:100%; background:var(--brand-secondary); border-radius:4px;"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getSettingsTabHtml() {
        const kycPill = this.state.kycVerified
            ? `<span class="status-success" style="font-weight:600; padding:5px 12px;">Verified</span>`
            : `<span class="status-danger" style="font-weight:600; padding:5px 12px;">Action Required</span>`;

        const kycCopy = this.state.kycVerified
            ? 'Founder identity and business entity screening completed.'
            : 'Complete KYC verification so your video pitch can go live to investors.';

        return `
            <div class="founder-subtab-bar" role="tablist">
                <button type="button" class="settings-trigger active" data-subtab="general">Privacy &amp; Verification</button>
                <button type="button" class="settings-trigger" data-subtab="billing">Plan &amp; Terms</button>
            </div>

            <!-- Tab: Security & Privacy -->
            <div id="settings-general" class="settings-subtab active">
                <div class="founder-card" style="padding: 28px 32px; margin-bottom: 0;">
                    <h3 style="font-size: 1.1rem; font-weight: 600; margin: 0 0 4px 0; color:var(--text-primary); font-family: 'Lora', serif;">Visibility &amp; Confidentiality</h3>
                    <p style="font-size:0.84rem; color:var(--text-muted); margin: 0 0 20px 0;">Control how verified investors access your company name and data room files.</p>

                    <div style="display:flex; flex-direction:column; gap:16px;">
                        <label style="display:flex; align-items:flex-start; gap:12px; cursor:pointer; padding: 14px 16px; background: #f9fbfa; border: 1px solid var(--border-subtle); border-radius: 10px;">
                            <input type="checkbox" id="settMaskToggle" ${this.state.identityMasking ? 'checked' : ''} style="margin-top:3px; accent-color: var(--brand-secondary); width: 16px; height: 16px;">
                            <div>
                                <span style="font-size:0.9rem; font-weight:600; color:var(--text-primary); display:block;">Identity Masking Until Opt-In</span>
                                <span style="font-size:0.8rem; color:var(--text-secondary);">Display anonymized category details until a mutual introduction is approved.</span>
                            </div>
                        </label>

                        <label style="display:flex; align-items:flex-start; gap:12px; cursor:pointer; padding: 14px 16px; background: #f9fbfa; border: 1px solid var(--border-subtle); border-radius: 10px;">
                            <input type="checkbox" id="settNdaToggle" ${this.state.requireNDA ? 'checked' : ''} style="margin-top:3px; accent-color: var(--brand-secondary); width: 16px; height: 16px;">
                            <div>
                                <span style="font-size:0.9rem; font-weight:600; color:var(--text-primary); display:block;">Mutual Platform NDA Requirement</span>
                                <span style="font-size:0.8rem; color:var(--text-secondary);">Require investors to accept standard confidentiality terms before viewing vault documents.</span>
                            </div>
                        </label>
                    </div>
                </div>

                <div class="founder-card" style="padding: 28px 32px; margin-bottom: 0;">
                    <h3 style="font-size: 1.1rem; font-weight: 600; margin: 0 0 6px 0; color:var(--text-primary); font-family: 'Lora', serif;">Multi-Level Verification Badges</h3>
                    <p style="font-size:0.82rem; color:var(--text-muted); margin: 0 0 14px 0;">Each badge reflects a specific completed check — not an investment recommendation or guarantee.</p>
                    <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;">
                        <span class="status-success" title="Email ownership confirmed">✓ Email Verified</span>
                        <span class="${this.state.kycVerified ? 'status-success' : 'status-warning'}" title="Identity verification status">${this.state.kycVerified ? '✓ Identity Verified' : '○ Identity Pending'}</span>
                        <span class="${this.state.kycVerified && this.isDocsComplete() ? 'status-success' : 'status-warning'}" title="Company documents reviewed">${this.state.kycVerified && this.isDocsComplete() ? '✓ Company Verified' : '○ Company Docs Pending'}</span>
                        <span class="${this.isReadyToPublish() ? 'status-success' : 'status-warning'}" title="100% fundraising readiness checklist">${this.isReadyToPublish() ? '✓ Investment Ready' : '○ Readiness In Progress'}</span>
                    </div>
                    <div style="background:#f9fbfa; padding:18px 20px; border-radius:10px; border:1px solid var(--border-subtle); display:flex; justify-content:space-between; align-items:center; gap: 16px; flex-wrap: wrap;">
                        <div>
                            <div style="font-size:0.92rem; font-weight:600; color:var(--text-primary);">Founder &amp; Entity KYC</div>
                            <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">${kycCopy}</div>
                        </div>
                        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                            ${kycPill}
                            ${!this.state.kycVerified ? `<button type="button" class="btn btn-primary onboard-trigger" style="font-size:0.8rem; padding:7px 14px; min-height:34px;">Complete KYC</button>` : ''}
                        </div>
                    </div>
                </div>

                <div class="founder-card" style="padding: 28px 32px; margin-bottom: 0;">
                    <h3 style="font-size: 1.1rem; font-weight: 600; margin: 0 0 6px 0; color:var(--text-primary); font-family: 'Lora', serif;">Fundraising Availability</h3>
                    <p style="font-size:0.84rem; color:var(--text-muted); margin: 0 0 14px 0;">Paused or closed startups are automatically unlisted from investor discovery.</p>
                    <select id="settAvailabilitySelect" style="width: 100%; max-width: 340px; padding: 10px 12px; background: var(--bg-base); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary); font-size: 0.9rem;">
                        ${['Actively fundraising', 'Exploring fundraising', 'Funding round in progress', 'Funding round closed', 'Not currently fundraising', 'Temporarily paused'].map(opt => `<option value="${opt}" ${(this.state.availabilityStatus || 'Actively fundraising') === opt ? 'selected' : ''}>${opt}</option>`).join('')}
                    </select>
                </div>

                <div class="founder-card" style="padding: 28px 32px; margin-bottom: 0;">
                    <h3 style="font-size: 1.1rem; font-weight: 600; margin: 0 0 6px 0; color:var(--text-primary); font-family: 'Lora', serif;">Report Suspicious Activity</h3>
                    <p style="font-size:0.84rem; color:var(--text-muted); margin: 0 0 14px 0;">Flag impersonation, fraud, spam, or confidentiality concerns directly to Compliance.</p>
                    <form id="founderReportForm" style="display:flex; flex-direction:column; gap:12px; max-width:520px;">
                        <select id="founderReportCategory" style="padding:10px 12px; background:var(--bg-base); border:1px solid var(--border-subtle); border-radius:6px; color:var(--text-primary);">
                            <option value="Fake Investor">Fake Investor</option>
                            <option value="Impersonation">Impersonation</option>
                            <option value="Unauthorized Document Access">Unauthorized Document Access</option>
                            <option value="Spam">Spam / Unsolicited Contact</option>
                            <option value="Misrepresentation">Misrepresentation</option>
                            <option value="Other">Other</option>
                        </select>
                        <input id="founderReportTarget" type="text" placeholder="Account or firm name" required style="padding:10px 12px; background:var(--bg-base); border:1px solid var(--border-subtle); border-radius:6px; color:var(--text-primary);">
                        <textarea id="founderReportDesc" rows="3" placeholder="Describe what happened (min 10 characters)" required minlength="10" style="padding:10px 12px; background:var(--bg-base); border:1px solid var(--border-subtle); border-radius:6px; color:var(--text-primary); resize:vertical;"></textarea>
                        <button type="submit" class="btn btn-secondary" style="align-self:flex-start; padding:8px 18px;">Submit Report</button>
                    </form>
                </div>
            </div>

            <!-- Tab: Plan & Terms -->
            <div id="settings-billing" class="settings-subtab">
                <div class="founder-card" style="padding: 28px 32px; margin-bottom: 0;">
                    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-subtle); padding-bottom:18px; margin-bottom:20px; gap: 12px; flex-wrap: wrap;">
                        <div>
                            <h3 style="font-size:1.15rem; font-weight:600; color:var(--text-primary); margin:0 0 4px 0; font-family: 'Lora', serif;">Account Plan: ${this.escapeHtml(this.state.settingsPlan)}</h3>
                            <p style="font-size:0.85rem; color:var(--text-secondary); margin:0;">Full access to pitch publishing, curated investor introductions, and permissioned diligence.</p>
                        </div>
                        <span class="status-success" style="padding:5px 12px; font-weight:600;">Active</span>
                    </div>

                    <div style="background:#edf3f0; border: 1px solid rgba(46, 107, 89, 0.25); border-left: 4px solid var(--brand-secondary); padding:18px 20px; border-radius:10px;">
                        <h4 style="font-weight:600; color:var(--brand-secondary); margin:0 0 6px 0; font-size:0.95rem;">Success-Fee Alignment</h4>
                        <p style="font-size:0.85rem; color:var(--text-secondary); margin:0; line-height:1.5;">Funding Easy operates on a transparent success-fee agreement triggered only upon completed capital closures, with zero upfront platform listing charges.</p>
                    </div>
                </div>
            </div>
        `;
    }

    getPreviewModalHtml() {
        const kycBadge = this.state.kycVerified ? 
            `<span class="badge badge-success">KYC Cleared</span>` : 
            `<span class="badge badge-danger">KYC Needed</span>`;
            
        const pitchText = this.isPitchComplete() ? 
            `<span class="badge badge-success">Pitch Uploaded</span>` : 
            `<span class="badge badge-warning">Pitch Video Missing</span>`;

        return `
            <div class="modal-content" style="max-width:800px; padding:32px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; border-bottom:1px solid var(--border-subtle); padding-bottom:16px;">
                    <div>
                        <h2 style="font-size:1.5rem; font-weight:600; color:var(--text-primary); margin:0;">VC Portfolio View: ${this.escapeHtml(this.state.company.name)}</h2>
                        <span style="font-size:0.75rem; color:var(--text-muted);">How matched VCs inspect your round on the swiping timeline feed</span>
                    </div>
                    <button id="closePreviewBtn" type="button" aria-label="Close preview modal" style="background:transparent; border:none; font-size:1.5rem; color:var(--text-muted); cursor:pointer;">✕</button>
                </div>

                <div class="founder-pitch-uploaded-grid" style="margin-bottom:0;">
                    <div style="background:#000; border-radius:12px; border:2px solid var(--brand-secondary); aspect-ratio:9/16; overflow:hidden; position:relative; display:flex; align-items:center; justify-content:center;">
                        <span style="font-size:1.5rem; color:#fff; font-weight:700; z-index:2; text-align:center;">Elevator Pitch<br><span style="font-size:0.8rem; font-weight:500; color:var(--brand-secondary);">${this.state.pitch.videoFile ? 'Video Ready <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display:inline; vertical-align:middle; margin-left:4px;"><polyline points="20 6 9 17 4 12"></polyline></svg>' : 'Video Missing <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display:inline; vertical-align:middle; margin-left:4px;"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'}</span></span>
                        <div style="position:absolute; bottom:16px; left:16px; right:16px; z-index:5; background:rgba(0,0,0,0.7); padding:10px; border-radius:8px; font-size:0.75rem; border:1px solid rgba(255,255,255,0.1);">
                            <div style="font-weight:600; color:#fff;">${this.escapeHtml(this.state.company.name)}</div>
                            <div style="color:#aaa; font-size:0.65rem; margin-top:2px;">${this.escapeHtml(this.state.company.tagline)}</div>
                        </div>
                    </div>

                    <div style="display:flex; flex-direction:column; gap:20px; overflow-y:auto; max-height:480px;">
                        <div style="background:var(--bg-surface-2); padding:16px; border-radius:6px; border:1px solid var(--border-subtle);">
                            <h4 style="font-weight:600; color:var(--text-primary); margin-bottom:8px; font-size:0.9rem;">Start-up Credentials</h4>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:0.8rem; color:var(--text-secondary);">
                                <div><strong>HQ Location:</strong> ${this.escapeHtml(this.state.company.hq)}</div>
                                <div><strong>Stage / Sector:</strong> ${this.escapeHtml(this.state.company.stage)} • ${this.escapeHtml(this.state.company.sector)}</div>
                                <div><strong>KYC Status:</strong> ${kycBadge}</div>
                                <div><strong>Pitch Status:</strong> ${pitchText}</div>
                            </div>
                        </div>

                        <div style="background:var(--bg-surface-2); padding:16px; border-radius:6px; border:1px solid var(--border-subtle);">
                            <h4 style="font-weight:600; color:var(--text-primary); margin-bottom:8px; font-size:0.9rem;">Financial Metrics</h4>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:0.8rem; color:var(--text-secondary);">
                                <div><strong>Revenue status:</strong> ${this.escapeHtml(({ revenue: 'Revenue Generating', 'Pre-revenue': 'Pre-revenue', 'Paid Pilots': 'Paid Pilots', Profitable: 'Profitable' })[this.state.financials.status] || this.state.financials.status)}</div>
                                <div><strong>MRR / Burn:</strong> ${this.escapeHtml(this.state.financials.mrr)} / ${this.escapeHtml(this.state.financials.burn)}</div>
                                <div><strong>Runway (months):</strong> ${this.escapeHtml(this.state.financials.runway)}</div>
                                <div style="grid-column:span 2; margin-top:6px;"><strong>Traction Proof:</strong> ${this.escapeHtml(this.state.financials.traction)}</div>
                            </div>
                        </div>

                        <div style="background:var(--bg-surface-2); padding:16px; border-radius:6px; border:1px solid var(--border-subtle);">
                            <h4 style="font-weight:600; color:var(--text-primary); margin-bottom:8px; font-size:0.9rem;">Target Round Details</h4>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:0.8rem; color:var(--text-secondary);">
                                <div><strong>Target Raising:</strong> ${this.escapeHtml(this.state.raise.target)}</div>
                                <div><strong>Equity offered:</strong> ${this.escapeHtml(this.state.raise.equity)}</div>
                                <div style="grid-column:span 2;"><strong>Valuation:</strong> ${this.escapeHtml(this.state.raise.valuation)}</div>
                                <div style="grid-column:span 2; margin-top:6px;"><strong>Funds breakdown:</strong> ${this.escapeHtml(this.state.raise.useOfFunds)}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getDetailsModalHtml() {
        const deal = this.state.pipeline.find(d => d.id === this.state.selectedDealId);
        if(!deal) return `<h3>Match Error</h3>`;

        const steps = ['Matched', 'Requested Intro', 'Intro Approved', 'Meeting Scheduled', 'Diligence', 'Closed Won'];
        const currentIdx = steps.indexOf(deal.stage);
        
        const stepperStepsHtml = steps.map((s, idx) => {
            let stateClass = '';
            if (idx < currentIdx) stateClass = 'completed';
            else if (idx === currentIdx) stateClass = 'active';
            
            let iconText = '🔵';
            if (idx < currentIdx) iconText = '✓';
            else if (idx === currentIdx) {
                if (s === 'Closed Won') iconText = '🏆';
                else if (s === 'Closed Lost') iconText = '✕';
                else iconText = '●';
            }

            return `
                <div class="stepper-step ${stateClass}">
                    <div class="stepper-icon" style="${idx > currentIdx ? 'filter:grayscale(1); opacity:0.4;' : ''}">${iconText}</div>
                    <div class="stepper-label">${s}</div>
                </div>
            `;
        }).join('');

        const vaultDocsChecklistHtml = this.state.documents.map(d => {
            const isShared = d.sharedWith.includes(deal.investor);
            return `
                <label style="display:flex; align-items:center; gap:8px; font-size:0.875rem; color:var(--text-primary); margin-bottom:8px; cursor:pointer;">
                    <input type="checkbox" class="deal-share-toggle" data-doc-id="${this.escapeAttr(d.id)}" data-investor="${this.escapeAttr(deal.investor)}" ${isShared ? 'checked' : ''}>
                    <span>${this.escapeHtml(d.name)} <span style="font-size:0.75rem; color:var(--text-muted);">(${this.escapeHtml(d.category)})</span></span>
                </label>
            `;
        }).join('');

        return `
            <div class="modal-content" style="max-width:700px; padding:32px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; border-bottom:1px solid var(--border-subtle); padding-bottom:16px;">
                    <div>
                        <h2 style="font-size:1.5rem; font-weight:600; color:var(--text-primary); margin:0;">Match details: ${this.escapeHtml(deal.investor)}</h2>
                        <span style="font-size:0.75rem; color:var(--text-muted);">${this.escapeHtml(deal.firmType)}</span>
                    </div>
                    <button id="closeDetailsBtn" type="button" aria-label="Close match details modal" style="background:transparent; border:none; font-size:1.5rem; color:var(--text-muted); cursor:pointer;">✕</button>
                </div>

                <div style="background:var(--bg-base); padding:20px; border-radius:6px; border:1px solid var(--border-subtle); margin-bottom:24px;">
                    <h4 style="font-weight:600; color:var(--text-primary); margin:0 0 16px 0; font-size:0.875rem;">Pipeline deal state:</h4>
                    <div class="deal-stepper" style="margin:0; padding:16px 0;">
                        ${stepperStepsHtml}
                    </div>
                </div>

                <div style="display:grid; grid-template-columns:1.2fr 1fr; gap:24px; margin-bottom:24px;">
                    <div>
                        <h4 style="font-weight:600; color:var(--text-primary); margin-bottom:16px; font-size:0.875rem;">Activity Timeline Logs</h4>
                        <div style="position: relative; padding-left: 20px; border-left: 2px solid var(--border-subtle); margin-left: 8px; display: flex; flex-direction: column; gap: 16px;">
                            ${deal.history.map((h, i) => {
                                const time = h.time;
                                const text = h.action;
                                const isLast = i === deal.history.length - 1;
                                return `
                                    <div style="position: relative;">
                                        <div style="position: absolute; left: -26px; top: 4px; width: 8px; height: 8px; border-radius: 50%; background: ${isLast ? 'var(--brand-secondary)' : 'var(--text-muted)'}; border: 2px solid var(--bg-surface); box-shadow: ${isLast ? '0 0 8px var(--brand-secondary)' : 'none'};"></div>
                                        <div style="font-size: 0.72rem; color: var(--text-muted); font-weight: 500;">${time}</div>
                                        <div style="font-size: 0.82rem; color: ${isLast ? 'var(--text-primary)' : 'var(--text-secondary)'}; font-weight: ${isLast ? '600' : '400'}; margin-top: 2px;">${text}</div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                    <div style="border-left:1px solid var(--divider); padding-left:24px;">
                        <h4 style="font-weight:600; color:var(--text-primary); margin-bottom:12px; font-size:0.875rem;">Diligence sharing access</h4>
                        ${vaultDocsChecklistHtml}
                    </div>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--divider); padding-top:20px; gap:12px; flex-wrap:wrap;">
                    <span style="font-size:0.78rem; color:var(--text-muted);">Stage updates and introductions are coordinated by Funding Easy.</span>
                    <div style="display:flex; gap:12px;">
                        <button id="dealCloseLostBtn" class="btn btn-secondary" style="color:var(--danger); border-color:var(--danger-soft); min-height: 36px;">Decline Match</button>
                    </div>
                </div>
            </div>
        `;
    }

    getMeetingModalHtml() {
        const meet = this.state.meetings.find(m => m.id === this.state.selectedMeetingId);
        if(!meet) return `<h3>Meeting Error</h3>`;

        const outcomeOptions = ['Advance to Diligence', 'Request Follow-up Meeting', 'Closed Lost'];

        return `
            <div class="modal-content" style="max-width:650px; padding:32px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; border-bottom:1px solid var(--border-subtle); padding-bottom:16px;">
                    <div>
                        <h2 style="font-size:1.5rem; font-weight:600; color:var(--text-primary); margin:0;">Intro Log: ${meet.title}</h2>
                        <span style="font-size:0.75rem; color:var(--text-muted);">${meet.date}</span>
                    </div>
                    <button id="closeMeetingBtn" type="button" aria-label="Close meeting modal" style="background:transparent; border:none; font-size:1.5rem; color:var(--text-muted); cursor:pointer;">✕</button>
                </div>

                <div style="margin-bottom:20px;">
                    <h4 style="font-weight:600; color:var(--text-primary); margin-bottom:8px; font-size:0.875rem;">Intro Agenda</h4>
                    <ul style="font-size:0.875rem; color:var(--text-secondary); margin:0; padding-left:16px;">
                        ${meet.agenda.map(a => `<li>${a}</li>`).join('')}
                    </ul>
                </div>

                <div style="margin-bottom:20px;">
                    <label for="meetNotesText" style="display:block; font-weight:600; color:var(--text-primary); margin-bottom:8px; font-size:0.875rem;">Founder prep / meeting Notes</label>
                    <textarea id="meetNotesText" placeholder="Write key outcomes or VC feedback here..." style="width:100%; height:120px; padding:12px; background:var(--bg-base); border:1px solid var(--border-subtle); border-radius:4px; color:var(--text-primary); resize:none; font-size:0.875rem; font-family:inherit;">${this.escapeHtml(meet.notes)}</textarea>
                </div>

                <div style="display:grid; grid-template-columns:1.2fr 1fr; gap:20px; margin-bottom:24px; border-top:1px solid var(--divider); padding-top:20px;">
                    <div>
                        <label for="meetOutcomeSelect" style="display:block; font-size:0.875rem; font-weight:600; color:var(--text-primary); margin-bottom:8px;">Meeting outcome status</label>
                        <select id="meetOutcomeSelect" style="width:100%; padding:8px 12px; background:var(--bg-base); border:1px solid var(--border-subtle); border-radius:4px; color:var(--text-primary); font-size:0.875rem; cursor:pointer;">
                            <option value="">Choose Outcome...</option>
                            ${outcomeOptions.map(o => `<option value="${o}">${o}</option>`).join('')}
                        </select>
                    </div>
                    <div style="display:flex; flex-direction:column; justify-content:flex-end;">
                        <button id="saveMeetingOutcomeBtn" class="btn btn-primary" style="width:100%; padding:10px; min-height: 36px;">Log Call Outcome</button>
                    </div>
                </div>
            </div>
        `;
    }

    getMetricModalHtml(metricKey) {
        let title = '';
        let subtitle = '';
        let bodyHtml = '';

        if (metricKey === 'diligence-access') {
            title = 'Diligence Vault Access & Requests';
            subtitle = 'VC partners requesting document access or holding active vault keys.';
            
            const sharedDocsHtml = this.state.documents.map(doc => {
                const isSharedClimate = doc.sharedWith.includes('Climate Capital');
                const isSharedAccel = doc.sharedWith.includes('Accel Partners');
                const isSharedApex = doc.sharedWith.includes('Apex Capital');
                const isSharedSequoia = doc.sharedWith.includes('Sequoia India');

                return `
                    <div style="background:var(--bg-surface-2); padding:16px; border-radius:6px; border:1px solid var(--border-subtle); margin-bottom:12px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                            <span style="font-size:0.875rem; font-weight:600; color:var(--text-primary);">📄 ${doc.name}</span>
                            <span class="badge" style="background:var(--brand-secondary-soft); color:var(--brand-secondary); font-size:0.7rem;">${doc.category}</span>
                        </div>
                        <div style="display:flex; flex-wrap:wrap; gap:10px;">
                            <label style="display:inline-flex; align-items:center; gap:6px; font-size:0.75rem; color:var(--text-secondary); cursor:pointer;">
                                <input type="checkbox" class="modal-share-toggle" data-doc-id="${doc.id}" data-investor="Climate Capital" ${isSharedClimate ? 'checked' : ''}>
                                Climate Capital (Diligence Stage)
                            </label>
                            <label style="display:inline-flex; align-items:center; gap:6px; font-size:0.75rem; color:var(--text-secondary); cursor:pointer;">
                                <input type="checkbox" class="modal-share-toggle" data-doc-id="${doc.id}" data-investor="Accel Partners" ${isSharedAccel ? 'checked' : ''}>
                                Accel Partners (Matched Stage)
                            </label>
                            <label style="display:inline-flex; align-items:center; gap:6px; font-size:0.75rem; color:var(--text-secondary); cursor:pointer;">
                                <input type="checkbox" class="modal-share-toggle" data-doc-id="${doc.id}" data-investor="Apex Capital" ${isSharedApex ? 'checked' : ''}>
                                Apex Capital
                            </label>
                            <label style="display:inline-flex; align-items:center; gap:6px; font-size:0.75rem; color:var(--text-secondary); cursor:pointer;">
                                <input type="checkbox" class="modal-share-toggle" data-doc-id="${doc.id}" data-investor="Sequoia India" ${isSharedSequoia ? 'checked' : ''}>
                                Sequoia India
                            </label>
                        </div>
                    </div>
                `;
            }).join('');

            bodyHtml = `
                <div style="margin-bottom:20px;">
                    <div style="background:rgba(239, 68, 68, 0.1); border:1px solid rgba(239, 68, 68, 0.2); padding:12px; border-radius:6px; margin-bottom:20px; display:flex; justify-content:space-between; align-items:center;">
                        <span style="font-size:0.8rem; color:#ef4444; font-weight:600; display:inline-flex; align-items:center; gap:6px;">${ICONS.alert} Climate Capital is waiting on Cap Table and Financials access</span>
                        <button id="grantClimateAllBtn" class="btn btn-primary" style="font-size:0.75rem; padding:4px 10px;">Grant Access</button>
                    </div>
                    <h4 style="font-weight:600; color:var(--text-primary); margin-bottom:12px; font-size:0.875rem;">Document-Level Sharing Checklist:</h4>
                    ${sharedDocsHtml}
                </div>
            `;
        } else if (metricKey === 'profile-views') {
            title = 'Investor Discovery Views';
            subtitle = 'Verified investors who reviewed your live pitch.';
            const isLive = this.isWorkspaceLive();
            bodyHtml = !isLive || this.state.pipeline.length === 0 ? `
                <div style="padding: 20px 0; color: var(--text-secondary); font-size: 0.9rem;">
                    ${isLive ? 'Your pitch is live on the investor feed. Views will appear here as verified investors watch your pitch.' : 'No live views recorded yet. Upload your 9:16 pitch video and complete KYC + 100% readiness to enter discovery.'}
                </div>
            ` : `
                <div style="margin-bottom:20px;">
                    <table style="width:100%; border-collapse:collapse; text-align:left; font-size:0.875rem;">
                        <thead>
                            <tr style="border-bottom:1px solid var(--border-subtle); color:var(--text-muted); font-size:0.75rem; text-transform:uppercase;">
                                <th style="padding:10px 0;">Investor Firm</th>
                                <th style="padding:10px 0;">Fit Score</th>
                                <th style="padding:10px 0;">Updated</th>
                                <th style="padding:10px 0; text-align:right;">Stage</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.state.pipeline.map(d => `
                                <tr style="border-bottom:1px solid var(--divider);">
                                    <td style="padding:12px 0; font-weight:600; color:var(--text-primary);">${this.escapeHtml(d.investor)}</td>
                                    <td style="padding:12px 0; color:var(--brand-secondary); font-weight:700;">${d.score}% Fit</td>
                                    <td style="padding:12px 0; color:var(--text-secondary);">${this.escapeHtml(d.lastUpdated)}</td>
                                    <td style="padding:12px 0; text-align:right;"><span style="font-size:0.75rem; color:var(--brand-secondary); font-weight:600;">${this.escapeHtml(d.stage)}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        } else if (metricKey === 'pitch-views') {
            title = 'Pitch Video Engagement';
            subtitle = 'Investor watch engagement across your live vertical pitch.';
            const isLive = this.isWorkspaceLive();
            bodyHtml = !isLive || this.state.pipeline.length === 0 ? `
                <div style="padding: 20px 0; color: var(--text-secondary); font-size: 0.9rem;">
                    ${isLive ? 'Your pitch video is live and eligible for investor playback tracking.' : 'No pitch watch metrics available while your profile or pitch is unlisted.'}
                </div>
            ` : `
                <div style="margin-bottom:20px;">
                    <table style="width:100%; border-collapse:collapse; text-align:left; font-size:0.875rem;">
                        <thead>
                            <tr style="border-bottom:1px solid var(--border-subtle); color:var(--text-muted); font-size:0.75rem; text-transform:uppercase;">
                                <th style="padding:10px 0;">Investor</th>
                                <th style="padding:10px 0;">Fit</th>
                                <th style="padding:10px 0; text-align:right;">Stage</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.state.pipeline.map(d => `
                                <tr style="border-bottom:1px solid var(--divider);">
                                    <td style="padding:12px 0; font-weight:600; color:var(--text-primary);">${this.escapeHtml(d.investor)}</td>
                                    <td style="padding:12px 0; color:var(--brand-secondary); font-weight:600;">${d.score}%</td>
                                    <td style="padding:12px 0; text-align:right;"><span style="font-size:0.75rem; color:var(--text-secondary);">${this.escapeHtml(d.stage)}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        } else if (metricKey === 'dataroom-requests') {
            title = 'Secure Data Room Access Audits';
            subtitle = 'Audit VCs holding permissioned access keys to secure vault documents.';
            
            const reqListHtml = this.state.documents.map(doc => {
                const sharedInvestors = doc.sharedWith;
                const sharesList = sharedInvestors.length > 0
                    ? sharedInvestors.map(inv => `
                        <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-base); padding:8px 12px; border-radius:4px; margin-top:6px; font-size:0.75rem; border:1px solid var(--border-subtle);">
                            <span style="color:var(--text-primary); font-weight:600;">🔑 ${inv}</span>
                            <button class="revoke-access-direct-btn" data-doc-id="${doc.id}" data-investor="${inv}" style="background:transparent; border:none; color:var(--danger); cursor:pointer; font-size:0.75rem; font-weight:600;">Revoke Access</button>
                        </div>
                    `).join('')
                    : `<div style="font-size:0.75rem; color:var(--text-muted); padding:6px 0;">No active shares for this document.</div>`;

                return `
                    <div style="background:var(--bg-surface-2); padding:16px; border-radius:6px; border:1px solid var(--border-subtle); margin-bottom:12px;">
                        <div style="font-size:0.875rem; font-weight:600; color:var(--text-primary); margin-bottom:6px;">📄 ${doc.name}</div>
                        <div style="font-size:0.7rem; color:var(--text-muted); text-transform:uppercase; font-weight:600; margin-bottom:8px;">Category: ${doc.category}</div>
                        <div>
                            <div style="font-size:0.75rem; font-weight:600; color:var(--text-secondary); margin-bottom:4px;">Authorized Viewers:</div>
                            ${sharesList}
                        </div>
                    </div>
                `;
            }).join('');

            bodyHtml = `
                <div style="margin-bottom:20px;">
                    ${reqListHtml}
                </div>
            `;
        } else if (metricKey === 'acceptance-rate') {
            title = 'Match Acceptance Analytics';
            subtitle = 'Pipeline segmentation of algorithmic co-investment interest.';
            
            const approvedDeals = this.state.pipeline.filter(d => d.stage !== 'Matched');
            const pendingDeals = this.state.pipeline.filter(d => d.stage === 'Matched');

            bodyHtml = `
                <div style="margin-bottom:20px;">
                    <h4 style="font-weight:600; color:var(--brand-secondary); margin-bottom:12px; font-size:0.875rem;">Approved Matches (${approvedDeals.length})</h4>
                    <div style="margin-bottom:20px;">
                        ${approvedDeals.map(d => `
                            <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-surface-2); padding:12px 16px; border-radius:6px; border:1px solid var(--border-subtle); margin-bottom:8px;">
                                <div>
                                    <span style="font-size:0.875rem; font-weight:600; color:var(--text-primary);">${d.investor}</span>
                                    <span style="font-size:0.7rem; color:var(--text-muted); margin-left:6px;">(${d.firmType})</span>
                                </div>
                                <span class="badge" style="background:var(--brand-secondary-soft); color:var(--brand-secondary); font-size:0.75rem; padding:4px 8px;">Stage: ${d.stage}</span>
                            </div>
                        `).join('')}
                    </div>

                    <h4 style="font-weight:600; color:var(--warning); margin-bottom:12px; font-size:0.875rem;">Pending Matching Approval (${pendingDeals.length})</h4>
                    <div>
                        ${pendingDeals.map(d => `
                            <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-surface-2); padding:12px 16px; border-radius:6px; border:1px solid var(--border-subtle); margin-bottom:8px;">
                                <div>
                                    <span style="font-size:0.875rem; font-weight:600; color:var(--text-primary);">${d.investor}</span>
                                    <span style="font-size:0.7rem; color:var(--text-muted); margin-left:6px;">(${d.firmType})</span>
                                </div>
                                <button class="btn btn-primary approve-intro-direct-btn" data-deal-id="${d.id}" style="font-size:0.7rem; padding:6px 12px;">Approve Intro Request</button>
                            </div>
                        `).join('') || '<div style="font-size:0.75rem; color:var(--text-muted);">No pending approvals.</div>'}
                    </div>
                </div>
            `;
        }

        return `
            <div class="modal-content" style="max-width:650px; padding:32px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid var(--border-subtle); padding-bottom:16px;">
                    <div>
                        <h2 style="font-size:1.5rem; font-weight:600; color:var(--text-primary); margin:0;">${title}</h2>
                        <span style="font-size:0.75rem; color:var(--text-muted);">${subtitle}</span>
                    </div>
                    <button id="closeMetricBtn" type="button" aria-label="Close metric modal" style="background:transparent; border:none; font-size:1.5rem; color:var(--text-muted); cursor:pointer;">✕</button>
                </div>
                ${bodyHtml}
            </div>
        `;
    }

    attachMetricModalListeners(metricKey) {
        const closeBtn = document.getElementById('closeMetricBtn');
        const modal = document.getElementById('metricModal');
        if (closeBtn && modal) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }

        const grantClimateBtn = document.getElementById('grantClimateAllBtn');
        if (grantClimateBtn) {
            grantClimateBtn.addEventListener('click', () => {
                this.state.documents.forEach(doc => {
                    if (!doc.sharedWith.includes('Climate Capital')) {
                        doc.sharedWith.push('Climate Capital');
                    }
                });
                this.showToast("Granted Climate Capital access keys to all diligence vault items.");
                this.renderAll();
                modal.style.display = 'none';
            });
        }

        const toggles = document.querySelectorAll('.modal-share-toggle');
        toggles.forEach(t => {
            t.addEventListener('change', () => {
                const docId = t.dataset.docId;
                const investor = t.dataset.investor;
                const doc = this.state.documents.find(d => d.id === docId);
                if (doc) {
                    if (t.checked) {
                        if (!doc.sharedWith.includes(investor)) {
                            doc.sharedWith.push(investor);
                            this.showToast(`Granted ${investor} secure access to ${doc.name}.`);
                        }
                    } else {
                        doc.sharedWith = doc.sharedWith.filter(i => i !== investor);
                        this.showToast(`Revoked ${investor} access rights to ${doc.name}.`);
                    }
                    this.renderAll();
                    modal.innerHTML = this.getMetricModalHtml(metricKey);
                    this.attachMetricModalListeners(metricKey);
                }
            });
        });

        const revokeBtns = document.querySelectorAll('.revoke-access-direct-btn');
        revokeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const docId = btn.dataset.docId;
                const investor = btn.dataset.investor;
                const doc = this.state.documents.find(d => d.id === docId);
                if (doc) {
                    doc.sharedWith = doc.sharedWith.filter(i => i !== investor);
                    this.showToast(`Revoked ${investor} access rights to ${doc.name}.`);
                    this.renderAll();
                    modal.innerHTML = this.getMetricModalHtml(metricKey);
                    this.attachMetricModalListeners(metricKey);
                }
            });
        });

        const nudgeBtns = document.querySelectorAll('.nudge-vc-btn');
        nudgeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const vc = btn.dataset.vc;
                this.showToast(`System Notification sent: ${vc} partners notified to review your proposal.`);
            });
        });

        const approveIntroBtns = document.querySelectorAll('.approve-intro-direct-btn');
        approveIntroBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const dealId = btn.dataset.dealId;
                const deal = this.state.pipeline.find(d => d.id === dealId);
                if (deal) {
                    deal.stage = 'Intro Approved';
                    deal.history.push({ time: "June 3, 12:00 PM", action: `Introduction approved directly from Match Acceptance console` });
                    this.showToast(`Introduction for ${deal.investor} approved successfully.`);
                    this.renderAll();
                    modal.innerHTML = this.getMetricModalHtml(metricKey);
                    this.attachMetricModalListeners(metricKey);
                }
            });
        });
    }

    showToast(message) {
        const container = document.getElementById('founderToastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast-alert';
        const iconSpan = document.createElement('span');
        iconSpan.textContent = '✨';
        const textSpan = document.createElement('span');
        textSpan.style.cssText = 'font-size:0.875rem; font-weight:600; color:var(--text-primary);';
        textSpan.textContent = String(message ?? '');
        toast.appendChild(iconSpan);
        toast.appendChild(textSpan);
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    renderHeader() {
        const header = document.getElementById('founderHeader');
        if (header) {
            header.innerHTML = this.getHeaderHtml();
            this.attachHeaderListeners();
        }
    }

    renderContent() {
        const content = document.getElementById('founderTabContent');
        if (content) {
            content.innerHTML = this.getActiveTabHtml();
            this.attachTabListeners();
        }
    }

    renderAll() {
        this.persistState();
        this.updateSidebarIdentity();
        document.querySelectorAll('.founder-nav-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.tab === this.state.activeTab);
        });
        this.renderHeader();
        this.renderContent();
    }

    syncProfileFormToState() {
        const readVal = (id) => {
            const el = document.getElementById(id);
            return el ? el.value : null;
        };

        const name = readVal('profName'); if (name !== null) this.state.company.name = name;
        const hq = readVal('profHq'); if (hq !== null) this.state.company.hq = hq;
        const tagline = readVal('profTagline'); if (tagline !== null) this.state.company.tagline = tagline;
        const sector = readVal('profSector'); if (sector !== null) this.state.company.sector = sector;
        const stage = readVal('profStage'); if (stage !== null) this.state.company.stage = stage;
        const usp = readVal('profUsp'); if (usp !== null) this.state.company.usp = usp;
        const competition = readVal('profCompetition'); if (competition !== null) this.state.company.competition = competition;
        const gtm = readVal('profGtm'); if (gtm !== null) this.state.company.gtm = gtm;
        const story = readVal('profStory'); if (story !== null) this.state.company.story = story;

        const revStatus = readVal('profRevStatus'); if (revStatus !== null) this.state.financials.status = revStatus;
        const mrr = readVal('profMrr'); if (mrr !== null) this.state.financials.mrr = mrr;
        const burn = readVal('profBurn'); if (burn !== null) this.state.financials.burn = burn;
        const runway = readVal('profRunway'); if (runway !== null) this.state.financials.runway = parseInt(runway, 10) || 0;
        const traction = readVal('profTraction'); if (traction !== null) this.state.financials.traction = traction;

        const raiseTarget = readVal('profRaiseTarget'); if (raiseTarget !== null) this.state.raise.target = raiseTarget;
        const raiseType = readVal('profRaiseType'); if (raiseType !== null) this.state.raise.roundType = raiseType;
        const valuation = readVal('profValuation'); if (valuation !== null) this.state.raise.valuation = valuation;
        const equity = readVal('profEquity'); if (equity !== null) this.state.raise.equity = equity;
        const useOfFunds = readVal('profUseOfFunds'); if (useOfFunds !== null) this.state.raise.useOfFunds = useOfFunds;
        const narrative = readVal('profRaiseNarrative'); if (narrative !== null) this.state.raise.narrative = narrative;

        if (this.isFinancialsComplete()) {
            this.state.alerts = this.state.alerts.filter(a => a.id !== 'a-2');
        }

        this.persistState();
    }

    attachHeaderListeners() {
        const previewBtn = document.getElementById('headerPreviewProfileBtn') || document.getElementById('previewProfileBtn');
        const previewModal = document.getElementById('previewModal');
        if (previewBtn && previewModal) {
            previewBtn.addEventListener('click', () => {
                previewModal.innerHTML = this.getPreviewModalHtml();
                previewModal.style.display = 'flex';
                this.attachPreviewListeners();
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && previewModal.style.display === 'flex') {
                    previewModal.style.display = 'none';
                }
            });
        }
        const browseVaultBtn = document.getElementById('browseVaultBtn');
        const vaultDocUploader = document.getElementById('vaultDocUploader');
        if (browseVaultBtn && vaultDocUploader) {
            browseVaultBtn.addEventListener('click', () => vaultDocUploader.click());
        }

        const headerUploadPitchBtn = document.getElementById('headerUploadPitchBtn');
        if (headerUploadPitchBtn) {
            headerUploadPitchBtn.addEventListener('click', () => {
                this.state.activeTab = 'pitch';
                document.querySelectorAll('.founder-nav-btn').forEach(b => b.classList.remove('active'));
                const pitchNavBtn = document.querySelector('.founder-nav-btn[data-tab="pitch"]');
                if (pitchNavBtn) pitchNavBtn.classList.add('active');
                this.renderAll();
            });
        }

        const headerSaveProfileBtn = document.getElementById('headerSaveProfileBtn');
        if (headerSaveProfileBtn) {
            headerSaveProfileBtn.addEventListener('click', async () => {
                this.syncProfileFormToState();
                await this.syncWorkspaceToServer();
                this.showToast("Startup details saved.");
                this.renderHeader();
            });
        }

        const publishBtn = document.getElementById('headerPublishGoLiveBtn');
        if (publishBtn) {
            publishBtn.addEventListener('click', () => {
                this.triggerPublish();
            });
        }

        const uploadDocBtn = document.getElementById('headerUploadDocBtn');
        if (uploadDocBtn) {
            uploadDocBtn.addEventListener('click', () => {
                document.getElementById('vaultDocUploader').click();
            });
        }

        const calSyncBtn = document.getElementById('headerCalendarSyncBtn');
        if (calSyncBtn) {
            calSyncBtn.addEventListener('click', () => {
                this.showToast("Outlook & Google Calendars synchronized successfully.");
            });
        }
    }

    attachPreviewListeners() {
        const closeBtn = document.getElementById('closePreviewBtn');
        const previewModal = document.getElementById('previewModal');
        if (closeBtn && previewModal) {
            closeBtn.addEventListener('click', () => {
                previewModal.style.display = 'none';
            });
        }
    }

    async triggerPublish() {
        const blockers = this.getOpenBlockers();
        if (blockers.length > 0) {
            this.showToast("Verification Blocked: Complete KYC and 100% readiness checklists first.");
            return;
        }

        const nextPublished = !this.state.published;
        this.state.published = nextPublished;
        this.enforceLiveGating();
        const syncRes = await this.syncWorkspaceToServer();
        if (!syncRes.fallbackToLocal && !syncRes.ok) {
            this.state.published = !nextPublished;
            this.enforceLiveGating();
            this.showToast(syncRes.data?.error || "Verification Blocked: Complete open readiness checklists.");
            return;
        }

        if (this.isWorkspaceLive()) {
            this.showToast("Your KYC-verified profile and pitch are now live to investors!");
        } else {
            this.showToast("Your profile has been unpublished and removed from the live investor feed.");
        }
        this.renderAll();
    }

    attachTabListeners() {
        document.querySelectorAll('.onboard-trigger').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                if (typeof window.navigateTo === 'function') {
                    window.navigateTo('/onboarding');
                }
            });
        });

        const pipelinePublishBtn = document.getElementById('pipelinePublishBtn');
        if (pipelinePublishBtn) {
            pipelinePublishBtn.addEventListener('click', () => this.triggerPublish());
        }

        const recordOfferForm = document.getElementById('recordOfferForm');
        if (recordOfferForm) {
            recordOfferForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const investor = document.getElementById('offerInvestor').value.trim();
                const amount = document.getElementById('offerAmount').value.trim();
                const valuation = document.getElementById('offerValuation').value.trim();
                const status = document.getElementById('offerStatus').value;
                if (!investor || !amount) return;
                if (!Array.isArray(this.state.offers)) this.state.offers = [];
                this.state.offers.unshift({
                    id: `off-${Date.now()}`,
                    investor,
                    amount,
                    valuation: valuation || 'TBD',
                    status,
                    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
                });
                this.persistState();
                await this.syncWorkspaceToServer();
                this.showToast(`Offer from ${investor} (${amount}) recorded.`);
                this.renderAll();
            });
        }
        const navTriggers = document.querySelectorAll('.nav-trigger');
        navTriggers.forEach(t => {
            t.addEventListener('click', (e) => {
                e.preventDefault();
                const target = t.dataset.target;
                const subtab = t.dataset.subtab;
                const scrollto = t.dataset.scrollto;
                
                this.state.activeTab = target;
                this.renderAll();
                
                document.querySelectorAll('.founder-nav-btn').forEach(b => b.classList.remove('active'));
                const activeBtn = document.querySelector(`.founder-nav-btn[data-tab="${target}"]`);
                if (activeBtn) activeBtn.classList.add('active');

                if (subtab) {
                    const subtabBtn = document.querySelector(`.subtab-trigger[data-subtab="${subtab}"]`);
                    if(subtabBtn) subtabBtn.click();
                }

                if (scrollto) {
                    const el = document.getElementById(scrollto);
                    if (el) {
                        el.scrollIntoView({ behavior: 'smooth' });
                        if (scrollto === 'readinessBlockersSection') {
                            el.style.outline = '2px dashed var(--danger)';
                            el.style.boxShadow = '0 0 16px rgba(239, 68, 68, 0.4)';
                            setTimeout(() => {
                                el.style.outline = 'none';
                                el.style.boxShadow = 'none';
                                el.style.transition = 'all 0.8s ease';
                            }, 2500);
                        }
                    }
                }
            });
        });

        const metricTriggers = document.querySelectorAll('.metric-click-trigger');
        metricTriggers.forEach(t => {
            t.addEventListener('click', (e) => {
                const metricKey = t.dataset.metric;
                const modal = document.getElementById('metricModal');
                if (modal) {
                    modal.innerHTML = this.getMetricModalHtml(metricKey);
                    modal.style.display = 'flex';
                    this.attachMetricModalListeners(metricKey);
                }
            });
        });

        const readinessPublishBtn = document.getElementById('publishGoLiveActionBtn');
        if (readinessPublishBtn) {
            readinessPublishBtn.addEventListener('click', () => {
                this.triggerPublish();
            });
        }

        const profileTriggers = document.querySelectorAll('.subtab-trigger');
        profileTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                const target = e.currentTarget.dataset.subtab;
                
                profileTriggers.forEach(t => t.classList.remove('active'));
                e.currentTarget.classList.add('active');

                document.querySelectorAll('.profile-subtab').forEach(st => st.classList.remove('active'));
                const targetSubtab = document.getElementById(`subtab-${target}`);
                if(targetSubtab) targetSubtab.classList.add('active');
            });
        });

        const profileForm = document.getElementById('profileForm');
        if (profileForm) {
            profileForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                this.syncProfileFormToState();
                await this.syncWorkspaceToServer();
                this.showToast("Startup details validated and saved to secure database.");
                this.renderAll();
            });
        }

        const draftBtn = document.getElementById('saveDraftProfileBtn');
        if (draftBtn) {
            draftBtn.addEventListener('click', async () => {
                const activeSubtabTrigger = document.querySelector('.subtab-trigger.active');
                const activeSubtab = activeSubtabTrigger ? activeSubtabTrigger.dataset.subtab : 'basic';
                this.syncProfileFormToState();
                await this.syncWorkspaceToServer();
                this.showToast("Draft details saved successfully.");
                this.renderAll();
                const targetTrigger = document.querySelector(`.subtab-trigger[data-subtab="${activeSubtab}"]`);
                if (targetTrigger) targetTrigger.click();
            });
        }

        const addTeamBtn = document.getElementById('addTeamActionBtn');
        if (addTeamBtn) {
            addTeamBtn.addEventListener('click', () => {
                const name = document.getElementById('addTeamName').value;
                const role = document.getElementById('addTeamRole').value;
                const bio = document.getElementById('addTeamBio').value;

                if (name && role) {
                    this.state.company.team.push({ name, role, bio });
                    this.showToast(`Team member ${name} added.`);
                    this.renderAll();
                    const teamTrigger = document.querySelector('.subtab-trigger[data-subtab="team"]');
                    if(teamTrigger) teamTrigger.click();
                } else {
                    this.showToast("Validation Error: Team Name and Role are required.");
                }
            });
        }

        const removeTeamBtns = document.querySelectorAll('.remove-team-btn');
        removeTeamBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(btn.dataset.index);
                const removed = this.state.company.team.splice(idx, 1);
                this.showToast(`Removed team member: ${removed[0].name}`);
                this.renderAll();
                const teamTrigger = document.querySelector('.subtab-trigger[data-subtab="team"]');
                if(teamTrigger) teamTrigger.click();
            });
        });

        const pitchVideoUploader = document.getElementById('pitchVideoUploader');
        const browseVideoBtn = document.getElementById('browseVideoBtn');
        const pitchUploadCard = document.getElementById('pitchUploadCard');
        const pitchUploadError = document.getElementById('pitchUploadError');

        const handlePitchFile = async (file, inputEl) => {
            if (!file) return;
            const allowedExts = ['mp4', 'mov', 'webm', 'm4v'];
            const ext = (file.name.split('.').pop() || '').toLowerCase();
            const mime = (file.type || '').toLowerCase();
            const isVideoMime = mime.startsWith('video/');
            const isValidExt = allowedExts.includes(ext);
            const maxBytes = 500 * 1024 * 1024;

            if (!isValidExt || (mime && !isVideoMime) || file.size <= 0 || file.size > maxBytes) {
                if (inputEl) inputEl.value = '';
                const reason = file.size > maxBytes
                    ? 'Video exceeds the 500MB maximum size limit.'
                    : 'Unsupported file format. Please upload a valid MP4, MOV, or WebM video file.';
                if (pitchUploadError) {
                    pitchUploadError.textContent = reason;
                    pitchUploadError.style.display = 'block';
                }
                this.showToast(`Upload rejected: ${reason}`);
                return;
            }

            let headerBase64 = '';
            try {
                const sliceBuf = await file.slice(0, 64).arrayBuffer();
                const bytes = new Uint8Array(sliceBuf);
                let bin = '';
                for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
                headerBase64 = btoa(bin);
            } catch {
                headerBase64 = '';
            }

            const apiRes = await apiRequest('/api/founder/pitch', {
                method: 'POST',
                body: { name: file.name, type: file.type, size: file.size, headerBase64 }
            });
            if (!apiRes.fallbackToLocal && !apiRes.ok) {
                if (inputEl) inputEl.value = '';
                const reason = apiRes.data?.error || 'Server rejected pitch file.';
                if (pitchUploadError) {
                    pitchUploadError.textContent = reason;
                    pitchUploadError.style.display = 'block';
                }
                this.showToast(`Upload rejected: ${reason}`);
                return;
            }

            if (pitchUploadError) {
                pitchUploadError.style.display = 'none';
                pitchUploadError.textContent = '';
            }
            this.state.pitch.videoFile = (!apiRes.fallbackToLocal && apiRes.data?.videoFile) ? apiRes.data.videoFile : {
                name: file.name,
                size: (file.size / (1024 * 1024)).toFixed(1) + 'MB',
                date: 'Just now'
            };

            if (!apiRes.fallbackToLocal && apiRes.data && apiRes.data.published !== undefined) {
                this.state.published = Boolean(apiRes.data.published);
                if (apiRes.data.kycVerified !== undefined) {
                    this.state.kycVerified = Boolean(apiRes.data.kycVerified);
                }
            } else {
                this.state.published = this.isReadyToPublish();
            }

            this.enforceLiveGating();
            if (this.isWorkspaceLive()) {
                this.showToast("Pitch uploaded! Your KYC and 100% readiness are verified — your pitch is now Live to investors.");
            } else if (!this.state.kycVerified) {
                this.showToast("Pitch saved as Unlisted Draft. Complete KYC verification before your pitch goes live to investors.");
            } else {
                this.showToast("Pitch saved as Unlisted Draft. Complete remaining readiness items to reach 100% and go live.");
            }
            this.renderAll();
        };
        
        if (browseVideoBtn && pitchVideoUploader) {
            browseVideoBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                pitchVideoUploader.click();
            });
        }
        if (pitchUploadCard && pitchVideoUploader) {
            pitchUploadCard.addEventListener('click', (e) => {
                if (e.target.closest('#browseVideoBtn')) return;
                pitchVideoUploader.click();
            });
            pitchUploadCard.addEventListener('dragover', (e) => {
                e.preventDefault();
                pitchUploadCard.style.borderColor = 'var(--brand-secondary)';
            });
            pitchUploadCard.addEventListener('drop', (e) => {
                e.preventDefault();
                if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                    handlePitchFile(e.dataTransfer.files[0], pitchVideoUploader);
                }
            });
        }
        if (pitchVideoUploader) {
            pitchVideoUploader.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    handlePitchFile(e.target.files[0], pitchVideoUploader);
                }
            });
        }

        const mockPlay = document.getElementById('mockVideoPlayBtn');
        if (mockPlay) {
            mockPlay.addEventListener('click', () => {
                this.showToast("Simulating: Starting Vertical Video playback...");
                mockPlay.innerText = "⏸";
            });
        }

        const deletePitchBtn = document.getElementById('deletePitchBtn');
        if (deletePitchBtn) {
            deletePitchBtn.addEventListener('click', async () => {
                await apiRequest('/api/founder/pitch', { method: 'DELETE' });
                this.state.pitch.videoFile = null;
                this.state.published = false;
                this.enforceLiveGating();
                this.showToast("Pitch video deleted. Profile is unlisted until a new pitch video is uploaded.");
                this.renderAll();
            });
        }

        const saveTranscriptBtn = document.getElementById('saveTranscriptBtn');
        if (saveTranscriptBtn) {
            saveTranscriptBtn.addEventListener('click', async () => {
                this.state.pitch.transcript = document.getElementById('profTranscript').value;
                this.persistState();
                await this.syncWorkspaceToServer();
                this.showToast("Pitch transcript overlays updated successfully.");
            });
        }

        const thumbOpts = document.querySelectorAll('.thumb-opt');
        thumbOpts.forEach(opt => {
            opt.addEventListener('click', (e) => {
                const target = opt.dataset.thumb;
                this.state.pitch.thumbnail = target;
                this.persistState();
                thumbOpts.forEach(o => o.style.borderColor = 'transparent');
                opt.style.borderColor = 'var(--brand-secondary)';
                this.showToast(`Active thumbnail set: ${target}`);
            });
        });

        const browseVaultBtn = document.getElementById('browseVaultBtn');
        const vaultDocUploader = document.getElementById('vaultDocUploader');
        if (browseVaultBtn && vaultDocUploader) {
            browseVaultBtn.addEventListener('click', () => {
                vaultDocUploader.click();
            });
        }
        if (vaultDocUploader) {
            vaultDocUploader.addEventListener('change', async (e) => {
                if(e.target.files.length > 0) {
                    const file = e.target.files[0];
                    const categoryMap = {
                        'pdf': 'Financials',
                        'xlsx': 'Governance',
                        'csv': 'Financials',
                        'zip': 'Legal'
                    };
                    const ext = (file.name.split('.').pop() || '').toLowerCase();
                    if (!categoryMap[ext] || file.size <= 0 || file.size > 100 * 1024 * 1024) {
                        e.target.value = '';
                        this.showToast("Unsupported document: Please upload a PDF, XLSX, CSV, or ZIP file under 100MB.");
                        return;
                    }
                    const category = categoryMap[ext];

                    const apiRes = await apiRequest('/api/founder/documents', {
                        method: 'POST',
                        body: { name: file.name, size: file.size }
                    });
                    if (!apiRes.fallbackToLocal && !apiRes.ok) {
                        e.target.value = '';
                        this.showToast(apiRes.data?.error || 'Document upload failed.');
                        return;
                    }

                    const newDoc = (!apiRes.fallbackToLocal && apiRes.data?.document) ? apiRes.data.document : {
                        id: 'doc-' + Date.now(),
                        name: file.name,
                        category: category,
                        type: 'Optional',
                        status: 'Pending',
                        size: (file.size / 1024).toFixed(0) + 'KB',
                        date: 'Just now',
                        sharedWith: []
                    };
                    this.state.documents.push(newDoc);
                    this.showToast(`Uploaded ${file.name} to vault. Sent to Admin team for compliance review.`);
                    this.renderAll();
                }
            });
        }

        const shareToggles = document.querySelectorAll('.doc-share-toggle, .deal-share-toggle');
        document.querySelectorAll('.doc-filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.docFilter = btn.dataset.filter || 'all';
                this.renderAll();
            });
        });
        document.querySelectorAll('.doc-view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const doc = this.state.documents.find(d => d.id === btn.dataset.docId);
                if (!doc) return;
                const sharedList = Array.isArray(doc.sharedWith) && doc.sharedWith.length > 0
                    ? doc.sharedWith.join(', ')
                    : 'Private (not shared with any investors)';
                const expiryText = doc.expiresAt ? new Date(doc.expiresAt).toLocaleDateString('en-IN') : 'No expiry';
                const overlay = document.createElement('div');
                overlay.id = 'vaultDocPreviewModal';
                overlay.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.55); display:flex; align-items:center; justify-content:center; z-index:9999; padding:16px;';
                overlay.innerHTML = `
                    <div style="background:#fff; border-radius:14px; max-width:480px; width:100%; padding:24px; box-shadow:0 24px 60px rgba(15,23,42,0.22); border:1px solid #e2e8f0;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                            <h3 style="margin:0; font-size:1.05rem; color:#0f172a;">Document Preview</h3>
                            <button type="button" id="closeVaultDocPreview" style="border:1px solid #e2e8f0; background:#f8fafc; width:30px; height:30px; border-radius:8px; cursor:pointer; font-size:14px;">✕</button>
                        </div>
                        <div style="background:#f8faf9; border:1px solid #dce6e1; border-radius:10px; padding:14px; display:flex; flex-direction:column; gap:8px; font-size:0.85rem; color:#334155;">
                            <div><strong style="color:#0f172a;">File:</strong> ${this.escapeHtml(doc.name)} (${this.escapeHtml(doc.size)})</div>
                            <div><strong style="color:#0f172a;">Category:</strong> ${this.escapeHtml(doc.category)} · ${this.escapeHtml(doc.type)}</div>
                            <div><strong style="color:#0f172a;">Status:</strong> ${this.escapeHtml(doc.status)}</div>
                            <div><strong style="color:#0f172a;">Shared With:</strong> ${this.escapeHtml(sharedList)}</div>
                            <div><strong style="color:#0f172a;">Access Expiry:</strong> ${expiryText}</div>
                            <div><strong style="color:#0f172a;">Downloads:</strong> ${doc.allowDownload !== false ? 'Allowed' : 'View-only'}</div>
                        </div>
                        <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:18px;">
                            <button type="button" id="closeVaultDocPreviewBtn" class="btn btn-secondary" style="min-height:36px; padding:6px 16px; font-size:0.84rem;">Close</button>
                        </div>
                    </div>
                `;
                document.body.appendChild(overlay);
                const close = () => overlay.remove();
                overlay.querySelector('#closeVaultDocPreview').addEventListener('click', close);
                overlay.querySelector('#closeVaultDocPreviewBtn').addEventListener('click', close);
                overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
            });
        });
        document.querySelectorAll('.doc-revoke-all-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
                const doc = this.state.documents.find(d => d.id === btn.dataset.docId);
                if (!doc) return;
                doc.sharedWith = [];
                await apiRequest('/api/founder/documents', {
                    method: 'PATCH',
                    body: { docId: doc.id, sharedWith: [] }
                });
                this.persistState();
                this.showToast(`Revoked all investor access for ${doc.name}.`);
                this.renderAll();
            });
        });
        document.querySelectorAll('.doc-delete-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
                const doc = this.state.documents.find(d => d.id === btn.dataset.docId);
                if (!doc) return;
                this.state.documents = this.state.documents.filter(d => d.id !== doc.id);
                await apiRequest('/api/founder/documents', {
                    method: 'DELETE',
                    body: { docId: doc.id }
                }).catch(() => {});
                this.persistState();
                this.showToast(`Removed ${doc.name} from the vault.`);
                this.renderAll();
            });
        });
        document.querySelectorAll('.doc-expiry-select').forEach(sel => {
            sel.addEventListener('change', async () => {
                const docId = sel.dataset.docId;
                const doc = this.state.documents.find(d => d.id === docId);
                if (!doc) return;
                const days = parseInt(sel.value, 10);
                doc.expiresAt = days > 0 ? new Date(Date.now() + days * 86400000).toISOString() : null;
                await apiRequest('/api/founder/documents', {
                    method: 'PATCH',
                    body: { docId: doc.id, expiresAt: doc.expiresAt }
                });
                this.persistState();
                this.showToast(doc.expiresAt ? `Access set to expire in ${days} days.` : 'Access expiry cleared.');
            });
        });
        document.querySelectorAll('.doc-download-toggle').forEach(chk => {
            chk.addEventListener('change', async () => {
                const docId = chk.dataset.docId;
                const doc = this.state.documents.find(d => d.id === docId);
                if (!doc) return;
                doc.allowDownload = chk.checked;
                await apiRequest('/api/founder/documents', {
                    method: 'PATCH',
                    body: { docId: doc.id, allowDownload: doc.allowDownload }
                });
                this.persistState();
                this.showToast(doc.allowDownload ? 'Downloads allowed for authorized investors.' : 'View-only mode enabled (downloads restricted).');
            });
        });
        shareToggles.forEach(chk => {
            chk.addEventListener('change', async (e) => {
                const docId = chk.dataset.docId;
                const investor = chk.dataset.investor;
                const doc = this.state.documents.find(d => d.id === docId);
                
                if (doc) {
                    if (chk.checked) {
                        if (!doc.sharedWith.includes(investor)) {
                            doc.sharedWith.push(investor);
                            this.showToast(`Granted ${investor} secure access key to ${doc.name}.`);
                        }
                    } else {
                        doc.sharedWith = doc.sharedWith.filter(i => i !== investor);
                        this.showToast(`Revoked ${investor} access rights to ${doc.name}.`);
                    }
                    await apiRequest('/api/founder/documents', {
                        method: 'PATCH',
                        body: { docId: doc.id, sharedWith: doc.sharedWith }
                    });
                    this.renderAll();
                    
                    if(this.state.selectedDealId) {
                        const modal = document.getElementById('detailsModal');
                        modal.innerHTML = this.getDetailsModalHtml();
                        this.attachDetailsModalListeners();
                    }
                }
            });
        });

        const viewDealBtns = document.querySelectorAll('.view-deal-details-btn, .deal-action-trigger-btn');
        viewDealBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const dealId = btn.dataset.dealId;
                this.state.selectedDealId = dealId;
                const modal = document.getElementById('detailsModal');
                modal.innerHTML = this.getDetailsModalHtml();
                modal.style.display = 'flex';
                this.attachDetailsModalListeners();
            });
        });

        const editMeetBtns = document.querySelectorAll('.edit-meeting-notes-btn');
        editMeetBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const meetId = btn.dataset.meetId;
                this.state.selectedMeetingId = meetId;
                const modal = document.getElementById('meetingModal');
                modal.innerHTML = this.getMeetingModalHtml();
                modal.style.display = 'flex';
                this.attachMeetingModalListeners();
            });
        });

        const calSyncTrigger = document.getElementById('OutlookSyncBtn');
        if(calSyncTrigger) {
            calSyncTrigger.addEventListener('click', () => {
                this.showToast("Google Calendar scheduling triggers synced.");
            });
        }

        const deliverableChecks = document.querySelectorAll('.deliverable-check');
        deliverableChecks.forEach(chk => {
            chk.addEventListener('change', () => {
                const meetId = chk.dataset.meetId;
                const idx = parseInt(chk.dataset.idx);
                const meet = this.state.meetings.find(m => m.id === meetId);
                if (meet) {
                    meet.deliverables[idx].done = chk.checked;
                    this.showToast(`Deliverable task: "${meet.deliverables[idx].task}" marked ${chk.checked ? 'done' : 'incomplete'}.`);
                    this.renderAll();
                }
            });
        });

        const maskToggle = document.getElementById('settMaskToggle');
        if(maskToggle) {
            maskToggle.addEventListener('change', () => {
                this.state.identityMasking = maskToggle.checked;
                this.persistState();
                this.showToast(`Privacy Settings: Startup masking set to ${maskToggle.checked ? 'Active' : 'Disabled'}.`);
            });
        }
        const ndaToggle = document.getElementById('settNdaToggle');
        if(ndaToggle) {
            ndaToggle.addEventListener('change', () => {
                this.state.requireNDA = ndaToggle.checked;
                this.persistState();
                this.showToast(`Security Settings: NDA enforcement set to ${ndaToggle.checked ? 'Enforced' : 'Suspended'}.`);
            });
        }

        const availSelect = document.getElementById('settAvailabilitySelect');
        if (availSelect) {
            availSelect.addEventListener('change', async () => {
                this.state.availabilityStatus = availSelect.value;
                const inactive = new Set(['Funding round closed', 'Not currently fundraising', 'Temporarily paused']);
                if (inactive.has(availSelect.value)) {
                    this.state.published = false;
                }
                this.persistState();
                await this.syncWorkspaceToServer();
                this.showToast(`Availability updated to "${availSelect.value}".`);
                this.renderAll();
            });
        }

        const reportForm = document.getElementById('founderReportForm');
        if (reportForm) {
            reportForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const category = document.getElementById('founderReportCategory').value;
                const target = document.getElementById('founderReportTarget').value.trim();
                const description = document.getElementById('founderReportDesc').value.trim();
                if (!target || description.length < 10) {
                    this.showToast('Please provide a target name and description (at least 10 characters).');
                    return;
                }
                const res = await apiRequest('/api/reports', {
                    method: 'POST',
                    body: { category, target, description }
                });
                if (!res.fallbackToLocal && !res.ok) {
                    this.showToast(res.data?.error || 'Could not submit report.');
                    return;
                }
                const ref = res.data?.report?.reference || 'LOGGED';
                this.showToast(`Report submitted (${ref}). Compliance team notified.`);
                reportForm.reset();
            });
        }

        const settingsTriggers = document.querySelectorAll('.settings-trigger');
        settingsTriggers.forEach(t => {
            t.addEventListener('click', (e) => {
                const sub = t.dataset.subtab;
                settingsTriggers.forEach(tr => tr.classList.remove('active'));
                t.classList.add('active');

                document.querySelectorAll('.settings-subtab').forEach(st => st.classList.remove('active'));
                const target = document.getElementById(`settings-${sub}`);
                if(target) target.classList.add('active');
            });
        });
    }

    attachDetailsModalListeners() {
        const closeBtn = document.getElementById('closeDetailsBtn');
        const detailsModal = document.getElementById('detailsModal');
        const deal = this.state.pipeline.find(d => d.id === this.state.selectedDealId);
        
        if (closeBtn && detailsModal) {
            closeBtn.addEventListener('click', () => {
                detailsModal.style.display = 'none';
                this.state.selectedDealId = null;
            });
        }

        const stageSel = document.getElementById('dealStageSelector');
        if(stageSel && deal) {
            stageSel.addEventListener('change', () => {
                const newStage = stageSel.value;
                if(newStage) {
                    deal.stage = newStage;
                    deal.history.push({ time: "June 3, 12:00 PM", action: `Stage progressed manually to ${newStage}` });
                    this.showToast(`Pipeline Deal advanced to stage: ${newStage}`);
                    this.renderAll();
                    detailsModal.style.display = 'none';
                    this.state.selectedDealId = null;
                }
            });
        }

        const closeLostBtn = document.getElementById('dealCloseLostBtn');
        if(closeLostBtn && deal) {
            closeLostBtn.addEventListener('click', () => {
                deal.stage = 'Closed Lost';
                deal.notes = 'Deal archived by founder.';
                deal.history.push({ time: 'June 3, 12:00 PM', action: 'Deal marked Closed Lost by founder' });
                this.showToast("Deal pipeline closed and archived.");
                this.renderAll();
                detailsModal.style.display = 'none';
                this.state.selectedDealId = null;
            });
        }

        const nudgeBtn = document.getElementById('dealNudgeBtn');
        if(nudgeBtn) {
            nudgeBtn.addEventListener('click', () => {
                this.showToast("System message sent: Platform Coordinator notified to check deal activity.");
            });
        }

        const modalShareToggles = document.querySelectorAll('.deal-share-toggle');
        modalShareToggles.forEach(chk => {
            chk.addEventListener('change', () => {
                const docId = chk.dataset.docId;
                const investor = chk.dataset.investor;
                const doc = this.state.documents.find(d => d.id === docId);
                if (doc) {
                    if (chk.checked) {
                        if (!doc.sharedWith.includes(investor)) {
                            doc.sharedWith.push(investor);
                            this.showToast(`Granted access key for ${doc.name} to ${investor}`);
                        }
                    } else {
                        doc.sharedWith = doc.sharedWith.filter(i => i !== investor);
                        this.showToast(`Revoked access for ${doc.name}`);
                    }
                    detailsModal.innerHTML = this.getDetailsModalHtml();
                    this.attachDetailsModalListeners();
                }
            });
        });
    }

    attachMeetingModalListeners() {
        const closeBtn = document.getElementById('closeMeetingBtn');
        const meetingModal = document.getElementById('meetingModal');
        const meet = this.state.meetings.find(m => m.id === this.state.selectedMeetingId);
        
        if (closeBtn && meetingModal) {
            closeBtn.addEventListener('click', () => {
                meetingModal.style.display = 'none';
                this.state.selectedMeetingId = null;
            });
        }

        const saveOutcomeBtn = document.getElementById('saveMeetingOutcomeBtn');
        if(saveOutcomeBtn && meet) {
            saveOutcomeBtn.addEventListener('click', () => {
                const notes = document.getElementById('meetNotesText').value;
                const outcome = document.getElementById('meetOutcomeSelect').value;

                meet.notes = notes;
                if(outcome) {
                    meet.status = 'Completed';
                    const matchName = meet.title.split(' ')[0];
                    const deal = this.state.pipeline.find(d => d.investor.startsWith(matchName));
                    if(deal) {
                        if(outcome === 'Advance to Diligence') {
                            deal.stage = 'Diligence';
                            deal.history.push({ time: "June 3, 12:00 PM", action: "Advanced to Diligence following pitch meeting" });
                            this.showToast(`Deal advanced: ${deal.investor} is now in Diligence.`);
                        } else if(outcome === 'Closed Lost') {
                            deal.stage = 'Closed Lost';
                            deal.history.push({ time: "June 3, 12:00 PM", action: "Closed Lost following pitch meeting" });
                            this.showToast(`Deal advanced: ${deal.investor} moved to Closed Lost.`);
                        }
                    }
                }
                this.showToast("Meeting feedback logged to workspace database.");
                this.renderAll();
                meetingModal.style.display = 'none';
                this.state.selectedMeetingId = null;
            });
        }
    }

    async init() {
        this.renderAll();

        const wsRes = await apiRequest('/api/founder/workspace');
        if (!wsRes.fallbackToLocal && wsRes.ok && wsRes.data?.workspace) {
            this.applyWorkspacePayload(wsRes.data.workspace);
            if (wsRes.data.founderProfile) {
                const fp = wsRes.data.founderProfile;
                this.state.founderProfile = fp;
                if (fp.kycStatus === 'verified') {
                    this.state.kycVerified = true;
                }
                if (!this.state.company.name && fp.legalEntityName) {
                    this.state.company.name = fp.legalEntityName;
                }
            }
            this.renderAll();
        }

        const mobileNavBtn = document.getElementById('founderMobileNavBtn');
        const sidebarEl = document.getElementById('founderSidebar');
        const backdropEl = document.getElementById('founderSidebarBackdrop');
        const closeMobileNav = () => {
            if (sidebarEl) sidebarEl.classList.remove('mobile-open');
            if (backdropEl) backdropEl.classList.remove('active');
            if (mobileNavBtn) mobileNavBtn.setAttribute('aria-expanded', 'false');
        };
        if (mobileNavBtn && sidebarEl) {
            mobileNavBtn.addEventListener('click', () => {
                const opening = !sidebarEl.classList.contains('mobile-open');
                sidebarEl.classList.toggle('mobile-open', opening);
                if (backdropEl) backdropEl.classList.toggle('active', opening);
                mobileNavBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
            });
        }
        if (backdropEl) {
            backdropEl.addEventListener('click', closeMobileNav);
        }

        const sidebarLinks = document.querySelectorAll('.founder-nav-btn');
        sidebarLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const tabId = link.dataset.tab;
                
                sidebarLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');

                this.state.activeTab = tabId;
                this.renderAll();
                closeMobileNav();
            });
        });

        const supportFab = document.getElementById('supportFab');
        if (supportFab) {
            supportFab.addEventListener('click', () => {
                if (typeof window.navigateTo === 'function') {
                    window.navigateTo('/contact');
                }
            });
        }

        if (!this._boundEscapeHandler) {
            this._boundEscapeHandler = (e) => {
                if (e.key === 'Escape') {
                    const previewModal = document.getElementById('previewModal');
                    if (previewModal && previewModal.style.display === 'flex') {
                        previewModal.style.display = 'none';
                    }
                }
            };
            document.addEventListener('keydown', this._boundEscapeHandler);
        }
    }

    cleanup() {
        document.body.classList.remove('founder-override');
        if (this._boundEscapeHandler) {
            document.removeEventListener('keydown', this._boundEscapeHandler);
            this._boundEscapeHandler = null;
        }
    }
}


