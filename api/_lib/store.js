const fs = require('fs');
const crypto = require('crypto');
const { hashPasswordScrypt } = require('./crypto');

const STORE_FILE = '/tmp/fe_backend_store_v1.json';

function createInitialTenantAcme() {
    return {
        tenantId: 'tenant-acme',
        kycVerified: true,
        published: false,
        company: {
            name: 'Acme Corp',
            hq: 'Bangalore, India',
            tagline: 'Automating compliance workflows for SMEs.',
            sector: 'FinTech',
            stage: 'Seed',
            story: 'We started Acme Corp to solve the manual, fragmented compliance processes that hold back growing SMEs. Having spent 5 years in business operations, we saw founders spending up to 20% of their time on compliance audits rather than scaling their business.',
            usp: '10x faster verification through direct API integrations and unified dashboarding.',
            competition: 'Legacy compliance consultants and single-point SaaS verification platforms.',
            gtm: 'Direct outbound sales targeting Series A startups and strategic partnership channels with legal/accounting advisors.',
            team: [
                { name: 'John Doe', role: 'CEO & Founder', bio: 'Former FinTech engineering lead.' },
                { name: 'Jane Smith', role: 'CTO & Co-founder', bio: 'AI systems researcher and ex-senior architect.' }
            ]
        },
        financials: {
            status: 'revenue',
            mrr: '$12,500',
            burn: '$8,000',
            runway: 15,
            traction: '12 active enterprise pilots, growing at 15% MoM, with a 95% pilot-to-paid conversion rate.'
        },
        raise: {
            target: '$1,500,000',
            roundType: 'Seed',
            valuation: '$8,000,000',
            equity: '15%',
            useOfFunds: '40% Engineering, 40% GTM Expansion, 20% Regulatory Compliance operations.',
            narrative: 'This round will fund the scaling of our automated compliance pipeline to reach $100K MRR and expand to South East Asian markets.'
        },
        pitch: {
            videoFile: null,
            thumbnail: 'mock_cover_1.jpg',
            transcript: 'Hi, I am John, founder of Acme Corp. Compliance is a $20B headache that takes weeks. With Acme, it takes 15 minutes. We connect directly to registries and APIs to automate auditing for SMEs. We already have 12 paid pilots, growing 15% MoM. We are raising $1.5M to scale. Join us on our journey.',
            scriptReviewed: true
        },
        documents: [
            { id: 'doc-1', tenantId: 'tenant-acme', name: 'Q1_Financials_Draft.pdf', category: 'Financials', type: 'Mandatory', status: 'Approved', size: '1.2MB', date: 'May 20, 2026', sharedWith: [], contentSummary: 'Acme Corp Q1 Financials summary (confidential tenant-acme fixture).' },
            { id: 'doc-2', tenantId: 'tenant-acme', name: 'Articles_of_Incorporation.pdf', category: 'Governance', type: 'Mandatory', status: 'Approved', size: '2.4MB', date: 'May 18, 2026', sharedWith: [], contentSummary: 'Acme Corp Articles of Incorporation (confidential tenant-acme fixture).' },
            { id: 'doc-3', tenantId: 'tenant-acme', name: 'Acme_Cap_Table_Seed.xlsx', category: 'Governance', type: 'Optional', status: 'Pending', size: '650KB', date: 'June 1, 2026', sharedWith: [], contentSummary: 'Acme Corp Seed Cap Table.' }
        ],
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
        matchNotifs: true
    };
}

