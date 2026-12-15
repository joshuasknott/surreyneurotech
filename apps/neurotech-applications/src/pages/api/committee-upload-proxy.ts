import { reserveDaily } from '../../lib/reserveDaily';
import { getSecret } from 'astro:env/server';
import type { APIRoute } from 'astro';
import { handleCommitteeUpload } from '../../lib/committeeUpload';

export const prerender = false;
export const POST: APIRoute = ({ request, clientAddress }) => handleCommitteeUpload(request, {
  reserve: kind => reserveDaily('applications-' + kind,
    kind === 'part' ? getSecret('APPLICATIONS_DAILY_PARTS') ?? '300' : getSecret('APPLICATIONS_DAILY_UPLOADS') ?? '60',
    getSecret('BLOB_READ_WRITE_TOKEN')),
  token: getSecret('BLOB_READ_WRITE_TOKEN'),
  deliveryReady: Boolean(getSecret('RESEND_API_KEY') && (getSecret('COMMITTEE_FROM_EMAIL') || getSecret('CONTACT_FROM_EMAIL'))),
}, clientAddress);
