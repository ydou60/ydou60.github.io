// Izi School : les 4 jeux « poussés » du Gaming Universe, tous faits avec les questions des leçons.
// Nexus (8 mondes à ouvrir, la carte se garde d'une partie à l'autre), Academy Quest (un héros qui monte de niveau
// et débloque son équipement), Smart City (tu choisis tes bâtiments, ta ville grandit pour toujours),
// Mind Breakers (contre la montre, mode fièvre, rangs Bronze → Maître).
// Règles communes : 8 défis, d'abord les notions à revoir ; une erreur → un indice, puis l'explication ;
// la question ratée revient à la fin ; la révision espacée (srs) et les gouttes fonctionnent comme partout.

function gmGates(deck, n = 8) {
  try { izHintFrom(deck.c) } catch {} 
  const t0 = today(), prio = (q) => { const c = save.cards[q.id]; return !c ? 1 : c.due <= t0 ? (c.box === 0 ? 0 : .5) : 2 + c.box }
  const out = []
  for (const q of shuffle(deck.qs).sort((a, b) => prio(a) - prio(b))) { for (const g of shuffle(runGates([q])).slice(0, 1)) out.push(g); if (out.length >= n) break }
  return out
}
const gmSay = (t) => { if (save.sound) speak(Array.isArray(t) ? t : [t]) }
const gmSfx = (k) => { try { SFX.play(k) } catch {} }
const gmBuzz = (ms) => { try { navigator.vibrate?.(ms) } catch {} }
const gmWait = (ms) => new Promise((r) => setTimeout(r, ms))
const gmPop = (api, t, cls = '') => { const el = h('div', { className: 'gm-pop ' + cls }, t); api.scene.append(el); setTimeout(() => el.remove(), 1600) }
const gmFloat = (el, t, cls = '') => { const r = el.getBoundingClientRect(), f = h('div', { className: 'gm-float ' + cls, style: `left:${r.left + r.width / 2}px;top:${r.top + 6}px` }, t); document.body.append(f); setTimeout(() => f.remove(), 1100) }
const gmBurst = (el, cols, n = 14) => { const r = el.getBoundingClientRect(); for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 120, p = h('i', { className: 'gm-shard', style: `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--r:${Math.random() * 720}deg;background:${cols[i % cols.length]}` }); document.body.append(p); setTimeout(() => p.remove(), 900) } }
const gmGame = (id) => GU_GAMES.find((g) => g.id === id)
const gmBack = (deck) => ({ mat: deck.c ? matOf(deck.c).id : null, id: deck.id, err: deck.err })

