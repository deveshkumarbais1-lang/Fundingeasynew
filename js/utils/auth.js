const REGISTERED_USERS_KEY = 'fe_registered_users_v1';

// Sandbox demo accounts (salted SHA-256 digests; production must use server-enforced auth & MFA)
const DEMO_ACCOUNTS = {
    'founder@fundingeasy.in': {
        role: 'entrepreneur',
        salt: 'fe_demo_founder_v1',
        hash: '006f1ab648d70275a59a76556c709b60502e386810a7a84b355e4bf65a67d496'
    },
    'investor@fundingeasy.in': {
        role: 'investor',
        salt: 'fe_demo_investor_v1',
        hash: '64ba21fb7df028085ccb2aca6268eee3089e603edfbfb5f302e90e53320f063e'
    },
    'admin@fundingeasy.in': {
        role: 'admin',
        salt: 'fe_demo_admin_v1',
        hash: '7baf6d2a1bfe64b372b4d6683949c4e89fc8f1ebcfd7664f90e836ad596ad465'
    }
};

function sha256Fallback(str) {
    const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
    const maxWord = 2 ** 32;
    const words = [];
    let ascii = '';
    for (let i = 0; i < str.length; i++) {
        const code = str.charCodeAt(i);
        if (code < 128) ascii += String.fromCharCode(code);
        else if (code < 2048) ascii += String.fromCharCode((code >> 6) | 192, (code & 63) | 128);
        else ascii += String.fromCharCode((code >> 12) | 224, ((code >> 6) & 63) | 128, (code & 63) | 128);
    }
    const asciiBitLength = ascii.length * 8;
    const hash = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const k = [
        0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
        0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
        0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
        0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
        0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
        0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
        0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
        0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (let i = 0; i < ascii.length; i++) {
        words[i >> 2] |= ascii.charCodeAt(i) << ((3 - i) % 4) * 8;
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (let j = 0; j < words.length;) {
        const w = words.slice(j, j += 16);
        const oldHash = hash.slice(0);
        for (let i = 0; i < 64; i++) {
            const w15 = w[i - 15], w2 = w[i - 2];
            const a = hash[0], e = hash[4];
            const temp1 = hash[7]
                + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
                + ((e & hash[5]) ^ ((~e) & hash[6]))
                + k[i]
                + (w[i] = (i < 16) ? w[i] : (
                    w[i - 16]
                    + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
                    + w[i - 7]
                    + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
                ) | 0);
            const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
                + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
            hash.unshift((temp1 + temp2) | 0);
            hash.pop();
            hash[4] = (hash[4] + temp1) | 0;
        }
        for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    return hash.map(val => (val >>> 0).toString(16).padStart(8, '0')).join('');
}

export async function hashPassword(password, salt) {
    const input = `${salt}:${password}`;
    if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
        const data = new TextEncoder().encode(input);
        const digest = await window.crypto.subtle.digest('SHA-256', data);
        return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return sha256Fallback(input);
}

function loadRegisteredUsers() {
    try {
        const raw = localStorage.getItem(REGISTERED_USERS_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

export async function registerDemoUser({ name, email, password, role }) {
    const normalizedEmail = (email || '').toLowerCase().trim();
    if (!normalizedEmail || !password) return false;
    const salt = `fe_usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    const hash = await hashPassword(password, salt);
    const users = loadRegisteredUsers();
    users[normalizedEmail] = { name: name || '', role: role || 'entrepreneur', salt, hash };
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
    return true;
}

export async function verifyCredentials(email, password) {
    const normalizedEmail = (email || '').toLowerCase().trim();
    if (!normalizedEmail || typeof password !== 'string' || password.length === 0) {
        return { ok: false };
    }

    const registered = loadRegisteredUsers();
    const record = registered[normalizedEmail] || DEMO_ACCOUNTS[normalizedEmail];
    if (!record) {
        return { ok: false };
    }

    const computedHash = await hashPassword(password, record.salt);
    if (computedHash !== record.hash) {
        return { ok: false };
    }

    return { ok: true, role: record.role };
}
