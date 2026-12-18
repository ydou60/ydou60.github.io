// L'École Facile : compte parent, sauvegarde en ligne et abonnement (actif seulement si APP.api est renseigné)
let COMPTE = null
const jeton = () => { try { return localStorage.getItem(APP.id + '-jeton') || '' } catch { return '' } }
async function api(chemin, methode = 'GET', corps) {
  let r
  try { r = await fetch(APP.api + chemin, { method: methode, headers: { 'Content-Type': 'application/json', ...(jeton() ? { Authorization: 'Bearer ' + jeton() } : {}) }, body: corps ? JSON.stringify(corps) : undefined }) }
  catch { throw { code: 'reseau', message: 'Pas de connexion internet. Vérifie le wifi ou la 4G.' } }
  const j = await r.json().catch(() => ({}))
  if (r.status === 401 && jeton() && chemin !== '/connexion') { seDeconnecter(true); throw { code: 'session', message: j.message } }
  if (!r.ok) throw { code: j.erreur || 'erreur', message: j.message || 'Un problème est survenu.', statut: r.status }
  return j
}
const joursRestants = (t) => Math.max(0, Math.ceil((t - Date.now()) / 864e5))

// ── Sauvegarde en ligne : chaque changement part quelques secondes après ──
const cleProg = (id) => APP.key + (id ? '-' + id : ''), cleCours = (id) => APP.ckey + (id ? '-' + id : '')
let syncT = null
function pushProgress() {
  if (!APP.api || !jeton()) return
  clearTimeout(syncT)
  syncT = setTimeout(() => {
    const d = {}; try { d.profils = localStorage.getItem(APP.id + '-profils') || '[]'; d['progression:' + PROFILE_ID] = localStorage.getItem(KEY) || '{}'; d['cours:' + PROFILE_ID] = localStorage.getItem(CKEY) || '[]' } catch {}
    api('/donnees', 'PUT', { donnees: d }).catch(() => {})
  }, 3000)
}
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && syncT) { clearTimeout(syncT); syncT = null; pushProgress(); } })
async function syncAll() {                 // tout envoyer (après la création des profils)
  const d = {}; let list = []
  try { list = JSON.parse(localStorage.getItem(APP.id + '-profils') || '[]'); d.profils = JSON.stringify(list) } catch {}
  for (const p of list) { try { d['progression:' + p.id] = localStorage.getItem(cleProg(p.id)) || '{}'; d['cours:' + p.id] = localStorage.getItem(cleCours(p.id)) || '[]' } catch {} }
  await api('/donnees', 'PUT', { donnees: d }).catch(() => {})
}
async function pullAll() {                 // tout récupérer (connexion sur un nouvel appareil)
  const { donnees, compte } = await api('/donnees'); COMPTE = compte
  for (const [cle, { valeur }] of Object.entries(donnees || {})) {
    try {
      if (cle === 'profils') localStorage.setItem(APP.id + '-profils', valeur)
      else if (cle.startsWith('progression:')) localStorage.setItem(cleProg(cle.slice(12)), valeur)
      else if (cle.startsWith('cours:')) localStorage.setItem(cleCours(cle.slice(6)), valeur)
    } catch {}
  }
  return donnees || {}
}
async function refreshCompte() {
  if (!APP.api || !jeton()) return null
  try { COMPTE = (await api('/compte')).compte } catch { return COMPTE }
  if (COMPTE && !COMPTE.acces && !document.querySelector('.pay')) paywallPage()
  return COMPTE
}
function seDeconnecter(silencieux) {
  try { for (const k of Object.keys(localStorage)) if (k.startsWith(APP.id + '-') || k.startsWith(APP.key) || k.startsWith(APP.ckey)) localStorage.removeItem(k); sessionStorage.clear() } catch {}
  if (!silencieux) api('/deconnexion', 'POST').catch(() => {})
  location.reload()
}

