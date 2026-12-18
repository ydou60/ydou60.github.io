import crypto from 'node:crypto'
const B = 'http://127.0.0.1:8787/api'
let ok = 0, ko = 0
const t = (nom, cond, info = '') => { if (cond) ok++; else { ko++; console.log('ÉCHEC', nom, info) } }
const call = async (m, p, body, jeton, brut) => { const r = await fetch(B + p, { method: m, headers: { 'Content-Type': 'application/json', Origin: 'http://localhost:8770', ...(jeton ? { Authorization: 'Bearer ' + jeton } : {}) }, body: body ? JSON.stringify(body) : undefined }); const ct = r.headers.get('content-type') || ''; return { s: r.status, h: r.headers, j: ct.includes('json') ? await r.json() : await r.text() } }
const email = `parent${Date.now()}@test.fr`
let r = await call('GET', '/sante'); t('santé', r.s === 200)
r = await call('POST', '/inscription', { email: 'pasbon', motDePasse: '12345678' }); t('email invalide refusé', r.s === 400)
r = await call('POST', '/inscription', { email, motDePasse: 'court' }); t('mdp court refusé', r.s === 400)
r = await call('POST', '/inscription', { email, motDePasse: 'MotDePasse!2026' }); t('inscription', r.s === 200 && r.j.jeton && r.j.compte.statut === 'essai' && r.j.compte.acces, JSON.stringify(r.j))
const J = r.j.jeton
t('CORS', r.h.get('access-control-allow-origin') === 'http://localhost:8770')
r = await call('POST', '/inscription', { email, motDePasse: 'MotDePasse!2026' }); t('double inscription refusée', r.s === 409)
r = await call('POST', '/connexion', { email, motDePasse: 'mauvais' }); t('mauvais mdp', r.s === 401)
r = await call('POST', '/connexion', { email: email.toUpperCase(), motDePasse: 'MotDePasse!2026' }); t('connexion (majuscules)', r.s === 200 && r.j.jeton)
r = await call('GET', '/donnees'); t('sans jeton refusé', r.s === 401)
r = await call('PUT', '/donnees', { donnees: { profils: '[{"id":"","name":"Inès"}]', 'progression:': '{"drops":5}', 'cours:': '[]' } }, J); t('écriture', r.s === 200)
r = await call('PUT', '/donnees', { donnees: { 'piratage': 'x' } }, J); t('clé interdite refusée', r.s === 400)
r = await call('GET', '/donnees', null, J); t('lecture', r.s === 200 && r.j.donnees.profils.valeur.includes('Inès') && r.j.donnees['progression:'].valeur === '{"drops":5}')
r = await call('POST', '/ia', { prompt: 'Bonjour', json: true, type: 'lecon' }, J); t('IA (repli de modèle)', r.s === 200 && r.j.texte.includes('flash-latest'), JSON.stringify(r.j))
r = await call('GET', '/compte', null, J); t('compteur de leçons', r.j.compte.lecons.utilisees === 1, JSON.stringify(r.j))
r = await call('POST', '/voix', { texte: 'Bonjour Inès', voix: 'Sulafat' }, J); t('voix studio', r.s === 200 && (await Promise.resolve(r.j)).includes('Chirp3-HD-Sulafat'), r.j)
r = await call('POST', '/voix', { texte: 'Bonjour Inès', voix: 'Sulafat' }, J); t('voix depuis le cache', r.s === 200)
r = await call('POST', '/voix', { texte: 'Une fiche', qualite: 'standard' }, J); t('voix standard', r.s === 200 && r.j.includes('Neural2'), r.j)
r = await call('POST', '/abonnement', { formule: 'mensuel' }, J); t('paiement : lien Stripe', r.s === 200 && r.j.url.includes('checkout.stripe.test'), JSON.stringify(r.j))
// Webhook signé : l'abonnement devient actif
const ev = JSON.stringify({ type: 'customer.subscription.updated', data: { object: { id: 'sub_9', customer: 'cus_9', status: 'active', metadata: { famille: (await call('GET', '/compte', null, J)).j && '' }, items: { data: [{ current_period_end: 1900000000, price: { recurring: { interval: 'year' } } }] } } } })
const fid = await (async () => { const x = await fetch(B + '/donnees', { headers: { Authorization: 'Bearer ' + J } }); return null })()
const sign = (raw) => { const ts = Math.floor(Date.now() / 1000); return `t=${ts},v1=` + crypto.createHmac('sha256', 'whsec_test').update(`${ts}.${raw}`).digest('hex') }
let w = await fetch(B + '/stripe', { method: 'POST', body: ev, headers: { 'Stripe-Signature': 't=1,v1=faux' } }); t('webhook non signé refusé', w.status === 400)
// checkout terminé pour cette famille
const famId = (await call('POST', '/abonnement', { formule: 'annuel' }, J)).j.url.split('/s/')[1]
const ev2 = JSON.stringify({ type: 'checkout.session.completed', data: { object: { client_reference_id: famId, customer: 'cus_1', subscription: 'sub_1' } } })
w = await fetch(B + '/stripe', { method: 'POST', body: ev2, headers: { 'Stripe-Signature': sign(ev2) } }); t('webhook signé accepté', w.status === 200)
r = await call('GET', '/compte', null, J); t('abonnement actif', r.j.compte.statut === 'actif' && r.j.compte.formule === 'mensuel' && r.j.compte.periodeFin === 1900000000000, JSON.stringify(r.j))
const ev3 = JSON.stringify({ type: 'customer.subscription.updated', data: { object: { id: 'sub_1', customer: 'cus_1', status: 'active', cancel_at_period_end: true, metadata: { famille: famId }, items: { data: [{ current_period_end: 1900000000, price: { recurring: { interval: 'month' } } }] } } } })
w = await fetch(B + '/stripe', { method: 'POST', body: ev3, headers: { 'Stripe-Signature': sign(ev3) } })
r = await call('GET', '/compte', null, J); t('résiliation : accès gardé jusqu’à la fin payée', r.j.compte.statut === 'resilie' && r.j.compte.acces === true, JSON.stringify(r.j))
r = await call('POST', '/abonnement/gerer', {}, J); t('portail de gestion', r.s === 200 && r.j.url)
// plafond de 30 leçons
for (let i = 0; i < 29; i++) await call('POST', '/ia', { prompt: 'x', type: 'lecon' }, J)
r = await call('POST', '/ia', { prompt: 'x', type: 'lecon' }, J); t('plafond de 30 leçons', r.s === 429 && r.j.erreur === 'limite_lecons', JSON.stringify(r.j))
r = await call('POST', '/ia', { prompt: 'x', type: 'quiz' }, J); t('autres appels IA toujours permis', r.s === 200)
// anti-rafale
let last; for (let i = 0; i < 9; i++) last = await call('POST', '/connexion', { email, motDePasse: 'faux' + i }); t('anti-rafale', last.s === 429)
// suppression RGPD
r = await call('DELETE', '/compte', { motDePasse: 'mauvais' }, J); t('suppression : mdp exigé', r.s === 401)
r = await call('DELETE', '/compte', { motDePasse: 'MotDePasse!2026' }, J); t('suppression du compte', r.s === 200)
r = await call('GET', '/donnees', null, J); t('plus rien après suppression', r.s === 401)
// essai terminé → accès bloqué
const e2 = `essai${Date.now()}@test.fr`; r = await call('POST', '/inscription', { email: e2, motDePasse: 'MotDePasse!2026' })
console.log(`\n${ok} réussis, ${ko} échecs`)
