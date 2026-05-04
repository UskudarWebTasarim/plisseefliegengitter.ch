'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Applications() {
  const { language } = useLanguage();

  const content = language === 'de' ? {
    title: 'Plissee Fliegengitter Schweiz - Anwendungsbeispiele',
    subtitle: 'Vielseitige Einsatzmöglichkeiten',
    categories: [
      {
        title: 'Wohnhäuser',
        items: [
          'Schlafzimmerfenster für ruhige, insektenfreie Nächte ohne Kompromisse bei der Luftzirkulation',
          'Küchenfenster für hygienische Lebensmittelzubereitung ohne lästige Fliegen und Insekten',
          'Wohnzimmerfenster für gemütliche Abende mit frischer Luft und ungehindertem Ausblick',
          'Kinderzimmerfenster für sichere Umgebung für Ihre Kinder ohne giftige Insektenmittel'
        ]
      },
      {
        title: 'Gewerbeobjekte',
        items: [
          'Bürogebäude für produktive Arbeitsumgebung ohne ablenkende Insekten',
          'Restaurants für lebensmittelrechtliche Compliance und hygienische Arbeitsbedingungen',
          'Hotels für komfortable Aufenthalte ohne Insektenbelästigung und positive Gästebewertungen',
          'Krankenhäuser für sterile Umgebungen und Infektionsprävention durch Insektenschutz'
        ]
      },
      {
        title: 'Spezialanwendungen',
        items: [
          'Wintergärten für ganzjährige Nutzung ohne Insekten bei optimaler Lichtdurchlässigkeit',
          'Terrassen für entspannte Abende im Freien ohne Mückenstiche und andere Belästigungen',
          'Dachfenster für belüftete Dachgeschosse ohne Insekten bei maximalem Lichteinfall',
          'Kelleraussichtsfenster für trockene, insektenfreie Keller bei ausreichender Belüftung'
        ]
      },
      {
        title: 'Öffentliche Gebäude',
        items: [
          'Schulen für konzentriertes Lernen ohne ablenkende Insekten bei guter Belüftung',
          'Kindergärten für sichere Spielumgebung für Kinder ohne giftige Chemikalien',
          'Verwaltungsgebäude für professionelle Arbeitsumgebung ohne Insektenbelästigung',
          'Sportstätten für komfortables Training ohne Insekten bei optimaler Luftzirkulation'
        ]
      }
    ],
    benefits: [
      '100% Insektenschutz',
      'Erhaltung der Luftzirkulation',
      'Hohe Lichtdurchlässigkeit',
      'Einfache Bedienung',
      'Langlebige Materialien',
      'Professionelle Montage'
    ]
  } : {
    title: 'İsviçre Plise Sineklik - Uygulama Örnekleri',
    subtitle: 'Çeşitli kullanım alanları',
    categories: [
      {
        title: 'Konutlar',
        items: [
          'Hava sirkülasyonundan ödün vermeden böceksiz, huzurlu geceler için yatak odası pencereleri',
          'Sinek ve diğer böcek olmadan hijyenik gıda hazırlığı için mutfak pencereleri',
          'Taze hava ve engellenmeyen manzarayla konforlu akşamlar için salon pencereleri',
          'Zehirli böcek ilaçları olmadan çocuklarınız için güvenli ortam sağlayan çocuk odası pencereleri'
        ]
      },
      {
        title: 'Ticari Binalar',
        items: [
          'Böcek olmadan verimli çalışma ortamı için ofis binaları',
          'Gıda mevzuatlarına uyum ve hijyenik çalışma koşulları için restoranlar',
          'Böcek rahatsızlığı olmadan konforlu konaklamalar ve olumlu misafir değerlendirmeleri için oteller',
          'Böcek koruması ile enfeksiyon önleme ve steril ortamlar için hastaneler'
        ]
      },
      {
        title: 'Özel Uygulamalar',
        items: [
          'Optimal ışık geçirgenliği ile böcek olmadan yıl boyu kullanım için kış bahçeleri',
          'Sivrisinek ısırıkları ve diğer rahatsızlıklar olmadan dışarıda rahat akşamlar için teraslar',
          'Maksimum ışık girişi ile böcek olmadan havalandırılan çatı katları için çatı pencereleri',
          'Yeterli havalandırma ile böceklerden arınmış kuru bodrumlar için bodrum pencereleri'
        ]
      },
      {
        title: 'Kamusal Binalar',
        items: [
          'Böcek olmadan dikkat dağıtmadan öğrenme ve iyi havalandırma için okullar',
          'Zehirli kimyasallar olmadan çocuklar için güvenli oyun ortamı sağlayan anaokulları',
          'Böcek rahatsızlığı olmadan profesyonel çalışma ortamı sağlayan yönetim binaları',
          'Optimal hava sirkülasyonu ve böcek olmadan konforlu antrenmanlar için spor tesisleri'
        ]
      }
    ],
    benefits: [
      '%100 Böcek koruması',
      'Hava sirkülasyonunu korur',
      'Yüksek ışık geçirgenliği',
      'Kolay kullanım',
      'Dayanıklı malzemeler',
      'Profesyonel montaj'
    ]
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">{content.title}</h2>
          <p className="text-xl text-secondary/80">{content.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {content.categories.map((category, index) => (
            <div key={index} className="bg-light rounded-xl p-6">
              <h3 className="text-xl font-bold text-secondary mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span className="text-secondary/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-primary/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-secondary mb-6">
            {language === 'de' ? 'Vorteile auf einen Blick' : 'Bir Bakışta Avantajlar'}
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