function createInitialTenantSynthOS() {
    return {
        tenantId: 'tenant-synthos',
        kycVerified: true,
        published: false,
        company: {
            name: 'SynthOS Labs',
            hq: 'Mumbai, India',
            tagline: 'Autonomous observability for distributed inference clusters.',
            sector: 'AI/ML',
            stage: 'Seed',
            story: 'SynthOS Labs reduces GPU cluster idle time by 38% through deterministic kernel telemetry.',
            usp: 'Zero-overhead eBPF GPU profiling.',
            competition: 'Legacy APM vendors.',
            gtm: 'Enterprise AI engineering teams.',
            team: [
                { name: 'Bob Jones', role: 'CEO & Co-founder', bio: 'Distributed systems architect.' }
            ]
        },
        financials: {
            status: 'revenue',
            mrr: '$24,000',
            burn: '$14,000',
            runway: 18,
            traction: '6 paying AI infra customers.'
        },
        raise: {
            target: '$3,000,000',
            roundType: 'Seed',
            valuation: '$15,000,000',
            equity: '16%',
            useOfFunds: '60% Core Systems, 40% Enterprise GTM.',
            narrative: 'Scale to 30 enterprise inference clusters.'
        },
        pitch: {
            videoFile: null,
            thumbnail: 'mock_cover_1.jpg',
            transcript: 'SynthOS Labs cuts inference compute waste across multi-node clusters.',
            scriptReviewed: true
        },
        documents: [
            { id: 'doc-synthos-1', tenantId: 'tenant-synthos', name: 'SynthOS_Q2_Financials.pdf', category: 'Financials', type: 'Mandatory', status: 'Approved', size: '1.8MB', date: 'June 1, 2026', sharedWith: [], contentSummary: 'SynthOS Labs Q2 Financials (confidential tenant-synthos fixture).' },
            { id: 'doc-synthos-2', tenantId: 'tenant-synthos', name: 'SynthOS_Incorporation_Cert.pdf', category: 'Governance', type: 'Mandatory', status: 'Approved', size: '2.1MB', date: 'May 15, 2026', sharedWith: [], contentSummary: 'SynthOS Labs Incorporation Certificate (confidential tenant-synthos fixture).' }
        ],
        pipeline: [],
        meetings: [],
        alerts: [],
        settingsPlan: 'Venture Growth',
        creditsIntros: 5,
        creditsVaults: 3,
        identityMasking: true,
        requireNDA: true,
        emailNotifs: true,
        smsNotifs: false,
        matchNotifs: true
    };
}

function createInitialStore() {
    const founderPwd = process.env.DEMO_FOUNDER_PASSWORD || 'FounderDemo#2026';
    const founderBPwd = process.env.DEMO_FOUNDER_B_PASSWORD || 'FounderBDemo#2026';
    const investorPwd = process.env.DEMO_INVESTOR_PASSWORD || 'InvestorDemo#2026';
    const adminPwd = process.env.DEMO_ADMIN_PASSWORD || 'AdminDemo#2026';

    return {
        users: {
            'founder@fundingeasy.in': {
                id: 'usr-founder-a',
                email: 'founder@fundingeasy.in',
                name: 'John Doe',
                role: 'entrepreneur',
                tenantId: 'tenant-acme',
                kycStatus: 'verified',
                salt: 'fe_srv_founder_a_v1',
                hash: hashPasswordScrypt(founderPwd, 'fe_srv_founder_a_v1')
            },
            'founder-b@fundingeasy.in': {
                id: 'usr-founder-b',
                email: 'founder-b@fundingeasy.in',
                name: 'Bob Jones',
                role: 'entrepreneur',
                tenantId: 'tenant-synthos',
                kycStatus: 'verified',
                salt: 'fe_srv_founder_b_v1',
                hash: hashPasswordScrypt(founderBPwd, 'fe_srv_founder_b_v1')
            },
            'investor@fundingeasy.in': {
                id: 'usr-investor-1',
                email: 'investor@fundingeasy.in',
                name: 'Jane Sterling',
                role: 'investor',
                tenantId: 'tenant-investor-1',
                investorOrg: 'Climate Capital',
                kycStatus: 'verified',
                salt: 'fe_srv_investor_v1',
                hash: hashPasswordScrypt(investorPwd, 'fe_srv_investor_v1')
            },
            'admin@fundingeasy.in': {
                id: 'usr-admin-1',
                email: 'admin@fundingeasy.in',
                name: 'System Admin',
                role: 'admin',
                tenantId: 'tenant-platform-admin',
                kycStatus: 'verified',
                salt: 'fe_srv_admin_v1',
                hash: hashPasswordScrypt(adminPwd, 'fe_srv_admin_v1')
            }
        },
        tenants: {
            'tenant-acme': createInitialTenantAcme(),
            'tenant-synthos': createInitialTenantSynthOS()
        },
        lockouts: {},
        ipRateLimits: {},
        resetTokens: {},
        resetRateLimits: {},
        contactTickets: [],
        auditLogs: []
    };
}

