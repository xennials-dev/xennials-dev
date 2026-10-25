const https = require('https');
const http = require('http');

const BASE_URL = 'https://techstarz101.com';

function request(method, path, body = null, headers = {}) {
  return new Promise((resolve) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      headers: {
        'User-Agent': 'TechStarz-Link-Auditor/1.0',
        ...headers
      },
      timeout: 10000
    };

    let postData = null;
    if (body) {
      postData = typeof body === 'string' ? body : JSON.stringify(body);
      options.headers['Content-Type'] = 'application/json';
      options.headers['Content-Length'] = Buffer.byteLength(postData);
    }

    const client = url.protocol === 'https:' ? https : http;
    const req = client.request(url, options, (res) => {
      let rawData = '';
      res.on('data', chunk => rawData += chunk);
      res.on('end', () => {
        let parsed = null;
        try {
          parsed = JSON.parse(rawData);
        } catch (e) {
          parsed = rawData.slice(0, 300);
        }
        resolve({
          status: res.statusCode,
          ok: res.statusCode >= 200 && res.statusCode < 400,
          data: parsed,
          contentType: res.headers['content-type']
        });
      });
    });

    req.on('error', (err) => {
      resolve({ status: 0, ok: false, error: err.message });
    });

    req.on('timeout', () => {
      req.destroy();
      resolve({ status: 408, ok: false, error: 'Request Timeout' });
    });

    if (postData) {
      req.write(postData);
    }
    req.end();
  });
}

