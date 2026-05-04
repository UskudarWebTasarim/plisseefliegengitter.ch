'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Process() {
  const { language } = useLanguage();

  const content = language === 'de' ? {
    title: 'Plissee Fliegengitter Schweiz - So Arbeiten Wir',
    subtitle: 'Einfach und effizient',
    steps: [
      {
        number: '1',
        title: 'Beratung',
        desc: 'Kostenlose Beratung und Maßnahme vor Ort oder per Videoanruf',
        details: ['Professionelle Fenstermaße aufnahme mit präzisen Messgeräten', 'Auswahl des optimalen Gewebes für Ihre spezifischen Anforderungen', 'Farbauswahl aus über 20 verschiedenen Optionen', 'Erstellung eines individuellen Angebots mit detaillierter Kostenaufschlüsselung']
      },
      {
        number: '2',
        title: 'Produktion',
        desc: 'Maßgefertigte Herstellung in unserer modernen Fertigungsanlage in der Türkei',
        details: ['Präzise computergesteuerte Zuschnitt nach Ihren Maßen', 'Mehrfache Qualitätskontrollen während der gesamten Produktion', 'Professionelle Verpackung für sicheren Transport', 'Dokumentation aller Produktionsparameter für Rückverfolgbarkeit']
      },
      {
        number: '3',
        title: 'Lieferung',
        desc: 'Schnelle und zuverlässige Lieferung nach Europa mit professionellen Spediteuren',
        details: ['Lieferzeit 4-10 Tage je nach Zielort und Produktkomplexität', 'Sichere Verpackung in spezialisierten Transportkisten', 'Real-time Tracking-Service für volle Transparenz', 'Versicherung gegen Transportschäden inklusive']
      },
      {
        number: '4',
        title: 'Montage',
        desc: 'Professionelle Montage durch erfahrene Fachleute vor Ort',
        details: ['Erfahrene Monteure mit jahrelanger Branchenerfahrung', 'Sauber und effizient ohne Staub oder Schmutz', 'Einbau in 1-2 Tagen je nach Projektgröße', 'Garantie auf Montage und Material für volle Zufriedenheit']
      }
    ],
    table: {
      headers: ['Schritt', 'Dauer', 'Kosten', 'Garantie'],
      rows: [
        ['Beratung', '1-2 Stunden', 'Kostenlos', 'Lebenslang'],
        ['Produktion', '3-5 Tage', 'Im Preis', '5 Jahre'],
        ['Lieferung', '4-10 Tage', 'Im Preis', 'Versicherung'],
        ['Montage', '1-2 Tage', 'Im Preis', '2 Jahre']
      ]
    }
  } : {
    title: 'İsviçre Plise Sineklik - Nasıl Çalışıyoruz',
    subtitle: 'Basit ve verimli',
    steps: [
      {
        number: '1',
        title: 'Danışmanlık',
        desc: 'Ücretsiz danışmanlık ve ölçü yerinde veya video görüşme ile',
        details: ['Hassas ölçü cihazları ile profesyonel pencere ölçüsü alma', 'Özel gereksinimleriniz için optimal kumaş seçimi', '20\'den fazla farklı seçenekten renk seçimi', 'Detaylı maliyet dökümü ile özel teklif hazırlama']
      },
      {
        number: '2',
        title: 'Üretim',
        desc: 'Türkiye\'deki modern üretim tesisimizde özel üretim',
        details: ['Ölçülerinize göre hassas bilgisayar kontrollü kesim', 'Tüm üretim boyunca birden fazla kalite kontrolü', 'Güvenli taşıma için profesyonel paketleme', 'Geri izlenebilirlik için tüm üretim parametrelerinin belgelenmesi']
      },
      {
        number: '3',
        title: 'Teslimat',
        desc: 'Profesyonel kargo şirketleri ile Avrupa\'ya hızlı ve güvenilir teslimat',
        details: ['Hedef yere ve ürün karmaşıklığına göre 4-10 gün teslimat süresi', 'Özel taşıma kutularında güvenli paketleme', 'Tam şeffaflık için gerçek zamanlı takip servisi', 'Taşıma hasarlarına karşı sigorta dahil']
      },
      {
        number: '4',
        title: 'Montaj',
        desc: 'Deneyimli uzmanlar tarafından yerinde profesyonel montaj',
        details: ['Yıllarca sektör deneyimine sahip deneyimli montajcılar', 'Toz veya kir olmadan temiz ve verimli', 'Proje büyüklüğüne göre 1-2 gün içinde kurulum', 'Tam memnuniyet için montaj ve malzeme garantisi']
      }
    ],
    table: {
      headers: ['Adım', 'Süre', 'Maliyet', 'Garanti'],
      rows: [
        ['Danışmanlık', '1-2 saat', 'Ücretsiz', 'Ömür boyu'],
        ['Üretim', '3-5 gün', 'Fiyata dahil', '5 yıl'],
        ['Teslimat', '4-10 gün', 'Fiyata dahil', 'Sigorta'],
        ['Montaj', '1-2 gün', 'Fiyata dahil', '2 yıl']
      ]
    }
  };

  return (
    <section className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">{content.title}</h2>
          <p className="text-xl text-secondary/80">{content.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {content.steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-2xl p-6 shadow-sm relative z-10">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-secondary mb-2">{step.title}</h3>
                <p className="text-secondary/80 mb-4">{step.desc}</p>
                <ul className="space-y-2">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-start gap-2 text-sm text-secondary/60">
                      <span className="text-primary">✓</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
              {index < 3 && (
                <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 z-20">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                    →
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-2xl font-bold text-secondary mb-6">
            {language === 'de' ? 'Zeitplan und Kosten' : 'Zaman Çizelgesi ve Maliyetler'}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl overflow-hidden shadow-sm">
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
      </div>
    </section>
  );
}
