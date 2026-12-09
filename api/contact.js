const { createHash } = require('node:crypto');

const inbox = 'joesfeir007@gmail.com';
const subjects = {
  contact: 'New message', cv: 'CV request', sop: 'Statement of purpose request', certificates: 'Certificate request',
  eaton: 'Eaton experience letter request', omron: 'Omron internship certificate request',
  pdp: 'Pierre Dammous & Partners internship certificate request'
};

module.exports = async function contact(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return res.status(415).end();
  const body = req.body;
  if (!body || !Object.hasOwn(subjects, body.topic)) return res.status(400).end();
  const { topic, email, message, phone, workplace, requestId } = body;
  const shortLine = (value, limit) => typeof value === 'string' && !!value.trim() && value.length <= limit && !/[\r\n\x00]/.test(value);
  if (!shortLine(email, 254) || !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(email) ||
      typeof message !== 'string' || message.length > 1500 ||
      typeof requestId !== 'string' || !/^[a-z\d-]{12,64}$/i.test(requestId)) return res.status(400).end();
  if (topic === 'contact' ? !message.trim() : !shortLine(phone, 40) || !/\d/.test(phone) || !shortLine(workplace, 140)) return res.status(400).end();
  const key = process.env.RESEND_API_KEY, from = process.env.PORTFOLIO_FROM_EMAIL;
  if (!key || !from) return res.status(503).end();
  const subject = '[Joe Sfeir Portfolio] ' + subjects[topic];
  const text = ['Someone contacted you through your portfolio.', 'Topic: ' + subjects[topic], 'Reply email: ' + email, ...(topic === 'contact' ? [] :
    ['Phone: ' + phone, 'Workplace: ' + workplace]), message.trim()].filter(Boolean).join('\n\n');
  const hash = createHash('sha256').update(requestId + '\n' + text).digest('hex');
  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(10000),
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', 'Idempotency-Key': hash },
      body: JSON.stringify({ from, to: [inbox], reply_to: email, subject, text })
    });
    if (result.ok && (await result.json()).id) return res.status(200).json({ sent: true });
    return res.status(result.status === 429 ? 429 : 502).end();
  } catch {
    return res.status(502).end();
  }
};
