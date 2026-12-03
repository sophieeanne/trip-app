import { describe, expect, it } from 'vitest';
import { formatEuro, formatTravelDate, formatTravelTime } from '@/lib/travel-format';
describe('Travel localization', () => {
  it('uses EUR currency', () => expect(formatEuro(2450)).toBe('€2,450'));
  it('uses DD/MM/YYYY dates', () => expect(formatTravelDate('2026-12-03')).toBe('03/12/2026'));
  it('uses a 24-hour clock', () => expect(formatTravelTime(18, 5)).toBe('18:05'));
});
