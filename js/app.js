import HomeView from './views/HomeView.js';
import LoginView from './views/LoginView.js';
import ForgotPasswordView from './views/ForgotPasswordView.js';
import SignupView from './views/SignupView.js';
import OnboardingView from './views/OnboardingView.js';
import EntrepreneurDashboardView from './views/EntrepreneurDashboardView.js?v=5';
import InvestorDashboardView from './views/InvestorDashboardView.js?v=4';
import AdminDashboardView from './views/AdminDashboardView.js';
import PrivacyView from './views/PrivacyView.js';
import TermsView from './views/TermsView.js';
import NotFoundView from './views/NotFoundView.js';
import FounderApplyView from './views/FounderApplyView.js';
import InvestorApplyView from './views/InvestorApplyView.js';
import HowItWorksView from './views/HowItWorksView.js';
import WhyUsView from './views/WhyUsView.js';
import SuccessView from './views/SuccessView.js';
import AboutView from './views/AboutView.js';
import FAQView from './views/FAQView.js';
import SecurityView from './views/SecurityView.js';
import ContactView from './views/ContactView.js';
import PricingView from './views/PricingView.js';
import RefundPolicyView from './views/RefundPolicyView.js';
import RiskDisclosureView from './views/RiskDisclosureView.js';
import GrievanceRedressalView from './views/GrievanceRedressalView.js';
import { apiRequest, clearLocalAuthStorage } from './utils/api.js';

const DEMO_ACCOUNT_EMAILS = new Set([
    'founder@fundingeasy.in',
    'founder-b@fundingeasy.in',
    'investor@fundingeasy.in',
    'admin@fundingeasy.in'
]);

// Simple SPA Router
const routes = {
    '/': HomeView,
    '/login': LoginView,
    '/forgot-password': ForgotPasswordView,
    '/signup': SignupView,
    '/onboarding': OnboardingView,
    '/dashboard/entrepreneur': EntrepreneurDashboardView,
    '/dashboard/investor': InvestorDashboardView,
    '/dashboard/admin': AdminDashboardView,
    '/privacy': PrivacyView,
    '/terms': TermsView,
    '/how-it-works': HowItWorksView,
    '/why-us': WhyUsView,
    '/success': SuccessView,
    '/about': AboutView,
    '/faq': FAQView,
    '/security': SecurityView,
    '/contact': ContactView,
    '/pricing': PricingView,
    '/refund-policy': RefundPolicyView,
    '/risk-disclosure': RiskDisclosureView,
    '/grievance-redressal': GrievanceRedressalView
};

const ROUTE_DESCRIPTIONS = {
    '/': 'Private, KYC-verified capital matching connecting Indian founders and mandate-fit investors through 9:16 video pitches and permission-gated diligence.',
    '/pricing': 'Transparent, outcome-aligned pricing for founders and controlled diligence workspace access for verified investors on Funding Easy.',
    '/how-it-works': 'Four steps from KYC verification and 9:16 video pitch upload to double opt-in investor introductions and diligence.',
    '/security': 'How Funding Easy protects founder pitch materials, KYC credentials, and Virtual Data Rooms with permission-gated access.',
    '/faq': 'Answers to common questions on KYC verification, founder pitch visibility, investor mandates, and success-aligned fees.',
    '/about': 'Learn how Funding Easy connects verified startups and institutional investors across India.',
    '/contact': 'Contact Funding Easy support, compliance, or partnership teams.',
    '/success': 'Verified fundraising outcomes and perspectives from founders and investors using Funding Easy.',
    '/privacy': 'Funding Easy Privacy Policy covering KYC records, data retention, and user rights.',
    '/terms': 'Funding Easy Terms of Service for founders and institutional or accredited investors.',
    '/refund-policy': 'Funding Easy Refund and Cancellation Policy for workspace subscriptions and success-aligned fees.',
    '/risk-disclosure': 'Private-market investment risk disclosure and non-SEBI investment advisory notice.',
    '/grievance-redressal': 'Funding Easy Grievance Redressal Officer contact details, acknowledgment SLA, and escalation process.',
    '/login': 'Sign in to your Funding Easy Founder, Investor, or Admin workspace.',
    '/signup': 'Create your verified Founder or Investor account on Funding Easy.',
    '/forgot-password': 'Reset your Funding Easy account password securely.'
};

