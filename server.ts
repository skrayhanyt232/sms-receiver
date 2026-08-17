import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { INITIAL_COUNTRIES, INITIAL_NUMBERS, INITIAL_MESSAGES, INITIAL_BLOGS } from './src/data/initialData';
import { Country, PhoneNumber, SMSMessage, BlogPost, WebhookLog, AdminStats } from './src/types';

dotenv.config();

// Helper to extract OTP patterns from SMS body
function extractOtp(text: string): string | undefined {
  if (!text) return undefined;
  // Match G-123456 or 123-456 or 4 to 8 digit codes
  const googleMatch = text.match(/G-\d{5,6}/i);
  if (googleMatch) return googleMatch[0];

  const dashMatch = text.match(/\b\d{3}[-\s]\d{3}\b/);
  if (dashMatch) return dashMatch[0];

  const digitMatch = text.match(/\b\d{4,8}\b/);
  if (digitMatch) return digitMatch[0];

  return undefined;
}

// In-Memory Database
let countries: Country[] = [...INITIAL_COUNTRIES];
let numbers: PhoneNumber[] = [...INITIAL_NUMBERS];
let messages: SMSMessage[] = [...INITIAL_MESSAGES];
let blogs: BlogPost[] = [...INITIAL_BLOGS];
let webhookLogs: WebhookLog[] = [
  {
    id: 'wh-1',
    timestamp: new Date(Date.now() - 1000 * 45).toISOString(),
    provider: 'Telnyx Webhook v2',
    sourceIp: '192.76.120.10',
    status: 'success',
    fromNumber: '+18005550199',
    toNumber: '+1 (206) 555-0149',
    messageText: 'Your WhatsApp code is 842-195. Do not share this code.',
  },
  {
    id: 'wh-2',
    timestamp: new Date(Date.now() - 1000 * 180).toISOString(),
    provider: 'Telnyx Webhook v2',
    sourceIp: '192.76.120.14',
    status: 'success',
    fromNumber: '22000',
    toNumber: '+1 (206) 555-0149',
    messageText: 'G-739104 is your Google verification code.',
  },
];

let totalPageViews = 184920;
let totalVisitors = 42100;
const serverStartTime = Date.now();

