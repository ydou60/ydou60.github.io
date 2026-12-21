// Izi School : serveur (Cloudflare Workers + D1 + R2)
// Rôles : comptes parents, sauvegarde en ligne, IA et voix avec la clé Google gardée ici, plafonds, abonnement Stripe.
// Les secrets (clé Google, clés Stripe) sont dans les « secrets » Cloudflare, jamais dans ce fichier.

const JOUR = 864e5
const ESSAI_JOURS = 7
const SESSION_JOURS = 60
const LIMITES = { lecons: 30, appelsIA: 400, carStudio: 60000, carVoix: 120000 }   // par famille et par mois
const TEXTE_MAX = 4000            // caractères par demande de voix
const VOIX_OK = ['Sulafat', 'Zephyr', 'Despina', 'Aoede', 'Achernar', 'Leda', 'Kore', 'Vindemiatrix', 'Orus', 'Puck', 'Charon', 'Fenrir']
const MODELES_IA = ['gemini-3.5-flash', 'gemini-flash-latest', 'gemini-2.5-flash', 'gemini-3.5-flash-lite', 'gemini-flash-lite-latest']

// ───────────── outils ─────────────
const enc = new TextEncoder()
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
const b64 = (buf) => { let s = ''; for (const b of new Uint8Array(buf)) s += String.fromCharCode(b); return btoa(s) }
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))
const sha256 = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)))
const aleatoire = (n = 32) => hex(crypto.getRandomValues(new Uint8Array(n)))
const mois = (t = Date.now()) => new Date(t).toISOString().slice(0, 7)
const emailOk = (e) => typeof e === 'string' && e.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)

class Erreur extends Error { constructor(statut, code, message) { super(message); this.statut = statut; this.code = code } }
const stop = (statut, code, message) => { throw new Erreur(statut, code, message) }

function entetes(env, req) {
  const origine = req.headers.get('Origin') || ''
  const permis = (env.ORIGINES || '').split(',').map((x) => x.trim()).filter(Boolean)
  const ok = permis.includes(origine) || permis.includes('*')
  return {
    'Access-Control-Allow-Origin': ok ? origine : permis[0] || '',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
}
const json = (env, req, data, statut = 200) => new Response(JSON.stringify(data), { status: statut, headers: { 'Content-Type': 'application/json; charset=utf-8', ...entetes(env, req) } })

// Mots de passe : PBKDF2-SHA256, sel aléatoire
async function hacher(mdp, selHex = aleatoire(16), tours = 100000) {
  const cle = await crypto.subtle.importKey('raw', enc.encode(mdp), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(selHex), iterations: tours }, cle, 256)
  return `pbkdf2$${tours}$${selHex}$${hex(bits)}`
}
async function verifier(mdp, stocke) {
  const [, tours, sel, attendu] = stocke.split('$')
  const calcule = (await hacher(mdp, sel, +tours)).split('$')[3]
  let diff = 0; for (let i = 0; i < attendu.length; i++) diff |= attendu.charCodeAt(i) ^ calcule.charCodeAt(i)
  return diff === 0 && calcule.length === attendu.length
}

// Anti-rafale : 8 essais par quart d'heure et par clé
async function freiner(env, cle) {
  const now = Date.now(), r = await env.DB.prepare('SELECT nombre, depuis FROM tentatives WHERE cle = ?').bind(cle).first()
  if (r && now - r.depuis < 15 * 6e4 && r.nombre >= 8) stop(429, 'trop_tentatives', 'Trop d’essais. Réessaie dans un quart d’heure.')
  if (!r || now - r.depuis >= 15 * 6e4) await env.DB.prepare('INSERT OR REPLACE INTO tentatives (cle, nombre, depuis) VALUES (?, 1, ?)').bind(cle, now).run()
  else await env.DB.prepare('UPDATE tentatives SET nombre = nombre + 1 WHERE cle = ?').bind(cle).run()
}