class App {
    constructor() {
        this.appElement = document.getElementById('app');
        this.currentView = null;
        
        // Session timeout parameters (sandbox simulated 2 minutes)
        this.sessionTimeoutMs = 120000;
        this.warningTimeoutMs = 30000;
        this.idleTimer = null;
        this.warningTimer = null;
        this.countdownInterval = null;
        this.sessionTimerActive = false;
        this.boundResetInactivityTimer = this.resetInactivityTimer.bind(this);

        // Listen for browser navigation
        window.addEventListener('popstate', () => this.route());
        
        // Intercept link clicks
        document.body.addEventListener('click', e => {
            // Handle hamburger menu toggle
            const toggle = e.target.closest('.nav-toggle');
            if (toggle) {
                const navLinks = document.querySelector('.nav-links');
                if (navLinks) {
                    navLinks.classList.toggle('mobile-open');
                    toggle.classList.toggle('active');
                }
                return;
            }

            // Close mobile menu when a nav link is clicked
            const navLink = e.target.closest('.nav-links a');
            if (navLink) {
                const navLinks = document.querySelector('.nav-links');
                const toggleBtn = document.querySelector('.nav-toggle');
                if (navLinks && navLinks.classList.contains('mobile-open')) {
                    navLinks.classList.remove('mobile-open');
                }
                if (toggleBtn && toggleBtn.classList.contains('active')) {
                    toggleBtn.classList.remove('active');
                }
            }

            if (e.target.closest('[data-signout]')) {
                e.preventDefault();
                apiRequest('/api/auth/logout', { method: 'POST' }).finally(() => {
                    clearLocalAuthStorage();
                    this.destroySessionTimer();
                    this.navigateTo('/login');
                });
                return;
            }

            if (e.target.matches('[data-link]')) {
                e.preventDefault();
                this.navigateTo(e.target.getAttribute('href'));
            } else if (e.target.closest('[data-link]')) {
                e.preventDefault();
                this.navigateTo(e.target.closest('[data-link]').getAttribute('href'));
            }
        });
    }

    navigateTo(url) {
        history.pushState(null, null, url);
        this.route();
    }

    isDemoSession() {
        const email = (localStorage.getItem('userEmail') || '').toLowerCase().trim();
        return DEMO_ACCOUNT_EMAILS.has(email);
    }

    // Session inactivity timer methods
    checkSessionTimer() {
        const path = location.pathname;
        const requiresAuth = path.startsWith('/dashboard') || path === '/onboarding';
        
        if (requiresAuth && localStorage.getItem('userRole') && !this.isDemoSession()) {
            this.initSessionTimer();
        } else {
            this.destroySessionTimer();
        }
    }

    initSessionTimer() {
        if (this.sessionTimerActive) return;
        this.sessionTimerActive = true;
        
        // Attach activity listeners
        ['mousemove', 'mousedown', 'keydown', 'click', 'scroll', 'touchstart'].forEach(event => {
            document.addEventListener(event, this.boundResetInactivityTimer);
        });
        
        this.resetInactivityTimer();
        console.log('[AUDIT] SEC_EVENT_SESSION_TRACKING: Inactivity monitoring initialized (120s limit).');
    }

    resetInactivityTimer() {
        if (!this.sessionTimerActive) return;
        
        clearTimeout(this.idleTimer);
        clearTimeout(this.warningTimer);
        this.removeTimeoutWarning();
        
        // Warning 30 seconds before timeout
        this.warningTimer = setTimeout(() => {
            this.showTimeoutWarning();
        }, this.sessionTimeoutMs - this.warningTimeoutMs);
        
        // Timeout
        this.idleTimer = setTimeout(() => {
            this.expireSession();
        }, this.sessionTimeoutMs);
    }