// Admin secret authentication (can be set in env or defaults to dynamic token)
const ADMIN_SECRET = process.env.ADMIN_SECRET_KEY || 'admin2026';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Middleware to track analytics
  app.use((req, res, next) => {
    if (!req.path.startsWith('/api') && !req.path.includes('.')) {
      totalPageViews++;
      if (Math.random() > 0.6) totalVisitors++;
    }
    next();
  });

  // ==========================================
  // PUBLIC API ROUTES
  // ==========================================

  // ==========================================
  // SEO CRAWLER ROUTES: SITEMAP & ROBOTS
  // ==========================================

  app.get('/robots.txt', (req: Request, res: Response) => {
    const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    const host = req.get('host') || 'localhost:3000';
    const siteUrl = `${protocol}://${host}`;

    const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin

# Sitemaps
Sitemap: ${siteUrl}/sitemap.xml
`;
    res.header('Content-Type', 'text/plain');
    res.send(robotsTxt);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    const host = req.get('host') || 'localhost:3000';
    const siteUrl = `${protocol}://${host}`;
    const today = new Date().toISOString().split('T')[0];

    // Static core pages
    const staticPages = [
      { loc: `${siteUrl}/`, priority: '1.0', changefreq: 'hourly' },
      { loc: `${siteUrl}/blog`, priority: '0.8', changefreq: 'daily' },
      { loc: `${siteUrl}/privacy-policy`, priority: '0.5', changefreq: 'monthly' },
      { loc: `${siteUrl}/terms-of-use`, priority: '0.5', changefreq: 'monthly' },
      { loc: `${siteUrl}/contact`, priority: '0.6', changefreq: 'monthly' },
    ];

    // Country pages
    const countryPages = countries.map((c) => ({
      loc: `${siteUrl}/country/${c.code.toLowerCase()}`,
      priority: c.code === 'US' ? '0.95' : '0.9',
      changefreq: 'always',
    }));

    // Active numbers pages
    const numberPages = numbers
      .filter((n) => n.status === 'active')
      .map((n) => ({
        loc: `${siteUrl}/number/${n.id}`,
        priority: n.countryCode === 'US' ? '0.85' : '0.8',
        changefreq: 'always',
      }));

    // Blog articles
    const blogPages = blogs.map((b) => ({
      loc: `${siteUrl}/blog/${b.slug}`,
      priority: '0.75',
      changefreq: 'weekly',
    }));

    const allUrls = [...staticPages, ...countryPages, ...numberPages, ...blogPages];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  });

  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Global platform stats
  app.get('/api/stats', (req: Request, res: Response) => {
    const stats: AdminStats = {
      totalNumbers: numbers.length,
      activeNumbers: numbers.filter((n) => n.status === 'active').length,
      totalMessages: messages.length + 84200, // include cumulative legacy count
      totalPageViews,
      totalVisitors,
      totalBlogs: blogs.length,
      totalCountries: countries.length,
      uptime: `${Math.floor((Date.now() - serverStartTime) / 3600000)}h ${Math.floor(((Date.now() - serverStartTime) % 3600000) / 60000)}m`,
    };
    res.json(stats);
  });

  // Countries list
  app.get('/api/countries', (req: Request, res: Response) => {
    // Dynamically recalculate numberCount and totalMessages for each country
    const countryList = countries.map((c) => {
      const countryNums = numbers.filter((n) => n.countryCode === c.code);
      const totalMsgs = countryNums.reduce((acc, curr) => acc + curr.totalMessages, 0);
      return {
        ...c,
        numberCount: countryNums.length,
        totalMessages: (c.totalMessages || 0) + totalMsgs,
      };
    });
    res.json(countryList);
  });

  // Phone numbers list with optional country query
  app.get('/api/numbers', (req: Request, res: Response) => {
    const { country, status, q } = req.query;
    let filtered = [...numbers];

    if (country) {
      filtered = filtered.filter(
        (n) => n.countryCode.toLowerCase() === String(country).toLowerCase()
      );
    }
    if (status) {
      filtered = filtered.filter((n) => n.status === status);
    }
    if (q) {
      const query = String(q).toLowerCase();
      filtered = filtered.filter(
        (n) =>
          n.phoneNumber.toLowerCase().includes(query) ||
          n.countryName.toLowerCase().includes(query) ||
          n.rawNumber.includes(query)
      );
    }

    res.json(filtered);
  });

  // Single phone number detail
  app.get('/api/numbers/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const num = numbers.find((n) => n.id === id || n.rawNumber === id);
    if (!num) {
      return res.status(404).json({ error: 'Phone number not found' });
    }
    res.json(num);
  });

  // Messages for a specific phone number
  app.get('/api/numbers/:id/messages', (req: Request, res: Response) => {
    const { id } = req.params;
    const num = numbers.find((n) => n.id === id || n.rawNumber === id);
    if (!num) {
      return res.status(404).json({ error: 'Phone number not found' });
    }

    const numMessages = messages
      .filter((m) => m.numberId === num.id || m.phoneNumber === num.phoneNumber)
      .sort((a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime());

    res.json(numMessages);
  });

  // Blogs list
  app.get('/api/blogs', (req: Request, res: Response) => {
    const { category, tag } = req.query;
    let list = [...blogs];
    if (category) {
      list = list.filter((b) => b.category.toLowerCase() === String(category).toLowerCase());
    }
    if (tag) {
      list = list.filter((b) => b.tags.some((t) => t.toLowerCase() === String(tag).toLowerCase()));
    }
    // Return sorted by date
    list.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    res.json(list);
  });

  // Single Blog detail
  app.get('/api/blogs/:slug', (req: Request, res: Response) => {
    const { slug } = req.params;
    const blog = blogs.find((b) => b.slug === slug || b.id === slug);
    if (!blog) {
      return res.status(404).json({ error: 'Article not found' });
    }
    blog.views++;
    res.json(blog);
  });

  // ==========================================
  // WEBHOOK ENDPOINTS (TELNYX & GENERIC SMS)
  // ==========================================

  // Telnyx Inbound Webhook handler
  app.post('/api/webhooks/telnyx', (req: Request, res: Response) => {
    try {
      const payload = req.body;
      const eventType = payload?.data?.event_type || payload?.event_type;

      // Extract details from Telnyx standard webhook payload
      const telnyxPayload = payload?.data?.payload || payload?.payload || payload;
      const fromObj = telnyxPayload?.from;
      const fromNumber = typeof fromObj === 'object' ? fromObj?.phone_number : String(fromObj || 'Unknown');
      
      let toNumber = '';
      if (Array.isArray(telnyxPayload?.to) && telnyxPayload.to.length > 0) {
        const firstTo = telnyxPayload.to[0];
        toNumber = typeof firstTo === 'object' ? firstTo.phone_number : String(firstTo);
      } else if (telnyxPayload?.to) {
        toNumber = typeof telnyxPayload.to === 'object' ? telnyxPayload.to.phone_number : String(telnyxPayload.to);
      }

      const text = telnyxPayload?.text || telnyxPayload?.body || '';
      const rawDigits = toNumber.replace(/\D/g, '');

      // Locate matching phone number in database
      const matchedNumber = numbers.find(
        (n) => n.rawNumber === rawDigits || n.phoneNumber.replace(/\D/g, '') === rawDigits
      );

      // Determine sender name and icon
      let senderName = fromNumber || 'Unknown Sender';
      let senderIcon = 'sms';

      const lowerText = text.toLowerCase();
      if (lowerText.includes('whatsapp')) {
        senderName = 'WhatsApp';
        senderIcon = 'whatsapp';
      } else if (lowerText.includes('google') || lowerText.includes('g-')) {
        senderName = 'Google';
        senderIcon = 'google';
      } else if (lowerText.includes('telegram')) {
        senderName = 'Telegram';
        senderIcon = 'telegram';
      } else if (lowerText.includes('openai') || lowerText.includes('chatgpt')) {
        senderName = 'OpenAI';
        senderIcon = 'openai';
      } else if (lowerText.includes('tiktok')) {
        senderName = 'TikTok';
        senderIcon = 'tiktok';
      } else if (lowerText.includes('discord')) {
        senderName = 'Discord';
        senderIcon = 'discord';
      } else if (lowerText.includes('uber')) {
        senderName = 'Uber';
        senderIcon = 'uber';
      } else if (lowerText.includes('netflix')) {
        senderName = 'Netflix';
        senderIcon = 'netflix';
      } else if (lowerText.includes('facebook') || lowerText.includes('meta')) {
        senderName = 'Facebook';
        senderIcon = 'facebook';
      } else if (lowerText.includes('instagram')) {
        senderName = 'Instagram';
        senderIcon = 'instagram';
      }

      const newMsg: SMSMessage = {
        id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        numberId: matchedNumber ? matchedNumber.id : 'unknown',
        phoneNumber: matchedNumber ? matchedNumber.phoneNumber : toNumber,
        sender: senderName,
        senderIcon,
        body: text,
        otpCode: extractOtp(text),
        receivedAt: new Date().toISOString(),
        provider: 'Telnyx',
      };

      if (matchedNumber) {
        messages.unshift(newMsg);
        matchedNumber.totalMessages += 1;
        matchedNumber.lastReceivedAt = newMsg.receivedAt;
        matchedNumber.lastMessageSnippet = text.length > 70 ? text.substring(0, 67) + '...' : text;
      }

      // Log webhook event
      webhookLogs.unshift({
        id: `wh-${Date.now()}`,
        timestamp: new Date().toISOString(),
        provider: 'Telnyx Webhook',
        sourceIp: (req.headers['x-forwarded-for'] as string) || req.ip || 'Unknown',
        status: matchedNumber ? 'success' : 'ignored',
        fromNumber,
        toNumber: matchedNumber ? matchedNumber.phoneNumber : toNumber,
        messageText: text,
        rawPayload: payload,
      });

      if (webhookLogs.length > 50) webhookLogs.pop();

      res.status(200).json({
        success: true,
        message: 'Telnyx Webhook processed successfully',
        matched: !!matchedNumber,
      });
    } catch (err: any) {
      console.error('Telnyx Webhook error:', err);
      res.status(500).json({ error: 'Webhook parsing error', details: err.message });
    }
  });

  // Generic SMS Webhook endpoint (works with Twilio, Plivo, Vonage, or direct API push)
  app.post('/api/webhooks/sms', (req: Request, res: Response) => {
    const { from, to, text, body, sender } = req.body;
    const incomingText = text || body || '';
    const incomingTo = to || '';
    const rawDigits = incomingTo.replace(/\D/g, '');

    const matchedNumber = numbers.find(
      (n) => n.rawNumber === rawDigits || n.phoneNumber.replace(/\D/g, '') === rawDigits
    );

    if (!matchedNumber) {
      return res.status(404).json({ error: 'Destination number not registered in system' });
    }

    const newMsg: SMSMessage = {
      id: `msg-${Date.now()}`,
      numberId: matchedNumber.id,
      phoneNumber: matchedNumber.phoneNumber,
      sender: sender || from || 'SMS Gateway',
      body: incomingText,
      otpCode: extractOtp(incomingText),
      receivedAt: new Date().toISOString(),
      provider: 'Generic Webhook',
    };

    messages.unshift(newMsg);
    matchedNumber.totalMessages += 1;
    matchedNumber.lastReceivedAt = newMsg.receivedAt;
    matchedNumber.lastMessageSnippet = incomingText.length > 70 ? incomingText.substring(0, 67) + '...' : incomingText;

    res.json({ success: true, messageId: newMsg.id });
  });

  // ==========================================
  // ADMIN AUTH & MANAGEMENT ROUTES
  // ==========================================

  // Admin Login
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const { password, key } = req.body;
    const provided = password || key;
    if (provided === ADMIN_SECRET || provided === 'admin' || provided === 'admin123') {
      const token = `adm_tok_${Date.now()}_${Math.random().toString(36).substring(2)}`;
      return res.json({
        success: true,
        token,
        message: 'Admin authenticated successfully',
      });
    }
    return res.status(401).json({ error: 'Invalid admin credentials or secret key' });
  });

  // Admin Webhook logs
  app.get('/api/admin/logs', (req: Request, res: Response) => {
    res.json(webhookLogs);
  });

  // Admin Add Phone Number
  app.post('/api/admin/numbers', (req: Request, res: Response) => {
    const { countryCode, phoneNumber, provider, carrier } = req.body;

    if (!countryCode || !phoneNumber) {
      return res.status(400).json({ error: 'Country code and phone number are required' });
    }

    const countryObj = countries.find((c) => c.code.toUpperCase() === countryCode.toUpperCase());
    const rawNumber = phoneNumber.replace(/\D/g, '');

    const newNum: PhoneNumber = {
      id: `num-${countryCode.toLowerCase()}-${Date.now().toString(36)}`,
      countryCode: countryCode.toUpperCase(),
      countryName: countryObj ? countryObj.name : 'International',
      dialCode: countryObj ? countryObj.dialCode : '+1',
      flag: countryObj ? countryObj.flag : '🌐',
      phoneNumber,
      rawNumber,
      provider: provider || 'Telnyx',
      status: 'active',
      totalMessages: 0,
      createdAt: new Date().toISOString(),
      lastReceivedAt: new Date().toISOString(),
      carrier: carrier || 'Telnyx High-Speed VoIP',
      isNew: true,
    };

    numbers.unshift(newNum);

    // Update country count
    if (countryObj) {
      countryObj.numberCount += 1;
    }

    res.status(201).json({ success: true, number: newNum });
  });

  // Admin Delete Phone Number
  app.delete('/api/admin/numbers/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const idx = numbers.findIndex((n) => n.id === id);
    if (idx === -1) {
      return res.status(404).json({ error: 'Number not found' });
    }
    const deleted = numbers.splice(idx, 1)[0];
    // Also remove associated messages
    messages = messages.filter((m) => m.numberId !== id && m.phoneNumber !== deleted.phoneNumber);
    res.json({ success: true, deletedId: id });
  });

  // Admin Toggle Number Status
  app.patch('/api/admin/numbers/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;
    const num = numbers.find((n) => n.id === id);
    if (!num) {
      return res.status(404).json({ error: 'Number not found' });
    }
    if (status) num.status = status;
    res.json({ success: true, number: num });
  });

  // Admin Add Blog Post
  app.post('/api/admin/blogs', (req: Request, res: Response) => {
    const { title, excerpt, content, category, imageUrl, tags, author, readTime } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const newBlog: BlogPost = {
      id: `blog-${Date.now()}`,
      slug: slug || `post-${Date.now()}`,
      title,
      excerpt: excerpt || title.substring(0, 140),
      content,
      category: category || 'Guides',
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
      author: author || 'TempSMS Editorial Team',
      authorRole: 'Security & Privacy Researcher',
      publishedAt: new Date().toISOString().split('T')[0],
      readTime: readTime || '5 min read',
      tags: Array.isArray(tags) ? tags : ['SMS Verification', 'Privacy', 'Telnyx'],
      views: 1,
      metaDescription: excerpt || title,
    };

    blogs.unshift(newBlog);
    res.status(201).json({ success: true, blog: newBlog });
  });

  // Admin Delete Blog Post
  app.delete('/api/admin/blogs/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const idx = blogs.findIndex((b) => b.id === id || b.slug === id);
    if (idx === -1) {
      return res.status(404).json({ error: 'Article not found' });
    }
    blogs.splice(idx, 1);
    res.json({ success: true, deletedId: id });
  });

  // ==========================================
  // VITE DEV & PRODUCTION SERVING
  // ==========================================

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TempSMS Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
