// Faux Google et faux Stripe pour tester le serveur sans rien payer
import http from 'node:http'
let n = 0
http.createServer(async (req, res) => {
  let body = ''; for await (const c of req) body += c
  n++
  const send = (code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)) }
  if (req.url.includes(':generateContent')) {
    if (req.url.includes('gemini-3.5-flash:')) return send(429, { error: 'quota' })
    return send(200, { candidates: [{ content: { parts: [{ text: '{"ok":true,"modele":"' + req.url.split('models/')[1].split(':')[0] + '"}' }] } }] })
  }
  if (req.url.includes('text:synthesize')) { const b = JSON.parse(body); return send(200, { audioContent: Buffer.from('MP3:' + b.voice.name + ':' + b.input.text).toString('base64') }) }
  if (req.url.includes('/v1/checkout/sessions')) return send(200, { url: 'https://checkout.stripe.test/s/' + new URLSearchParams(body).get('client_reference_id'), params: Object.fromEntries(new URLSearchParams(body)) })
  if (req.url.includes('/v1/billing_portal/sessions')) return send(200, { url: 'https://billing.stripe.test/p' })
  if (req.url.includes('/v1/subscriptions/')) return send(200, { id: 'sub_1', customer: 'cus_1', status: 'active', metadata: {}, items: { data: [{ current_period_end: 1900000000, price: { recurring: { interval: 'month' } } }] } })
  send(404, {})
}).listen(8899, '127.0.0.1')
