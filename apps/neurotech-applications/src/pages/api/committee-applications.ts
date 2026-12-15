import { reserveDaily } from '../../lib/reserveDaily';
import { getSecret } from 'astro:env/server';
import type { APIRoute } from 'astro';
import { handleCommitteeApplication } from '../../lib/committeeApplication';

export const prerender = false;
export const POST: APIRoute = ({ request, clientAddress }) => handleCommitteeApplication(request, {
  reserve: () => reserveDaily('applications-mail', getSecret('APPLICATIONS_DAILY_EMAILS') ?? '50', getSecret('BLOB_READ_WRITE_TOKEN')),
  apiKey: getSecret('RESEND_API_KEY'),
  fromEmail: getSecret('COMMITTEE_FROM_EMAIL') || getSecret('CONTACT_FROM_EMAIL'),
}, clientAddress);
