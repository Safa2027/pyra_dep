/**
 * PYRA — réception des demandes → Google Sheet.
 * Script lié à la feuille (Extensions > Apps Script). Déployer en « Application Web » :
 * Exécuter en tant que : moi · Accès : tout le monde. Mettre à jour SERVICES si data/services.ts change.
 * Propriété de script optionnelle NOTIFY_EMAIL : active un e-mail de notification.
 */
const SHEET_NAME = "Demandes";
const HEADERS = ["Request ID", "Date/heure", "Nom complet", "Marque", "E-mail", "Téléphone/WhatsApp", "Instagram", "Service ID", "Service",
  "Budget estimé", "Livraison souhaitée", "Description", "Langue", "URL de référence", "Consentement", "Statut", "Notes de suivi"];
const SERVICES = { "logo": "Logo", "logo-mini-kit": "Logo + Mini Kit", "full-identity": "Identité complète", "instagram-kit": "Kit profil Instagram",
  "post": "Post / Story", "pack-9-posts": "Pack de 9 posts", "poster": "Affiche / Flyer", "menu": "Design de menu", "reel": "Montage Reel",
  "pack-4-reels": "Pack de 4 Reels", "monthly": "Contenu mensuel", "full-set": "THE FULL SET", "custom": "Pack sur mesure", "advice": "Besoin de conseil" };
const LANGS = ["Français", "العربية / Darija", "English"];

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean(v, max) { v = String(v == null ? "" : v).trim().slice(0, max); return /^[=+\-@]/.test(v) ? "'" + v : v; } // anti-injection de formules

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return out({ ok: true }); // honeypot : on ignore silencieusement les robots
    const err = [];
    if (!clean(d.name, 100)) err.push("name");
    if (!clean(d.brand, 100)) err.push("brand");
    if (!/^\S+@\S+\.\S+$/.test(String(d.email || "")) || String(d.email).length > 120) err.push("email");
    if (!/^[+()\d\s.-]{8,20}$/.test(String(d.phone || ""))) err.push("phone");
    if (!SERVICES[d.service]) err.push("service");
    if (String(d.message || "").trim().length < 20 || String(d.message).length > 3000) err.push("message");
    if (LANGS.indexOf(d.language) < 0) err.push("language");
    if (d.reference && !/^https?:\/\/\S+$/.test(String(d.reference))) err.push("reference");
    if (d.consent !== "oui") err.push("consent");
    if (err.length) return out({ ok: false, error: "invalid: " + err.join(",") });

    const cache = CacheService.getScriptCache(), key = "rl_" + Utilities.base64Encode(String(d.email).toLowerCase());
    if (cache.get(key)) return out({ ok: false, error: "rate_limited" });
    cache.put(key, "1", 30);

    lock.waitLock(10000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.setFrozenRows(1); }
    const now = new Date(), tz = "Africa/Algiers";
    const id = "PYRA-" + Utilities.formatDate(now, tz, "yyyyMMdd") + "-" + Utilities.getUuid().slice(0, 6).toUpperCase();
    sh.appendRow([id, Utilities.formatDate(now, tz, "yyyy-MM-dd HH:mm:ss"), clean(d.name, 100), clean(d.brand, 100), clean(d.email, 120),
      clean(d.phone, 20), clean(d.instagram, 60), d.service, SERVICES[d.service], clean(d.budget, 30), clean(d.date, 10),
      clean(d.message, 3000), d.language, clean(d.reference, 300), "oui", "Nouveau", ""]);

    const to = PropertiesService.getScriptProperties().getProperty("NOTIFY_EMAIL");
    if (to) MailApp.sendEmail(to, "Nouvelle demande PYRA " + id, SERVICES[d.service] + " — " + clean(d.name, 100) + " (" + clean(d.email, 120) + ")");
    return out({ ok: true, id: id });
  } catch (x) {
    return out({ ok: false, error: "server_error" });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}
function doGet() { return out({ ok: true, service: "pyra-intake" }); }