    showTimeoutWarning() {
        if (document.getElementById('session-timeout-warning-overlay')) return;
        
        console.log('[AUDIT] SEC_EVENT_SESSION_WARNING: User idle threshold reached. Expiring in 30 seconds.');
        
        const overlay = document.createElement('div');
        overlay.id = 'session-timeout-warning-overlay';
        overlay.style = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(10, 13, 16, 0.85); backdrop-filter: blur(8px);
            display: flex; align-items: center; justify-content: center; z-index: 10000;
        `;
        overlay.innerHTML = `
            <div style="background: #171b24; border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 32px; max-width: 420px; width: 90%; text-align: center; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.5);">
                <div style="font-size: 2.5rem; margin-bottom: 16px;">⏳</div>
                <h3 style="font-size: 1.25rem; font-weight: 600; color: #f3ead7; margin-bottom: 12px;">Session Expiring</h3>
                <p style="color: #B5C0CD; font-size: 0.9rem; line-height: 1.5; margin-bottom: 24px;">
                    You have been idle for a while. For your security, your session will automatically close in <span id="timeout-countdown-number" style="color: #3A7563; font-weight: 700;">30</span> seconds.
                </p>
                <div style="display: flex; gap: 12px; justify-content: center;">
                    <button id="keep-active-btn" class="btn btn-primary" style="padding: 10px 20px; font-size: 0.9rem; background: #3A7563; color: #0f1117; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">Keep Active</button>
                    <button id="logout-now-btn" class="btn btn-secondary" style="padding: 10px 20px; font-size: 0.9rem; background: transparent; color: #f3ead7; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; cursor: pointer;">Log Out</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        
        document.getElementById('keep-active-btn').addEventListener('click', () => {
            this.resetInactivityTimer();
        });
        document.getElementById('logout-now-btn').addEventListener('click', () => {
            this.expireSession();
        });
        
        let secondsLeft = 30;
        this.countdownInterval = setInterval(() => {
            secondsLeft--;
            const numSpan = document.getElementById('timeout-countdown-number');
            if (numSpan) {
                numSpan.textContent = secondsLeft;
            }
            if (secondsLeft <= 0) {
                clearInterval(this.countdownInterval);
            }
        }, 1000);
    }

