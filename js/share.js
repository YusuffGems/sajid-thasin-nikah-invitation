/* Guest name (?to=), calendar download, WhatsApp share, copy link */
(function () {
  'use strict';

  const guestInput = document.getElementById('guest-name-input');
  const toast = (text) => window.InviteToast && window.InviteToast.show(text);

  function readGuestFromUrl() {
    try {
      const to = new URLSearchParams(window.location.search).get('to');
      if (to && guestInput) guestInput.value = to.trim().slice(0, 48);
    } catch (e) {}
  }

  function buildShareUrl() {
    const url = new URL(window.location.href);
    const guest = guestInput ? guestInput.value.trim() : '';
    if (guest) url.searchParams.set('to', guest);
    else url.searchParams.delete('to');
    return url.toString();
  }

  function buildIcs() {
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Nikah Invitation//Sajith & Thasin Taj//TA',
      'BEGIN:VEVENT',
      'UID:nikah-20270121-kanchipuram@nikahinvite',
      'DTSTAMP:20261126T000000Z',
      'DTSTART:20270121T053000Z',
      'DTEND:20270121T063000Z',
      'SUMMARY:நிக்காஹ் அழைப்பிதழ் - K M முஹம்மது சாஜித் & S தாசின் தாஜ்',
      'DESCRIPTION:இன்ஷா அல்லாஹ் ஹிஜிரி 1448 ஷஃபான் பிறை 13 (21-01-2027) வியாழக்கிழமை காலை 11:00 மணிக்கு மேல் 12:00 மணிக்குள் நடைபெறும் நிக்காஹ் மஜ்லிஸ்.',
      'LOCATION:Varam Vishnu Mahal, No. A-79, Kanchipuram - Vellore Highway, Sirukaveripakkam, Kanchipuram 631502',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
  }

  function downloadIcs() {
    const blob = new Blob([buildIcs()], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Nikah-Sajith-ThasinTaj-21Jan2027.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function shareOnWhatsApp() {
    const guest = guestInput ? guestInput.value.trim() : '';
    const greeting = guest ? `அன்புள்ள ஜனாப் / திரு. ${guest} அவர்களுக்கு,\n` : '';
    const text =
      `${greeting}بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n` +
      `*நிக்காஹ் (திருமண) அழைப்பிதழ்*\n` +
      `மணமக்கள்: *K M முஹம்மது சாஜித், B.Tech.* & *S தாசின் தாஜ்*\n` +
      `நாள்: *வியாழக்கிழமை, 21-01-2027* (ஹிஜிரி 1448 ஷஃபான் 13)\n` +
      `நேரம்: காலை 11:00 – 12:00 மணிக்குள்\n` +
      `இடம்: *வரம் விஷ்ணு மஹால்*, சிறுகாவேரிப்பாக்கம், காஞ்சிபுரம்.\n\n` +
      `டிஜிட்டல் அழைப்பிதழைக் காண: ${buildShareUrl()}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }

  async function copyLink() {
    const shareUrl = buildShareUrl();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const temp = document.createElement('input');
        temp.value = shareUrl;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      toast('அழைப்பிதழ் இணைப்பு நகலெடுக்கப்பட்டது! (Link Copied)');
    } catch (e) {
      toast('இணைப்பை நகலெடுக்க முடியவில்லை');
    }
  }

  function bind(id, handler) {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', handler);
  }

  readGuestFromUrl();
  bind('download-ics-btn', downloadIcs);
  bind('share-whatsapp-btn', shareOnWhatsApp);
  bind('copy-link-btn', copyLink);
})();
