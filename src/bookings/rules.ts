import { Company } from '../companies/company.entity';

export function checkBookingRules(company: Company, start: Date, end: Date) {
  const s = company.settings;
  const now = new Date();
  const startLocal = new Date(start);
  if (!s.allowSameDay) {
    const sameDay = startLocal.toDateString() === now.toDateString();
    if (sameDay) return 'Same-day bookings are not allowed';
  }
  if (!s.allowNextDay) {
    const diff = (startLocal.getTime() - now.getTime()) / 86400000;
    if (diff < 2 && startLocal.getDate() !== now.getDate())
      return 'Next-day bookings are not allowed';
  }
  if (s.openingHours) {
    const day = ['sun','mon','tue','wed','thu','fri','sat'][startLocal.getDay()];
    const oh = s.openingHours[day];
    if (oh) {
      const [oH,oM] = oh.open.split(':').map(Number);
      const [cH,cM] = oh.close.split(':').map(Number);
      const openMins = oH*60 + oM, closeMins = cH*60 + cM;
      const mins = startLocal.getHours()*60 + startLocal.getMinutes();
      if (mins < openMins || mins > closeMins) return 'Outside opening hours';
    }
  }
  if (end <= start) return 'End time must be after start time';
  return null;
}