// ═════════ Le moteur commun ═════════
function gmShell(deck, spec) {
  stopVoice(); closeSheet?.(); document.getElementById('gm')?.remove()
  const gates = gmGates(deck, spec.n || 8)
  if (!gates.length) return guToast('Pas assez de questions dans cette leçon pour ce jeu.')
  const total = gates.length, queue = [...gates], again = new Set(), mastered = []
  const st = { done: 0, first: 0, xp: 0, score: 0, combo: 0, best: 0, total, tries: 0, gate: null, busy: false }
  const wrap = h('div', { id: 'gm', className: 'gm gm-' + spec.id })
  const prog = h('div', { className: 'gm-prog' }), scoreEl = h('b', { className: 'gm-score' }, '0')
  const musicBtn = h('button', { className: 'gm-x', 'aria-label': 'Musique', onclick: () => { save.runMusicOff = !save.runMusicOff; store(); if (save.runMusicOff) musicStop(); else musicStart(); musicBtn.classList.toggle('off', !!save.runMusicOff) } }, icoEl('vol', 16, 2.4))
  musicBtn.classList.toggle('off', !!save.runMusicOff)
  const hud = h('div', { className: 'gm-hud' }, h('button', { className: 'gm-x', 'aria-label': 'Quitter le jeu', onclick: () => quit() }, icoEl('x', 16, 3)), prog, scoreEl, musicBtn)
  const scene = h('div', { className: 'gm-scene' }), qcard = h('div', { className: 'gm-q' }), opts = h('div', { className: 'gm-opts' }), help = h('div', { className: 'gm-help', hidden: true })
  wrap.append(hud, scene, qcard, opts, help)
  document.body.append(wrap); document.body.classList.add('gm-on')
  const api = { wrap, scene, st, deck, total, setScore: (v) => { st.score = v; scoreEl.textContent = String(v); scoreEl.classList.remove('bump'); void scoreEl.offsetWidth; scoreEl.classList.add('bump') } }
  const drawProg = () => prog.replaceChildren(...gates.map((_, i) => h('i', { className: i < st.done ? 'ok' : i === st.done ? 'cur' : '' })))
  spec.init?.(api)
  const fever = () => wrap.classList.toggle('fever', st.combo >= 3)
  function start() { musicStart(); next() }
  function next() {
    help.hidden = true; st.tries = 0; st.busy = false; drawProg(); fever()
    if (!queue.length) return finish()
    const g = st.gate = queue.shift()
    let fig = null; try { fig = g.d ? drawEl(g.d) : null } catch {}
    qcard.replaceChildren(h('p', { className: 'gm-k' }, spec.kicker ? spec.kicker(st) : `Défi ${Math.min(st.done + 1, total)} sur ${total}`), h('div', { className: 'gm-qt' }, g.q), ...(fig ? [h('div', { className: 'gm-fig' }, fig)] : []))
    qcard.classList.remove('in'); void qcard.offsetWidth; qcard.classList.add('in')
    opts.replaceChildren(...g.opts.map((o, k) => { const el = spec.option ? spec.option(api, o, k, (e) => answer(e, o)) : h('button', { className: 'gm-opt', style: `--d:${k * .08}s`, onclick: (e) => answer(e.currentTarget, o) }, h('span', {}, o)); if (o === g.good) el.dataset.good = '1'; return el }))
    opts.dataset.n = String(g.opts.length); opts.dataset.long = g.opts.some((o) => String(o).length > 26) ? '1' : ''
    spec.onQuestion?.(api, g)
    gmSay(g.q)
  }
  async function answer(el, o) {
    if (st.busy || el.disabled) return
    const g = st.gate
    if (o === g.good) {
      st.busy = true
      const ok1 = st.tries === 0, id = String(g.id).split(':')[0]
      if (ok1) { st.first++; st.combo++; st.best = Math.max(st.best, st.combo); st.xp += 15; if (!mastered.includes(id)) mastered.push(id); GU().xp = (GU().xp || 0) + 15 } else { st.combo = 0; if (!again.has(g.id)) { again.add(g.id); queue.push({ ...g, opts: shuffle(g.opts) }) } }
      srs(id, ok1); store()
      st.done = Math.min(total, st.done + 1)
      el.classList.add('ok'); gmSfx('good'); gmBuzz(30); help.hidden = true; fever()
      if (ok1 && st.combo >= 2) gmPop(api, st.combo >= 3 ? `Mode fièvre · combo x${st.combo} !` : `Combo x${st.combo} !`, st.combo >= 3 ? 'hot' : '')
      await (spec.onGood?.(api, el, ok1) || gmWait(700))
      next()
    } else {
      st.tries++; el.disabled = true; el.classList.add('no'); gmSfx('bad'); gmBuzz([40, 40, 40]); st.combo = 0; fever()
      wrap.classList.remove('shake'); void wrap.offsetWidth; wrap.classList.add('shake')
      spec.onBad?.(api, el)
      const left = [...opts.children].filter((b) => !b.disabled).length
      if (st.tries >= 2 || left <= 1) {
        help.replaceChildren(h('b', {}, 'L’explication'), h('p', {}, `La bonne réponse : « ${g.good} ». ${g.why || ''}`), h('small', {}, 'Touche la bonne réponse pour continuer.'))
        ;[...opts.children].forEach((b) => { if (b.dataset.good === '1') b.classList.add('show') })
        gmSay([`La bonne réponse, c’est : ${g.good}.`, g.why || ''])
      } else {
        const tip = g.why ? g.why.split(/(?<=[.!?])\s/)[0].replace(new RegExp(String(g.good).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '…') : ''
        help.replaceChildren(h('b', {}, 'Un indice'), h('p', {}, tip ? 'Relis bien : ' + tip : 'Pas tout à fait. Relis la question et essaie encore !'))
        gmSay('Pas tout à fait. Essaie encore !')
      }
      help.hidden = false
    }
  }
  function cleanup() { spec.cleanup?.(api); musicStop(); stopVoice(); wrap.remove(); document.body.classList.remove('gm-on') }
  function quit() { cleanup(); if (spec.back) spec.back(deck); else pickLesson(gmGame(spec.id), gmBack(deck)) }
  function finish() {
    const n20 = Math.round(20 * st.first / total)
    const rec = (GU()[spec.id + 'Rec'] = GU()[spec.id + 'Rec'] || { games: 0, best: 0, top: [] }); rec.games++; const isRecord = st.score > (rec.best || 0); rec.best = Math.max(rec.best || 0, st.score)
    rec.top = [...(rec.top || []), st.score].sort((a, b) => b - a).slice(0, 5)
    const rw = earn(n20, spec.id + ':' + deck.id, false, st.first === total)
    const extra = spec.onEnd?.(api) || null; store()
    const art = spec.endArt ? spec.endArt(api) : null
    cleanup(); confetti(50); beep([523, 659, 784, 1047])
    const stars = st.first === total ? 3 : st.first >= total * .6 ? 2 : st.first > 0 ? 1 : 0
    const missed = gates.filter((c) => again.has(c.id)), g = gmGame(spec.id)
    mount(h('div', { className: 'iz gm-end' },
      h('div', { className: 'gm-stars' }, [0, 1, 2].map((i) => h('span', { className: i < stars ? 'on' : '', style: `animation-delay:${i * .15}s`, html: icon('star', i === 1 ? 72 : 54, 0) }))),
      h('h1', {}, spec.endTitle ? spec.endTitle(st) : 'Mission réussie !'),
      h('p', { className: 'iz-sub', style: 'text-align:center' }, `${deck.t} · ${st.first} sur ${total} du premier coup`),
      isRecord && rec.games > 1 && h('p', { className: 'gm-record' }, 'Nouveau record !'),
      extra, art,
      h('div', { className: 'gm-stats' }, h('span', {}, h('b', {}, String(st.score)), 'points'), h('span', {}, h('b', {}, '+' + st.xp), 'XP'), h('span', {}, h('b', {}, rw.coins ? '+' + rw.coins : '0'), 'gouttes'), h('span', {}, h('b', {}, 'x' + st.best), 'meilleur combo')),
      !rw.coins && h('p', { className: 'iz-sub', style: 'text-align:center' }, rw.repeat ? 'Gouttes déjà gagnées cette semaine avec cette leçon.' : 'Pour gagner des gouttes : au moins 18/20.'),
      ...rw.bonusMsgs.map((m) => h('p', { className: 'iz-sub', style: 'text-align:center' }, m)),
      h('div', { className: 'card gm-top' }, h('p', { className: 'kicker' }, 'Tes meilleurs scores'), h('ol', {}, rec.top.map((v) => h('li', { className: v === st.score ? 'me' : '' }, h('b', {}, String(v)), ' points')))),
      missed.length ? h('div', { className: 'card' }, h('p', { className: 'kicker' }, 'À retravailler (elles reviendront)'), h('ul', { className: 'gm-miss' }, missed.map((c) => h('li', {}, h('b', {}, c.q), h('p', {}, 'Réponse : ' + c.good))))) : null,
      h('button', { className: 'iz-cta', onclick: () => spec.again(deck) }, icoEl('play', 16, 0), 'Rejouer'),
      spec.back && h('button', { className: 'btn', onclick: () => spec.back(deck) }, spec.backLabel || 'Retour'),
      h('button', { className: 'btn ghost', onclick: () => pickLesson(g, gmBack(deck)) }, 'Changer de leçon'),
      h('button', { className: 'btn ghost', onclick: () => universePage() }, 'Changer de jeu')))
    gmSay([stars === 3 ? 'Parfait ! Tout du premier coup !' : `Bravo ! ${st.first} sur ${total} du premier coup.`])
  }
  wrap.__test = { close: cleanup, start: () => { wrap.querySelector('.gm-intro')?.remove(); start() }, win: () => { const b = [...opts.children].find((x) => x.dataset.good === '1'); if (b) b.click() }, bad: () => { const b = [...opts.children].find((x) => x.dataset.good !== '1' && !x.disabled); if (b) b.click() }, st: () => ({ ...st, q: st.gate?.q }) }
  const intro = h('div', { className: 'gm-intro' },
    h('button', { className: 'gm-x gm-intro-x', 'aria-label': 'Retour', onclick: () => quit() }, icoEl('left', 18, 2.8)),
    h('div', { className: 'gm-intro-img' }, h('img', { src: gmGame(spec.id).img, alt: '' })),
    h('h1', {}, gmGame(spec.id).name), h('p', { className: 'gm-intro-sub' }, `Avec ta leçon : ${deck.t}`),
    spec.intro ? spec.intro(api) : null,
    h('ul', { className: 'gm-rules' }, ...(spec.rules || []).map((r) => h('li', {}, r))),
    h('button', { className: 'iz-cta', onclick: () => { try { unlockAudio() } catch {} intro.remove(); start() } }, icoEl('play', 16, 0), 'C’est parti'))
  wrap.append(intro)
  return api
}

// ═════════ JEU 3 : NEXUS · ouvre les portails, monde après monde ═════════
const NX_WORLDS = [
  ['Le monde des cristaux', '#6a3cff', '#1b0f4a', 'cristal'], ['La forêt lumineuse', '#19b36b', '#06281c', 'feuille'], ['Le désert d’or', '#ff9d2e', '#3a1c05', 'sable'], ['L’océan des étoiles', '#2fb4ff', '#04223a', 'bulle'],
  ['Les volcans', '#ff4a1c', '#3a0d05', 'braise'], ['La cité des nuages', '#c79bff', '#24123f', 'nuage'], ['Les glaces éternelles', '#8ee8ff', '#0b2c3a', 'neige'], ['Le cœur du Nexus', '#ffe08a', '#2a1f05', 'or']]
const NX = () => (GU().nx = GU().nx || { portals: 0, frags: 0 })
const nxWorld = () => Math.min(7, Math.floor(NX().portals / 8))
function nexusGame(deck) {
  let net, fx, w0 = nxWorld()
  const paint = (api) => { const w = NX_WORLDS[nxWorld()]; api.wrap.style.setProperty('--w1', w[1]); api.wrap.style.setProperty('--w2', w[2]); fx.className = 'nx-fx ' + w[3] }
  return gmShell(deck, {
    id: 'nexus',
    rules: ['Chaque bonne réponse ouvre un portail et recharge le Nexus.', '8 portails = un nouveau monde débloqué, pour toujours.', 'Enchaîne sans erreur : le mode fièvre double les points.'],
    intro: () => h('div', { className: 'nx-map' }, NX_WORLDS.map((w, i) => h('span', { className: i < nxWorld() ? 'done' : i === nxWorld() ? 'cur' : '', style: `--c:${w[1]}` }, h('b', {}, String(i + 1)), h('small', {}, w[0])))),
    kicker: () => `${NX_WORLDS[nxWorld()][0]} · portail ${(NX().portals % 8) + 1} sur 8`,
    init(api) {
      net = h('div', { className: 'nx-net' }); fx = h('div', { className: 'nx-fx' }, ...Array.from({ length: 16 }, (_, i) => h('i', { style: `left:${(i * 37) % 100}%;animation-delay:${-i * .7}s` })))
      api.scene.append(h('div', { className: 'nx-sky' }), fx, net); paint(api)
    },
    onQuestion(api) {
      paint(api)
      const k = NX().portals % 8, pts = Array.from({ length: 8 }, (_, i) => [8 + i * 12, 50 + Math.sin(i * 1.3) * 28])
      net.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${pts.slice(1).map((p, i) => `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${p[0]}" y2="${p[1]}" class="${i + 1 <= k ? 'on' : ''}"/>`).join('')}</svg>` +
        pts.map((p, i) => `<i class="${i < k ? 'on' : i === k ? 'cur' : ''}" style="left:${p[0]}%;top:${p[1]}%"></i>`).join('')
    },
    option: (api, o, k, go) => h('button', { className: 'gm-opt nx-door', style: `--d:${k * .12}s`, onclick: (e) => go(e.currentTarget) }, h('span', { className: 'nx-swirl' }), h('span', { className: 'nx-rune' }, '◆'), h('span', { className: 'nx-plate' }, o)),
    async onGood(api, el, ok1) {
      el.classList.add('open'); gmSfx('swoosh'); gmBurst(el, ['#fff', NX_WORLDS[nxWorld()][1], '#ffe08a'])
      const pts = (ok1 ? 100 : 40) * (api.st.combo >= 3 ? 2 : 1); api.setScore(api.st.score + pts); gmFloat(el, '+' + pts, api.st.combo >= 3 ? 'hot' : '')
      NX().portals++; NX().frags += ok1 ? 1 : 0; store()
      if (NX().portals % 8 === 0 && nxWorld() > w0) { w0 = nxWorld(); api.wrap.classList.add('warp'); gmPop(api, `Nouveau monde : ${NX_WORLDS[nxWorld()][0]} !`, 'big'); await gmWait(1400); api.wrap.classList.remove('warp') }
      else await gmWait(900)
    },
    onBad(api, el) { el.classList.add('shut') },
    onEnd: () => h('p', { className: 'gm-record', style: 'background:rgba(255,224,138,.15);color:#ffe08a' }, `Monde ${nxWorld() + 1} sur 8 · ${NX().portals} portails ouverts · ${NX().frags} fragments`),
    endTitle: (st) => st.first === st.total ? 'Le Nexus brille !' : 'Portails ouverts !',
    again: (d) => nexusGame(d),
  })
}

// ═════════ JEU 4 : ACADEMY QUEST · ton héros monte de niveau et débloque son équipement ═════════
const AQ_FOES = [['Grignotin', '#8bd346', '#3f7f12'], ['Brumeux', '#9aa5ff', '#3949ab'], ['Pique-Pique', '#ff7bb8', '#c2185b'], ['Glaçon', '#8ee8ff', '#0f7f9a'], ['Fumerolle', '#ffb03a', '#c2410c'], ['Le Roi Oubli', '#c79bff', '#5b21b6']]
const AQ_GEAR = [[1, 'Bâton d’apprenti'], [2, 'Cape de l’académie'], [3, 'Chapeau de mage'], [5, 'Bâton de cristal'], [7, 'Couronne du savoir'], [10, 'Ailes de lumière']]
const AQ = () => (GU().aq = GU().aq || { lv: 1, xp: 0, wins: 0 })
const aqNeed = (lv) => 60 + lv * 40
const aqHero = (col, lv) => `<svg viewBox="0 0 130 160" aria-hidden="true"><ellipse cx="62" cy="152" rx="34" ry="6" fill="rgba(0,0,0,.3)"/>${lv >= 10 ? `<path d="M30 80 Q-8 40 8 100 Q20 96 34 98Z M94 80 Q132 40 116 100 Q104 96 90 98Z" fill="#fff6c8" opacity=".9"/>` : ''}${lv >= 2 ? `<path d="M34 72 Q16 130 30 146 L94 146 Q108 130 90 72Z" fill="#14123a" opacity=".85"/>` : ''}<path d="M34 76 Q24 136 44 146 L80 146 Q100 136 90 76 Z" fill="${col}"/><path d="M40 84 L84 84 L80 146 L44 146 Z" fill="#fff" opacity=".16"/><circle cx="62" cy="56" r="26" fill="#ffd9b8"/><path d="M35 52 Q38 24 64 26 Q90 28 89 54 Q80 40 62 40 Q46 40 35 52Z" fill="#3a2418"/>${lv >= 3 ? `<path d="M30 38 L62 -4 L94 38 Z" fill="#3b30f0"/><circle cx="62" cy="2" r="5" fill="#ffe08a"/>` : ''}${lv >= 7 ? `<path d="M42 32 L48 16 L56 28 L62 12 L68 28 L76 16 L82 32 Z" fill="#ffe08a" stroke="#c2700a" stroke-width="2"/>` : ''}<circle cx="53" cy="58" r="3.6" fill="#1c1240"/><circle cx="71" cy="58" r="3.6" fill="#1c1240"/><path d="M55 68 Q62 73 69 68" fill="none" stroke="#1c1240" stroke-width="3" stroke-linecap="round"/><path d="M96 100 L116 58" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><circle class="aq-orb" cx="117" cy="55" r="${lv >= 5 ? 11 : 8}" fill="${lv >= 5 ? '#8ee8ff' : '#ffe08a'}"/></svg>`
const aqFoe = (c1, c2, boss) => `<svg viewBox="0 0 140 150" aria-hidden="true"><ellipse cx="70" cy="142" rx="44" ry="7" fill="rgba(0,0,0,.3)"/><path d="M30 60 L22 26 L48 46 Z M110 60 L118 26 L92 46 Z" fill="${c2}"/><path d="M20 100 Q14 44 70 40 Q126 44 120 100 Q122 138 70 138 Q18 138 20 100Z" fill="${c1}" stroke="${c2}" stroke-width="5"/><ellipse cx="52" cy="84" rx="11" ry="13" fill="#fff"/><ellipse cx="88" cy="84" rx="11" ry="13" fill="#fff"/><circle cx="54" cy="87" r="6" fill="#1c1240"/><circle cx="86" cy="87" r="6" fill="#1c1240"/><path d="M48 112 Q70 102 92 112 L86 118 L80 112 L74 118 L68 112 L62 118 L56 112 Z" fill="#fff" stroke="${c2}" stroke-width="2"/>${boss ? `<path d="M44 40 L52 18 L62 34 L70 12 L78 34 L88 18 L96 40 Z" fill="#ffe08a" stroke="#c2700a" stroke-width="3"/>` : ''}</svg>`
function academyGame(deck) {
  let hero, foeEl, foeHp, heroHp, foeName, fx, lvEl, foe = 0, hp = 2, maxHp = 2, life = 5, nFoes = 4, gained = 0, api0 = null
  const lv0 = AQ().lv, order = shuffle(AQ_FOES.slice(0, 5))
  const foeOf = (i) => i === nFoes - 1 && nFoes > 1 ? AQ_FOES[5] : order[i % order.length]
  const foeMax = (i) => { const per = Math.floor(api0.total / nFoes); return per + (i === nFoes - 1 ? api0.total - per * nFoes : 0) }
  const drawFoe = () => { const f = foeOf(foe), boss = foe === nFoes - 1 && nFoes > 1; foeEl.className = 'aq-foe' + (boss ? ' boss' : ''); foeEl.innerHTML = aqFoe(f[1], f[2], boss); foeName.textContent = boss ? f[0] + ' · BOSS' : f[0] }
  const drawHp = () => { heroHp.replaceChildren(...Array.from({ length: 5 }, (_, i) => h('i', { className: i < life ? 'on' : '' }))); foeHp.replaceChildren(h('span', { style: `width:${Math.max(0, hp) / Math.max(1, maxHp) * 100}%` })) }
  const drawLv = () => { const a = AQ(); lvEl.replaceChildren(h('b', {}, `Niv. ${a.lv}`), h('span', {}, h('i', { style: `width:${Math.min(100, a.xp / aqNeed(a.lv) * 100)}%` }))) }
  const addXp = (n) => { const a = AQ(); a.xp += n; gained += n; while (a.xp >= aqNeed(a.lv)) { a.xp -= aqNeed(a.lv); a.lv++; const g = AQ_GEAR.find((x) => x[0] === a.lv); gmPop(api0, g ? `Niveau ${a.lv} ! ${g[1]}` : `Niveau ${a.lv} !`, 'big'); hero.innerHTML = aqHero(profileColor() || '#3b30f0', a.lv) } store(); drawLv() }
  return gmShell(deck, {
    id: 'academy',
    rules: ['Chaque bonne réponse lance un sort sur le monstre.', 'Combo de 3 = coup critique, dégâts doublés.', 'Ton héros gagne de l’XP et débloque son équipement, partie après partie.'],
    intro: () => { const a = AQ(); return h('div', { className: 'aq-card' }, h('div', { className: 'aq-mini', html: aqHero(profileColor() || '#3b30f0', a.lv) }), h('div', {}, h('b', {}, `Ton héros · niveau ${a.lv}`), h('small', {}, `${a.wins} monstres vaincus`), h('div', { className: 'aq-gear' }, AQ_GEAR.map(([l, n]) => h('span', { className: a.lv >= l ? 'on' : '' }, a.lv >= l ? n : `Niv. ${l}`))))) },
    kicker: () => `Combat · ${foeOf(foe)[0]}${foe === nFoes - 1 && nFoes > 1 ? ' (boss)' : ''}`,
    init(api) {
      api0 = api; nFoes = Math.min(4, Math.max(1, Math.ceil(api.total / 2))); hp = maxHp = foeMax(0)
      hero = h('div', { className: 'aq-hero', html: aqHero(profileColor() || '#3b30f0', AQ().lv) })
      foeEl = h('div', { className: 'aq-foe' }); fx = h('div', { className: 'aq-fx' })
      heroHp = h('div', { className: 'aq-hp aq-hh' }); foeHp = h('div', { className: 'aq-hp aq-hf' }); foeName = h('b', { className: 'aq-name' }); lvEl = h('div', { className: 'aq-lv' })
      api.scene.append(h('div', { className: 'aq-arena' }), heroHp, lvEl, foeHp, foeName, hero, foeEl, fx)
      drawFoe(); drawHp(); drawLv()
    },
    option: (api, o, k, go) => h('button', { className: 'gm-opt aq-spell', style: `--d:${k * .08}s`, onclick: (e) => go(e.currentTarget) }, h('span', { className: 'aq-rune' }, ['✦', '❖', '✸'][k % 3]), h('span', {}, o)),
    async onGood(api, el, ok1) {
      const crit = ok1 && api.st.combo >= 3, dmg = crit ? 2 : 1
      hero.classList.remove('hit'); hero.classList.add('atk'); fx.className = 'aq-fx go' + (crit ? ' crit' : ''); gmSfx('swoosh')
      await gmWait(380); foeEl.classList.add('hurt'); gmSfx('crash'); gmBuzz(40); hp -= dmg
      gmFloat(foeEl, crit ? `CRITIQUE -${dmg}` : `-${dmg}`, crit ? 'hot' : 'dmg')
      api.setScore(api.st.score + (ok1 ? 120 : 50) * dmg); addXp(ok1 ? 20 : 8); drawHp()
      await gmWait(450); hero.classList.remove('atk'); foeEl.classList.remove('hurt'); fx.className = 'aq-fx'
      if (hp <= 0) { foeEl.classList.add('poof'); AQ().wins++; addXp(30); gmPop(api, `${foeOf(foe)[0]} est vaincu ! +30 XP`); await gmWait(800); if (api.st.done < api.total && foe < nFoes - 1) { foe++; hp = maxHp = foeMax(foe); drawFoe(); drawHp() } }
    },
    onBad() { foeEl.classList.add('lunge'); setTimeout(() => { hero.classList.add('hit'); foeEl.classList.remove('lunge'); gmFloat(hero, '-1', 'dmg') }, 250); setTimeout(() => hero.classList.remove('hit'), 700); life = Math.max(1, life - 1); drawHp() },
    onEnd: () => h('p', { className: 'gm-record', style: 'background:rgba(199,155,255,.18);color:#e7d6ff' }, `Ton héros : niveau ${AQ().lv}${AQ().lv > lv0 ? ` (+${AQ().lv - lv0})` : ''} · +${gained} XP de héros`),
    endTitle: (st) => st.first === st.total ? 'Héros légendaire !' : 'Quête accomplie !',
    again: (d) => academyGame(d),
  })
}

// ═════════ JEU 5 : SMART CITY · tu choisis tes bâtiments, ta ville grandit pour toujours ═════════
const SC_BUILD = [
  ['maison', 'Maison', (c) => `<path d="M8 40 L32 16 L56 40 Z" fill="#e8492a"/><rect x="14" y="38" width="36" height="28" fill="${c}"/><rect x="28" y="48" width="10" height="18" fill="#5a3a1a"/><rect x="18" y="44" width="7" height="7" fill="#bfe9ff"/>`],
  ['arbre', 'Arbre', () => `<rect x="29" y="44" width="6" height="22" fill="#8a5a2b"/><circle cx="32" cy="34" r="17" fill="#2fcf7f"/><circle cx="24" cy="40" r="10" fill="#19b36b"/><circle cx="41" cy="40" r="10" fill="#19b36b"/>`],
  ['ecole', 'École', () => `<rect x="6" y="30" width="52" height="36" fill="#ffd36b"/><path d="M4 32 L32 12 L60 32 Z" fill="#3949ab"/><rect x="27" y="46" width="10" height="20" fill="#3949ab"/><rect x="11" y="38" width="9" height="8" fill="#bfe9ff"/><rect x="44" y="38" width="9" height="8" fill="#bfe9ff"/><circle cx="32" cy="24" r="4" fill="#fff"/>`],
  ['immeuble', 'Immeuble', () => `<rect x="16" y="8" width="32" height="58" fill="#7c93ff"/>${[14, 26, 38, 50].map((y) => `<rect x="21" y="${y}" width="8" height="7" fill="#ffe08a"/><rect x="35" y="${y}" width="8" height="7" fill="#bfe9ff"/>`).join('')}`],
  ['parc', 'Parc', () => `<rect x="4" y="54" width="56" height="12" rx="6" fill="#8bd346"/><circle cx="18" cy="44" r="10" fill="#19b36b"/><rect x="16" y="50" width="4" height="8" fill="#8a5a2b"/><rect x="32" y="46" width="22" height="4" fill="#ff7bb8"/><rect x="34" y="50" width="3" height="8" fill="#5a3a1a"/><rect x="49" y="50" width="3" height="8" fill="#5a3a1a"/>`],
  ['eolienne', 'Éolienne', () => `<rect x="30" y="24" width="4" height="42" fill="#e0e0e0"/><g transform="translate(32 22)"><g class="sc-spin"><path d="M0 0 L-3 -20 L3 -20Z M0 0 L18 9 L15 14Z M0 0 L-18 9 L-15 14Z" fill="#fff"/></g></g><circle cx="32" cy="22" r="3" fill="#9aa5b1"/>`],
  ['fontaine', 'Fontaine', () => `<ellipse cx="32" cy="58" rx="24" ry="7" fill="#36d6e7"/><rect x="28" y="34" width="8" height="22" fill="#cfd8dc"/><path d="M32 34 Q20 20 14 44 M32 34 Q44 20 50 44" fill="none" stroke="#8ee8ff" stroke-width="3"/>`],
  ['tour', 'Tour', () => `<path d="M22 66 L26 14 L38 14 L42 66 Z" fill="#c79bff"/><path d="M24 14 L32 2 L40 14Z" fill="#ff7bb8"/>${[22, 34, 46].map((y) => `<rect x="29" y="${y}" width="6" height="7" fill="#ffe08a"/>`).join('')}`],
  ['stade', 'Stade', () => `<ellipse cx="32" cy="52" rx="28" ry="14" fill="#e0e0e0"/><ellipse cx="32" cy="52" rx="20" ry="9" fill="#19b36b"/><path d="M32 43 V61" stroke="#fff" stroke-width="1.5"/><rect x="6" y="30" width="3" height="18" fill="#9aa5b1"/><rect x="55" y="30" width="3" height="18" fill="#9aa5b1"/><circle cx="7" cy="29" r="3" fill="#ffe08a"/><circle cx="56" cy="29" r="3" fill="#ffe08a"/>`],
  ['labo', 'Labo', () => `<rect x="10" y="26" width="44" height="40" rx="4" fill="#e3f2fd"/><path d="M10 30 Q32 6 54 30" fill="#36d6e7"/><rect x="26" y="46" width="12" height="20" fill="#0f7f9a"/><path d="M18 36 L18 30 L22 30 L22 36 L26 44 L14 44 Z" fill="#c79bff"/>`],
]
const SC_SIZE = 16
const SC_POP = { maison: 4, immeuble: 20, tour: 40 }
function cityState() { const g = GU(); g.city = g.city || { b: [], lv: 1, total: 0, pop: 0 }; g.city.pop = g.city.pop || 0; return g.city }
const scSvg = (type, i) => { const b = SC_BUILD.find((x) => x[0] === type) || SC_BUILD[0], cols = ['#ffd9b8', '#bfe9ff', '#ffe0a6', '#e3d6ff']; return `<svg viewBox="0 0 64 70" aria-hidden="true">${b[2](cols[i % 4])}</svg>` }
const cityGrid = (city, newIdx = -1) => h('div', { className: 'sc-grid' }, ...Array.from({ length: SC_SIZE }, (_, i) => city.b[i] ? h('div', { className: 'sc-tile' + (i === newIdx ? ' new' : ''), html: scSvg(city.b[i], i) }) : h('div', { className: 'sc-tile empty' })))
function cityGame(deck) {
  let gridBox, pop, crane, choose
  const city = cityState(), hr = new Date().getHours(), night = hr >= 19 || hr < 7
  const draw = (newIdx = -1) => { gridBox.replaceChildren(cityGrid(city, newIdx), h('div', { className: 'sc-road' }, h('i', { className: 'car a' }), h('i', { className: 'car b' }))); pop.textContent = `Quartier ${city.lv} · ${city.b.length}/${SC_SIZE} · ${city.pop} habitants` }
  const pickBuild = () => new Promise((res) => {        // le joueur choisit son bâtiment parmi 3
    const three = shuffle(SC_BUILD).slice(0, 3)
    let done = false; const pickIt = (b) => { if (done) return; done = true; choose.hidden = true; res(b) }
    choose.replaceChildren(h('b', {}, 'Choisis ton bâtiment'), h('div', {}, three.map((b, i) => h('button', { onclick: () => pickIt(b) }, h('span', { html: scSvg(b[0], i) }), h('small', {}, b[1] + (SC_POP[b[0]] ? ` · +${SC_POP[b[0]]} hab.` : ''))))))
    choose.hidden = false
    setTimeout(() => pickIt(three[0]), 9000)
  })
  return gmShell(deck, {
    id: 'city',
    rules: ['Chaque bonne réponse te permet de construire : c’est toi qui choisis le bâtiment.', 'Les maisons, immeubles et tours font venir des habitants.', 'Ta ville se garde : elle continue de grandir à chaque partie.'],
    intro: () => h('div', { className: 'card sc-intro' }, h('p', { className: 'kicker' }, `Ta ville · quartier ${city.lv} · ${city.pop} habitants`), cityGrid(city)),
    kicker: (st) => `Construction ${st.done + 1} sur ${st.total}`,
    init(api) {
      api.wrap.classList.toggle('night', night); api.choose = () => choose
      gridBox = h('div', { className: 'sc-box' }); pop = h('p', { className: 'sc-pop' }); crane = h('div', { className: 'sc-crane', hidden: true }, 'Chantier en pause : trouve la bonne réponse !')
      choose = h('div', { className: 'sc-choose', hidden: true })
      api.scene.append(h('div', { className: 'sc-sky' }, h('i', { className: 'sun' }), h('i', { className: 'cloud a' }), h('i', { className: 'cloud b' })), gridBox, pop, crane)
      api.wrap.append(choose); draw()
    },
    async onGood(api, el, ok1) {
      crane.hidden = true
      const b = await pickBuild()
      if (city.b.length >= SC_SIZE) { city.lv++; city.b = []; gmPop(api, `Quartier ${city.lv} ouvert !`, 'big') }
      city.b.push(b[0]); city.total++; city.pop += SC_POP[b[0]] || 0; store()
      draw(city.b.length - 1); gmSfx('drop'); gmBuzz(30)
      api.setScore(api.st.score + (ok1 ? 100 : 40) * (api.st.combo >= 3 ? 2 : 1))
      gmPop(api, SC_POP[b[0]] ? `+${SC_POP[b[0]]} habitants` : `${b[1]} construit !`)
      await gmWait(900)
    },
    onBad() { crane.hidden = false },
    endArt: () => h('div', { className: 'card' }, h('p', { className: 'kicker' }, `Ta ville · quartier ${city.lv} · ${city.pop} habitants`), cityGrid(city)),
    endTitle: () => 'Ta ville grandit !',
    again: (d) => cityGame(d),
  })
}

// ═════════ JEU 6 : MIND BREAKERS · casse le bon bloc avant la fin du temps ═════════
const MB_TIME = 25
const MB_RANKS = [[0, 'Bronze', '#cd7f32'], [1500, 'Argent', '#c0c7d0'], [3000, 'Or', '#ffd23f'], [5000, 'Diamant', '#8ee8ff'], [8000, 'Maître', '#ff7bb8']]
const mbRank = (s) => [...MB_RANKS].reverse().find(([m]) => s >= m)
function mindGame(deck) {
  let bar, mult, timer = null, t = 0, api0 = null
  const best0 = (GU().mindRec || {}).best || 0
  const stop = () => { if (timer) { clearInterval(timer); timer = null } }
  return gmShell(deck, {
    id: 'mind',
    rules: ['25 secondes par énigme : plus tu es rapide, plus tu gagnes de points.', 'Enchaîne les bonnes réponses : le multiplicateur grimpe.', 'Ton meilleur score te donne ton rang : Bronze, Argent, Or, Diamant, Maître.'],
    intro: () => { const r = mbRank(best0), nx = MB_RANKS.find(([m]) => m > best0); return h('div', { className: 'mb-rank', style: `--c:${r[2]}` }, h('b', {}, `Rang ${r[1]}`), h('small', {}, `Record : ${best0} points${nx ? ` · ${nx[1]} à ${nx[0]}` : ''}`)) },
    kicker: (st) => `Énigme ${st.done + 1} sur ${st.total} · ${st.combo >= 2 ? 'combo x' + st.combo : 'casse le bon bloc'}`,
    init(api) {
      api0 = api; bar = h('div', { className: 'mb-time' }, h('i')); mult = h('b', { className: 'mb-mult' }, 'x1')
      api.scene.append(h('div', { className: 'mb-wall' }, ...Array.from({ length: 24 }, (_, i) => h('i', { style: `--k:${i}` }))), h('div', { className: 'mb-top' }, bar, mult))
    },
    onQuestion(api) {
      stop(); t = MB_TIME; bar.firstChild.style.width = '100%'; mult.textContent = 'x' + Math.max(1, api.st.combo + 1)
      timer = setInterval(() => {
        if (!document.getElementById('gm')) return stop()
        t = Math.max(0, t - .1); bar.firstChild.style.width = (t / MB_TIME * 100) + '%'; bar.classList.toggle('low', t < 7)
        if (t <= 0) { stop(); const b = [...document.querySelectorAll('#gm .gm-opt')].find((x) => x.dataset.good !== '1' && !x.disabled); if (b) { gmPop(api0, 'Temps écoulé !'); b.click() } }
      }, 100)
    },
    option: (api, o, k, go) => h('button', { className: 'gm-opt mb-brick', style: `--k:${k};--d:${k * .08}s`, onclick: (e) => go(e.currentTarget) }, h('span', {}, o)),
    async onGood(api, el, ok1) {
      stop(); const bonus = Math.round(t * 4), m = Math.max(1, api.st.combo)
      const pts = ok1 ? (100 + bonus) * m : 40; api.setScore(api.st.score + pts); gmFloat(el, '+' + pts, m >= 3 ? 'hot' : '')
      gmBurst(el, ['#ff7bb8', '#7b5cff', '#ffe08a', '#fff'], 16); el.classList.add('smash'); gmSfx('crash'); gmBuzz(50)
      if (ok1 && bonus > 60) gmPop(api, 'Éclair !', 'hot')
      await gmWait(800)
    },
    onBad(api, el) { el.classList.add('stone') },
    cleanup: () => stop(),
    onEnd: (api) => { const r = mbRank(Math.max(best0, api.st.score)), up = mbRank(api.st.score)[0] > mbRank(best0)[0]; return h('div', { className: 'mb-rank', style: `--c:${r[2]}` }, h('b', {}, up ? `Nouveau rang : ${r[1]} !` : `Rang ${r[1]}`), h('small', {}, `Ton record : ${Math.max(best0, api.st.score)} points`)) },
    endTitle: (st) => st.first === st.total ? 'Cerveau d’acier !' : 'Toutes les énigmes cassées !',
    again: (d) => mindGame(d),
  })
}

// Les 4 jeux rejoignent le Gaming Universe
for (const [id, fn] of [['nexus', nexusGame], ['academy', academyGame], ['city', cityGame], ['mind', mindGame]]) { const g = gmGame(id); if (g) { g.soon = false; g.open = (d) => fn(d) } }
