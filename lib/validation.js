/**
 * validateMapping expects an array of parsed CSV rows
 * Each row should have columns: code and name (case-insensitive)
 *
 * Returns: { valid: boolean, message?: string, mapping?: { CODE: NAME } }
 */
export function validateMapping(rows) {
    if (!Array.isArray(rows) || rows.length === 0) {
        return { valid: false, message: "File contains no rows." };
    }

    // normalize headers
    const keys = Object.keys(rows[0]).map(k => k.trim().toLowerCase());
    // find code/name keys
    let codeKey = keys.find(k => k === "code" || k === "id" || k === "key");
    let nameKey = keys.find(k => k === "name" || k === "label" || k === "value");

    if (!codeKey || !nameKey) {
        return { valid: false, message: "Required columns not found. Expect 'code' and 'name' columns." };
    }

    const mapping = {};
    for (let i = 0; i < rows.length; i++) {
        const raw = rows[i];
        const code = raw[Object.keys(raw).find(k => k.trim().toLowerCase() === codeKey)];
        const name = raw[Object.keys(raw).find(k => k.trim().toLowerCase() === nameKey)];
        if (!code) {
            return { valid: false, message: `Row ${i + 1} missing code.` };
        }
        if (!name) {
            return { valid: false, message: `Row ${i + 1} missing name.` };
        }
        const key = String(code).trim();
        if (mapping[key]) {
            return { valid: false, message: `Duplicate code detected: ${key}` };
        }
        mapping[key] = String(name).trim();
    }

    return { valid: true, mapping };
}
