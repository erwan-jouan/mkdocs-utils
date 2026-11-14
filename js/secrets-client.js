//
// javascript functions called from mkdocs macros (./py/macros.py)
//

const SECRETS_API = "http://127.0.0.1:9371";

function _showToast(message) {
    const toast = document.createElement("div");
    toast.textContent = message;
    Object.assign(toast.style, {
        position: "fixed",
        bottom: "1.5rem",
        left: "50%",
        transform: "translateX(-50%)",
        background: "#323232",
        color: "#fff",
        padding: "0.5rem 1.2rem",
        borderRadius: "4px",
        fontSize: "0.875rem",
        opacity: "1",
        transition: "opacity 0.4s ease",
        zIndex: "9999",
        pointerEvents: "none",
    });
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = "0"; }, 800);
    setTimeout(() => { toast.remove(); }, 1200);
}

function getParams(category, name, property) {
    const categoryParam = `category=${encodeURIComponent(category)}`
    const keyParam = `name=${encodeURIComponent(name)}`
    const propertyParam = `property=${encodeURIComponent(property)}`
    return `${categoryParam}&${keyParam}&${propertyParam}`
}

async function _copyToClipboard(text) {
    if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
    } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        try { document.execCommand('copy'); } finally { ta.remove(); }
    }
    _showToast("Copied ✔");
}

// Retrieves a secret from api, copies it to clipboard, or throws on error.
async function _getSecret(category, name, property) {
    try {
        const res = await fetch(`${SECRETS_API}/api/get?${getParams(category, name, property)}`);
        if (!res.ok) {
            const body = await res.json().catch(() => ({}));
            throw new Error(body.error || `HTTP ${res.status}`);
        }
        const body = await res.json();
        return String(body.value)
    } catch (err) {
        _showToast("Something is missing ?");
        console.error("[secrets] copySecret failed:", err.message);
    }
}

// Retrieves a secret from api, copies it to clipboard, or throws on error.
async function copySecret(category, name, property) {
        const secret = await _getSecret(category, name, property);
        await _copyToClipboard(String(secret));
        return secret;
}

// Retrieves a secret from api, copies it to clipboard, or throws on error.
// If buttonEl is provided, it is replaced by a <span> containing the value on success.
async function copySecretButton(category, name, property, buttonEl) {
    const secretText = await copySecret(category, name, property)
    if (buttonEl) {
        const span = document.createElement("span");
        span.textContent = secretText;
        buttonEl.replaceWith(span);
    }
}

async function openPage(event, category, name, property) {
    event.preventDefault();
    try {
        const url = await _getSecret(category, name, property)
        if (url) {
            window.open(url, '_blank');
        }
    } catch (err) {
        _showToast("Something is missing ?");
        console.error("[secrets] openPage failed:", err.message);
    }
}
