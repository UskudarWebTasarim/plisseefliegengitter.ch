'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Market() {
  const { language } = useLanguage();

  const content = language === 'de' ? {
    title: 'Plissee Fliegengitter Schweiz - Unser Markt',
    subtitle: 'Schweiz und ganz Europa',
    countries: [
      { flag: '🇨🇭', name: 'Schweiz', cities: ['Zürich', 'Basel', 'Genf', 'Bern', 'Lausanne'] },
      { flag: '🇩🇪', name: 'Deutschland', cities: ['München', 'Berlin', 'Hamburg', 'Frankfurt', 'Köln', 'Stuttgart', 'Düsseldorf', 'Hannover'] },
      { flag: '🇳🇱', name: 'Niederlande', cities: ['Amsterdam', 'Rotterdam', 'Den Haag', 'Utrecht', 'Eindhoven', 'Groningen', 'Maastricht'] },
      { flag: '🇧🇪', name: 'Belgien', cities: ['Brüssel', 'Antwerpen', 'Gent', 'Lüttich', 'Brügge', 'Namur', 'Löwen'] },
      { flag: '🇫🇷', name: 'Frankreich', cities: ['Paris', 'Lyon', 'Marseille', 'Straßburg', 'Nizza', 'Bordeaux', 'Toulouse', 'Nantes'] },
      { flag: '🇦🇹', name: 'Österreich', cities: ['Wien', 'Graz', 'Linz', 'Salzburg', 'Innsbruck', 'Klagenfurt', 'Bregenz'] }
    ],
    table: {
      headers: ['Land', 'Lieferzeit', 'Mindestbestellung', 'Versandkosten'],
      rows: [
        ['Schweiz', '4-6 Tage', 'Keine', 'Kostenlos'],
        ['Deutschland', '5-7 Tage', '€500', '€50'],
        ['Niederlande', '5-7 Tage', '€500', '€45'],
        ['Belgien', '5-7 Tage', '€500', '€40'],
        ['Frankreich', '6-8 Tage', '€500', '€55'],
        ['Österreich', '5-7 Tage', '€500', '€48']
      ]
    },
    benefits: [
      'Adresszustellung',
      'Professionelle Montage',
      '5 Jahre Garantie',
      'Kostenlose Beratung',
      '24/7 Support',
      'Einfache Rückgabe'
    ]
  } : {
    title: 'İsviçre Plise Sineklik - Pazarımız',
    subtitle: 'İsviçre ve tüm Avrupa',
    countries: [
      { flag: '🇨🇭', name: 'İsviçre', cities: ['Zürih', 'Basel', 'Cenevre', 'Bern', 'Lozan'] },
      { flag: '🇩🇪', name: 'Almanya', cities: ['Münih', 'Berlin', 'Hamburg', 'Frankfurt', 'Köln', 'Stuttgart', 'Düsseldorf', 'Hannover'] },
      { flag: '🇳🇱', name: 'Hollanda', cities: ['Amsterdam', 'Rotterdam', 'Lahey', 'Utrecht', 'Eindhoven', 'Groningen', 'Maastricht'] },
      { flag: '🇧🇪', name: 'Belçika', cities: ['Brüksel', 'Anvers', 'Gent', 'Liège', 'Brugge', 'Namur', 'Leuven'] },
      { flag: '🇫🇷', name: 'Fransa', cities: ['Paris', 'Lyon', 'Marsilya', 'Strasbourg', 'Nice', 'Bordeaux', 'Toulouse', 'Nantes'] },
      { flag: '🇦🇹', name: 'Avusturya', cities: ['Viyana', 'Graz', 'Linz', 'Salzburg', 'Innsbruck', 'Klagenfurt', 'Bregenz'] }
    ],
    table: {
      headers: ['Ülke', 'Teslimat Süresi', 'Min. Sipariş', 'Kargo Ücreti'],
      rows: [
        ['İsviçre', '4-6 gün', 'Yok', 'Ücretsiz'],
        ['Almanya', '5-7 gün', '€500', '€50'],
        ['Hollanda', '5-7 gün', '€500', '€45'],
        ['Belçika', '5-7 gün', '€500', '€40'],
        ['Fransa', '6-8 gün', '€500', '€55'],
        ['Avusturya', '5-7 gün', '€500', '€48']
      ]
    },
    benefits: [
      'Adrese teslim',
      'Profesyonel montaj',
      '5 yıl garanti',
      'Ücretsiz danışmanlık',
      '7/24 destek',
      'Kolay iade'
    ]
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">{content.title}</h2>
          <p className="text-xl text-secondary/80">{content.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {content.countries.map((country, index) => (
            <div key={index} className="bg-light rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{country.flag}</div>
              <h3 className="text-xl font-bold text-secondary mb-3">{country.name}</h3>
              <ul className="space-y-1">
                {country.cities.map((city, cityIndex) => (
                  <li key={cityIndex} className="text-sm text-secondary/60">• {city}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-secondary mb-6">
            {language === 'de' ? 'Lieferbedingungen' : 'Teslimat Koşulları'}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full bg-light rounded-xl overflow-hidden">
              <thead className="bg-secondary text-white">
                <tr>
                  {content.table.headers.map((header, index) => (
                    <th key={index} className="px-6 py-4 text-left font-semibold">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.table.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-light'}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-6 py-4 text-secondary/80">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-primary/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-secondary mb-6">
            {language === 'de' ? 'Unsere Vorteile' : 'Avantajlarımız'}
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {content.benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                  ✓
                </div>
                <span className="text-secondary/80">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
