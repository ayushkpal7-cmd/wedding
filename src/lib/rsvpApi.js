// Supabase REST helper for insert-only public RSVP submissions
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export async function submitRSVPToSupabase({
  guestName,
  phone,
  isAttending,
  guestCount,
  side,
  events,
  message,
}) {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error('Supabase configuration is missing.');
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/rsvps`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      guest_name: guestName,
      phone: phone || null,
      is_attending: isAttending === 'yes',
      guest_count: isAttending === 'yes' ? guestCount : 0,
      side,
      events: isAttending === 'yes' ? events : 'none',
      message: message || null,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(`Failed to submit RSVP (${response.status}): ${errorText}`);
  }
}