function getStore() {
    if (!globalThis.__feBackendStore) {
        try {
            if (fs.existsSync(STORE_FILE)) {
                const parsed = JSON.parse(fs.readFileSync(STORE_FILE, 'utf8'));
                if (parsed && parsed.users && parsed.tenants) {
                    globalThis.__feBackendStore = parsed;
                }
            }
        } catch {
            // Fall back to fresh fixture store
        }
        if (!globalThis.__feBackendStore) {
            globalThis.__feBackendStore = createInitialStore();
            saveStore();
        }
    }
    // Enforce invariant: unpublished/pre-pitch workspaces never carry downstream investor activity
    for (const t of Object.values(globalThis.__feBackendStore.tenants || {})) {
        if (!t.kycVerified || !t.published || !(t.pitch && t.pitch.videoFile)) {
            t.published = false;
            t.pipeline = [];
            t.meetings = [];
            t.alerts = [];
            (t.documents || []).forEach(d => { d.sharedWith = []; });
        }
    }
    return globalThis.__feBackendStore;
}

function saveStore() {
    try {
        if (globalThis.__feBackendStore) {
            fs.writeFileSync(STORE_FILE, JSON.stringify(globalThis.__feBackendStore), { encoding: 'utf8', mode: 0o600 });
        }
    } catch {
        // Ignore read-only filesystem edge cases
    }
}

