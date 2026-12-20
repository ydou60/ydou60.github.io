// Izi School : les 4 nouveaux jeux du Gaming Universe, tous faits avec les questions des leçons.
// Nexus (ouvrir les portails des mondes), Academy Quest (combat de héros), Smart City (construire sa ville),
// Mind Breakers (casser le bon bloc avant la fin du temps).
// Règles communes : 8 défis, d'abord les notions à revoir ; une erreur → un indice, puis l'explication ;
// la question ratée revient à la fin ; la révision espacée (srs) et les gouttes fonctionnent comme partout.

function gmGates(deck, n = 8) {
  const t0 = today(), prio = (q) => { const c = save.cards[q.id]; return !c ? 1 : c.due <= t0 ? (c.box === 0 ? 0 : .5) : 2 + c.box }
  const out = []
  for (const q of shuffle(deck.qs).sort((a, b) => prio(a) - prio(b))) { for (const g of shuffle(runGates([q])).slice(0, 1)) out.push(g); if (out.length >= n) break }
  return out
}
const gmSay = (t) => { if (save.sound) speak(Array.isArray(t) ? t : [t]) }
const gmSfx = (k) => { try { SFX.play(k) } catch {} }
const gmWait = (ms) => new Promise((r) => setTimeout(r, ms))
const gmPop = (api, t) => { const el = h('div', { className: 'gm-pop' }, t); api.scene.append(el); setTimeout(() => el.remove(), 1600) }
const gmGame = (id) => GU_GAMES.find((g) => g.id === id)

