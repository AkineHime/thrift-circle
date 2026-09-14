import { Mail, Phone, MessageCircle, AtSign } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ContactMethod } from '../types/listing';

const CONFIG: Record<ContactMethod['type'], { icon: LucideIcon; label: string; href: (value: string) => string }> = {
  email: { icon: Mail, label: 'Email', href: (v) => `mailto:${v}` },
  phone: { icon: Phone, label: 'Call', href: (v) => `tel:${v}` },
  whatsapp: { icon: MessageCircle, label: 'WhatsApp', href: (v) => `https://wa.me/${v.replace(/\D/g, '')}` },
  instagram: { icon: AtSign, label: 'Instagram', href: (v) => `https://instagram.com/${v.replace(/^@/, '')}` },
};

export const ContactMethodLink = ({ contactMethod, compact = false }: { contactMethod: ContactMethod; compact?: boolean }) => {
  const config = CONFIG[contactMethod.type];
  const Icon = config.icon;

  if (compact) {
    return (
      <a
        href={config.href(contactMethod.value)}
        target={contactMethod.type === 'whatsapp' || contactMethod.type === 'instagram' ? '_blank' : undefined}
        rel="noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent-100 py-1.5 text-xs font-bold text-accent-800 hover:bg-accent-200 transition"
      >
        <Icon className="h-3.5 w-3.5" strokeWidth={2} /> {config.label} the seller
      </a>
    );
  }

  return (
    <a
      href={config.href(contactMethod.value)}
      target={contactMethod.type === 'whatsapp' || contactMethod.type === 'instagram' ? '_blank' : undefined}
      rel="noreferrer"
      className="flex items-center gap-3 rounded-xl bg-accent-100 px-4 py-3 font-bold text-accent-900 hover:bg-accent-200 transition"
    >
      <Icon className="h-5 w-5 shrink-0" strokeWidth={2} />
      <span>{config.label}: {contactMethod.value}</span>
    </a>
  );
};
