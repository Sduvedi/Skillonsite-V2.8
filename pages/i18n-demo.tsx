import { useState } from 'react';
import { strings } from '@/lib/i18n';

export default function I18nDemo() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const t = strings[lang];

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">{t.bookingConfirmed}</h1>
      <p className="mb-4">{t.selectTime}</p>
      <button onClick={() => setLang(lang === 'en' ? 'hi' : 'en')} className="bg-blue-500 text-white px-4 py-2 rounded">
        Switch Language
      </button>
      <p className="mt-4">{t.thankYou}</p>
    </div>
  );
}