async function nouvelleSession(env, familleId) {
  const jeton = aleatoire(32), now = Date.now()
  await env.DB.prepare('INSERT INTO sessions (jeton_hash, famille_id, cree_le, expire_le) VALUES (?, ?, ?, ?)').bind(await sha256(jeton), familleId, now, now + SESSION_JOURS * JOUR).run()
  return jeton
}
async function famille(env, req) {
  const jeton = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '')
  if (!jeton) stop(401, 'non_connecte', 'Connecte-toi pour continuer.')
  const s = await env.DB.prepare('SELECT famille_id, expire_le FROM sessions WHERE jeton_hash = ?').bind(await sha256(jeton)).first()
  if (!s || s.expire_le < Date.now()) stop(401, 'session_expiree', 'Ta session a expiré. Reconnecte-toi.')
  const f = await env.DB.prepare('SELECT * FROM familles WHERE id = ?').bind(s.famille_id).first()
  if (!f) stop(401, 'non_connecte', 'Compte introuvable.')
  return f
}
// L'accès est ouvert pendant l'essai, ou si l'abonnement est payé
const acces = (f, now = Date.now()) => (f.statut === 'essai' && now < f.essai_fin) || (f.statut === 'actif') || ((f.statut === 'resilie' || f.statut === 'impaye') && f.periode_fin && now < f.periode_fin)
function exigerAcces(f) { if (!acces(f)) stop(402, 'abonnement', f.statut === 'essai' ? 'Ton essai gratuit est terminé. Choisis une formule pour continuer.' : 'Ton abonnement n’est plus actif. Choisis une formule pour continuer.') }

async function usage(env, id) {
  const m = mois()
  await env.DB.prepare('INSERT OR IGNORE INTO usage (famille_id, mois) VALUES (?, ?)').bind(id, m).run()
  return env.DB.prepare('SELECT * FROM usage WHERE famille_id = ? AND mois = ?').bind(id, m).first()
}
const compter = (env, id, champ, n = 1) => env.DB.prepare(`UPDATE usage SET ${champ} = ${champ} + ? WHERE famille_id = ? AND mois = ?`).bind(n, id, mois()).run()

function profilPublic(f, u) {
  return { email: f.email, statut: f.statut, acces: acces(f), essaiFin: f.essai_fin, formule: f.formule, periodeFin: f.periode_fin,
    lecons: { utilisees: u?.lecons || 0, max: LIMITES.lecons } }
}
async function corps(req, max = 12e6) {
  const t = await req.text(); if (t.length > max) stop(413, 'trop_gros', 'Envoi trop volumineux.')
  try { return t ? JSON.parse(t) : {} } catch { stop(400, 'json', 'Requête illisible.') }
}

// ───────────── comptes ─────────────
async function inscription(env, req) {
  const { email: e0, motDePasse } = await corps(req, 4000), email = String(e0 || '').trim().toLowerCase()
  if (!emailOk(email)) stop(400, 'email', 'Adresse e-mail invalide.')
  if (typeof motDePasse !== 'string' || motDePasse.length < 8 || motDePasse.length > 200) stop(400, 'mdp', 'Le mot de passe doit faire au moins 8 caractères.')
  await freiner(env, 'ip:' + (req.headers.get('CF-Connecting-IP') || '?'))
  if (await env.DB.prepare('SELECT 1 FROM familles WHERE email = ?').bind(email).first()) stop(409, 'existe', 'Un compte existe déjà avec cette adresse. Connecte-toi.')
  const id = 'f_' + aleatoire(10), now = Date.now()
  await env.DB.prepare('INSERT INTO familles (id, email, mdp_hash, cree_le, essai_fin) VALUES (?, ?, ?, ?, ?)').bind(id, email, await hacher(motDePasse), now, now + ESSAI_JOURS * JOUR).run()
  const f = await env.DB.prepare('SELECT * FROM familles WHERE id = ?').bind(id).first()
  return { jeton: await nouvelleSession(env, id), compte: profilPublic(f, null) }
}
async function connexion(env, req) {
  const { email: e0, motDePasse } = await corps(req, 4000), email = String(e0 || '').trim().toLowerCase()
  await freiner(env, 'email:' + email)
  const f = await env.DB.prepare('SELECT * FROM familles WHERE email = ?').bind(email).first()
  if (!f || !(await verifier(String(motDePasse || ''), f.mdp_hash))) stop(401, 'identifiants', 'E-mail ou mot de passe incorrect.')
  await env.DB.prepare('DELETE FROM tentatives WHERE cle = ?').bind('email:' + email).run()
  return { jeton: await nouvelleSession(env, f.id), compte: profilPublic(f, await usage(env, f.id)) }
}
async function deconnexion(env, req) {
  const jeton = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '')
  if (jeton) await env.DB.prepare('DELETE FROM sessions WHERE jeton_hash = ?').bind(await sha256(jeton)).run()
  return { ok: true }
}
async function supprimerCompte(env, req) {     // RGPD : tout est effacé
  const f = await famille(env, req)
  const { motDePasse } = await corps(req, 4000)
  if (!(await verifier(String(motDePasse || ''), f.mdp_hash))) stop(401, 'identifiants', 'Mot de passe incorrect.')
  if (f.stripe_abo && env.STRIPE_SECRET) await stripe(env, `subscriptions/${f.stripe_abo}`, null, 'DELETE').catch(() => {})
  for (const t of ['sessions', 'donnees', 'usage']) await env.DB.prepare(`DELETE FROM ${t} WHERE famille_id = ?`).bind(f.id).run()
  await env.DB.prepare('DELETE FROM familles WHERE id = ?').bind(f.id).run()
  return { ok: true }
}