// ── Écrans : créer un compte / se connecter ──
function authPage(mode, suite) {
  const inscr = mode === 'inscription'
  const email = h('input', { type: 'email', placeholder: 'ton@email.fr', autocomplete: 'email', inputMode: 'email' })
  const mdp = h('input', { type: 'password', placeholder: inscr ? '8 caractères minimum' : 'Ton mot de passe', autocomplete: inscr ? 'new-password' : 'current-password' })
  const msg = h('p', { className: 'pf-err', hidden: true })
  const go = h('button', { className: 'btn', onclick: async () => {
    msg.hidden = true; go.disabled = true; go.textContent = inscr ? 'Création du compte…' : 'Connexion…'
    try {
      const r = await api(inscr ? '/inscription' : '/connexion', 'POST', { email: email.value.trim(), motDePasse: mdp.value })
      localStorage.setItem(APP.id + '-jeton', r.jeton); COMPTE = r.compte
      if (inscr) return suite ? suite() : kidForm(() => pinStep(), true)
      const d = await pullAll()
      if (!d.profils) return kidForm(() => pinStep(), true)
      try { sessionStorage.removeItem(APP.id + '-choisi'); localStorage.setItem(APP.id + '-profil', JSON.parse(d.profils.valeur)[0]?.id || '') } catch {}
      location.reload()
    } catch (e) { msg.textContent = e.message || 'Un problème est survenu.'; msg.hidden = false; go.disabled = false; go.textContent = inscr ? 'Créer mon compte' : 'Me connecter' }
  } }, inscr ? 'Créer mon compte' : 'Me connecter')
  mount(h('div', { className: 'pf' },
    h('button', { className: 'back', onclick: () => welcomePage() }, '‹ Retour'),
    h('p', { className: 'kicker' }, inscr ? '7 jours gratuits, sans carte bancaire' : 'Bon retour !'),
    h('h1', {}, inscr ? 'Ton compte parent' : 'Connexion'),
    h('div', { className: 'card' }, h('label', { className: 'field' }, 'E-mail', email), h('label', { className: 'field' }, 'Mot de passe', mdp), msg),
    go,
    h('p', { className: 'pf-small' }, inscr ? h('a', { href: '#', onclick: (e) => { e.preventDefault(); authPage('connexion') } }, 'J’ai déjà un compte') : h('a', { href: '#', onclick: (e) => { e.preventDefault(); authPage('inscription') } }, 'Créer un compte')),
    !inscr && h('p', { className: 'pf-small' }, 'Mot de passe oublié ? Écris-nous : ', h('a', { href: 'mailto:ydou6o@gmail.com' }, 'ydou6o@gmail.com')),
    inscr && h('p', { className: 'pf-small', html: 'En créant ton compte, tu acceptes les <a href="../cgv.html">conditions</a> et la <a href="../confidentialite.html">politique de confidentialité</a>.' })))
  setTimeout(() => email.focus(), 60)
}

