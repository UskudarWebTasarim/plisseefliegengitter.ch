'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Experience() {
  const { language } = useLanguage();

  const content = language === 'de' ? {
    title: 'Plissee Fliegengitter Schweiz - Unsere Erfahrung',
    subtitle: 'Jahre der Expertise im Insektenschutz',
    milestones: [
      { year: '2010', title: 'Gründung', desc: 'Start der Produktion in der Türkei mit einem kleinen Team und einer Vision, hochwertige Insektenschutzsysteme für den europäischen Markt zu entwickeln. Die ersten Jahre waren der Aufbau von Fertigungsprozessen, die Entwicklung von Qualitätsstandards und der Aufbau von Partnerschaften mit lokalen Lieferanten gewidmet.' },
      { year: '2015', title: 'Europäische Expansion', desc: 'Erste Lieferungen nach Deutschland und Österreich markierten den Beginn unserer internationalen Expansion. Wir erweiterten unsere Produktionskapazitäten, investierten in neue Maschinen und bauten ein professionelles Vertriebsteam auf, das den europäischen Markt besser bedienen konnte.' },
      { year: '2018', title: 'Schweiz-Markt', desc: 'Markteintritt in die Schweiz mit der Eröffnung unseres ersten europäischen Büros in Zürich. Dies ermöglichte uns, direkteren Kontakt zu Schweizer Kunden zu knüpfen und unseren Service auf die spezifischen Bedürfnisse des Schweizer Marktes anzupassen.' },
      { year: '2023', title: 'Premium-Systeme', desc: 'Einführung von Plissee-Systemen und anderen innovativen Produkten, die uns von der Konkurrenz abhoben. Investitionen in Forschung und Entwicklung führten zu patentierten Technologien und einzigartigen Lösungen für anspruchsvolle Kundenanforderungen.' },
      { year: '2025', title: 'Pan-Europäisch', desc: 'Lieferungen in alle EU-Länder und Etablierung als führender Anbieter für hochwertige Insektenschutzsysteme in Europa. Heute arbeiten wir mit über 50 Partnern in 15 verschiedenen Ländern zusammen und haben zehntausende zufriedene Kunden.' }
    ],
    expertise: [
      {
        title: 'Fenster-Insektenschutz',
        items: [
          'Maßgefertigte Lösungen',
          'Verschiedene Gewebearten',
          'Professionelle Montage',
          'Langlebige Materialien'
        ]
      },
      {
        title: 'Tür-Insektenschutz',
        items: [
          'Pendeltüren-Systeme',
          'Schiebetüren-Lösungen',
          'Automatische Schließmechanismen',
          'Kindersicherheitsverschlüsse'
        ]
      },
      {
        title: 'Terrassen-Insektenschutz',
        items: [
          'Großformat-Systeme',
          'Wetterbeständigkeit',
          'Einfache Reinigung',
          'Modulare Konstruktion'
        ]
      }
    ]
  } : {
    title: 'İsviçre Plise Sineklik - Deneyimimiz',
    subtitle: 'Böcek koruma alanında yılların uzmanlığı',
    milestones: [
      { year: '2010', title: 'Kuruluş', desc: 'Türkiye\'de üretimin başlaması küçük bir ekiple ve Avrupa pazarı için yüksek kaliteli böcek koruma sistemleri geliştirme vizyonu ile. İlk yıllar üretim süreçlerinin oluşturulması, kalite standartlarının geliştirilmesi ve yerel tedarikçilerle ortaklıkların kurulmasına adandı.' },
      { year: '2015', title: 'Avrupa Genişlemesi', desc: 'Almanya ve Avusturya\'ya ilk teslimatlar uluslararası genişlememizin başlangıcını işaret etti. Üretim kapasitemizi genişlettik, yeni makinelere yatırım yaptık ve Avrupa pazarını daha iyi hizmet verebilecek profesyonel bir satış ekibi kurduk.' },
      { year: '2018', title: 'İsviçre Pazarı', desc: 'İsviçre pazarına giriş ve Zürih\'te ilk Avrupa ofisimizin açılması. Bu, İsviçre müşterileriyle doğrudan temas kurmamızı ve hizmetimizi İsviçre pazarının özel ihtiyaçlarına uyarlamamızı sağladı.' },
      { year: '2023', title: 'Premium Sistemler', desc: 'Plise sistemleri ve diğer yenilikçi ürünlerin tanıtımı, bizi rekabetten ayırdı. Ar-Ge yatırımları patentli teknolojilere ve zorlu müşteri gereksinimleri için benzersiz çözümlere yol açtı.' },
      { year: '2025', title: 'Pan-Avrupa', desc: 'Tüm AB ülkelerine teslimatlar ve Avrupa\'da yüksek kaliteli böcek koruma sistemlerinin önde gelen sağlayıcısı olarak kurulma. Bugün 15 farklı ülkede 50\'den fazla ortakla çalışıyoruz ve on binlerce mutlu müşteriye sahibiz.' }
    ],
    expertise: [
      {
        title: 'Pencere Böcek Koruması',
        items: [
          'Özel ölçü çözümler',
          'Çeşitli kumaş türleri',
          'Profesyonel montaj',
          'Dayanıklı malzemeler'
        ]
      },
      {
        title: 'Kapı Böcek Koruması',
        items: [
          'Sallanan kapı sistemleri',
          'Kayan kapı çözümleri',
          'Otomatik kapanma mekanizmaları',
          'Çocuk güvenliği kilitleri'
        ]
      },
      {
        title: 'Teras Böcek Koruması',
        items: [
          'Büyük format sistemler',
          'Hava dayanıklılığı',
          'Kolay temizlik',
          'Modüler yapı'
        ]
      }
    ]
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">{content.title}</h2>
          <p className="text-xl text-secondary/80">{content.subtitle}</p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-secondary mb-8">Unsere Meilensteine</h3>
          <div className="grid md:grid-cols-5 gap-4">
            {content.milestones.map((milestone, index) => (
              <div key={index} className="bg-light rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">{milestone.year}</div>
                <div className="font-semibold text-secondary mb-2">{milestone.title}</div>
                <div className="text-sm text-secondary/60">{milestone.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-secondary mb-8">
            {language === 'de' ? 'Unsere Expertise' : 'Uzmanlığımız'}
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {content.expertise.map((area, index) => (
              <div key={index} className="bg-light rounded-xl p-6">
                <h4 className="text-xl font-bold text-secondary mb-4">{area.title}</h4>
                <ul className="space-y-3">
                  {area.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2">
                      <span className="text-primary mt-1">✓</span>
                      <span className="text-secondary/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