    removeTimeoutWarning() {
        const overlay = document.getElementById('session-timeout-warning-overlay');
        if (overlay) overlay.remove();
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
            this.countdownInterval = null;
        }
    }

    async expireSession() {
        console.log('[AUDIT] SEC_EVENT_SESSION_TIMEOUT: Session expired due to user inactivity.');
        this.destroySessionTimer();
        await apiRequest('/api/auth/logout', { method: 'POST' });
        clearLocalAuthStorage();
        this.navigateTo('/login?reason=timeout');
    }

    destroySessionTimer() {
        this.sessionTimerActive = false;
        clearTimeout(this.idleTimer);
        clearTimeout(this.warningTimer);
        this.removeTimeoutWarning();
        
        ['mousemove', 'mousedown', 'keydown', 'click', 'scroll', 'touchstart'].forEach(event => {
            document.removeEventListener(event, this.boundResetInactivityTimer);
        });
    }

    async route() {
        // Find matching route and enforce server-verified / client-side route guards
        let path = location.pathname;
        const requiresAuth = path.startsWith('/dashboard') || path === '/onboarding';
        let currentRole = localStorage.getItem('userRole');

        const isAuthPage = path === '/login' || path === '/signup' || path === '/forgot-password';
        if (requiresAuth || isAuthPage) {
            const sessionCheck = await apiRequest('/api/auth/me');
            if (!sessionCheck.fallbackToLocal) {
                if (!sessionCheck.ok || !sessionCheck.data?.authenticated) {
                    clearLocalAuthStorage();
                    currentRole = null;
                } else if (sessionCheck.data.user) {
                    currentRole = sessionCheck.data.user.role;
                    localStorage.setItem('userRole', sessionCheck.data.user.role);
                    localStorage.setItem('kycStatus', sessionCheck.data.user.kycStatus || 'pending');
                    if (sessionCheck.data.user.tenantId) localStorage.setItem('userTenantId', sessionCheck.data.user.tenantId);
                    if (sessionCheck.data.user.email) localStorage.setItem('userEmail', sessionCheck.data.user.email);
                }
            }
        }

        if (isAuthPage && currentRole) {
            const targetPath = `/dashboard/${currentRole}`;
            history.replaceState(null, null, targetPath);
            path = targetPath;
        } else if (requiresAuth && !currentRole) {
            history.replaceState(null, null, '/login');
            path = '/login';
        } else if (path === '/dashboard' && currentRole) {
            const targetPath = `/dashboard/${currentRole}`;
            history.replaceState(null, null, targetPath);
            path = targetPath;
        } else if (path === '/onboarding' && currentRole && localStorage.getItem('kycStatus') === 'verified') {
            const targetPath = `/dashboard/${currentRole}`;
            history.replaceState(null, null, targetPath);
            path = targetPath;
        } else if (path.startsWith('/dashboard/') && currentRole && currentRole !== 'admin') {
            const targetRole = path.split('/')[2];
            if (targetRole && targetRole !== currentRole) {
                const redirectPath = `/dashboard/${currentRole}`;
                history.replaceState(null, null, redirectPath);
                path = redirectPath;
            }
        }

        // Run checkSessionTimer after resolving the target route
        this.checkSessionTimer();

        // Apply unified light theme consistently across homepage, subpages, auth, onboarding, and dashboards
        document.body.classList.add('fe-light-theme');

        let ViewClass = routes[path];
        const isNotFound = !ViewClass;

        // Default to 404 if not found
        if (isNotFound) {
            ViewClass = NotFoundView;
        }

        // Avoid re-rendering if we are on the same route and hash is changing
        if (this.currentView && this.currentView.constructor === ViewClass) {
            if (location.hash) {
                try {
                    const id = location.hash.startsWith('#') ? location.hash.substring(1) : location.hash;
                    const target = document.getElementById(id);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                } catch (e) {
                    console.error("Navigation scroll-to-id error:", e);
                }
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            return;
        }

        // When routing to a new view, scroll window to top instantly
        window.scrollTo(0, 0);

        // Initialize view
        const view = new ViewClass();
        this.updateSeoMeta(path, isNotFound);
        
        // If there's an existing view, clean up
        if (this.currentView && this.currentView.cleanup) {
            this.currentView.cleanup();
        }

        this.currentView = view;
        
        // Render view HTML
        this.appElement.innerHTML = await view.getHtml();
        
        // Execute view-specific logic after DOM update
        if (typeof view.init === 'function') {
            try {
                view.init();
            } catch (e) {
                console.error('Error during view.init:', e);
            }
        }

        if (location.hash) {
            const targetHash = location.hash;
            const scrollToHash = () => {
                try {
                    const id = targetHash.startsWith('#') ? targetHash.substring(1) : targetHash;
                    const target = id ? document.getElementById(id) : null;
                    if (target) {
                        const y = target.getBoundingClientRect().top + window.scrollY - 84;
                        window.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
                    }
                } catch (e) {
                    console.error('Post-render hash scroll error:', e);
                }
            };
            requestAnimationFrame(scrollToHash);
            setTimeout(scrollToHash, 120);
        }
    }

    updateSeoMeta(path, isNotFound = false) {
        const cleanPath = path === '/' ? '/' : path.replace(/\/+$/, '');
        const canonicalUrl = `https://www.fundingeasy.in${cleanPath}`;
        const desc = ROUTE_DESCRIPTIONS[cleanPath] || 'Funding Easy is a private, trust-first, KYC-verified fundraising matchmaking platform connecting entrepreneurs and investors.';
        const title = document.title || 'Funding Easy — Verified Private Capital Matching';

        const setMeta = (selector, attr, val) => {
            const el = document.querySelector(selector);
            if (el) el.setAttribute(attr, val);
        };

        let robotsEl = document.querySelector('meta[name="robots"]');
        if (!robotsEl) {
            robotsEl = document.createElement('meta');
            robotsEl.setAttribute('name', 'robots');
            document.head.appendChild(robotsEl);
        }
        robotsEl.setAttribute('content', isNotFound ? 'noindex, nofollow' : 'index, follow');

        let canonicalEl = document.querySelector('link[rel="canonical"]');
        if (isNotFound) {
            if (canonicalEl) canonicalEl.remove();
        } else {
            if (!canonicalEl) {
                canonicalEl = document.createElement('link');
                canonicalEl.setAttribute('rel', 'canonical');
                document.head.appendChild(canonicalEl);
            }
            canonicalEl.setAttribute('href', canonicalUrl);
        }

        setMeta('meta[name="description"]', 'content', desc);
        setMeta('meta[property="og:title"]', 'content', title);
        setMeta('meta[property="og:description"]', 'content', desc);
        setMeta('meta[property="og:url"]', 'content', isNotFound ? 'https://www.fundingeasy.in/' : canonicalUrl);
        setMeta('meta[name="twitter:title"]', 'content', title);
        setMeta('meta[name="twitter:description"]', 'content', desc);
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    // Expose navigate globally for form submissions etc.
    window.navigateTo = app.navigateTo.bind(app);
    app.route();
});
