const express = require('express');
const router = express.Router();
const prisma = require('../lib/prisma');
const bcrypt = require('bcrypt');
const createLimiter = require('../middleware/rateLimiter');

// Twilio setup (опционально)
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioNumber = process.env.TWILIO_PHONE_NUMBER;

let twilioClient;
if (accountSid && authToken) {
  const twilio = require('twilio');
  twilioClient = twilio(accountSid, authToken);
}

router.post('/send-code', createLimiter({max: 3, windowMs: 60*1000}), async (req, res) => {
  const { phone } = req.body;
  
  if (!phone) {
    return res.status(400).json({ error: 'phone required' });
  }

  if (!twilioClient) {
    return res.status(503).json({ error: 'SMS service not configured' });
  }

  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const codeHash = await bcrypt.hash(code, 10);
  const expiresAt = new Date(Date.now() + 10*60*1000);

  // Сохраняем код в БД
  await prisma.emailCode.create({ 
    data: { email: phone, codeHash, expiresAt }
  });

  // Отправляем SMS
  try {
    await twilioClient.messages.create({
      body: `Восход-13: Ваш код подтверждения ${code}`,
      from: twilioNumber,
      to: phone
    });
    
    res.json({ ok: true });
  } catch (error) {
    console.error('SMS error:', error);
    res.status(500).json({ error: 'Failed to send SMS' });
  }
});

router.post('/verify-code', async (req, res) => {
  const { phone, code } = req.body;
  
  if (!phone || !code) {
    return res.status(400).json({ error: 'phone+code required' });
  }

  const rows = await prisma.emailCode.findMany({ 
    where: { email: phone }, 
    orderBy: { createdAt: 'desc' }, 
    take: 1 
  });

  if (!rows.length) {
    return res.status(400).json({ error: 'no code found' });
  }

  const row = rows[0];
  
  if (new Date() > row.expiresAt) {
    return res.status(400).json({ error: 'code expired' });
  }

  const ok = await bcrypt.compare(code, row.codeHash);
  
  if (!ok) {
    return res.status(400).json({ error: 'invalid code' });
  }

  // Создаем или находим пользователя
  let user = await prisma.user.findUnique({ where: { phone }});
  if (!user) {
    user = await prisma.user.create({ data: { phone, email: phone }});
  }

  const jwt = require('jsonwebtoken');
  const token = jwt.sign(
    { sub: user.id, phone: user.phone }, 
    process.env.JWT_SECRET, 
    { expiresIn: '7d' }
  );

  await prisma.emailCode.deleteMany({ where: { email: phone }});

  res.json({ token, user });
});

module.exports = router;