// Le moteur commun : question, réponses, indice, explication, score, fin de partie
function gmShell(deck, spec) {
  stopVoice(); closeSheet?.(); document.getElementById('gm')?.remove()
  const gates = gmGates(deck, spec.n || 8)
  if (!gates.length) return guToast('Pas assez de questions dans cette leçon pour ce jeu.')
  const total = gates.length, queue = [...gates], again = new Set(), mastered = []
  const st = { done: 0, first: 0, xp: 0, score: 0, combo: 0, total, tries: 0, gate: null, busy: false }
  const wrap = h('div', { id: 'gm', className: 'gm gm-' + spec.id })
  const prog = h('div', { className: 'gm-prog' }), scoreEl = h('b', { className: 'gm-score' }, '0')
  const hud = h('div', { className: 'gm-hud' }, h('button', { className: 'gm-x', 'aria-label': 'Quitter le jeu', onclick: () => quit() }, icoEl('x', 16, 3)), prog, scoreEl)
  const scene = h('div', { className: 'gm-scene' }), qcard = h('div', { className: 'gm-q' }), opts = h('div', { className: 'gm-opts' }), help = h('div', { className: 'gm-help', hidden: true })
  wrap.append(hud, scene, qcard, opts, help)
  document.body.append(wrap); document.body.classList.add('gm-on')
  const api = { wrap, scene, st, deck, gmSfx, setScore: (v) => { st.score = v; scoreEl.textContent = String(v) } }
  const drawProg = () => prog.replaceChildren(...gates.map((_, i) => h('i', { className: i < st.done ? 'ok' : i === st.done ? 'cur' : '' })))
  spec.init?.(api)
  function next() {
    help.hidden = true; st.tries = 0; st.busy = false; drawProg()
    if (!queue.length) return finish()
    const g = st.gate = queue.shift()
    let fig = null; try { fig = g.d ? drawEl(g.d) : null } catch {}
    qcard.replaceChildren(h('p', { className: 'gm-k' }, spec.kicker ? spec.kicker(st) : `Défi ${Math.min(st.done + 1, total)} sur ${total}`), h('div', { className: 'gm-qt' }, g.q), ...(fig ? [h('div', { className: 'gm-fig' }, fig)] : []))
    opts.replaceChildren(...g.opts.map((o, k) => spec.option ? spec.option(api, o, k, (el) => answer(el, o)) : h('button', { className: 'gm-opt', onclick: (e) => answer(e.currentTarget, o) }, h('span', {}, o))))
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
      if (ok1) { st.first++; st.combo++; st.xp += 15; if (!mastered.includes(id)) mastered.push(id); GU().xp = (GU().xp || 0) + 15 } else { st.combo = 0; if (!again.has(g.id)) { again.add(g.id); queue.push({ ...g, opts: shuffle(g.opts) }) } }
      srs(id, ok1); store()
      st.done = Math.min(total, st.done + 1)
      el.classList.add('ok'); gmSfx('good'); help.hidden = true
      if (ok1 && st.combo >= 2) gmPop(api, `Combo x${st.combo} !`)
      await (spec.onGood?.(api, el, ok1) || gmWait(700))
      next()
    } else {
      st.tries++; el.disabled = true; el.classList.add('no'); gmSfx('bad'); st.combo = 0
      spec.onBad?.(api, el)
      const left = [...opts.children].filter((b) => !b.disabled).length
      if (st.tries >= 2 || left <= 1) {
        help.replaceChildren(h('b', {}, 'L’explication'), h('p', {}, `La bonne réponse : « ${g.good} ». ${g.why || ''}`), h('small', {}, 'Touche la bonne réponse pour continuer.'))
        ;[...opts.children].forEach((b) => { if (b.dataset.good === '1') b.classList.add('show') })
        gmSay([`La bonne réponse, c’est : ${g.good}.`, g.why || ''])
      } else {
        help.replaceChildren(h('b', {}, 'Un indice'), h('p', {}, g.why ? 'Relis bien : ' + g.why.split(/(?<=[.!?])\s/)[0].replace(new RegExp(g.good.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '…') : 'Pas tout à fait. Relis la question et essaie encore !'))
        gmSay('Pas tout à fait. Essaie encore !')
      }
      help.hidden = false
    }
  }
  function cleanup() { spec.cleanup?.(api); stopVoice(); wrap.remove(); document.body.classList.remove('gm-on') }
  function quit() { cleanup(); pickLesson(gmGame(spec.id), { mat: deck.c ? matOf(deck.c).id : null, id: deck.id, err: deck.err }) }
  function finish() {
    const n20 = Math.round(20 * st.first / total)
    const rec = (GU()[spec.id] = GU()[spec.id] || { games: 0, best: 0 }); rec.games++; rec.best = Math.max(rec.best || 0, st.score)
    const rw = earn(n20, spec.id + ':' + deck.id, false, st.first === total); store()
    spec.onEnd?.(api)
    const art = spec.endArt ? spec.endArt(api) : null
    cleanup(); confetti(40); beep([523, 659, 784, 1047])
    const stars = st.first === total ? 3 : st.first >= total * .6 ? 2 : st.first > 0 ? 1 : 0
    const missed = gates.filter((c) => again.has(c.id)), g = gmGame(spec.id)
    mount(h('div', { className: 'iz gm-end' },
      h('div', { className: 'gm-stars' }, [0, 1, 2].map((i) => h('span', { className: i < stars ? 'on' : '', html: icon('star', i === 1 ? 72 : 54, 0) }))),
      h('h1', {}, spec.endTitle ? spec.endTitle(st) : 'Mission réussie !'),
      h('p', { className: 'iz-sub', style: 'text-align:center' }, `${deck.t} · ${st.first} sur ${total} du premier coup`),
      art,
      h('div', { className: 'gm-stats' }, h('span', {}, h('b', {}, String(st.score)), 'points'), h('span', {}, h('b', {}, '+' + st.xp), 'XP'), h('span', {}, h('b', {}, rw.coins ? '+' + rw.coins : '0'), 'gouttes')),
      !rw.coins && h('p', { className: 'iz-sub', style: 'text-align:center' }, rw.repeat ? 'Gouttes déjà gagnées cette semaine avec cette leçon.' : 'Pour gagner des gouttes : au moins 18/20.'),
      ...rw.bonusMsgs.map((m) => h('p', { className: 'iz-sub', style: 'text-align:center' }, m)),
      h('p', { className: 'iz-sub', style: 'text-align:center' }, `Ton record : ${rec.best} points`),
      missed.length ? h('div', { className: 'card' }, h('p', { className: 'kicker' }, 'À retravailler (elles reviendront)'), h('ul', { className: 'gm-miss' }, missed.map((c) => h('li', {}, h('b', {}, c.q), h('p', {}, 'Réponse : ' + c.good))))) : null,
      h('button', { className: 'iz-cta', onclick: () => spec.again(deck) }, icoEl('play', 16, 0), 'Rejouer'),
      h('button', { className: 'btn ghost', onclick: () => pickLesson(g, { mat: deck.c ? matOf(deck.c).id : null, id: deck.id, err: deck.err }) }, 'Changer de leçon'),
      h('button', { className: 'btn ghost', onclick: () => universePage() }, 'Changer de jeu')))
    gmSay([stars === 3 ? 'Parfait ! Tout du premier coup !' : `Bravo ! ${st.first} sur ${total} du premier coup.`])
  }
  wrap.__test = { close: cleanup, win: () => { const b = [...opts.children].find((x) => x.dataset.good === '1'); if (b) b.click() }, bad: () => { const b = [...opts.children].find((x) => x.dataset.good !== '1' && !x.disabled); if (b) b.click() }, st: () => ({ ...st, q: st.gate?.q }) }
  next()
  return api
}
// marque la bonne réponse (pour l'explication et les tests), sans la montrer
const gmMark = (el, api, o) => { if (o === api.st.gate.good) el.dataset.good = '1'; return el }

