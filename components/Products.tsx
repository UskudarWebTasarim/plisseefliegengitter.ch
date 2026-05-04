'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Products() {
  const { language } = useLanguage();

  const products = language === 'de' ? [
    {
      name: 'Insektenschutz',
      description: 'Einfacher und effektiver Insektenschutz für alle Fensterarten. Langlebiges Gewebe, einfache Montage. Unsere Standard-Insektenschutz-Systeme bieten zuverlässigen Schutz vor Mücken, Fliegen und anderen Insekten für jede Art von Fenster. Das hochwertige Fibergewebe ist reißfest, UV-beständig und pflegeleicht. Das System wird präzise nach Ihren Fenstermaßen gefertigt und lässt sich kinderleicht installieren. Ideal für Wohnräume, Schlafzimmer, Küchen und alle Bereiche, wo Sie frische Luft ohne Insekten genießen möchten.',
      icon: '🪟'
    },
    {
      name: 'Plissee Fliegengitter',
      description: 'Plissiertes Gewebe mit flexibler Öffnung und Schließung. Ideal für täglichen Gebrauch. Das Plissee-System bietet maximale Flexibilität durch seine plissierte Struktur, die sich bei Bedarf öffnen und schließen lässt. So können Sie jederzeit zwischen vollem Insektenschutz und freier Sicht wählen. Das Gewebe ist besonders langlebig und behält auch nach jahrelanger Nutzung seine Form und Funktion. Perfekt für Fenster, die regelmäßig geöffnet und geschlossen werden, sowie für Balkontüren und Terrassentüren.',
      icon: '📐'
    },
    {
      name: 'Plissee-Perde',
      description: 'Ästhetische Plissee-Systeme mit verschiedenen Farben und Mustern. Perfekter Lichtschutz. Unsere Plissee-Perden kombinieren funktionellen Insektenschutz mit eleganter Ästhetik. Mit über 20 verschiedenen Farboptionen und Mustern können Sie das System perfekt an Ihre Inneneinrichtung anpassen. Die plissierte Struktur bietet nicht nur Insektenschutz, sondern auch effektiven Lichtschutz und verbessert die Raumakustik. Ideal für Wohnräume, Büros und alle Bereiche, wo Design und Funktion gleichermaßen wichtig sind.',
      icon: '🎨'
    },
    {
      name: 'Jalousien',
      description: 'Klassische Jalousien mit Lamellensteuerung. Einfache Reinigung, langlebig. Jalousien-Systeme bieten klassische Eleganz mit moderner Funktionalität. Die Lamellen lassen sich präzise steuern, um den Lichteinfall nach Ihren Wünschen zu regulieren und gleichzeitig Insektenschutz zu bieten. Das System ist besonders pflegeleicht und lässt sich mit einem feuchten Tuch einfach reinigen. Die langlebigen Materialien garantieren jahrelange zuverlässige Funktion ohne Wartungsaufwand.',
      icon: '🔲'
    },
    {
      name: 'Wabenstruktur',
      description: 'Wabenstruktur für verbesserte Isolierung. Energieeffizient und modern. Die Honeycomb-Struktur bietet nicht nur exzellenten Insektenschutz, sondern verbessert auch die thermische Isolierung Ihrer Fenster. Die Wabenstruktur fängt Luft ein und reduziert so den Wärmeverlust im Winter und die Wärmeaufnahme im Sommer. Das Ergebnis: niedrigere Energiekosten und ein angenehmes Raumklima das ganze Jahr über. Modernes Design trifft auf Energieeffizienz.',
      icon: '🔷'
    },
    {
      name: 'Doppelgewebe',
      description: 'Zwei Gewebeschichten für bessere Lichtkontrolle. Elegant und funktional. Doppelgewebe-Systeme kombinieren zwei verschiedene Gewebeschichten, die unabhängig voneinander gesteuert werden können. So haben Sie maximale Kontrolle über Lichteinfall und Privatsphäre. Die äußere Schicht bietet robusten Insektenschutz, während die innere Schicht für Lichtdiffusion und Sichtschutz sorgt. Perfekt für Räume, wo flexible Lichtsteuerung wichtig ist.',
      icon: '📊'
    },
    {
      name: 'Reißverschluss-System',
      description: 'Reißverschluss-System für perfekten Halt. Windfest und stabil. Das Reißverschluss-System nutzt ein innovatives Reißverschluss-Mechanismus, der das Gewebe fest im Rahmen hält und auch bei starkem Wind nicht ausleckt. Das System ist besonders windfest und stabil, ideal für windige Standorte und große Fensterflächen. Der Reißverschluss-Mechanismus ist langlebig, verschleißfrei und garantiert jahrelange zuverlässige Funktion auch unter extremen Bedingungen.',
      icon: '⚡'
    }
  ] : [
    {
      name: 'Sineklik',
      description: 'Tüm pencere türleri için basit ve etkili böcek koruma. Dayanıklı kumaş, kolay montaj. Standart Sineklik sistemlerimiz her türlü pencere için sivrisinek, sinek ve diğer böceklere karşı güvenilir koruma sağlar. Yüksek kaliteli fiberglas kumaş yırtılmaz, UV dayanıklı ve bakım kolaydır. Sistem pencere ölçülerinize hassas bir şekilde üretilir ve çocuk oyuncağı kadar kolay kurulur. Taze hava böceksiz keyfi için yaşam alanları, yatak odaları, mutfaklar ve tüm alanlar için idealdir.',
      icon: '🪟'
    },
    {
      name: 'Plise Sineklik',
      description: 'Esnek açılıp kapanma özelliği olan pileli kumaş. Günlük kullanım için ideal. Plise sistemi pileli yapısı sayesinde maksimum esneklik sunar ve ihtiyaç duyulduğunda açılıp kapanabilir. Böylece tam böcek koruması ile açık görünüm arasında istediğiniz zaman seçim yapabilirsiniz. Kumaş özellikle dayanıklıdır ve yıllarca kullanımdan sonra bile şeklini ve işlevini korur. Düzenli açılıp kapanan pencereler, balkon kapıları ve teras kapıları için mükemmeldir.',
      icon: '📐'
    },
    {
      name: 'Plise Perde',
      description: 'Çeşitli renk ve desenlerde estetik plise sistemler. Mükemmel ışık koruması. Plise perdelerimiz işlevsel böcek korumayı zarif estetikle birleştirir. 20\'den fazla farklı renk ve desen seçeneği ile sistemi iç dekorasyonunuza mükemmel şekilde uyarlabilirsiniz. Pileli yapı sadece böcek koruması değil, aynı zamanda etkili ışık koruması ve oda akustik iyileştirmesi de sağlar. Tasarım ve işlevin eşit derecede önemli olduğu yaşam alanları, ofisler ve tüm alanlar için idealdir.',
      icon: '🎨'
    },
    {
      name: 'Jaluzi Perde',
      description: 'Lamella kontrolü ile klasik jaluziler. Kolay temizlik, uzun ömürlü. Jaluzi sistemleri klasik zarafeti modern işlevsellikle birleştirir. Lamellalar ışık girişini isteklerinize göre hassas bir şekilde kontrol etmenizi ve aynı zamanda böcek koruması sağlamanızı sağlar. Sistem özellikle bakım kolaydır ve nemli bir bezle kolayca temizlenebilir. Uzun ömürlü malzemeler bakım gerektirmeden yıllarca güvenilir işlev garantiler.',
      icon: '🔲'
    },
    {
      name: 'Honeycomb Perde',
      description: 'Geliştirilmiş yalıtım için petek yapısı. Enerji verimli ve modern. Honeycomb yapısı sadece mükemmel böcek koruması değil, aynı zamanda pencerelerinizin termal yalıtımını da iyileştirir. Petek yapısı havayı yakalar ve kışın ısı kaybını, yazın ısı alımını azaltır. Sonuç: daha düşük enerji maliyetleri ve yıl boyunca konforlu oda iklimi. Modern tasarım enerji verimliliğiyle buluşuyor.',
      icon: '🔷'
    },
    {
      name: 'Düet Perde',
      description: 'Daha iyi ışık kontrolü için iki kat kumaş. Zarif ve işlevsel. Düet sistemleri bağımsız olarak kontrol edilebilen iki farklı kumaş katmanını birleştirir. Böylece ışık girişi ve mahremiyet üzerinde maksimum kontrol sahibi olursunuz. Dış katman sağlam böcek koruması sağlarken, iç katman ışık difüzyonu ve görüş koruması sağlar. Esnek ışık kontrolünün önemli olduğu odalar için mükemmeldir.',
      icon: '📊'
    },
    {
      name: 'Zip Perde',
      description: 'Mükemmel tutuş için fermuar sistemi. Rüzgar dayanıklı ve stabil. Zip sistemi kumaşı çerçevede sağlam tutan ve güçlü rüzgarda bile açılmayan yenilikçi bir fermuar mekanizması kullanır. Sistem özellikle rüzgar dayanıklı ve stabil, rüzgarlı bölgeler ve büyük pencere alanları için idealdir. Fermuar mekanizması uzun ömürlü, aşınmaya dayanıklı ve aşırı koşullarda bile yıllarca güvenilir işlev garantiler.',
      icon: '⚡'
    }
  ];

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">
            {language === 'de' ? 'Plissee Fliegengitter Schweiz - Unsere Produkte' : 'İsviçre Plise Sineklik - Ürünlerimiz'}
          </h2>
          <p className="text-xl text-secondary/80 max-w-2xl mx-auto">
            {language === 'de' 
              ? 'Hochwertige Insektenschutzlösungen für die Schweiz' 
              : 'İsviçre için yüksek kaliteli böcek koruma çözümleri'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-light rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div 
                className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-primary/30 transition-colors"
                role="img"
                aria-label={language === 'de' ? `Produkt Icon: ${product.name}` : `Ürün İkonu: ${product.name}`}
              >
                {product.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                {product.name}
              </h3>
              
              <p className="text-secondary/80 leading-relaxed">
                {product.description}
              </p>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <a
                  href="https://wa.me/905403363873?text=Merhaba,%20{product.name}%20hakkında%20bilgi%20almak%20istiyorum"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors"
                >
                  {language === 'de' ? 'Mehr erfahren →' : 'Daha fazla →'}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