// ───────────── sauvegarde ─────────────
const CLE_OK = /^(profils|famille|progression:[\w-]{0,24}|cours:[\w-]{0,24})$/
async function lireDonnees(env, req) {
  const f = await famille(env, req)
  const { results } = await env.DB.prepare('SELECT cle, valeur, maj_le FROM donnees WHERE famille_id = ?').bind(f.id).all()
  return { compte: profilPublic(f, await usage(env, f.id)), donnees: Object.fromEntries(results.map((r) => [r.cle, { valeur: r.valeur, maj: r.maj_le }])) }
}
async function ecrireDonnees(env, req) {
  const f = await famille(env, req)
  const { donnees } = await corps(req, 8e6)
  if (!donnees || typeof donnees !== 'object') stop(400, 'donnees', 'Rien à enregistrer.')
  const now = Date.now(), lots = []
  for (const [cle, valeur] of Object.entries(donnees)) {
    if (!CLE_OK.test(cle) || typeof valeur !== 'string' || valeur.length > 3e6) stop(400, 'cle', 'Donnée refusée : ' + cle)
    lots.push(env.DB.prepare('INSERT INTO donnees (famille_id, cle, valeur, maj_le) VALUES (?, ?, ?, ?) ON CONFLICT (famille_id, cle) DO UPDATE SET valeur = excluded.valeur, maj_le = excluded.maj_le').bind(f.id, cle, valeur, now))
  }
  if (lots.length > 40) stop(400, 'trop', 'Trop de données à la fois.')
  if (lots.length) await env.DB.batch(lots)
  return { ok: true, maj: now }
}

// ───────────── IA (lecture des leçons) ─────────────
async function ia(env, req) {
  const f = await famille(env, req); exigerAcces(f)
  const { prompt, images = [], json: enJson, type } = await corps(req)
  if (typeof prompt !== 'string' || !prompt || prompt.length > 120000) stop(400, 'prompt', 'Demande invalide.')
  if (!Array.isArray(images) || images.length > 8) stop(400, 'images', 'Huit photos au maximum à la fois.')
  const u = await usage(env, f.id)
  if (u.appels_ia >= LIMITES.appelsIA) stop(429, 'limite_ia', 'Limite d’utilisation du mois atteinte.')
  if (type === 'lecon' && u.lecons >= LIMITES.lecons) stop(429, 'limite_lecons', `Tu as ajouté ${LIMITES.lecons} leçons ce mois-ci, le maximum de l’abonnement. Le compteur repart le 1er du mois.`)
  const parts = images.map((im) => ({ inline_data: { mime_type: /^image\/(jpeg|png|webp|heic)$/.test(im.type) ? im.type : 'image/jpeg', data: String(im.data || '') } }))
  parts.push({ text: prompt })
  let quota = 0
  for (const m of MODELES_IA) {
    const r = await fetch(`${env.GOOGLE_API || 'https://generativelanguage.googleapis.com'}/v1beta/models/${m}:generateContent`, { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GOOGLE_KEY },
      body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { temperature: 0.4, ...(enJson ? { responseMimeType: 'application/json' } : {}) } }) }).catch(() => null)
    if (!r) continue
    if (!r.ok) { if (r.status === 429) quota++; continue }
    const j = await r.json(), texte = (j.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('')
    if (!texte) continue
    await compter(env, f.id, 'appels_ia'); if (type === 'lecon') await compter(env, f.id, 'lecons')
    return { texte }
  }
  stop(quota ? 503 : 502, quota ? 'occupe' : 'ia', 'Le service est très demandé. Réessaie dans une minute.')
}