// ═════════ JEU 3 : NEXUS · ouvre les portails des 8 mondes ═════════
const NX_WORLDS = [['Le monde des cristaux', '#6a3cff', '#1b0f4a'], ['La forêt lumineuse', '#19b36b', '#06281c'], ['Le désert de sable d’or', '#ff9d2e', '#3a1c05'], ['L’océan des étoiles', '#2fb4ff', '#04223a'], ['Les volcans', '#ff4a1c', '#3a0d05'], ['La cité des nuages', '#c79bff', '#24123f'], ['Les glaces éternelles', '#8ee8ff', '#0b2c3a'], ['Le cœur du Nexus', '#ffe08a', '#2a1f05']]
function nexusGame(deck) {
  let net = null
  return gmShell(deck, {
    id: 'nexus',
    kicker: (st) => `${NX_WORLDS[st.done % 8][0]} · portail ${st.done + 1} sur ${st.total}`,
    init(api) {
      net = h('div', { className: 'nx-net' })
      api.scene.append(h('div', { className: 'nx-sky' }), net)
    },
    onQuestion(api) {
      const w = NX_WORLDS[api.st.done % 8]; api.wrap.style.setProperty('--w1', w[1]); api.wrap.style.setProperty('--w2', w[2])
      const n = api.st.total, pts = Array.from({ length: n }, (_, i) => [8 + i * (84 / Math.max(1, n - 1)), 50 + Math.sin(i * 1.3) * 28])
      net.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${pts.slice(1).map((p, i) => `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${p[0]}" y2="${p[1]}" class="${i < api.st.done - 0 && i + 1 <= api.st.done ? 'on' : ''}"/>`).join('')}</svg>` +
        pts.map((p, i) => `<i class="${i < api.st.done ? 'on' : i === api.st.done ? 'cur' : ''}" style="left:${p[0]}%;top:${p[1]}%"></i>`).join('')
    },
    option: (api, o, k, go) => gmMark(h('button', { className: 'gm-opt nx-door', style: `--d:${k * .15}s`, onclick: (e) => go(e.currentTarget) }, h('span', { className: 'nx-swirl' }), h('span', { className: 'nx-plate' }, o)), api, o),
    async onGood(api, el) { el.classList.add('open'); api.setScore(api.st.score + 100 + api.st.combo * 25); gmSfx('swoosh'); await gmWait(900) },
    onBad(api, el) { el.classList.add('shut') },
    endTitle: (st) => st.first === st.total ? 'Le Nexus est réparé !' : 'Tous les portails sont ouverts !',
    again: (d) => nexusGame(d),
  })
}

// ═════════ JEU 4 : ACADEMY QUEST · le héros affronte les monstres avec ses bonnes réponses ═════════
const AQ_FOES = [['Grignotin', '#8bd346', '#3f7f12'], ['Brumeux', '#9aa5ff', '#3949ab'], ['Pique-Pique', '#ff7bb8', '#c2185b'], ['Le Roi Oubli', '#ffb03a', '#c2410c']]
const aqHero = (col) => `<svg viewBox="0 0 120 150" aria-hidden="true"><ellipse cx="60" cy="142" rx="34" ry="6" fill="rgba(0,0,0,.3)"/><path d="M30 70 Q20 130 40 138 L80 138 Q100 130 90 70 Z" fill="${col}"/><path d="M36 78 L84 78 L80 138 L40 138 Z" fill="#fff" opacity=".18"/><circle cx="60" cy="50" r="26" fill="#ffd9b8"/><path d="M33 46 Q36 18 62 20 Q88 22 87 48 Q78 34 60 34 Q44 34 33 46Z" fill="#3a2418"/><circle cx="51" cy="52" r="3.6" fill="#1c1240"/><circle cx="69" cy="52" r="3.6" fill="#1c1240"/><path d="M53 62 Q60 67 67 62" fill="none" stroke="#1c1240" stroke-width="3" stroke-linecap="round"/><path d="M92 92 L112 52" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><circle cx="113" cy="49" r="8" fill="#ffe08a"/></svg>`
const aqFoe = (c1, c2, boss) => `<svg viewBox="0 0 140 150" aria-hidden="true"><ellipse cx="70" cy="142" rx="44" ry="7" fill="rgba(0,0,0,.3)"/><path d="M30 60 L22 26 L48 46 Z M110 60 L118 26 L92 46 Z" fill="${c2}"/><path d="M20 100 Q14 44 70 40 Q126 44 120 100 Q122 138 70 138 Q18 138 20 100Z" fill="${c1}" stroke="${c2}" stroke-width="5"/><ellipse cx="52" cy="84" rx="11" ry="13" fill="#fff"/><ellipse cx="88" cy="84" rx="11" ry="13" fill="#fff"/><circle cx="54" cy="87" r="6" fill="#1c1240"/><circle cx="86" cy="87" r="6" fill="#1c1240"/><path d="M48 112 Q70 102 92 112 L86 118 L80 112 L74 118 L68 112 L62 118 L56 112 Z" fill="#fff" stroke="${c2}" stroke-width="2"/>${boss ? `<path d="M44 40 L52 18 L62 34 L70 12 L78 34 L88 18 L96 40 Z" fill="#ffe08a" stroke="#c2700a" stroke-width="3"/>` : ''}</svg>`
function academyGame(deck) {
  let hero, foeEl, foeHp, heroHp, foeName, fx, foe = 0, hp = 2, maxHp = 2, life = 5
  return gmShell(deck, {
    id: 'academy',
    kicker: (st) => `Combat · ${AQ_FOES[Math.min(foe, 3)][0]}`,
    init(api) {
      const nFoes = Math.min(4, Math.max(1, Math.ceil(api.st.total / 2))); api.nFoes = nFoes
      hp = maxHp = foeMax(api, 0)
      hero = h('div', { className: 'aq-hero', html: aqHero(profileColor() || '#3b30f0') })
      foeEl = h('div', { className: 'aq-foe' }); fx = h('div', { className: 'aq-fx' })
      heroHp = h('div', { className: 'aq-hp aq-hh' }); foeHp = h('div', { className: 'aq-hp aq-hf' }); foeName = h('b', { className: 'aq-name' })
      api.scene.append(h('div', { className: 'aq-arena' }), heroHp, foeHp, foeName, hero, foeEl, fx)
      drawFoe(api); drawHp()
    },
    option: (api, o, k, go) => gmMark(h('button', { className: 'gm-opt aq-spell', onclick: (e) => go(e.currentTarget) }, h('span', { className: 'aq-rune' }, '✦'), h('span', {}, o)), api, o),
    async onGood(api, el, ok1) {
      hero.classList.remove('hit'); hero.classList.add('atk'); fx.className = 'aq-fx go'; gmSfx('swoosh')
      await gmWait(380); foeEl.classList.add('hurt'); gmSfx('crash'); hp--; api.setScore(api.st.score + (ok1 ? 120 : 60) + api.st.combo * 30); drawHp()
      await gmWait(450); hero.classList.remove('atk'); foeEl.classList.remove('hurt'); fx.className = 'aq-fx'
      if (hp <= 0 && api.st.done < api.st.total) { foeEl.classList.add('poof'); gmPop(api, `${AQ_FOES[Math.min(foe, 3)][0]} est vaincu !`); await gmWait(700); foe++; hp = maxHp = foeMax(api, foe); drawFoe(api); drawHp() }
      else if (hp <= 0) { foeEl.classList.add('poof'); await gmWait(600) }
    },
    onBad(api) { foeEl.classList.add('lunge'); setTimeout(() => { hero.classList.add('hit'); foeEl.classList.remove('lunge') }, 250); setTimeout(() => hero.classList.remove('hit'), 700); life = Math.max(1, life - 1); drawHp() },
    endTitle: (st) => st.first === st.total ? 'Héros légendaire !' : 'Quête accomplie !',
    again: (d) => academyGame(d),
  })
  function foeMax(api, i) { const n = api.nFoes, per = Math.floor(api.st.total / n), extra = api.st.total - per * n; return per + (i === n - 1 ? extra : 0) }
  function drawFoe(api) { const f = AQ_FOES[Math.min(foe, 3)], boss = foe === api.nFoes - 1 && api.nFoes > 1; foeEl.className = 'aq-foe' + (boss ? ' boss' : ''); foeEl.innerHTML = aqFoe(f[1], f[2], boss); foeName.textContent = boss ? f[0] + ' · le boss' : f[0] }
  function drawHp() { heroHp.replaceChildren(...Array.from({ length: 5 }, (_, i) => h('i', { className: i < life ? 'on' : '' }))); foeHp.replaceChildren(h('span', { style: `width:${Math.max(0, hp) / Math.max(1, maxHp) * 100}%` })) }
}

// ═════════ JEU 5 : SMART CITY · chaque bonne réponse construit un bâtiment de ta ville ═════════
const SC_BUILD = [
  ['maison', 'Une maison', (c) => `<path d="M8 40 L32 16 L56 40 Z" fill="#e8492a"/><rect x="14" y="38" width="36" height="28" fill="${c}"/><rect x="28" y="48" width="10" height="18" fill="#5a3a1a"/><rect x="18" y="44" width="7" height="7" fill="#bfe9ff"/>`],
  ['arbre', 'Un arbre', () => `<rect x="29" y="44" width="6" height="22" fill="#8a5a2b"/><circle cx="32" cy="34" r="17" fill="#2fcf7f"/><circle cx="24" cy="40" r="10" fill="#19b36b"/><circle cx="41" cy="40" r="10" fill="#19b36b"/>`],
  ['ecole', 'Une école', () => `<rect x="6" y="30" width="52" height="36" fill="#ffd36b"/><path d="M4 32 L32 12 L60 32 Z" fill="#3949ab"/><rect x="27" y="46" width="10" height="20" fill="#3949ab"/><rect x="11" y="38" width="9" height="8" fill="#bfe9ff"/><rect x="44" y="38" width="9" height="8" fill="#bfe9ff"/><circle cx="32" cy="24" r="4" fill="#fff"/>`],
  ['immeuble', 'Un immeuble', () => `<rect x="16" y="8" width="32" height="58" fill="#7c93ff"/>${[14, 26, 38, 50].map((y) => `<rect x="21" y="${y}" width="8" height="7" fill="#ffe08a"/><rect x="35" y="${y}" width="8" height="7" fill="#bfe9ff"/>`).join('')}`],
  ['parc', 'Un parc', () => `<rect x="4" y="54" width="56" height="12" rx="6" fill="#8bd346"/><circle cx="18" cy="44" r="10" fill="#19b36b"/><rect x="16" y="50" width="4" height="8" fill="#8a5a2b"/><rect x="32" y="46" width="22" height="4" fill="#ff7bb8"/><rect x="34" y="50" width="3" height="8" fill="#5a3a1a"/><rect x="49" y="50" width="3" height="8" fill="#5a3a1a"/>`],
  ['eolienne', 'Une éolienne', () => `<rect x="30" y="24" width="4" height="42" fill="#e0e0e0"/><g transform="translate(32 22)"><g class="sc-spin"><path d="M0 0 L-3 -20 L3 -20Z M0 0 L18 9 L15 14Z M0 0 L-18 9 L-15 14Z" fill="#fff"/></g></g><circle cx="32" cy="22" r="3" fill="#9aa5b1"/>`],
  ['fontaine', 'Une fontaine', () => `<ellipse cx="32" cy="58" rx="24" ry="7" fill="#36d6e7"/><rect x="28" y="34" width="8" height="22" fill="#cfd8dc"/><path d="M32 34 Q20 20 14 44 M32 34 Q44 20 50 44" fill="none" stroke="#8ee8ff" stroke-width="3"/>`],
  ['tour', 'Une tour', () => `<path d="M22 66 L26 14 L38 14 L42 66 Z" fill="#c79bff"/><path d="M24 14 L32 2 L40 14Z" fill="#ff7bb8"/>${[22, 34, 46].map((y) => `<rect x="29" y="${y}" width="6" height="7" fill="#ffe08a"/>`).join('')}`],
]
const SC_SIZE = 16
function cityState() { const g = GU(); g.city = g.city || { b: [], lv: 1, total: 0 }; return g.city }
function citySvg(type, i, isNew) {
  const b = SC_BUILD.find((x) => x[0] === type) || SC_BUILD[0], cols = ['#ffd9b8', '#bfe9ff', '#ffe0a6', '#e3d6ff']
  return h('div', { className: 'sc-tile' + (isNew ? ' new' : ''), html: `<svg viewBox="0 0 64 70" aria-hidden="true">${b[2](cols[i % 4])}</svg>` })
}
function cityGame(deck) {
  let grid, pop, crane
  const city = cityState()
  const draw = (newIdx = -1) => { grid.replaceChildren(...Array.from({ length: SC_SIZE }, (_, i) => city.b[i] ? citySvg(city.b[i], i, i === newIdx) : h('div', { className: 'sc-tile empty' }))); pop.textContent = `Quartier ${city.lv} · ${city.b.length} / ${SC_SIZE} bâtiments · ${city.total} en tout` }
  return gmShell(deck, {
    id: 'city',
    kicker: (st) => `Construction ${st.done + 1} sur ${st.total} · prochaine : ${SC_BUILD[city.total % SC_BUILD.length][1].toLowerCase()}`,
    init(api) {
      grid = h('div', { className: 'sc-grid' }); pop = h('p', { className: 'sc-pop' }); crane = h('div', { className: 'sc-crane', hidden: true }, 'Chantier en pause : trouve la bonne réponse !')
      api.scene.append(h('div', { className: 'sc-sky' }), grid, pop, crane); draw()
    },
    async onGood(api, el, ok1) {
      crane.hidden = true
      if (city.b.length >= SC_SIZE) { city.lv++; city.b = []; gmPop(api, `Quartier complet ! Quartier ${city.lv} ouvert`) }
      city.b.push(SC_BUILD[city.total % SC_BUILD.length][0]); city.total++; store()
      draw(city.b.length - 1); gmSfx('drop'); api.setScore(api.st.score + (ok1 ? 100 : 50) + api.st.combo * 20)
      await gmWait(900)
    },
    onBad() { crane.hidden = false },
    endArt: () => { const g = h('div', { className: 'sc-grid end' }); g.replaceChildren(...Array.from({ length: SC_SIZE }, (_, i) => city.b[i] ? citySvg(city.b[i], i) : h('div', { className: 'sc-tile empty' }))); return h('div', { className: 'card' }, h('p', { className: 'kicker' }, `Ta ville · quartier ${city.lv}`), g) },
    endTitle: () => 'Ta ville grandit !',
    again: (d) => cityGame(d),
  })
}

// ═════════ JEU 6 : MIND BREAKERS · casse le bon bloc avant la fin du temps ═════════
const MB_TIME = 25
function mindGame(deck) {
  let bar, mult, timer = null, t = 0, api0 = null
  const stop = () => { if (timer) { clearInterval(timer); timer = null } }
  return gmShell(deck, {
    id: 'mind',
    kicker: (st) => `Énigme ${st.done + 1} sur ${st.total} · ${st.combo >= 2 ? 'combo x' + st.combo : 'casse le bon bloc'}`,
    init(api) {
      api0 = api; bar = h('div', { className: 'mb-time' }, h('i')); mult = h('b', { className: 'mb-mult' }, 'x1')
      api.scene.append(h('div', { className: 'mb-wall' }, ...Array.from({ length: 18 }, (_, i) => h('i', { style: `--k:${i}` }))), h('div', { className: 'mb-top' }, bar, mult))
    },
    onQuestion(api) {
      stop(); t = MB_TIME; bar.firstChild.style.width = '100%'; mult.textContent = 'x' + Math.max(1, api.st.combo + 1)
      timer = setInterval(() => {
        if (!document.getElementById('gm')) return stop()
        t = Math.max(0, t - .1); bar.firstChild.style.width = (t / MB_TIME * 100) + '%'; bar.classList.toggle('low', t < 7)
        if (t <= 0) { stop(); const b = [...document.querySelectorAll('#gm .gm-opt')].find((x) => x.dataset.good !== '1' && !x.disabled); if (b) { gmPop(api0, 'Temps écoulé !'); b.click() } }
      }, 100)
    },
    option: (api, o, k, go) => gmMark(h('button', { className: 'gm-opt mb-brick', style: `--k:${k}`, onclick: (e) => go(e.currentTarget) }, h('span', {}, o)), api, o),
    async onGood(api, el, ok1) {
      stop(); const bonus = Math.round(t * 4)
      api.setScore(api.st.score + (ok1 ? (100 + bonus) * Math.max(1, api.st.combo) : 40))
      const r = el.getBoundingClientRect()
      for (let i = 0; i < 10; i++) { const p = h('i', { className: 'mb-shard', style: `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;--x:${(Math.random() - .5) * 260}px;--y:${(Math.random() - .7) * 260}px;--r:${Math.random() * 720}deg` }); document.body.append(p); setTimeout(() => p.remove(), 900) }
      el.classList.add('smash'); gmSfx('crash'); if (ok1 && bonus > 40) gmPop(api, `Éclair ! +${bonus}`)
      await gmWait(800)
    },
    onBad(api, el) { el.classList.add('stone') },
    cleanup: () => stop(),
    endTitle: (st) => st.first === st.total ? 'Cerveau d’acier !' : 'Toutes les énigmes cassées !',
    again: (d) => mindGame(d),
  })
}

// Les 4 jeux rejoignent le Gaming Universe
for (const [id, fn] of [['nexus', nexusGame], ['academy', academyGame], ['city', cityGame], ['mind', mindGame]]) { const g = gmGame(id); if (g) { g.soon = false; g.open = (d) => fn(d) } }
