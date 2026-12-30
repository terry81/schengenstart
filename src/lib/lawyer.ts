import { site } from '../config/site';

export function experienceYears(): number | null {
  const since = site.lawyer.practisingSince;
  if (!since) return null;
  return new Date().getFullYear() - since;
}
