import { Mail, Phone } from 'lucide-react';
import { BUSINESS } from '@/config/business';

export const contactLinks = [
  ...BUSINESS.phones.map((phone) => ({ ...phone, Icon: Phone, kind: 'phone' })),
  { display: BUSINESS.email, href: `mailto:${BUSINESS.email}`, Icon: Mail, kind: 'email' },
];
