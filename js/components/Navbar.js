const BRAND_LOGO_MARKUP = `
    <span style="display:inline-flex;align-items:center;gap:10px;line-height:1;text-decoration:none;">
        <svg width="30" height="30" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="flex-shrink:0;">
            <defs>
                <linearGradient id="feLogoGold" x1="16" y1="6" x2="31" y2="14" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="45%" stop-color="#f3ead7"/>
                    <stop offset="100%" stop-color="#d4af37"/>
                </linearGradient>
            </defs>
            <path d="M7 22.5L15.2 10.2C16.2 8.7 17.9 7.8 19.7 7.8H30.5L26.2 13.8H18.4L13.4 21.2L7 22.5Z" fill="url(#feLogoGold)"/>
            <path d="M12.5 30.2V22.2L17.6 15.8H27.8L23.9 21.4H18.4V27.6L12.5 30.2Z" fill="#ffffff"/>
        </svg>
        <span style="font-family:'Inter',-apple-system,BlinkMacSystemFont,sans-serif;font-size:1.22rem;font-weight:700;letter-spacing:-0.025em;display:inline-flex;align-items:baseline;gap:4px;">
            <span style="color:#ffffff;">Funding</span><span style="color:#e2c074;">Easy</span>
        </span>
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
                    <a href="/login" class="nav-link" data-link>Log in</a>
                    <a href="/signup" class="btn btn-nav-filled" data-link>Sign up</a>
                </div>
            </div>
        </nav>
    `;
}
