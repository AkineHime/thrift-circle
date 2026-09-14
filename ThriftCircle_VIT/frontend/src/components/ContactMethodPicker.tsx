import type { ContactMethod, ContactMethodType } from '../types/listing';

const OPTIONS: { type: ContactMethodType; label: string; placeholder: string }[] = [
  { type: 'email', label: 'Email', placeholder: 'you@vitstudent.ac.in' },
  { type: 'phone', label: 'Phone call', placeholder: '10-digit mobile number' },
  { type: 'whatsapp', label: 'WhatsApp', placeholder: '10-digit mobile number' },
  { type: 'instagram', label: 'Instagram', placeholder: '@yourhandle' },
];

interface Props {
  value: ContactMethod | undefined;
  onChange: (value: ContactMethod) => void;
}

export const ContactMethodPicker = ({ value, onChange }: Props) => {
  const activeType = value?.type || 'email';
  const active = OPTIONS.find((o) => o.type === activeType)!;

  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-700">How should buyers reach you? *</label>
      <div className="flex flex-wrap gap-2 mb-3">
        {OPTIONS.map((option) => (
          <button
            key={option.type}
            type="button"
            onClick={() => onChange({ type: option.type, value: value?.type === option.type ? value.value : '' })}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              activeType === option.type ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      <input
        type="text"
        value={value?.value || ''}
        onChange={(e) => onChange({ type: activeType, value: e.target.value })}
        placeholder={active.placeholder}
        className="w-full rounded-lg border border-gray-300 p-3 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none"
        required
      />
      <p className="mt-1 text-xs text-gray-400">Only shown to signed-in VIT students viewing this listing.</p>
    </div>
  );
};
