'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function BrandValue() {
  const { language } = useLanguage();

  const content = language === 'de' ? {
    title: 'Plissee Fliegengitter Schweiz - Warum Wir?',
    subtitle: 'Exzellenz in jedem Detail',
    intro: [
      'Unsere <strong>Plissee Fliegengitter</strong> verkörpern höchste Qualität und Präzision. Jedes einzelne Produkt wird in unserer modernen Fertigungsanlage in der Türkei nach strengen europäischen Qualitätsstandards hergestellt. Wir verwenden nur hochwertigste Materialien wie langlebige Fibergewebe, korrosionsbeständige Aluminiumrahmen und verschleißfreie Edelstahlbeschläge. Jedes Produkt durchläuft mehrere Qualitätskontrollen, bevor es unsere Anlage verlässt, um sicherzustellen, dass es unseren hohen Anforderungen entspricht.',
      'Wir garantieren <em>perfekte Passform</em> für jedes Fenster, egal ob Standardfenster, Dachfenster, Wintergarten oder Sonderformate. Unsere erfahrenen Monteure nehmen die Maße professionell vor Ort auf und installieren die Systeme mit millimetergenauer Präzision. So erhalten Sie nicht nur optimalen Insektenschutz, sondern auch eine ästhetisch ansprechende Lösung, die perfekt in Ihr Zuhause integriert.',
      'Montage inklusive - professionell und schnell. Unsere Montage-Teams bestehen aus erfahrenen Fachleuten, die jahrelange Erfahrung in der Installation von Insektenschutzsystemen haben. Sie arbeiten sauber, zuverlässig und effizient, sodass Ihre neuen Fliegengitter in der Regel innerhalb von 1-2 Tagen vollständig installiert sind. Die Montage ist im Preis inklusive, ohne versteckte Kosten oder Überraschungen.',
      'Mit über 15 Jahren Erfahrung und zehntausenden zufriedenen Kunden in der Schweiz und ganz Europa haben wir uns als führender Anbieter für hochwertige Insektenschutzsysteme etabliert. Unsere Kunden schätzen besonders unsere Zuverlässigkeit, unsere fairen Preise und unseren exzellenten Kundenservice. Wir sind stolz darauf, dass viele unserer Kunden uns durch Weiterempfehlungen zu neuen Kunden bringen.'
    ],
    features: [
      { icon: '✓', title: 'Premium Qualität', desc: 'Langlebige Materialien' },
      { icon: '✓', title: 'Professionelle Montage', desc: 'Erfahrene Monteure' },
      { icon: '✓', title: 'Schnelle Lieferung', desc: '4-10 Tage nach Europa' },
      { icon: '✓', title: '5 Jahre Garantie', desc: 'Auf alle Produkte' }
    ],
    table: {
      headers: ['Eigenschaft', 'Vorteil', 'Details'],
      rows: [
        ['Gewebequalität', 'Langlebigkeit', 'UV-beständig, reißfest'],
        ['Rahmenmaterial', 'Stabilität', 'Aluminium, rostfrei'],
        ['Beschläge', 'Funktionalität', 'Edelstahl, verschleißfrei'],
        ['Farben', 'Ästhetik', '20+ Farboptionen verfügbar']
      ]
    },
    stats: [
      { value: '15+', label: 'Jahre Erfahrung' },
      { value: '10k+', label: 'Zufriedene Kunden' },
      { value: '5', label: 'Jahre Garantie' },
      { value: '100%', label: 'Zufriedenheit' }
    ]
  } : {
    title: 'İsviçre Plise Sineklik - Neden Biz?',
    subtitle: 'Her detayda mükemmellik',
    intro: [
      '<strong>Plise Sineklik</strong> ürünlerimiz en yüksek kalite ve hassasiyeti temsil eder. Her ürün, Türkiye\'deki modern üretim tesisimizde sıkı Avrupa kalite standartlarına göre üretilir. Sadece uzun ömürlü fiberglas kumaşlar, korozyona dayanıklı alüminyum çerçeveler ve aşınmaya dayanıklı paslanmaz çelik aksamlar gibi en kaliteli malzemeleri kullanırız. Her ürün tesisimizden çıkmadan önce birden fazla kalite kontrolünden geçer, böylece yüksek standartlarımıza uygun olduğundan emin oluruz.',
      'Her pencere için <em>mükemmel uyum</em> garantisi veriyoruz, ister standart pencere, ister çatı penceresi, kış bahçesi veya özel formatlar olsun. Deneyimli montajcılarımız ölçüleri yerinde profesyonel olarak alır ve sistemleri milimetrik hassasiyetle kurar. Böylece sadece optimal böcek koruması değil, aynı zamanda evinize mükemmel şekilde entegre olan estetik açıdan çekici bir çözüm de elde edersiniz.',
      'Montaj dahil - profesyonel ve hızlı. Montaj ekiplerimiz böcek koruma sistemlerinin kurulumunda yılların deneyimine sahip deneyimli uzmanlardan oluşur. Temiz, güvenilir ve verimli çalışırlar, böylece yeni sineklikleriniz genellikle 1-2 gün içinde tamamen kurulur. Montaj fiyata dahildir, gizli maliyetler veya sürprizler yoktur.',
      'İsviçre ve tüm Avrupa\'da 15 yıldan fazla deneyim ve on binlerce mutlu müşteri ile yüksek kaliteli böcek koruma sistemlerinin önde gelen sağlayıcısı olarak kendimizi kanıtladık. Müşterilerimiz özellikle güvenilirliğimizi, adil fiyatlarımızı ve mükemmel müşteri hizmetlerimizi takdir eder. Birçok müşterimizin bizi tavsiye ederek yeni müşterilere getirmesinden gurur duyuyoruz.'
    ],
    features: [
      { icon: '✓', title: 'Premium Kalite', desc: 'Dayanıklı malzemeler' },
      { icon: '✓', title: 'Profesyonel Montaj', desc: 'Deneyimli montajcılar' },
      { icon: '✓', title: 'Hızlı Teslimat', desc: 'Avrupa\'ya 4-10 gün' },
      { icon: '✓', title: '5 Yıl Garanti', desc: 'Tüm ürünlere' }
    ],
    table: {
      headers: ['Özellik', 'Avantaj', 'Detaylar'],
      rows: [
        ['Kumaş kalitesi', 'Uzun ömür', 'UV dayanıklı, yırtılmaz'],
        ['Çerçeve malzemesi', 'Stabilite', 'Alüminyum, paslanmaz'],
        ['Aksamlar', 'İşlevsellik', 'Paslanmaz çelik, aşınmaya dayanıklı'],
        ['Renkler', 'Estetik', '20+ renk seçeneği mevcut']
      ]
    },
    stats: [
      { value: '15+', label: 'Yıl Deneyim' },
      { value: '10k+', label: 'Mutlu Müşteri' },
      { value: '5', label: 'Yıl Garanti' },
      { value: '%100', label: 'Memnuniyet' }
    ]
  };

  return (
    <section className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">{content.title}</h2>
          <p className="text-xl text-secondary/80">{content.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-secondary mb-6">Unsere Vorteile</h3>
            <ul className="space-y-4">
              {content.intro.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-primary text-xl mt-1">•</span>
                  <p className="text-secondary/80 leading-relaxed" dangerouslySetInnerHTML={{ __html: item }} />
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {content.features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="text-3xl text-primary mb-3">{feature.icon}</div>
                <h4 className="font-bold text-secondary mb-2">{feature.title}</h4>
                <p className="text-sm text-secondary/60">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-secondary mb-6">
            {language === 'de' ? 'Technische Details' : 'Teknik Detaylar'}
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

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {content.stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-secondary/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
