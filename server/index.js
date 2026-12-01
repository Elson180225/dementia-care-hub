
import { createServer } from 'node:http';
import { startEnquiryNotificationWorker } from './enquiry-notifications.js';
import { enquiryHandler } from './enquiries.js';
import { authHandler } from './auth.js';
import { portalHandler } from './portal.js';
import { pool } from './db.js';
import { subscriberPool } from './subscriber-db.js';
import { startReminderWorker } from './reminders.js';
import { startSubscriberBrevoWorker } from './subscriber-brevo-sync.js';
import { reviewReminderHandler } from './review-reminders.js';
import { filesHandler } from './uploads.js';
import { managementHandler } from './management.js';
import { publicRecordsHandler } from './public-records.js';
import { learnEventsContentHandler } from './learn-events-content.js';
import { createHash } from 'node:crypto';
import { participantsHandler } from './participants.js';
import { eventRegistrationHandler } from './event-registration.js';
import { eventCalendarHandler } from './event-calendar.js';
import { trackApplicationsHandler } from './track-applications.js';
import { listingRequestsHandler } from './listing-requests.js';
import { translationsHandler } from './translations.js';
import { serveWebsite } from './website.js';
import {webinarLibraryHandler} from './webinar-library.js';
import {dcsRegistryHandler} from './dcs-registry.js';
import {educationReportsHandler} from './education-reports.js';
import { volunteersHandler } from './volunteers.js';

const port = Number(process.env.PORT || process.env.API_PORT || 3001);
// Local default stays private; hosting sets HOST=0.0.0.0 so the platform can reach the server.
const host = process.env.HOST || '127.0.0.1';
const handleEnquiry = enquiryHandler({persist:async data=>{
 const {id,name,email,type,message}=data;
 const fingerprint=createHash('sha256').update(JSON.stringify({name,email,type,message})).digest('hex');
 await pool.query('INSERT INTO enquiries(id,fingerprint,name,email,type,message) VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT DO NOTHING',[id,fingerprint,name,email,type,message]);
}});

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });

  res.end(JSON.stringify(data));
}

const server = createServer(async (req, res) => {
 try {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    // On Render, the same server also serves the built website; locally Vite does this instead.
  if (process.env.SERVE_WEBSITE === 'true' && !url.pathname.startsWith('/api') && ['GET', 'HEAD'].includes(req.method)) {
    return await serveWebsite(req, res, url);
  }
  if(url.pathname==='/api/uploads' || url.pathname.startsWith('/api/files/')) return await filesHandler(req,res,url,sendJson);
  if(['/api/admin/webinar-library','/api/public/activity-resources'].includes(url.pathname))return await webinarLibraryHandler(req,res,url,sendJson);
  if(['/api/admin/dcs-registry','/api/public/dcs-registry'].includes(url.pathname))return await dcsRegistryHandler(req,res,url,sendJson);
  if(['/api/admin/education-reports','/api/portal/education-report'].includes(url.pathname))return await educationReportsHandler(req,res,url,sendJson);
  if(['/api/admin/translations','/api/public/translations'].includes(url.pathname))return await translationsHandler(req,res,url,sendJson);
  if(url.pathname==='/api/admin/learn-events-content' || url.pathname==='/api/public/learn-events-content') return await learnEventsContentHandler(req,res,url,sendJson);
  if(url.pathname==='/api/admin/participants') return await participantsHandler(req,res,url,sendJson);
  if(url.pathname==='/api/admin/review-reminder') return await reviewReminderHandler(req,res,url,sendJson);
  if(['/api/admin/event-registration','/api/public/event-registration'].includes(url.pathname)) return await eventRegistrationHandler(req,res,url,sendJson);
  if(url.pathname==='/api/public/event-calendar') return await eventCalendarHandler(req,res,url,sendJson);
  if(['/api/admin/track-applications','/api/public/track-applications'].includes(url.pathname)) return await trackApplicationsHandler(req,res,url,sendJson);

if (['/api/public/listing-request-settings',
  '/api/public/listing-requests',
  '/api/admin/listing-request-settings',
  '/api/admin/listing-request-invitations',
  '/api/admin/listing-requests'
].includes(url.pathname)) {
  return await listingRequestsHandler(req, res, url, sendJson);
}

  if(['/api/admin/volunteers','/api/public/volunteer-registrations'].includes(url.pathname)) return await volunteersHandler(req,res,url,sendJson);
  if(url.pathname.startsWith('/api/admin/')) return await managementHandler(req,res,url,sendJson);
  if(url.pathname.startsWith('/api/public/')) return await publicRecordsHandler(req,res,url,sendJson);
  if(url.pathname.startsWith('/api/auth/')) return await authHandler(req,res,url.pathname,sendJson);
  if(url.pathname.startsWith('/api/portal') || url.pathname==='/api/trainers' || url.pathname==='/api/activities') return await portalHandler(req,res,url,sendJson);
  if(url.pathname==='/api/health/database') {
   await pool.query('SELECT 1'); return sendJson(res,200,{status:'OK',database:'PostgreSQL'});
  }

  // Check whether the backend is running
  if(url.pathname==='/api/health/subscribers' && req.method==='GET') {
   await subscriberPool.query('SELECT id FROM subscribers LIMIT 0');
   return sendJson(res,200,{status:'OK',database:'PostgreSQL',separate:subscriberPool!==pool});
  }
  if (url.pathname === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, {
      status: 'OK',
      service: 'Dementia Care Connect API',
    });
  }

  // Describe the initial API structure
  if (url.pathname === '/api' && req.method === 'GET') {
    return sendJson(res, 200, {
      name: 'Dementia Care Connect API',
      version: '1.0.0',
      modules: [
        'authentication',
        'content',
        'faqs',
        'healthcare-resources',
        'events',
        'trainers',
        'enquiries',
      ],
    });
  }

  // Preserve the existing contact form API
  if (url.pathname === '/api/enquiries') {
    return handleEnquiry(req, res);
  }

  // Other API endpoints will be implemented in later tasks
  return sendJson(res, 404, {
    error: 'API endpoint not found',
  });
 } catch(error) {
  const status=error.status || (error.code==='23505'?409: error.code?.startsWith('23') || error.code?.startsWith('22')?400:500);
  if(status===500) console.error('API failure:',error.code || error.name);
  return sendJson(res,status,{error:status===500?'Database service unavailable':error.code==='23505'?'This record already exists':error.message});
 }
});

server.on('error',error=>{
 console.error(error.code==='EADDRINUSE'?`Port ${port} is already in use. Stop the existing API before starting another server.`:'API listener failed: '+error.code);
 process.exitCode=1;
});
server.listen(port, host, () => {
  console.log(`Dementia Care Connect API listening on http://${host}:${port}`);
  startEnquiryNotificationWorker();
  try {startReminderWorker();} catch(error) {console.error('Reminder worker disabled:',error.message);}
  startSubscriberBrevoWorker();
});