// ── Abonnement ──
async function payer(formule, btn) {
  btn.disabled = true; const t = btn.textContent; btn.textContent = 'Ouverture du paiement sécurisé…'
  try { const { url } = await api('/abonnement', 'POST', { formule }); location.href = url }
  catch (e) { btn.disabled = false; btn.textContent = t; guToast(e.message || 'Paiement indisponible pour le moment.') }
}
function plans() {
  return h('div', { className: 'pay-plans' },
    h('div', { className: 'pay-plan' }, h('b', {}, 'Mensuel'), h('p', { className: 'pay-amt' }, '9,99 €', h('small', {}, ' / mois')), h('p', {}, 'Toute la famille, jusqu’à 3 enfants. Sans engagement.'),
      h('button', { className: 'btn ghost', onclick: (e) => payer('mensuel', e.currentTarget) }, 'Choisir le mensuel')),
    h('div', { className: 'pay-plan best' }, h('span', { className: 'pay-tag' }, '2 mois offerts'), h('b', {}, 'Annuel'), h('p', { className: 'pay-amt' }, '79 €', h('small', {}, ' / an')), h('p', {}, 'Soit 6,58 € par mois, toute l’année scolaire.'),
      h('button', { className: 'btn', onclick: (e) => payer('annuel', e.currentTarget) }, 'Choisir l’annuel')))
}
function paywallPage() {
  stopVoice?.()
  mount(h('div', { className: 'pf pay' },
    h('div', { className: 'pf-brand' }, h('span', { className: 'pf-logo' }, 'É'), h('b', {}, APP.name)),
    h('h1', {}, COMPTE?.statut === 'essai' ? 'Ton essai gratuit est terminé' : 'Ton abonnement n’est plus actif'),
    h('p', {}, 'Tes leçons et la progression de tes enfants sont bien gardées. Choisis une formule pour continuer à réviser en jouant.'),
    plans(),
    h('p', { className: 'pf-small' }, 'Paiement sécurisé par Stripe. Résiliable en un clic depuis l’espace parents.'),
    h('p', { className: 'pf-small' }, h('a', { href: '#', onclick: (e) => { e.preventDefault(); seDeconnecter() } }, 'Se déconnecter'))))
}
function accountBanner() {
  if (!APP.api || !COMPTE || COMPTE.statut !== 'essai') return null
  const j = joursRestants(COMPTE.essaiFin)
  return h('button', { className: 'pay-banner', onclick: () => parentGate() }, h('b', {}, j > 1 ? `Essai gratuit : encore ${j} jours` : j === 1 ? 'Dernier jour d’essai gratuit' : 'Essai terminé'), h('span', {}, 'S’abonner ›'))
}
function accountCard() {
  if (!APP.api || !COMPTE) return null
  const c = COMPTE, fin = (t) => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  const etat = c.statut === 'essai' ? `Essai gratuit jusqu’au ${fin(c.essaiFin)}` : c.statut === 'actif' ? `Abonnement ${c.formule || ''} actif${c.periodeFin ? `, renouvelé le ${fin(c.periodeFin)}` : ''}` : c.statut === 'resilie' ? `Résilié : accès jusqu’au ${fin(c.periodeFin)}` : 'Paiement en attente : mets à jour ta carte'
  return h('div', { className: 'card' }, h('h2', {}, 'Mon abonnement'),
    h('p', {}, h('b', {}, etat)), h('p', { style: 'color:var(--dim)' }, `${c.email} · Leçons ajoutées ce mois-ci : ${c.lecons.utilisees} / ${c.lecons.max}`),
    c.statut === 'essai' || (c.statut === 'resilie' && !c.acces) ? plans()
      : h('button', { className: 'btn ghost', onclick: async (e) => { const b = e.currentTarget; b.disabled = true; try { location.href = (await api('/abonnement/gerer', 'POST', {})).url } catch (er) { b.disabled = false; guToast(er.message) } } }, 'Gérer ou résilier mon abonnement'),
    h('button', { className: 'btn ghost', onclick: () => seDeconnecter() }, 'Se déconnecter'),
    h('details', { className: 'pay-del' }, h('summary', {}, 'Supprimer mon compte et toutes mes données'),
      h('p', { style: 'color:var(--dim)' }, 'Tout sera effacé définitivement : profils, leçons, progression. L’abonnement est arrêté.'),
      (() => { const m = h('input', { type: 'password', placeholder: 'Ton mot de passe' }); return h('div', {}, m, h('button', { className: 'btn', style: 'background:#d9534f;margin-top:8px', onclick: async () => { try { await api('/compte', 'DELETE', { motDePasse: m.value }); seDeconnecter(true) } catch (er) { guToast(er.message) } } }, 'Supprimer définitivement')) })()))
}
// Retour du paiement Stripe
;(() => { const p = new URLSearchParams(location.search).get('paiement'); if (!p) return
  history.replaceState(null, '', location.pathname)
  setTimeout(() => guToast(p === 'ok' ? 'Merci ! Ton abonnement est activé. Bonnes révisions !' : 'Paiement annulé : rien n’a été prélevé.'), 800) })()
