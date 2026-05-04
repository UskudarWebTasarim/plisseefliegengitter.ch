'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Trust() {
  const { language } = useLanguage();

  const content = language === 'de' ? {
    title: 'Plissee Fliegengitter Schweiz - Warum Vertrauen?',
    subtitle: 'Garantierte Qualität',
    certifications: [
      { name: 'CE-Zertifizierung', desc: 'Europäische Normen erfüllt' },
      { name: 'ISO 9001', desc: 'Qualitätsmanagement' },
      { name: 'TÜV Geprüft', desc: 'Unabhängige Prüfung' },
      { name: '5 Jahre Garantie', desc: 'Auf alle Produkte' }
    ],
    testimonials: [
      {
        name: 'Hans Müller',
        location: 'Zürich',
        text: 'Hervorragende Qualität und professionelle Montage. Sehr zufrieden! Wir haben für unser ganzes Haus Fliegengitter installieren lassen und sind absolut begeistert. Die Qualität ist erstklassig, die Montage wurde pünktlich und sauber durchgeführt, und das Ergebnis übertrifft unsere Erwartungen bei Weitem. Besonders beeindruckt hat uns die individuelle Beratung - sie haben uns genau das System empfohlen, das für unsere Bedürfnisse am besten geeignet war. Die Kommunikation war jederzeit professionell und freundlich. Wir würden dieses Unternehmen jederzeit wieder empfehlen und haben bereits mehreren Freunden davon erzählt.'
      },
      {
        name: 'Maria Schmidt',
        location: 'Basel',
        text: 'Schnelle Lieferung und ausgezeichneter Service. Empfehle ich weiter. Nachdem wir mehrere Angebote von verschiedenen Anbietern eingeholt hatten, haben wir uns für dieses Unternehmen entschieden - und das war die richtige Entscheidung. Nicht nur war der Preis wettbewerbsfähig, auch der Service war außergewöhnlich gut. Von der ersten Beratung bis zur endgültigen Installation lief alles reibungslos. Die Monteure waren pünktlich, höflich und sehr kompetent. Das Ergebnis ist perfekt, und wir genießen nun unsere Sommerabende auf der Terrasse ohne lästige Insekten. Ein rundum positives Erlebnis!'
      },
      {
        name: 'Thomas Weber',
        location: 'Genf',
        text: 'Die Plissee-Systeme sind perfekt für unsere Terrasse. Top! Wir haben lange nach einer Lösung gesucht, die unsere Terrasse vor Insekten schützt, ohne den Ausblick zu beeinträchtigen. Das Plissee-System ist die perfekte Antwort auf unsere Anforderungen. Es lässt sich bei Bedarf einfach öffnen und schließen, bietet aber auch im geschlossenen Zustand eine gute Sicht nach draußen. Die Qualität ist hervorragend, und die Montage wurde professionell durchgeführt. Wir sind sehr zufrieden mit dem Ergebnis und würden dieses Produkt und dieses Unternehmen jedem empfehlen, der eine hochwertige Insektenschutzlösung sucht.'
      }
    ],
    guarantees: [
      'Kostenlose Beratung',
      'Maßgefertigte Lösungen',
      'Professionelle Montage',
      '5 Jahre Garantie',
      'Kostenloser Austausch',
      '24/7 Support'
    ]
  } : {
    title: 'İsviçre Plise Sineklik - Neden Güvenin?',
    subtitle: 'Garantili kalite',
    certifications: [
      { name: 'CE Sertifikası', desc: 'Avrupa normlarına uygun' },
      { name: 'ISO 9001', desc: 'Kalite yönetimi' },
      { name: 'TÜV Onaylı', desc: 'Bağımsız denetim' },
      { name: '5 Yıl Garanti', desc: 'Tüm ürünlere' }
    ],
    testimonials: [
      {
        name: 'Ahmet Yılmaz',
        location: 'İstanbul',
        text: 'Mükemmel kalite ve profesyonel montaj. Çok memnunum! Evin tüm pencereleri için sineklik taktırdık ve kesinlikle hayran kaldık. Kalite birinci sınıf, montaj zamanında ve temiz bir şekilde yapıldı ve sonuç beklentilerimizi çok aşıyor. Özellikle bizi etkileyen şey kişisel danışmanlıktı - ihtiyaçlarımıza en uygun sistemi tam olarak önerdiler. İletişim her zaman profesyonel ve dostça oldu. Bu şirketi her zaman tavsiye ederiz ve zaten birkaç arkadaşımıza anlattık.'
      },
      {
        name: 'Ayşe Demir',
        location: 'Ankara',
        text: 'Hızlı teslimat ve harika hizmet. Tavsiye ederim. Birkaç farklı şirketten teklif aldıktan sonra bu şirketi seçtik - ve bu doğru karardı. Sadece fiyat rekabetçi değil, hizmet de olağanüstü iyiydi. İlk danışmanlıktan nihai kuruluma kadar her şey sorunsuz ilerledi. Montajcılar zamanında, kibar ve çok yetenekliydi. Sonuç mükemmel ve artık rahatsız edici böcek olmadan terasımızda yaz akşamlarının tadını çıkarıyoruz. Tamamen olumlu bir deneyim!'
      },
      {
        name: 'Mehmet Kaya',
        location: 'İzmir',
        text: 'Plise sistemler terasımız için mükemmel. Harika! Manzarayı engellemeden terasımızı böceklerden koruyan bir çözüm uzun süre aradık. Plise sistemi gereksinimlerimize mükemmel cevap. İhtiyaç duyulduğunda kolayca açılıp kapanabilir, ancak kapalı durumda bile dışarıya iyi bir görüş sağlar. Kalite mükemmel ve montaj profesyonel olarak yapıldı. Sonuçtan çok memnunuz ve yüksek kaliteli bir böcek koruma çözümü arayan herkese bu ürünü ve bu şirketi tavsiye ederiz.'
      }
    ],
    guarantees: [
      'Ücretsiz danışmanlık',
      'Özel ölçü çözümler',
      'Profesyonel montaj',
      '5 yıl garanti',
      'Ücretsiz değişim',
      '7/24 destek'
    ]
  };

  return (
    <section className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">{content.title}</h2>
          <p className="text-xl text-secondary/80">{content.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {content.certifications.map((cert, index) => (
            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-secondary mb-2">{cert.name}</h3>
              <p className="text-sm text-secondary/60">{cert.desc}</p>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-secondary mb-8">
            {language === 'de' ? 'Kundenbewertungen' : 'Müşteri Yorumları'}
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {content.testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-secondary/80 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-secondary">{testimonial.name}</div>
                  <div className="text-sm text-secondary/60">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-secondary mb-6">
            {language === 'de' ? 'Unsere Garantien' : 'Garantilerimiz'}
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {content.guarantees.map((guarantee, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                  ✓
                </div>
                <span className="text-secondary/80">{guarantee}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
