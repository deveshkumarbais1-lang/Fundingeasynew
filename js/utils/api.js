export function isLocalStaticHost() {
    if (typeof window === 'undefined') return false;
    const host = window.location.hostname;
    return host === 'localhost' || host === '127.0.0.1';
}

export async function apiRequest(path, options = {}) {
    const fetchOpts = {
        method: options.method || 'GET',
        credentials: 'same-origin',
        headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'FundingEasy-SPA',
            ...(options.headers || {})
        }
    };
    if (options.body !== undefined) {
        fetchOpts.body = typeof options.body === 'string' ? options.body : JSON.stringify(options.body);
    }

    try {
        const res = await fetch(path, fetchOpts);
        const contentType = (res.headers.get('content-type') || '').toLowerCase();

        // Local server.ps1 returns text/html (index.html) for /api/* routes
        if (!contentType.includes('application/json')) {
            if (isLocalStaticHost()) {
                return { ok: false, fallbackToLocal: true, status: res.status };
            }
            return { ok: false, status: res.status, data: { error: 'Unexpected server response.' } };
        }

        const data = await res.json();
        return { ok: res.ok, status: res.status, data };
    } catch (err) {
        if (isLocalStaticHost()) {
            return { ok: false, fallbackToLocal: true, status: 0 };
        }
        return { ok: false, status: 0, data: { error: 'Network error. Please try again.' } };
    }
}

export function clearLocalAuthStorage() {
    localStorage.removeItem('userRole');
    localStorage.removeItem('kycStatus');
    localStorage.removeItem('userTenantId');
    localStorage.removeItem('userEmail');
}
