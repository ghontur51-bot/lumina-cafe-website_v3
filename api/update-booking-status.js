/* global process */

import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const allowedStatuses = new Set(['confirmed', 'rejected']);

const getAdminDb = () => {
  if (!process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    throw new Error('Missing FIREBASE_SERVICE_ACCOUNT_JSON.');
  }

  if (!getApps().length) {
    initializeApp({
      credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON))
    });
  }

  return getFirestore();
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const authHeader = req.headers.authorization || '';
  const expectedToken = process.env.RETELL_WEBHOOK_SECRET;

  if (!expectedToken || authHeader !== `Bearer ${expectedToken}`) {
    return res.status(401).json({ error: 'Unauthorized voice-agent callback.' });
  }

  const { bookingId, status, reason, transcriptSummary } = req.body || {};

  if (!bookingId || !allowedStatuses.has(status)) {
    return res.status(400).json({ error: 'Expected bookingId and status confirmed or rejected.' });
  }

  try {
    const adminDb = getAdminDb();

    await adminDb.collection('bookings').doc(bookingId).update({
      status,
      statusUpdatedAt: FieldValue.serverTimestamp(),
      callStatus: 'completed',
      confirmationSource: 'voice_agent',
      voiceAgentReason: reason || '',
      callTranscriptSummary: transcriptSummary || ''
    });

    return res.status(200).json({ ok: true, bookingId, status });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Could not update booking status.' });
  }
}
