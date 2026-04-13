/* global process */

const requiredEnv = ['RETELL_API_KEY', 'RETELL_FROM_NUMBER', 'RETELL_AGENT_ID'];

const isMissingRetellConfig = () => requiredEnv.some((key) => !process.env[key]);

const cleanPhoneNumber = (phone) => String(phone || '').replace(/[^\d+]/g, '');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  if (isMissingRetellConfig()) {
    return res.status(503).json({
      error: 'Voice agent is not configured. Add RETELL_API_KEY, RETELL_FROM_NUMBER, and RETELL_AGENT_ID.'
    });
  }

  const { bookingId, booking } = req.body || {};
  const toNumber = cleanPhoneNumber(booking?.phone);

  if (!bookingId || !booking || !toNumber) {
    return res.status(400).json({ error: 'Missing booking details for the voice agent call.' });
  }

  const response = await fetch('https://api.retellai.com/v2/create-phone-call', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RETELL_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from_number: process.env.RETELL_FROM_NUMBER,
      to_number: toNumber,
      override_agent_id: process.env.RETELL_AGENT_ID,
      metadata: {
        booking_id: bookingId,
        user_email: booking.userEmail || ''
      },
      retell_llm_dynamic_variables: {
        booking_id: bookingId,
        customer_name: String(booking.name || 'guest'),
        booking_type: String(booking.type || 'table'),
        booking_date: String(booking.date || ''),
        booking_time: String(booking.time || booking.duration || ''),
        party_size: String(booking.partySize || ''),
        preference: String(booking.preference || ''),
        event_type: String(booking.eventType || '')
      }
    })
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    return res.status(response.status).json({
      error: result.message || result.error || 'Retell could not start the voice call.'
    });
  }

  return res.status(200).json({
    call_id: result.call_id,
    call_status: result.call_status,
    agent_id: result.agent_id
  });
}
