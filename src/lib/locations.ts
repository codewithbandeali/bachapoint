export const PROVINCES = [
  'Punjab',
  'Sindh',
  'Khyber Pakhtunkhwa',
  'Balochistan',
  'Islamabad Capital Territory',
  'Azad Jammu & Kashmir',
  'Gilgit-Baltistan',
] as const;

export const CITIES = [
  'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta',
  'Sialkot', 'Gujranwala', 'Hyderabad', 'Bahawalpur', 'Sargodha', 'Sukkur', 'Other',
] as const;

/** Pakistani mobile number: +923XXXXXXXXX or 03XXXXXXXXX (spaces and dashes are ignored). */
export const PK_MOBILE_RE = /^(\+92|0)3\d{9}$/;

export function normalisePkPhone(value: string): string {
  return value.replace(/[\s\-()]/g, '');
}
