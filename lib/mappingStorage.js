const SESSION_KEY = "genai_mapping_v1";

/**
 * mapping is an object: { CODE: "Name", ... }
 */
export function saveMappingToSession(mapping) {
    try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(mapping));
    } catch (e) {
        console.error("Failed to save mapping", e);
    }
}

export function loadMappingFromSession() {
    try {
        const raw = sessionStorage.getItem(SESSION_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
    } catch (e) {
        console.error("Failed to load mapping", e);
        return null;
    }
}

export function clearMapping() {
    sessionStorage.removeItem(SESSION_KEY);
}
