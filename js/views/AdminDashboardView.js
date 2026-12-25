import AbstractView from './AbstractView.js';
import { apiRequest } from '../utils/api.js';

export default class extends AbstractView {
    constructor() {
        super();
        this.setTitle("Admin Control | Funding Easy");
        this.state = {
            activeModule: 'overview',
            selectedKycId: null,
            kycFilterStatus: 'All',
            pitchFilterStatus: 'All',
            introFilterStatus: 'All',
            coordinationFilterStatus: 'All',
            dealsFilterStatus: 'All',
            riskFilterStatus: 'All Open',
            selectedPitchId: null,
            selectedCheckboxes: [],
            emergencyLockdown: false,
            showDualAdminModal: false,
            dualAdminActionTarget: null,
            kycQueue: [
                { id: 'k1', name: 'Nexus Health', role: 'Entrepreneur', submitted: '2 hours ago', type: 'Entity KYC', risk: 'Low', status: 'Pending Review', assigned: 'Unassigned', lastPlaidCheck: '2026-06-03 10:05:00 UTC' },
                { id: 'k2', name: 'John Doe', role: 'Investor', submitted: '5 hours ago', type: 'Identity KYC', risk: 'Medium', status: 'Pending Review', assigned: 'Sarah (Compliance)', lastPlaidCheck: '2026-06-03 07:05:00 UTC' }
            ],
            pitchQueue: [
                { id: 'p1', startup: 'Acme Corp', sector: 'FinTech', round: 'Seed', target: '$1.5M', valuation: '$10M', founder: 'Alice Smith', founderBio: 'CEO & Founder, former Stripe Eng', founderEmail: 'alice@acme.co', submitted: '1 day ago', sla: '10h left SLA', slaUrgent: false, aiStatus: 'Passed', aiScore: 'AI: 98% Match', aiFlagDetail: '', status: 'Pending Moderation', visibility: 'Internal', assigned: 'Me', videoDuration: '02:45', videoSeconds: 165, videoFormat: '9:16 HD MP4', pitchSummary: 'Real-time B2B treasury & cross-border settlement rails for Indian SMEs.', deckName: 'Acme_Pitch_Deck_v2.pdf', deckPages: '16 pages, verified', modelName: 'Financial_Model_2026.xlsx', capTableName: 'Cap_Table.xlsx', kycVerified: 'Verified (Completed May 12)', originality: '98% unique (no plagiarism)', notes: 'Pitch deck is solid. Financial model matches market standards. Strong founder pedigree. Recommended for approval.' },
                { id: 'p2', startup: 'SynthOS', sector: 'AI/ML', round: 'Pre-Seed', target: '$500K SAFE', valuation: '$6M', founder: 'Bob Jones', founderBio: 'Founder & CTO, ML Systems', founderEmail: 'bob@synthos.io', submitted: '2 days ago', sla: 'Overdue', slaUrgent: true, aiStatus: '1 Flag', aiScore: 'IP overlap check', aiFlagDetail: 'Potential patent overlap flagged in automated scan', status: 'Under Review', visibility: 'Internal', assigned: 'Me', videoDuration: '03:15', videoSeconds: 195, videoFormat: '9:16 HD MP4', pitchSummary: 'Autonomous enterprise workflow orchestration with deterministic audit trails.', deckName: 'SynthOS_Seed_Deck.pdf', deckPages: '14 pages, verified', modelName: 'SynthOS_Model_v1.xlsx', capTableName: 'Cap_Table.xlsx', kycVerified: 'Pending UBO Check', originality: '84% unique (IP overlap check)', notes: 'Reviewing IP overlap flag with legal compliance before investor publication.' },
                { id: 'p3', startup: 'EcoLogix', sector: 'ClimateTech', round: 'Seed', target: '$2.0M', valuation: '$12M', founder: 'Marcus Vance', founderBio: 'Founder & CEO, Carbon Ops', founderEmail: 'marcus@ecologix.io', submitted: '4 hours ago', sla: '18h left SLA', slaUrgent: false, aiStatus: 'Passed', aiScore: 'AI: 96% Match', aiFlagDetail: '', status: 'Pending Moderation', visibility: 'Internal', assigned: 'Sarah', videoDuration: '02:10', videoSeconds: 130, videoFormat: '9:16 HD MP4', pitchSummary: 'Industrial cold-chain decarbonization with verified carbon credit telemetry.', deckName: 'EcoLogix_Deck.pdf', deckPages: '18 pages, verified', modelName: 'EcoLogix_UnitEcon.xlsx', capTableName: 'Cap_Table.xlsx', kycVerified: 'Verified (Completed Jun 01)', originality: '99% unique (no plagiarism)', notes: 'Clean climate-tech metrics and verified pilot contracts.' },
                { id: 'p4', startup: 'Apex Health', sector: 'HealthTech', round: 'Series A', target: '$4.0M', valuation: '$22M', founder: 'Dr. Elena Rostova', founderBio: 'MD, Founder & CEO', founderEmail: 'elena@apexhealth.in', submitted: '6 hours ago', sla: '16h left SLA', slaUrgent: false, aiStatus: 'Passed', aiScore: 'AI: 95% Match', aiFlagDetail: '', status: 'Pending Moderation', visibility: 'Internal', assigned: 'Me', videoDuration: '02:58', videoSeconds: 178, videoFormat: '9:16 HD MP4', pitchSummary: 'AI-assisted clinical triage and diagnostic routing across Tier-2 hospital networks.', deckName: 'Apex_SeriesA_Deck.pdf', deckPages: '20 pages, verified', modelName: 'Apex_Projections.xlsx', capTableName: 'Cap_Table.xlsx', kycVerified: 'Verified (Completed May 28)', originality: '97% unique (no plagiarism)', notes: 'Clinical trial milestones documented and verified.' }
            ],
            pitchActiveTab: 'all',
            pitchFilterSector: 'All',
            pitchFilterRound: 'All',
            pitchFilterRisk: 'All',
            pitchFilterAssigned: 'All',
            pitchFilterTimeframe: 'All',
            riskFlagsQueue: [
                { id: 'r1', caseId: 'FLG-204', entity: 'John Doe', type: 'Investor', severity: 'Critical', reason: 'Fraud Suspicion - Stolen ID', category: 'Identity Fraud', status: 'Escalated', assignee: 'System Admin', submitted: '2 hours ago', sla: 'SLA: 1h 15m', fraudScore: '92 / 100', accountStatus: 'Frozen', linkedDeals: '2 active deals', signals: ['Stolen ID match detected via Identity Registry API', 'IP / Device mismatch detected (foreign proxy)', 'Address discrepancy: 452 Park Ave vs 128 Broadway'], history: [{ time: '2h ago', actor: 'AI Fraud Engine', action: 'Flagged for identity document mismatch.' }, { time: '1h ago', actor: 'Sarah (Compliance)', action: 'Escalated to System Admin (Jane Doe).' }, { time: '45m ago', actor: 'System', action: 'Account temporarily frozen pending review.' }], notes: 'Investor ID flagged on identity verification. Address mismatch matches known fraudulent pattern. Requesting physical notary verification or utility bill.' },
                { id: 'r2', caseId: 'FLG-203', entity: 'Nexus Health', type: 'Startup', severity: 'Medium', reason: 'Misleading pitch content', category: 'Content Compliance', status: 'Open', assignee: 'Unassigned', submitted: '1 day ago', sla: '', fraudScore: '48 / 100', accountStatus: 'Active', linkedDeals: '1 active deal', signals: ['Unverified FDA approval claim in pitch deck slide 4', 'Automated compliance keyword trigger'], history: [{ time: '1 day ago', actor: 'Investor 1', action: 'Reported pitch video for making unverified FDA approval claims.' }], notes: 'Awaiting clinical regulatory filing proof from founder.' },
                { id: 'r3', caseId: 'FLG-198', entity: 'Apex Tech', type: 'Startup', severity: 'Resolved', reason: 'Disputed document access', category: 'Access Dispute', status: 'Closed', assignee: 'Sarah (Compliance)', submitted: '4 days ago', sla: '', fraudScore: '14 / 100', accountStatus: 'Active', linkedDeals: '3 active deals', signals: ['External counsel VDR permission revocation dispute'], history: [{ time: '4 days ago', actor: 'System', action: 'VDR access dispute logged.' }, { time: '3 days ago', actor: 'Sarah (Compliance)', action: 'Resolved with entity and restored scoped permissions.' }], notes: 'Resolved cleanly; VDR permissions verified.' },
                { id: 'r4', caseId: 'FLG-195', entity: 'CryptoFund', type: 'Investor', severity: 'Resolved', reason: 'Multiple failed 2FA', category: 'Account Security', status: 'Closed', assignee: 'System', submitted: '6 days ago', sla: '', fraudScore: '22 / 100', accountStatus: 'Active', linkedDeals: '1 active deal', signals: ['5 consecutive failed TOTP attempts from new IP'], history: [{ time: '6 days ago', actor: 'System', action: 'Temporary 2FA lockout triggered.' }, { time: '6 days ago', actor: 'System', action: 'User re-verified via recovery key.' }], notes: 'User confirmed legitimate login attempt.' }
            ],
            riskActiveTab: 'all',
            riskFilterSeverity: 'All',
            riskFilterAssignee: 'All',
            riskFilterCategory: 'All',
            selectedRiskId: null,
            introductionsQueue: [
                { id: 'INT-001', startup: 'Acme Corp', round: 'Seed', startupSector: 'FinTech', fundingAsk: '$1.5M', pitchRating: '4.8/5', founderName: 'Alice Smith', founderRole: 'CEO · FinTech SaaS, API Compliance', investor: 'John Smith', investorFirm: 'Smith Ventures', investorRole: 'Partner, Tier 1', investorType: 'Partner, Tier 1', investorTier: 'Tier 1', thesis: 'Early-stage FinTech', ticketSize: '$100K - $250K', investorKyc: 'Cleared', status: 'Pending Match', date: 'Created Jun 2', sla: 'Due in 4h', slaUrgent: true, score: 92, scoreLabel: 'Mandate Fit', matchmaker: 'Jane Doe', scoreBreakdown: { sector: 'High (FinTech SaaS ↔ Fund III Mandate)', stage: 'Exact (Seed round, $1.5M target vs $1M–$3M sweet spot)', geo: 'Match (US & India Mid-market)', past: 'Investor previously backed Stripe / compliance tech' }, history: [{ time: 'Jun 2, 09:15 AM', actor: 'System', action: 'Match generated by AI Sourcing engine' }, { time: 'Jun 2, 11:30 AM', actor: 'Admin', action: 'Reviewed & verified mandate alignment' }, { time: 'Jun 2, 02:45 PM', actor: 'System', action: 'Opt-in requested from founder Alice Smith' }], notes: 'Alice approved intro. John Smith is actively seeking mid-market API compliance tools. Strong mutual fit.' },
                { id: 'INT-002', startup: 'SynthOS', round: 'Pre-Seed', startupSector: 'AI/ML', fundingAsk: '$500K SAFE', pitchRating: '4.5/5', founderName: 'Bob Jones', founderRole: 'Founder & CTO · AI Systems', investor: 'Sarah Lee', investorFirm: 'Apex Capital', investorRole: 'Principal', investorType: 'VC', investorTier: 'Tier 1', thesis: 'Seed AI', ticketSize: '$500K - $1M', investorKyc: 'Cleared', status: 'Matched', date: 'Pending founder', sla: '1 day ago', slaUrgent: false, score: 88, scoreLabel: 'AI Moat Match', matchmaker: 'Jane Doe', scoreBreakdown: { sector: 'High (Enterprise AI ↔ Seed Thesis)', stage: 'Match (Pre-Seed SAFE)', geo: 'Match (Bengaluru / Global)', past: 'Backed 2 workflow automation startups' }, history: [{ time: 'Jun 1, 10:00 AM', actor: 'System', action: 'AI Match Generated' }, { time: 'Jun 1, 01:20 PM', actor: 'Sarah (Compliance)', action: 'Reviewed and confirmed match.' }], notes: 'Waiting on founder confirmation before sending warm intro email.' },
                { id: 'INT-003', startup: 'Nexus Health', round: 'Series A', startupSector: 'HealthTech', fundingAsk: '$4.0M', pitchRating: '4.9/5', founderName: 'Dr. Priya Nair', founderRole: 'CEO · Clinical AI', investor: 'Alex Wong', investorFirm: 'Global Health Fund', investorRole: 'Managing Director', investorType: 'Fund', investorTier: 'Tier 1', thesis: 'Health & Wellness', ticketSize: '$2M - $5M', investorKyc: 'Cleared', status: 'Intro Sent', date: 'Waiting on investor', sla: '2 days ago', slaUrgent: false, score: 75, scoreLabel: 'Geography Fit', matchmaker: 'Mike Ops', scoreBreakdown: { sector: 'Medium (Digital Health)', stage: 'Exact (Series A)', geo: 'Match (India & APAC)', past: 'No prior overlap' }, history: [{ time: 'May 30, 09:00 AM', actor: 'System', action: 'AI Match Generated' }, { time: 'May 30, 04:10 PM', actor: 'System Admin', action: 'Sent introduction via platform.' }], notes: 'Follow up with Alex Wong if no response within 24h.' },
                { id: 'INT-004', startup: 'BioGen', round: 'Seed', startupSector: 'BioTech', fundingAsk: '$2.0M', pitchRating: '4.7/5', founderName: 'Rohan Mehta', founderRole: 'Founder · Biopharma Tools', investor: 'Global Ventures', investorFirm: 'Fund III', investorRole: 'Tier 1', investorType: 'VC', investorTier: 'Tier 1', thesis: 'BioTech & Life Sciences', ticketSize: '$1M - $3M', investorKyc: 'Cleared', status: 'Accepted', date: 'Meeting scheduled', sla: '4 days ago', slaUrgent: false, score: 95, scoreLabel: 'High Conviction', matchmaker: 'Jane Doe', scoreBreakdown: { sector: 'Exact (BioTech Tools)', stage: 'Exact (Seed $2M)', geo: 'Match (Global)', past: 'Lead investor in 3 BioTech deals' }, history: [{ time: 'May 28, 11:00 AM', actor: 'Global Ventures', action: 'Accepted introduction and requested VDR.' }], notes: 'Introductory meeting scheduled; ready for Coordination handoff.' },
                { id: 'INT-005', startup: 'EcoPack', round: 'Pre-Seed', startupSector: 'ClimateTech', fundingAsk: '$300K', pitchRating: '4.2/5', founderName: 'Ananya Rao', founderRole: 'Founder · Sustainable Packaging', investor: 'Green Angels', investorFirm: 'Angel Syndicate', investorRole: 'Syndicate Lead', investorType: 'Angel', investorTier: 'Tier 2', thesis: 'Climate impact', ticketSize: '$50K - $250K', investorKyc: 'Cleared', status: 'Declined', date: 'Off-thesis', sla: '7 days ago', slaUrgent: false, score: 65, scoreLabel: 'Low Fit', matchmaker: 'Mike Ops', scoreBreakdown: { sector: 'Partial (Hardware vs Software mandate)', stage: 'Match (Pre-Seed)', geo: 'Match (India)', past: 'None' }, history: [{ time: 'May 25, 03:30 PM', actor: 'Green Angels', action: 'Declined introduction: Off-thesis hardware.' }], notes: 'Re-match with Climate Hardware angels.' },
                { id: 'INT-006', startup: 'AeroSpace Logix', round: 'Seed', startupSector: 'DeepTech', fundingAsk: '$1.2M', pitchRating: '4.6/5', founderName: 'Vikram Singh', founderRole: 'Founder · Autonomous Drones', investor: 'Marcus Vance', investorFirm: 'Starlight Ventures', investorRole: 'General Partner', investorType: 'VC', investorTier: 'Tier 1', thesis: 'DeepTech & Defense', ticketSize: '$500K - $2M', investorKyc: 'Cleared', status: 'Pending Match', date: 'Created Jun 3', sla: 'Due in 18h', slaUrgent: false, score: 91, scoreLabel: 'DeepTech Mandate', matchmaker: 'Jane Doe', scoreBreakdown: { sector: 'Exact (DeepTech / Aerospace)', stage: 'Exact (Seed $1.2M)', geo: 'Match (India)', past: 'Backed 2 industrial robotics firms' }, history: [{ time: 'Jun 3, 08:45 AM', actor: 'System', action: 'AI Match Generated' }], notes: 'High-conviction DeepTech match ready for warm intro.' }
            ],
            introActiveTab: 'all',
            introFilterSector: 'All',
            introFilterTier: 'All',
            introFilterScore: 'All',
            introFilterMatchmaker: 'All',
            selectedIntroId: null,
            coordinationQueue: [
                { id: 'DD-001', startup: 'Nova Health', sector: 'HealthTech', founderName: 'Dr. Priya Nair', founderRole: 'Founder & CEO', investor: 'Peak Ventures', investorFirm: 'Peak Ventures', assignee: 'Sarah', slaStatus: 'On Track', date: 'Jun 1', status: 'Doc Vault',
                  docs: { nda: 'Signed', deck: 'Uploaded', financials: 'Missing', capTable: 'Uploaded' },
                  history: [{ time: 'Jun 1', actor: 'System', action: 'Coordination case kicked off from Introductions module.' }] },
                { id: 'DD-002', startup: 'Aeris', sector: 'ClimateTech', founderName: 'Rohan Mehta', founderRole: 'Founder, Founder', investor: 'John Smith', investorFirm: 'Smith Ventures', assignee: 'Me', slaStatus: 'On Track', date: 'May 28', status: 'Diligence',
                  docs: { nda: 'Signed', deck: 'Uploaded', financials: 'Uploaded', capTable: 'Uploaded' },
                  history: [{ time: 'May 28', actor: 'System', action: 'Case kicked off.' }, { time: 'May 29', actor: 'System Admin', action: 'All docs verified, moved to Diligence.' }] }
            ],
            coordFilterStage: 'All',
            coordFilterAssignee: 'All',
            coordFilterSla: 'All',
            selectedCoordinationId: null,
            dealsQueue: [
                { id: 'DL-001', startup: 'SynthOS', sector: 'AI/ML', round: 'Seed', targetRaise: 3000000, committed: 1200000, status: 'Live', statusLabel: 'LIVE SYNDICATE', date: 'May 10, 2026', deadline: 'Jul 10, 2026 (21 days remaining)', timeLeft: '21d left', minTicket: 10000, securityType: 'Convertible Note (6% Cap, 20% Disc.)', spvEntity: 'FE SynthOS SPV, LLC',
                  commitments: [
                      { investor: 'Peak Ventures', type: 'Institutional', amount: 500000, status: 'Verified / Funded', date: 'Jun 14, 14:30' },
                      { investor: 'Sarah Sterling', type: 'Family Office', amount: 150000, status: 'Escrow Pending', date: 'Jun 18, 11:15' },
                      { investor: 'Alex Wong', type: 'Angel', amount: 25000, status: 'Signed & Settled', date: 'Jun 19, 09:04' },
                      { investor: 'Global Fund II', type: 'Institutional', amount: 200000, status: 'Soft Committed', date: 'Jun 19, 15:12' }
                  ] },
                { id: 'DL-002', startup: 'Quantum Edge', sector: 'Quantum', round: 'Series A', targetRaise: 5000000, committed: 5000000, status: 'Closing', statusLabel: 'CLOSING DOCS', date: 'Apr 5, 2026', deadline: 'Jun 5, 2026 (2 days remaining)', timeLeft: '2d left', minTicket: 50000, securityType: 'Preferred Equity (Series A)', spvEntity: 'FE Quantum SPV, LLC',
                  commitments: [
                      { investor: 'Global Ventures', type: 'Institutional', amount: 3000000, status: 'Verified / Funded', date: 'Apr 20, 10:10' },
                      { investor: 'Angel Syndicate', type: 'Syndicate', amount: 2000000, status: 'Signed & Settled', date: 'May 1, 16:45' }
                  ] },
                { id: 'DL-003', startup: 'Aeris', sector: 'ClimateTech', round: 'Seed', targetRaise: 2500000, committed: 1800000, status: 'Live', statusLabel: 'LIVE SYNDICATE', date: 'May 18, 2026', deadline: 'Jul 1, 2026 (12 days remaining)', timeLeft: '12d left', minTicket: 25000, securityType: 'SAFE (Post-Money)', spvEntity: 'FE Aeris SPV, LLC',
                  commitments: [
                      { investor: 'Smith Ventures', type: 'Institutional', amount: 1000000, status: 'Verified / Funded', date: 'May 25, 11:30' },
                      { investor: 'Green Angels', type: 'Angel', amount: 800000, status: 'Signed & Settled', date: 'Jun 2, 09:15' }
                  ] },
                { id: 'DL-004', startup: 'Nova Health', sector: 'HealthTech', round: 'Series A', targetRaise: 4000000, committed: 3850000, status: 'Closing', statusLabel: 'ESCROW REVIEW', date: 'Apr 22, 2026', deadline: 'Jun 24, 2026 (5 days remaining)', timeLeft: '5d left', minTicket: 50000, securityType: 'Preferred Equity', spvEntity: 'FE Nova SPV, LLC',
                  commitments: [
                      { investor: 'Peak Ventures', type: 'Institutional', amount: 2500000, status: 'Verified / Funded', date: 'May 10, 14:00' },
                      { investor: 'Apex Health Fund', type: 'Family Office', amount: 1350000, status: 'Escrow Pending', date: 'Jun 15, 17:20' }
                  ] }
            ],
            dealsActiveTab: 'all',
            dealsFilterStage: 'All',
            dealsFilterAmount: 'All',
            dealsFilterTarget: 'All',
            dealsFilterInvestorType: 'All',
            selectedDealId: null,
            notificationsQueue: [
                { id: 'n1', type: 'kyc', priority: 'Urgent', title: 'KYC Escalation Required: John Doe', desc: 'John Doe identity verification failed address match (Submitted: 452 Park Ave vs Registry: 128 Broadway).', time: '2 hours ago', read: false, category: 'KYC Alert', assignee: 'Sarah (Compliance)', entityMeta: 'John Doe (Investor, Tier 2) · ID: US-94812', slaLabel: 'Urgent · SLA: 1h 14m remaining', triggered: 'Oct 24, 09:28 AM', deadline: 'Oct 24, 01:28 PM (4h SLA)', discrepancy: { submitted: '452 Park Ave, New York, NY', registry: '128 Broadway, New York, NY', aml: 'Cleared (No match)', pep: 'Cleared (No match)' }, activityNote: 'Sarah Compliance: Initiated manual utility bill validation. Reviewing lease agreement documentation.' },
                { id: 'n2', type: 'sla', priority: 'Urgent', title: 'SLA Warning: Coordination Case DD-001 (Nova Health)', desc: 'Document request pending for 3 days. Approaching final escalation threshold.', time: '4 hours ago', read: false, category: 'SLA Warning', assignee: 'Mike (Ops)', entityMeta: 'Nova Health · Case DD-001', slaLabel: 'Urgent · SLA: 4h remaining', triggered: 'Oct 24, 07:10 AM', deadline: 'Oct 24, 03:10 PM', discrepancy: { submitted: 'Financials (3 Yr) Pending', registry: 'NDA Signed · Deck Uploaded', aml: 'Cleared', pep: 'Cleared' }, activityNote: 'Mike (Ops): Sent automated reminder to founder.' },
                { id: 'n3', type: 'deal', priority: 'Normal', title: 'Deal Milestone Reached: SynthOS', desc: 'SynthOS reached 40% of target raise ($1.2M committed of $3.0M).', time: '5 hours ago', read: false, category: 'Deal Update', assignee: 'Unassigned', entityMeta: 'SynthOS · Deal DL-001', slaLabel: 'Normal · Milestone', triggered: 'Oct 24, 06:00 AM', deadline: 'No SLA', discrepancy: { submitted: '$1,200,000 Committed', registry: '40% of $3.0M Target', aml: 'Verified SPV', pep: 'Cleared' }, activityNote: 'System: Soft cap milestone ($1.0M) reached and logged.' },
                { id: 'n4', type: 'pitch', priority: 'Normal', title: 'New Pitch Submitted: BioGen', desc: 'Founder Alice Smith uploaded revised pitch deck v2 and financials.', time: '6 hours ago', read: false, category: 'Pitch Review', assignee: 'Jane Doe', entityMeta: 'BioGen · Seed Round', slaLabel: 'Normal · 18h left SLA', triggered: 'Oct 24, 05:00 AM', deadline: 'Oct 25, 05:00 AM', discrepancy: { submitted: 'Pitch Deck v2 + Video', registry: 'AI Screening Passed (97%)', aml: 'Cleared', pep: 'Cleared' }, activityNote: 'Queued for Pitch Moderation review.' },
                { id: 'n5', type: 'kyc', priority: 'Normal', title: 'KYC Approval: Alice Smith (Acme Corp)', desc: 'Auto-verified via primary identity and entity registration verification.', time: '1 day ago', read: true, category: 'KYC Clear', assignee: 'Sarah (Compliance)', entityMeta: 'Alice Smith (Acme Corp) · Entrepreneur', slaLabel: 'Resolved', triggered: 'Oct 23, 10:15 AM', deadline: 'Completed in 42m', discrepancy: { submitted: 'Entity Docs Verified', registry: 'Registry Match Confirmed', aml: 'Cleared', pep: 'Cleared' }, activityNote: 'Auto-cleared and badge issued.' },
                { id: 'n6', type: 'deal', priority: 'Normal', title: 'Deal Closed: Quantum Edge', desc: 'Round completed at $5.0M (100% funded, 32 investors).', time: '1 day ago', read: true, category: 'Deal Closed', assignee: 'Jane Doe', entityMeta: 'Quantum Edge · Deal DL-002', slaLabel: 'Closed', triggered: 'Oct 23, 09:00 AM', deadline: 'Completed', discrepancy: { submitted: '$5,000,000 Settled', registry: 'Escrow Disbursed', aml: 'Cleared', pep: 'Cleared' }, activityNote: 'Final closing documents archived in VDR.' }
            ],
            selectedNotificationId: null,
            analyticsTimeframe: 'month',
            analyticsFilterSector: 'All',
            analyticsFilterTier: 'All',
            selectedAnalyticsInvestorId: null,
            notificationsActiveTab: 'all',
            notificationsFilterPriority: 'All',
            notificationsFilterCategory: 'All',
            notificationsFilterAssignee: 'All',
            notificationsFilterDate: 'This Month',
            notificationsFilterCategory: 'All',
            notificationsFilterStatus: 'All',
            notificationsFilterDate: 'This Month',
            auditLogs: [
                { id: 'a1', eventId: 'EVT-89425', timestamp: '2026-06-02 10:45:23', user: 'System Admin', actorId: 'ADM-101', action: 'Approved KYC', actionType: 'KYC', module: 'Verification', target: 'Nexus Health', targetId: 'ENT-4410, Entrepreneur', ip: '192.168.1.100', host: '192.168.1.100 · Bengaluru, IN', agent: 'Chrome 125 (Mac OS X)', severity: 'INFO', payload: '{\n  "kyc_status": "pending -> cleared",\n  "entity_check": "verified",\n  "reason": "All entity documents matched registry."\n}', complianceNote: 'Approved after standard entity document verification.' },
                { id: 'a2', eventId: 'EVT-89421', timestamp: '2026-06-02 10:30:15', user: 'Sarah (Compliance)', actorId: 'ADM-204', action: 'Escalated Risk Flag', actionType: 'Risk', module: 'Risk & Flags', target: 'John Doe', targetId: 'INV-94812, Investor', ip: '192.168.1.101', host: '192.168.1.101 · New York, US', agent: 'Chrome 125 (Mac OS X)', severity: 'WARNING', payload: '{\n  "flag_status": "open -> escalated",\n  "risk_score": "low -> medium",\n  "reason": "Address mismatch on submitted utility bill."\n}', complianceNote: 'Escalated to Super Admin for manual address verification.' },
                { id: 'a3', eventId: 'EVT-89418', timestamp: '2026-06-02 09:15:00', user: 'System', actorId: 'SYS-AUTO', action: 'Auto-matched Intro', actionType: 'System', module: 'Introductions', target: 'INT-001', targetId: 'Acme Corp ↔ John Smith', ip: 'System', host: 'Internal Worker', agent: 'AI Sourcing Engine v2', severity: 'SYSTEM', payload: '{\n  "match_score": 92,\n  "status": "generated",\n  "mandate_fit": "FinTech Seed"\n}', complianceNote: 'Automated mandate matching event.' },
                { id: 'a4', eventId: 'EVT-89414', timestamp: '2026-06-02 08:45:10', user: 'System Admin', actorId: 'ADM-101', action: 'Published Pitch', actionType: 'Pitch', module: 'Pitch Review', target: 'Acme Corp', targetId: 'ENT-2201, Entrepreneur', ip: '192.168.1.100', host: '192.168.1.100 · Bengaluru, IN', agent: 'Chrome 125 (Mac OS X)', severity: 'INFO', payload: '{\n  "visibility": "internal -> live",\n  "ai_screening": "98% match"\n}', complianceNote: 'Pitch video and deck approved for investor feed.' },
                { id: 'a5', eventId: 'EVT-89410', timestamp: '2026-06-01 17:30:00', user: 'System Admin', actorId: 'ADM-101', action: 'Advanced Deal Stage', actionType: 'Deal', module: 'Coordination', target: 'DD-001', targetId: 'Nova Health ↔ Peak Ventures', ip: '192.168.1.100', host: '192.168.1.100 · Bengaluru, IN', agent: 'Chrome 125 (Mac OS X)', severity: 'INFO', payload: '{\n  "stage": "doc_vault -> diligence",\n  "docs_verified": "3/4"\n}', complianceNote: 'Case advanced after NDA execution.' },
                { id: 'a6', eventId: 'EVT-89408', timestamp: '2026-06-01 16:00:00', user: 'System', actorId: 'SYS-SLA', action: 'SLA Warning Triggered', actionType: 'System', module: 'Coordination', target: 'DD-002', targetId: 'Aeris ↔ John Smith', ip: 'System', host: 'SLA Monitor Daemon', agent: 'Scheduler v1', severity: 'WARNING', payload: '{\n  "sla_threshold": "48h",\n  "alert": "pending_doc_review"\n}', complianceNote: 'Automated SLA reminder dispatched.' },
                { id: 'a7', eventId: 'EVT-89404', timestamp: '2026-06-01 14:20:00', user: 'Sarah (Compliance)', actorId: 'ADM-204', action: 'Suspended Account', actionType: 'Risk', module: 'Risk & Flags', target: 'Fake Corp', targetId: 'ENT-8839, Entrepreneur', ip: '192.168.1.101', host: '192.168.1.101 · New York, US', agent: 'Chrome 125 (Mac OS X)', severity: 'CRITICAL', flagged: true, payload: '{\n  "status": "active -> suspended",\n  "risk_score": "low -> critical_risk",\n  "reason": "Suspected fraudulent entity registration, mismatch in identity registry check."\n}', complianceNote: 'Flagged during automatic daily address cross-reference. Entity failed multiple corporate existence verifications.' },
                { id: 'a8', eventId: 'EVT-89401', timestamp: '2026-06-01 12:00:00', user: 'System Admin', actorId: 'ADM-101', action: 'Closed Deal', actionType: 'Deal', module: 'Deals', target: 'DL-002', targetId: 'Quantum Edge ($5.0M)', ip: '192.168.1.100', host: '192.168.1.100 · Bengaluru, IN', agent: 'Chrome 125 (Mac OS X)', severity: 'INFO', payload: '{\n  "status": "closing -> funded",\n  "settled": "$5,000,000"\n}', complianceNote: 'Escrow settlement completed and archived.' }
            ],
            auditActiveTab: 'all',
            auditLogsFilterUser: 'All',
            auditLogsFilterAction: 'All',
            auditLogsFilterModule: 'All',
            auditLogsFilterDate: 'This Month',
            auditLogsFilterSeverity: 'All',
            selectedAuditLogId: null,
            adminUsers: [
                { id: 'u1', name: 'System Admin', title: 'System Administrator', email: 'admin@fundingeasy.com', role: 'Super Admin', twoFa: true, status: 'Active', lastActive: 'Just now' },
                { id: 'u2', name: 'Sarah Chen', title: 'Compliance Director', email: 'sarah@fundingeasy.com', role: 'Compliance Officer', twoFa: true, status: 'Active', lastActive: '10 mins ago' },
                { id: 'u3', name: 'Mike Operations', title: 'Deal Flow Coordinator', email: 'mike@fundingeasy.com', role: 'Operations', twoFa: true, status: 'Active', lastActive: '1 hour ago' },
                { id: 'u4', name: 'Support Bot', title: 'Automated Support Tier 1', email: 'support@fundingeasy.com', role: 'Support', twoFa: false, status: 'Inactive', lastActive: '3 days ago' }
            ],
            selectedPermissionUserId: null,
            permFilterRole: 'All',
            permFilterStatus: 'All',
            permissionMatrix: {
                'Overview':       { 'Super Admin': true, 'Compliance Officer': true,  'Operations': true,  'Support': true  },
                'Verification':   { 'Super Admin': true, 'Compliance Officer': true,  'Operations': false, 'Support': false },
                'Pitch Review':   { 'Super Admin': true, 'Compliance Officer': false, 'Operations': false, 'Support': false },
                'Introductions':  { 'Super Admin': true, 'Compliance Officer': false, 'Operations': true,  'Support': false },
                'Coordination':   { 'Super Admin': true, 'Compliance Officer': false, 'Operations': true,  'Support': false },
                'Deals':          { 'Super Admin': true, 'Compliance Officer': false, 'Operations': true,  'Support': false },
                'Risk & Flags':   { 'Super Admin': true, 'Compliance Officer': true,  'Operations': false, 'Support': false },
                'Notifications':  { 'Super Admin': true, 'Compliance Officer': false, 'Operations': false, 'Support': true  },
                'Analytics':      { 'Super Admin': true, 'Compliance Officer': true,  'Operations': false, 'Support': false },
                'Audit Logs':     { 'Super Admin': true, 'Compliance Officer': true,  'Operations': false, 'Support': false },
                'Permissions':    { 'Super Admin': true, 'Compliance Officer': false, 'Operations': false, 'Support': false }
            },
            usersQueue: [
                { id: 'usr-1', name: 'John Doe', email: 'john.doe@gmail.com', phone: '+1 (555) 019-2834', location: 'New York, US', role: 'Investor', investorType: 'Investor Tier 2', kycStatus: 'Failed', kycSubnote: 'ID Address Mismatch', status: 'Active', riskTier: 'High', portfolioSummary: '4 deals · $1.2M', accountType: 'Accredited Investor (Reg D)', committedAmount: '$1,200,000 (4 Deals)', dataRoomsAccessed: '3 VDRs', joined: '2026-04-12', company: 'Self', lastActive: '2 hours ago', notes: 'Address mismatch noted on utility bill vs government ID.' },
                { id: 'usr-2', name: 'Alice Smith', email: 'alice@acme.co', phone: '+91 98201 44120', location: 'Bengaluru, IN', role: 'Entrepreneur', startup: 'Acme Corp', kycStatus: 'Cleared', verifiedAt: '2026-05-02 10:15:00 UTC', status: 'Active', riskTier: 'Low', portfolioSummary: 'Acme Co · Series A', accountType: 'Verified Founder (Pvt Ltd)', committedAmount: '$4.5M Target Raise', dataRoomsAccessed: '1 Own VDR', joined: '2026-05-01', company: 'Acme Corp', lastActive: '10 mins ago', notes: 'Founder of Acme Corp.' },
                { id: 'usr-3', name: 'Sarah Lee', email: 'sarah.lee@capital.vc', phone: '+1 (415) 890-3312', location: 'San Francisco, US', role: 'Investor', investorType: 'VC Partner', kycStatus: 'Cleared', verifiedAt: '2026-03-21 09:30:00 UTC', status: 'Active', riskTier: 'Low', portfolioSummary: 'Capital VC · $3.5M', accountType: 'Institutional Fund (GP)', committedAmount: '$3,500,000 (6 Deals)', dataRoomsAccessed: '8 VDRs', joined: '2026-03-20', company: 'Omega Partners', lastActive: '5 hours ago', notes: 'VC general partner.' },
                { id: 'usr-4', name: 'Bob Jones', email: 'bob@synthos.io', phone: '+91 99104 77210', location: 'Mumbai, IN', role: 'Entrepreneur', startup: 'SynthOS', kycStatus: 'Pending', kycSubnote: 'Awaiting UBO Check', status: 'Active', riskTier: 'Medium', portfolioSummary: 'SynthOS · Seed', accountType: 'Founder Applicant', committedAmount: '$1.5M Target Raise', dataRoomsAccessed: '1 Own VDR', joined: '2026-05-15', company: 'SynthOS', lastActive: '1 day ago', notes: 'Entity verification in progress.' },
                { id: 'usr-5', name: 'Jane Sterling', email: 'jane@fundingeasy.com', phone: '+91 80 4120 9900', location: 'Bengaluru, IN', role: 'Admin', kycStatus: 'Cleared', verifiedAt: '2024-01-01 00:00:00 UTC', status: 'Active', riskTier: 'Low', portfolioSummary: 'System Team', accountType: 'Super Admin', committedAmount: 'N/A', dataRoomsAccessed: 'Full Audit Access', joined: '2024-01-01', company: 'Funding Easy', lastActive: 'Just now', notes: 'Platform super administrator.' },
                { id: 'usr-6', name: 'Support Bot', email: 'support@fundingeasy.com', phone: 'Automated', location: 'Cloud', role: 'System', kycStatus: 'Cleared', verifiedAt: '2025-09-12 00:00:00 UTC', status: 'Active', riskTier: 'Low', portfolioSummary: 'Automated Services', accountType: 'Service Account', committedAmount: 'N/A', dataRoomsAccessed: 'System Scope', joined: '2025-09-12', company: 'Funding Easy', lastActive: '3 mins ago', notes: 'Support automation agent.' },
                { id: 'usr-7', name: 'Elena Rostova', email: 'elena@rostovcap.com', phone: '+44 20 7946 0821', location: 'London, UK', role: 'Investor', investorType: 'Family Office', kycStatus: 'Cleared', verifiedAt: '2026-01-12 14:20:00 UTC', status: 'Active', riskTier: 'Low', portfolioSummary: 'Rostov Cap · $2.1M', accountType: 'Family Office Mandate', committedAmount: '$2,100,000 (3 Deals)', dataRoomsAccessed: '5 VDRs', joined: '2026-01-10', company: 'Rostov Capital', lastActive: '4 hours ago', notes: 'Cross-border mandate approved.' }
            ],
            selectedUserId: null,
            usersActiveTab: 'all',
            usersFilterRole: 'All',
            usersFilterKyc: 'All',
            usersFilterStatus: 'All',
            usersFilterRisk: 'All'
        };
        this.loadAdminState();
        window.addEventListener('beforeunload', () => this.saveAdminState());
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') this.saveAdminState();
        });
    }

    loadAdminState() {
        try {
            const raw = localStorage.getItem('fe_admin_state_v1');
            if (!raw) return;
            const saved = JSON.parse(raw);
            if (!saved || typeof saved !== 'object') return;
            const keys = ['kycQueue', 'pitchQueue', 'riskFlags', 'users', 'emergencyLockdown'];
            keys.forEach(k => {
                if (saved[k] !== undefined) this.state[k] = saved[k];
            });
        } catch (_) {}
    }

    saveAdminState() {
        try {
            const snapshot = {
                kycQueue: this.state.kycQueue,
                pitchQueue: this.state.pitchQueue,
                riskFlags: this.state.riskFlags,
                users: this.state.users,
                emergencyLockdown: this.state.emergencyLockdown
            };
            localStorage.setItem('fe_admin_state_v1', JSON.stringify(snapshot));
        } catch (_) {}
    }

    async getHtml() {
        return `
            <style>
                .adm-layout {
                    --adm-bg: #f7faf8;
                    --adm-surface: #ffffff;
                    --adm-border: rgba(17, 24, 39, 0.10);
                    --adm-text: #111827;
                    --adm-text-muted: #52606d;
                    --adm-primary: #2e6b59;
                    --adm-primary-hover: #235345;
                    --adm-sidebar: #edf3f0;
                    --adm-sidebar-text: #374151;
                    --adm-sidebar-hover: #e3ece7;
                    --adm-sidebar-active: #111827;
                    --adm-success: #166534;
                    --adm-warning: #9a5409;
                    --adm-danger: #991b1b;
                    --adm-accent: #2e6b59;
                }
                
                .adm-layout { display: flex; width: 100%; height: 100vh; background: var(--adm-bg); font-family: 'Inter', sans-serif; color: var(--adm-text); overflow: hidden; }
                
                /* Sidebar (Deep Forest Emerald platform brand theme) */
                .adm-sidebar { width: 256px; background: linear-gradient(180deg, #1c4b3d 0%, #14372d 100%); color: #ffffff; display: flex; flex-direction: column; overflow-y: auto; flex-shrink: 0; border-right: 1px solid rgba(255,255,255,0.10); }
                .adm-brand { padding: 20px 22px; color: #ffffff; font-weight: 700; font-size: 1.2rem; border-bottom: 1px solid rgba(255,255,255,0.12); letter-spacing: -0.4px; }
                .adm-brand div { color: #a7f3d0 !important; }
                .adm-nav-group { margin-top: 20px; padding: 0 12px; }
                .adm-nav-title { font-size: 0.68rem; text-transform: uppercase; color: #9fc4b6; font-weight: 700; padding: 0 12px 6px 12px; letter-spacing: 0.08em; }
                .adm-nav-item { display: flex; align-items: center; justify-content: space-between; padding: 9px 12px 9px 10px; color: #d1e3dc; text-decoration: none; border-radius: 7px; margin-bottom: 3px; font-size: 0.85rem; font-weight: 500; transition: all 0.16s; cursor: pointer; border-left: 3px solid transparent; }
                .adm-nav-item:hover { background: rgba(255,255,255,0.10); color: #ffffff; }
                .adm-nav-item.active { background: rgba(255,255,255,0.16); color: #ffffff; font-weight: 600; border-left-color: #6ee7b7; }
                .adm-overview-kpis { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px; margin-bottom: 22px; }
                .adm-overview-grid { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr) minmax(0, 0.95fr); gap: 18px; align-items: start; }
                .adm-verif-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-bottom: 20px; }
                .adm-verif-grid { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(300px, 1fr); gap: 18px; align-items: start; }
                @media (max-width: 1220px) { .adm-overview-kpis { grid-template-columns: repeat(3, minmax(0, 1fr)); } .adm-overview-grid, .adm-verif-grid { grid-template-columns: minmax(0, 1fr); } .adm-verif-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
                @media (max-width: 640px) { .adm-overview-kpis, .adm-verif-kpis { grid-template-columns: minmax(0, 1fr); } }
                
                /* Keyboard Accessibility Focus Styles */
                [tabindex="0"]:focus, a:focus, button:focus, select:focus, input:focus, textarea:focus {
                    outline: 2px solid var(--adm-accent) !important;
                    outline-offset: 2px !important;
                }
                
                @keyframes slideIn {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }

                /* Main Area */
                .adm-main-wrapper { flex: 1; min-width: 0; display: flex; flex-direction: column; overflow: hidden; }
                
                /* Header */
                .adm-header { height: 64px; background: #ffffff; border-bottom: 1px solid var(--adm-border); display: flex; align-items: center; justify-content: space-between; padding: 0 32px; flex-shrink: 0; z-index: 10; }
                .adm-search { display: flex; align-items: center; background: var(--bg-app); border-radius: 8px; padding: 0 12px; width: 400px; border: 1px solid var(--adm-border); }
                .adm-search input { border: none; background: transparent; height: 36px; outline: none; flex: 1; font-size: 0.875rem; color: var(--text-primary); margin-left: 8px; }
                .adm-header-actions { display: flex; align-items: center; gap: 20px; }
                
                /* Content Area */
                .adm-content { flex: 1; min-width: 0; overflow-y: auto; padding: 32px; position: relative; display: flex; flex-direction: column; background: var(--adm-bg); }
                
                /* UI Components */
                .adm-card { background: var(--adm-surface); border: 1px solid var(--adm-border); border-radius: 8px; box-shadow: 0 2px 10px rgba(17,24,39,0.04); }
                .adm-table { width: 100%; border-collapse: collapse; text-align: left; }
                .adm-table th { padding: 11px 14px; font-size: 0.74rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.03em; color: var(--adm-text-muted); border-bottom: 1px solid var(--adm-border); background: var(--bg-surface-2); white-space: nowrap; text-align: left; vertical-align: middle; }
                .adm-table td { padding: 11px 14px; font-size: 0.84rem; border-bottom: 1px solid var(--adm-border); vertical-align: middle; text-align: left; white-space: nowrap; color: var(--text-primary); }
                .adm-table tr:hover td { background: var(--bg-hover); cursor: pointer; }
                .adm-badge { padding: 4px 8px; border-radius: 12px; font-size: 0.75rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; }
                .adm-badge.pending { background: var(--warning-soft); color: #9a5409; }
                .adm-badge.approved { background: var(--brand-secondary-soft); color: #0f6b6f; }
                .adm-badge.escalated { background: var(--danger-soft); color: #991b1b; }
                
                .adm-btn { display: inline-flex; align-items: center; justify-content: center; padding: 8px 16px; border-radius: 6px; font-size: 0.875rem; font-weight: 500; cursor: pointer; border: 1px solid transparent; transition: all 0.2s; }
                .adm-btn-primary { background: var(--adm-accent); color: #ffffff !important; }
                .adm-btn-primary:hover { background: var(--brand-primary-hover); color: #ffffff !important; }
                .adm-btn-outline { background: transparent; border-color: var(--adm-border); color: var(--text-primary); }
                .adm-btn-outline:hover { background: var(--bg-hover); }
                .adm-btn-danger { background: var(--adm-danger); color: #fff; }
                
                /* Layout Modifiers */
                .adm-metric-card { cursor: pointer; transition: all 0.2s; user-select: none; outline: none; }
                .adm-metric-card:hover { background: var(--bg-hover) !important; }
                .adm-metric-card.active { border-color: var(--adm-accent) !important; box-shadow: 0 0 0 2px var(--brand-primary-soft); }
                .adm-split-view { display: flex; flex-direction: column; gap: 24px; height: auto; min-height: 0; align-items: stretch; }
                .adm-users-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin-bottom: 20px; flex-shrink: 0; }
                .adm-users-tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--adm-border); margin-bottom: 16px; overflow-x: auto; flex-shrink: 0; }
                .adm-users-tab { background: none; border: none; border-bottom: 2px solid transparent; padding: 10px 14px; font-size: 13px; font-weight: 500; color: var(--adm-text-muted); cursor: pointer; white-space: nowrap; transition: all 0.15s; flex-shrink: 0; }
                .adm-users-tab:hover { color: var(--adm-text); }
                .adm-users-tab.active { color: var(--adm-accent); border-bottom-color: var(--adm-accent); font-weight: 600; }
                .adm-users-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 16px; flex-shrink: 0; }
                .adm-users-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; align-items: start; flex-shrink: 0; }
                .adm-users-grid > * { min-width: 0; }
                .adm-users-grid.with-profile { grid-template-columns: minmax(0, 1.5fr) minmax(300px, 1fr); }
                .adm-analytics-kpis { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px; margin-bottom: 20px; flex-shrink: 0; }
                .adm-analytics-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; margin-bottom: 20px; flex-shrink: 0; }
                @media (max-width: 1100px) {
                    .adm-users-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                    .adm-analytics-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                    .adm-analytics-grid { grid-template-columns: minmax(0, 1fr); }
                    .adm-users-grid.with-profile { grid-template-columns: minmax(0, 1fr); }
                }
                @media (max-width: 640px) {
                    .adm-users-kpis { grid-template-columns: minmax(0, 1fr); }
                    .adm-analytics-kpis { grid-template-columns: minmax(0, 1fr); }
                }
                .adm-split-view > .adm-card, .adm-card { min-width: 0; flex: 0 0 auto; }
                .adm-drawer-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; opacity: 0; transition: opacity 0.3s; pointer-events: none; }
                .adm-drawer-overlay.active { opacity: 1; pointer-events: auto; }
                .adm-drawer { position: fixed; top: 0; right: 0; width: 500px; max-width: 90vw; height: 100vh; background: var(--adm-surface); box-shadow: -4px 0 24px rgba(0,0,0,0.2); z-index: 1001; transform: translateX(100%); transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1); display: flex; flex-direction: column; overflow: hidden; border-left: 1px solid var(--adm-border); }
                .adm-drawer.active { transform: translateX(0); }
                .adm-drawer-header { display: flex; align-items: center; justify-content: space-between; padding: 20px 24px; border-bottom: 1px solid var(--adm-border); background: var(--bg-surface-2); }
                .adm-drawer-close { background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--adm-text-muted); padding: 4px; line-height: 1; transition: color 0.2s; }
                .adm-drawer-close:hover { color: var(--adm-text); }
                .adm-drawer-content { flex: 1; overflow-y: auto; padding: 24px; }
                .adm-drawer-content .adm-card { border: none; box-shadow: none; border-radius: 0; height: auto !important; overflow-y: visible !important; }
                .adm-drawer-content > .adm-card > div:first-child { padding: 0 0 20px 0; }
                .adm-drawer-content > .adm-card > div:nth-child(2) { padding: 0; }
                .adm-mobile-nav-btn { display: none; }
                .adm-sidebar-backdrop { display: none; }
                .header-notif-item:hover { background: var(--bg-hover) !important; }
                @media (max-width: 960px) {
                    .adm-layout { flex-direction: column; height: auto; min-height: 100vh; overflow: visible; overflow-x: hidden; }
                    .adm-sidebar {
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
                    .adm-sidebar.mobile-open { transform: translateX(0); }
                    .adm-sidebar-backdrop.active { display: block; position: fixed; inset: 0; background: rgba(0,0,0,0.65); z-index: 1000; }
                    .adm-mobile-nav-btn {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        width: 38px;
                        height: 38px;
                        border-radius: 6px;
                        border: 1px solid var(--adm-border);
                        background: var(--bg-surface-2);
                        color: var(--adm-text);
                        cursor: pointer;
                        flex-shrink: 0;
                    }
                    .adm-main-wrapper { width: 100%; overflow: visible; }
                    .adm-header { height: auto; padding: 12px 16px; flex-wrap: wrap; gap: 12px; }
                    .adm-search { width: auto; flex: 1; min-width: 0; }
                    .adm-header-actions { gap: 12px; flex-wrap: wrap; }
                    .adm-content { padding: 16px; overflow-y: visible; }
                    .adm-card { overflow-x: auto; }
                }
            </style>

            <div class="adm-layout">
                <div class="adm-sidebar-backdrop" id="admSidebarBackdrop"></div>
                <aside class="adm-sidebar" id="admSidebar">
                    <div class="adm-brand" style="display:flex; flex-direction:column; align-items:flex-start; gap:4px;">
                        <a href="/dashboard/admin" data-link aria-label="Admin Console Overview" style="display:block; text-decoration:none;"><img src="/images/logo-white.svg" alt="Funding Easy" style="height:30px; width:auto; display:block;"></a>
                        <div style="font-size:0.65rem; color:var(--adm-sidebar-text); text-transform:uppercase; letter-spacing:1px; padding-left:2px;">Admin Console</div>
                    </div>
                    
                    <div class="adm-nav-group">
                        <div class="adm-nav-title">Console</div>
                        <div class="adm-nav-item active" data-module="overview" tabindex="0" role="button">Overview</div>
                    </div>
                    
                    <div class="adm-nav-group">
                        <div class="adm-nav-title">Moderation</div>
                        <div class="adm-nav-item" data-module="verification" tabindex="0" role="button">Verification <span style="background:rgba(17,24,39,0.12); padding:2px 6px; border-radius:10px; font-size:0.7rem; color:#111827;" title="Pending reviews" id="kycNavBadge">${this.state.kycQueue.length}</span></div>
                        <div class="adm-nav-item" data-module="pitch_review" tabindex="0" role="button">Pitch Review <span style="background:rgba(17,24,39,0.12); padding:2px 6px; border-radius:10px; font-size:0.7rem; color:#111827;" title="Pending moderation" id="pitchNavBadge">${this.state.pitchQueue.length}</span></div>
                        <div class="adm-nav-item" data-module="users" tabindex="0" role="button">Users</div>
                    </div>
                    
                    <div class="adm-nav-group">
                        <div class="adm-nav-title">Deal Workflow</div>
                        <div class="adm-nav-item" data-module="introductions" tabindex="0" role="button">Introductions <span style="background:rgba(17,24,39,0.12); padding:2px 6px; border-radius:10px; font-size:0.7rem; color:#111827;" title="Pending matches" id="introNavBadge">${this.state.introductionsQueue.filter(i => i.status === 'Pending Match' || i.status === 'Matched').length}</span></div>
                        <div class="adm-nav-item" data-module="coordination" tabindex="0" role="button">Coordination <span style="background:rgba(17,24,39,0.12); padding:2px 6px; border-radius:10px; font-size:0.7rem; color:#111827;" title="Active cases" id="coordNavBadge">${this.state.coordinationQueue.length}</span></div>
                        <div class="adm-nav-item" data-module="deals" tabindex="0" role="button">Deals <span style="background:rgba(17,24,39,0.12); padding:2px 6px; border-radius:10px; font-size:0.7rem; color:#111827;" title="Live deals" id="dealsNavBadge">${this.state.dealsQueue.filter(d => d.status === 'Live').length}</span></div>
                    </div>
                    
                    <div class="adm-nav-group">
                        <div class="adm-nav-title">Control</div>
                        <div class="adm-nav-item" data-module="notifications" tabindex="0" role="button">Notifications <span style="background:rgba(17,24,39,0.12); padding:2px 6px; border-radius:10px; font-size:0.7rem; color:#111827;" title="Unread notifications" id="notifSidebarBadge">0</span></div>
                        <div class="adm-nav-item" data-module="analytics" tabindex="0" role="button">Analytics</div>
                        <div class="adm-nav-item" data-module="audit_logs" tabindex="0" role="button">Audit Logs</div>
                        <div class="adm-nav-item" data-module="permissions" tabindex="0" role="button">Permissions</div>
                        <div class="adm-nav-item" data-module="risk_flags" tabindex="0" role="button">Risk & Flags <span style="background:rgba(17,24,39,0.12); padding:2px 6px; border-radius:10px; font-size:0.7rem; color:#111827;" title="Open flags" id="riskNavBadge">${this.state.riskFlagsQueue.filter(r => r.status !== 'Resolved' && r.status !== 'Dismissed').length}</span></div>
                    </div>
                    <div style="margin-top: auto; padding: 16px 24px; border-top: 1px solid rgba(17, 24, 39, 0.08);">
                        <a href="/login" id="adminSignOutBtn" data-signout style="color: var(--adm-danger); text-decoration: none; font-size: 0.85rem; font-weight: 600; display: inline-flex; align-items: center; gap: 8px;">Sign Out</a>
                    </div>
                </aside>

                <div class="adm-main-wrapper">
                    <header class="adm-header">
                        <button type="button" id="admMobileNavBtn" class="adm-mobile-nav-btn" aria-label="Open navigation" aria-expanded="false" aria-controls="admSidebar">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                        </button>
                        <div class="adm-search">
                            <span style="opacity:0.5; font-size:0.875rem;">🔍</span>
                            <input type="text" id="globalAdminSearch" placeholder="Search global platform..." aria-label="Search platform">
                        </div>
                        <div class="adm-header-actions" style="position: relative;">
                            <button type="button" id="admLogActionBtn" class="adm-btn adm-btn-outline" style="padding: 6px 12px; font-size: 0.75rem; border-color:var(--adm-accent); color:var(--adm-accent);">+ Log Action</button>
                            <div id="headerNotifBellBtn" style="font-size: 1.25rem; position: relative; cursor:pointer;" title="Notifications" tabindex="0" role="button" aria-label="Notifications dropdown" aria-haspopup="true" aria-expanded="false">
                                🔔<span id="headerNotifBadge" style="position:absolute; top:-4px; right:-6px; background:var(--adm-danger); color:#fff; font-size:0.6rem; font-weight:700; border-radius:10px; padding:2px 5px; border:2px solid var(--adm-surface); line-height:1; display:none;">0</span>
                            </div>
                            <!-- Notifications Dropdown -->
                            <div id="headerNotifDropdown" class="adm-card" style="display: none; position: absolute; top: 48px; right: 80px; width: 340px; z-index: 1000; padding: 0; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); border: 1px solid var(--adm-border); background: var(--adm-surface);">
                                <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid var(--adm-border);">
                                    <span style="font-weight: 600; font-size: 14px; color: var(--adm-text);">Recent Notifications</span>
                                    <button id="headerMarkAllReadBtn" style="border: none; background: none; color: var(--adm-accent); font-size: 12px; font-weight: 600; cursor: pointer; padding: 0;">Mark all read</button>
                                </div>
                                <div id="headerNotifList" style="max-height: 280px; overflow-y: auto; padding: 8px 0;">
                                    <!-- Dynamic items will be injected here -->
                                </div>
                                <div style="padding: 12px; border-top: 1px solid var(--adm-border); text-align: center; background: var(--bg-surface-2); border-bottom-left-radius: 8px; border-bottom-right-radius: 8px;">
                                    <a id="headerViewAllNotifsLink" href="#" style="font-size: 12px; font-weight: 600; color: var(--adm-accent); text-decoration: none;">View all notifications</a>
                                </div>
                            </div>
                            <div style="width:1px; height:24px; background:var(--adm-border);"></div>
                            <div id="admProfileSummaryBtn" style="display: flex; align-items: center; gap: 8px; cursor:pointer;" tabindex="0" role="button" aria-label="Admin Profile Summary">
                                <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--adm-primary); color:#fff; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.875rem;">SA</div>
                                <div style="display: flex; flex-direction: column;">
                                    <span style="font-size: 0.875rem; font-weight: 600; line-height:1; color: #111827;">Jane Doe</span>
                                    <span style="font-size: 0.75rem; color: var(--adm-text-muted); line-height:1; margin-top:4px;">System Admin</span>
                                </div>
                            </div>
                        </div>
                    </header>
                    <div style="display: ${this.state.emergencyLockdown ? 'block' : 'none'}; background: var(--adm-danger); color: #fff; text-align: center; padding: 12px; font-weight: 600; font-size: 0.875rem; letter-spacing: 0.5px; z-index: 9;">&#9888;&#65039; SYSTEM LOCKDOWN ACTIVE: All external transactions and new logins are temporarily suspended</div>
                    <main class="adm-content" id="admMainContent"></main>
                </div>
            </div>
            ${this.state.selectedCheckboxes && this.state.selectedCheckboxes.length > 0 ? `
            <div style="position:fixed; bottom:32px; left:50%; transform:translateX(-50%); background:var(--adm-surface); padding:12px 24px; border-radius:8px; box-shadow:0 10px 30px rgba(0,0,0,0.3); border:1px solid var(--adm-border); display:flex; align-items:center; gap:24px; z-index:9999;">
                <span style="font-weight:600;">${this.state.selectedCheckboxes.length} Items Selected</span>
                <div style="display:flex; gap:8px;">
                    <button class="adm-btn adm-btn-outline" onclick="document.dispatchEvent(new CustomEvent('clearSelection'))">Clear Selection</button>
                    <button class="adm-btn adm-btn-primary" onclick="document.dispatchEvent(new CustomEvent('admToast', { detail: 'Bulk action executed successfully.' })); document.dispatchEvent(new CustomEvent('clearSelection'))">Execute Bulk Action</button>
                </div>
            </div>` : ''}
            
            ${this.state.showDualAdminModal ? `
            <div class="adm-drawer-overlay active" onclick="document.dispatchEvent(new CustomEvent('closeDualAdmin'))"></div>
            <div style="position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); background:var(--adm-surface); padding:32px; border-radius:12px; box-shadow:0 20px 40px rgba(0,0,0,0.4); z-index:1002; width:400px; max-width:calc(100vw - 32px); text-align:center; border: 1px solid var(--adm-border);">
                <div style="font-size:3rem; margin-bottom:16px;">&#128274;</div>
                <h2 style="font-size:1.25rem; font-weight:600; margin-bottom:8px;">Dual-Admin Authorization</h2>
                <p style="color:var(--adm-text-muted); font-size:0.875rem; margin-bottom:24px;">This action requires sign-off from a Compliance Officer. Please enter the secondary authorization PIN.</p>
                <label for="dualAdminPin" style="display:block; font-size:0.75rem; color:var(--adm-text-muted); margin-bottom:8px;">Secondary Authorization PIN</label>
                <input type="password" id="dualAdminPin" placeholder="4-Digit PIN" style="width:100%; padding:12px; border:1px solid var(--adm-border); border-radius:6px; font-size:1rem; text-align:center; letter-spacing:8px; margin-bottom:24px; outline:none; background:var(--bg-app); color:var(--adm-text);">
                <div style="display:flex; gap:12px;">
                    <button class="adm-btn adm-btn-outline" style="flex:1;" onclick="document.dispatchEvent(new CustomEvent('closeDualAdmin'))">Cancel</button>
                    <button class="adm-btn adm-btn-primary" style="flex:1;" onclick="document.dispatchEvent(new CustomEvent('authorizeDualAdmin'))">Authorize</button>
                </div>
            </div>` : ''}

            <!-- Toast container -->
            <div id="admToastContainer" style="position: fixed; top: 76px; right: 24px; display: flex; flex-direction: column; gap: 8px; z-index: 99999; pointer-events: none;"></div>
        `;
    }

    init() {
        apiRequest('/api/admin/users').then(res => {
            if (!res.fallbackToLocal && res.ok && Array.isArray(res.data?.users)) {
                res.data.users.forEach(u => {
                    if (!u || !u.email) return;
                    const existing = this.state.users.find(x => (x.email || '').toLowerCase() === u.email.toLowerCase());
                    if (existing) {
                        existing.kycStatus = u.kycStatus === 'verified' ? 'Cleared' : (u.kycStatus === 'rejected' ? 'Rejected' : 'Pending');
                    } else {
                        this.state.users.unshift({
                            id: u.id || `usr-${u.email}`,
                            name: u.name || u.email,
                            email: u.email,
                            phone: '—',
                            location: '—',
                            role: u.role === 'entrepreneur' ? 'Founder' : (u.role === 'investor' ? 'Investor' : 'Admin'),
                            kycStatus: u.kycStatus === 'verified' ? 'Cleared' : (u.kycStatus === 'rejected' ? 'Rejected' : 'Pending'),
                            verifiedAt: '—',
                            status: 'Active',
                            riskTier: 'Low',
                            portfolioSummary: 'Live Account',
                            accountType: u.role === 'entrepreneur' ? 'Founder' : (u.role === 'investor' ? 'Investor' : 'Admin'),
                            committedAmount: 'N/A',
                            dataRoomsAccessed: '0 VDRs',
                            joined: 'Live',
                            company: u.tenantId || '—',
                            lastActive: 'Recent',
                            notes: 'Synced from /api/admin/users.'
                        });
                    }
                });
            }
        }).catch(() => {});
        apiRequest('/api/admin/overview').then(res => {
            if (!res.fallbackToLocal && res.ok && res.data) {
                this.state.liveOverview = res.data.summary || null;
                if (Array.isArray(res.data.users)) {
                    res.data.users.forEach(u => {
                        if (u.kycStatus !== 'verified' && !this.state.kycQueue.some(k => k.email === u.email)) {
                            this.state.kycQueue.unshift({
                                id: `KYC-${u.id}`,
                                name: u.name || u.email,
                                email: u.email,
                                type: u.role === 'entrepreneur' ? 'Startup' : 'Investor',
                                submitted: 'Live Sync',
                                sla: 'Active',
                                risk: 'Standard',
                                status: u.kycStatus === 'pending_review' ? 'In Review' : 'Pending',
                                assigned: 'Admin'
                            });
                        }
                    });
                }
            }
        }).catch(() => {});
        apiRequest('/api/reports').then(res => {
            if (!res.fallbackToLocal && res.ok && Array.isArray(res.data?.reports) && res.data.reports.length > 0) {
                let added = false;
                res.data.reports.forEach(rpt => {
                    if (!this.state.riskFlagsQueue.some(r => r.id === rpt.id)) {
                        this.state.riskFlagsQueue.unshift({
                            id: rpt.id,
                            entity: `${rpt.target} (${rpt.reference})`,
                            type: rpt.reporterRole === 'investor' ? 'Investor Report' : 'Founder Report',
                            severity: rpt.severity || 'High',
                            reason: `${rpt.category}: ${rpt.description}`,
                            status: rpt.status || 'Open',
                            assignee: 'Unassigned',
                            submitted: new Date(rpt.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
                            history: [{ time: 'Submitted', actor: rpt.reporterEmail, action: rpt.description }]
                        });
                        added = true;
                    }
                });
                if (added && (this.state.activeModule === 'risk_flags' || this.state.activeModule === 'overview' || this.state.activeModule === 'analytics')) {
                    this.renderModule();
                }
            }
        }).catch(() => {});

        document.addEventListener('closeDrawer', () => {
            this.state.selectedKycId = null;
            this.state.selectedPitchId = null;
            this.state.selectedIntroId = null;
            this.state.selectedCoordinationId = null;
            this.state.selectedDealId = null;
            this.state.selectedRiskId = null;
            this.state.selectedUserId = null;
            this.renderModule();
        });

        document.addEventListener('closeDualAdmin', () => {
            this.state.showDualAdminModal = false;
            this.state.dualAdminActionTarget = null;
            this.renderModule();
        });

        document.addEventListener('authorizeDualAdmin', () => {
            const pin = document.getElementById('dualAdminPin');
            if (pin && pin.value === '1234') {
                this.state.showDualAdminModal = false;
                this.showToast('Authorized successfully.', 'success');
                this.renderModule();
            } else {
                this.showToast('Invalid PIN.', 'error');
            }
        });

        document.addEventListener('triggerDualAdmin', (e) => {
            this.state.showDualAdminModal = true;
            this.renderModule();
        });

        const admMobileBtn = document.getElementById('admMobileNavBtn');
        const admSidebar = document.getElementById('admSidebar');
        const admBackdrop = document.getElementById('admSidebarBackdrop');
        const closeAdmMobileNav = () => {
            if (admSidebar) admSidebar.classList.remove('mobile-open');
            if (admBackdrop) admBackdrop.classList.remove('active');
            if (admMobileBtn) admMobileBtn.setAttribute('aria-expanded', 'false');
        };
        if (admMobileBtn && admSidebar) {
            admMobileBtn.addEventListener('click', () => {
                const opening = !admSidebar.classList.contains('mobile-open');
                admSidebar.classList.toggle('mobile-open', opening);
                if (admBackdrop) admBackdrop.classList.toggle('active', opening);
                admMobileBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
            });
        }
        if (admBackdrop) {
            admBackdrop.addEventListener('click', closeAdmMobileNav);
        }

        const navItems = document.querySelectorAll('.adm-nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                closeAdmMobileNav();
                this.state.activeModule = e.currentTarget.dataset.module;
                this.renderModule();
            });
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    closeAdmMobileNav();
                    this.state.activeModule = item.dataset.module;
                    this.renderModule();
                }
            });
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
            if (e.key.toLowerCase() === 'r' && this.state.activeModule === 'risk_flags' && this.state.selectedRiskId) {
                e.preventDefault();
                const noteInput = document.getElementById('riskResolutionNote');
                if (noteInput) noteInput.focus();
            }
            if (e.key === 'Escape' && this.state.activeModule === 'risk_flags' && this.state.selectedRiskId) {
                this.state.selectedRiskId = null;
                this.renderModule();
            }
        });

        const searchInput = document.getElementById('globalAdminSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                document.querySelectorAll('tbody tr').forEach(row => {
                    if (row.innerText) {
                        const text = row.innerText.toLowerCase();
                        row.style.display = text.includes(term) ? '' : 'none';
                    }
                });
            });
        }
        const admLogActionBtn = document.getElementById('admLogActionBtn');
        if (admLogActionBtn) {
            admLogActionBtn.addEventListener('click', () => {
                this.state.auditLogs.unshift({
                    id: 'a-' + Date.now(),
                    timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
                    user: 'System Admin',
                    action: 'Manual Check Logged',
                    module: this.state.activeModule || 'Overview',
                    target: 'Platform',
                    ip: 'Admin Session'
                });
                this.showToast('Action recorded in Audit Logs.', 'success');
                if (this.state.activeModule === 'audit_logs') this.renderModule();
            });
        }
        const admProfileSummaryBtn = document.getElementById('admProfileSummaryBtn');
        if (admProfileSummaryBtn) {
            admProfileSummaryBtn.addEventListener('click', () => {
                this.state.activeModule = 'permissions';
                document.querySelectorAll('.adm-nav-item').forEach(i => {
                    i.classList.toggle('active', i.dataset.module === 'permissions');
                });
                this.renderModule();
            });
        }
        document.addEventListener('admToast', (e) => {
            if (e.detail) this.showToast(e.detail, 'success');
        });
        // Header Notifications bell dropdown listeners
        const bellBtn = document.getElementById('headerNotifBellBtn');
        const dropdown = document.getElementById('headerNotifDropdown');
        if (bellBtn && dropdown) {
            bellBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isHidden = dropdown.style.display === 'none';
                dropdown.style.display = isHidden ? 'block' : 'none';
                bellBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
            });

            bellBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    const isHidden = dropdown.style.display === 'none';
                    dropdown.style.display = isHidden ? 'block' : 'none';
                    bellBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
                }
            });

            dropdown.addEventListener('click', (e) => {
                e.stopPropagation();
            });

            document.addEventListener('click', () => {
                dropdown.style.display = 'none';
                bellBtn.setAttribute('aria-expanded', 'false');
            });
        }

        const markAllReadBtn = document.getElementById('headerMarkAllReadBtn');
        if (markAllReadBtn) {
            markAllReadBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.state.notificationsQueue) {
                    this.state.notificationsQueue.forEach(n => { n.read = true; });
                    this.renderModule();
                }
            });
        }

        const viewAllLink = document.getElementById('headerViewAllNotifsLink');
        if (viewAllLink) {
            viewAllLink.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.state.activeModule = 'notifications';
                if (dropdown) dropdown.style.display = 'none';
                this.renderModule();
            });
        }
        
        this.renderModule();
    }

    renderModule() {
        const content = document.getElementById('admMainContent');
        const searchInput = document.getElementById('globalAdminSearch');
        if (searchInput) {
            searchInput.value = '';
        }
        
        // Update sidebar active state
        document.querySelectorAll('.adm-nav-item').forEach(item => item.classList.remove('active'));
        const activeNav = document.querySelector(`.adm-nav-item[data-module="${this.state.activeModule}"]`);
        if (activeNav) activeNav.classList.add('active');

        // Update badges
        const setNavBadge = (id, count, activeBg = 'var(--adm-accent)') => {
            const el = document.getElementById(id);
            if (!el) return;
            el.innerText = count;
            if (count > 0) {
                el.style.background = activeBg;
                el.style.color = '#ffffff';
            } else {
                el.style.background = 'rgba(17,24,39,0.10)';
                el.style.color = '#111827';
            }
        };

        setNavBadge('kycNavBadge', this.state.kycQueue.length);
        setNavBadge('pitchNavBadge', this.state.pitchQueue.length);
        const introCount = this.state.introductionsQueue.filter(i => i.status === 'Pending Match' || i.status === 'Matched').length;
        setNavBadge('introNavBadge', introCount);
        setNavBadge('coordNavBadge', this.state.coordinationQueue.length);
        const liveDeals = this.state.dealsQueue.filter(d => d.status === 'Live').length;
        setNavBadge('dealsNavBadge', liveDeals);
        const openRisks = this.state.riskFlagsQueue.filter(r => r.status !== 'Resolved' && r.status !== 'Dismissed').length;
        setNavBadge('riskNavBadge', openRisks, 'var(--adm-danger)');

        // Update header notification badge and populate dropdown list
        const notifBadge = document.getElementById('headerNotifBadge');
        const unreadCount = this.state.notificationsQueue ? this.state.notificationsQueue.filter(n => !n.read).length : 0;
        if (notifBadge) {
            notifBadge.innerText = unreadCount;
            notifBadge.style.display = unreadCount > 0 ? 'inline-block' : 'none';
        }
        setNavBadge('notifSidebarBadge', unreadCount);

        const headerNotifList = document.getElementById('headerNotifList');
        if (headerNotifList && this.state.notificationsQueue) {
            const recent = this.state.notificationsQueue.slice(0, 5); // top 5
            if (recent.length === 0) {
                headerNotifList.innerHTML = `<div style="padding: 24px; text-align: center; color: var(--adm-text-muted); font-size: 13px;">No notifications</div>`;
            } else {
                const typeIcons = { kyc: '🛡️', deal: '📊', sla: '⏱️', system: '⚙️' };
                const typeColors = { kyc: '#ef4444', deal: '#3b82f6', sla: '#f59e0b', system: '#6b7280' };
                headerNotifList.innerHTML = recent.map(n => {
                    const icon = typeIcons[n.type] || '🔔';
                    const color = typeColors[n.type] || '#6b7280';
                    const unreadStyle = !n.read ? 'font-weight: 600; background: rgba(59, 130, 246, 0.03);' : '';
                    return `
                        <div class="header-notif-item" data-id="${n.id}" style="padding: 10px 16px; display: flex; gap: 10px; cursor: pointer; transition: background 0.2s; border-bottom: 1px solid var(--divider); ${unreadStyle}">
                            <div style="width: 32px; height: 32px; border-radius: 6px; background: ${color}15; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0;">
                                ${icon}
                            </div>
                            <div style="flex: 1; min-width: 0;">
                                <div style="font-size: 13px; color: var(--adm-text); text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${n.title}</div>
                                <div style="font-size: 11px; color: var(--adm-text-muted); margin-top: 2px;">${n.time}</div>
                            </div>
                            ${!n.read ? `<div style="width: 6px; height: 6px; border-radius: 50%; background: var(--adm-accent); align-self: center;"></div>` : ''}
                        </div>
                    `;
                }).join('');

                document.querySelectorAll('.header-notif-item').forEach(item => {
                    item.addEventListener('click', (e) => {
                        const id = e.currentTarget.dataset.id;
                        const notif = this.state.notificationsQueue.find(n => n.id === id);
                        if (notif) {
                            notif.read = true;
                        }
                        this.state.activeModule = 'notifications';
                        const dropdown = document.getElementById('headerNotifDropdown');
                        if (dropdown) dropdown.style.display = 'none';
                        this.renderModule();
                    });
                });
            }
        }

        switch(this.state.activeModule) {
            case 'overview': content.innerHTML = this.getOverviewHtml(); break;
            case 'verification': content.innerHTML = this.getVerificationHtml(); this.attachVerificationListeners(); break;
            case 'pitch_review': content.innerHTML = this.getPitchReviewHtml(); this.attachPitchListeners(); break;
            case 'introductions': content.innerHTML = this.getIntroductionsHtml(); this.attachIntroductionsListeners(); break;
            case 'coordination': content.innerHTML = this.getCoordinationHtml(); this.attachCoordinationListeners(); break;
            case 'deals': content.innerHTML = this.getDealsHtml(); this.attachDealsListeners(); break;
            case 'risk_flags': content.innerHTML = this.getRiskFlagsHtml(); this.attachRiskFlagsListeners(); break;
            case 'notifications': content.innerHTML = this.getNotificationsHtml(); this.attachNotificationsListeners(); break;
            case 'analytics': content.innerHTML = this.getAnalyticsHtml(); this.attachAnalyticsListeners(); break;
            case 'audit_logs': content.innerHTML = this.getAuditLogsHtml(); this.attachAuditLogsListeners(); break;
            case 'permissions': content.innerHTML = this.getPermissionsHtml(); this.attachPermissionsListeners(); break;
            case 'users': content.innerHTML = this.getUsersHtml(); this.attachUsersListeners(); break;
            default: content.innerHTML = this.getPlaceholderHtml(this.state.activeModule); this.attachPlaceholderListeners(this.state.activeModule); break;
        }

        const backBtn = document.getElementById('backToOverviewBtn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.state.activeModule = 'overview';
                this.renderModule();
            });
        }

        const lockdownBtn = document.getElementById('lockdownToggleBtn');
        if (lockdownBtn) {
            lockdownBtn.addEventListener('click', () => {
                this.state.emergencyLockdown = !this.state.emergencyLockdown;
                this.showToast(this.state.emergencyLockdown ? 'Lockdown activated.' : 'Lockdown deactivated.', this.state.emergencyLockdown ? 'warning' : 'success');
                this.renderModule();
            });
        }

        // Attach breadcrumb navigation
        document.querySelectorAll('.adm-breadcrumb-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = e.currentTarget.dataset.module;
                if (target) {
                    this.state.activeModule = target;
                    // Clear selections when navigating away
                    this.state.selectedKycId = null;
                    this.state.selectedPitchId = null;
                    this.state.selectedIntroId = null;
                    this.state.selectedCoordinationId = null;
                    this.state.selectedDealId = null;
                    this.state.selectedRiskId = null;
                    this.state.selectedUserId = null;
                    this.renderModule();
                }
            });
        });

        // Attach overview KPI click handlers
        document.querySelectorAll('.adm-kpi-card[data-navigate]').forEach(card => {
            card.addEventListener('click', () => {
                this.state.activeModule = card.dataset.navigate;
                this.renderModule();
            });
        });
    }

    getBreadcrumbHtml(moduleName, detailId) {
        const moduleLabels = {
            overview: 'Overview', verification: 'Verification', pitch_review: 'Pitch Review',
            introductions: 'Introductions', coordination: 'Coordination', deals: 'Deals',
            risk_flags: 'Risk & Flags', notifications: 'Notifications', analytics: 'Analytics',
            audit_logs: 'Audit Logs', permissions: 'Permissions', users: 'Users'
        };
        const label = moduleLabels[moduleName] || moduleName;
        let html = `<div style="font-size: 0.75rem; color: var(--adm-text-muted); margin-bottom: 12px; display: flex; align-items: center; gap: 6px;">`;
        html += `<a href="/" data-link style="color: var(--adm-accent); text-decoration: none; cursor: pointer;">Home</a>`;
        html += `<span style="opacity:0.5;">›</span>`;
        if (detailId) {
            html += `<a href="#" class="adm-breadcrumb-link" data-module="${moduleName}" style="color: var(--adm-accent); text-decoration: none; cursor: pointer;">${label}</a>`;
            html += `<span style="opacity:0.5;">›</span>`;
            html += `<span>${detailId}</span>`;
        } else {
            html += `<span>${label}</span>`;
        }
        html += `</div>`;
        return html;
    }

    showToast(message, type = 'success') {
        const container = document.getElementById('admToastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'adm-card';
        const colors = {
            success: { bg: 'var(--brand-secondary-soft)', text: '#065f46', border: '#a7f3d0', icon: '✅' },
            error: { bg: 'var(--danger-soft)', text: '#991b1b', border: '#fca5a5', icon: '❌' },
            warning: { bg: 'var(--warning-soft)', text: '#92400e', border: '#fcd34d', icon: '⚠️' },
            info: { bg: '#dbeafe', text: '#1e40af', border: '#bfdbfe', icon: 'ℹ️' }
        };
        const config = colors[type] || colors.success;

        toast.style.cssText = `
            padding: 12px 20px;
            background: ${config.bg};
            color: ${config.text};
            border: 1px solid ${config.border};
            border-radius: 8px;
            font-size: 13px;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 8px;
            box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06);
            animation: slideIn 0.2s ease-out;
            min-width: 250px;
            margin-top: 8px;
        `;
        const iconSpan = document.createElement('span');
        iconSpan.textContent = config.icon;
        const textSpan = document.createElement('span');
        textSpan.textContent = String(message ?? '');
        toast.appendChild(iconSpan);
        toast.appendChild(textSpan);
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            toast.style.transition = 'opacity 0.2s, transform 0.2s';
            setTimeout(() => toast.remove(), 200);
        }, 3000);
    }

    getOverviewHtml() {
        const openFlagsCount = this.state.riskFlagsQueue.filter(r => r.status !== 'Resolved' && r.status !== 'Dismissed').length;
        const todayStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        const queueItems = [
            { cat: 'KYC', icon: '🔴', title: 'Identity KYC Escalation: John Doe', desc: 'Identity verification match failed due to address mismatch · Flagged 18m ago', meta: 'Assigned: Sarah (Compliance)', btn: 'Resolve', nav: 'verification' },
            { cat: 'Deal Stalls', icon: '⚠️', title: 'Stalled Deal: Acme Corp & Omega Capital', desc: 'Term Sheet SLA Exceeded (48h inactivity) · Follow-up required', meta: 'Assigned: Mike Operations', btn: 'Investigate', nav: 'coordination' },
            { cat: 'Flags', icon: '🟠', title: 'Pitch Review: GreenTech Ventures', desc: 'Duplicate entity signal on registration · Requires triage', meta: 'Assigned: Admin Review', btn: 'Review Pitch', nav: 'pitch_review' },
            { cat: 'Flags', icon: '🔴', title: 'Compliance Flag: Zenith Capital vs. Alpha Fund', desc: 'Document access permission conflict on Cap Table', meta: 'Assigned: Legal Team', btn: 'Resolve Dispute', nav: 'risk_flags' },
            { cat: 'KYC', icon: '🔵', title: 'Company Verification: Hyperion AI', desc: 'Pending secondary beneficial owner (UBO) validation', meta: 'Assigned: Compliance', btn: 'Verify', nav: 'verification' }
        ];
        const activities = [
            { init: 'SC', bg: '#1c4b3d', text: '<strong>Sarah (Compliance)</strong> approved Entity KYC for SynthOS', time: '10 mins ago' },
            { init: 'SY', bg: '#0f172a', text: '<strong>System</strong> assigned pitch review to Jane Doe', time: '1 hour ago' },
            { init: 'DK', bg: '#0369a1', text: '<strong>David K.</strong> resolved dispute Flag #3812 on Hyperion', time: '2 hours ago' },
            { init: 'SE', bg: '#b45309', text: '<strong>Security:</strong> 2FA enforced for External Partner Role', time: '4 hours ago' },
            { init: 'MO', bg: '#2e6b59', text: '<strong>Mike Operations</strong> updated coordination status for Apex', time: '6 hours ago' }
        ];

        return `
            ${this.getBreadcrumbHtml('overview')}
            <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 16px; margin-bottom: 22px;">
                <div>
                    <h1 style="font-size: 1.5rem; font-weight: 700; margin: 0 0 4px 0; color: var(--adm-text);">Command Center</h1>
                    <p style="color: var(--adm-text-muted); font-size: 0.875rem; margin: 0;">Platform operational snapshot, compliance queues, and real-time transaction health.</p>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <span style="padding: 6px 12px; border: 1px solid var(--adm-border); border-radius: 8px; background: #ffffff; font-size: 0.78rem; font-weight: 600; color: var(--adm-text);">Today: ${todayStr}</span>
                    <button type="button" class="adm-btn adm-btn-outline" onclick="document.dispatchEvent(new CustomEvent('admToast', { detail: 'Command Center metrics refreshed.' }))" style="background: #ffffff; padding: 6px 12px; font-size: 0.78rem;">↻ Refresh</button>
                    <button type="button" class="adm-btn adm-btn-outline" onclick="document.dispatchEvent(new CustomEvent('admToast', { detail: 'Admin operational report exported.' }))" style="background: #ffffff; padding: 6px 12px; font-size: 0.78rem;">⬇ Export Report</button>
                </div>
            </div>
            
            <!-- 5-Card KPI Strip -->
            <div class="adm-overview-kpis">
                <div class="adm-card adm-kpi-card" data-navigate="verification" style="padding: 16px; cursor: pointer; border-radius: 12px;">
                    <div style="color: var(--adm-text-muted); font-size: 0.74rem; font-weight: 600; margin-bottom: 6px;">🔵 Pending KYC Reviews</div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div style="font-size: 1.65rem; font-weight: 700; color: #1c4b3d;">${this.state.kycQueue.length}</div>
                        <svg width="56" height="24" viewBox="0 0 56 24" fill="none"><path d="M2 18 L14 14 L26 16 L38 7 L54 11" stroke="#1c4b3d" stroke-width="2" stroke-linecap="round"/></svg>
                    </div>
                    <div style="font-size: 0.68rem; color: #15803d; margin-top: 6px;">-50% from yesterday · Avg SLA: 1.2h</div>
                </div>
                <div class="adm-card adm-kpi-card" data-navigate="pitch_review" style="padding: 16px; cursor: pointer; border-radius: 12px;">
                    <div style="color: var(--adm-text-muted); font-size: 0.74rem; font-weight: 600; margin-bottom: 6px;">🟠 Pending Pitch Moderation</div>
                    <div style="font-size: 1.65rem; font-weight: 700; color: #b45309;">${this.state.pitchQueue.length}</div>
                    <div style="font-size: 0.68rem; color: var(--adm-text-muted); margin-top: 6px;">Next due in 42m · <span style="background: #fef9ec; color: #b45309; padding: 1px 6px; border-radius: 4px; font-weight: 600;">Within SLA</span></div>
                </div>
                <div class="adm-card adm-kpi-card" data-navigate="deals" style="padding: 16px; cursor: pointer; border-radius: 12px;">
                    <div style="color: var(--adm-text-muted); font-size: 0.74rem; font-weight: 600; margin-bottom: 6px;">🔴 Stalled Deals</div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div style="font-size: 1.65rem; font-weight: 700; color: #b91c1c;">3</div>
                        <svg width="56" height="24" viewBox="0 0 56 24" fill="none"><path d="M2 8 L16 12 L28 10 L42 19 L54 16" stroke="#b91c1c" stroke-width="2" stroke-linecap="round"/></svg>
                    </div>
                    <div style="font-size: 0.68rem; color: #b91c1c; margin-top: 6px;">SLA Warning · 2 flagged high priority</div>
                </div>
                <div class="adm-card adm-kpi-card" data-navigate="risk_flags" style="padding: 16px; cursor: pointer; border-radius: 12px;">
                    <div style="color: var(--adm-text-muted); font-size: 0.74rem; font-weight: 600; margin-bottom: 6px;">🔴 Open Flags / Disputes</div>
                    <div style="font-size: 1.65rem; font-weight: 700; color: #b91c1c;">${openFlagsCount}</div>
                    <div style="font-size: 0.68rem; color: var(--adm-text-muted); margin-top: 6px;"><span style="color: #b91c1c; font-weight: 600;">Critical risk</span> · Assigned to Legal</div>
                </div>
                <div class="adm-card adm-kpi-card" data-navigate="analytics" style="padding: 16px; cursor: pointer; border-radius: 12px;">
                    <div style="color: var(--adm-text-muted); font-size: 0.74rem; font-weight: 600; margin-bottom: 6px;">🟢 Daily Funding Volume</div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div style="font-size: 1.65rem; font-weight: 700; color: #1c4b3d;">$14.82M</div>
                        <svg width="48" height="24" viewBox="0 0 48 24" fill="none"><path d="M2 19 L14 13 L24 15 L36 7 L46 4" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/></svg>
                    </div>
                    <div style="font-size: 0.68rem; color: #15803d; font-weight: 600; margin-top: 6px;">+12.4% vs 7-day average</div>
                </div>
            </div>

            <!-- 3-Column Command Grid -->
            <div class="adm-overview-grid">
                <!-- LEFT: Priority Action Queue -->
                <div class="adm-card" style="padding: 20px; border-radius: 12px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                        <h2 style="font-size: 1.02rem; font-weight: 700; margin: 0;">Priority Action Queue</h2>
                        <span class="adm-kpi-card" data-navigate="risk_flags" style="font-size: 0.78rem; color: #1c4b3d; font-weight: 600; cursor: pointer;">View All (${queueItems.length})</span>
                    </div>
                    <div style="display: flex; gap: 6px; margin-bottom: 14px; flex-wrap: wrap;">
                        <span style="padding: 3px 10px; border-radius: 999px; font-size: 0.7rem; font-weight: 700; background: #1c4b3d; color: #ffffff;">All</span>
                        <span style="padding: 3px 10px; border-radius: 999px; font-size: 0.7rem; font-weight: 600; background: #f1f5f9; color: var(--adm-text-muted);">KYC</span>
                        <span style="padding: 3px 10px; border-radius: 999px; font-size: 0.7rem; font-weight: 600; background: #f1f5f9; color: var(--adm-text-muted);">Deal Stalls</span>
                        <span style="padding: 3px 10px; border-radius: 999px; font-size: 0.7rem; font-weight: 600; background: #f1f5f9; color: var(--adm-text-muted);">Flags</span>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 10px;">
                        ${queueItems.map(item => `
                            <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px; border: 1px solid var(--adm-border); border-radius: 8px; gap: 10px;">
                                <div style="min-width: 0;">
                                    <div style="font-weight: 600; font-size: 0.82rem; display: flex; align-items: center; gap: 6px; color: var(--adm-text);"><span>${item.icon}</span><span>${item.title}</span></div>
                                    <div style="color: var(--adm-text-muted); font-size: 0.72rem; margin-top: 3px;">${item.desc}</div>
                                    <div style="color: var(--adm-text-muted); font-size: 0.68rem; margin-top: 2px;">${item.meta}</div>
                                </div>
                                <button type="button" class="adm-btn adm-btn-outline adm-kpi-card" data-navigate="${item.nav}" style="padding: 5px 10px; font-size: 0.72rem; white-space: nowrap; flex-shrink: 0; background: #ffffff;">${item.btn}</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- MIDDLE: Platform Activity & SLA Velocity -->
                <div class="adm-card" style="padding: 20px; border-radius: 12px;">
                    <h2 style="font-size: 1.02rem; font-weight: 700; margin: 0 0 6px 0;">Platform Activity &amp; SLA Velocity</h2>
                    <div style="font-size: 0.74rem; color: var(--adm-text-muted); margin-bottom: 14px;">Interactive Activity Trend</div>
                    <div style="display: flex; align-items: flex-end; gap: 8px; height: 92px; padding: 8px 6px 0; border-bottom: 1px solid var(--adm-border); margin-bottom: 8px;">
                        ${[38, 52, 46, 68, 58, 82, 74, 92].map((h, i) => `
                            <div style="flex: 1; height: ${h}%; background: ${i % 2 === 0 ? '#1c4b3d' : '#2e6b59'}; border-radius: 4px 4px 0 0;"></div>
                        `).join('')}
                    </div>
                    <div style="display: flex; gap: 14px; font-size: 0.68rem; color: var(--adm-text-muted); margin-bottom: 18px;">
                        <span><span style="color: #1c4b3d;">●</span> Moderation throughput</span>
                        <span><span style="color: #2e6b59;">●</span> KYC verification</span>
                    </div>

                    <div style="font-size: 0.78rem; font-weight: 700; margin-bottom: 10px;">SLA Performance</div>
                    <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                        <div>
                            <div style="display: flex; justify-content: space-between; font-size: 0.74rem; margin-bottom: 4px;"><span>KYC Verification SLA</span><strong>98.4% (Avg 1.4h)</strong></div>
                            <div style="height: 6px; background: #edf3f0; border-radius: 999px; overflow: hidden;"><div style="width: 98.4%; height: 100%; background: #1c4b3d;"></div></div>
                        </div>
                        <div>
                            <div style="display: flex; justify-content: space-between; font-size: 0.74rem; margin-bottom: 4px;"><span>Pitch Moderation SLA</span><strong>100% (Avg 2.1h)</strong></div>
                            <div style="height: 6px; background: #edf3f0; border-radius: 999px; overflow: hidden;"><div style="width: 100%; height: 100%; background: #16a34a;"></div></div>
                        </div>
                        <div>
                            <div style="display: flex; justify-content: space-between; font-size: 0.74rem; margin-bottom: 4px;"><span>Deal Coordination SLA</span><strong>95.2% (Avg 4.8h)</strong></div>
                            <div style="height: 6px; background: #edf3f0; border-radius: 999px; overflow: hidden;"><div style="width: 95.2%; height: 100%; background: #2e6b59;"></div></div>
                        </div>
                    </div>

                    <div style="background: #f8faf9; border: 1px solid var(--adm-border); border-radius: 8px; padding: 12px; font-size: 0.72rem; color: var(--adm-text-muted); line-height: 1.5;">
                        <div style="font-weight: 700; color: var(--adm-text); margin-bottom: 4px;">Quick System Insights</div>
                        <div>• No critical server bottlenecks reported.</div>
                        <div>• KYC processing time improved by 14% this week.</div>
                    </div>
                </div>

                <!-- RIGHT: Recent Admin Activity -->
                <div class="adm-card" style="padding: 20px; border-radius: 12px;">
                    <h2 style="font-size: 1.02rem; font-weight: 700; margin: 0 0 16px 0;">Recent Admin Activity</h2>
                    <div style="display: flex; flex-direction: column; gap: 14px;">
                        ${activities.map(a => `
                            <div style="display: flex; gap: 10px; align-items: flex-start;">
                                <div style="width: 28px; height: 28px; border-radius: 50%; background: ${a.bg}; color: #ffffff; font-size: 0.66rem; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${a.init}</div>
                                <div style="font-size: 0.76rem; line-height: 1.4;">
                                    <div style="color: var(--adm-text);">${a.text}</div>
                                    <div style="font-size: 0.68rem; color: var(--adm-text-muted); margin-top: 2px;">${a.time}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    getVerificationHtml() {
        const kycList = Array.isArray(this.state.kycQueue) ? this.state.kycQueue : [];
        const selectedKyc = this.state.selectedKycId ? (kycList.find(k => k.id === this.state.selectedKycId) || null) : null;
        const escalatedCount = kycList.filter(k => k.status === 'Escalated' || k.risk === 'High' || k.risk === 'Medium').length;

        const tbody = kycList.length === 0
            ? `<tr><td colspan="7" style="text-align:center; color:var(--adm-text-muted); padding:48px;">Queue is empty. All verifications complete! 🎉</td></tr>`
            : kycList.map(k => {
                const statusClass = k.status === 'Approved' ? 'approved' : (k.status === 'Escalated' ? 'escalated' : 'pending');
                const isSel = selectedKyc && selectedKyc.id === k.id;
                const init = String(k.name || 'KY').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
                return `
                <tr data-kyc-id="${k.id}" style="background: ${isSel ? '#f4f9f6' : 'transparent'}; cursor:pointer;" tabindex="0" role="row">
                    <td style="padding: 12px 10px;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <div style="width: 28px; height: 28px; border-radius: 50%; background: #1c4b3d; color: #ffffff; font-size: 0.65rem; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${init}</div>
                            <div>
                                <div style="font-weight: 600; font-size: 0.82rem;">${k.name}</div>
                                <div style="font-size: 0.7rem; color: var(--adm-text-muted);">${k.role}</div>
                            </div>
                        </div>
                    </td>
                    <td style="padding: 12px 10px; font-size: 0.78rem;">${k.type}</td>
                    <td style="padding: 12px 10px; font-size: 0.76rem;">
                        <div>${k.submitted}</div>
                        <div style="font-size: 0.68rem; color: ${k.risk === 'Medium' || k.risk === 'High' ? '#b91c1c' : 'var(--adm-text-muted)'};">SLA ${k.risk === 'Low' ? '1.2h' : 'Overdue'}</div>
                    </td>
                    <td style="padding: 12px 10px;"><span class="adm-badge ${k.risk === 'Low' ? 'approved' : 'pending'}" style="font-size: 0.66rem;">${k.risk}</span></td>
                    <td style="padding: 12px 10px;"><span class="adm-badge ${statusClass}" style="font-size: 0.66rem;">${k.status}</span></td>
                    <td style="padding: 12px 10px; color: var(--adm-text-muted); font-size: 0.76rem;">${k.assigned}</td>
                    <td style="padding: 12px 10px; text-align: right;">
                        <button type="button" class="adm-btn adm-btn-outline" style="padding: 4px 10px; font-size: 0.72rem; background: ${isSel ? '#1c4b3d' : '#ffffff'}; color: ${isSel ? '#ffffff' : 'var(--adm-text)'}; border-color: ${isSel ? '#1c4b3d' : 'var(--adm-border)'};">${isSel ? 'Reviewing' : 'Review'}</button>
                    </td>
                </tr>
            `}).join('');

        const inspectorHtml = selectedKyc ? `
            <aside class="adm-card" id="kycInspectorPanel" style="padding: 20px; border-radius: 12px;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 14px;">
                    <div>
                        <h3 style="font-size: 1.02rem; font-weight: 700; margin: 0;">${selectedKyc.name} · ${selectedKyc.type}</h3>
                        <div style="color: var(--adm-text-muted); font-size: 0.74rem; margin-top: 3px;">${selectedKyc.role} · ID: ${selectedKyc.id}</div>
                    </div>
                    <div style="display:flex; align-items:center; gap:6px;">
                        <span class="adm-badge pending" style="font-size: 0.66rem;">Reviewing</span>
                        <button type="button" id="closeKycPanelBtn" style="border:1px solid var(--adm-border); background:var(--adm-bg); width:26px; height:26px; border-radius:6px; font-size:13px; color:var(--adm-text-muted); cursor:pointer; display:flex; align-items:center; justify-content:center;" aria-label="Close KYC inspector">✕</button>
                    </div>
                </div>

                <div style="display: flex; gap: 6px; flex-wrap: wrap; padding-bottom: 14px; margin-bottom: 14px; border-bottom: 1px solid var(--adm-border);">
                    <button type="button" id="kycApproveBtn" class="adm-btn adm-btn-primary" style="background: #1c4b3d; border-color: #1c4b3d; padding: 6px 12px; font-size: 0.75rem; font-weight: 600;">Approve</button>
                    <button type="button" id="kycRequestInfoBtn" class="adm-btn adm-btn-outline" style="background: #ffffff; padding: 6px 10px; font-size: 0.75rem;">Request Info</button>
                    <button type="button" id="kycEscalateBtn" class="adm-btn adm-btn-outline" style="background: #ffffff; padding: 6px 10px; font-size: 0.75rem;">Escalate</button>
                    <button type="button" id="kycRejectBtn" class="adm-btn adm-btn-outline" style="background: #fef2f2; color: #b91c1c; border-color: #fecaca; padding: 6px 10px; font-size: 0.75rem;">Reject</button>
                </div>

                <h4 style="font-size: 0.72rem; text-transform: uppercase; color: var(--adm-text-muted); font-weight: 700; margin: 0 0 8px 0; letter-spacing: 0.05em;">Automated Compliance Checks</h4>
                <div style="display: flex; flex-direction: column; gap: 7px; margin-bottom: 16px; font-size: 0.76rem; background: #f8faf9; border: 1px solid var(--adm-border); border-radius: 8px; padding: 10px 12px;">
                    <div style="display: flex; justify-content: space-between;"><span>Identity Document Match</span><strong style="color: ${selectedKyc.risk === 'Low' ? '#15803d' : '#b45309'};">${selectedKyc.risk === 'Low' ? 'Verified' : 'Partial'}</strong></div>
                    <div style="display: flex; justify-content: space-between;"><span>AML / Sanctions Screening</span><strong style="color: #15803d;">Clear</strong></div>
                    <div style="display: flex; justify-content: space-between;"><span>Address Verification</span><strong style="color: ${selectedKyc.risk === 'Low' ? '#15803d' : '#b91c1c'};">${selectedKyc.risk === 'Low' ? 'Clear' : 'Flagged'}</strong></div>
                    <div style="display: flex; justify-content: space-between;"><span>PEP Check</span><strong style="color: #15803d;">Clear</strong></div>
                </div>

                <h4 style="font-size: 0.72rem; text-transform: uppercase; color: var(--adm-text-muted); font-weight: 700; margin: 0 0 8px 0; letter-spacing: 0.05em;">Submitted Documents</h4>
                <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; border: 1px solid var(--adm-border); border-radius: 8px; font-size: 0.78rem;">
                        <span>📄 Passport_ID.pdf</span>
                        <button type="button" class="adm-btn adm-btn-outline" onclick="document.dispatchEvent(new CustomEvent('admToast', { detail: 'Viewing Passport_ID.pdf' }))" style="padding: 3px 10px; font-size: 0.7rem; background: #ffffff;">View</button>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; border: 1px solid var(--adm-border); border-radius: 8px; font-size: 0.78rem;">
                        <span>📄 Utility_Bill.pdf</span>
                        <button type="button" class="adm-btn adm-btn-outline" onclick="document.dispatchEvent(new CustomEvent('admToast', { detail: 'Viewing Utility_Bill.pdf' }))" style="padding: 3px 10px; font-size: 0.7rem; background: #ffffff;">View</button>
                    </div>
                </div>

                <h4 style="font-size: 0.72rem; text-transform: uppercase; color: var(--adm-text-muted); font-weight: 700; margin: 0 0 6px 0; letter-spacing: 0.05em;">Compliance Notes</h4>
                <textarea placeholder="Add internal reviewer notes regarding this decision..." style="width: 100%; height: 74px; padding: 10px; border: 1px solid var(--adm-border); border-radius: 8px; resize: vertical; font-family: inherit; font-size: 0.78rem; outline: none; box-sizing: border-box;"></textarea>
            </aside>
        ` : '';

        return `
            ${this.getBreadcrumbHtml('verification', this.state.selectedKycId)}
            <div style="display:flex; align-items:flex-end; justify-content:space-between; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
                <div>
                    <h1 style="font-size: 1.5rem; font-weight: 700; margin: 0;">Verification Queue</h1>
                    <p style="color: var(--adm-text-muted); font-size: 0.875rem; margin: 4px 0 0 0;">Approve identity and entity credentials.</p>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <select style="padding: 6px 10px; border: 1px solid var(--adm-border); border-radius: 6px; background: #ffffff; font-size: 0.8rem; outline:none;"><option>All Roles</option><option>Entrepreneurs</option><option>Investors</option></select>
                    <select style="padding: 6px 10px; border: 1px solid var(--adm-border); border-radius: 6px; background: #ffffff; font-size: 0.8rem; outline:none;"><option>Pending Only</option><option>Escalated</option></select>
                    <button type="button" class="adm-btn adm-btn-outline" onclick="document.dispatchEvent(new CustomEvent('admToast', { detail: 'Verification CSV exported.' }))" style="background: #ffffff; padding: 6px 12px; font-size: 0.78rem;">⬇ Export CSV</button>
                </div>
            </div>

            <!-- 4-Card KPI Strip -->
            <div class="adm-verif-kpis">
                <div class="adm-card" style="padding: 16px; border-radius: 12px;">
                    <div style="font-size: 0.72rem; color: var(--adm-text-muted); font-weight: 600;">Pending Reviews</div>
                    <div style="font-size: 1.6rem; font-weight: 700; color: #1c4b3d; margin: 4px 0;">${kycList.length}</div>
                    <div style="font-size: 0.68rem; color: var(--adm-text-muted);">SLA target: &lt;2h</div>
                </div>
                <div class="adm-card" style="padding: 16px; border-radius: 12px;">
                    <div style="font-size: 0.72rem; color: var(--adm-text-muted); font-weight: 600;">Avg. Review Time</div>
                    <div style="font-size: 1.6rem; font-weight: 700; color: var(--adm-text); margin: 4px 0;">1.4h</div>
                    <div style="font-size: 0.68rem; color: #15803d;">-12% this week</div>
                </div>
                <div class="adm-card" style="padding: 16px; border-radius: 12px;">
                    <div style="font-size: 0.72rem; color: var(--adm-text-muted); font-weight: 600;">Auto-Verified Today</div>
                    <div style="font-size: 1.6rem; font-weight: 700; color: var(--adm-text); margin: 4px 0;">18</div>
                    <div style="font-size: 0.68rem; color: var(--adm-text-muted);">84% pass rate</div>
                </div>
                <div class="adm-card" style="padding: 16px; border-radius: 12px;">
                    <div style="font-size: 0.72rem; color: var(--adm-text-muted); font-weight: 600;">Flagged / Escalated</div>
                    <div style="display: flex; align-items: center; gap: 8px; margin: 4px 0;">
                        <span style="font-size: 1.6rem; font-weight: 700; color: #b45309;">${escalatedCount}</span>
                        <span style="font-size: 0.66rem; background: #fef9ec; color: #b45309; padding: 2px 8px; border-radius: 999px; font-weight: 600;">⚠ Reviewing</span>
                    </div>
                </div>
            </div>

            <!-- Queue + Click-to-Open Inline Inspector -->
            <div class="adm-users-grid ${selectedKyc ? 'with-profile' : ''}">
                <div class="adm-card" style="overflow-x: auto; border-radius: 12px;">
                    <div style="padding: 14px 16px; border-bottom: 1px solid var(--adm-border); font-weight: 700; font-size: 0.9rem;">Enriched Verification Queue Table</div>
                    <table class="adm-table" style="font-size: 0.78rem;">
                        <thead>
                            <tr>
                                <th style="padding: 10px;">Entity</th>
                                <th style="padding: 10px;">Type</th>
                                <th style="padding: 10px;">Submitted &amp; SLA</th>
                                <th style="padding: 10px;">Risk</th>
                                <th style="padding: 10px;">Status</th>
                                <th style="padding: 10px;">Assigned</th>
                                <th style="padding: 10px; text-align: right;">Action</th>
                            </tr>
                        </thead>
                        <tbody>${tbody}</tbody>
                    </table>
                </div>
                ${inspectorHtml}
            </div>
        `;
    }

    getPitchReviewHtml() {
        const pitches = this.state.pitchQueue || [];
        const total = pitches.length;
        const pendingCount = pitches.filter(p => p.status === 'Pending Moderation').length;
        const underReviewCount = pitches.filter(p => p.status === 'Under Review').length;
        const flaggedCount = pitches.filter(p => p.aiStatus !== 'Passed' || p.status === 'Flagged').length;
        const approvedCount = pitches.filter(p => p.status === 'Approved' || p.status === 'Published').length;
        const rejectedCount = pitches.filter(p => p.status === 'Rejected').length;
        const urgentCount = pitches.filter(p => p.slaUrgent).length;
        const cleanCount = pitches.filter(p => p.aiStatus === 'Passed').length;

        const activeTab = this.state.pitchActiveTab || 'all';
        const filterSector = this.state.pitchFilterSector || 'All';
        const filterRound = this.state.pitchFilterRound || 'All';
        const filterRisk = this.state.pitchFilterRisk || 'All';
        const filterAssigned = this.state.pitchFilterAssigned || 'All';
        const filterTimeframe = this.state.pitchFilterTimeframe || 'All';

        const filteredPitches = pitches.filter(p => {
            if (activeTab === 'pending' && p.status !== 'Pending Moderation') return false;
            if (activeTab === 'under_review' && p.status !== 'Under Review') return false;
            if (activeTab === 'flagged' && p.aiStatus === 'Passed' && p.status !== 'Flagged') return false;
            if (activeTab === 'approved' && p.status !== 'Approved' && p.status !== 'Published') return false;
            if (activeTab === 'rejected' && p.status !== 'Rejected') return false;

            if (filterSector !== 'All' && p.sector !== filterSector) return false;
            if (filterRound !== 'All' && p.round !== filterRound) return false;
            if (filterRisk === 'Clean' && p.aiStatus !== 'Passed') return false;
            if (filterRisk === 'Flagged' && p.aiStatus === 'Passed') return false;
            if (filterAssigned !== 'All' && p.assigned !== filterAssigned) return false;
            return true;
        });

        const getStatusPill = (status) => {
            if (status === 'Approved' || status === 'Published') return 'background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;';
            if (status === 'Under Review') return 'background:#fef3c7; color:#b45309; border:1px solid #fde68a;';
            if (status === 'Flagged' || status === 'Rejected') return 'background:#fee2e2; color:#b91c1c; border:1px solid #fecaca;';
            return 'background:#fef3c7; color:#92400e; border:1px solid #fde68a;';
        };

        const tbody = filteredPitches.length === 0
            ? `<tr><td colspan="8" style="text-align:center; color:var(--adm-text-muted); padding:48px;">No pitches match the active filters.</td></tr>`
            : filteredPitches.map(p => {
                const isSelected = this.state.selectedPitchId === p.id;
                const aiPassed = p.aiStatus === 'Passed';
                return `
                    <tr data-pitch-id="${p.id}" style="${isSelected ? 'background:#edf5f0;' : ''} cursor:pointer;" tabindex="0" role="row">
                        <td onclick="event.stopPropagation()"><input type="checkbox" class="pitch-row-check" data-check-pitch="${p.id}" aria-label="Select pitch ${p.startup}" ${isSelected ? 'checked' : ''}></td>
                        <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                                <div style="width:32px; height:32px; border-radius:8px; background:#1c4b3d; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:13px; flex-shrink:0;">
                                    ${p.startup.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <div style="font-weight:600; color:var(--adm-text); font-size:13px;">${p.startup}</div>
                                    <div style="font-size:11px; color:var(--adm-text-muted);">${p.sector} · ${p.round} · ${p.target} target</div>
                                    <div style="font-size:10.5px; color:#1c4b3d; font-weight:600; margin-top:2px;">▶ Video Pitch · ${p.videoDuration || '02:45'}</div>
                                </div>
                            </div>
                        </td>
                        <td>
                            <div style="display:flex; align-items:center; gap:8px;">
                                <div style="width:26px; height:26px; border-radius:50%; background:#d1fae5; color:#065f46; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:10px; flex-shrink:0;">
                                    ${p.founder.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                                </div>
                                <span style="font-size:12.5px; color:var(--adm-text); font-weight:500;">${p.founder}</span>
                            </div>
                        </td>
                        <td>
                            <div style="font-size:12.5px; color:var(--adm-text); font-weight:500;">${p.submitted}</div>
                            <div style="font-size:11px; color:${p.slaUrgent ? '#dc2626' : 'var(--adm-text-muted)'}; font-weight:${p.slaUrgent ? '600' : '400'};">${p.sla}</div>
                        </td>
                        <td>
                            <div style="font-size:12px; font-weight:600; color:${aiPassed ? '#15803d' : '#b45309'};">${aiPassed ? '✓ PASSED' : '⚠ ' + p.aiStatus.toUpperCase()}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted);">(${p.aiScore})</div>
                        </td>
                        <td><span class="adm-badge" style="${getStatusPill(p.status)} text-transform:uppercase; font-size:10px; letter-spacing:0.3px;">${p.status}</span></td>
                        <td><span class="adm-badge" style="background:${p.visibility === 'Live' ? '#dcfce7' : '#f1f5f9'}; color:${p.visibility === 'Live' ? '#15803d' : '#475569'}; border:1px solid ${p.visibility === 'Live' ? '#bbf7d0' : '#e2e8f0'}; text-transform:uppercase; font-size:10px;">${p.visibility}</span></td>
                        <td onclick="event.stopPropagation()">
                            <div style="display:flex; align-items:center; gap:6px;">
                                <button type="button" class="adm-btn ${isSelected ? 'adm-btn-primary' : 'adm-btn-outline'} pitch-more-btn" data-open-pitch="${p.id}" style="padding:5px 10px; font-size:11.5px; white-space:nowrap;" aria-label="Watch & review ${p.startup}">▶ Review</button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');

        // IMPORTANT: Pitch Review inspector ONLY opens when a startup/user row is clicked (selectedPitchId !== null)
        let inspectorHtml = '';
        const selectedPitch = this.state.selectedPitchId ? pitches.find(p => p.id === this.state.selectedPitchId) : null;
        if (selectedPitch) {
            inspectorHtml = `
                <aside class="adm-card" id="pitchReviewInspector" style="padding:20px; display:flex; flex-direction:column; gap:16px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--adm-border); padding-bottom:12px;">
                        <h3 style="font-size:15px; font-weight:700; margin:0; color:var(--adm-text);">Pitch Review: ${selectedPitch.startup}</h3>
                        <button type="button" id="closePitchPanelBtn" style="border:1px solid var(--adm-border); background:var(--adm-bg); width:28px; height:28px; border-radius:6px; font-size:14px; color:var(--adm-text-muted); cursor:pointer; display:flex; align-items:center; justify-content:center;" aria-label="Close pitch review">✕</button>
                    </div>

                    <div style="display:flex; gap:12px; align-items:center;">
                        <div style="width:40px; height:40px; border-radius:8px; background:#1c4b3d; color:#fff; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:700; flex-shrink:0;">
                            ${selectedPitch.startup.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <div style="font-size:14px; font-weight:700; color:var(--adm-text);">${selectedPitch.startup} · ${selectedPitch.sector}</div>
                            <div style="font-size:12px; color:var(--adm-text-muted);">${selectedPitch.target} ${selectedPitch.round} · Pre-Money Valuation: ${selectedPitch.valuation}</div>
                        </div>
                    </div>

                    <!-- Native HTML5 Video Pitch Player -->
                    <div id="adminPitchVideoPlayer" data-duration="${selectedPitch.videoSeconds || 165}" style="display:flex; flex-direction:column; gap:8px;">
                        <div style="position:relative; width:100%; height:220px; border-radius:10px; overflow:hidden; background:#0f172a;">
                            <video class="admin-pitch-video" ${selectedPitch.videoUrl ? `src="${selectedPitch.videoUrl}"` : ''} controls playsinline preload="metadata" poster="${selectedPitch.thumb || '/images/card-entrepreneur.jpg'}" style="width:100%; height:100%; object-fit:cover; display:block; background:#0f172a;"></video>
                        </div>
                        <div style="font-size:11.5px; line-height:1.4; color:var(--adm-text-muted); background:#f8faf9; border:1px solid var(--adm-border); padding:8px 10px; border-radius:8px; display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
                            <span><strong style="color:var(--adm-text);">${selectedPitch.founder}:</strong> "${selectedPitch.pitchSummary || 'Founder elevator pitch video.'}"</span>
                            <span style="white-space:nowrap; font-size:10.5px; font-weight:600; color:#1c4b3d; background:#ecfdf5; border:1px solid #a7f3d0; padding:2px 8px; border-radius:999px;">${selectedPitch.videoFormat || '9:16 Pitch Video'} · ${selectedPitch.videoDuration || '02:45'}</span>
                        </div>
                    </div>

                    <!-- Artifact Cards -->
                    <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:8px;">
                        <div style="border:1px solid var(--adm-border); border-radius:8px; padding:10px; background:#f8faf9; display:flex; flex-direction:column; justify-content:space-between; gap:8px;">
                            <div>
                                <div style="font-size:11.5px; font-weight:600; color:var(--adm-text); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${selectedPitch.deckName}">${selectedPitch.deckName}</div>
                                <div style="font-size:10.5px; color:#15803d; margin-top:2px;">${selectedPitch.deckPages}</div>
                            </div>
                            <button type="button" class="adm-btn adm-btn-outline pitch-artifact-btn" data-artifact="deck" style="padding:4px 8px; font-size:11px; width:100%;">View Deck</button>
                        </div>
                        <div style="border:1px solid var(--adm-border); border-radius:8px; padding:10px; background:#f8faf9; display:flex; flex-direction:column; justify-content:space-between; gap:8px;">
                            <div>
                                <div style="font-size:11.5px; font-weight:600; color:var(--adm-text); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${selectedPitch.modelName}">${selectedPitch.modelName}</div>
                                <div style="font-size:10.5px; color:#15803d; margin-top:2px;">Verified</div>
                            </div>
                            <button type="button" class="adm-btn adm-btn-outline pitch-artifact-btn" data-artifact="model" style="padding:4px 8px; font-size:11px; width:100%;">Open</button>
                        </div>
                        <div style="border:1px solid var(--adm-border); border-radius:8px; padding:10px; background:#f8faf9; display:flex; flex-direction:column; justify-content:space-between; gap:8px;">
                            <div>
                                <div style="font-size:11.5px; font-weight:600; color:var(--adm-text); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${selectedPitch.capTableName}">${selectedPitch.capTableName}</div>
                                <div style="font-size:10.5px; color:#15803d; margin-top:2px;">Cleared</div>
                            </div>
                            <button type="button" class="adm-btn adm-btn-outline pitch-artifact-btn" data-artifact="captable" style="padding:4px 8px; font-size:11px; width:100%;">View</button>
                        </div>
                    </div>

                    <!-- Founder Dossier -->
                    <div style="border-top:1px solid var(--adm-border); padding-top:12px;">
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 8px 0;">Founder Dossier</h4>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <div style="width:32px; height:32px; border-radius:50%; background:#d1fae5; color:#065f46; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:11px; flex-shrink:0;">
                                ${selectedPitch.founder.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                                <div style="font-size:12.5px; font-weight:600; color:var(--adm-text);">${selectedPitch.founder} <span style="font-weight:400; color:var(--adm-text-muted);">(${selectedPitch.founderBio})</span></div>
                                <div style="font-size:11.5px; color:var(--adm-text-muted);">${selectedPitch.founderEmail}</div>
                            </div>
                        </div>
                    </div>

                    <!-- AI Content & Compliance Screening Summary -->
                    <div style="border-top:1px solid var(--adm-border); padding-top:12px;">
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 8px 0;">AI Content &amp; Compliance Screening Summary</h4>
                        <div style="display:flex; flex-direction:column; gap:7px; font-size:12px;">
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Content Moderation</span><span style="font-weight:600; color:var(--adm-text); text-align:right;">Safe (No restricted content)</span></div>
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Financial Projections</span><span style="font-weight:600; color:var(--adm-text); text-align:right;">Reasonable (backed by model)</span></div>
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Entity &amp; Team KYC</span><span style="font-weight:600; color:${selectedPitch.kycVerified.includes('Verified') ? '#15803d' : '#b45309'}; text-align:right;">${selectedPitch.kycVerified}</span></div>
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Originality Check</span><span style="font-weight:600; color:${selectedPitch.aiStatus === 'Passed' ? '#15803d' : '#b45309'}; text-align:right;">${selectedPitch.originality}</span></div>
                        </div>
                    </div>

                    <!-- Action Panel -->
                    <div style="border-top:1px solid var(--adm-border); padding-top:12px;">
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 8px 0;">Action Panel</h4>
                        <button type="button" id="pitchApproveBtn" class="adm-btn adm-btn-primary" style="width:100%; padding:9px 14px; font-size:13px; margin-bottom:8px;">✓ Approve &amp; Publish to Investors</button>
                        <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:6px;">
                            <button type="button" id="pitchRequestInfoBtn" class="adm-btn adm-btn-outline" style="font-size:11.5px; padding:6px 6px;">Request Info</button>
                            <button type="button" id="pitchEscalateBtn" class="adm-btn adm-btn-outline" style="font-size:11.5px; padding:6px 6px;">Escalation</button>
                            <button type="button" id="pitchFlagBtn" class="adm-btn adm-btn-outline" style="font-size:11.5px; padding:6px 6px;">Flag / Hold</button>
                        </div>
                    </div>

                    <!-- Moderator Notes -->
                    <div>
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 6px 0;">Moderator Notes</h4>
                        <textarea id="pitchModNotes" style="width:100%; height:72px; padding:8px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg); color:var(--adm-text); font-size:12px; outline:none; resize:vertical;" placeholder="Add moderation note...">${selectedPitch.notes || ''}</textarea>
                    </div>
                </aside>
            `;
        }

        return `
            <div style="font-size:12px; color:var(--adm-text-muted); margin-bottom:6px;">Home &rsaquo; Pitch Review &rsaquo; <span style="color:var(--adm-text); font-weight:500;">Moderation Command Center</span></div>

            <div style="margin-bottom:20px;">
                <h1 style="font-size:1.5rem; font-weight:700; margin:0 0 4px 0; color:var(--adm-text);">Pitch Moderation</h1>
                <p style="color:var(--adm-text-muted); font-size:0.875rem; margin:0;">Review and audit startup pitch content, decks, compliance metrics, and AI screening flags before investor publication.</p>
            </div>

            <!-- 4-Card KPI Strip -->
            <div class="adm-users-kpis">
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Pending Moderation</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${pendingCount}</div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:11.5px;">
                        <span style="color:var(--adm-text-muted);">SLA: &lt;24h remaining</span>
                        <span style="color:#dc2626; font-weight:600;">${urgentCount} Urgent</span>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Avg. Moderation Speed</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">2.4h</div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:11.5px;">
                        <span style="color:var(--adm-text-muted);">94% within target</span>
                        <span style="color:#15803d; font-weight:600;">↘ -18% vs last week</span>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">AI Pre-Screened Clean</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${cleanCount}</div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:11.5px;">
                        <span style="color:var(--adm-text-muted);">No critical risk flags</span>
                        <span style="color:#15803d; font-weight:600;">↗ Auto-processed</span>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Flagged / Escalated</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${flaggedCount}</div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:11.5px;">
                        <span style="color:var(--adm-text-muted);">Needs compliance sign-off</span>
                        <span style="color:#dc2626; font-weight:600;">${flaggedCount} Duplicate Check</span>
                    </div>
                </div>
            </div>

            <!-- Segment Tabs -->
            <div class="adm-users-tabs" role="tablist">
                <button type="button" class="adm-users-tab ${activeTab === 'all' ? 'active' : ''}" data-pitch-tab="all">All Submissions (${total})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'pending' ? 'active' : ''}" data-pitch-tab="pending">Pending Review (${pendingCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'under_review' ? 'active' : ''}" data-pitch-tab="under_review">Under Review (${underReviewCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'flagged' ? 'active' : ''}" data-pitch-tab="flagged">Flagged (${flaggedCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'approved' ? 'active' : ''}" data-pitch-tab="approved">Approved (${approvedCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'rejected' ? 'active' : ''}" data-pitch-tab="rejected">Rejected / Archival (${rejectedCount})</button>
            </div>

            <!-- Filter & Actions Toolbar -->
            <div class="adm-users-toolbar">
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <select id="pitchFilterSector" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Sector">
                        <option value="All" ${filterSector === 'All' ? 'selected' : ''}>Sector: All</option>
                        <option value="FinTech" ${filterSector === 'FinTech' ? 'selected' : ''}>FinTech</option>
                        <option value="AI/ML" ${filterSector === 'AI/ML' ? 'selected' : ''}>AI/ML</option>
                        <option value="ClimateTech" ${filterSector === 'ClimateTech' ? 'selected' : ''}>ClimateTech</option>
                        <option value="HealthTech" ${filterSector === 'HealthTech' ? 'selected' : ''}>HealthTech</option>
                    </select>
                    <select id="pitchFilterRound" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Round">
                        <option value="All" ${filterRound === 'All' ? 'selected' : ''}>Round: All</option>
                        <option value="Pre-Seed" ${filterRound === 'Pre-Seed' ? 'selected' : ''}>Pre-Seed</option>
                        <option value="Seed" ${filterRound === 'Seed' ? 'selected' : ''}>Seed</option>
                        <option value="Series A" ${filterRound === 'Series A' ? 'selected' : ''}>Series A</option>
                    </select>
                    <select id="pitchFilterRisk" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by AI Risk">
                        <option value="All" ${filterRisk === 'All' ? 'selected' : ''}>AI Risk: All</option>
                        <option value="Clean" ${filterRisk === 'Clean' ? 'selected' : ''}>Passed / Clean</option>
                        <option value="Flagged" ${filterRisk === 'Flagged' ? 'selected' : ''}>Flagged</option>
                    </select>
                    <select id="pitchFilterAssigned" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Assignee">
                        <option value="All" ${filterAssigned === 'All' ? 'selected' : ''}>Assigned: All</option>
                        <option value="Me" ${filterAssigned === 'Me' ? 'selected' : ''}>Assigned: Me</option>
                        <option value="Sarah" ${filterAssigned === 'Sarah' ? 'selected' : ''}>Assigned: Sarah</option>
                    </select>
                    <select id="pitchFilterTimeframe" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Timeframe">
                        <option value="All" ${filterTimeframe === 'All' ? 'selected' : ''}>Timeframe: All</option>
                        <option value="24h" ${filterTimeframe === '24h' ? 'selected' : ''}>Last 24h</option>
                        <option value="7d" ${filterTimeframe === '7d' ? 'selected' : ''}>Last 7 days</option>
                    </select>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <button type="button" id="pitchBulkApproveBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">Bulk Approve</button>
                    <button type="button" id="pitchExportCsvBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">↓ Export CSV</button>
                    <button type="button" id="addPitchBtn" class="adm-btn adm-btn-primary" style="padding:7px 14px; font-size:12.5px;">+ Add Pitch</button>
                </div>
            </div>

            <!-- Pitch Moderation Queue + Click-to-Open Inspector -->
            <div class="adm-users-grid ${selectedPitch ? 'with-profile' : ''}">
                <div class="adm-card" style="overflow-x:auto;">
                    <div style="padding:14px 18px; border-bottom:1px solid var(--adm-border); font-weight:700; font-size:14px; color:var(--adm-text);">Pitch Moderation Queue</div>
                    <table class="adm-table" style="min-width:780px;">
                        <thead>
                            <tr>
                                <th style="width:36px;"><input type="checkbox" id="pitchSelectAll" aria-label="Select all pitches"></th>
                                <th scope="col">Startup</th>
                                <th scope="col">Founder</th>
                                <th scope="col">Submitted &amp; SLA</th>
                                <th scope="col">AI Screening</th>
                                <th scope="col">Status</th>
                                <th scope="col">Visibility</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody>${tbody}</tbody>
                    </table>
                    <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 16px; border-top:1px solid var(--adm-border); font-size:12px; color:var(--adm-text-muted);">
                        <span>Showing 1–${filteredPitches.length} of ${total} submissions | Page 1 of 1</span>
                    </div>
                </div>
                ${inspectorHtml}
            </div>
        `;
    }

    getPlaceholderHtml(moduleName) {
        const title = moduleName.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        return `
            <div style="margin-bottom: 24px;">
                <h1 style="font-size: 1.5rem; font-weight: 600; margin-bottom: 4px;">${title}</h1>
            </div>
            
            <div class="adm-card" style="display: flex; align-items: center; justify-content: center; min-height: 400px; flex-direction: column; text-align: center; padding: 48px;">
                <div style="font-size: 3rem; margin-bottom: 16px; opacity:0.8;">🚧</div>
                <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 8px;">Module in Development</h2>
                <p style="color: var(--adm-text-muted); max-width: 400px; margin-bottom: 24px; line-height:1.5;">
                    The <strong>${title}</strong> module is currently being configured. This space will allow administrators to manage platform data and workflows according to the operating protocol.
                </p>
                <div style="display: flex; gap: 12px;">
                    <button class="adm-btn adm-btn-outline" id="viewSpecBtn">View Implementation Spec</button>
                    <button class="adm-btn adm-btn-primary" id="backToOverviewBtn">Go to Overview</button>
                </div>
            </div>
        `;
    }

    attachVerificationListeners() {
        document.querySelectorAll('tr[data-kyc-id]').forEach(tr => {
            tr.addEventListener('click', () => {
                const clickedId = tr.dataset.kycId;
                this.state.selectedKycId = this.state.selectedKycId === clickedId ? null : clickedId;
                this.renderModule();
            });
            tr.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const clickedId = tr.dataset.kycId;
                    this.state.selectedKycId = this.state.selectedKycId === clickedId ? null : clickedId;
                    this.renderModule();
                }
            });
        });

        const closeBtn = document.getElementById('closeKycPanelBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.state.selectedKycId = null;
                this.renderModule();
            });
        }
        
        const approveBtn = document.getElementById('kycApproveBtn');
        if (approveBtn) {
            approveBtn.addEventListener('click', () => {
                const kyc = this.state.kycQueue.find(k => k.id === this.state.selectedKycId);
                if (kyc) {
                    const targetEmail = kyc.email || (kyc.type === 'Investor' ? 'investor@fundingeasy.in' : 'founder@fundingeasy.in');
                    apiRequest('/api/admin/kyc', {
                        method: 'POST',
                        body: { email: targetEmail, status: 'verified' }
                    }).catch(() => {});
                    this.state.notificationsQueue.forEach(n => {
                        if (n.desc.includes(kyc.name) || n.title.includes(kyc.name)) n.read = true;
                    });
                }
                this.state.kycQueue = this.state.kycQueue.filter(k => k.id !== this.state.selectedKycId);
                this.state.selectedKycId = null;
                this.showToast('Verification approved and synced to backend.', 'success');
                this.renderModule();
            });
        }
        const reqInfoBtn = document.getElementById('kycRequestInfoBtn');
        if (reqInfoBtn) {
            reqInfoBtn.addEventListener('click', () => this.showToast('Requested updated compliance documents.', 'info'));
        }
        const escalateBtn = document.getElementById('kycEscalateBtn');
        if (escalateBtn) {
            escalateBtn.addEventListener('click', () => {
                const kyc = this.state.kycQueue.find(k => k.id === this.state.selectedKycId);
                if (kyc) kyc.status = 'Escalated';
                this.showToast('Verification escalated to senior compliance.', 'warning');
                this.renderModule();
            });
        }
        const rejectBtn = document.getElementById('kycRejectBtn');
        if (rejectBtn) {
            rejectBtn.addEventListener('click', () => {
                const kyc = this.state.kycQueue.find(k => k.id === this.state.selectedKycId);
                if (kyc) {
                    const targetEmail = kyc.email || (kyc.type === 'Investor' ? 'investor@fundingeasy.in' : 'founder@fundingeasy.in');
                    apiRequest('/api/admin/kyc', {
                        method: 'POST',
                        body: { email: targetEmail, status: 'rejected' }
                    }).catch(() => {});
                }
                this.state.kycQueue = this.state.kycQueue.filter(k => k.id !== this.state.selectedKycId);
                this.state.selectedKycId = null;
                this.showToast('Verification rejected and synced to backend.', 'error');
                this.renderModule();
            });
        }
    }

    attachPitchListeners() {
        document.querySelectorAll('tr[data-pitch-id]').forEach(tr => {
            tr.addEventListener('click', () => {
                const clickedId = tr.dataset.pitchId;
                this.state.selectedPitchId = this.state.selectedPitchId === clickedId ? null : clickedId;
                this.renderModule();
            });
            tr.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const clickedId = tr.dataset.pitchId;
                    this.state.selectedPitchId = this.state.selectedPitchId === clickedId ? null : clickedId;
                    this.renderModule();
                }
            });
        });

        document.querySelectorAll('.pitch-more-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.state.selectedPitchId = btn.dataset.openPitch;
                this.renderModule();
            });
        });

        document.querySelectorAll('[data-pitch-tab]').forEach(tab => {
            tab.addEventListener('click', () => {
                this.state.pitchActiveTab = tab.dataset.pitchTab;
                this.state.selectedPitchId = null;
                this.renderModule();
            });
        });

        const closeBtn = document.getElementById('closePitchPanelBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.state.selectedPitchId = null;
                this.renderModule();
            });
        }

        const bindFilter = (id, key) => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('change', (e) => {
                    this.state[key] = e.target.value;
                    this.state.selectedPitchId = null;
                    this.renderModule();
                });
            }
        };
        bindFilter('pitchFilterSector', 'pitchFilterSector');
        bindFilter('pitchFilterRound', 'pitchFilterRound');
        bindFilter('pitchFilterRisk', 'pitchFilterRisk');
        bindFilter('pitchFilterAssigned', 'pitchFilterAssigned');
        bindFilter('pitchFilterTimeframe', 'pitchFilterTimeframe');

        const bulkBtn = document.getElementById('pitchBulkApproveBtn');
        if (bulkBtn) {
            bulkBtn.addEventListener('click', () => {
                const checked = Array.from(document.querySelectorAll('.pitch-row-check:checked')).map(c => c.dataset.checkPitch);
                if (checked.length === 0) {
                    this.showToast('Select one or more pitches first to bulk approve.', 'info');
                    return;
                }
                this.state.pitchQueue.forEach(p => {
                    if (checked.includes(p.id)) {
                        p.status = 'Approved';
                        p.visibility = 'Live';
                    }
                });
                this.showToast(`Approved and published ${checked.length} pitch(es).`, 'success');
                this.renderModule();
            });
        }

        const exportBtn = document.getElementById('pitchExportCsvBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                this.showToast('Pitch moderation queue CSV exported.', 'success');
            });
        }

        const addPitchBtn = document.getElementById('addPitchBtn');
        if (addPitchBtn) {
            addPitchBtn.addEventListener('click', () => {
                const startup = prompt("Enter startup name:");
                if (!startup) return;
                const founder = prompt("Enter founder name:");
                if (!founder) return;
                const sector = prompt("Enter sector (FinTech/AI/ML/ClimateTech/HealthTech):", "FinTech") || "FinTech";
                this.state.pitchQueue.unshift({
                    id: 'p' + (this.state.pitchQueue.length + 1),
                    startup,
                    sector,
                    round: 'Seed',
                    target: '$1.5M',
                    valuation: '$10M',
                    founder,
                    founderBio: 'Founder & CEO',
                    founderEmail: founder.toLowerCase().replace(/\s+/g, '.') + '@startup.io',
                    submitted: 'Just now',
                    sla: '24h left SLA',
                    slaUrgent: false,
                    aiStatus: 'Passed',
                    aiScore: 'AI: 94% Match',
                    aiFlagDetail: '',
                    status: 'Pending Moderation',
                    visibility: 'Internal',
                    assigned: 'Me',
                    deckName: startup.replace(/\s+/g, '_') + '_Deck.pdf',
                    deckPages: '15 pages, verified',
                    modelName: 'Financial_Model.xlsx',
                    capTableName: 'Cap_Table.xlsx',
                    kycVerified: 'Verified',
                    originality: '97% unique (no plagiarism)',
                    notes: 'Added via Admin Console.'
                });
                this.showToast(`${startup} added to moderation queue.`, 'success');
                this.renderModule();
            });
        }

        if (this._pitchVideoTimer) {
            clearInterval(this._pitchVideoTimer);
            this._pitchVideoTimer = null;
        }
        const player = document.getElementById('adminPitchVideoPlayer');
        const playBtn = document.getElementById('adminPitchPlayBtn');
        if (player && playBtn) {
            let playing = false;
            let elapsed = 0;
            const totalSecs = parseInt(player.dataset.duration || '165', 10);
            const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
            const bar = document.getElementById('adminPitchProgressBar');
            const timeEl = document.getElementById('adminPitchTimeLabel');
            const statusEl = document.getElementById('adminPitchVideoStatus');

            const togglePlay = () => {
                playing = !playing;
                playBtn.textContent = playing ? '⏸' : '▶';
                if (statusEl) statusEl.textContent = playing ? 'Playing' : `Paused · ${fmt(totalSecs)}`;
                if (playing) {
                    this._pitchVideoTimer = setInterval(() => {
                        elapsed = elapsed + 1 > totalSecs ? 0 : elapsed + 1;
                        if (bar) bar.style.width = `${Math.min(100, (elapsed / totalSecs) * 100)}%`;
                        if (timeEl) timeEl.textContent = `${fmt(elapsed)} / ${fmt(totalSecs)}`;
                    }, 1000);
                } else if (this._pitchVideoTimer) {
                    clearInterval(this._pitchVideoTimer);
                    this._pitchVideoTimer = null;
                }
            };
            player.addEventListener('click', togglePlay);
        }

        document.querySelectorAll('.pitch-artifact-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const pitch = this.state.pitchQueue.find(p => p.id === this.state.selectedPitchId);
                if (pitch) {
                    const label = btn.dataset.artifact === 'deck' ? pitch.deckName : btn.dataset.artifact === 'model' ? pitch.modelName : pitch.capTableName;
                    this.showToast(`Opening ${label} for ${pitch.startup}...`, 'info');
                }
            });
        });

        const approveBtn = document.getElementById('pitchApproveBtn');
        if (approveBtn) {
            approveBtn.addEventListener('click', () => {
                const pitch = this.state.pitchQueue.find(p => p.id === this.state.selectedPitchId);
                if (pitch) {
                    pitch.status = 'Approved';
                    pitch.visibility = 'Live';
                    this.state.notificationsQueue.forEach(n => {
                        if (n.desc.includes(pitch.startup) || n.title.includes(pitch.startup) || n.desc.includes(pitch.founder) || n.title.includes(pitch.founder)) {
                            n.read = true;
                        }
                    });
                    this.showToast(`${pitch.startup} approved and published to investors.`, 'success');
                    this.state.selectedPitchId = null;
                    this.renderModule();
                }
            });
        }

        const reqInfoBtn = document.getElementById('pitchRequestInfoBtn');
        if (reqInfoBtn) {
            reqInfoBtn.addEventListener('click', () => {
                const pitch = this.state.pitchQueue.find(p => p.id === this.state.selectedPitchId);
                if (pitch) {
                    pitch.status = 'Under Review';
                    this.showToast(`Information request sent to ${pitch.founder} (${pitch.startup}).`, 'info');
                    this.renderModule();
                }
            });
        }

        const escalateBtn = document.getElementById('pitchEscalateBtn');
        if (escalateBtn) {
            escalateBtn.addEventListener('click', () => {
                const pitch = this.state.pitchQueue.find(p => p.id === this.state.selectedPitchId);
                if (pitch) {
                    pitch.status = 'Flagged';
                    this.showToast(`${pitch.startup} escalated to Senior Compliance.`, 'warning');
                    this.renderModule();
                }
            });
        }

        const flagBtn = document.getElementById('pitchFlagBtn');
        if (flagBtn) {
            flagBtn.addEventListener('click', () => {
                const pitch = this.state.pitchQueue.find(p => p.id === this.state.selectedPitchId);
                if (pitch) {
                    pitch.status = 'Flagged';
                    pitch.visibility = 'Internal';
                    this.showToast(`${pitch.startup} placed on hold / flagged.`, 'warning');
                    this.renderModule();
                }
            });
        }

        const notesEl = document.getElementById('pitchModNotes');
        if (notesEl) {
            notesEl.addEventListener('blur', (e) => {
                const pitch = this.state.pitchQueue.find(p => p.id === this.state.selectedPitchId);
                if (pitch) {
                    pitch.notes = e.target.value;
                    this.showToast(`Moderator notes saved for ${pitch.startup}.`, 'success');
                }
            });
        }
    }

    getRiskFlagsHtml() {
        const flags = this.state.riskFlagsQueue || [];
        const activeFlags = flags.filter(r => r.status !== 'Resolved' && r.status !== 'Closed' && r.status !== 'Dismissed');
        const escalatedCount = activeFlags.filter(r => r.status === 'Escalated').length;
        const openOnlyCount = activeFlags.filter(r => r.status === 'Open').length;
        const criticalCount = activeFlags.filter(r => r.severity === 'Critical' || r.severity === 'High').length;
        const resolvedCount = flags.filter(r => r.status === 'Resolved' || r.status === 'Closed' || r.status === 'Dismissed').length;

        const activeTab = this.state.riskActiveTab || 'all';
        const filterStatus = this.state.riskFilterStatus || 'All';
        const filterSeverity = this.state.riskFilterSeverity || 'All';
        const filterAssignee = this.state.riskFilterAssignee || 'All';
        const filterCategory = this.state.riskFilterCategory || 'All';

        const filteredRisks = flags.filter(r => {
            if (activeTab === 'critical' && r.severity !== 'Critical' && r.severity !== 'High') return false;
            if (activeTab === 'disputes' && r.status !== 'Open') return false;
            if (activeTab === 'resolved' && r.status !== 'Resolved' && r.status !== 'Closed' && r.status !== 'Dismissed') return false;
            if (activeTab === 'system' && r.assignee !== 'System') return false;

            if (filterStatus === 'All Open' && (r.status === 'Resolved' || r.status === 'Closed' || r.status === 'Dismissed')) return false;
            if (filterStatus !== 'All' && filterStatus !== 'All Open' && r.status !== filterStatus) return false;
            if (filterSeverity !== 'All' && r.severity !== filterSeverity) return false;
            if (filterAssignee !== 'All' && r.assignee !== filterAssignee) return false;
            if (filterCategory !== 'All' && (r.category || 'General') !== filterCategory) return false;
            return true;
        });

        const getSeverityPill = (sev) => {
            if (sev === 'Critical') return 'background:#dc2626; color:#ffffff;';
            if (sev === 'High') return 'background:#f97316; color:#ffffff;';
            if (sev === 'Medium') return 'background:#fef3c7; color:#b45309; border:1px solid #fde68a;';
            return 'background:#f1f5f9; color:#475569; border:1px solid #e2e8f0;';
        };

        const getActionLabel = (r) => {
            if (r.status === 'Escalated') return 'Investigate';
            if (r.assignee === 'Unassigned') return 'Assign';
            return 'View';
        };

        const tbody = filteredRisks.length === 0
            ? `<tr><td colspan="9" style="text-align:center; padding:48px; color:var(--adm-text-muted);">No matching risk flags found.</td></tr>`
            : filteredRisks.map(r => {
                const isSelected = this.state.selectedRiskId === r.id;
                const rowBg = isSelected ? '#edf5f0' : (r.severity === 'Critical' && r.status !== 'Closed' ? '#fef2f2' : 'transparent');
                return `
                    <tr data-risk-id="${r.id}" tabindex="0" role="row" style="cursor:pointer; background:${rowBg};">
                        <td onclick="event.stopPropagation()"><input type="checkbox" aria-label="Select ${r.caseId || r.id}" ${isSelected ? 'checked' : ''}></td>
                        <td><span style="font-family:monospace; font-weight:700; font-size:12px; color:var(--adm-text);">${r.caseId || r.id}</span></td>
                        <td>
                            <div style="display:flex; align-items:center; gap:9px;">
                                <div style="width:28px; height:28px; border-radius:50%; background:${r.severity === 'Critical' ? '#1c4b3d' : '#d1fae5'}; color:${r.severity === 'Critical' ? '#fff' : '#065f46'}; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:10.5px; flex-shrink:0;">
                                    ${r.entity.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <div style="font-weight:600; color:var(--adm-text); font-size:13px;">${r.entity}</div>
                                    <div style="font-size:11px; color:var(--adm-text-muted);">${r.type}</div>
                                </div>
                            </div>
                        </td>
                        <td style="font-size:12.5px; color:var(--adm-text);">${r.reason}</td>
                        <td><span class="adm-badge" style="${getSeverityPill(r.severity)} text-transform:uppercase; font-size:10px;">${r.severity}</span></td>
                        <td style="font-size:12.5px; font-weight:500; color:var(--adm-text);">${r.status}</td>
                        <td style="font-size:12.5px; color:var(--adm-text-muted);">${r.assignee}</td>
                        <td>
                            <div style="font-size:12px; color:var(--adm-text);">${r.submitted}</div>
                            ${r.sla ? `<div style="font-size:11px; color:#dc2626; font-weight:600;">${r.sla}</div>` : ''}
                        </td>
                        <td onclick="event.stopPropagation()">
                            <div style="display:flex; align-items:center; gap:6px;">
                                <button type="button" class="adm-btn ${isSelected ? 'adm-btn-primary' : 'adm-btn-outline'} risk-open-btn" data-open-risk="${r.id}" style="padding:5px 10px; font-size:11.5px;">${getActionLabel(r)}</button>
                                <button type="button" class="adm-btn adm-btn-outline risk-open-btn" data-open-risk="${r.id}" style="padding:5px 8px; font-size:12px;" aria-label="Details for ${r.caseId || r.id}">···</button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');

        // IMPORTANT: Case Inspector ONLY opens when a row is clicked (selectedRiskId !== null)
        let inspectorHtml = '';
        const selectedRisk = this.state.selectedRiskId ? flags.find(r => r.id === this.state.selectedRiskId) : null;
        if (selectedRisk) {
            const signalsHtml = (selectedRisk.signals || [selectedRisk.reason]).map(s => `
                <div style="font-size:12px; color:var(--adm-text); display:flex; align-items:flex-start; gap:6px;">
                    <span style="color:#d97706;">⚠</span>
                    <span>${s}</span>
                </div>
            `).join('');

            const historyHtml = (selectedRisk.history || []).map(h => `
                <div style="display:flex; gap:10px; font-size:12px;">
                    <span style="color:var(--adm-text-muted); min-width:56px; font-size:11px;">${h.time}</span>
                    <span style="color:var(--adm-text);"><strong>${h.actor}:</strong> ${h.action}</span>
                </div>
            `).join('');

            inspectorHtml = `
                <aside class="adm-card" id="riskCaseInspector" style="padding:20px; display:flex; flex-direction:column; gap:14px;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:1px solid var(--adm-border); padding-bottom:12px; gap:8px;">
                        <div>
                            <div style="display:flex; align-items:center; gap:8px;">
                                <h3 style="font-size:15px; font-weight:700; margin:0; color:var(--adm-text);">Case Inspector · ${selectedRisk.caseId || selectedRisk.id}</h3>
                                <span class="adm-badge" style="${getSeverityPill(selectedRisk.severity)} font-size:10px; text-transform:uppercase;">${selectedRisk.severity}</span>
                            </div>
                            <div style="font-size:12px; color:var(--adm-text-muted); margin-top:3px;">${selectedRisk.entity} (${selectedRisk.type})</div>
                        </div>
                        <button type="button" id="closeRiskPanelBtn" style="border:1px solid var(--adm-border); background:var(--adm-bg); width:28px; height:28px; border-radius:6px; font-size:14px; color:var(--adm-text-muted); cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0;" aria-label="Close case inspector">✕</button>
                    </div>

                    <!-- Entity Risk Profile -->
                    <div style="padding:12px; background:#f8faf9; border:1px solid var(--adm-border); border-radius:8px;">
                        <div style="font-size:11.5px; font-weight:700; color:var(--adm-text); margin-bottom:8px;">Entity Risk Profile</div>
                        <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:8px; font-size:12px;">
                            <div>
                                <div style="font-size:10.5px; color:var(--adm-text-muted);">Fraud Score</div>
                                <div style="font-weight:700; color:var(--adm-text); margin-top:2px;">${selectedRisk.fraudScore || '50 / 100'}</div>
                            </div>
                            <div>
                                <div style="font-size:10.5px; color:var(--adm-text-muted);">Account Status</div>
                                <div style="font-weight:700; color:${selectedRisk.accountStatus === 'Frozen' ? '#dc2626' : '#15803d'}; margin-top:2px;">● ${selectedRisk.accountStatus || 'Active'}</div>
                            </div>
                            <div>
                                <div style="font-size:10.5px; color:var(--adm-text-muted);">Linked Deals</div>
                                <div style="font-weight:700; color:var(--adm-text); margin-top:2px;">${selectedRisk.linkedDeals || '0 deals'}</div>
                            </div>
                        </div>
                    </div>

                    <!-- Triggering Signals & Evidence -->
                    <div>
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 6px 0;">Triggering Signals &amp; Evidence</h4>
                        <div style="display:flex; flex-direction:column; gap:6px;">
                            ${signalsHtml}
                        </div>
                    </div>

                    <!-- Investigation Timeline -->
                    <div style="border-top:1px solid var(--adm-border); padding-top:12px;">
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 6px 0;">Investigation Timeline</h4>
                        <div style="display:flex; flex-direction:column; gap:5px;">
                            ${historyHtml}
                        </div>
                    </div>

                    <!-- Actions -->
                    <div style="border-top:1px solid var(--adm-border); padding-top:12px; display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                        <button type="button" id="riskSuspendBtn" class="adm-btn adm-btn-danger" style="font-size:12px; padding:8px 10px;">Suspend Account</button>
                        <button type="button" id="riskResolveBtn" class="adm-btn adm-btn-outline" style="font-size:12px; padding:8px 10px; color:#15803d; border-color:#bbf7d0;">Clear &amp; Resolve Flag</button>
                        <button type="button" id="riskVerifyBtn" class="adm-btn adm-btn-outline" style="font-size:11.5px; padding:7px 8px;">Request Verification</button>
                        <button type="button" id="riskAuditBtn" class="adm-btn adm-btn-outline" style="font-size:11.5px; padding:7px 8px;">View Audit Log</button>
                    </div>

                    <!-- Compliance Notes -->
                    <div>
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 6px 0;">Compliance Notes</h4>
                        <textarea id="riskResolutionNote" style="width:100%; height:64px; padding:8px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg); color:var(--adm-text); font-size:12px; outline:none; resize:vertical;" placeholder="Enter compliance investigation notes...">${selectedRisk.notes || ''}</textarea>
                    </div>
                </aside>
            `;
        }

        return `
            <div style="font-size:12px; color:var(--adm-text-muted); margin-bottom:6px;">Home &rsaquo; Control &rsaquo; <span style="color:var(--adm-text); font-weight:500;">Risk &amp; Flags</span></div>

            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
                <div>
                    <h1 style="font-size:1.5rem; font-weight:700; margin:0 0 4px 0; color:var(--adm-text);">Risk &amp; Flags</h1>
                    <p style="color:var(--adm-text-muted); font-size:0.875rem; margin:0;">Investigate platform abuse, disputes, fraud signals, and compliance flags.</p>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <button type="button" id="riskExportBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">↓ Export Logs</button>
                    <button type="button" id="riskCreateFlagBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">+ Create Flag</button>
                    <button type="button" id="lockdownToggleBtn" class="adm-btn ${this.state.emergencyLockdown ? 'adm-btn-outline' : 'adm-btn-danger'}" style="padding:7px 14px; font-size:12.5px;">${this.state.emergencyLockdown ? 'Deactivate Lockdown' : 'Activate System Lockdown'}</button>
                </div>
            </div>

            <!-- 4-Card KPI Strip -->
            <div class="adm-users-kpis">
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:6px;">Active Flags</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${activeFlags.length}</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">${escalatedCount} Escalated · ${openOnlyCount} Open</div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:6px;">High / Critical</div>
                    <div style="font-size:1.65rem; font-weight:700; color:#dc2626; line-height:1.1;">${criticalCount}</div>
                    <div style="font-size:11px; color:#dc2626; font-weight:600; margin-top:6px;">SLA: 1h 15m left</div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:6px;">Avg. Resolution Time</div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end;">
                        <div>
                            <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">3.2h</div>
                            <div style="font-size:11px; color:#15803d; font-weight:600; margin-top:6px;">-18% vs last month</div>
                        </div>
                        <svg width="64" height="26" viewBox="0 0 64 26" fill="none" aria-hidden="true"><path d="M2 14 L18 19 L34 11 L48 18 L62 16" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/></svg>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:6px;">Blocked / Suspended Entities</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">4</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">Prevented $1.8M risk</div>
                </div>
            </div>

            <!-- Segment Tabs -->
            <div class="adm-users-tabs" role="tablist">
                <button type="button" class="adm-users-tab ${activeTab === 'all' ? 'active' : ''}" data-risk-tab="all">All Flags (${flags.length})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'critical' ? 'active' : ''}" data-risk-tab="critical">Critical / High (${flags.filter(r => r.severity === 'Critical' || r.severity === 'High').length})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'disputes' ? 'active' : ''}" data-risk-tab="disputes">Open Disputes (${openOnlyCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'resolved' ? 'active' : ''}" data-risk-tab="resolved">Resolved (${resolvedCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'system' ? 'active' : ''}" data-risk-tab="system">System Alerts (${flags.filter(r => r.assignee === 'System').length})</button>
            </div>

            <!-- Filter Toolbar -->
            <div class="adm-users-toolbar">
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <select id="riskStatusSelect" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Status">
                        <option value="All" ${filterStatus === 'All' ? 'selected' : ''}>Status: All</option>
                        <option value="All Open" ${filterStatus === 'All Open' ? 'selected' : ''}>Status: All Open</option>
                        <option value="Escalated" ${filterStatus === 'Escalated' ? 'selected' : ''}>Escalated</option>
                        <option value="Open" ${filterStatus === 'Open' ? 'selected' : ''}>Open</option>
                        <option value="Closed" ${filterStatus === 'Closed' ? 'selected' : ''}>Closed</option>
                    </select>
                    <select id="riskSeveritySelect" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Severity">
                        <option value="All" ${filterSeverity === 'All' ? 'selected' : ''}>Severity: All</option>
                        <option value="Critical" ${filterSeverity === 'Critical' ? 'selected' : ''}>Critical</option>
                        <option value="Medium" ${filterSeverity === 'Medium' ? 'selected' : ''}>Medium</option>
                        <option value="Resolved" ${filterSeverity === 'Resolved' ? 'selected' : ''}>Resolved</option>
                    </select>
                    <select id="riskAssigneeSelect" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Assignee">
                        <option value="All" ${filterAssignee === 'All' ? 'selected' : ''}>Assignee: All</option>
                        <option value="System Admin" ${filterAssignee === 'System Admin' ? 'selected' : ''}>System Admin</option>
                        <option value="Sarah (Compliance)" ${filterAssignee === 'Sarah (Compliance)' ? 'selected' : ''}>Sarah (Compliance)</option>
                        <option value="Unassigned" ${filterAssignee === 'Unassigned' ? 'selected' : ''}>Unassigned</option>
                        <option value="System" ${filterAssignee === 'System' ? 'selected' : ''}>System</option>
                    </select>
                    <select id="riskCategorySelect" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Category">
                        <option value="All" ${filterCategory === 'All' ? 'selected' : ''}>Category: All</option>
                        <option value="Identity Fraud" ${filterCategory === 'Identity Fraud' ? 'selected' : ''}>Identity Fraud</option>
                        <option value="Content Compliance" ${filterCategory === 'Content Compliance' ? 'selected' : ''}>Content Compliance</option>
                        <option value="Access Dispute" ${filterCategory === 'Access Dispute' ? 'selected' : ''}>Access Dispute</option>
                        <option value="Account Security" ${filterCategory === 'Account Security' ? 'selected' : ''}>Account Security</option>
                    </select>
                </div>
            </div>

            <!-- Risk & Flags Queue + Click-to-Open Case Inspector -->
            <div class="adm-users-grid ${selectedRisk ? 'with-profile' : ''}">
                <div class="adm-card" style="overflow-x:auto;">
                    <div style="padding:14px 18px; border-bottom:1px solid var(--adm-border); font-weight:700; font-size:14px; color:var(--adm-text);">Risk &amp; Flags Queue</div>
                    <table class="adm-table" style="min-width:820px;">
                        <thead>
                            <tr>
                                <th style="width:36px;"><input type="checkbox" aria-label="Select all flags"></th>
                                <th scope="col">Case ID</th>
                                <th scope="col">Entity</th>
                                <th scope="col">Category</th>
                                <th scope="col">Severity</th>
                                <th scope="col">Status</th>
                                <th scope="col">Assignee</th>
                                <th scope="col">Reported &amp; SLA</th>
                                <th scope="col">Action</th>
                            </tr>
                        </thead>
                        <tbody>${tbody}</tbody>
                    </table>
                    <div style="padding:12px 16px; border-top:1px solid var(--adm-border); font-size:12px; color:var(--adm-text-muted);">
                        Showing 1–${filteredRisks.length} of ${flags.length} flags · Page 1 of 1
                    </div>
                </div>
                ${inspectorHtml}
            </div>
        `;
    }

    attachRiskFlagsListeners() {
        document.querySelectorAll('tr[data-risk-id]').forEach(tr => {
            tr.addEventListener('click', () => {
                const clickedId = tr.dataset.riskId;
                this.state.selectedRiskId = this.state.selectedRiskId === clickedId ? null : clickedId;
                this.renderModule();
            });
            tr.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const clickedId = tr.dataset.riskId;
                    this.state.selectedRiskId = this.state.selectedRiskId === clickedId ? null : clickedId;
                    this.renderModule();
                }
            });
        });

        document.querySelectorAll('.risk-open-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.state.selectedRiskId = btn.dataset.openRisk;
                this.renderModule();
            });
        });

        document.querySelectorAll('[data-risk-tab]').forEach(tab => {
            tab.addEventListener('click', () => {
                this.state.riskActiveTab = tab.dataset.riskTab;
                this.state.selectedRiskId = null;
                this.renderModule();
            });
        });

        const closeBtn = document.getElementById('closeRiskPanelBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.state.selectedRiskId = null;
                this.renderModule();
            });
        }

        const bindFilter = (id, key) => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('change', (e) => {
                    this.state[key] = e.target.value;
                    this.state.selectedRiskId = null;
                    this.renderModule();
                });
            }
        };
        bindFilter('riskStatusSelect', 'riskFilterStatus');
        bindFilter('riskSeveritySelect', 'riskFilterSeverity');
        bindFilter('riskAssigneeSelect', 'riskFilterAssignee');
        bindFilter('riskCategorySelect', 'riskFilterCategory');

        const exportBtn = document.getElementById('riskExportBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.showToast('Risk & Flags logs exported.', 'success'));
        }
        const createBtn = document.getElementById('riskCreateFlagBtn');
        if (createBtn) {
            createBtn.addEventListener('click', () => {
                const entity = prompt('Enter flagged entity name:');
                if (!entity) return;
                const reason = prompt('Enter flag reason:', 'Compliance review required') || 'Compliance review required';
                this.state.riskFlagsQueue.unshift({
                    id: 'r' + (this.state.riskFlagsQueue.length + 1),
                    caseId: 'FLG-' + (205 + this.state.riskFlagsQueue.length),
                    entity,
                    type: 'Startup',
                    severity: 'Medium',
                    reason,
                    category: 'Content Compliance',
                    status: 'Open',
                    assignee: 'System Admin',
                    submitted: 'Just now',
                    sla: 'SLA: 4h',
                    fraudScore: '55 / 100',
                    accountStatus: 'Active',
                    linkedDeals: '1 active deal',
                    signals: [reason],
                    history: [{ time: 'Just now', actor: 'System Admin', action: 'Manual flag created.' }],
                    notes: ''
                });
                this.showToast(`Flag created for ${entity}.`, 'success');
                this.renderModule();
            });
        }

        const suspendBtn = document.getElementById('riskSuspendBtn');
        if (suspendBtn) {
            suspendBtn.addEventListener('click', () => {
                const risk = this.state.riskFlagsQueue.find(r => r.id === this.state.selectedRiskId);
                if (risk) {
                    risk.accountStatus = 'Frozen';
                    risk.status = 'Escalated';
                    risk.history.push({ time: 'Just now', actor: 'System Admin', action: 'Account suspended / frozen.' });
                    this.showToast(`${risk.entity} account suspended.`, 'warning');
                    this.renderModule();
                }
            });
        }
        const resolveBtn = document.getElementById('riskResolveBtn');
        if (resolveBtn) {
            resolveBtn.addEventListener('click', () => {
                const risk = this.state.riskFlagsQueue.find(r => r.id === this.state.selectedRiskId);
                if (risk) {
                    risk.status = 'Closed';
                    risk.severity = 'Resolved';
                    risk.accountStatus = 'Active';
                    risk.history.push({ time: 'Just now', actor: 'System Admin', action: 'Flag cleared and resolved.' });
                    this.showToast(`${risk.caseId || risk.id} resolved.`, 'success');
                    this.state.selectedRiskId = null;
                    this.renderModule();
                }
            });
        }
        const verifyBtn = document.getElementById('riskVerifyBtn');
        if (verifyBtn) verifyBtn.addEventListener('click', () => this.showToast('Re-verification request sent to entity.', 'info'));
        const auditBtn = document.getElementById('riskAuditBtn');
        if (auditBtn) {
            auditBtn.addEventListener('click', () => {
                this.state.activeModule = 'audit_logs';
                this.state.selectedRiskId = null;
                this.renderModule();
            });
        }
        const notesEl = document.getElementById('riskResolutionNote');
        if (notesEl) {
            notesEl.addEventListener('blur', (e) => {
                const risk = this.state.riskFlagsQueue.find(r => r.id === this.state.selectedRiskId);
                if (risk) {
                    risk.notes = e.target.value;
                    this.showToast(`Compliance notes saved for ${risk.caseId || risk.id}.`, 'success');
                }
            });
        }
    }

    getIntroductionsHtml() {
        const intros = this.state.introductionsQueue || [];
        const total = intros.length;
        const pending = intros.filter(i => i.status === 'Pending Match').length;
        const matched = intros.filter(i => i.status === 'Matched').length;
        const sent = intros.filter(i => i.status === 'Intro Sent').length;
        const accepted = intros.filter(i => i.status === 'Accepted' || i.status === 'Coordination').length;
        const declined = intros.filter(i => i.status === 'Declined' || i.status === 'Expired').length;

        const activeTab = this.state.introActiveTab || 'all';
        const filterStatus = this.state.introFilterStatus || 'All';
        const filterSector = this.state.introFilterSector || 'All';
        const filterTier = this.state.introFilterTier || 'All';
        const filterScore = this.state.introFilterScore || 'All';
        const filterMatchmaker = this.state.introFilterMatchmaker || 'All';

        const filteredIntros = intros.filter(i => {
            if (activeTab === 'pending' && i.status !== 'Pending Match') return false;
            if (activeTab === 'matched' && i.status !== 'Matched') return false;
            if (activeTab === 'sent' && i.status !== 'Intro Sent') return false;
            if (activeTab === 'accepted' && i.status !== 'Accepted' && i.status !== 'Coordination') return false;
            if (activeTab === 'declined' && i.status !== 'Declined' && i.status !== 'Expired') return false;

            if (filterStatus !== 'All' && i.status !== filterStatus) return false;
            if (filterSector !== 'All' && i.startupSector !== filterSector) return false;
            if (filterTier !== 'All' && (i.investorTier || 'Tier 1') !== filterTier) return false;
            if (filterScore === '90+' && i.score < 90) return false;
            if (filterScore === '75+' && i.score < 75) return false;
            if (filterMatchmaker !== 'All' && (i.matchmaker || 'Jane Doe') !== filterMatchmaker) return false;
            return true;
        });

        const getScorePill = (score, label) => {
            if (score >= 90) return `background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;`;
            if (score >= 75) return `background:#fef3c7; color:#b45309; border:1px solid #fde68a;`;
            return `background:#fee2e2; color:#b91c1c; border:1px solid #fecaca;`;
        };

        const getStatusPill = (status) => {
            if (status === 'Pending Match') return 'background:#fef3c7; color:#92400e; border:1px solid #fde68a;';
            if (status === 'Matched') return 'background:#e0f2fe; color:#0369a1; border:1px solid #bae6fd;';
            if (status === 'Intro Sent') return 'background:#ede9fe; color:#5b21b6; border:1px solid #ddd6fe;';
            if (status === 'Accepted' || status === 'Coordination') return 'background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;';
            return 'background:#f1f5f9; color:#475569; border:1px solid #e2e8f0;';
        };

        const getPrimaryActionLabel = (status) => {
            if (status === 'Pending Match' || status === 'Matched') return 'Send Intro';
            if (status === 'Intro Sent') return 'Remind';
            if (status === 'Accepted' || status === 'Coordination') return 'View Meeting';
            return 'Re-match';
        };

        const tbody = filteredIntros.length === 0
            ? `<tr><td colspan="8" style="text-align:center; color:var(--adm-text-muted); padding:48px;">No introductions match the active filters.</td></tr>`
            : filteredIntros.map(i => {
                const isSelected = this.state.selectedIntroId === i.id;
                return `
                    <tr data-intro-id="${i.id}" style="${isSelected ? 'background:#edf5f0;' : ''} cursor:pointer;" tabindex="0" role="row">
                        <td onclick="event.stopPropagation()"><input type="checkbox" class="intro-row-check" data-check-intro="${i.id}" aria-label="Select ${i.id}" ${isSelected ? 'checked' : ''}></td>
                        <td><span style="font-family:monospace; font-weight:700; color:var(--adm-text-muted); font-size:12px;">${i.id}</span></td>
                        <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                                <div style="width:32px; height:32px; border-radius:8px; background:#1c4b3d; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:12px; flex-shrink:0;">
                                    ${i.startup.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <div style="font-weight:600; color:var(--adm-text); font-size:13px;">${i.startup}</div>
                                    <div style="font-size:11px; color:var(--adm-text-muted);">${i.round || 'Seed'} · ${i.fundingAsk} target</div>
                                </div>
                            </div>
                        </td>
                        <td>
                            <div style="font-weight:600; color:var(--adm-text); font-size:13px;">${i.investor}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted);">${i.investorFirm || i.investorType} · ${i.investorRole || i.investorTier || 'Tier 1'}</div>
                        </td>
                        <td>
                            <span class="adm-badge" style="${getScorePill(i.score, i.scoreLabel)} font-size:11px; font-weight:600;">${i.score}% · ${i.scoreLabel || 'Fit'}</span>
                        </td>
                        <td>
                            <span class="adm-badge" style="${getStatusPill(i.status)} text-transform:uppercase; font-size:10px; letter-spacing:0.3px;">${i.status}</span>
                        </td>
                        <td>
                            <div style="font-size:12px; font-weight:600; color:${i.slaUrgent ? '#dc2626' : 'var(--adm-text)'};">${i.sla || i.date}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted);">${i.date}</div>
                        </td>
                        <td onclick="event.stopPropagation()">
                            <div style="display:flex; align-items:center; gap:6px;">
                                <button type="button" class="adm-btn ${isSelected ? 'adm-btn-primary' : 'adm-btn-outline'} intro-quick-btn" data-open-intro="${i.id}" style="padding:5px 10px; font-size:11.5px; white-space:nowrap;">${getPrimaryActionLabel(i.status)}</button>
                                <button type="button" class="adm-btn adm-btn-outline intro-more-btn" data-open-intro="${i.id}" style="padding:5px 8px; font-size:12px;" aria-label="Details for ${i.id}">···</button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');

        // IMPORTANT: Introduction Details inspector ONLY opens when a row is clicked (selectedIntroId !== null)
        let inspectorHtml = '';
        const selectedIntro = this.state.selectedIntroId ? intros.find(i => i.id === this.state.selectedIntroId) : null;
        if (selectedIntro) {
            const sb = selectedIntro.scoreBreakdown || {};
            const historyHtml = (selectedIntro.history || []).map(h => `
                <div style="display:flex; gap:10px; font-size:12px; padding:4px 0;">
                    <span style="color:var(--adm-text-muted); white-space:nowrap; min-width:96px; font-size:11px;">${h.time}</span>
                    <span style="color:var(--adm-text);"><strong>${h.actor}:</strong> ${h.action}</span>
                </div>
            `).join('');

            inspectorHtml = `
                <aside class="adm-card" id="introDetailsInspector" style="padding:20px; display:flex; flex-direction:column; gap:16px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--adm-border); padding-bottom:12px; gap:8px;">
                        <div>
                            <h3 style="font-size:15px; font-weight:700; margin:0; color:var(--adm-text);">Introduction Details · ${selectedIntro.id}</h3>
                            <div style="font-size:11.5px; color:#15803d; font-weight:600; margin-top:2px;">Match Score: ${selectedIntro.score}%</div>
                        </div>
                        <button type="button" id="closeIntroPanelBtn" style="border:1px solid var(--adm-border); background:var(--adm-bg); width:28px; height:28px; border-radius:6px; font-size:14px; color:var(--adm-text-muted); cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0;" aria-label="Close introduction details">✕</button>
                    </div>

                    <!-- Matchup Summary -->
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; padding:12px; background:#f8faf9; border:1px solid var(--adm-border); border-radius:8px;">
                        <div>
                            <div style="font-size:11px; color:var(--adm-text-muted); text-transform:uppercase; font-weight:600; margin-bottom:4px;">Matchup Summary</div>
                            <div style="font-size:13.5px; font-weight:700; color:var(--adm-text);">${selectedIntro.startup}</div>
                            <div style="font-size:11.5px; color:var(--adm-text-muted);">${selectedIntro.founderName || 'Founder'}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted); margin-top:2px;">${selectedIntro.founderRole || selectedIntro.startupSector}</div>
                        </div>
                        <div>
                            <div style="font-size:11px; color:var(--adm-text-muted); text-transform:uppercase; font-weight:600; margin-bottom:4px;">Investor</div>
                            <div style="font-size:13.5px; font-weight:700; color:var(--adm-text);">${selectedIntro.investor}</div>
                            <div style="font-size:11.5px; color:var(--adm-text-muted);">${selectedIntro.investorFirm || selectedIntro.investorType}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted); margin-top:2px;">${selectedIntro.thesis}</div>
                        </div>
                    </div>

                    <!-- Match Rationale Breakdown -->
                    <div>
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 8px 0;">Match Rationale Breakdown (AI &amp; Mandate Match)</h4>
                        <div style="display:flex; flex-direction:column; gap:7px; font-size:12px;">
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Sector Alignment</span><span style="font-weight:600; color:var(--adm-text); text-align:right;">${sb.sector || 'High'}</span></div>
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Stage Fit</span><span style="font-weight:600; color:var(--adm-text); text-align:right;">${sb.stage || 'Exact'}</span></div>
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Geographic Preference</span><span style="font-weight:600; color:var(--adm-text); text-align:right;">${sb.geo || 'Match'}</span></div>
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Past Interaction</span><span style="font-weight:600; color:var(--adm-text); text-align:right;">${sb.past || 'Mandate Fit'}</span></div>
                        </div>
                    </div>

                    <!-- Interaction Timeline -->
                    <div style="border-top:1px solid var(--adm-border); padding-top:12px;">
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 8px 0;">Interaction Timeline</h4>
                        <div style="display:flex; flex-direction:column; gap:4px;">
                            ${historyHtml}
                        </div>
                    </div>

                    <!-- Actions Hub -->
                    <div style="border-top:1px solid var(--adm-border); padding-top:12px;">
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 8px 0;">Actions Hub</h4>
                        <button type="button" id="introSendEmailBtn" class="adm-btn adm-btn-primary" style="width:100%; padding:9px 14px; font-size:13px; margin-bottom:8px;">${selectedIntro.status === 'Accepted' ? 'Bridge to Coordination' : 'Send Introduction Email'}</button>
                        <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:6px;">
                            <button type="button" id="introFeedbackBtn" class="adm-btn adm-btn-outline" style="font-size:11px; padding:6px 6px;">Request Feedback</button>
                            <button type="button" id="introAdjustBtn" class="adm-btn adm-btn-outline" style="font-size:11px; padding:6px 6px;">Adjust Match</button>
                            <button type="button" id="introArchiveBtn" class="adm-btn adm-btn-outline" style="font-size:11px; padding:6px 6px;">Archive Match</button>
                        </div>
                    </div>

                    <!-- Matchmaker Notes -->
                    <div>
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 6px 0;">Matchmaker Notes</h4>
                        <textarea id="introMatchmakerNotes" style="width:100%; height:68px; padding:8px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg); color:var(--adm-text); font-size:12px; outline:none; resize:vertical;" placeholder="Enter matchmaker notes...">${selectedIntro.notes || ''}</textarea>
                    </div>
                </aside>
            `;
        }

        return `
            <div style="font-size:12px; color:var(--adm-text-muted); margin-bottom:6px;">Home &rsaquo; Deal Workflow &rsaquo; <span style="color:var(--adm-text); font-weight:500;">Introduction Management</span></div>

            <div style="margin-bottom:20px;">
                <h1 style="font-size:1.5rem; font-weight:700; margin:0 0 4px 0; color:var(--adm-text);">Introduction Management</h1>
                <p style="color:var(--adm-text-muted); font-size:0.875rem; margin:0;">Coordinate, review, and track warm investor-entrepreneur matches. Facilitate connection requests and SLA timelines.</p>
            </div>

            <!-- 4-Card KPI Strip -->
            <div class="adm-users-kpis">
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Active Match Pipeline</div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:8px;">
                        <div>
                            <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${total}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted); margin-top:4px;">${pending} Pending · ${sent} Sent</div>
                            <div style="font-size:11px; color:#15803d; font-weight:600; margin-top:3px;">↗ +12.5% MoM</div>
                        </div>
                        <svg width="64" height="26" viewBox="0 0 64 26" fill="none" aria-hidden="true"><path d="M2 22 L16 15 L28 18 L44 9 L62 4" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Introduction Success Rate</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">72.4%</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:4px;">Accepted vs Sent matches</div>
                    <div style="font-size:11px; color:#15803d; font-weight:600; margin-top:3px;">↗ +4.2% vs benchmark</div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Avg. Response Time</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">1.8 Days</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:4px;">SLA limit: 3.0 days</div>
                    <div style="font-size:11px; color:#15803d; font-weight:600; margin-top:3px;">↘ -0.6d faster response</div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Total Capital Catalyzed</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">$14.8M</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:4px;">Closed via Introductions LTM</div>
                    <div style="font-size:11px; color:#15803d; font-weight:600; margin-top:3px;">Top sector: FinTech</div>
                </div>
            </div>

            <!-- Segment Tabs -->
            <div class="adm-users-tabs" role="tablist">
                <button type="button" class="adm-users-tab ${activeTab === 'all' ? 'active' : ''}" data-intro-tab="all">All Intros (${total})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'pending' ? 'active' : ''}" data-intro-tab="pending">Pending Match (${pending})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'matched' ? 'active' : ''}" data-intro-tab="matched">Matched (${matched})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'sent' ? 'active' : ''}" data-intro-tab="sent">Intro Sent (${sent})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'accepted' ? 'active' : ''}" data-intro-tab="accepted">Accepted (${accepted})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'declined' ? 'active' : ''}" data-intro-tab="declined">Declined / Paused (${declined})</button>
            </div>

            <!-- Filter & Actions Toolbar -->
            <div class="adm-users-toolbar">
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <select id="introStatusSelect" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Status">
                        <option value="All" ${filterStatus === 'All' ? 'selected' : ''}>Status: All</option>
                        <option value="Pending Match" ${filterStatus === 'Pending Match' ? 'selected' : ''}>Pending Match</option>
                        <option value="Matched" ${filterStatus === 'Matched' ? 'selected' : ''}>Matched</option>
                        <option value="Intro Sent" ${filterStatus === 'Intro Sent' ? 'selected' : ''}>Intro Sent</option>
                        <option value="Accepted" ${filterStatus === 'Accepted' ? 'selected' : ''}>Accepted</option>
                        <option value="Declined" ${filterStatus === 'Declined' ? 'selected' : ''}>Declined</option>
                    </select>
                    <select id="introSectorSelect" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Sector">
                        <option value="All" ${filterSector === 'All' ? 'selected' : ''}>Sector: All</option>
                        <option value="FinTech" ${filterSector === 'FinTech' ? 'selected' : ''}>FinTech</option>
                        <option value="AI/ML" ${filterSector === 'AI/ML' ? 'selected' : ''}>AI/ML</option>
                        <option value="HealthTech" ${filterSector === 'HealthTech' ? 'selected' : ''}>HealthTech</option>
                        <option value="BioTech" ${filterSector === 'BioTech' ? 'selected' : ''}>BioTech</option>
                        <option value="ClimateTech" ${filterSector === 'ClimateTech' ? 'selected' : ''}>ClimateTech</option>
                        <option value="DeepTech" ${filterSector === 'DeepTech' ? 'selected' : ''}>DeepTech</option>
                    </select>
                    <select id="introTierSelect" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Investor Tier">
                        <option value="All" ${filterTier === 'All' ? 'selected' : ''}>Investor Tier: All</option>
                        <option value="Tier 1" ${filterTier === 'Tier 1' ? 'selected' : ''}>Tier 1</option>
                        <option value="Tier 2" ${filterTier === 'Tier 2' ? 'selected' : ''}>Tier 2</option>
                    </select>
                    <select id="introScoreSelect" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Score Range">
                        <option value="All" ${filterScore === 'All' ? 'selected' : ''}>Score Range: All</option>
                        <option value="90+" ${filterScore === '90+' ? 'selected' : ''}>Score: 90%+</option>
                        <option value="75+" ${filterScore === '75+' ? 'selected' : ''}>Score: 75%+</option>
                    </select>
                    <select id="introMatchmakerSelect" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Matchmaker">
                        <option value="All" ${filterMatchmaker === 'All' ? 'selected' : ''}>Matchmaker: All</option>
                        <option value="Jane Doe" ${filterMatchmaker === 'Jane Doe' ? 'selected' : ''}>Jane Doe</option>
                        <option value="Mike Ops" ${filterMatchmaker === 'Mike Ops' ? 'selected' : ''}>Mike Ops</option>
                    </select>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <button type="button" id="batchRemindIntrosBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">↻ Batch Remind</button>
                    <button type="button" id="exportIntrosBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">↓ Export CSV</button>
                    <button type="button" id="createManualMatchBtn" class="adm-btn adm-btn-primary" style="padding:7px 14px; font-size:12.5px;">+ Create Manual Match</button>
                </div>
            </div>

            <!-- Introductions Queue + Click-to-Open Details Inspector -->
            <div class="adm-users-grid ${selectedIntro ? 'with-profile' : ''}">
                <div class="adm-card" style="overflow-x:auto;">
                    <table class="adm-table" style="min-width:820px;">
                        <thead>
                            <tr>
                                <th style="width:36px;"><input type="checkbox" id="introsSelectAll" aria-label="Select all introductions"></th>
                                <th scope="col">Intro ID</th>
                                <th scope="col">Entrepreneur</th>
                                <th scope="col">Investor</th>
                                <th scope="col">Match Score</th>
                                <th scope="col">Status</th>
                                <th scope="col">SLA / Activity</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody>${tbody}</tbody>
                    </table>
                    <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 16px; border-top:1px solid var(--adm-border); font-size:12px; color:var(--adm-text-muted);">
                        <span>Showing 1–${filteredIntros.length} of ${total} introductions</span>
                        <span>Page 1 of 1</span>
                    </div>
                </div>
                ${inspectorHtml}
            </div>
        `;
    }

    attachIntroductionsListeners() {
        document.querySelectorAll('tr[data-intro-id]').forEach(tr => {
            tr.addEventListener('click', () => {
                const clickedId = tr.dataset.introId;
                this.state.selectedIntroId = this.state.selectedIntroId === clickedId ? null : clickedId;
                this.renderModule();
            });
            tr.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const clickedId = tr.dataset.introId;
                    this.state.selectedIntroId = this.state.selectedIntroId === clickedId ? null : clickedId;
                    this.renderModule();
                }
            });
        });

        document.querySelectorAll('.intro-quick-btn, .intro-more-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.state.selectedIntroId = btn.dataset.openIntro;
                this.renderModule();
            });
        });

        document.querySelectorAll('[data-intro-tab]').forEach(tab => {
            tab.addEventListener('click', () => {
                this.state.introActiveTab = tab.dataset.introTab;
                this.state.selectedIntroId = null;
                this.renderModule();
            });
        });

        const closeBtn = document.getElementById('closeIntroPanelBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.state.selectedIntroId = null;
                this.renderModule();
            });
        }

        const bindFilter = (id, key) => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('change', (e) => {
                    this.state[key] = e.target.value;
                    this.state.selectedIntroId = null;
                    this.renderModule();
                });
            }
        };
        bindFilter('introStatusSelect', 'introFilterStatus');
        bindFilter('introSectorSelect', 'introFilterSector');
        bindFilter('introTierSelect', 'introFilterTier');
        bindFilter('introScoreSelect', 'introFilterScore');
        bindFilter('introMatchmakerSelect', 'introFilterMatchmaker');

        const batchRemindBtn = document.getElementById('batchRemindIntrosBtn');
        if (batchRemindBtn) {
            batchRemindBtn.addEventListener('click', () => {
                this.showToast('Batch reminder queued for pending introductions.', 'info');
            });
        }

        const exportBtn = document.getElementById('exportIntrosBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                const csvData = "Intro ID,Entrepreneur,Investor,Score,Status,Date\n" +
                    this.state.introductionsQueue.map(i => `${i.id},${i.startup},${i.investor},${i.score},${i.status},${i.date}`).join("\n");
                const blob = new Blob([csvData], { type: 'text/csv' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'introductions_export.csv';
                a.click();
                window.URL.revokeObjectURL(url);
            });
        }

        const createMatchBtn = document.getElementById('createManualMatchBtn');
        if (createMatchBtn) {
            createMatchBtn.addEventListener('click', () => {
                const startup = prompt('Enter startup name:');
                if (!startup) return;
                const investor = prompt('Enter investor name:');
                if (!investor) return;
                const newId = 'INT-00' + (this.state.introductionsQueue.length + 1);
                this.state.introductionsQueue.unshift({
                    id: newId,
                    startup,
                    round: 'Seed',
                    startupSector: 'FinTech',
                    fundingAsk: '$1.5M',
                    pitchRating: '4.7/5',
                    founderName: 'Founder',
                    founderRole: 'CEO',
                    investor,
                    investorFirm: 'Partner Fund',
                    investorRole: 'Tier 1',
                    investorType: 'VC',
                    investorTier: 'Tier 1',
                    thesis: 'Seed Stage',
                    ticketSize: '$250K - $1M',
                    investorKyc: 'Cleared',
                    status: 'Pending Match',
                    date: 'Created Today',
                    sla: 'Due in 24h',
                    slaUrgent: false,
                    score: 90,
                    scoreLabel: 'Manual Match',
                    matchmaker: 'Jane Doe',
                    scoreBreakdown: { sector: 'High', stage: 'Exact', geo: 'Match', past: 'Manual curation' },
                    history: [{ time: 'Just now', actor: 'System Admin', action: 'Manual match created.' }],
                    notes: 'Created manually via Introduction Management.'
                });
                this.showToast(`Manual match ${newId} created.`, 'success');
                this.renderModule();
            });
        }

        const sendEmailBtn = document.getElementById('introSendEmailBtn');
        if (sendEmailBtn) {
            sendEmailBtn.addEventListener('click', () => {
                const intro = this.state.introductionsQueue.find(i => i.id === this.state.selectedIntroId);
                if (!intro) return;
                if (intro.status === 'Accepted') {
                    intro.status = 'Coordination';
                    intro.history.push({ time: 'Just now', actor: 'System Admin', action: 'Bridged intro to Coordination workspace.' });
                    this.state.coordinationQueue.push({
                        id: 'DD-' + Math.floor(Math.random() * 900 + 100),
                        startup: intro.startup,
                        investor: intro.investor,
                        date: 'Just now',
                        status: 'Doc Vault',
                        docs: { nda: 'Missing', deck: 'Missing', financials: 'Missing', capTable: 'Missing' },
                        history: [{ time: 'Just now', actor: 'System Admin', action: 'Bridged from Introduction case ' + intro.id }]
                    });
                    this.showToast(`${intro.id} bridged to Coordination.`, 'success');
                } else {
                    intro.status = 'Intro Sent';
                    intro.sla = 'Sent just now';
                    intro.slaUrgent = false;
                    intro.history.push({ time: 'Just now', actor: 'System Admin', action: 'Warm introduction email sent.' });
                    this.showToast(`Introduction email sent for ${intro.id}.`, 'success');
                }
                this.renderModule();
            });
        }

        const feedbackBtn = document.getElementById('introFeedbackBtn');
        if (feedbackBtn) {
            feedbackBtn.addEventListener('click', () => {
                const intro = this.state.introductionsQueue.find(i => i.id === this.state.selectedIntroId);
                if (intro) {
                    intro.history.push({ time: 'Just now', actor: 'System Admin', action: 'Requested founder feedback.' });
                    this.showToast(`Feedback request sent to ${intro.startup}.`, 'info');
                    this.renderModule();
                }
            });
        }

        const adjustBtn = document.getElementById('introAdjustBtn');
        if (adjustBtn) {
            adjustBtn.addEventListener('click', () => {
                const intro = this.state.introductionsQueue.find(i => i.id === this.state.selectedIntroId);
                if (intro) {
                    intro.status = 'Matched';
                    intro.history.push({ time: 'Just now', actor: 'System Admin', action: 'Match parameters adjusted.' });
                    this.showToast(`Match updated for ${intro.id}.`, 'success');
                    this.renderModule();
                }
            });
        }

        const archiveBtn = document.getElementById('introArchiveBtn');
        if (archiveBtn) {
            archiveBtn.addEventListener('click', () => {
                const intro = this.state.introductionsQueue.find(i => i.id === this.state.selectedIntroId);
                if (intro) {
                    intro.status = 'Declined';
                    intro.history.push({ time: 'Just now', actor: 'System Admin', action: 'Archived match.' });
                    this.showToast(`${intro.id} archived.`, 'warning');
                    this.state.selectedIntroId = null;
                    this.renderModule();
                }
            });
        }

        const notesEl = document.getElementById('introMatchmakerNotes');
        if (notesEl) {
            notesEl.addEventListener('blur', (e) => {
                const intro = this.state.introductionsQueue.find(i => i.id === this.state.selectedIntroId);
                if (intro) {
                    intro.notes = e.target.value;
                    this.showToast(`Matchmaker notes saved for ${intro.id}.`, 'success');
                }
            });
        }
    }

    getCoordinationHtml() {
        const cases = this.state.coordinationQueue || [];
        const total = cases.length;
        const awaiting = cases.filter(i => i.status === 'Doc Vault').length;
        const diligence = cases.filter(i => i.status === 'Diligence').length;
        const term = cases.filter(i => i.status === 'Term Sheet').length;

        const filterStage = this.state.coordFilterStage || 'All';
        const filterAssignee = this.state.coordFilterAssignee || 'All';
        const filterSla = this.state.coordFilterSla || 'All';

        const filteredCases = cases.filter(c => {
            if (filterStage !== 'All' && c.status !== filterStage) return false;
            if (filterAssignee !== 'All' && (c.assignee || 'Me') !== filterAssignee) return false;
            if (filterSla !== 'All' && (c.slaStatus || 'On Track') !== filterSla) return false;
            return true;
        });

        const calcDocProgress = (docs) => {
            const vals = Object.values(docs || {});
            if (vals.length === 0) return { done: 0, total: 4, pct: 0 };
            const done = vals.filter(v => v === 'Signed' || v === 'Uploaded').length;
            return { done, total: vals.length, pct: Math.round((done / vals.length) * 100) };
        };

        const getStagePill = (status) => {
            if (status === 'Doc Vault') return 'background:#fef3c7; color:#b45309; border:1px solid #fde68a;';
            if (status === 'Diligence') return 'background:#dbeafe; color:#1d4ed8; border:1px solid #bfdbfe;';
            if (status === 'Term Sheet') return 'background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;';
            return 'background:#f1f5f9; color:#475569; border:1px solid #e2e8f0;';
        };

        const tbody = filteredCases.length === 0
            ? `<tr><td colspan="7" style="text-align:center; color:var(--adm-text-muted); padding:48px;">No coordination cases match the active filters.</td></tr>`
            : filteredCases.map(c => {
                const isSelected = this.state.selectedCoordinationId === c.id;
                const prog = calcDocProgress(c.docs);
                return `
                    <tr data-coord-id="${c.id}" style="${isSelected ? 'background:#edf5f0;' : ''} cursor:pointer;" tabindex="0" role="row">
                        <td onclick="event.stopPropagation()"><input type="checkbox" class="coord-row-check" data-check-coord="${c.id}" aria-label="Select ${c.id}" ${isSelected ? 'checked' : ''}></td>
                        <td><span style="font-family:monospace; font-weight:700; color:var(--adm-text-muted); font-size:12px;">${c.id}</span></td>
                        <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                                <div style="width:30px; height:30px; border-radius:50%; background:#1c4b3d; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:11px; flex-shrink:0;">
                                    ${c.startup.slice(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <div style="font-weight:600; color:var(--adm-text); font-size:13px;">${c.startup}</div>
                                    <div style="font-size:11px; color:var(--adm-text-muted);">${c.sector || 'Venture'}</div>
                                </div>
                            </div>
                        </td>
                        <td>
                            <div style="display:flex; align-items:center; gap:8px;">
                                <div style="width:26px; height:26px; border-radius:50%; background:#d1fae5; color:#065f46; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:10px; flex-shrink:0;">
                                    ${c.investor.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <div style="font-weight:600; color:var(--adm-text); font-size:12.5px;">${c.investor}</div>
                                    ${c.investorFirm && c.investorFirm !== c.investor ? `<div style="font-size:11px; color:var(--adm-text-muted);">${c.investorFirm}</div>` : ''}
                                </div>
                            </div>
                        </td>
                        <td><span class="adm-badge" style="${getStagePill(c.status)} text-transform:uppercase; font-size:10px; letter-spacing:0.3px;">${c.status}</span></td>
                        <td>
                            <div style="display:flex; align-items:center; gap:8px;">
                                <div style="width:68px; height:6px; background:#e2e8f0; border-radius:999px; overflow:hidden;">
                                    <div style="width:${prog.pct}%; height:100%; background:#1c4b3d;"></div>
                                </div>
                                <span style="font-size:12px; font-weight:600; color:var(--adm-text);">${prog.pct}%</span>
                            </div>
                        </td>
                        <td style="color:var(--adm-text-muted); font-size:12px; white-space:nowrap;">${c.date}</td>
                    </tr>
                `;
            }).join('');

        // IMPORTANT: Deal Case Inspector ONLY opens when a case row is clicked (selectedCoordinationId !== null)
        let inspectorHtml = '';
        const selectedCase = this.state.selectedCoordinationId ? cases.find(c => c.id === this.state.selectedCoordinationId) : null;
        if (selectedCase) {
            const stages = ['Kickoff', 'Doc Vault', 'Diligence', 'Term Sheet'];
            let currentStageIndex = 0;
            if (selectedCase.status === 'Doc Vault') currentStageIndex = 1;
            if (selectedCase.status === 'Diligence') currentStageIndex = 2;
            if (selectedCase.status === 'Term Sheet') currentStageIndex = 3;

            const prog = calcDocProgress(selectedCase.docs);

            const renderDocRow = (key, label, status) => {
                const isReady = status === 'Signed' || status === 'Uploaded';
                const badgeStyle = status === 'Signed'
                    ? 'background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;'
                    : isReady
                        ? 'background:#dbeafe; color:#1d4ed8; border:1px solid #bfdbfe;'
                        : 'background:#fee2e2; color:#b91c1c; border:1px solid #fecaca;';
                return `
                    <div style="display:flex; justify-content:space-between; align-items:center; padding:9px 0; border-bottom:1px solid var(--adm-border); gap:8px;">
                        <span style="font-size:12.5px; font-weight:500; color:var(--adm-text);">${label}</span>
                        <div style="display:flex; align-items:center; gap:6px;">
                            <span class="adm-badge" style="${badgeStyle} font-size:10.5px;">${status}</span>
                            <button type="button" class="adm-btn adm-btn-outline coord-doc-btn" data-doc-key="${key}" style="padding:3px 9px; font-size:11px;">${isReady ? 'View' : 'Request'}</button>
                        </div>
                    </div>
                `;
            };

            const nextStageLabel = selectedCase.status === 'Term Sheet'
                ? 'Promote to Active Deal'
                : selectedCase.status === 'Diligence'
                    ? 'Advance to Term Sheet'
                    : 'Advance to Diligence';

            inspectorHtml = `
                <aside class="adm-card" id="coordCaseInspector" style="padding:20px; display:flex; flex-direction:column; gap:16px;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:1px solid var(--adm-border); padding-bottom:12px; gap:8px;">
                        <div>
                            <h3 style="font-size:14.5px; font-weight:700; margin:0; color:var(--adm-text);">Deal Case Inspector: ${selectedCase.id} · ${selectedCase.startup} &amp; ${selectedCase.investor}</h3>
                            <div style="display:flex; align-items:center; gap:8px; margin-top:6px;">
                                <span class="adm-badge" style="background:#edf5f0; color:#1c4b3d; border:1px solid #bbf7d0; font-size:10.5px;">${selectedCase.id}</span>
                                <span style="font-size:12px; font-weight:600; color:var(--adm-text);">${selectedCase.startup} &amp; ${selectedCase.investor}</span>
                            </div>
                            <div style="font-size:11.5px; color:var(--adm-text-muted); margin-top:3px;">Status: ${selectedCase.status} · Created: ${selectedCase.date}</div>
                        </div>
                        <button type="button" id="closeCoordPanelBtn" style="border:1px solid var(--adm-border); background:var(--adm-bg); width:28px; height:28px; border-radius:6px; font-size:14px; color:var(--adm-text-muted); cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0;" aria-label="Close case inspector">✕</button>
                    </div>

                    <!-- 4-Step Pipeline Stepper -->
                    <div style="display:flex; justify-content:space-between; align-items:center; position:relative; padding:4px 0;">
                        <div style="position:absolute; top:14px; left:12%; right:12%; height:2px; background:var(--adm-border); z-index:1;"></div>
                        ${stages.map((stage, idx) => `
                            <div style="display:flex; flex-direction:column; align-items:center; position:relative; z-index:2; width:25%;">
                                <div style="width:22px; height:22px; border-radius:50%; background:${idx <= currentStageIndex ? '#1c4b3d' : '#ffffff'}; border:2px solid ${idx <= currentStageIndex ? '#1c4b3d' : 'var(--adm-border)'}; display:flex; align-items:center; justify-content:center; color:#fff; font-size:11px; font-weight:700; margin-bottom:6px;">
                                    ${idx < currentStageIndex ? '✓' : (idx === currentStageIndex ? '●' : '')}
                                </div>
                                <div style="font-size:11px; font-weight:${idx <= currentStageIndex ? '600' : '500'}; color:${idx <= currentStageIndex ? 'var(--adm-text)' : 'var(--adm-text-muted)'}; text-align:center;">${stage}</div>
                            </div>
                        `).join('')}
                    </div>

                    <!-- Stakeholders -->
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                        <div style="background:#f8faf9; padding:10px 12px; border-radius:8px; border:1px solid var(--adm-border);">
                            <div style="font-size:10px; color:var(--adm-text-muted); font-weight:700; text-transform:uppercase; margin-bottom:6px;">Entrepreneur</div>
                            <div style="display:flex; align-items:center; gap:8px;">
                                <div style="width:28px; height:28px; border-radius:50%; background:#1c4b3d; color:#fff; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:700; flex-shrink:0;">${selectedCase.startup.slice(0, 2).toUpperCase()}</div>
                                <div style="min-width:0;">
                                    <div style="font-weight:700; font-size:12.5px; color:var(--adm-text);">${selectedCase.startup}</div>
                                    <div style="font-size:11px; color:var(--adm-text-muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${selectedCase.founderName || 'Founder'}</div>
                                </div>
                            </div>
                        </div>
                        <div style="background:#f8faf9; padding:10px 12px; border-radius:8px; border:1px solid var(--adm-border);">
                            <div style="font-size:10px; color:var(--adm-text-muted); font-weight:700; text-transform:uppercase; margin-bottom:6px;">Investor</div>
                            <div style="display:flex; align-items:center; gap:8px;">
                                <div style="width:28px; height:28px; border-radius:50%; background:#d1fae5; color:#065f46; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:700; flex-shrink:0;">${selectedCase.investor.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}</div>
                                <div style="min-width:0;">
                                    <div style="font-weight:700; font-size:12.5px; color:var(--adm-text);">${selectedCase.investor}</div>
                                    <div style="font-size:11px; color:var(--adm-text-muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${selectedCase.investorFirm || 'Partner'}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Document Checklist -->
                    <div>
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                            <h4 style="font-size:12.5px; font-weight:700; color:var(--adm-text); margin:0;">Document Checklist</h4>
                            <span style="font-size:11.5px; font-weight:600; color:#15803d;">${prog.done}/${prog.total} Uploaded (${prog.pct}%)</span>
                        </div>
                        <div style="width:100%; height:5px; background:#e2e8f0; border-radius:999px; overflow:hidden; margin-bottom:8px;">
                            <div style="width:${prog.pct}%; height:100%; background:#1c4b3d;"></div>
                        </div>
                        <div>
                            ${renderDocRow('nda', 'Non-Disclosure Agreement', selectedCase.docs.nda)}
                            ${renderDocRow('deck', 'Pitch Deck', selectedCase.docs.deck)}
                            ${renderDocRow('financials', 'Financials (3 Yr)', selectedCase.docs.financials)}
                            ${renderDocRow('capTable', 'Cap Table', selectedCase.docs.capTable)}
                        </div>
                    </div>

                    <!-- Actions -->
                    <div style="display:flex; flex-wrap:wrap; gap:8px; padding-top:4px;">
                        <button type="button" id="coordAdvanceBtn" class="adm-btn adm-btn-primary" style="flex:1; padding:8px 12px; font-size:12px; white-space:nowrap;">${nextStageLabel}</button>
                        <button type="button" id="coordReminderBtn" class="adm-btn adm-btn-outline" style="padding:8px 10px; font-size:12px;">Send Reminder</button>
                        <button type="button" id="coordOpenVdrBtn" class="adm-btn adm-btn-outline" style="padding:8px 10px; font-size:12px;">Open VDR</button>
                    </div>
                </aside>
            `;
        }

        return `
            <div style="font-size:12px; color:var(--adm-text-muted); margin-bottom:6px;">Home &rsaquo; Deal Workflow &rsaquo; Deal Coordination${selectedCase ? ` &rsaquo; <span style="color:var(--adm-text); font-weight:500;">${selectedCase.id}</span>` : ''}</div>

            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
                <div>
                    <h1 style="font-size:1.5rem; font-weight:700; margin:0 0 4px 0; color:var(--adm-text);">Deal Coordination</h1>
                    <p style="color:var(--adm-text-muted); font-size:0.875rem; margin:0;">Manage due diligence, document gathering, and term sheets.</p>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <button type="button" id="coordBatchRequestBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">Request Docs (Batch)</button>
                    <button type="button" id="exportCoordBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">↓ Export CSV</button>
                    <button type="button" id="newDealCaseBtn" class="adm-btn adm-btn-primary" style="padding:7px 14px; font-size:12.5px;">+ New Deal Case</button>
                </div>
            </div>

            <!-- 4-Card KPI Strip -->
            <div class="adm-users-kpis">
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Active Cases</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${total}</div>
                    <div style="font-size:11.5px; color:var(--adm-text-muted); margin-top:6px;">Ongoing coordinates</div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Awaiting Docs</div>
                    <div style="font-size:1.65rem; font-weight:700; color:#d97706; line-height:1.1;">${awaiting}</div>
                    <div style="margin-top:6px;"><span class="adm-badge" style="background:#fef3c7; color:#b45309; font-size:10.5px;">${awaiting} pending review</span></div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">In Due Diligence</div>
                    <div style="font-size:1.65rem; font-weight:700; color:#2563eb; line-height:1.1;">${diligence}</div>
                    <div style="margin-top:6px;"><span class="adm-badge" style="background:#dbeafe; color:#1d4ed8; font-size:10.5px;">Active review</span></div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Term Sheet Ready</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${term}</div>
                    <div style="font-size:11.5px; color:var(--adm-text-muted); margin-top:6px;">${term} in pipeline</div>
                </div>
            </div>

            <!-- Deal Coordination Queue + Click-to-Open Inspector -->
            <div class="adm-users-grid ${selectedCase ? 'with-profile' : ''}">
                <div class="adm-card" style="overflow-x:auto;">
                    <div style="padding:14px 18px; border-bottom:1px solid var(--adm-border); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                        <div style="font-weight:700; font-size:14px; color:var(--adm-text);">Deal Coordination Queue</div>
                        <div style="display:flex; flex-wrap:wrap; gap:8px;">
                            <select id="coordFilterStage" style="padding:5px 10px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg); color:var(--adm-text); font-size:12px; outline:none;" aria-label="Filter by Stage">
                                <option value="All" ${filterStage === 'All' ? 'selected' : ''}>Stage: All</option>
                                <option value="Doc Vault" ${filterStage === 'Doc Vault' ? 'selected' : ''}>Doc Vault</option>
                                <option value="Diligence" ${filterStage === 'Diligence' ? 'selected' : ''}>Diligence</option>
                                <option value="Term Sheet" ${filterStage === 'Term Sheet' ? 'selected' : ''}>Term Sheet</option>
                            </select>
                            <select id="coordFilterAssignee" style="padding:5px 10px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg); color:var(--adm-text); font-size:12px; outline:none;" aria-label="Filter by Assignee">
                                <option value="All" ${filterAssignee === 'All' ? 'selected' : ''}>Assignee: All</option>
                                <option value="Me" ${filterAssignee === 'Me' ? 'selected' : ''}>Me</option>
                                <option value="Sarah" ${filterAssignee === 'Sarah' ? 'selected' : ''}>Sarah</option>
                            </select>
                            <select id="coordFilterSla" style="padding:5px 10px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg); color:var(--adm-text); font-size:12px; outline:none;" aria-label="Filter by SLA">
                                <option value="All" ${filterSla === 'All' ? 'selected' : ''}>SLA: All</option>
                                <option value="On Track" ${filterSla === 'On Track' ? 'selected' : ''}>On Track</option>
                                <option value="At Risk" ${filterSla === 'At Risk' ? 'selected' : ''}>At Risk</option>
                            </select>
                        </div>
                    </div>
                    <table class="adm-table" style="min-width:680px;">
                        <thead>
                            <tr>
                                <th style="width:36px;"><input type="checkbox" id="coordSelectAll" aria-label="Select all cases"></th>
                                <th scope="col">Case ID</th>
                                <th scope="col">Entrepreneur</th>
                                <th scope="col">Investor</th>
                                <th scope="col">Stage</th>
                                <th scope="col">Doc Progress</th>
                                <th scope="col">Last Action</th>
                            </tr>
                        </thead>
                        <tbody>${tbody}</tbody>
                    </table>
                    <div style="padding:12px 16px; border-top:1px solid var(--adm-border); font-size:12px; color:var(--adm-text-muted);">
                        Showing ${filteredCases.length} of ${total} Cases
                    </div>
                </div>
                ${inspectorHtml}
            </div>
        `;
    }

    attachCoordinationListeners() {
        document.querySelectorAll('tr[data-coord-id]').forEach(tr => {
            tr.addEventListener('click', () => {
                const clickedId = tr.dataset.coordId;
                this.state.selectedCoordinationId = this.state.selectedCoordinationId === clickedId ? null : clickedId;
                this.renderModule();
            });
            tr.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const clickedId = tr.dataset.coordId;
                    this.state.selectedCoordinationId = this.state.selectedCoordinationId === clickedId ? null : clickedId;
                    this.renderModule();
                }
            });
        });

        const closeBtn = document.getElementById('closeCoordPanelBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.state.selectedCoordinationId = null;
                this.renderModule();
            });
        }

        const bindFilter = (id, key) => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('change', (e) => {
                    this.state[key] = e.target.value;
                    this.state.selectedCoordinationId = null;
                    this.renderModule();
                });
            }
        };
        bindFilter('coordFilterStage', 'coordFilterStage');
        bindFilter('coordFilterAssignee', 'coordFilterAssignee');
        bindFilter('coordFilterSla', 'coordFilterSla');

        const batchBtn = document.getElementById('coordBatchRequestBtn');
        if (batchBtn) {
            batchBtn.addEventListener('click', () => {
                this.showToast('Batch document request sent for pending cases.', 'success');
            });
        }

        const newCaseBtn = document.getElementById('newDealCaseBtn');
        if (newCaseBtn) {
            newCaseBtn.addEventListener('click', () => {
                const startup = prompt('Enter startup name:');
                if (!startup) return;
                const investor = prompt('Enter investor name:');
                if (!investor) return;
                const newId = 'DD-00' + (this.state.coordinationQueue.length + 1);
                this.state.coordinationQueue.unshift({
                    id: newId,
                    startup,
                    sector: 'FinTech',
                    founderName: 'Founder',
                    founderRole: 'CEO',
                    investor,
                    investorFirm: 'Partner Fund',
                    assignee: 'Me',
                    slaStatus: 'On Track',
                    date: 'Just now',
                    status: 'Doc Vault',
                    docs: { nda: 'Signed', deck: 'Uploaded', financials: 'Missing', capTable: 'Missing' },
                    history: [{ time: 'Just now', actor: 'System Admin', action: 'Deal case created.' }]
                });
                this.showToast(`Deal case ${newId} created.`, 'success');
                this.renderModule();
            });
        }

        document.querySelectorAll('.coord-doc-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const cCase = this.state.coordinationQueue.find(i => i.id === this.state.selectedCoordinationId);
                if (!cCase) return;
                const key = btn.dataset.docKey;
                const status = cCase.docs[key];
                if (status === 'Missing') {
                    this.showToast(`Document request sent to ${cCase.startup} for ${key}.`, 'info');
                } else {
                    this.showToast(`Opening ${key} for ${cCase.startup}...`, 'info');
                }
            });
        });

        const advanceBtn = document.getElementById('coordAdvanceBtn');
        if (advanceBtn) {
            advanceBtn.addEventListener('click', () => {
                const cCase = this.state.coordinationQueue.find(i => i.id === this.state.selectedCoordinationId);
                if (!cCase) return;
                if (cCase.status === 'Term Sheet') {
                    this.state.dealsQueue.push({
                        id: 'DL-' + Math.floor(Math.random() * 900 + 100),
                        startup: cCase.startup,
                        targetRaise: 1000000,
                        committed: 0,
                        status: 'Live',
                        date: 'Just now',
                        deadline: 'TBD',
                        minTicket: 10000,
                        commitments: []
                    });
                    this.state.selectedCoordinationId = null;
                    this.showToast(`${cCase.startup} promoted to Active Deals!`, 'success');
                } else {
                    const oldStatus = cCase.status;
                    cCase.status = cCase.status === 'Doc Vault' ? 'Diligence' : 'Term Sheet';
                    cCase.history.push({ time: 'Just now', actor: 'System Admin', action: 'Advanced deal stage to ' + cCase.status });
                    this.showToast(`Deal stage advanced from ${oldStatus} to ${cCase.status}.`, 'success');
                }
                this.renderModule();
            });
        }

        const reminderBtn = document.getElementById('coordReminderBtn');
        if (reminderBtn) {
            reminderBtn.addEventListener('click', () => {
                const cCase = this.state.coordinationQueue.find(i => i.id === this.state.selectedCoordinationId);
                if (cCase) {
                    this.showToast(`SLA reminder sent to ${cCase.startup} & ${cCase.investor}.`, 'info');
                }
            });
        }

        const vdrBtn = document.getElementById('coordOpenVdrBtn');
        if (vdrBtn) {
            vdrBtn.addEventListener('click', () => {
                const cCase = this.state.coordinationQueue.find(i => i.id === this.state.selectedCoordinationId);
                if (cCase) {
                    this.showToast(`Opening secure VDR for ${cCase.id} (${cCase.startup})...`, 'info');
                }
            });
        }

        const exportCoordBtn = document.getElementById('exportCoordBtn');
        if (exportCoordBtn) {
            exportCoordBtn.addEventListener('click', () => {
                const csvData = "Case ID,Entrepreneur,Investor,Stage,Last Action\n" +
                    this.state.coordinationQueue.map(i => `${i.id},${i.startup},${i.investor},${i.status},${i.date}`).join("\n");
                const blob = new Blob([csvData], { type: 'text/csv' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'coordination_export.csv';
                a.click();
                window.URL.revokeObjectURL(url);
            });
        }
    }

    getDealsHtml() {
        const deals = this.state.dealsQueue || [];
        const total = deals.length;
        const liveCount = deals.filter(d => d.status === 'Live').length;
        const closingCount = deals.filter(d => d.status === 'Closing').length;
        const fundedCount = deals.filter(d => d.status === 'Funded').length;
        const totalCommitted = deals.reduce((sum, d) => sum + (d.committed || 0), 0);
        const totalTarget = deals.reduce((sum, d) => sum + (d.targetRaise || 0), 0);
        const overallPct = totalTarget > 0 ? ((totalCommitted / totalTarget) * 100).toFixed(1) : '0.0';

        const activeTab = this.state.dealsActiveTab || 'all';
        const filterStage = this.state.dealsFilterStage || 'All';
        const filterAmount = this.state.dealsFilterAmount || 'All';
        const filterTarget = this.state.dealsFilterTarget || 'All';
        const filterInvestorType = this.state.dealsFilterInvestorType || 'All';

        const filteredDeals = deals.filter(d => {
            if (activeTab === 'syndication' && d.status !== 'Live') return false;
            if (activeTab === 'closing' && d.status !== 'Closing') return false;
            if (activeTab === 'completed' && d.status !== 'Funded') return false;

            if (filterStage !== 'All' && d.status !== filterStage) return false;
            if (filterTarget !== 'All' && (d.round || 'Seed') !== filterTarget) return false;
            if (filterAmount === '<2M' && d.targetRaise >= 2000000) return false;
            if (filterAmount === '2M-4M' && (d.targetRaise < 2000000 || d.targetRaise > 4000000)) return false;
            if (filterAmount === '4M+' && d.targetRaise <= 4000000) return false;
            if (filterInvestorType !== 'All' && !(d.commitments || []).some(c => c.type === filterInvestorType)) return false;
            return true;
        });

        const fmtMillions = (n) => `$${(n / 1000000).toFixed(2)}M`;

        const getDealStatusPill = (d) => {
            const label = d.statusLabel || (d.status === 'Live' ? 'LIVE SYNDICATE' : d.status === 'Closing' ? 'CLOSING DOCS' : 'FUNDED');
            if (label.includes('ESCROW')) return 'background:#ede9fe; color:#5b21b6; border:1px solid #ddd6fe;';
            if (d.status === 'Closing') return 'background:#fef3c7; color:#b45309; border:1px solid #fde68a;';
            if (d.status === 'Funded') return 'background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;';
            return 'background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;';
        };

        const tbody = filteredDeals.length === 0
            ? `<tr><td colspan="5" style="text-align:center; color:var(--adm-text-muted); padding:48px;">No deals match the active filters.</td></tr>`
            : filteredDeals.map(d => {
                const isSelected = this.state.selectedDealId === d.id;
                const pct = d.targetRaise > 0 ? Math.min(100, Math.round((d.committed / d.targetRaise) * 100)) : 0;
                return `
                    <tr data-deal-id="${d.id}" style="${isSelected ? 'background:#edf5f0;' : ''} cursor:pointer;" tabindex="0" role="row">
                        <td onclick="event.stopPropagation()"><input type="checkbox" class="deal-row-check" data-check-deal="${d.id}" aria-label="Select ${d.id}" ${isSelected ? 'checked' : ''}></td>
                        <td>
                            <div style="font-weight:700; color:var(--adm-text); font-size:13px;">${d.id} · ${d.startup}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted);">${d.sector}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted);">${d.round || 'Seed'} · $${d.targetRaise.toLocaleString()}</div>
                        </td>
                        <td>
                            <div style="font-size:12.5px; font-weight:700; color:var(--adm-text); margin-bottom:5px;">${pct}% (${fmtMillions(d.committed)})</div>
                            <div style="width:92px; height:6px; background:#e2e8f0; border-radius:999px; overflow:hidden;">
                                <div style="width:${pct}%; height:100%; background:#1c4b3d;"></div>
                            </div>
                        </td>
                        <td><span class="adm-badge" style="${getDealStatusPill(d)} font-size:10px; letter-spacing:0.3px;">${d.statusLabel || d.status.toUpperCase()}</span></td>
                        <td style="font-size:12px; color:var(--adm-text-muted); white-space:nowrap;">${d.timeLeft || 'Active'}</td>
                    </tr>
                `;
            }).join('');

        // IMPORTANT: Deal Intelligence inspector ONLY opens when a deal row is clicked (selectedDealId !== null)
        let inspectorHtml = '';
        const selectedDeal = this.state.selectedDealId ? deals.find(d => d.id === this.state.selectedDealId) : null;
        if (selectedDeal) {
            const pct = selectedDeal.targetRaise > 0 ? Math.min(100, Math.round((selectedDeal.committed / selectedDeal.targetRaise) * 100)) : 0;
            const stages = ['Identified', 'Due Diligence', 'Term Sheet', 'SPV Created', `Active · ${pct}%`, 'Closing', 'Funded'];
            let activeIdx = 4;
            if (selectedDeal.status === 'Closing') activeIdx = 5;
            if (selectedDeal.status === 'Funded') activeIdx = 6;

            const commitRows = (selectedDeal.commitments || []).length === 0
                ? `<tr><td colspan="5" style="text-align:center; color:var(--adm-text-muted); padding:20px;">No commitments yet.</td></tr>`
                : selectedDeal.commitments.map(c => {
                    const st = c.status || 'Verified / Funded';
                    const stColor = st.includes('Verified') || st.includes('Signed') ? '#15803d' : st.includes('Pending') ? '#b45309' : '#4338ca';
                    return `
                        <tr>
                            <td style="font-weight:600; color:var(--adm-text); font-size:12px;">${c.investor}</td>
                            <td style="font-size:11.5px; color:var(--adm-text-muted);">${c.type || 'Institutional'}</td>
                            <td style="font-weight:700; color:var(--adm-text); font-size:12px;">$${c.amount.toLocaleString()}</td>
                            <td style="font-size:11px; font-weight:600; color:${stColor};">${st}</td>
                            <td style="font-size:11px; color:var(--adm-text-muted); white-space:nowrap;">${c.date}</td>
                        </tr>
                    `;
                }).join('');

            inspectorHtml = `
                <aside class="adm-card" id="dealIntelligenceInspector" style="padding:20px; display:flex; flex-direction:column; gap:16px;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:1px solid var(--adm-border); padding-bottom:12px; gap:8px;">
                        <div>
                            <h3 style="font-size:15px; font-weight:700; margin:0; color:var(--adm-text);">Deal Intelligence: ${selectedDeal.id} · ${selectedDeal.startup}</h3>
                            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:5px;">
                                <span style="font-size:12px; color:var(--adm-text-muted);">${selectedDeal.sector} · ${selectedDeal.round || 'Seed'}</span>
                                <span class="adm-badge" style="${getDealStatusPill(selectedDeal)} font-size:10px;">${selectedDeal.statusLabel || selectedDeal.status.toUpperCase()}</span>
                                <span style="font-size:11.5px; color:var(--adm-text-muted);">Started: ${selectedDeal.date}</span>
                            </div>
                        </div>
                        <button type="button" id="closeDealPanelBtn" style="border:1px solid var(--adm-border); background:var(--adm-bg); width:28px; height:28px; border-radius:6px; font-size:14px; color:var(--adm-text-muted); cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0;" aria-label="Close deal intelligence">✕</button>
                    </div>

                    <!-- Pipeline Stepper -->
                    <div style="display:grid; grid-template-columns:repeat(7, minmax(0, 1fr)); gap:4px; text-align:center; position:relative; padding:4px 0;">
                        ${stages.map((s, idx) => `
                            <div style="display:flex; flex-direction:column; align-items:center; gap:4px;">
                                <div style="width:20px; height:20px; border-radius:50%; background:${idx <= activeIdx ? '#1c4b3d' : '#fff'}; border:2px solid ${idx <= activeIdx ? '#1c4b3d' : 'var(--adm-border)'}; color:#fff; font-size:10px; font-weight:700; display:flex; align-items:center; justify-content:center;">
                                    ${idx < activeIdx ? '✓' : (idx === activeIdx ? '●' : '')}
                                </div>
                                <div style="font-size:9.5px; line-height:1.2; font-weight:${idx <= activeIdx ? '600' : '400'}; color:${idx <= activeIdx ? 'var(--adm-text)' : 'var(--adm-text-muted)'};">${s}</div>
                            </div>
                        `).join('')}
                    </div>

                    <!-- Funding Progress -->
                    <div style="background:#f8faf9; padding:14px; border-radius:8px; border:1px solid var(--adm-border);">
                        <div style="font-size:11.5px; font-weight:700; color:var(--adm-text); margin-bottom:6px;">Funding Progress</div>
                        <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                            <div>
                                <span style="font-size:1.35rem; font-weight:700; color:var(--adm-text);">$${selectedDeal.committed.toLocaleString()}</span>
                                <span style="font-size:12px; color:var(--adm-text-muted);"> committed of $${selectedDeal.targetRaise.toLocaleString()} target</span>
                            </div>
                            <span style="font-size:12px; font-weight:700; color:#15803d;">${pct}% raised</span>
                        </div>
                        <div style="width:100%; height:8px; background:#e2e8f0; border-radius:999px; overflow:hidden;">
                            <div style="width:${pct}%; height:100%; background:#1c4b3d;"></div>
                        </div>
                    </div>

                    <!-- Deal Operations & Key Terms -->
                    <div>
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 8px 0;">Deal Operations &amp; Key Terms</h4>
                        <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; font-size:12px;">
                            <div style="padding:8px 10px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg);">
                                <div style="font-size:10.5px; color:var(--adm-text-muted);">Deadline</div>
                                <div style="font-weight:600; color:var(--adm-text); margin-top:2px;">${selectedDeal.deadline}</div>
                            </div>
                            <div style="padding:8px 10px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg);">
                                <div style="font-size:10.5px; color:var(--adm-text-muted);">Min Ticket</div>
                                <div style="font-weight:600; color:var(--adm-text); margin-top:2px;">$${(selectedDeal.minTicket || 10000).toLocaleString()}</div>
                            </div>
                            <div style="padding:8px 10px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg);">
                                <div style="font-size:10.5px; color:var(--adm-text-muted);">Security Type</div>
                                <div style="font-weight:600; color:var(--adm-text); margin-top:2px;">${selectedDeal.securityType || 'Convertible Note'}</div>
                            </div>
                            <div style="padding:8px 10px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg);">
                                <div style="font-size:10.5px; color:var(--adm-text-muted);">Escrow SPV Entity</div>
                                <div style="font-weight:600; color:var(--adm-text); margin-top:2px;">${selectedDeal.spvEntity || 'FE Venture SPV, LLC'}</div>
                            </div>
                        </div>
                    </div>

                    <!-- Commitment Ledger -->
                    <div>
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 8px 0;">Commitment Ledger</h4>
                        <div style="border:1px solid var(--adm-border); border-radius:8px; overflow-x:auto;">
                            <table class="adm-table" style="min-width:440px;">
                                <thead>
                                    <tr>
                                        <th scope="col">Investor</th>
                                        <th scope="col">Type</th>
                                        <th scope="col">Amount</th>
                                        <th scope="col">Status</th>
                                        <th scope="col">Timestamp</th>
                                    </tr>
                                </thead>
                                <tbody>${commitRows}</tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Action Bar -->
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                        <button type="button" id="dealCallCapitalBtn" class="adm-btn adm-btn-primary" style="padding:8px 12px; font-size:12px;">Call Capital / Drawdown</button>
                        <button type="button" id="dealBroadcastBtn" class="adm-btn adm-btn-outline" style="padding:8px 10px; font-size:12px;">Broadcast Update</button>
                        <button type="button" id="dealCloseEscrowBtn" class="adm-btn adm-btn-outline" style="padding:8px 10px; font-size:12px;">Close &amp; Escrow</button>
                        <button type="button" id="dealViewVdrBtn" class="adm-btn adm-btn-outline" style="padding:8px 10px; font-size:12px;">View VDR</button>
                    </div>
                </aside>
            `;
        }

        return `
            <div style="font-size:12px; color:var(--adm-text-muted); margin-bottom:6px;">Home &rsaquo; Deals &rsaquo; Live Deals${selectedDeal ? ` &rsaquo; <span style="color:var(--adm-text); font-weight:500;">${selectedDeal.id}</span>` : ''}</div>

            <div style="margin-bottom:20px;">
                <h1 style="font-size:1.5rem; font-weight:700; margin:0 0 4px 0; color:var(--adm-text);">Live Deals Command Center</h1>
                <p style="color:var(--adm-text-muted); font-size:0.875rem; margin:0;">Monitor fundraising progress, active capital commitments, SPV syndication, and closing timelines.</p>
            </div>

            <!-- 4-Card KPI Strip -->
            <div class="adm-users-kpis">
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                        <span style="font-size:12px; color:var(--adm-text-muted); font-weight:500;">Total Active Deals</span>
                        <span class="adm-badge" style="background:#dcfce7; color:#15803d; font-size:10px;">+18% MoM</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end;">
                        <div>
                            <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${total}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">${liveCount} Live · ${closingCount} Closing Docs</div>
                        </div>
                        <svg width="64" height="26" viewBox="0 0 64 26" fill="none" aria-hidden="true"><path d="M2 22 L16 14 L28 17 L44 8 L62 4" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:6px;">Total Capital Committed</div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end;">
                        <div>
                            <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${fmtMillions(totalCommitted)}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">Of ${fmtMillions(totalTarget)} target (${overallPct}%)</div>
                        </div>
                        <svg width="64" height="26" viewBox="0 0 64 26" fill="none" aria-hidden="true"><path d="M2 20 L18 16 L32 13 L48 9 L62 5" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:6px;">Avg. Round Velocity</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">26.4 Days</div>
                    <div style="font-size:11px; color:#15803d; font-weight:600; margin-top:6px;">SLA target met · -4.2d faster</div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                        <span style="font-size:12px; color:var(--adm-text-muted); font-weight:500;">Pending Escrow Settled</span>
                        <span class="adm-badge" style="background:#fef3c7; color:#b45309; font-size:10px;">Action needed</span>
                    </div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">$1.24M</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">7 wire transfers pending</div>
                </div>
            </div>

            <!-- Segment Tabs -->
            <div class="adm-users-tabs" role="tablist">
                <button type="button" class="adm-users-tab ${activeTab === 'all' ? 'active' : ''}" data-deal-tab="all">All Live Deals (${total})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'syndication' ? 'active' : ''}" data-deal-tab="syndication">Syndication Phase (${liveCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'closing' ? 'active' : ''}" data-deal-tab="closing">Closing / Escrow (${closingCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'completed' ? 'active' : ''}" data-deal-tab="completed">Completed (${fundedCount})</button>
            </div>

            <!-- Filter & Actions Toolbar -->
            <div class="adm-users-toolbar">
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <select id="dealsFilterStage" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Stage">
                        <option value="All" ${filterStage === 'All' ? 'selected' : ''}>Stage: All</option>
                        <option value="Live" ${filterStage === 'Live' ? 'selected' : ''}>Live Syndicate</option>
                        <option value="Closing" ${filterStage === 'Closing' ? 'selected' : ''}>Closing / Escrow</option>
                        <option value="Funded" ${filterStage === 'Funded' ? 'selected' : ''}>Funded</option>
                    </select>
                    <select id="dealsFilterAmount" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Amount">
                        <option value="All" ${filterAmount === 'All' ? 'selected' : ''}>Amount: All</option>
                        <option value="<2M" ${filterAmount === '<2M' ? 'selected' : ''}>&lt;$2M</option>
                        <option value="2M-4M" ${filterAmount === '2M-4M' ? 'selected' : ''}>$2M–$4M</option>
                        <option value="4M+" ${filterAmount === '4M+' ? 'selected' : ''}>$4M+</option>
                    </select>
                    <select id="dealsFilterTarget" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Round">
                        <option value="All" ${filterTarget === 'All' ? 'selected' : ''}>Round: All</option>
                        <option value="Seed" ${filterTarget === 'Seed' ? 'selected' : ''}>Seed</option>
                        <option value="Series A" ${filterTarget === 'Series A' ? 'selected' : ''}>Series A</option>
                    </select>
                    <select id="dealsFilterInvestorType" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Investor Type">
                        <option value="All" ${filterInvestorType === 'All' ? 'selected' : ''}>Investor Type: All</option>
                        <option value="Institutional" ${filterInvestorType === 'Institutional' ? 'selected' : ''}>Institutional</option>
                        <option value="Family Office" ${filterInvestorType === 'Family Office' ? 'selected' : ''}>Family Office</option>
                        <option value="Angel" ${filterInvestorType === 'Angel' ? 'selected' : ''}>Angel</option>
                    </select>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <button type="button" id="dealsBatchUpdateBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">↻ Batch Investor Update</button>
                    <button type="button" id="exportDealsBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">↓ Export CSV</button>
                    <button type="button" id="launchNewDealBtn" class="adm-btn adm-btn-primary" style="padding:7px 14px; font-size:12.5px;">+ Launch New Deal</button>
                </div>
            </div>

            <!-- Live Deals Queue + Click-to-Open Deal Intelligence Inspector -->
            <div class="adm-users-grid ${selectedDeal ? 'with-profile' : ''}">
                <div class="adm-card" style="overflow-x:auto;">
                    <div style="padding:14px 18px; border-bottom:1px solid var(--adm-border); font-weight:700; font-size:14px; color:var(--adm-text);">Live Deals Queue</div>
                    <table class="adm-table" style="min-width:540px;">
                        <thead>
                            <tr>
                                <th style="width:36px;"><input type="checkbox" id="dealsSelectAll" aria-label="Select all deals"></th>
                                <th scope="col">Deal ID</th>
                                <th scope="col">Target Raise</th>
                                <th scope="col">Status</th>
                                <th scope="col">Time</th>
                            </tr>
                        </thead>
                        <tbody>${tbody}</tbody>
                    </table>
                    <div style="padding:12px 16px; border-top:1px solid var(--adm-border); font-size:12px; color:var(--adm-text-muted);">
                        Showing 1–${filteredDeals.length} of ${total} Active Deals
                    </div>
                </div>
                ${inspectorHtml}
            </div>
        `;
    }

    attachDealsListeners() {
        document.querySelectorAll('tr[data-deal-id]').forEach(tr => {
            tr.addEventListener('click', () => {
                const clickedId = tr.dataset.dealId;
                this.state.selectedDealId = this.state.selectedDealId === clickedId ? null : clickedId;
                this.renderModule();
            });
            tr.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const clickedId = tr.dataset.dealId;
                    this.state.selectedDealId = this.state.selectedDealId === clickedId ? null : clickedId;
                    this.renderModule();
                }
            });
        });

        document.querySelectorAll('[data-deal-tab]').forEach(tab => {
            tab.addEventListener('click', () => {
                this.state.dealsActiveTab = tab.dataset.dealTab;
                this.state.selectedDealId = null;
                this.renderModule();
            });
        });

        const closeBtn = document.getElementById('closeDealPanelBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.state.selectedDealId = null;
                this.renderModule();
            });
        }

        const bindFilter = (id, key) => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('change', (e) => {
                    this.state[key] = e.target.value;
                    this.state.selectedDealId = null;
                    this.renderModule();
                });
            }
        };
        bindFilter('dealsFilterStage', 'dealsFilterStage');
        bindFilter('dealsFilterAmount', 'dealsFilterAmount');
        bindFilter('dealsFilterTarget', 'dealsFilterTarget');
        bindFilter('dealsFilterInvestorType', 'dealsFilterInvestorType');

        const batchBtn = document.getElementById('dealsBatchUpdateBtn');
        if (batchBtn) {
            batchBtn.addEventListener('click', () => {
                this.showToast('Investor syndicate update queued for live deals.', 'info');
            });
        }

        const exportBtn = document.getElementById('exportDealsBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                const csvData = "Deal ID,Startup,Sector,Target Raise,Committed,Status\n" +
                    this.state.dealsQueue.map(d => `${d.id},${d.startup},${d.sector},${d.targetRaise},${d.committed},${d.status}`).join("\n");
                const blob = new Blob([csvData], { type: 'text/csv' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'live_deals_export.csv';
                a.click();
                window.URL.revokeObjectURL(url);
            });
        }

        const launchBtn = document.getElementById('launchNewDealBtn');
        if (launchBtn) {
            launchBtn.addEventListener('click', () => {
                const startup = prompt('Enter startup name:');
                if (!startup) return;
                const newId = 'DL-00' + (this.state.dealsQueue.length + 1);
                this.state.dealsQueue.unshift({
                    id: newId,
                    startup,
                    sector: 'FinTech',
                    round: 'Seed',
                    targetRaise: 2000000,
                    committed: 250000,
                    status: 'Live',
                    statusLabel: 'LIVE SYNDICATE',
                    date: 'Just now',
                    deadline: '30 days remaining',
                    timeLeft: '30d left',
                    minTicket: 10000,
                    securityType: 'SAFE (Post-Money)',
                    spvEntity: `FE ${startup} SPV, LLC`,
                    commitments: []
                });
                this.showToast(`Deal ${newId} (${startup}) launched.`, 'success');
                this.renderModule();
            });
        }

        const callCapBtn = document.getElementById('dealCallCapitalBtn');
        if (callCapBtn) {
            callCapBtn.addEventListener('click', () => {
                const deal = this.state.dealsQueue.find(d => d.id === this.state.selectedDealId);
                if (deal) {
                    this.showToast(`Capital call / drawdown notice triggered for ${deal.id} (${deal.startup}).`, 'success');
                }
            });
        }

        const broadcastBtn = document.getElementById('dealBroadcastBtn');
        if (broadcastBtn) {
            broadcastBtn.addEventListener('click', () => {
                const deal = this.state.dealsQueue.find(d => d.id === this.state.selectedDealId);
                if (deal) {
                    this.showToast(`Update broadcast to ${(deal.commitments || []).length} investor(s) in ${deal.startup}.`, 'info');
                }
            });
        }

        const closeEscrowBtn = document.getElementById('dealCloseEscrowBtn');
        if (closeEscrowBtn) {
            closeEscrowBtn.addEventListener('click', () => {
                const deal = this.state.dealsQueue.find(d => d.id === this.state.selectedDealId);
                if (deal) {
                    deal.status = 'Funded';
                    deal.statusLabel = 'FUNDED';
                    this.showToast(`${deal.id} (${deal.startup}) closed and escrow settlement initiated.`, 'success');
                    this.state.selectedDealId = null;
                    this.renderModule();
                }
            });
        }

        const vdrBtn = document.getElementById('dealViewVdrBtn');
        if (vdrBtn) {
            vdrBtn.addEventListener('click', () => {
                const deal = this.state.dealsQueue.find(d => d.id === this.state.selectedDealId);
                if (deal) {
                    this.showToast(`Opening VDR & Term Sheet for ${deal.id} (${deal.startup})...`, 'info');
                }
            });
        }
    }


    getNotificationsHtml() {
        const queue = this.state.notificationsQueue || [];
        const total = queue.length;
        const unread = queue.filter(n => !n.read).length;
        const urgentCount = queue.filter(n => (n.priority || 'Normal') === 'Urgent' && !n.read).length;
        const normalUnread = Math.max(0, unread - urgentCount);
        const kycAlerts = queue.filter(n => n.type === 'kyc').length;
        const dealUpdates = queue.filter(n => n.type === 'deal').length;
        const slaWarnings = queue.filter(n => n.type === 'sla').length;
        const systemCount = queue.filter(n => n.type === 'system' || n.type === 'pitch').length;

        const activeTab = this.state.notificationsActiveTab || 'all';
        const filterPriority = this.state.notificationsFilterPriority || 'All';
        const filterCat = this.state.notificationsFilterCategory || 'All';
        const filterAssignee = this.state.notificationsFilterAssignee || 'All';
        const filterDate = this.state.notificationsFilterDate || 'This Month';

        const filtered = queue.filter(n => {
            if (activeTab === 'unread' && n.read) return false;
            if (activeTab === 'urgent' && (n.priority || 'Normal') !== 'Urgent') return false;
            if (activeTab === 'kyc' && n.type !== 'kyc') return false;
            if (activeTab === 'deals' && n.type !== 'deal') return false;
            if (activeTab === 'sla' && n.type !== 'sla') return false;
            if (activeTab === 'system' && n.type !== 'system' && n.type !== 'pitch') return false;

            if (filterPriority !== 'All' && (n.priority || 'Normal') !== filterPriority) return false;
            if (filterCat !== 'All' && n.category !== filterCat) return false;
            if (filterAssignee !== 'All' && (n.assignee || 'Unassigned') !== filterAssignee) return false;
            return true;
        });

        const getRowStyle = (n, isSelected) => {
            if (isSelected) return 'background:#edf5f0; border-left:4px solid #1c4b3d;';
            if ((n.priority || 'Normal') === 'Urgent' && n.type === 'kyc') return 'background:#fef2f2; border-left:4px solid #dc2626;';
            if (n.type === 'sla') return 'background:#fffbeb; border-left:4px solid #d97706;';
            if (n.read) return 'background:#ffffff; border-left:4px solid transparent; opacity:0.78;';
            return 'background:#ffffff; border-left:4px solid #1c4b3d;';
        };

        const getBadgeStyle = (n) => {
            if (n.type === 'kyc' && (n.priority || 'Normal') === 'Urgent') return 'background:#fee2e2; color:#b91c1c; border:1px solid #fecaca;';
            if (n.type === 'sla') return 'background:#fef3c7; color:#b45309; border:1px solid #fde68a;';
            if (n.type === 'pitch') return 'background:#dbeafe; color:#1d4ed8; border:1px solid #bfdbfe;';
            return 'background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;';
        };

        const getIconHtml = (n) => {
            if (n.type === 'kyc' && (n.priority || 'Normal') === 'Urgent') return '🛡️';
            if (n.type === 'sla') return '⏱️';
            if (n.type === 'pitch') return '📄';
            if (n.type === 'kyc') return '✅';
            return '📈';
        };

        const getActionButtons = (n) => {
            if (n.type === 'kyc' && !n.read) {
                return `
                    <button type="button" class="adm-btn adm-btn-outline notif-quick-resolve" data-id="${n.id}" style="padding:4px 10px; font-size:11.5px;">Resolve</button>
                    <button type="button" class="adm-btn adm-btn-outline notif-open-btn" data-id="${n.id}" style="padding:4px 10px; font-size:11.5px;">Assign</button>
                `;
            }
            if (n.type === 'sla') {
                return `
                    <button type="button" class="adm-btn adm-btn-outline notif-ping-btn" data-id="${n.id}" style="padding:4px 10px; font-size:11.5px;">Ping Founder</button>
                    <button type="button" class="adm-btn adm-btn-outline notif-open-btn" data-id="${n.id}" style="padding:4px 10px; font-size:11.5px;">View Case</button>
                `;
            }
            return `
                <button type="button" class="adm-btn adm-btn-outline notif-open-btn" data-id="${n.id}" style="padding:4px 10px; font-size:11.5px;">View Record</button>
                <button type="button" class="adm-btn adm-btn-outline notif-mark-read-btn" data-id="${n.id}" style="padding:4px 10px; font-size:11.5px;">${n.read ? 'Unread' : 'Mark Read'}</button>
            `;
        };

        const listRows = filtered.length === 0
            ? `<div style="padding:48px 20px; text-align:center; color:var(--adm-text-muted);">No notifications match the active filters.</div>`
            : filtered.map(n => {
                const isSelected = this.state.selectedNotificationId === n.id;
                const dotColor = (n.priority || 'Normal') === 'Urgent' ? (n.type === 'sla' ? '#d97706' : '#dc2626') : n.read ? '#cbd5e1' : '#16a34a';
                return `
                    <div data-notif-id="${n.id}" style="${getRowStyle(n, isSelected)} padding:14px 16px; border-bottom:1px solid var(--adm-border); display:flex; align-items:flex-start; justify-content:space-between; gap:12px; cursor:pointer;" tabindex="0" role="row">
                        <div style="display:flex; align-items:flex-start; gap:12px; min-width:0; flex:1;">
                            <span style="width:8px; height:8px; border-radius:50%; background:${dotColor}; margin-top:12px; flex-shrink:0;"></span>
                            <div style="width:34px; height:34px; border-radius:50%; background:rgba(28,75,61,0.08); display:flex; align-items:center; justify-content:center; font-size:16px; flex-shrink:0;">
                                ${getIconHtml(n)}
                            </div>
                            <div style="min-width:0; flex:1;">
                                <div style="font-weight:700; font-size:13.5px; color:var(--adm-text); margin-bottom:2px;">${n.title}</div>
                                <div style="font-size:12.5px; color:var(--adm-text-muted); line-height:1.4; margin-bottom:6px;">${n.desc}</div>
                                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; font-size:11px; color:var(--adm-text-muted);">
                                    <span class="adm-badge" style="${getBadgeStyle(n)} text-transform:uppercase; font-size:10px;">${n.category}</span>
                                    <span>· ${n.time}</span>
                                    ${n.assignee ? `<span>· Assignee: ${n.assignee}</span>` : ''}
                                </div>
                            </div>
                        </div>
                        <div onclick="event.stopPropagation()" style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
                            ${getActionButtons(n)}
                        </div>
                    </div>
                `;
            }).join('');

        // IMPORTANT: Alert Details inspector ONLY opens when a notification row is clicked (selectedNotificationId !== null)
        let inspectorHtml = '';
        const selectedNotif = this.state.selectedNotificationId ? queue.find(n => n.id === this.state.selectedNotificationId) : null;
        if (selectedNotif) {
            const disc = selectedNotif.discrepancy || {};
            inspectorHtml = `
                <aside class="adm-card" id="notifDetailsInspector" style="padding:20px; display:flex; flex-direction:column; gap:16px;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:1px solid var(--adm-border); padding-bottom:12px; gap:8px;">
                        <div>
                            <h3 style="font-size:14.5px; font-weight:700; margin:0; color:var(--adm-text);">Alert Details · ${selectedNotif.category}</h3>
                            <div style="font-size:11.5px; font-weight:600; color:${(selectedNotif.priority || 'Normal') === 'Urgent' ? '#dc2626' : '#15803d'}; margin-top:3px;">${selectedNotif.slaLabel || selectedNotif.priority || 'Normal'}</div>
                        </div>
                        <button type="button" id="closeNotifPanelBtn" style="border:1px solid var(--adm-border); background:var(--adm-bg); width:28px; height:28px; border-radius:6px; font-size:14px; color:var(--adm-text-muted); cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0;" aria-label="Close alert details">✕</button>
                    </div>

                    <div>
                        <div style="font-size:14px; font-weight:700; color:var(--adm-text);">${selectedNotif.title}</div>
                        <div style="font-size:12px; color:var(--adm-text-muted); margin-top:2px;">${selectedNotif.entityMeta || selectedNotif.category}</div>
                        <div style="font-size:12.5px; color:var(--adm-text); margin-top:8px; line-height:1.45;">${selectedNotif.desc}</div>
                    </div>

                    <!-- Context & Discrepancy Breakdown -->
                    <div style="border-top:1px solid var(--adm-border); padding-top:12px;">
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 8px 0;">Context &amp; Discrepancy Breakdown</h4>
                        <div style="display:flex; flex-direction:column; gap:6px; font-size:12px;">
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Submitted Record</span><span style="font-weight:600; color:var(--adm-text); text-align:right;">${disc.submitted || 'Verified'}</span></div>
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Registry Records</span><span style="font-weight:600; color:var(--adm-text); text-align:right;">${disc.registry || 'Matched'}</span></div>
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">AML / Sanctions</span><span style="font-weight:600; color:#15803d; text-align:right;">${disc.aml || 'Cleared'}</span></div>
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">PEP Checklist</span><span style="font-weight:600; color:#15803d; text-align:right;">${disc.pep || 'Cleared'}</span></div>
                        </div>
                    </div>

                    <!-- SLA & Assignment -->
                    <div style="border-top:1px solid var(--adm-border); padding-top:12px;">
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 8px 0;">SLA &amp; Assignment</h4>
                        <div style="display:flex; flex-direction:column; gap:5px; font-size:12px;">
                            <div style="display:flex; justify-content:space-between;"><span style="color:var(--adm-text-muted);">Triggered</span><span style="font-weight:600;">${selectedNotif.triggered || selectedNotif.time}</span></div>
                            <div style="display:flex; justify-content:space-between;"><span style="color:var(--adm-text-muted);">Deadline</span><span style="font-weight:600;">${selectedNotif.deadline || 'Standard SLA'}</span></div>
                            <div style="display:flex; justify-content:space-between;"><span style="color:var(--adm-text-muted);">Current Assignee</span><span style="font-weight:600;">${selectedNotif.assignee || 'Unassigned'}</span></div>
                        </div>
                    </div>

                    <!-- Action Hub -->
                    <div style="border-top:1px solid var(--adm-border); padding-top:12px;">
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 8px 0;">Action Hub</h4>
                        <button type="button" id="notifResolveBtn" class="adm-btn adm-btn-primary" style="width:100%; padding:9px 14px; font-size:13px; margin-bottom:8px;">Resolve Escalation</button>
                        <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:6px;">
                            <button type="button" id="notifReassignBtn" class="adm-btn adm-btn-outline" style="font-size:11px; padding:6px 4px;">Reassign</button>
                            <button type="button" id="notifRequestDocBtn" class="adm-btn adm-btn-outline" style="font-size:11px; padding:6px 4px;">Request Doc</button>
                            <button type="button" id="notifSnoozeBtn" class="adm-btn adm-btn-outline" style="font-size:11px; padding:6px 4px;">Snooze 4h</button>
                        </div>
                    </div>

                    <!-- Activity Notes Log -->
                    <div style="border-top:1px solid var(--adm-border); padding-top:12px;">
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 6px 0;">Activity Notes Log</h4>
                        <div style="font-size:12px; color:var(--adm-text-muted); line-height:1.45; background:#f8faf9; padding:10px; border-radius:6px; border:1px solid var(--adm-border);">
                            ${selectedNotif.activityNote || 'No activity notes logged yet.'}
                        </div>
                    </div>
                </aside>
            `;
        }

        return `
            <div style="font-size:12px; color:var(--adm-text-muted); margin-bottom:6px;">Home &rsaquo; Control &rsaquo; <span style="color:var(--adm-text); font-weight:500;">Notification Center</span></div>

            <div style="margin-bottom:20px;">
                <h1 style="font-size:1.5rem; font-weight:700; margin:0 0 4px 0; color:var(--adm-text);">Notification Center</h1>
                <p style="color:var(--adm-text-muted); font-size:0.875rem; margin:0;">Monitor, assign, and resolve platform alerts, KYC escalations, deal milestones, and SLA warnings.</p>
            </div>

            <!-- 4-Card KPI Strip -->
            <div class="adm-users-kpis">
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                        <span style="font-size:12px; color:var(--adm-text-muted); font-weight:500;">Total Unresolved Alerts</span>
                        <span style="font-size:11px; color:var(--adm-text-muted);">Avg resolution: 1.8h</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end;">
                        <div>
                            <div style="font-size:1.65rem; font-weight:700; color:#dc2626; line-height:1.1;">${unread}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">${urgentCount} Urgent · ${normalUnread} Normal</div>
                        </div>
                        <svg width="64" height="26" viewBox="0 0 64 26" fill="none" aria-hidden="true"><path d="M2 20 L18 16 L32 19 L46 8 L62 15" stroke="#dc2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                        <span style="font-size:12px; color:var(--adm-text-muted); font-weight:500;">KYC Escalations</span>
                        <span class="adm-badge" style="background:#fef3c7; color:#b45309; font-size:10px;">1 overdue</span>
                    </div>
                    <div style="font-size:1.65rem; font-weight:700; color:#dc2626; line-height:1.1;">${kycAlerts}</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">Requires compliance review</div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                        <span style="font-size:12px; color:var(--adm-text-muted); font-weight:500;">SLA &amp; Deal Warnings</span>
                        <span class="adm-badge" style="background:#fef3c7; color:#b45309; font-size:10px;">Action needed</span>
                    </div>
                    <div style="font-size:1.65rem; font-weight:700; color:#d97706; line-height:1.1;">${slaWarnings}</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">Case DD-001 pending 3 days</div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:6px;">Deal Milestones &amp; Updates</div>
                    <div style="font-size:1.65rem; font-weight:700; color:#15803d; line-height:1.1;">${dealUpdates}</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">Capital milestones &amp; round closings</div>
                </div>
            </div>

            <!-- Segment Tabs -->
            <div class="adm-users-tabs" role="tablist">
                <button type="button" class="adm-users-tab ${activeTab === 'all' ? 'active' : ''}" data-notif-tab="all">All Notifications (${total})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'unread' ? 'active' : ''}" data-notif-tab="unread">Unread (${unread})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'urgent' ? 'active' : ''}" data-notif-tab="urgent">Urgent / High Risk (${queue.filter(n => n.priority === 'Urgent').length})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'kyc' ? 'active' : ''}" data-notif-tab="kyc">KYC Alerts (${kycAlerts})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'deals' ? 'active' : ''}" data-notif-tab="deals">Deal Milestones (${dealUpdates})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'sla' ? 'active' : ''}" data-notif-tab="sla">SLA Warnings (${slaWarnings})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'system' ? 'active' : ''}" data-notif-tab="system">System &amp; Audit (${systemCount})</button>
            </div>

            <!-- Filter & Actions Toolbar -->
            <div class="adm-users-toolbar">
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <select id="notif-filter-priority" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Priority">
                        <option value="All" ${filterPriority === 'All' ? 'selected' : ''}>Priority: All</option>
                        <option value="Urgent" ${filterPriority === 'Urgent' ? 'selected' : ''}>Urgent</option>
                        <option value="Normal" ${filterPriority === 'Normal' ? 'selected' : ''}>Normal</option>
                    </select>
                    <select id="notif-filter-category" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Category">
                        <option value="All" ${filterCat === 'All' ? 'selected' : ''}>Category: All</option>
                        <option value="KYC Alert" ${filterCat === 'KYC Alert' ? 'selected' : ''}>KYC Alert</option>
                        <option value="SLA Warning" ${filterCat === 'SLA Warning' ? 'selected' : ''}>SLA Warning</option>
                        <option value="Deal Update" ${filterCat === 'Deal Update' ? 'selected' : ''}>Deal Update</option>
                        <option value="Pitch Review" ${filterCat === 'Pitch Review' ? 'selected' : ''}>Pitch Review</option>
                    </select>
                    <select id="notif-filter-assignee" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Assignee">
                        <option value="All" ${filterAssignee === 'All' ? 'selected' : ''}>Assignee: All</option>
                        <option value="Sarah (Compliance)" ${filterAssignee === 'Sarah (Compliance)' ? 'selected' : ''}>Sarah (Compliance)</option>
                        <option value="Mike (Ops)" ${filterAssignee === 'Mike (Ops)' ? 'selected' : ''}>Mike (Ops)</option>
                        <option value="Jane Doe" ${filterAssignee === 'Jane Doe' ? 'selected' : ''}>Jane Doe</option>
                    </select>
                    <select id="notif-filter-date" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Date">
                        ${['Today', 'This Week', 'This Month'].map(o => `<option value="${o}" ${filterDate === o ? 'selected' : ''}>Date: ${o}</option>`).join('')}
                    </select>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <button type="button" id="notifBulkActionsBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">Bulk Actions ▾</button>
                    <button type="button" id="notif-mark-all-read" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">✓ Mark All Read</button>
                    <button type="button" id="notifSettingsBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">⚙ Notification Settings</button>
                </div>
            </div>

            <!-- Notification Feed + Click-to-Open Alert Details Inspector -->
            <div class="adm-users-grid ${selectedNotif ? 'with-profile' : ''}">
                <div class="adm-card" style="overflow:hidden;">
                    <div id="notif-list">${listRows}</div>
                    <div style="padding:12px 16px; border-top:1px solid var(--adm-border); font-size:12px; color:var(--adm-text-muted);">
                        Showing 1–${filtered.length} of ${total} notifications
                    </div>
                </div>
                ${inspectorHtml}
            </div>
        `;
    }

    attachNotificationsListeners() {
        document.querySelectorAll('[data-notif-id]').forEach(row => {
            row.addEventListener('click', () => {
                const clickedId = row.dataset.notifId;
                this.state.selectedNotificationId = this.state.selectedNotificationId === clickedId ? null : clickedId;
                this.renderModule();
            });
            row.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const clickedId = row.dataset.notifId;
                    this.state.selectedNotificationId = this.state.selectedNotificationId === clickedId ? null : clickedId;
                    this.renderModule();
                }
            });
        });

        document.querySelectorAll('.notif-open-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.state.selectedNotificationId = btn.dataset.id;
                this.renderModule();
            });
        });

        document.querySelectorAll('.notif-quick-resolve').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const notif = this.state.notificationsQueue.find(n => n.id === btn.dataset.id);
                if (notif) {
                    notif.read = true;
                    notif.slaLabel = 'Resolved';
                    this.showToast(`Resolved: ${notif.title}`, 'success');
                    this.renderModule();
                }
            });
        });

        document.querySelectorAll('.notif-ping-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.showToast('Reminder ping sent to founder.', 'info');
            });
        });

        document.querySelectorAll('.notif-mark-read-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const notif = this.state.notificationsQueue.find(n => n.id === btn.dataset.id);
                if (notif) {
                    notif.read = !notif.read;
                    this.renderModule();
                }
            });
        });

        document.querySelectorAll('[data-notif-tab]').forEach(tab => {
            tab.addEventListener('click', () => {
                this.state.notificationsActiveTab = tab.dataset.notifTab;
                this.state.selectedNotificationId = null;
                this.renderModule();
            });
        });

        const closeBtn = document.getElementById('closeNotifPanelBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.state.selectedNotificationId = null;
                this.renderModule();
            });
        }

        const bindFilter = (id, key) => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('change', (e) => {
                    this.state[key] = e.target.value;
                    this.state.selectedNotificationId = null;
                    this.renderModule();
                });
            }
        };
        bindFilter('notif-filter-priority', 'notificationsFilterPriority');
        bindFilter('notif-filter-category', 'notificationsFilterCategory');
        bindFilter('notif-filter-assignee', 'notificationsFilterAssignee');
        bindFilter('notif-filter-date', 'notificationsFilterDate');

        const markAllBtn = document.getElementById('notif-mark-all-read');
        if (markAllBtn) {
            markAllBtn.addEventListener('click', () => {
                this.state.notificationsQueue.forEach(n => { n.read = true; });
                this.showToast('All notifications marked as read.', 'success');
                this.renderModule();
            });
        }

        const bulkBtn = document.getElementById('notifBulkActionsBtn');
        if (bulkBtn) bulkBtn.addEventListener('click', () => this.showToast('Bulk notification actions ready.', 'info'));
        const settingsBtn = document.getElementById('notifSettingsBtn');
        if (settingsBtn) settingsBtn.addEventListener('click', () => this.showToast('Notification routing preferences opened.', 'info'));

        const resolveBtn = document.getElementById('notifResolveBtn');
        if (resolveBtn) {
            resolveBtn.addEventListener('click', () => {
                const notif = this.state.notificationsQueue.find(n => n.id === this.state.selectedNotificationId);
                if (notif) {
                    notif.read = true;
                    notif.slaLabel = 'Resolved';
                    this.showToast(`Escalation resolved for ${notif.title}.`, 'success');
                    this.state.selectedNotificationId = null;
                    this.renderModule();
                }
            });
        }
        const reassignBtn = document.getElementById('notifReassignBtn');
        if (reassignBtn) {
            reassignBtn.addEventListener('click', () => {
                const notif = this.state.notificationsQueue.find(n => n.id === this.state.selectedNotificationId);
                if (notif) {
                    notif.assignee = notif.assignee === 'Jane Doe' ? 'Sarah (Compliance)' : 'Jane Doe';
                    this.showToast(`Reassigned to ${notif.assignee}.`, 'info');
                    this.renderModule();
                }
            });
        }
        const reqDocBtn = document.getElementById('notifRequestDocBtn');
        if (reqDocBtn) reqDocBtn.addEventListener('click', () => this.showToast('Document verification request dispatched.', 'info'));
        const snoozeBtn = document.getElementById('notifSnoozeBtn');
        if (snoozeBtn) snoozeBtn.addEventListener('click', () => this.showToast('Alert snoozed for 4 hours.', 'info'));
    }


    getAnalyticsHtml() {
        const introductions = this.state.introductionsQueue || [];
        const deals = this.state.dealsQueue || [];
        const users = this.state.usersQueue || [];
        const riskFlags = this.state.riskFlagsQueue || [];

        const timeframe = this.state.analyticsTimeframe || 'month';
        const filterSector = this.state.analyticsFilterSector || 'All';
        const filterTier = this.state.analyticsFilterTier || 'All';

        const filteredDeals = deals.filter(d => filterSector === 'All' || d.sector === filterSector);
        const totalIntroductions = introductions.length;
        const convertedStatuses = ['Accepted', 'Coordination', 'Coordinated', 'Funded', 'Live'];
        const convertedCount = introductions.filter(i => convertedStatuses.includes(i.status)).length;
        const conversionRate = totalIntroductions > 0 ? ((convertedCount / totalIntroductions) * 100).toFixed(1) : '24.6';

        const liveCount = filteredDeals.filter(d => d.status === 'Live').length;
        const closingCount = filteredDeals.filter(d => d.status === 'Closing').length;
        const activeDeals = filteredDeals.length;
        const totalAUM = filteredDeals.reduce((sum, d) => sum + (parseFloat(d.committed ?? d.committedAmount) || 0), 0);
        const formatMillions = (val) => `$${(val / 1000000).toFixed(2)}M`;

        const foundersCount = users.filter(u => u.role === 'Entrepreneur').length;
        const investorsCount = users.filter(u => u.role === 'Investor').length;
        const openFlagsCount = riskFlags.filter(r => r.status !== 'Resolved' && r.status !== 'Dismissed').length;

        // Pipeline Conversion Funnel (LTM)
        const funnelStages = [
            { label: 'Sourced / Discovery', count: 342, pct: '100%', drop: '', width: 100 },
            { label: 'Match & Introduction', count: Math.max(142, totalIntroductions), pct: '41.5%', drop: '-58.5%', width: 62 },
            { label: 'Active Due Diligence', count: 34, pct: '23.9%', drop: '', width: 34 },
            { label: 'Term Sheet & Coordination', count: 12, pct: '35.3%', drop: '', width: 22 },
            { label: 'Closed / Funded', count: Math.max(4, deals.filter(d => d.status === 'Funded').length), pct: '1.17%', drop: '', width: 12 }
        ];

        const funnelHtml = funnelStages.map(f => `
            <div style="display:grid; grid-template-columns:150px 1fr 56px; align-items:center; gap:10px; margin-bottom:10px;">
                <span style="font-size:12px; font-weight:500; color:var(--adm-text);">${f.label}</span>
                <div style="height:26px; background:#f1f5f9; border-radius:6px; display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden;">
                    <div style="width:${f.width}%; height:100%; background:#1c4b3d; border-radius:6px; display:flex; align-items:center; justify-content:center; color:#fff; font-size:11.5px; font-weight:600;">
                        ${f.count} Deals
                    </div>
                    ${f.drop ? `<span style="position:absolute; right:10px; font-size:11px; font-weight:600; color:#dc2626;">${f.drop}</span>` : ''}
                </div>
                <span style="font-size:12px; font-weight:700; color:var(--adm-text); text-align:right;">${f.pct}</span>
            </div>
        `).join('');

        // Deal Distribution by Sector & Stage
        const sectorData = [
            { name: 'FinTech', amount: '$6.67M', pct: '+45%', color: '#1c4b3d', share: 45 },
            { name: 'SaaS', amount: '$4.45M', pct: '+20%', color: '#2b6b56', share: 25 },
            { name: 'DeepTech / AI', amount: '$2.22M', pct: '+15%', color: '#4c9a7d', share: 15 },
            { name: 'HealthTech', amount: '$1.04M', pct: '+7%', color: '#b48a4e', share: 9 },
            { name: 'ClimateTech', amount: '$0.44M', pct: '+3%', color: '#d4b46a', share: 6 }
        ];
        let cum = 0;
        const conicStops = sectorData.map(s => {
            const start = cum;
            cum += s.share;
            return `${s.color} ${start}% ${cum}%`;
        }).join(', ');

        const stageData = [
            { label: 'Seed', pct: 48 },
            { label: 'Pre-Seed', pct: 22 },
            { label: 'Series A', pct: 30 }
        ];

        // Top Investors Leaderboard (Clickable -> opens #analyticsInvestorInspector)
        const investorsList = [
            { id: 'inv-1', name: 'Smith Ventures', deals: 4, committed: '$2.4M', tier: 'Tier 1', lead: 'John Smith', focus: 'FinTech SaaS & B2B Infrastructure', location: 'New York, US', kyc: 'Cleared', vdrs: '5 Active VDRs', checkSize: '$500K – $2.0M' },
            { id: 'inv-2', name: 'Sarah Lee / Capital VC', deals: 3, committed: '$1.5M', tier: 'Institutional', lead: 'Sarah Lee', focus: 'Enterprise AI/ML & Seed', location: 'San Francisco, US', kyc: 'Cleared', vdrs: '8 Active VDRs', checkSize: '$500K – $1.5M' },
            { id: 'inv-3', name: 'Global Ventures', deals: 3, committed: '$1.2M', tier: 'Fund IV', lead: 'Managing Partner', focus: 'BioTech & Cross-Border', location: 'London, UK', kyc: 'Cleared', vdrs: '6 Active VDRs', checkSize: '$1.0M – $5.0M' },
            { id: 'inv-4', name: 'Peak Ventures', deals: 2, committed: '$1.0M', tier: 'Institutional', lead: 'Rohan Kapoor', focus: 'HealthTech & SaaS', location: 'Bengaluru, IN', kyc: 'Cleared', vdrs: '4 Active VDRs', checkSize: '$250K – $1.0M' },
            { id: 'inv-5', name: 'Angel Syndicate', deals: 2, committed: '$0.6M', tier: 'Syndicate', lead: 'Syndicate Lead', focus: 'ClimateTech & Pre-Seed', location: 'Mumbai, IN', kyc: 'Cleared', vdrs: '3 Active VDRs', checkSize: '$50K – $250K' }
        ].filter(inv => filterTier === 'All' || inv.tier === filterTier);

        const selectedInv = this.state.selectedAnalyticsInvestorId
            ? investorsList.find(inv => inv.id === this.state.selectedAnalyticsInvestorId)
            : null;

        const investorRowsHtml = investorsList.map((inv, idx) => {
            const isSelected = this.state.selectedAnalyticsInvestorId === inv.id;
            const badgeStyle = inv.tier === 'Tier 1'
                ? 'background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;'
                : inv.tier === 'Syndicate'
                    ? 'background:#fef3c7; color:#b45309; border:1px solid #fde68a;'
                    : 'background:#dbeafe; color:#1d4ed8; border:1px solid #bfdbfe;';
            return `
                <div data-analytics-investor="${inv.id}" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding:10px 12px; border-bottom:1px solid var(--adm-border); cursor:pointer; border-radius:6px; background:${isSelected ? '#edf5f0' : 'transparent'};" tabindex="0" role="button">
                    <div style="display:flex; align-items:center; gap:10px; min-width:140px; flex:1;">
                        <span style="font-size:12px; color:var(--adm-text-muted); font-weight:600; width:16px;">${idx + 1}</span>
                        <span style="font-size:13px; font-weight:600; color:var(--adm-text);">${inv.name}</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <span style="font-size:12px; color:var(--adm-text-muted);">${inv.deals} deals</span>
                        <span style="font-size:12.5px; font-weight:700; color:var(--adm-text);">${inv.committed} committed</span>
                        <span class="adm-badge" style="${badgeStyle} font-size:10.5px;">${inv.tier}</span>
                    </div>
                </div>
            `;
        }).join('');

        // IMPORTANT: Investor Profile inspector ONLY opens when an investor row is clicked
        const investorInspectorHtml = selectedInv ? `
            <div class="adm-card" id="analyticsInvestorInspector" style="padding:18px 20px; margin-bottom:20px; border:1px solid #1c4b3d; background:#fbfdfc;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--adm-border); padding-bottom:12px; margin-bottom:14px; gap:12px;">
                    <div style="display:flex; align-items:center; gap:12px;">
                        <div style="width:40px; height:40px; border-radius:50%; background:#1c4b3d; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:14px;">
                            ${selectedInv.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                            <h3 style="font-size:15px; font-weight:700; margin:0; color:var(--adm-text);">Investor Profile: ${selectedInv.name}</h3>
                            <div style="font-size:12px; color:var(--adm-text-muted); margin-top:2px;">Lead: ${selectedInv.lead} · ${selectedInv.location} · KYC: ${selectedInv.kyc}</div>
                        </div>
                    </div>
                    <button type="button" id="closeAnalyticsInvestorBtn" style="border:1px solid var(--adm-border); background:#fff; width:28px; height:28px; border-radius:6px; font-size:14px; color:var(--adm-text-muted); cursor:pointer;" aria-label="Close investor profile">✕</button>
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(160px, 1fr)); gap:12px; font-size:12.5px;">
                    <div style="padding:10px 12px; background:#fff; border:1px solid var(--adm-border); border-radius:8px;">
                        <div style="font-size:11px; color:var(--adm-text-muted);">Capital Committed</div>
                        <div style="font-weight:700; color:var(--adm-text); margin-top:3px;">${selectedInv.committed} (${selectedInv.deals} deals)</div>
                    </div>
                    <div style="padding:10px 12px; background:#fff; border:1px solid var(--adm-border); border-radius:8px;">
                        <div style="font-size:11px; color:var(--adm-text-muted);">Check Size</div>
                        <div style="font-weight:700; color:var(--adm-text); margin-top:3px;">${selectedInv.checkSize}</div>
                    </div>
                    <div style="padding:10px 12px; background:#fff; border:1px solid var(--adm-border); border-radius:8px;">
                        <div style="font-size:11px; color:var(--adm-text-muted);">Mandate Focus</div>
                        <div style="font-weight:700; color:var(--adm-text); margin-top:3px;">${selectedInv.focus}</div>
                    </div>
                    <div style="padding:10px 12px; background:#fff; border:1px solid var(--adm-border); border-radius:8px;">
                        <div style="font-size:11px; color:var(--adm-text-muted);">Data Room Access</div>
                        <div style="font-weight:700; color:#15803d; margin-top:3px;">${selectedInv.vdrs}</div>
                    </div>
                </div>
            </div>
        ` : '';

        // Weekly Platform Activity
        const weeklyBars = [
            { day: 'Mon', val: 10 },
            { day: 'Tue', val: 15 },
            { day: 'Wed', val: 18 },
            { day: 'Thu', val: 22 },
            { day: 'Fri', val: 14 },
            { day: 'Sat', val: 8 },
            { day: 'Sun', val: 24 }
        ];
        const maxWeekly = 25;

        return `
            <div style="font-size:12px; color:var(--adm-text-muted); margin-bottom:6px;">Home &rsaquo; Control &rsaquo; <span style="color:var(--adm-text); font-weight:500;">Analytics Dashboard</span></div>

            <div style="margin-bottom:16px;">
                <h1 style="font-size:1.5rem; font-weight:700; margin:0 0 4px 0; color:var(--adm-text);">Analytics Dashboard</h1>
                <p style="color:var(--adm-text-muted); font-size:0.875rem; margin:0;">Real-time performance metrics, deal flow conversion, sector allocation, and fundraising velocity across the platform.</p>
            </div>

            <!-- Timeframe & Filter Toolbar -->
            <div class="adm-users-toolbar">
                <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
                    <div style="display:inline-flex; border:1px solid var(--adm-border); border-radius:6px; overflow:hidden; background:var(--adm-surface);">
                        ${[
                            { id: 'week', label: 'Week' },
                            { id: 'month', label: 'Month (Oct 2026)' },
                            { id: 'quarter', label: 'Quarter' },
                            { id: 'year', label: 'Year' }
                        ].map(t => `
                            <button type="button" data-analytics-tf="${t.id}" style="border:none; border-right:1px solid var(--adm-border); padding:6px 12px; font-size:12px; cursor:pointer; background:${timeframe === t.id ? '#dcfce7' : 'transparent'}; color:${timeframe === t.id ? '#15803d' : 'var(--adm-text-muted)'}; font-weight:${timeframe === t.id ? '600' : '500'};">${t.label}</button>
                        `).join('')}
                    </div>
                    <select id="analyticsFilterSector" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Sector">
                        <option value="All" ${filterSector === 'All' ? 'selected' : ''}>Sector: All</option>
                        <option value="AI/ML" ${filterSector === 'AI/ML' ? 'selected' : ''}>AI/ML</option>
                        <option value="Quantum" ${filterSector === 'Quantum' ? 'selected' : ''}>Quantum</option>
                        <option value="ClimateTech" ${filterSector === 'ClimateTech' ? 'selected' : ''}>ClimateTech</option>
                        <option value="HealthTech" ${filterSector === 'HealthTech' ? 'selected' : ''}>HealthTech</option>
                    </select>
                    <select id="analyticsFilterTier" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Investor Tier">
                        <option value="All" ${filterTier === 'All' ? 'selected' : ''}>Investor Tier: All</option>
                        <option value="Tier 1" ${filterTier === 'Tier 1' ? 'selected' : ''}>Tier 1</option>
                        <option value="Institutional" ${filterTier === 'Institutional' ? 'selected' : ''}>Institutional</option>
                        <option value="Fund IV" ${filterTier === 'Fund IV' ? 'selected' : ''}>Fund IV</option>
                        <option value="Syndicate" ${filterTier === 'Syndicate' ? 'selected' : ''}>Syndicate</option>
                    </select>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <button type="button" id="analyticsRefreshBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">↻ Refresh Data</button>
                    <button type="button" id="analyticsExportTopBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">↓ Export Report</button>
                </div>
            </div>

            <!-- 5-Card KPI Strip -->
            <div class="adm-analytics-kpis">
                <div class="adm-card" style="padding:14px 16px;">
                    <div style="font-size:11.5px; color:var(--adm-text-muted); font-weight:500;">Total Platform AUM</div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-top:6px;">
                        <div>
                            <div style="font-size:1.45rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${formatMillions(totalAUM)}</div>
                            <div style="font-size:11px; color:#15803d; font-weight:600; margin-top:4px;">+18.4% MoM</div>
                        </div>
                        <svg width="52" height="22" viewBox="0 0 52 22" fill="none" aria-hidden="true"><path d="M2 18 L14 12 L26 14 L38 7 L50 3" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/></svg>
                    </div>
                    <div style="font-size:10.5px; color:var(--adm-text-muted); margin-top:6px;">Committed capital</div>
                </div>
                <div class="adm-card" style="padding:14px 16px;">
                    <div style="font-size:11.5px; color:var(--adm-text-muted); font-weight:500;">Active Live Deals</div>
                    <div style="font-size:1.45rem; font-weight:700; color:var(--adm-text); line-height:1.1; margin-top:6px;">${activeDeals}</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:4px;">${liveCount} in syndication · ${closingCount} in closing</div>
                    <div style="font-size:10.5px; color:#15803d; font-weight:600; margin-top:6px;">+100% vs last month</div>
                </div>
                <div class="adm-card" style="padding:14px 16px;">
                    <div style="font-size:11.5px; color:var(--adm-text-muted); font-weight:500;">Total Introductions</div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-top:6px;">
                        <div>
                            <div style="font-size:1.45rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${totalIntroductions}</div>
                            <div style="font-size:11px; color:#15803d; font-weight:600; margin-top:4px;">+24.5% MoM</div>
                        </div>
                        <svg width="52" height="22" viewBox="0 0 52 22" fill="none" aria-hidden="true"><path d="M2 19 L14 15 L26 11 L38 13 L50 4" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/></svg>
                    </div>
                    <div style="font-size:10.5px; color:var(--adm-text-muted); margin-top:6px;">${convertedCount} progressed to active</div>
                </div>
                <div class="adm-card" style="padding:14px 16px;">
                    <div style="font-size:11.5px; color:var(--adm-text-muted); font-weight:500;">Conversion Rate</div>
                    <div style="font-size:1.45rem; font-weight:700; color:var(--adm-text); line-height:1.1; margin-top:6px;">${conversionRate}%</div>
                    <div style="font-size:11px; color:#15803d; font-weight:600; margin-top:4px;">+3.2% vs peer benchmark</div>
                    <div style="font-size:10.5px; color:var(--adm-text-muted); margin-top:6px;">Intro → Funded velocity</div>
                </div>
                <div class="adm-card" style="padding:14px 16px;">
                    <div style="font-size:11.5px; color:var(--adm-text-muted); font-weight:500;">Verified Ecosystem</div>
                    <div style="font-size:1.45rem; font-weight:700; color:var(--adm-text); line-height:1.1; margin-top:6px;">${users.length} Users</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:4px;">${foundersCount} Founders · ${investorsCount} Investors</div>
                    <div style="font-size:10.5px; color:#dc2626; font-weight:600; margin-top:6px;">${openFlagsCount} open risk flags</div>
                </div>
            </div>

            <!-- Row 1: Pipeline Conversion Funnel + Deal Distribution by Sector & Stage -->
            <div class="adm-analytics-grid">
                <div class="adm-card" style="padding:20px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; gap:8px;">
                        <h3 style="font-size:14.5px; font-weight:700; color:var(--adm-text); margin:0;">Pipeline Conversion Funnel (LTM)</h3>
                        <button type="button" id="viewCohortBtn" class="adm-btn adm-btn-outline" style="padding:5px 10px; font-size:11.5px;">View Cohort Analysis</button>
                    </div>
                    ${funnelHtml}
                </div>

                <div class="adm-card" style="padding:20px;">
                    <h3 style="font-size:14.5px; font-weight:700; color:var(--adm-text); margin:0 0 16px 0;">Deal Distribution by Sector &amp; Stage</h3>
                    <div style="display:flex; flex-wrap:wrap; align-items:center; gap:20px;">
                        <div style="position:relative; width:124px; height:124px; border-radius:50%; background:conic-gradient(${conicStops}); flex-shrink:0;">
                            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:68px; height:68px; border-radius:50%; background:var(--adm-surface); display:flex; flex-direction:column; align-items:center; justify-content:center;">
                                <span style="font-size:18px; font-weight:700; color:var(--adm-text);">342</span>
                                <span style="font-size:10px; color:var(--adm-text-muted);">deals</span>
                            </div>
                        </div>
                        <div style="flex:1; min-width:150px; display:flex; flex-direction:column; gap:6px; font-size:12px;">
                            ${sectorData.map(s => `
                                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                                    <span style="display:flex; align-items:center; gap:6px; color:var(--adm-text);"><span style="width:9px; height:9px; border-radius:2px; background:${s.color}; display:inline-block;"></span>${s.name}</span>
                                    <span><strong>${s.amount}</strong> <span style="color:#15803d; font-weight:600;">${s.pct}</span></span>
                                </div>
                            `).join('')}
                        </div>
                        <div style="min-width:110px; flex:1; display:flex; flex-direction:column; gap:10px;">
                            ${stageData.map(st => `
                                <div>
                                    <div style="display:flex; justify-content:space-between; font-size:11.5px; margin-bottom:3px;"><span style="color:var(--adm-text); font-weight:500;">${st.label}</span><strong>${st.pct}%</strong></div>
                                    <div style="height:6px; background:#e2e8f0; border-radius:999px; overflow:hidden;"><div style="width:${st.pct}%; height:100%; background:#1c4b3d;"></div></div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>

            <!-- Row 2: Top Investors Leaderboard + Weekly Platform Activity -->
            <div class="adm-analytics-grid">
                <div class="adm-card" style="padding:20px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; gap:8px;">
                        <h3 style="font-size:14.5px; font-weight:700; color:var(--adm-text); margin:0;">Top Investors by Capital &amp; Deal Count</h3>
                        <button type="button" id="viewLeaderboardBtn" class="adm-btn adm-btn-outline" style="padding:5px 10px; font-size:11.5px;">View Leaderboard</button>
                    </div>
                    <div>${investorRowsHtml}</div>
                </div>

                <div class="adm-card" style="padding:20px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; gap:8px;">
                        <h3 style="font-size:14.5px; font-weight:700; color:var(--adm-text); margin:0;">Weekly Platform Activity</h3>
                        <span class="adm-badge" style="background:#fef3c7; color:#92400e; font-size:10.5px;">Peak: Sunday (24) &amp; Thu (22)</span>
                    </div>
                    <div style="display:flex; align-items:flex-end; gap:10px; height:160px; padding-top:16px;">
                        ${weeklyBars.map(b => `
                            <div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:6px; height:100%; justify-content:flex-end;">
                                <span style="font-size:11px; font-weight:600; color:var(--adm-text);">${b.val}</span>
                                <div style="width:100%; max-width:34px; height:${Math.round((b.val / maxWeekly) * 110)}px; background:#1c4b3d; border-radius:4px 4px 0 0;"></div>
                                <span style="font-size:11px; color:var(--adm-text-muted);">${b.day}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Click-to-Open Investor Profile Inspector (ONLY rendered when an investor row is clicked) -->
            ${investorInspectorHtml}

            <!-- Export Analytics Reports -->
            <div class="adm-card" style="padding:16px 20px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">
                <div>
                    <div style="font-size:14px; font-weight:700; color:var(--adm-text);">Export Analytics Reports</div>
                    <div style="font-size:12px; color:var(--adm-text-muted); margin-top:2px;">Download compliance-ready analytics and pipeline data for external stakeholders.</div>
                </div>
                <div style="display:flex; gap:10px;">
                    <button type="button" id="analyticsExportCsvBtn" class="adm-btn adm-btn-outline" style="font-size:12.5px; padding:7px 14px;">↓ Export CSV</button>
                    <button type="button" id="analyticsExportPdfBtn" class="adm-btn adm-btn-primary" style="font-size:12.5px; padding:7px 14px;">↓ Export PDF Report</button>
                </div>
            </div>
        `;
    }

    attachAnalyticsListeners() {
        document.querySelectorAll('[data-analytics-investor]').forEach(row => {
            row.addEventListener('click', () => {
                const clickedId = row.dataset.analyticsInvestor;
                this.state.selectedAnalyticsInvestorId = this.state.selectedAnalyticsInvestorId === clickedId ? null : clickedId;
                this.renderModule();
            });
            row.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const clickedId = row.dataset.analyticsInvestor;
                    this.state.selectedAnalyticsInvestorId = this.state.selectedAnalyticsInvestorId === clickedId ? null : clickedId;
                    this.renderModule();
                }
            });
        });

        const closeInvBtn = document.getElementById('closeAnalyticsInvestorBtn');
        if (closeInvBtn) {
            closeInvBtn.addEventListener('click', () => {
                this.state.selectedAnalyticsInvestorId = null;
                this.renderModule();
            });
        }

        document.querySelectorAll('[data-analytics-tf]').forEach(btn => {
            btn.addEventListener('click', () => {
                this.state.analyticsTimeframe = btn.dataset.analyticsTf;
                this.state.selectedAnalyticsInvestorId = null;
                this.renderModule();
            });
        });

        const sectorSel = document.getElementById('analyticsFilterSector');
        if (sectorSel) {
            sectorSel.addEventListener('change', (e) => {
                this.state.analyticsFilterSector = e.target.value;
                this.state.selectedAnalyticsInvestorId = null;
                this.renderModule();
            });
        }
        const tierSel = document.getElementById('analyticsFilterTier');
        if (tierSel) {
            tierSel.addEventListener('change', (e) => {
                this.state.analyticsFilterTier = e.target.value;
                this.state.selectedAnalyticsInvestorId = null;
                this.renderModule();
            });
        }

        const refreshBtn = document.getElementById('analyticsRefreshBtn');
        if (refreshBtn) refreshBtn.addEventListener('click', () => { this.showToast('Analytics refreshed.', 'success'); this.renderModule(); });
        const topExportBtn = document.getElementById('analyticsExportTopBtn');
        if (topExportBtn) topExportBtn.addEventListener('click', () => this.showToast('Analytics report exported.', 'success'));
        const csvBtn = document.getElementById('analyticsExportCsvBtn');
        if (csvBtn) csvBtn.addEventListener('click', () => this.showToast('Analytics CSV exported.', 'success'));
        const pdfBtn = document.getElementById('analyticsExportPdfBtn');
        if (pdfBtn) pdfBtn.addEventListener('click', () => this.showToast('Analytics PDF report generated.', 'success'));
        const cohortBtn = document.getElementById('viewCohortBtn');
        if (cohortBtn) cohortBtn.addEventListener('click', () => this.showToast('Cohort analysis breakdown ready.', 'info'));
        const leaderBtn = document.getElementById('viewLeaderboardBtn');
        if (leaderBtn) leaderBtn.addEventListener('click', () => this.showToast('Click any investor row to inspect their profile.', 'info'));
    }


    getAuditLogsHtml() {
        if (!this.state.auditLogs) {
            this.state.auditLogs = [
                { id: 'a1', eventId: 'EVT-89425', timestamp: '2026-06-02 10:45:23', user: 'System Admin', actorId: 'ADM-101', action: 'Approved KYC', actionType: 'KYC', module: 'Verification', target: 'Nexus Health', targetId: 'ENT-4410, Entrepreneur', ip: '192.168.1.100', host: '192.168.1.100 · Bengaluru, IN', agent: 'Chrome 125 (Mac OS X)', severity: 'INFO', payload: '{\n  "kyc_status": "pending -> cleared",\n  "entity_check": "verified",\n  "reason": "All entity documents matched registry."\n}', complianceNote: 'Approved after standard entity document verification.' },
                { id: 'a2', eventId: 'EVT-89421', timestamp: '2026-06-02 10:30:15', user: 'Sarah (Compliance)', actorId: 'ADM-204', action: 'Escalated Risk Flag', actionType: 'Risk', module: 'Risk & Flags', target: 'John Doe', targetId: 'INV-94812, Investor', ip: '192.168.1.101', host: '192.168.1.101 · New York, US', agent: 'Chrome 125 (Mac OS X)', severity: 'WARNING', payload: '{\n  "flag_status": "open -> escalated",\n  "risk_score": "low -> medium",\n  "reason": "Address mismatch on submitted utility bill."\n}', complianceNote: 'Escalated to Super Admin for manual address verification.' },
                { id: 'a3', eventId: 'EVT-89418', timestamp: '2026-06-02 09:15:00', user: 'System', actorId: 'SYS-AUTO', action: 'Auto-matched Intro', actionType: 'System', module: 'Introductions', target: 'INT-001', targetId: 'Acme Corp ↔ John Smith', ip: 'System', host: 'Internal Worker', agent: 'AI Sourcing Engine v2', severity: 'SYSTEM', payload: '{\n  "match_score": 92,\n  "status": "generated",\n  "mandate_fit": "FinTech Seed"\n}', complianceNote: 'Automated mandate matching event.' },
                { id: 'a4', eventId: 'EVT-89414', timestamp: '2026-06-02 08:45:10', user: 'System Admin', actorId: 'ADM-101', action: 'Published Pitch', actionType: 'Pitch', module: 'Pitch Review', target: 'Acme Corp', targetId: 'ENT-2201, Entrepreneur', ip: '192.168.1.100', host: '192.168.1.100 · Bengaluru, IN', agent: 'Chrome 125 (Mac OS X)', severity: 'INFO', payload: '{\n  "visibility": "internal -> live",\n  "ai_screening": "98% match"\n}', complianceNote: 'Pitch video and deck approved for investor feed.' },
                { id: 'a5', eventId: 'EVT-89410', timestamp: '2026-06-01 17:30:00', user: 'System Admin', actorId: 'ADM-101', action: 'Advanced Deal Stage', actionType: 'Deal', module: 'Coordination', target: 'DD-001', targetId: 'Nova Health ↔ Peak Ventures', ip: '192.168.1.100', host: '192.168.1.100 · Bengaluru, IN', agent: 'Chrome 125 (Mac OS X)', severity: 'INFO', payload: '{\n  "stage": "doc_vault -> diligence",\n  "docs_verified": "3/4"\n}', complianceNote: 'Case advanced after NDA execution.' },
                { id: 'a6', eventId: 'EVT-89408', timestamp: '2026-06-01 16:00:00', user: 'System', actorId: 'SYS-SLA', action: 'SLA Warning Triggered', actionType: 'System', module: 'Coordination', target: 'DD-002', targetId: 'Aeris ↔ John Smith', ip: 'System', host: 'SLA Monitor Daemon', agent: 'Scheduler v1', severity: 'WARNING', payload: '{\n  "sla_threshold": "48h",\n  "alert": "pending_doc_review"\n}', complianceNote: 'Automated SLA reminder dispatched.' },
                { id: 'a7', eventId: 'EVT-89404', timestamp: '2026-06-01 14:20:00', user: 'Sarah (Compliance)', actorId: 'ADM-204', action: 'Suspended Account', actionType: 'Risk', module: 'Risk & Flags', target: 'Fake Corp', targetId: 'ENT-8839, Entrepreneur', ip: '192.168.1.101', host: '192.168.1.101 · New York, US', agent: 'Chrome 125 (Mac OS X)', severity: 'CRITICAL', flagged: true, payload: '{\n  "status": "active -> suspended",\n  "risk_score": "low -> critical_risk",\n  "reason": "Suspected fraudulent entity registration, mismatch in identity registry check."\n}', complianceNote: 'Flagged during automatic daily address cross-reference. Entity failed multiple corporate existence verifications.' },
                { id: 'a8', eventId: 'EVT-89401', timestamp: '2026-06-01 12:00:00', user: 'System Admin', actorId: 'ADM-101', action: 'Closed Deal', actionType: 'Deal', module: 'Deals', target: 'DL-002', targetId: 'Quantum Edge ($5.0M)', ip: '192.168.1.100', host: '192.168.1.100 · Bengaluru, IN', agent: 'Chrome 125 (Mac OS X)', severity: 'INFO', payload: '{\n  "status": "closing -> funded",\n  "settled": "$5,000,000"\n}', complianceNote: 'Escrow settlement completed and archived.' }
            ];
        }

        if (!this.state.auditActiveTab) this.state.auditActiveTab = 'all';
        if (!this.state.auditLogsFilterUser) this.state.auditLogsFilterUser = 'All';
        if (!this.state.auditLogsFilterAction) this.state.auditLogsFilterAction = 'All';
        if (!this.state.auditLogsFilterModule) this.state.auditLogsFilterModule = 'All';
        if (!this.state.auditLogsFilterDate) this.state.auditLogsFilterDate = 'This Month';
        if (!this.state.auditLogsFilterSeverity) this.state.auditLogsFilterSeverity = 'All';
        if (this.state.selectedAuditLogId === undefined) this.state.selectedAuditLogId = null;

        const logs = this.state.auditLogs;
        const totalCount = logs.length;
        const adminCount = logs.filter(l => l.user !== 'System').length;
        const systemCount = logs.filter(l => l.user === 'System').length;
        const flaggedCount = logs.filter(l => l.flagged || l.severity === 'CRITICAL' || l.severity === 'WARNING').length;

        const activeTab = this.state.auditActiveTab;
        const filterUser = this.state.auditLogsFilterUser;
        const filterAction = this.state.auditLogsFilterAction;
        const filterModule = this.state.auditLogsFilterModule;
        const filterSeverity = this.state.auditLogsFilterSeverity;

        const filtered = logs.filter(l => {
            if (activeTab === 'admin' && l.user === 'System') return false;
            if (activeTab === 'system' && l.user !== 'System') return false;
            if (activeTab === 'flagged' && !l.flagged && l.severity !== 'CRITICAL' && l.severity !== 'WARNING') return false;
            if (activeTab === 'access' && l.ip === 'System') return false;

            if (filterUser !== 'All' && l.user !== filterUser) return false;
            if (filterAction !== 'All' && l.actionType !== filterAction) return false;
            if (filterModule !== 'All' && l.module !== filterModule) return false;
            if (filterSeverity !== 'All' && l.severity !== filterSeverity) return false;
            return true;
        });

        const getActionPill = (log) => {
            if (log.flagged || log.severity === 'CRITICAL') return 'background:#dc2626; color:#ffffff;';
            if (log.severity === 'WARNING') return 'background:#fef3c7; color:#b45309; border:1px solid #fde68a;';
            if (log.severity === 'SYSTEM') return 'background:#dbeafe; color:#1d4ed8; border:1px solid #bfdbfe;';
            return 'background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;';
        };

        const getSeverityPill = (sev) => {
            if (sev === 'CRITICAL') return 'background:#fee2e2; color:#b91c1c; border:1px solid #fecaca;';
            if (sev === 'WARNING') return 'background:#fef3c7; color:#b45309; border:1px solid #fde68a;';
            if (sev === 'SYSTEM') return 'background:#dbeafe; color:#1d4ed8; border:1px solid #bfdbfe;';
            return 'background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;';
        };

        const tbody = filtered.length === 0
            ? `<tr><td colspan="10" style="text-align:center; color:var(--adm-text-muted); padding:48px;">No audit events match the active filters.</td></tr>`
            : filtered.map(log => {
                const isSelected = this.state.selectedAuditLogId === log.id;
                const rowBg = isSelected ? '#edf5f0' : (log.flagged ? '#fef2f2' : 'transparent');
                return `
                    <tr data-log-id="${log.id}" style="background:${rowBg}; cursor:pointer;" tabindex="0" role="row">
                        <td onclick="event.stopPropagation()"><input type="checkbox" aria-label="Select ${log.eventId}" ${isSelected ? 'checked' : ''}></td>
                        <td><span style="font-family:monospace; font-weight:700; font-size:12px; color:var(--adm-text);">${log.eventId}</span></td>
                        <td style="font-family:monospace; font-size:11.5px; color:var(--adm-text-muted); white-space:nowrap;">${log.timestamp}</td>
                        <td>
                            <div style="display:flex; align-items:center; gap:8px;">
                                <div style="width:24px; height:24px; border-radius:50%; background:${log.user === 'System' ? '#e2e8f0' : '#1c4b3d'}; color:${log.user === 'System' ? '#334155' : '#fff'}; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:700; flex-shrink:0;">
                                    ${log.user === 'System' ? '⚙' : log.user.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                                </div>
                                <span style="font-weight:500; color:var(--adm-text); font-size:12.5px;">${log.user}</span>
                            </div>
                        </td>
                        <td>
                            <span class="adm-badge" style="${getActionPill(log)} font-size:11px;">${log.action}</span>
                            ${log.flagged ? '<span class="adm-badge" style="background:#b91c1c; color:#fff; font-size:9.5px; margin-left:4px;">FLAGGED</span>' : ''}
                        </td>
                        <td style="font-size:12.5px; color:var(--adm-text-muted);">${log.module}</td>
                        <td style="font-size:12.5px; font-weight:600; color:var(--adm-text);">${log.target}</td>
                        <td style="font-family:monospace; font-size:11.5px; color:var(--adm-text-muted);">${log.ip}</td>
                        <td><span class="adm-badge" style="${getSeverityPill(log.severity)} font-size:10px;">${log.severity}</span></td>
                        <td onclick="event.stopPropagation()">
                            <button type="button" class="adm-btn ${isSelected ? 'adm-btn-primary' : 'adm-btn-outline'} audit-more-btn" data-open-log="${log.id}" style="padding:4px 8px; font-size:12px;" aria-label="Inspect ${log.eventId}">···</button>
                        </td>
                    </tr>
                `;
            }).join('');

        // IMPORTANT: Event Details inspector ONLY opens when an event row is clicked (selectedAuditLogId !== null)
        let inspectorHtml = '';
        const selectedLog = this.state.selectedAuditLogId ? logs.find(l => l.id === this.state.selectedAuditLogId) : null;
        if (selectedLog) {
            inspectorHtml = `
                <aside class="adm-card" id="auditEventInspector" style="padding:20px; display:flex; flex-direction:column; gap:14px;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:1px solid var(--adm-border); padding-bottom:12px; gap:8px;">
                        <div>
                            <h3 style="font-size:15px; font-weight:700; margin:0; color:var(--adm-text);">Event Details · ${selectedLog.eventId}</h3>
                            <div style="font-size:11.5px; font-weight:600; color:${selectedLog.severity === 'CRITICAL' ? '#dc2626' : '#15803d'}; margin-top:2px;">Severity: ${selectedLog.severity}</div>
                        </div>
                        <button type="button" id="closeAuditPanelBtn" style="border:1px solid var(--adm-border); background:var(--adm-bg); width:28px; height:28px; border-radius:6px; font-size:14px; color:var(--adm-text-muted); cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0;" aria-label="Close event details">✕</button>
                    </div>

                    <div>
                        <span class="adm-badge" style="${getActionPill(selectedLog)} font-size:11.5px; padding:4px 10px;">${selectedLog.action}${selectedLog.flagged ? ' (FLAGGED)' : ''}</span>
                    </div>

                    <div style="display:flex; flex-direction:column; gap:6px; font-size:12px; border-bottom:1px solid var(--adm-border); padding-bottom:12px;">
                        <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Timestamp</span><span style="font-family:monospace; font-weight:600;">${selectedLog.timestamp} UTC</span></div>
                        <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Actor</span><span style="font-weight:600;">${selectedLog.user} · ${selectedLog.actorId}</span></div>
                        <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Module</span><span style="font-weight:600;">${selectedLog.module}</span></div>
                        <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Target</span><span style="font-weight:600;">${selectedLog.target} (${selectedLog.targetId})</span></div>
                        <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">IP / Host</span><span style="font-family:monospace; font-weight:600;">${selectedLog.host}</span></div>
                        <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Agent</span><span style="font-weight:600;">${selectedLog.agent}</span></div>
                    </div>

                    <div>
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 6px 0;">Payload / Changeset</h4>
                        <pre style="margin:0; padding:10px; background:#f8faf9; border:1px solid var(--adm-border); border-radius:6px; font-family:monospace; font-size:11px; color:var(--adm-text); white-space:pre-wrap; overflow-x:auto;">${selectedLog.payload}</pre>
                    </div>

                    <div>
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 8px 0;">Action Hub</h4>
                        <button type="button" id="auditReviewFlagBtn" class="adm-btn adm-btn-primary" style="width:100%; padding:9px 14px; font-size:12.5px; margin-bottom:8px;">Review Security Flag</button>
                        <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:6px;">
                            <button type="button" id="auditRevertBtn" class="adm-btn adm-btn-outline" style="font-size:11px; padding:6px 4px;">Revert Action</button>
                            <button type="button" id="auditViewTargetBtn" class="adm-btn adm-btn-outline" style="font-size:11px; padding:6px 4px;">View Target</button>
                            <button type="button" id="auditActorHistoryBtn" class="adm-btn adm-btn-outline" style="font-size:11px; padding:6px 4px;">Actor History</button>
                        </div>
                    </div>

                    <div style="border-top:1px solid var(--adm-border); padding-top:12px;">
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 4px 0;">Compliance Note</h4>
                        <div style="font-size:12px; color:var(--adm-text-muted); line-height:1.45;">${selectedLog.complianceNote}</div>
                    </div>
                </aside>
            `;
        }

        return `
            <div style="font-size:12px; color:var(--adm-text-muted); margin-bottom:6px;">Home &rsaquo; Control &rsaquo; <span style="color:var(--adm-text); font-weight:500;">Audit Logs</span></div>

            <div style="margin-bottom:20px;">
                <h1 style="font-size:1.5rem; font-weight:700; margin:0 0 4px 0; color:var(--adm-text);">Audit Logs</h1>
                <p style="color:var(--adm-text-muted); font-size:0.875rem; margin:0;">Traceable cryptographic ledger of administrative actions, automated system events, access logs, and compliance overrides.</p>
            </div>

            <!-- 4-Card KPI Strip -->
            <div class="adm-users-kpis">
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:6px;">Total Logs (LTM)</div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end;">
                        <div>
                            <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${totalCount}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">100% tamper-evident</div>
                        </div>
                        <svg width="64" height="26" viewBox="0 0 64 26" fill="none" aria-hidden="true"><path d="M2 22 L16 14 L28 17 L44 8 L62 4" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/></svg>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:6px;">Admin Actions</div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end;">
                        <div>
                            <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${adminCount}</div>
                            <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">2 team members active</div>
                        </div>
                        <svg width="64" height="26" viewBox="0 0 64 26" fill="none" aria-hidden="true"><path d="M2 20 L18 16 L32 13 L48 9 L62 5" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/></svg>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:6px;">System Automated</div>
                    <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${systemCount}</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">AI &amp; workflow triggers</div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:6px;">Flagged / Critical Events</div>
                    <div style="font-size:1.65rem; font-weight:700; color:#dc2626; line-height:1.1;">${flaggedCount}</div>
                    <div style="font-size:11px; color:var(--adm-text-muted); margin-top:6px;">1 critical · under review</div>
                </div>
            </div>

            <!-- Segment Tabs -->
            <div class="adm-users-tabs" role="tablist">
                <button type="button" class="adm-users-tab ${activeTab === 'all' ? 'active' : ''}" data-audit-tab="all">All Events (${totalCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'admin' ? 'active' : ''}" data-audit-tab="admin">Admin Actions (${adminCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'system' ? 'active' : ''}" data-audit-tab="system">System Events (${systemCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'flagged' ? 'active' : ''}" data-audit-tab="flagged">Flagged / Critical (${flaggedCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'access' ? 'active' : ''}" data-audit-tab="access">Access Logs</button>
            </div>

            <!-- Filter & Actions Toolbar -->
            <div class="adm-users-toolbar">
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <select id="auditFilterUser" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by User">
                        <option value="All" ${filterUser === 'All' ? 'selected' : ''}>User: All</option>
                        <option value="System Admin" ${filterUser === 'System Admin' ? 'selected' : ''}>System Admin</option>
                        <option value="Sarah (Compliance)" ${filterUser === 'Sarah (Compliance)' ? 'selected' : ''}>Sarah (Compliance)</option>
                        <option value="System" ${filterUser === 'System' ? 'selected' : ''}>System</option>
                    </select>
                    <select id="auditFilterAction" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Action Type">
                        <option value="All" ${filterAction === 'All' ? 'selected' : ''}>Action Type: All</option>
                        <option value="KYC" ${filterAction === 'KYC' ? 'selected' : ''}>KYC</option>
                        <option value="Pitch" ${filterAction === 'Pitch' ? 'selected' : ''}>Pitch</option>
                        <option value="Deal" ${filterAction === 'Deal' ? 'selected' : ''}>Deal</option>
                        <option value="Risk" ${filterAction === 'Risk' ? 'selected' : ''}>Risk</option>
                        <option value="System" ${filterAction === 'System' ? 'selected' : ''}>System</option>
                    </select>
                    <select id="auditFilterModule" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Module">
                        <option value="All" ${filterModule === 'All' ? 'selected' : ''}>Module: All</option>
                        <option value="Verification" ${filterModule === 'Verification' ? 'selected' : ''}>Verification</option>
                        <option value="Risk & Flags" ${filterModule === 'Risk & Flags' ? 'selected' : ''}>Risk &amp; Flags</option>
                        <option value="Introductions" ${filterModule === 'Introductions' ? 'selected' : ''}>Introductions</option>
                        <option value="Pitch Review" ${filterModule === 'Pitch Review' ? 'selected' : ''}>Pitch Review</option>
                        <option value="Coordination" ${filterModule === 'Coordination' ? 'selected' : ''}>Coordination</option>
                        <option value="Deals" ${filterModule === 'Deals' ? 'selected' : ''}>Deals</option>
                    </select>
                    <select id="auditFilterSeverity" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Severity">
                        <option value="All" ${filterSeverity === 'All' ? 'selected' : ''}>Severity: All</option>
                        <option value="INFO" ${filterSeverity === 'INFO' ? 'selected' : ''}>INFO</option>
                        <option value="WARNING" ${filterSeverity === 'WARNING' ? 'selected' : ''}>WARNING</option>
                        <option value="SYSTEM" ${filterSeverity === 'SYSTEM' ? 'selected' : ''}>SYSTEM</option>
                        <option value="CRITICAL" ${filterSeverity === 'CRITICAL' ? 'selected' : ''}>CRITICAL</option>
                    </select>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <button type="button" id="auditLiveStreamBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px; color:#15803d;">● Live Stream</button>
                    <button type="button" id="auditExportCsv" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">↓ Export Logs (CSV)</button>
                    <button type="button" id="auditReportBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">📄 Audit Report</button>
                </div>
            </div>

            <!-- Audit Events Table + Click-to-Open Event Details Inspector -->
            <div class="adm-users-grid ${selectedLog ? 'with-profile' : ''}">
                <div class="adm-card" style="overflow-x:auto;">
                    <table class="adm-table" style="min-width:860px;">
                        <thead>
                            <tr>
                                <th style="width:36px;"><input type="checkbox" aria-label="Select all events"></th>
                                <th scope="col">Event ID</th>
                                <th scope="col">Timestamp</th>
                                <th scope="col">Actor</th>
                                <th scope="col">Action</th>
                                <th scope="col">Module</th>
                                <th scope="col">Target</th>
                                <th scope="col">IP Address</th>
                                <th scope="col">Severity</th>
                                <th scope="col"></th>
                            </tr>
                        </thead>
                        <tbody>${tbody}</tbody>
                    </table>
                    <div style="padding:12px 16px; border-top:1px solid var(--adm-border); font-size:12px; color:var(--adm-text-muted);">
                        Showing 1–${filtered.length} of ${totalCount} events · Page 1 of 1
                    </div>
                </div>
                ${inspectorHtml}
            </div>
        `;
    }

    attachAuditLogsListeners() {
        document.querySelectorAll('tr[data-log-id]').forEach(tr => {
            tr.addEventListener('click', () => {
                const clickedId = tr.dataset.logId;
                this.state.selectedAuditLogId = this.state.selectedAuditLogId === clickedId ? null : clickedId;
                this.renderModule();
            });
            tr.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const clickedId = tr.dataset.logId;
                    this.state.selectedAuditLogId = this.state.selectedAuditLogId === clickedId ? null : clickedId;
                    this.renderModule();
                }
            });
        });

        document.querySelectorAll('.audit-more-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.state.selectedAuditLogId = btn.dataset.openLog;
                this.renderModule();
            });
        });

        document.querySelectorAll('[data-audit-tab]').forEach(tab => {
            tab.addEventListener('click', () => {
                this.state.auditActiveTab = tab.dataset.auditTab;
                this.state.selectedAuditLogId = null;
                this.renderModule();
            });
        });

        const closeBtn = document.getElementById('closeAuditPanelBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.state.selectedAuditLogId = null;
                this.renderModule();
            });
        }

        const bindFilter = (id, key) => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('change', (e) => {
                    this.state[key] = e.target.value;
                    this.state.selectedAuditLogId = null;
                    this.renderModule();
                });
            }
        };
        bindFilter('auditFilterUser', 'auditLogsFilterUser');
        bindFilter('auditFilterAction', 'auditLogsFilterAction');
        bindFilter('auditFilterModule', 'auditLogsFilterModule');
        bindFilter('auditFilterSeverity', 'auditLogsFilterSeverity');

        const exportBtn = document.getElementById('auditExportCsv');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                const logs = this.state.auditLogs || [];
                const headers = ['Event ID', 'Timestamp', 'Actor', 'Action', 'Module', 'Target', 'IP Address', 'Severity'];
                const csvRows = [
                    headers.join(','),
                    ...logs.map(log => [
                        `"${log.eventId}"`, `"${log.timestamp}"`, `"${log.user}"`, `"${log.action}"`,
                        `"${log.module}"`, `"${log.target}"`, `"${log.ip}"`, `"${log.severity}"`
                    ].join(','))
                ];
                const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.setAttribute('href', url);
                link.setAttribute('download', 'audit_logs_export.csv');
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
            });
        }

        const liveBtn = document.getElementById('auditLiveStreamBtn');
        if (liveBtn) liveBtn.addEventListener('click', () => this.showToast('Audit log live stream is active.', 'success'));
        const reportBtn = document.getElementById('auditReportBtn');
        if (reportBtn) reportBtn.addEventListener('click', () => this.showToast('Cryptographic audit report generated.', 'success'));

        const reviewFlagBtn = document.getElementById('auditReviewFlagBtn');
        if (reviewFlagBtn) reviewFlagBtn.addEventListener('click', () => this.showToast('Security flag opened for compliance review.', 'info'));
        const revertBtn = document.getElementById('auditRevertBtn');
        if (revertBtn) revertBtn.addEventListener('click', () => this.showToast('Action revert logged for dual-admin approval.', 'warning'));
        const viewTargetBtn = document.getElementById('auditViewTargetBtn');
        if (viewTargetBtn) viewTargetBtn.addEventListener('click', () => this.showToast('Target entity dossier loaded.', 'info'));
        const actorHistoryBtn = document.getElementById('auditActorHistoryBtn');
        if (actorHistoryBtn) actorHistoryBtn.addEventListener('click', () => this.showToast('Filtered to actor audit history.', 'info'));
    }


    getPermissionsHtml() {
        const adminUsers = this.state.adminUsers || [];
        if (!this.state.permissionMatrix) {
            this.state.permissionMatrix = {
                'Overview':       { 'Super Admin': true, 'Compliance Officer': true,  'Operations': true,  'Support': true  },
                'Verification':   { 'Super Admin': true, 'Compliance Officer': true,  'Operations': false, 'Support': false },
                'Pitch Review':   { 'Super Admin': true, 'Compliance Officer': true,  'Operations': false, 'Support': false },
                'Users':          { 'Super Admin': true, 'Compliance Officer': true,  'Operations': false, 'Support': false },
                'Introductions':  { 'Super Admin': true, 'Compliance Officer': false, 'Operations': true,  'Support': false },
                'Coordination':   { 'Super Admin': true, 'Compliance Officer': false, 'Operations': true,  'Support': false },
                'Deals':          { 'Super Admin': true, 'Compliance Officer': false, 'Operations': true,  'Support': false },
                'Risk & Flags':   { 'Super Admin': true, 'Compliance Officer': true,  'Operations': false, 'Support': false },
                'Notifications':  { 'Super Admin': true, 'Compliance Officer': false, 'Operations': false, 'Support': true  },
                'Analytics':      { 'Super Admin': true, 'Compliance Officer': true,  'Operations': false, 'Support': false },
                'Audit Logs':     { 'Super Admin': true, 'Compliance Officer': true,  'Operations': false, 'Support': false },
                'Permissions':    { 'Super Admin': true, 'Compliance Officer': false, 'Operations': false, 'Support': false }
            };
        }

        const roles = [
            { name: 'Super Admin', label: 'Super Admin', description: 'Full access to all system modules & security settings', color: '#dc2626' },
            { name: 'Compliance Officer', label: 'Compliance Officer', description: 'KYC, Risk & Flags, Users, Audit Logs, Escalations', color: '#d97706' },
            { name: 'Operations', label: 'Operations Manager', description: 'Introductions, Coordination, Deals, VDR Vaults', color: '#16a34a' },
            { name: 'Support', label: 'Support Specialist', description: 'Read-only access across platform, ticket assistance', color: '#2563eb' }
        ];

        const filterRole = this.state.permFilterRole || 'All';
        const filterStatus = this.state.permFilterStatus || 'All';

        const filteredUsers = adminUsers.filter(u => {
            if (filterRole !== 'All' && u.role !== filterRole) return false;
            if (filterStatus !== 'All' && u.status !== filterStatus) return false;
            return true;
        });

        const getRolePill = (role) => {
            if (role === 'Super Admin') return 'background:#fee2e2; color:#b91c1c; border:1px solid #fecaca;';
            if (role === 'Compliance Officer') return 'background:#fef3c7; color:#b45309; border:1px solid #fde68a;';
            if (role === 'Operations') return 'background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;';
            return 'background:#dbeafe; color:#1d4ed8; border:1px solid #bfdbfe;';
        };

        const roleCardsHtml = roles.map(r => {
            const count = adminUsers.filter(u => u.role === r.name).length;
            return `
                <div class="adm-card" style="padding:16px 18px; display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
                    <div>
                        <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                            <span style="width:9px; height:9px; border-radius:50%; background:${r.color}; flex-shrink:0;"></span>
                            <strong style="font-size:14.5px; color:var(--adm-text);">${r.label}</strong>
                        </div>
                        <div style="font-size:12px; color:var(--adm-text-muted); font-weight:600; margin-bottom:4px;">${count} User${count !== 1 ? 's' : ''}</div>
                        <div style="font-size:12px; color:var(--adm-text-muted); line-height:1.4; margin-bottom:8px;">${r.description}</div>
                        <span class="adm-badge" style="background:#dcfce7; color:#15803d; font-size:10px;">2FA Enforced</span>
                    </div>
                    <button type="button" class="adm-btn adm-btn-outline perm-edit-role-btn" data-role-filter="${r.name}" style="align-self:flex-start; padding:5px 12px; font-size:12px;">Edit Role</button>
                </div>
            `;
        }).join('');

        const tbody = filteredUsers.length === 0
            ? `<tr><td colspan="8" style="text-align:center; color:var(--adm-text-muted); padding:48px;">No team members match the active filters.</td></tr>`
            : filteredUsers.map(u => {
                const isSelected = this.state.selectedPermissionUserId === u.id;
                return `
                    <tr data-perm-user-id="${u.id}" style="${isSelected ? 'background:#edf5f0;' : ''} cursor:pointer;" tabindex="0" role="row">
                        <td onclick="event.stopPropagation()"><input type="checkbox" aria-label="Select ${u.name}" ${isSelected ? 'checked' : ''}></td>
                        <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                                <div style="width:32px; height:32px; border-radius:50%; background:#1c4b3d; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:11px; flex-shrink:0;">
                                    ${u.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <div style="font-weight:600; color:var(--adm-text); font-size:13px;">${u.name}</div>
                                    <div style="font-size:11px; color:var(--adm-text-muted);">${u.title || u.role}</div>
                                </div>
                            </div>
                        </td>
                        <td style="font-size:12.5px; color:var(--adm-text-muted);">${u.email}</td>
                        <td><span class="adm-badge" style="${getRolePill(u.role)} font-size:10.5px;">${u.role}</span></td>
                        <td>${u.twoFa ? '<span class="adm-badge" style="background:#dcfce7; color:#15803d; font-size:10.5px;">✓ 2FA</span>' : '<span style="font-size:11.5px; color:var(--adm-text-muted);">N/A</span>'}</td>
                        <td><span class="adm-badge" style="background:${u.status === 'Active' ? '#dcfce7' : '#f1f5f9'}; color:${u.status === 'Active' ? '#15803d' : '#64748b'}; font-size:10px;">${u.status.toUpperCase()}</span></td>
                        <td style="font-size:12px; color:var(--adm-text-muted); white-space:nowrap;">${u.lastActive}</td>
                        <td onclick="event.stopPropagation()">
                            <button type="button" class="adm-btn ${isSelected ? 'adm-btn-primary' : 'adm-btn-outline'} perm-manage-btn" data-manage-user="${u.id}" style="padding:5px 12px; font-size:12px;">Manage</button>
                        </td>
                    </tr>
                `;
            }).join('');

        // IMPORTANT: Role Permissions inspector ONLY opens when a team member row is clicked (selectedPermissionUserId !== null)
        let inspectorHtml = '';
        const selectedMember = this.state.selectedPermissionUserId ? adminUsers.find(u => u.id === this.state.selectedPermissionUserId) : null;
        if (selectedMember) {
            const groups = [
                { title: 'MODERATION', items: ['Verification', 'Pitch Review', 'Users'] },
                { title: 'DEAL WORKFLOW', items: ['Introductions', 'Coordination', 'Deals'] },
                { title: 'CONTROL', items: ['Audit Logs', 'Risk & Flags'] }
            ];
            const isSuper = selectedMember.role === 'Super Admin';
            const groupHtml = groups.map(g => `
                <div style="margin-bottom:10px;">
                    <div style="font-size:10.5px; font-weight:700; color:var(--adm-text-muted); letter-spacing:0.5px; margin-bottom:6px;">${g.title}</div>
                    ${g.items.map(mod => {
                        const enabled = !!(this.state.permissionMatrix[mod] && this.state.permissionMatrix[mod][selectedMember.role]);
                        return `
                            <label style="display:flex; justify-content:space-between; align-items:center; padding:4px 0; font-size:12px; cursor:${isSuper ? 'not-allowed' : 'pointer'};">
                                <span style="display:flex; align-items:center; gap:8px; color:var(--adm-text); font-weight:500;">
                                    <input type="checkbox" data-perm-module="${mod}" data-perm-role="${selectedMember.role}" ${enabled ? 'checked' : ''} ${isSuper ? 'disabled' : ''} style="accent-color:#1c4b3d;">
                                    ${mod}
                                </span>
                                <span style="font-size:11px; color:${enabled ? '#15803d' : 'var(--adm-text-muted)'}; font-weight:500;">${enabled ? 'Full Access' : 'No Access'}</span>
                            </label>
                        `;
                    }).join('')}
                </div>
            `).join('');

            inspectorHtml = `
                <aside class="adm-card" id="permUserInspector" style="padding:20px; display:flex; flex-direction:column; gap:14px;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:1px solid var(--adm-border); padding-bottom:12px; gap:8px;">
                        <div>
                            <h3 style="font-size:14.5px; font-weight:700; margin:0; color:var(--adm-text);">Role Permissions · ${selectedMember.role}</h3>
                            <div style="font-size:11.5px; color:var(--adm-text-muted); margin-top:2px;">1 Member selected</div>
                        </div>
                        <button type="button" id="closePermPanelBtn" style="border:1px solid var(--adm-border); background:var(--adm-bg); width:28px; height:28px; border-radius:6px; font-size:14px; color:var(--adm-text-muted); cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0;" aria-label="Close role permissions">✕</button>
                    </div>

                    <div style="display:flex; align-items:center; gap:10px;">
                        <div style="width:38px; height:38px; border-radius:50%; background:#1c4b3d; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:13px; flex-shrink:0;">
                            ${selectedMember.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                            <div style="font-size:14px; font-weight:700; color:var(--adm-text);">${selectedMember.name}</div>
                            <div style="font-size:12px; color:var(--adm-text-muted);">${selectedMember.title || selectedMember.role}</div>
                        </div>
                    </div>

                    <div style="border-top:1px solid var(--adm-border); padding-top:12px;">
                        ${groupHtml}
                    </div>

                    <div style="border-top:1px solid var(--adm-border); padding-top:10px; display:flex; flex-direction:column; gap:5px; font-size:12px;">
                        <div style="display:flex; justify-content:space-between;"><span style="color:var(--adm-text-muted);">Max concurrent sessions</span><strong>1</strong></div>
                        <div style="display:flex; justify-content:space-between;"><span style="color:var(--adm-text-muted);">Allowed IPs</span><strong>Corporate VPN only</strong></div>
                        <div style="display:flex; justify-content:space-between;"><span style="color:var(--adm-text-muted);">Override approval required</span><strong>Yes</strong></div>
                    </div>

                    <div>
                        <button type="button" id="permSaveBtn" class="adm-btn adm-btn-primary" style="width:100%; padding:9px 14px; font-size:12.5px; margin-bottom:8px;">Save Permissions</button>
                        <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:6px;">
                            <button type="button" id="permEditScopeBtn" class="adm-btn adm-btn-outline" style="font-size:11px; padding:6px 4px;">Edit Scope</button>
                            <button type="button" id="permSessionHistBtn" class="adm-btn adm-btn-outline" style="font-size:11px; padding:6px 4px;">Sessions</button>
                            <button type="button" id="permRevokeBtn" class="adm-btn adm-btn-outline" style="font-size:11px; padding:6px 4px; color:#dc2626;">${selectedMember.status === 'Active' ? 'Revoke Access' : 'Restore Access'}</button>
                        </div>
                    </div>
                </aside>
            `;
        }

        return `
            <div style="font-size:12px; color:var(--adm-text-muted); margin-bottom:6px;">Home &rsaquo; Control &rsaquo; <span style="color:var(--adm-text); font-weight:500;">Roles &amp; Permissions</span></div>

            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
                <div>
                    <h1 style="font-size:1.5rem; font-weight:700; margin:0 0 4px 0; color:var(--adm-text);">Roles &amp; Permissions</h1>
                    <p style="color:var(--adm-text-muted); font-size:0.875rem; margin:0;">Configure role-based access control (RBAC), module permissions, and security policies for admin team members.</p>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <button type="button" id="permAccessAuditBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">Access Audit Log</button>
                    <button type="button" id="permCreateRoleBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">+ Create Custom Role</button>
                    <button type="button" id="permAddMemberBtn" class="adm-btn adm-btn-primary" style="padding:7px 14px; font-size:12.5px;">+ Add Team Member</button>
                </div>
            </div>

            <!-- Global Access Policy Banner -->
            <div class="adm-card" style="padding:11px 16px; margin-bottom:20px; background:#f8faf9; font-size:12.5px; color:var(--adm-text);">
                🔒 <strong>Global Access Policy:</strong> Two-Factor Authentication (2FA) enforced for all admin accounts · Session Timeout: 30 mins · IP Whitelisting active · Last reviewed today, 08:30 AM.
            </div>

            <!-- 4-Card Role Strip -->
            <div class="adm-users-kpis">
                ${roleCardsHtml}
            </div>

            <!-- User-Role Assignment Table + Click-to-Open Member Inspector -->
            <div class="adm-users-grid ${selectedMember ? 'with-profile' : ''}">
                <div class="adm-card" style="overflow-x:auto;">
                    <div style="padding:14px 18px; border-bottom:1px solid var(--adm-border); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                        <div style="font-weight:700; font-size:14px; color:var(--adm-text);">User-Role Assignment</div>
                        <div style="display:flex; flex-wrap:wrap; gap:8px;">
                            <select id="permFilterRole" style="padding:5px 10px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg); color:var(--adm-text); font-size:12px; outline:none;" aria-label="Filter by Role">
                                <option value="All" ${filterRole === 'All' ? 'selected' : ''}>Filter: All Roles</option>
                                <option value="Super Admin" ${filterRole === 'Super Admin' ? 'selected' : ''}>Super Admin</option>
                                <option value="Compliance Officer" ${filterRole === 'Compliance Officer' ? 'selected' : ''}>Compliance Officer</option>
                                <option value="Operations" ${filterRole === 'Operations' ? 'selected' : ''}>Operations</option>
                                <option value="Support" ${filterRole === 'Support' ? 'selected' : ''}>Support</option>
                            </select>
                            <select id="permFilterStatus" style="padding:5px 10px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg); color:var(--adm-text); font-size:12px; outline:none;" aria-label="Filter by Status">
                                <option value="All" ${filterStatus === 'All' ? 'selected' : ''}>Status: All</option>
                                <option value="Active" ${filterStatus === 'Active' ? 'selected' : ''}>Status: Active</option>
                                <option value="Inactive" ${filterStatus === 'Inactive' ? 'selected' : ''}>Status: Inactive</option>
                            </select>
                        </div>
                    </div>
                    <table class="adm-table" style="min-width:740px;">
                        <thead>
                            <tr>
                                <th style="width:36px;"><input type="checkbox" aria-label="Select all members"></th>
                                <th scope="col">User</th>
                                <th scope="col">Email</th>
                                <th scope="col">Assigned Role</th>
                                <th scope="col">Security</th>
                                <th scope="col">Status</th>
                                <th scope="col">Last Active</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody>${tbody}</tbody>
                    </table>
                    <div style="padding:12px 16px; border-top:1px solid var(--adm-border); font-size:12px; color:var(--adm-text-muted);">
                        Showing 1–${filteredUsers.length} of ${adminUsers.length} Team Members | 2FA Coverage: 100% of human users
                    </div>
                </div>
                ${inspectorHtml}
            </div>
        `;
    }

    attachPermissionsListeners() {
        document.querySelectorAll('tr[data-perm-user-id]').forEach(tr => {
            tr.addEventListener('click', () => {
                const clickedId = tr.dataset.permUserId;
                this.state.selectedPermissionUserId = this.state.selectedPermissionUserId === clickedId ? null : clickedId;
                this.renderModule();
            });
            tr.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const clickedId = tr.dataset.permUserId;
                    this.state.selectedPermissionUserId = this.state.selectedPermissionUserId === clickedId ? null : clickedId;
                    this.renderModule();
                }
            });
        });

        document.querySelectorAll('.perm-manage-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.state.selectedPermissionUserId = btn.dataset.manageUser;
                this.renderModule();
            });
        });

        const closeBtn = document.getElementById('closePermPanelBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.state.selectedPermissionUserId = null;
                this.renderModule();
            });
        }

        document.querySelectorAll('.perm-edit-role-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const role = btn.dataset.roleFilter;
                const match = (this.state.adminUsers || []).find(u => u.role === role);
                if (match) {
                    this.state.selectedPermissionUserId = match.id;
                    this.renderModule();
                }
            });
        });

        const filterRole = document.getElementById('permFilterRole');
        if (filterRole) {
            filterRole.addEventListener('change', (e) => {
                this.state.permFilterRole = e.target.value;
                this.state.selectedPermissionUserId = null;
                this.renderModule();
            });
        }
        const filterStatus = document.getElementById('permFilterStatus');
        if (filterStatus) {
            filterStatus.addEventListener('change', (e) => {
                this.state.permFilterStatus = e.target.value;
                this.state.selectedPermissionUserId = null;
                this.renderModule();
            });
        }

        document.querySelectorAll('[data-perm-module]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const mod = e.target.dataset.permModule;
                const role = e.target.dataset.permRole;
                if (role === 'Super Admin') return;
                this.state.permissionMatrix[mod][role] = e.target.checked;
                this.renderModule();
            });
        });

        const saveBtn = document.getElementById('permSaveBtn');
        if (saveBtn) saveBtn.addEventListener('click', () => this.showToast('Role permissions saved.', 'success'));
        const scopeBtn = document.getElementById('permEditScopeBtn');
        if (scopeBtn) scopeBtn.addEventListener('click', () => this.showToast('Access scope editor opened.', 'info'));
        const histBtn = document.getElementById('permSessionHistBtn');
        if (histBtn) histBtn.addEventListener('click', () => this.showToast('Active session: 192.168.1.101 (2FA verified).', 'info'));

        const revokeBtn = document.getElementById('permRevokeBtn');
        if (revokeBtn) {
            revokeBtn.addEventListener('click', () => {
                const member = (this.state.adminUsers || []).find(u => u.id === this.state.selectedPermissionUserId);
                if (member) {
                    member.status = member.status === 'Active' ? 'Inactive' : 'Active';
                    this.showToast(`${member.name} access ${member.status === 'Active' ? 'restored' : 'revoked'}.`, 'warning');
                    this.renderModule();
                }
            });
        }

        const auditBtn = document.getElementById('permAccessAuditBtn');
        if (auditBtn) {
            auditBtn.addEventListener('click', () => {
                this.state.activeModule = 'audit_logs';
                this.renderModule();
            });
        }
        const createRoleBtn = document.getElementById('permCreateRoleBtn');
        if (createRoleBtn) createRoleBtn.addEventListener('click', () => this.showToast('Custom role builder ready.', 'info'));
        const addMemberBtn = document.getElementById('permAddMemberBtn');
        if (addMemberBtn) {
            addMemberBtn.addEventListener('click', () => {
                const name = prompt('Enter team member name:');
                if (!name) return;
                const email = prompt('Enter team member email:');
                if (!email) return;
                const role = prompt('Enter role (Super Admin / Compliance Officer / Operations / Support):', 'Operations') || 'Operations';
                this.state.adminUsers.push({
                    id: 'u' + (this.state.adminUsers.length + 1),
                    name,
                    title: role,
                    email,
                    role,
                    twoFa: true,
                    status: 'Active',
                    lastActive: 'Just now'
                });
                this.showToast(`${name} added to Admin Console.`, 'success');
                this.renderModule();
            });
        }
    }

    attachPlaceholderListeners(moduleName) {
        const viewSpecBtn = document.getElementById('viewSpecBtn');
        if (viewSpecBtn) {
            viewSpecBtn.addEventListener('click', () => {
                this.showSpecModal(moduleName);
            });
        }
    }

    showSpecModal(moduleName) {
        // Remove existing modal if any
        const existing = document.getElementById('admSpecModal');
        if (existing) existing.remove();

        const title = moduleName.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        
        const specs = {
            users: {
                title: 'Users Management Module',
                description: 'Manage startup founders, individual investors, and corporate entity accounts.',
                features: [
                    'Unified directory with role badges (Angel, VC, Founder, Admin)',
                    'KYC status integration and manual override controls',
                    'Activity log link and transaction history viewer',
                    'Account suspension and password reset triggers'
                ]
            }
        };

        const spec = specs[moduleName] || {
            title: `${title} Module`,
            description: `Operating protocol and interface specifications for the ${title} workflow.`,
            features: [
                'Entity data visualization and grid system',
                'Status state transitions and approval logs',
                'Operational filtering and sorting systems',
                'Data export capability (CSV/PDF formats)'
            ]
        };

        const modalHtml = `
            <div id="admSpecModal" style="position: fixed; inset: 0; background: rgba(15, 23, 42, 0.4); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 9999; animation: fadeIn 0.2s ease-out;">
                <div class="adm-card" style="width: 500px; max-width: 90%; background: var(--adm-surface); box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04); border: 1px solid var(--adm-border); border-radius: 12px; overflow: hidden; transform: translateY(0); transition: transform 0.2s;">
                    <div style="padding: 20px 24px; border-bottom: 1px solid var(--adm-border); display: flex; justify-content: space-between; align-items: center; background: var(--adm-bg);">
                        <h3 style="font-size: 16px; font-weight: 600; color: var(--adm-text); margin: 0;">📋 Technical Specification</h3>
                        <button id="closeSpecModalBtn" style="border: none; background: none; font-size: 20px; color: var(--adm-text-muted); cursor: pointer; padding: 0;">✕</button>
                    </div>
                    <div style="padding: 24px;">
                        <h4 style="font-size: 18px; font-weight: 700; color: var(--adm-text); margin: 0 0 8px 0;">${spec.title}</h4>
                        <p style="font-size: 14px; color: var(--adm-text-muted); margin: 0 0 20px 0; line-height: 1.5;">${spec.description}</p>
                        
                        <h5 style="font-size: 12px; font-weight: 600; color: var(--adm-text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin: 0 0 10px 0;">Key Requirements</h5>
                        <ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px;">
                            ${spec.features.map(f => `<li style="font-size: 13px; color: var(--adm-text); line-height: 1.4;">${f}</li>`).join('')}
                        </ul>
                    </div>
                    <div style="padding: 16px 24px; border-top: 1px solid var(--adm-border); text-align: right; background: var(--adm-bg);">
                        <button id="confirmSpecModalBtn" class="adm-btn adm-btn-primary" style="font-size: 13px; padding: 8px 18px;">Understood</button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHtml);

        const modal = document.getElementById('admSpecModal');
        const closeBtn = document.getElementById('closeSpecModalBtn');
        const confirmBtn = document.getElementById('confirmSpecModalBtn');

        const closeModal = () => {
            modal.style.opacity = '0';
            setTimeout(() => modal.remove(), 200);
        };

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (confirmBtn) confirmBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    getUsersHtml() {
        const users = this.state.usersQueue || [];
        const total = users.length;
        const investorsCount = users.filter(u => u.role === 'Investor').length;
        const foundersCount = users.filter(u => u.role === 'Entrepreneur').length;
        const teamCount = users.filter(u => u.role === 'Admin' || u.role === 'System').length;
        const flaggedCount = users.filter(u => u.kycStatus === 'Failed' || u.status === 'Inactive' || u.status === 'Suspended').length;
        const activeCount = users.filter(u => u.status === 'Active').length;
        const pendingKyc = users.filter(u => u.kycStatus === 'Pending' || u.kycStatus === 'Failed').length;

        const activeTab = this.state.usersActiveTab || 'all';
        const filterRole = this.state.usersFilterRole || 'All';
        const filterKyc = this.state.usersFilterKyc || 'All';
        const filterStatus = this.state.usersFilterStatus || 'All';
        const filterRisk = this.state.usersFilterRisk || 'All';

        let filtered = users.filter(u => {
            if (activeTab === 'investors' && u.role !== 'Investor') return false;
            if (activeTab === 'founders' && u.role !== 'Entrepreneur') return false;
            if (activeTab === 'team' && u.role !== 'Admin' && u.role !== 'System') return false;
            if (activeTab === 'flagged' && u.kycStatus !== 'Failed' && u.status === 'Active') return false;

            if (filterRole !== 'All' && u.role !== filterRole) return false;
            if (filterKyc !== 'All' && u.kycStatus !== filterKyc) return false;
            if (filterStatus !== 'All' && u.status !== filterStatus) return false;
            if (filterRisk !== 'All' && (u.riskTier || 'Low') !== filterRisk) return false;
            return true;
        });

        const getRolePill = (role) => {
            if (role === 'Investor') return 'background:#fef3c7; color:#92400e; border:1px solid #fde68a;';
            if (role === 'Entrepreneur') return 'background:#e0f2fe; color:#0369a1; border:1px solid #bae6fd;';
            if (role === 'Admin') return 'background:#ede9fe; color:#5b21b6; border:1px solid #ddd6fe;';
            return 'background:#f1f5f9; color:#475569; border:1px solid #e2e8f0;';
        };

        const getKycBadge = (u) => {
            if (u.kycStatus === 'Cleared') {
                return `<span class="adm-badge" style="background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;">CLEARED</span>`;
            }
            if (u.kycStatus === 'Pending') {
                return `<span class="adm-badge" style="background:#fef3c7; color:#b45309; border:1px solid #fde68a;">PENDING</span>`;
            }
            return `
                <div style="display:flex; flex-direction:column; align-items:flex-start; gap:3px;">
                    <span class="adm-badge" style="background:#fee2e2; color:#b91c1c; border:1px solid #fecaca;">FAILED KYC</span>
                    ${u.kycSubnote ? `<span style="font-size:11px; color:#dc2626; font-weight:500;">${u.kycSubnote}</span>` : ''}
                </div>
            `;
        };

        const getActivityBadge = (status) => {
            if (status === 'Active') {
                return `<span class="adm-badge" style="background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;">ACTIVE</span>`;
            }
            return `<span class="adm-badge" style="background:#f1f5f9; color:#64748b; border:1px solid #e2e8f0;">${status.toUpperCase()}</span>`;
        };

        const getAvatarBg = (u) => {
            if (u.kycStatus === 'Failed') return '#1c4b3d';
            if (u.role === 'Entrepreneur') return '#0f766e';
            if (u.role === 'Admin' || u.role === 'System') return '#1e3a32';
            return '#1c4b3d';
        };

        const tbody = filtered.length === 0
            ? `<tr><td colspan="8" style="text-align:center; color:var(--adm-text-muted); padding:48px;">No users match the active filters.</td></tr>`
            : filtered.map(u => {
                const isSelected = this.state.selectedUserId === u.id;
                const actionLabel = u.kycStatus === 'Failed' || u.kycStatus === 'Pending' ? 'Review' : 'Edit';
                return `
                    <tr data-user-id="${u.id}" style="${isSelected ? 'background:#edf5f0;' : ''} cursor:pointer;" tabindex="0" role="row">
                        <td onclick="event.stopPropagation()"><input type="checkbox" class="user-row-check" data-check-id="${u.id}" aria-label="Select user ${u.name}" ${isSelected ? 'checked' : ''}></td>
                        <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                                <div style="width:34px; height:34px; border-radius:50%; background:${getAvatarBg(u)}; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:12px; flex-shrink:0;">
                                    ${u.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <div style="font-weight:600; color:var(--adm-text); font-size:13px;">${u.name}</div>
                                    <div style="font-size:11px; color:var(--adm-text-muted);">${u.email}</div>
                                </div>
                            </div>
                        </td>
                        <td><span class="adm-badge" style="${getRolePill(u.role)} text-transform:uppercase; font-size:10px; letter-spacing:0.4px;">${u.role}</span></td>
                        <td>${getKycBadge(u)}</td>
                        <td>${getActivityBadge(u.status)}</td>
                        <td style="font-size:12.5px; color:var(--adm-text); font-weight:500;">${u.portfolioSummary || u.company || 'Self'}</td>
                        <td style="color:var(--adm-text-muted); font-size:12px; white-space:nowrap;">${u.joined}</td>
                        <td onclick="event.stopPropagation()">
                            <div style="display:flex; align-items:center; gap:6px;">
                                <button type="button" class="adm-btn ${isSelected ? 'adm-btn-primary' : 'adm-btn-outline'} user-action-open-btn" data-open-user="${u.id}" style="padding:5px 12px; font-size:12px;">${actionLabel}</button>
                                <button type="button" class="adm-btn adm-btn-outline user-more-btn" data-more-user="${u.id}" style="padding:5px 8px; font-size:12px;" aria-label="More actions for ${u.name}">···</button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');

        // IMPORTANT: User Profile panel ONLY opens when a user is clicked (selectedUserId !== null)
        let profilePanelHtml = '';
        const selectedUser = this.state.selectedUserId ? users.find(u => u.id === this.state.selectedUserId) : null;
        if (selectedUser) {
            const kycBanner = selectedUser.kycStatus === 'Cleared'
                ? `<span class="adm-badge" style="background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;">● KYC Verified &amp; Cleared</span>`
                : selectedUser.kycStatus === 'Pending'
                    ? `<span class="adm-badge" style="background:#fef3c7; color:#b45309; border:1px solid #fde68a;">● KYC Verification Pending</span>`
                    : `<span class="adm-badge" style="background:#fee2e2; color:#b91c1c; border:1px solid #fecaca;">● KYC Verification Failed</span>`;

            const idMatchStatus = selectedUser.kycStatus === 'Failed'
                ? `<div style="text-align:right;"><div style="font-size:12px; font-weight:600; color:#b45309;">Address Mismatch</div><div style="font-size:11px; color:var(--adm-text-muted);">${selectedUser.kycSubnote || 'Submitted utility bill mismatch'}</div></div>`
                : selectedUser.kycStatus === 'Pending'
                    ? `<span style="font-size:12px; font-weight:600; color:#b45309;">In Review</span>`
                    : `<span style="font-size:12px; font-weight:600; color:#15803d;">Cleared</span>`;

            profilePanelHtml = `
                <aside class="adm-card" id="userProfileInspector" style="padding:20px; display:flex; flex-direction:column; gap:18px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--adm-border); padding-bottom:14px;">
                        <h3 style="font-size:15px; font-weight:700; margin:0; color:var(--adm-text);">User Profile: ${selectedUser.name}</h3>
                        <button type="button" id="closeUserPanelBtn" style="border:1px solid var(--adm-border); background:var(--adm-bg); width:28px; height:28px; border-radius:6px; font-size:14px; color:var(--adm-text-muted); cursor:pointer; display:flex; align-items:center; justify-content:center;" aria-label="Close user profile">✕</button>
                    </div>

                    <div style="display:flex; gap:12px; align-items:center;">
                        <div style="width:46px; height:46px; border-radius:50%; background:#1c4b3d; color:#fff; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:700; flex-shrink:0;">
                            ${selectedUser.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                        </div>
                        <div style="min-width:0;">
                            <div style="font-size:15px; font-weight:700; color:var(--adm-text);">${selectedUser.name}</div>
                            <div style="font-size:12px; color:var(--adm-text-muted); margin-bottom:6px;">${selectedUser.investorType || selectedUser.role} · ID: ${selectedUser.id.toUpperCase()}</div>
                            ${kycBanner}
                        </div>
                    </div>

                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                        <button type="button" class="adm-btn adm-btn-primary" id="resolveUserKycBtn" style="font-size:12px; padding:7px 12px;">${selectedUser.kycStatus === 'Cleared' ? 'Re-Verify KYC' : 'Resolve KYC'}</button>
                        <button type="button" class="adm-btn adm-btn-outline" id="sendUserMessageBtn" style="font-size:12px; padding:7px 12px;">Send Message</button>
                        <button type="button" class="adm-btn adm-btn-outline" id="viewUserActivityBtn" style="font-size:12px; padding:7px 12px;">View Activity Log</button>
                    </div>

                    <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:10px; padding:12px; background:#f8faf9; border:1px solid var(--adm-border); border-radius:8px; font-size:12px;">
                        <div style="min-width:0;">
                            <div style="color:var(--adm-text-muted); font-size:11px; margin-bottom:2px;">Email</div>
                            <div style="font-weight:600; color:var(--adm-text); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${selectedUser.email}">${selectedUser.email}</div>
                        </div>
                        <div style="min-width:0;">
                            <div style="color:var(--adm-text-muted); font-size:11px; margin-bottom:2px;">Phone</div>
                            <div style="font-weight:600; color:var(--adm-text);">${selectedUser.phone || 'N/A'}</div>
                        </div>
                        <div style="min-width:0;">
                            <div style="color:var(--adm-text-muted); font-size:11px; margin-bottom:2px;">Location</div>
                            <div style="font-weight:600; color:var(--adm-text);">${selectedUser.location || 'India'}</div>
                        </div>
                    </div>

                    <div>
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 10px 0;">KYC &amp; Risk Check</h4>
                        <div style="display:flex; flex-direction:column; gap:10px; font-size:12.5px;">
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <span style="color:var(--adm-text);">✅ AML &amp; Sanctions Check</span>
                                <span style="font-weight:600; color:#15803d;">Cleared</span>
                            </div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                                <span style="color:var(--adm-text);">${selectedUser.kycStatus === 'Cleared' ? '✅' : '⚠️'} Identity Document Match</span>
                                ${idMatchStatus}
                            </div>
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <span style="color:var(--adm-text);">✅ OFAC Watchlist Check</span>
                                <span style="font-weight:600; color:#15803d;">Clear</span>
                            </div>
                        </div>
                    </div>

                    <div style="border-top:1px solid var(--adm-border); padding-top:14px;">
                        <h4 style="font-size:12px; font-weight:700; color:var(--adm-text); margin:0 0 10px 0;">Financial Profile</h4>
                        <div style="display:flex; flex-direction:column; gap:8px; font-size:12.5px;">
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Account Type</span><span style="font-weight:600; color:var(--adm-text); text-align:right;">${selectedUser.accountType || selectedUser.role}</span></div>
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Invested / Committed</span><span style="font-weight:600; color:var(--adm-text); text-align:right;">${selectedUser.committedAmount || selectedUser.portfolioSummary || 'N/A'}</span></div>
                            <div style="display:flex; justify-content:space-between; gap:8px;"><span style="color:var(--adm-text-muted);">Active Data Rooms Accessed</span><span style="font-weight:600; color:var(--adm-text); text-align:right;">${selectedUser.dataRoomsAccessed || '0 VDRs'}</span></div>
                        </div>
                    </div>

                    <div style="border-top:1px solid var(--adm-border); padding-top:14px; display:flex; flex-direction:column; gap:10px;">
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                            <div>
                                <label style="font-size:11px; font-weight:600; color:var(--adm-text-muted); display:block; margin-bottom:4px;">KYC Override</label>
                                <select id="userKycOverride" style="width:100%; padding:7px 8px; border-radius:6px; border:1px solid var(--adm-border); background:var(--adm-bg); color:var(--adm-text); font-size:12px;">
                                    <option value="Cleared" ${selectedUser.kycStatus === 'Cleared' ? 'selected' : ''}>Cleared</option>
                                    <option value="Pending" ${selectedUser.kycStatus === 'Pending' ? 'selected' : ''}>Pending</option>
                                    <option value="Failed" ${selectedUser.kycStatus === 'Failed' ? 'selected' : ''}>Failed</option>
                                </select>
                            </div>
                            <div>
                                <label style="font-size:11px; font-weight:600; color:var(--adm-text-muted); display:block; margin-bottom:4px;">Role Type</label>
                                <select id="userRoleOverride" style="width:100%; padding:7px 8px; border-radius:6px; border:1px solid var(--adm-border); background:var(--adm-bg); color:var(--adm-text); font-size:12px;">
                                    <option value="Investor" ${selectedUser.role === 'Investor' ? 'selected' : ''}>Investor</option>
                                    <option value="Entrepreneur" ${selectedUser.role === 'Entrepreneur' ? 'selected' : ''}>Entrepreneur</option>
                                    <option value="Admin" ${selectedUser.role === 'Admin' ? 'selected' : ''}>Admin</option>
                                    <option value="System" ${selectedUser.role === 'System' ? 'selected' : ''}>System</option>
                                </select>
                            </div>
                        </div>
                        <div style="display:flex; gap:8px;">
                            <button type="button" class="adm-btn ${selectedUser.status === 'Active' ? 'adm-btn-outline' : 'adm-btn-primary'}" id="toggleUserStatusBtn" style="flex:1; font-size:12px; padding:7px 8px;">${selectedUser.status === 'Active' ? 'Suspend User' : 'Activate User'}</button>
                            <button type="button" class="adm-btn adm-btn-outline" id="resetPasswordBtn" style="flex:1; font-size:12px; padding:7px 8px;">Reset Password</button>
                        </div>
                        <div>
                            <label style="font-size:11px; font-weight:600; color:var(--adm-text-muted); display:block; margin-bottom:4px;">Compliance Notes</label>
                            <textarea id="userAdminNotes" style="width:100%; height:64px; padding:8px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-bg); color:var(--adm-text); font-size:12px; outline:none; resize:vertical;" placeholder="Enter compliance or override notes...">${selectedUser.notes || ''}</textarea>
                        </div>
                    </div>
                </aside>
            `;
        }

        return `
            <div style="font-size:12px; color:var(--adm-text-muted); margin-bottom:6px;">Home &rsaquo; Users &rsaquo; <span style="color:var(--adm-text); font-weight:500;">Directory</span></div>

            <div style="margin-bottom:20px;">
                <h1 style="font-size:1.5rem; font-weight:700; margin:0 0 4px 0; color:var(--adm-text);">User Directory</h1>
                <p style="color:var(--adm-text-muted); font-size:0.875rem; margin:0;">Manage founders, investors, platform team accounts, verification tiers, and access control.</p>
            </div>

            <!-- 4-Card KPI Strip -->
            <div class="adm-users-kpis">
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Total Registered Users</div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:8px;">
                        <div>
                            <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${total}</div>
                            <div style="font-size:11.5px; color:#15803d; font-weight:600; margin-top:6px;">↗ +14.2% MoM</div>
                        </div>
                        <div style="text-align:right;">
                            <svg width="64" height="26" viewBox="0 0 64 26" fill="none" aria-hidden="true"><path d="M2 22 L16 14 L28 17 L44 8 L62 4" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            <div style="font-size:11px; color:var(--adm-text-muted); margin-top:2px;">Active: ${activeCount}</div>
                        </div>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Active Investors</div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:8px;">
                        <div>
                            <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${investorsCount}</div>
                            <div style="font-size:11.5px; color:var(--adm-text-muted); margin-top:6px;">Deploying capital</div>
                        </div>
                        <div style="text-align:right;">
                            <svg width="64" height="26" viewBox="0 0 64 26" fill="none" aria-hidden="true"><path d="M2 20 L18 16 L32 13 L48 9 L62 5" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            <div style="font-size:11px; color:var(--adm-text-muted); margin-top:2px;">Verified Tier</div>
                        </div>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Active Entrepreneurs</div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:8px;">
                        <div>
                            <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${foundersCount}</div>
                            <div style="font-size:11.5px; color:var(--adm-text-muted); margin-top:6px;">Active dealrooms</div>
                        </div>
                        <div style="text-align:right;">
                            <svg width="64" height="26" viewBox="0 0 64 26" fill="none" aria-hidden="true"><path d="M2 22 L20 18 L34 11 L48 12 L62 4" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            <div style="font-size:11px; color:var(--adm-text-muted); margin-top:2px;">Pre-Seed to Series B</div>
                        </div>
                    </div>
                </div>
                <div class="adm-card" style="padding:16px 18px;">
                    <div style="font-size:12px; color:var(--adm-text-muted); font-weight:500; margin-bottom:8px;">Pending KYC &amp; Verification</div>
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:8px;">
                        <div>
                            <div style="font-size:1.65rem; font-weight:700; color:var(--adm-text); line-height:1.1;">${pendingKyc}</div>
                            <div style="font-size:11.5px; color:#dc2626; font-weight:600; margin-top:6px;">${users.filter(u => u.kycStatus === 'Failed').length} critical flags</div>
                        </div>
                        <div style="text-align:right;">
                            <svg width="64" height="26" viewBox="0 0 64 26" fill="none" aria-hidden="true"><path d="M2 8 L16 14 L28 6 L44 19 L62 16" stroke="#dc2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            <div style="font-size:11px; color:var(--adm-text-muted); margin-top:2px;">Avg. turnaround: 1.4h</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Directory Tabs -->
            <div class="adm-users-tabs" role="tablist">
                <button type="button" class="adm-users-tab ${activeTab === 'all' ? 'active' : ''}" data-user-tab="all">All Users (${total})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'investors' ? 'active' : ''}" data-user-tab="investors">Investors (${investorsCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'founders' ? 'active' : ''}" data-user-tab="founders">Founders (${foundersCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'team' ? 'active' : ''}" data-user-tab="team">Team &amp; Admins (${teamCount})</button>
                <button type="button" class="adm-users-tab ${activeTab === 'flagged' ? 'active' : ''}" data-user-tab="flagged">Flagged / Suspended (${flaggedCount})</button>
            </div>

            <!-- Filter & Actions Toolbar -->
            <div class="adm-users-toolbar">
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <select id="userFilterRole" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Role">
                        <option value="All" ${filterRole === 'All' ? 'selected' : ''}>Role: All</option>
                        <option value="Investor" ${filterRole === 'Investor' ? 'selected' : ''}>Investor</option>
                        <option value="Entrepreneur" ${filterRole === 'Entrepreneur' ? 'selected' : ''}>Entrepreneur</option>
                        <option value="Admin" ${filterRole === 'Admin' ? 'selected' : ''}>Admin</option>
                        <option value="System" ${filterRole === 'System' ? 'selected' : ''}>System</option>
                    </select>
                    <select id="userFilterKyc" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by KYC status">
                        <option value="All" ${filterKyc === 'All' ? 'selected' : ''}>KYC Status: All</option>
                        <option value="Cleared" ${filterKyc === 'Cleared' ? 'selected' : ''}>Cleared</option>
                        <option value="Pending" ${filterKyc === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="Failed" ${filterKyc === 'Failed' ? 'selected' : ''}>Failed</option>
                    </select>
                    <select id="userFilterStatus" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Account status">
                        <option value="All" ${filterStatus === 'All' ? 'selected' : ''}>Account: All</option>
                        <option value="Active" ${filterStatus === 'Active' ? 'selected' : ''}>Active</option>
                        <option value="Inactive" ${filterStatus === 'Inactive' ? 'selected' : ''}>Inactive</option>
                    </select>
                    <select id="userFilterRisk" style="padding:7px 12px; border:1px solid var(--adm-border); border-radius:6px; background:var(--adm-surface); color:var(--adm-text); font-size:12.5px; outline:none;" aria-label="Filter by Risk Tier">
                        <option value="All" ${filterRisk === 'All' ? 'selected' : ''}>Risk Tier: All</option>
                        <option value="Low" ${filterRisk === 'Low' ? 'selected' : ''}>Low</option>
                        <option value="Medium" ${filterRisk === 'Medium' ? 'selected' : ''}>Medium</option>
                        <option value="High" ${filterRisk === 'High' ? 'selected' : ''}>High</option>
                    </select>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <button type="button" id="usersBulkActionsBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">Bulk Actions ▾</button>
                    <button type="button" id="usersExportCsvBtn" class="adm-btn adm-btn-outline" style="padding:7px 12px; font-size:12.5px;">↓ Export CSV</button>
                    <button type="button" id="addUserBtn" class="adm-btn adm-btn-primary" style="padding:7px 14px; font-size:12.5px;">+ Add User</button>
                </div>
            </div>

            <!-- Table + Click-to-Open User Profile Panel -->
            <div class="adm-users-grid ${selectedUser ? 'with-profile' : ''}">
                <div class="adm-card" style="overflow-x:auto;">
                    <table class="adm-table" style="min-width:720px;">
                        <thead>
                            <tr>
                                <th style="width:36px;"><input type="checkbox" id="usersSelectAll" aria-label="Select all users"></th>
                                <th scope="col">User</th>
                                <th scope="col">Role</th>
                                <th scope="col">KYC Status</th>
                                <th scope="col">Activity</th>
                                <th scope="col">Portfolio / Deals</th>
                                <th scope="col">Joined</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody>${tbody}</tbody>
                    </table>
                    <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 16px; border-top:1px solid var(--adm-border); font-size:12px; color:var(--adm-text-muted);">
                        <span>Showing 1–${filtered.length} of ${total} users</span>
                        <span>Page 1 of 1</span>
                    </div>
                </div>
                ${profilePanelHtml}
            </div>
        `;
    }

    attachUsersListeners() {
        // Click user row or Review/Edit button to open (or toggle) User Profile panel
        document.querySelectorAll('tr[data-user-id]').forEach(tr => {
            tr.addEventListener('click', () => {
                const clickedId = tr.dataset.userId;
                this.state.selectedUserId = this.state.selectedUserId === clickedId ? null : clickedId;
                this.renderModule();
            });
            tr.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const clickedId = tr.dataset.userId;
                    this.state.selectedUserId = this.state.selectedUserId === clickedId ? null : clickedId;
                    this.renderModule();
                }
            });
        });

        document.querySelectorAll('.user-action-open-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.state.selectedUserId = btn.dataset.openUser;
                this.renderModule();
            });
        });

        document.querySelectorAll('.user-more-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.state.selectedUserId = btn.dataset.moreUser;
                this.renderModule();
            });
        });

        // Segment tabs
        document.querySelectorAll('[data-user-tab]').forEach(tab => {
            tab.addEventListener('click', () => {
                this.state.usersActiveTab = tab.dataset.userTab;
                this.state.selectedUserId = null;
                this.renderModule();
            });
        });

        // Close profile panel
        const closeBtn = document.getElementById('closeUserPanelBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.state.selectedUserId = null;
                this.renderModule();
            });
        }

        // Dropdown filters
        const filterRole = document.getElementById('userFilterRole');
        if (filterRole) {
            filterRole.addEventListener('change', (e) => {
                this.state.usersFilterRole = e.target.value;
                this.state.selectedUserId = null;
                this.renderModule();
            });
        }
        const filterKyc = document.getElementById('userFilterKyc');
        if (filterKyc) {
            filterKyc.addEventListener('change', (e) => {
                this.state.usersFilterKyc = e.target.value;
                this.state.selectedUserId = null;
                this.renderModule();
            });
        }
        const filterStatus = document.getElementById('userFilterStatus');
        if (filterStatus) {
            filterStatus.addEventListener('change', (e) => {
                this.state.usersFilterStatus = e.target.value;
                this.state.selectedUserId = null;
                this.renderModule();
            });
        }
        const filterRisk = document.getElementById('userFilterRisk');
        if (filterRisk) {
            filterRisk.addEventListener('change', (e) => {
                this.state.usersFilterRisk = e.target.value;
                this.state.selectedUserId = null;
                this.renderModule();
            });
        }

        // Toolbar buttons
        const bulkBtn = document.getElementById('usersBulkActionsBtn');
        if (bulkBtn) {
            bulkBtn.addEventListener('click', () => {
                const checked = document.querySelectorAll('.user-row-check:checked').length;
                this.showToast(checked > 0 ? `Bulk action menu ready for ${checked} selected user(s).` : 'Select one or more users first to run bulk actions.', 'info');
            });
        }
        const exportBtn = document.getElementById('usersExportCsvBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                this.showToast('User directory CSV exported.', 'success');
            });
        }

        // Add user trigger
        const addUserBtn = document.getElementById('addUserBtn');
        if (addUserBtn) {
            addUserBtn.addEventListener('click', () => {
                const name = prompt("Enter new user's full name:");
                if (!name) return;
                const email = prompt("Enter new user's email address:");
                if (!email) return;
                const role = prompt("Enter user role (Investor/Entrepreneur/Admin):", "Investor");
                const newUser = {
                    id: 'usr-' + (this.state.usersQueue.length + 1),
                    name,
                    email,
                    phone: 'Pending',
                    location: 'India',
                    role: role || 'Investor',
                    kycStatus: 'Pending',
                    status: 'Active',
                    riskTier: 'Low',
                    portfolioSummary: 'Onboarding',
                    accountType: role || 'Investor',
                    committedAmount: 'N/A',
                    dataRoomsAccessed: '0 VDRs',
                    joined: new Date().toISOString().split('T')[0],
                    company: 'Self',
                    lastActive: 'Just now',
                    notes: 'Newly added via admin dashboard.'
                };
                this.state.usersQueue.push(newUser);
                this.showToast(`User ${name} created successfully!`, 'success');
                this.renderModule();
            });
        }

        // Profile panel actions
        const resolveBtn = document.getElementById('resolveUserKycBtn');
        if (resolveBtn) {
            resolveBtn.addEventListener('click', () => {
                const user = this.state.usersQueue.find(u => u.id === this.state.selectedUserId);
                if (user) {
                    user.kycStatus = 'Cleared';
                    user.kycSubnote = '';
                    user.verifiedAt = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
                    this.showToast(`KYC resolved and cleared for ${user.name}.`, 'success');
                    this.renderModule();
                }
            });
        }
        const msgBtn = document.getElementById('sendUserMessageBtn');
        if (msgBtn) {
            msgBtn.addEventListener('click', () => {
                const user = this.state.usersQueue.find(u => u.id === this.state.selectedUserId);
                if (user) {
                    this.showToast(`Direct compliance message composer opened for ${user.email}.`, 'info');
                }
            });
        }
        const activityBtn = document.getElementById('viewUserActivityBtn');
        if (activityBtn) {
            activityBtn.addEventListener('click', () => {
                const user = this.state.usersQueue.find(u => u.id === this.state.selectedUserId);
                if (user) {
                    this.showToast(`Last active: ${user.lastActive} · ${user.dataRoomsAccessed || '0 VDRs'} accessed.`, 'info');
                }
            });
        }

        // KYC override dropdown
        const userKycOverride = document.getElementById('userKycOverride');
        if (userKycOverride) {
            userKycOverride.addEventListener('change', (e) => {
                const user = this.state.usersQueue.find(u => u.id === this.state.selectedUserId);
                if (user) {
                    user.kycStatus = e.target.value;
                    if (e.target.value === 'Cleared') user.kycSubnote = '';
                    this.showToast(`KYC status for ${user.name} updated to "${user.kycStatus}".`, 'success');
                    this.renderModule();
                }
            });
        }

        // Role override dropdown
        const userRoleOverride = document.getElementById('userRoleOverride');
        if (userRoleOverride) {
            userRoleOverride.addEventListener('change', (e) => {
                const user = this.state.usersQueue.find(u => u.id === this.state.selectedUserId);
                if (user) {
                    user.role = e.target.value;
                    this.showToast(`Role type for ${user.name} updated to "${user.role}".`, 'success');
                    this.renderModule();
                }
            });
        }

        // Status override toggle button
        const toggleUserStatusBtn = document.getElementById('toggleUserStatusBtn');
        if (toggleUserStatusBtn) {
            toggleUserStatusBtn.addEventListener('click', () => {
                const user = this.state.usersQueue.find(u => u.id === this.state.selectedUserId);
                if (user) {
                    user.status = user.status === 'Active' ? 'Inactive' : 'Active';
                    this.showToast(`User ${user.name} has been ${user.status === 'Active' ? 'activated' : 'suspended'}.`, 'warning');
                    this.renderModule();
                }
            });
        }

        // Reset password trigger
        const resetPasswordBtn = document.getElementById('resetPasswordBtn');
        if (resetPasswordBtn) {
            resetPasswordBtn.addEventListener('click', () => {
                const user = this.state.usersQueue.find(u => u.id === this.state.selectedUserId);
                if (user) {
                    this.showToast(`Password reset link dispatched to ${user.email}.`, 'info');
                }
            });
        }

        // Admin notes change
        const userAdminNotes = document.getElementById('userAdminNotes');
        if (userAdminNotes) {
            userAdminNotes.addEventListener('blur', (e) => {
                const user = this.state.usersQueue.find(u => u.id === this.state.selectedUserId);
                if (user) {
                    user.notes = e.target.value;
                    this.showToast(`Audit notes saved for ${user.name}.`, 'success');
                }
            });
        }
    }
}
