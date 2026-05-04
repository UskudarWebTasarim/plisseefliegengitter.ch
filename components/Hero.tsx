'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Hero() {
  const { language } = useLanguage();

  return (
    <section className="pt-16 bg-gradient-to-br from-white via-light to-primary/10 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold text-secondary leading-tight">
              {language === 'de' ? (
                <>
                  <span className="text-primary">Plissee Fliegengitter</span> Schweiz - Insektenschutz
                </>
              ) : (
                <>
                  <span className="text-primary">İsviçre Plise Sineklik</span> - Böcek Koruması
                </>
              )}
            </h1>
            
            <p className="text-xl text-secondary/80 leading-relaxed">
              {language === 'de'
                ? 'Premium Insektenschutzsysteme aus der Türkei für die Schweiz und ganz Europa. Hochwertige Qualität, professionelle Montage, faire Preise. Unsere Plissee Fliegengitter bieten 100% Schutz vor Mücken, Fliegen und anderen Insekten, während sie gleichzeitig die Luftzirkulation und den Lichteinfall in Ihren Räumen optimal erhalten. Jedes Produkt wird individuell nach Ihren Wünschen maßgefertigt und von unseren erfahrenen Monteuren vor Ort professionell installiert. Mit über 15 Jahren Erfahrung und zehntausenden zufriedenen Kunden sind wir Ihr vertrauensvoller Partner für hochwertigen Insektenschutz in der Schweiz und ganz Europa.'
                : 'Türkiye\'den İsviçre ve tüm Avrupa için premium böcek koruma sistemleri. Yüksek kalite, profesyonel montaj, adil fiyatlar. Plise sinekliklerimiz sivrisinek, sinek ve diğer böceklere karşı %100 koruma sağlarken, aynı zamanda mekanlarınızdaki hava sirkülasyonunu ve ışık girişini optimal şekilde korur. Her ürün taleplerinize göre özel olarak üretilir ve deneyimli montajcılarımız tarafından yerinde profesyonel olarak kurulur. 15 yıldan fazla deneyim ve on binlerce mutlu müşteri ile İsviçre ve tüm Avrupa\'da yüksek kaliteli böcek koruma için güvenilir ortağınızız.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/905403363873?text=Merhaba,%20teklif%20almak%20istiyorum"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-colors text-lg"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                {language === 'de' ? 'Angebot anfordern' : 'Teklif İste'}
              </a>
              
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary hover:bg-secondary/90 text-white font-semibold rounded-xl transition-colors text-lg"
              >
                {language === 'de' ? 'Produkte ansehen' : 'Ürünleri İncele'}
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">15+</div>
                <div className="text-sm text-secondary/60">
                  {language === 'de' ? 'Jahre Erfahrung' : 'Yıl Deneyim'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">10k+</div>
                <div className="text-sm text-secondary/60">
                  {language === 'de' ? 'Zufriedene Kunden' : 'Mutlu Müşteri'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">5</div>
                <div className="text-sm text-secondary/60">
                  {language === 'de' ? 'Jahre Garantie' : 'Yıl Garanti'}
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-primary/20 to-secondary/10 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-secondary">
                        {language === 'de' ? '100% Insektenschutz' : '%100 Böcek Koruması'}
                      </div>
                      <div className="text-sm text-secondary/60">
                        {language === 'de' ? 'Keine Mücken, Fliegen oder Wespen' : 'Sivrisinek, sinek veya arı yok'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-secondary">
                        {language === 'de' ? 'Schnelle Lieferung' : 'Hızlı Teslimat'}
                      </div>
                      <div className="text-sm text-secondary/60">
                        {language === 'de' ? '4-10 Tage nach Europa' : 'Avrupa\'ya 4-10 gün'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-secondary">
                        {language === 'de' ? '5 Jahre Garantie' : '5 Yıl Garanti'}
                      </div>
                      <div className="text-sm text-secondary/60">
                        {language === 'de' ? 'Auf alle Produkte' : 'Tüm ürünlere'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