// ───────────── voix (gardée une fois pour tout le monde) ─────────────
async function voix(env, req) {
  const f = await famille(env, req); exigerAcces(f)
  const { texte, voix: v0, qualite, langue } = await corps(req, 20000)
  const en = langue === 'en'      // les mots anglais (cours d'anglais) sont lus par la voix anglaise
  const t = String(texte || '').trim(), voixNom = VOIX_OK.includes(v0) ? v0 : 'Sulafat'
  if (!t || t.length > TEXTE_MAX) stop(400, 'texte', 'Texte invalide.')
  const studio = qualite !== 'standard'
  const cle = `voix/${en ? 'en-' : ''}${studio ? 'studio-' + voixNom : 'standard'}/${await sha256(t)}.mp3`
  const deja = await env.VOIX.get(cle)
  if (deja) return new Response(deja.body, { headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=31536000, immutable', ...entetes(env, req) } })
  const u = await usage(env, f.id)
  let enStudio = studio && u.car_studio + t.length <= LIMITES.carStudio
  if (u.car_voix + t.length > LIMITES.carVoix) stop(429, 'limite_voix', 'Limite de voix du mois atteinte.')
  const demander = (st) => fetch(`${env.GOOGLE_TTS || 'https://texttospeech.googleapis.com'}/v1/text:synthesize`, { method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GOOGLE_KEY },
    body: JSON.stringify({ input: { text: t }, voice: en ? (st ? { languageCode: 'en-GB', name: 'en-GB-Chirp3-HD-' + voixNom } : { languageCode: 'en-GB', name: 'en-GB-Neural2-A' }) : st ? { languageCode: 'fr-FR', name: 'fr-FR-Chirp3-HD-' + voixNom } : { languageCode: 'fr-FR', name: 'fr-FR-Neural2-F' }, audioConfig: { audioEncoding: 'MP3', speakingRate: 0.95 } }) }).catch(() => null)
  let r = await demander(enStudio)
  if ((!r || !r.ok) && enStudio) { enStudio = false; r = await demander(false) }
  if (!r || !r.ok) stop(502, 'voix', 'La voix est indisponible pour le moment.')
  const { audioContent } = await r.json(); if (!audioContent) stop(502, 'voix', 'La voix est indisponible pour le moment.')
  const mp3 = unb64(audioContent)
  await env.VOIX.put(enStudio === studio ? cle : `voix/${en ? 'en-' : ''}standard/${await sha256(t)}.mp3`, mp3, { httpMetadata: { contentType: 'audio/mpeg' } })
  await compter(env, f.id, 'car_voix', t.length); if (enStudio) await compter(env, f.id, 'car_studio', t.length)
  return new Response(mp3, { headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=31536000, immutable', ...entetes(env, req) } })
}

// ───────────── abonnement Stripe ─────────────
async function stripe(env, chemin, params, methode = 'POST') {
  const r = await fetch(`${env.STRIPE_API || 'https://api.stripe.com'}/v1/${chemin}`, { method: methode,
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET}`, 'Content-Type': 'application/x-www-form-urlencoded' }, body: params ? new URLSearchParams(params) : undefined })
  const j = await r.json(); if (!r.ok) throw new Erreur(502, 'stripe', j.error?.message || 'Paiement indisponible.'); return j
}
async function payer(env, req) {
  const f = await famille(env, req)
  const { formule } = await corps(req, 2000)
  const prix = formule === 'annuel' ? env.PRIX_ANNUEL : formule === 'mensuel' ? env.PRIX_MENSUEL : null
  if (!prix) stop(400, 'formule', 'Formule inconnue.')
  if (f.statut === 'actif') stop(409, 'deja', 'Ton abonnement est déjà actif.')
  const params = { mode: 'subscription', 'line_items[0][price]': prix, 'line_items[0][quantity]': '1', client_reference_id: f.id,
    success_url: `${env.APP_URL}?paiement=ok`, cancel_url: `${env.APP_URL}?paiement=annule`, locale: 'fr', allow_promotion_codes: 'true',
    'subscription_data[metadata][famille]': f.id, 'metadata[famille]': f.id }
  if (f.stripe_client) params.customer = f.stripe_client; else params.customer_email = f.email
  if (f.statut === 'essai' && Date.now() < f.essai_fin - 36e5) params['subscription_data[trial_end]'] = String(Math.floor(f.essai_fin / 1000))   // les jours d'essai restants sont offerts
  const s = await stripe(env, 'checkout/sessions', params)
  return { url: s.url }
}
async function portail(env, req) {
  const f = await famille(env, req)
  if (!f.stripe_client) stop(400, 'client', 'Aucun abonnement à gérer.')
  const s = await stripe(env, 'billing_portal/sessions', { customer: f.stripe_client, return_url: env.APP_URL, locale: 'fr' })
  return { url: s.url }
}
async function verifierSignature(env, brut, entete) {
  const parts = Object.fromEntries((entete || '').split(',').map((x) => x.split('=')))
  const t = parts.t, sig = (entete || '').split(',').filter((x) => x.startsWith('v1=')).map((x) => x.slice(3))
  if (!t || !sig.length || Math.abs(Date.now() / 1000 - +t) > 300) return false
  const cle = await crypto.subtle.importKey('raw', enc.encode(env.STRIPE_WEBHOOK), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const attendu = hex(await crypto.subtle.sign('HMAC', cle, enc.encode(`${t}.${brut}`)))
  return sig.includes(attendu)
}
async function webhook(env, req) {
  const brut = await req.text()
  if (!(await verifierSignature(env, brut, req.headers.get('Stripe-Signature')))) return new Response('signature', { status: 400 })
  const ev = JSON.parse(brut), o = ev.data?.object || {}
  const majAbo = async (sub) => {
    const id = sub.metadata?.famille || (await env.DB.prepare('SELECT id FROM familles WHERE stripe_client = ?').bind(sub.customer).first())?.id
    if (!id) return
    const st = { active: 'actif', trialing: 'actif', past_due: 'impaye', unpaid: 'impaye', canceled: 'resilie', incomplete_expired: 'resilie' }[sub.status] || 'impaye'
    const statut = sub.cancel_at_period_end && st === 'actif' ? 'resilie' : st
    const fin = (sub.current_period_end || sub.items?.data?.[0]?.current_period_end || 0) * 1000 || null
    const interval = sub.items?.data?.[0]?.price?.recurring?.interval
    await env.DB.prepare('UPDATE familles SET statut = ?, periode_fin = ?, stripe_client = ?, stripe_abo = ?, formule = COALESCE(?, formule) WHERE id = ?')
      .bind(statut, fin, sub.customer, sub.id, interval === 'year' ? 'annuel' : interval === 'month' ? 'mensuel' : null, id).run()
  }
  if (ev.type === 'checkout.session.completed' && o.client_reference_id) {
    await env.DB.prepare('UPDATE familles SET stripe_client = ?, stripe_abo = ?, statut = ? WHERE id = ?').bind(o.customer, o.subscription, 'actif', o.client_reference_id).run()
    if (o.subscription && env.STRIPE_SECRET) await majAbo(await stripe(env, `subscriptions/${o.subscription}`, null, 'GET')).catch(() => {})
  }
  if (/^customer\.subscription\.(created|updated|deleted)$/.test(ev.type)) await majAbo(ev.type.endsWith('deleted') ? { ...o, status: 'canceled' } : o)
  return new Response('ok')
}

// ───────────── routes ─────────────
const ROUTES = {
  'POST /api/inscription': inscription,
  'POST /api/connexion': connexion,
  'POST /api/deconnexion': deconnexion,
  'GET /api/donnees': lireDonnees,
  'PUT /api/donnees': ecrireDonnees,
  'POST /api/ia': ia,
  'POST /api/voix': voix,
  'POST /api/abonnement': payer,
  'POST /api/abonnement/gerer': portail,
  'DELETE /api/compte': supprimerCompte,
  'GET /api/compte': async (env, req) => { const f = await famille(env, req); return { compte: profilPublic(f, await usage(env, f.id)) } },
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url)
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: entetes(env, req) })
    if (url.pathname === '/api/stripe') return req.method === 'POST' ? webhook(env, req) : new Response('', { status: 405 })
    if (url.pathname === '/api/sante') return json(env, req, { ok: true, version: 1 })
    const route = ROUTES[`${req.method} ${url.pathname}`]
    if (!route) return json(env, req, { erreur: 'introuvable', message: 'Adresse inconnue.' }, 404)
    try {
      const r = await route(env, req)
      return r instanceof Response ? r : json(env, req, r)
    } catch (e) {
      if (e instanceof Erreur) return json(env, req, { erreur: e.code, message: e.message }, e.statut)
      console.error(e)
      return json(env, req, { erreur: 'serveur', message: 'Un problème est survenu. Réessaie dans un instant.' }, 500)
    }
  },
}
