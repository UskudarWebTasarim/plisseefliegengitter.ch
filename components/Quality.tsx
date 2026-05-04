'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Quality() {
  const { language } = useLanguage();

  const content = language === 'de' ? {
    title: 'Plissee Fliegengitter Schweiz - Produktqualität',
    subtitle: 'Nur das Beste',
    materials: [
      {
        name: 'Gewebe',
        description: 'Hochwertiges Fibergewebe mit UV-Schutz, entwickelt für maximale Langlebigkeit und Leistung',
        features: ['Reißfest durch spezielle Webtechnik', 'UV-beständig für jahrelange Außenanwendung', 'Pflegeleicht mit einfachen Reinigungsmitteln', 'Atmungsaktiv für optimale Luftzirkulation']
      },
      {
        name: 'Rahmen',
        description: 'Aluminiumrahmen in verschiedenen Farben, korrosionsbeständig und langlebig',
        features: ['Rostfrei durch spezielle Oberflächenbehandlung', 'Leicht bei maximaler Stabilität', 'Stabil auch bei extremen Wetterbedingungen', 'Langlebig mit bis zu 15 Jahren Garantie']
      },
      {
        name: 'Beschläge',
        description: 'Edelstahlbeschläge für maximale Haltbarkeit und reibungslose Funktion',
        features: ['Korrosionsbeständig in allen Klimazonen', 'Leise und geräuschlos im Betrieb', 'Reibungsarm für sanfte Bewegungen', 'Robust für jahrelange zuverlässige Funktion']
      },
      {
        name: 'Dichtung',
        description: 'Silikondichtungen für perfekten Abschluss und maximale Dichtigkeit',
        features: ['Wasserdicht gegen Regen und Feuchtigkeit', 'Langlebig ohne Verformung oder Rissbildung', 'Flexibel für perfekte Anpassung', 'UV-beständig für Außenanwendung']
      }
    ],
    table: {
      headers: ['Material', 'Haltbarkeit', 'Wartung', 'Garantie'],
      rows: [
        ['Fibergewebe', '10+ Jahre', 'Einfach', '5 Jahre'],
        ['Aluminiumrahmen', '15+ Jahre', 'Minimal', '10 Jahre'],
        ['Edelstahl', '20+ Jahre', 'Keine', '15 Jahre'],
        ['Silikon', '8+ Jahre', 'Keine', '5 Jahre']
      ]
    },
    standards: [
      'CE-Zertifiziert',
      'ISO 9001',
      'TÜV Geprüft',
      'EU-Normen'
    ]
  } : {
    title: 'İsviçre Plise Sineklik - Ürün Kalitesi',
    subtitle: 'Sadece en iyi',
    materials: [
      {
        name: 'Kumaş',
        description: 'UV korumalı yüksek kaliteli fiberglas kumaş, maksimum dayanıklılık ve performans için geliştirildi',
        features: ['Özel dokuma tekniği ile yırtılmaz', 'Yıllarca dış kullanım için UV dayanıklı', 'Basit temizleyicilerle bakım kolay', 'Optimal hava sirkülasyonu için nefes alabilir']
      },
      {
        name: 'Çerçeve',
        description: 'Çeşitli renklerde alüminyum çerçeve, korozyona dayanıklı ve uzun ömürlü',
        features: ['Özel yüzey işlemesi ile paslanmaz', 'Maksimum stabilitede hafif', 'Aşırı hava koşullarında stabil', '15 yıla kadar garanti ile uzun ömürlü']
      },
      {
        name: 'Aksam',
        description: 'Maksimum dayanıklılık ve pürüzsüz işlev için paslanmaz çelik aksam',
        features: ['Tüm iklim bölgelerinde korozyon dayanıklı', 'Operasyonda sessiz ve gürültüsüz', 'Yumuşak hareketler için sürtünmesiz', 'Yıllarca güvenilir işlev için sağlam']
      },
      {
        name: 'Conta',
        description: 'Mükemmel kapanış ve maksimum sızdırmazlık için silikon conta',
        features: ['Yağmur ve nem karşıya su geçirmez', 'Deformasyon veya çatlama olmadan uzun ömürlü', 'Mükemmel uyum için esnek', 'Dış kullanım için UV dayanıklı']
      }
    ],
    table: {
      headers: ['Malzeme', 'Dayanıklılık', 'Bakım', 'Garanti'],
      rows: [
        ['Fiberglas kumaş', '10+ yıl', 'Kolay', '5 yıl'],
        ['Alüminyum çerçeve', '15+ yıl', 'Minimum', '10 yıl'],
        ['Paslanmaz çelik', '20+ yıl', 'Yok', '15 yıl'],
        ['Silikon', '8+ yıl', 'Yok', '5 yıl']
      ]
    },
    standards: [
      'CE Sertifikalı',
      'ISO 9001',
      'TÜV Onaylı',
      'AB Normları'
    ]
  };

  return (
    <section className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">{content.title}</h2>
          <p className="text-xl text-secondary/80">{content.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {content.materials.map((material, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-secondary mb-2">{material.name}</h3>
              <p className="text-secondary/80 mb-4">{material.description}</p>
              <ul className="space-y-2">
                {material.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span className="text-secondary/60">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-secondary mb-6">Technische Daten</h3>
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

        <div className="bg-primary/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-secondary mb-6">
            {language === 'de' ? 'Zertifizierungen & Standards' : 'Sertifikalar ve Standartlar'}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {content.standards.map((standard, index) => (
              <div key={index} className="bg-white rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary mb-1">{standard}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