async function runAudit() {
  console.log(`\n===============================================================`);
  console.log(`🚀 COMPREHENSIVE LINK & SUBMISSION AUDIT: ${BASE_URL}`);
  console.log(`===============================================================\n`);

  const results = {
    pages: [],
    submissions: []
  };

  // ── 1. Page Routes ──
  const pagesToTest = [
    { name: 'Homepage', path: '/' },
    { name: 'About / Founder Dossier', path: '/about' },
    { name: 'Services (4 Sovereign Capabilities)', path: '/services' },
    { name: 'Pricing Tiers', path: '/pricing' },
    { name: 'FAQ & Knowledge Base', path: '/faq' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Agents Directory', path: '/agents' },
    { name: 'Productized Gigs Directory', path: '/gigs' },
    { name: 'Agent Gig: Lead Generator', path: '/agents/lead-generator' },
    { name: 'Agent Gig: Social Media Manager', path: '/agents/social-media-manager' },
    { name: 'Agent Gig: Marketing Swarm', path: '/agents/marketing-swarm' },
    { name: 'Agent Gig: Brand-to-Deploy Swarm', path: '/agents/brand-deploy' },
    { name: 'Agent Gig: AI Consultant', path: '/agents/ai-consultant' },
    { name: 'AI Opportunity Audit ($750 Entry)', path: '/audit' },
    { name: 'ROI Calculator Page', path: '/roi-calculator' },
    { name: 'ROI Calculator Short Link', path: '/roi' },
    { name: 'Booking Page', path: '/book' },
    { name: 'Booking Short Link', path: '/booking' },
    { name: 'System Blueprint / Guide', path: '/guide' },
    { name: 'System Blueprint Short Link', path: '/blueprint' },
    { name: 'Founder Resume', path: '/resume' },
    { name: 'Founder CV Short Link', path: '/cv' },
    { name: 'Static AI Blog', path: '/blog.html' },
    { name: 'Static Model Playground', path: '/playground.html' },
    { name: 'Static Tool Matrix', path: '/tools.html' },
    { name: 'Interactive Security Intake Portal', path: '/intake.html' },
    { name: 'Client Package Delivery Portal', path: '/deliver.html' }
  ];

  console.log(`--- [1/2] TESTING CORE PAGES & ROUTE LINKS (${pagesToTest.length} total) ---`);
  for (const page of pagesToTest) {
    const res = await request('GET', page.path);
    const pass = res.ok;
    results.pages.push({ ...page, ...res, pass });
    console.log(`[${pass ? 'PASS ✅' : 'FAIL ❌'}] (${res.status}) ${page.name.padEnd(38)} -> ${page.path}`);
  }

  // ── 2. Interactive Form Submissions ──
  console.log(`\n--- [2/2] TESTING INTERACTIVE SUBMISSION CHANNELS ---`);

  const submissionsToTest = [
    {
      name: 'Contact Inquiry Form',
      method: 'POST',
      path: '/api/contact',
      body: {
        name: 'Audit Bot Contact',
        email: 'audit-contact@techstarz101.com',
        company: 'Automated Audit Suite',
        budget: '$10,000 - $25,000',
        message: 'Verifying that contact inquiries are delivered and alert lead bot.'
      }
    },
    {
      name: 'Architecture Session Scheduler',
      method: 'POST',
      path: '/api/bookings',
      body: {
        name: 'Audit Bot Scheduler',
        email: 'audit-book@techstarz101.com',
        company: 'Automated Audit Suite',
        teamSize: '25-100',
        useCase: 'workflow-automation',
        specialist: 'Principal AI Architect',
        notes: 'Verifying discovery call booking pipeline.',
        date: 'Next Available Slot',
        timeSlot: '30-Minute Discovery Session'
      }
    },
    {
      name: 'Architecture Booking Alias (/api/book)',
      method: 'POST',
      path: '/api/book',
      body: {
        name: 'Audit Bot Book Alias',
        email: 'audit-book-alias@techstarz101.com',
        company: 'Automated Audit Suite',
        teamSize: '10-25',
        useCase: 'lead-generator'
      }
    },
    {
      name: '$750 AI Opportunity Audit Purchase',
      method: 'POST',
      path: '/api/bookings',
      body: {
        name: 'Audit Bot $750 Client',
        email: 'audit-750@techstarz101.com',
        company: 'Automated Audit Suite',
        useCase: 'ai-opportunity-audit-750',
        auditCredit: true,
        notes: 'Testing entry-point paid audit dispatch.'
      }
    },
    {
      name: 'ROI Blueprint Export Form',
      method: 'POST',
      path: '/api/roi-export',
      body: {
        name: 'Audit Bot ROI Lead',
        email: 'audit-roi@techstarz101.com',
        company: 'Automated Audit Suite',
        teamSize: 35,
        hoursPerWeek: 15,
        hourlyRate: 75,
        automationRate: 70,
        annualHoursSaved: 19110,
        annualCostSaved: 1433250,
        roiMultiplier: '18.4'
      }
    },
    {
      name: 'Newsletter Subscription (/api/newsletter)',
      method: 'POST',
      path: '/api/newsletter',
      body: {
        email: 'audit-dispatch@techstarz101.com'
      }
    },
    {
      name: 'Newsletter Subscription Alias (/api/subscribe)',
      method: 'POST',
      path: '/api/subscribe',
      body: {
        email: 'audit-subscribe-alias@techstarz101.com'
      }
    },
    {
      name: 'Security Engagement Intake Form',
      method: 'POST',
      path: '/api/intake',
      body: {
        company: 'Audit Security Labs',
        signatory_name: 'Audit Operator',
        email: 'audit-sec@techstarz101.com',
        phone: '+1 314 555 0199',
        service_id: 'VA-001',
        target_scope: 'Autonomous Mesh VPC',
        environment: 'production',
        urgency: 'high',
        authorized: true
      }
    },
    {
      name: 'Package Delivery Retrieval',
      method: 'GET',
      path: '/api/deliver/package?sow=SOW-2026-XEN-AUDIT-001'
    },
    {
      name: 'AI Chat Assistant Query',
      method: 'POST',
      path: '/api/chat',
      body: {
        message: 'What services does Xennials offer for workflow automation?'
      }
    },
    {
      name: 'Telegram Webhook Verification',
      method: 'GET',
      path: '/api/telegram/webhook'
    },
    {
      name: 'Core System Health Telemetry',
      method: 'GET',
      path: '/api/health'
    },
    {
      name: 'Sovereign Mesh Telemetry Status',
      method: 'GET',
      path: '/api/mesh/status'
    },
    {
      name: 'Messaging Gateway Status',
      method: 'GET',
      path: '/api/messaging/status'
    },
    {
      name: 'Blog Posts Feed',
      method: 'GET',
      path: '/api/blog/posts'
    },
    {
      name: 'Daily Intelligence Feed',
      method: 'GET',
      path: '/api/blog/daily-intel'
    }
  ];

  for (const sub of submissionsToTest) {
    const res = await request(sub.method, sub.path, sub.body);
    const pass = res.ok && (res.data?.success !== false);
    results.submissions.push({ ...sub, ...res, pass });
    console.log(`[${pass ? 'PASS ✅' : 'FAIL ❌'}] (${res.status}) ${sub.name.padEnd(38)} -> ${sub.method} ${sub.path}`);
    if (!pass) {
      console.log(`       Details:`, JSON.stringify(res.data || res.error));
    }
  }

  // Summary Metrics
  const totalPages = results.pages.length;
  const passedPages = results.pages.filter(p => p.pass).length;
  const totalSubmissions = results.submissions.length;
  const passedSubmissions = results.submissions.filter(s => s.pass).length;

  console.log(`\n===============================================================`);
  console.log(`📊 AUDIT RESULTS SUMMARY:`);
  console.log(`   Page & Route Links:       ${passedPages}/${totalPages} Operational (${Math.round((passedPages/totalPages)*100)}%)`);
  console.log(`   Interactive Submissions:  ${passedSubmissions}/${totalSubmissions} Operational (${Math.round((passedSubmissions/totalSubmissions)*100)}%)`);
  console.log(`===============================================================\n`);
}

runAudit();