function sanitizeText(val, maxLen = 500) {
    if (val === null || val === undefined) return '';
    return String(val).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function sanitizeFilename(name) {
    const base = sanitizeText(name, 160).replace(/^.*[\\/]/, '');
    return base.replace(/[^a-zA-Z0-9._\- ()]/g, '_').slice(0, 120);
}

function sanitizeHttpsUrl(val) {
    const str = sanitizeText(val, 500);
    if (!str) return '';
    try {
        const parsed = new URL(str);
        return parsed.protocol === 'https:' ? parsed.toString() : '';
    } catch {
        return '';
    }
}

function pickAllowedCompany(input, current) {
    const out = { ...current };
    const limits = {
        name: 120, hq: 120, tagline: 240, sector: 80, stage: 60,
        story: 3000, usp: 400, competition: 400, gtm: 1000
    };
    for (const [k, maxLen] of Object.entries(limits)) {
        if (Object.prototype.hasOwnProperty.call(input, k) && input[k] !== undefined) {
            out[k] = sanitizeText(input[k], maxLen);
        }
    }
    if (Array.isArray(input.team)) {
        out.team = input.team.slice(0, 25).map(m => ({
            name: sanitizeText(m && m.name, 100),
            role: sanitizeText(m && m.role, 100),
            bio: sanitizeText(m && m.bio, 300)
        })).filter(m => m.name && m.role);
    }
    return out;
}

function pickAllowedFinancials(input, current) {
    const out = { ...current };
    ['status', 'mrr', 'burn'].forEach(k => {
        if (Object.prototype.hasOwnProperty.call(input, k) && input[k] !== undefined) {
            out[k] = sanitizeText(input[k], 80);
        }
    });
    if (Object.prototype.hasOwnProperty.call(input, 'runway') && input.runway !== undefined) {
        const n = parseInt(input.runway, 10);
        out.runway = Number.isFinite(n) ? Math.max(0, Math.min(240, n)) : current.runway;
    }
    if (Object.prototype.hasOwnProperty.call(input, 'traction') && input.traction !== undefined) {
        out.traction = sanitizeText(input.traction, 1000);
    }
    return out;
}

function pickAllowedRaise(input, current) {
    const out = { ...current };
    const limits = {
        target: 80, roundType: 60, valuation: 80, equity: 40,
        useOfFunds: 1000, narrative: 1500
    };
    for (const [k, maxLen] of Object.entries(limits)) {
        if (Object.prototype.hasOwnProperty.call(input, k) && input[k] !== undefined) {
            out[k] = sanitizeText(input[k], maxLen);
        }
    }
    return out;
}

function checkRateLimit(bucket, key, limit, windowMs) {
    const store = getStore();
    if (!store.ipRateLimits) store.ipRateLimits = {};
    const bKey = `${bucket}:${key}`;
    const now = Date.now();
    const rec = store.ipRateLimits[bKey] || { count: 0, windowStart: now };
    if (now - rec.windowStart > windowMs) {
        rec.count = 0;
        rec.windowStart = now;
    }
    rec.count += 1;
    store.ipRateLimits[bKey] = rec;
    saveStore();
    return { allowed: rec.count <= limit, retryAfterSec: Math.ceil((rec.windowStart + windowMs - now) / 1000) };
}

function appendAuditLog(action, actorEmail, target, outcome = 'allowed') {
    const store = getStore();
    store.auditLogs.unshift({
        id: `aud-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        timestamp: new Date().toISOString(),
        actor: actorEmail || 'anonymous',
        action,
        target: target || '',
        outcome
    });
    if (store.auditLogs.length > 200) store.auditLogs.length = 200;
    saveStore();
}

function createBlankTenantForUser(tenantId, companyName, ownerName) {
    const base = createInitialTenantAcme();
    base.tenantId = tenantId;
    base.kycVerified = false;
    base.published = false;
    base.company.name = companyName || 'New Startup';
    base.company.team = ownerName ? [{ name: ownerName, role: 'Founder', bio: '' }] : [];
    base.documents = [];
    base.pipeline = [];
    base.meetings = [];
    base.alerts = [];
    return base;
}

function findDocumentById(docId) {
    const store = getStore();
    for (const [tenantId, tenant] of Object.entries(store.tenants)) {
        const doc = (tenant.documents || []).find(d => d.id === docId);
        if (doc) return { tenantId, tenant, doc };
    }
    return null;
}

function ensureVerifiedKycDocs(tenant, actorEmail) {
    if (!tenant) return;
    if (!Array.isArray(tenant.documents)) tenant.documents = [];
    const mandatoryDocs = tenant.documents.filter(d => d.type === 'Mandatory');
    if (mandatoryDocs.length === 0) {
        tenant.documents.push(
            {
                id: `doc-kyc-reg-${tenant.tenantId}`,
                tenantId: tenant.tenantId,
                name: 'Business_Registration_Cert.pdf',
                category: 'Governance',
                type: 'Mandatory',
                status: 'Approved',
                size: '1.1MB',
                date: 'Just now',
                sharedWith: [],
                contentSummary: `Verified registration record for ${actorEmail || tenant.tenantId}`
            },
            {
                id: `doc-kyc-ops-${tenant.tenantId}`,
                tenantId: tenant.tenantId,
                name: 'Operating_Proof_Statement.pdf',
                category: 'Financials',
                type: 'Mandatory',
                status: 'Approved',
                size: '940KB',
                date: 'Just now',
                sharedWith: [],
                contentSummary: `Verified operating proof for ${actorEmail || tenant.tenantId}`
            }
        );
    }
}

function isTenantReadyToPublish(tenant) {
    if (!tenant || !tenant.kycVerified) return false;
    const c = tenant.company || {};
    const f = tenant.financials || {};
    const r = tenant.raise || {};
    const profileOk = !!(c.name && c.hq && c.tagline && c.sector && c.stage && c.story && c.usp && c.competition && c.gtm && Array.isArray(c.team) && c.team.length > 0);
    const finOk = !!(f.status && f.mrr && f.burn && f.runway && f.traction);
    const raiseOk = !!(r.target && r.roundType && r.valuation && r.equity && r.useOfFunds && r.narrative);
    const pitchOk = !!(tenant.pitch && tenant.pitch.videoFile);
    const mandatoryDocs = (tenant.documents || []).filter(d => d.type === 'Mandatory');
    const docsOk = mandatoryDocs.length > 0 && mandatoryDocs.every(d => d.status === 'Approved');
    return profileOk && finOk && raiseOk && pitchOk && docsOk;
}

function validatePitchUpload({ name, type, size, headerBase64 }) {
    const allowedExts = ['mp4', 'mov', 'webm', 'm4v'];
    const allowedMimes = ['video/mp4', 'video/quicktime', 'video/webm', 'video/x-m4v'];
    const safeName = sanitizeFilename(name);
    const ext = (safeName.split('.').pop() || '').toLowerCase();
    const mime = String(type || '').toLowerCase().trim();
    const byteSize = Number(size || 0);
    const maxBytes = 500 * 1024 * 1024;

    if (!safeName || !allowedExts.includes(ext)) {
        return { ok: false, error: 'Unsupported file format. Please upload a valid MP4, MOV, or WebM video file.' };
    }
    if (mime && !allowedMimes.includes(mime)) {
        return { ok: false, error: 'Invalid MIME type. Only MP4, MOV, and WebM video payloads are accepted.' };
    }
    if (!Number.isFinite(byteSize) || byteSize <= 0 || byteSize > maxBytes) {
        return { ok: false, error: 'Invalid file size. Video must be between 1 byte and 500MB.' };
    }

    if (headerBase64 && typeof headerBase64 === 'string') {
        try {
            const buf = Buffer.from(headerBase64, 'base64');
            // Reject obvious plain-text payloads masquerading as video
            if (buf.length > 0) {
                const hasMp4Ftyp = buf.includes(Buffer.from('ftyp'));
                const isWebmEbml = buf.length >= 4 && buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3;
                const isMostlyPrintableAscii = buf.every(b => (b >= 0x20 && b <= 0x7e) || b === 0x09 || b === 0x0a || b === 0x0d);
                if (!hasMp4Ftyp && !isWebmEbml && isMostlyPrintableAscii) {
                    return { ok: false, error: 'File signature check failed: payload appears to be plain text rather than binary video.' };
                }
            }
        } catch {
            return { ok: false, error: 'Malformed file header payload.' };
        }
    }

    return { ok: true, safeName };
}

function validateDocumentUpload({ name, size, contentBase64, dataUrl }) {
    const allowedExts = ['pdf', 'xlsx', 'csv', 'zip'];
    const safeName = sanitizeFilename(name);
    const ext = (safeName.split('.').pop() || '').toLowerCase();
    const byteSize = Number(size || 0);
    const maxBytes = 100 * 1024 * 1024;

    if (!safeName || !allowedExts.includes(ext)) {
        return { ok: false, error: 'Unsupported document format. Allowed: PDF, XLSX, CSV, ZIP.' };
    }
    if (!Number.isFinite(byteSize) || byteSize <= 0 || byteSize > maxBytes) {
        return { ok: false, error: 'Invalid document size. Must be under 100MB.' };
    }

    const rawB64 = typeof contentBase64 === 'string' && contentBase64.trim()
        ? contentBase64.trim()
        : (typeof dataUrl === 'string' && dataUrl.includes(',') ? dataUrl.split(',')[1].trim() : '');
    if (rawB64) {
        let buf;
        try {
            buf = Buffer.from(rawB64, 'base64');
        } catch {
            return { ok: false, error: 'Corrupt document payload.' };
        }
        if (!buf || buf.length === 0) {
            return { ok: false, error: 'Empty document payload is not allowed.' };
        }
        if (ext === 'pdf' && buf.subarray(0, 5).toString('ascii') !== '%PDF-') {
            return { ok: false, error: 'Invalid PDF signature. File header does not match PDF.' };
        }
        if ((ext === 'zip' || ext === 'xlsx') && !(buf[0] === 0x50 && buf[1] === 0x4b)) {
            return { ok: false, error: `Invalid ${ext.toUpperCase()} signature.` };
        }
        if (ext === 'csv' && buf.includes(0x00)) {
            return { ok: false, error: 'Invalid CSV file: binary content detected.' };
        }
    }

    return { ok: true, ext, safeName };
}

module.exports = {
    getStore,
    saveStore,
    sanitizeText,
    sanitizeFilename,
    sanitizeHttpsUrl,
    pickAllowedCompany,
    pickAllowedFinancials,
    pickAllowedRaise,
    checkRateLimit,
    appendAuditLog,
    createBlankTenantForUser,
    findDocumentById,
    isTenantReadyToPublish,
    ensureVerifiedKycDocs,
    validatePitchUpload,
    validateDocumentUpload
};
