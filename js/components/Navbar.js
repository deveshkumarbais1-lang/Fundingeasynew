export default function Navbar(options = {}) {
    const isOnboarding = location.pathname === '/onboarding';
    const isSimplified = options.simplified || location.pathname === '/login' || location.pathname === '/signup' || isOnboarding;

    if (isSimplified) {
        return `
            <nav class="navbar auth-variant">
                <div class="container">
                    <a href="/" class="logo" data-link>
                        <img src="/images/logo-dark.png" alt="Funding Easy" class="fe-navbar-logo" style="height:36px;width:auto;display:block;border-radius:8px;">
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
                <a href="/" class="logo" data-link>
                    <img src="/images/logo-dark.png" alt="Funding Easy" class="fe-navbar-logo" style="height:36px;width:auto;display:block;border-radius:8px;">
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
                    <a href="/#pricing" class="nav-link nav-link-anchor" data-link>Pricing</a>
                    <a href="/faq" class="nav-link" data-link>FAQ</a>
                    <a href="/login" class="nav-link" data-link>Log in</a>
                    <a href="/signup" class="btn btn-nav-filled" data-link>Sign up</a>
                </div>
            </div>
        </nav>
    `;
}
