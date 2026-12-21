const BRAND_LOGO_MARKUP = `
    <span style="display:inline-flex;align-items:center;gap:11px;line-height:1;text-decoration:none;">
        <svg width="26" height="28" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="flex-shrink:0;">
            <path d="M5 23L14.2 9.4C15.2 7.9 16.9 7 18.8 7H31L26.4 13.4H17.8L12.2 21.6L5 23Z" fill="#ffffff"/>
            <path d="M11.4 31V22.2L16.8 15.6H28L23.8 21.4H17.8V28.2L11.4 31Z" fill="#ffffff"/>
        </svg>
        <span style="width:1px;height:22px;background:rgba(255,255,255,0.75);display:inline-block;flex-shrink:0;" aria-hidden="true"></span>
        <span style="font-family:'Inter',-apple-system,BlinkMacSystemFont,sans-serif;font-size:1.25rem;font-weight:700;letter-spacing:-0.02em;color:#ffffff;">Funding Easy</span>
    </span>
`;

export default function Navbar(options = {}) {
    const isOnboarding = location.pathname === '/onboarding';
    const isSimplified = options.simplified || location.pathname === '/login' || location.pathname === '/signup' || isOnboarding;

    if (isSimplified) {
        return `
            <nav class="navbar auth-variant">
                <div class="container">
                    <a href="/" class="logo" data-link aria-label="Funding Easy Home">
                        ${BRAND_LOGO_MARKUP}
                    </a>
                    <div class="nav-links">
                        ${isOnboarding ? `<button type="button" class="nav-link" data-signout style="background:none;border:none;cursor:pointer;font-family:inherit;font-size:0.95rem;">Sign out</button>` : `<a href="/" class="nav-link" data-link>Back to Home</a>`}
                    </div>
                </div>
            </nav>
        `;
    }

    const activeRole = typeof localStorage !== 'undefined' ? localStorage.getItem('userRole') : null;
    const dashboardHref = activeRole ? `/dashboard/${activeRole}` : null;

    return `
        <nav class="navbar">
            <div class="container">
                <a href="/" class="logo" data-link aria-label="Funding Easy Home">
                    ${BRAND_LOGO_MARKUP}
                </a>
                <button class="nav-toggle" aria-label="Open navigation" type="button">
                    <svg class="hamburger" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>
                <div class="nav-links">
                    <a href="/#how-it-works" class="nav-link nav-link-anchor" data-link>How It Works</a>
                    <a href="/#security" class="nav-link nav-link-anchor" data-link>Security</a>
                    <a href="/pricing" class="nav-link" data-link>Pricing</a>
                    <a href="/faq" class="nav-link" data-link>FAQ</a>
                    ${dashboardHref
                        ? `<a href="${dashboardHref}" class="btn btn-nav-filled" data-link>Dashboard</a>
                           <button type="button" class="nav-link" data-signout style="background:none;border:none;cursor:pointer;font-family:inherit;font-size:inherit;color:#ffffff;">Sign out</button>`
                        : `<a href="/login" class="nav-link" data-link>Log in</a>
                           <a href="/signup" class="btn btn-nav-filled" data-link>Sign up</a>`
                    }
                </div>
            </div>
        </nav>
    `;
}
