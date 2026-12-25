// Calendar helpers for Google Calendar and Apple / Outlook (.ics)

export const WEDDING_EVENT = {
  title: "Swagatika & Albert's Wedding",
  startUtc: '20270124T033000Z', // 24 Jan 2027, 9:00 AM IST
  endUtc: '20270124T093000Z', // 24 Jan 2027, 3:00 PM IST
  location: 'Shri Nandi Bhogeshwaran Temple & Nature Soul Resort, Bangalore',
  description:
    'You are cordially invited to celebrate the wedding of Swagatika & Albert. ' +
    'Mangala Muhurtham: 9:00 AM - 12:00 PM at Shri Nandi Bhogeshwaran Temple (https://maps.app.goo.gl/veKyVGdtjc3auwd97). ' +
    'Reception: 12:00 PM onwards at Nature Soul Resort (https://maps.app.goo.gl/m3atTwVbDkRPhXpU9?g_st=aw).',
};

export const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent(WEDDING_EVENT.title)}` +
  `&dates=${WEDDING_EVENT.startUtc}%2F${WEDDING_EVENT.endUtc}` +
  `&details=${encodeURIComponent(WEDDING_EVENT.description)}` +
  `&location=${encodeURIComponent(WEDDING_EVENT.location)}` +
  '&sf=true&output=xml';

function escapeIcsText(value) {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function downloadWeddingIcs() {
  const dtStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Swagatika and Albert Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:swagatika-albert-20270124@wedding`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${WEDDING_EVENT.startUtc}`,
    `DTEND:${WEDDING_EVENT.endUtc}`,
    `SUMMARY:${escapeIcsText(WEDDING_EVENT.title)}`,
    `LOCATION:${escapeIcsText(WEDDING_EVENT.location)}`,
    `DESCRIPTION:${escapeIcsText(WEDDING_EVENT.description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n') + '\r\n'], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'swagatika-albert-wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function shouldUseAppleCalendar() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|OPiOS|EdgiOS/.test(ua);
  const isInAppBrowser = /WhatsApp|FBAN|FBAV|Instagram|Line|MicroMessenger/i.test(ua);
  return isIOS && isSafari && !isInAppBrowser;
}

export function handleAddToCalendar(event) {
  if (shouldUseAppleCalendar()) {
    event.preventDefault();
    downloadWeddingIcs();
  }
}
