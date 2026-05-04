'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function CTA() {
  const { language } = useLanguage();

  const content = language === 'de' ? {
    title: 'Plissee Fliegengitter Schweiz - Bereit für Premium Insektenschutz?',
    subtitle: 'Kontaktieren Sie uns jetzt für eine kostenlose Beratung und entdecken Sie, wie wir Ihr Zuhause oder Ihr Geschäft vor Insekten schützen können. Unsere erfahrenen Berater stehen Ihnen zur Verfügung, um Ihre spezifischen Anforderungen zu verstehen und Ihnen die perfekte Lösung für Ihre Situation zu empfehlen. Wir bieten kostenlose Beratung vor Ort oder per Videoanruf an, ganz nach Ihren Wünschen und Zeitplan.',
    benefits: [
      'Kostenlose Beratung vor Ort oder per Videoanruf mit unseren erfahrenen Spezialisten',
      'Maßgefertigte Lösungen, die perfekt auf Ihre spezifischen Anforderungen zugeschnitten sind',
      'Professionelle Montage durch zertifizierte Fachleute mit jahrelanger Erfahrung',
      '5 Jahre umfassende Garantie auf alle Produkte für Ihre peace of mind',
      'Schnelle Lieferung in 4-10 Tagen nach Europa mit real-time Tracking',
      '24/7 Kundensupport für alle Fragen und Anliegen, jederzeit verfügbar'
    ],
    cta: 'Kostenlose Beratung anfordern'
  } : {
    title: 'İsviçre Plise Sineklik - Premium Böcek Korumaya Hazır mısınız?',
    subtitle: 'Hemen iletişime geçin ücretsiz danışmanlık için ve evinizi veya iş yerinizi böceklerden nasıl koruyabileceğimizi keşfedin. Deneyimli danışmanlarımız özel gereksinimlerinizi anlamak ve durumunuz için mükemmel çözümü önermek için hizmetinizdedir. İsteklerinize ve zaman planınıza göre yerinde veya video görüşme ile ücretsiz danışmanlık sunuyoruz.',
    benefits: [
      'Deneyimli uzmanlarımızla yerinde veya video görüşme ile ücretsiz danışmanlık',
      'Özel gereksinimlerinize mükemmel şekilde uyarlanmış özel ölçü çözümler',
      'Yılların deneyimine sahip sertifikalı uzmanlar tarafından profesyonel montaj',
      'Huzurunuz için tüm ürünlere 5 yıl kapsamlı garanti',
      'Gerçek zamanlı takip ile Avrupa\'ya 4-10 gün içinde hızlı teslimat',
      'Tüm sorularınız ve endişeleriniz için her zaman erişilebilir 7/24 müşteri desteği'
    ],
    cta: 'Ücretsiz Danışmanlık İste'
  };

  return (
    <section className="py-20 bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">{content.title}</h2>
          <p className="text-xl text-white/80">{content.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {content.benefits.map((benefit, index) => (
            <div key={index} className="bg-white/10 rounded-xl p-6 text-center">
              <div className="text-3xl text-primary mb-2">✓</div>
              <span className="text-white">{benefit}</span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={language === 'de' ? 'https://wa.me/905403363873?text=Merhaba,%20kostenlose%20Beratung%20anfordern' : 'https://wa.me/905403363873?text=Merhaba,%20ucretsiz%20danismanlik%20istiyorum'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-colors text-lg"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            {content.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
