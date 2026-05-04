'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function FAQ() {
  const { language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const content = language === 'de' ? {
    title: 'Plissee Fliegengitter Schweiz - Häufige Fragen',
    subtitle: 'Alles was Sie wissen müssen',
    faqs: [
      {
        question: 'Wie lange dauert die Lieferung?',
        answer: 'Die Lieferzeit beträgt 4-10 Tage nach Bestellung, je nach Zielort in Europa. Die Schweiz erhalten Sie Ihre Bestellung in der Regel innerhalb von 4-6 Tagen. Für andere europäische Länder variiert die Lieferzeit zwischen 5-10 Tagen, abhängig von der Entfernung und der lokalen Logistik. Wir arbeiten mit zuverlässigen Spediteuren zusammen, um sicherzustellen, dass Ihre Produkte sicher und pünktlich ankommen. Sie erhalten eine Tracking-Nummer, mit der Sie Ihre Lieferung jederzeit verfolgen können. Bei dringenden Bestellungen bieten wir auch Express-Lieferungen gegen Aufpreis an.'
      },
      {
        question: 'Bieten Sie professionelle Montage an?',
        answer: 'Ja, wir bieten professionelle Montage an. Unsere erfahrenen Monteure installieren Ihre Fliegengitter schnell, sauber und zuverlässig. Die Montage ist im Preis enthalten. Unsere Monteure sind zertifizierte Fachleute mit jahrelanger Erfahrung in der Installation von Insektenschutzsystemen. Sie kommen pünktlich zum vereinbarten Termin, arbeiten sauber und effizient, und hinterlassen keine Spuren. Die Montage dauert in der Regel 1-2 Tage, abhängig von der Größe des Projekts. Nach der Montage führen wir eine abschließende Kontrolle durch, um sicherzustellen, dass alles perfekt funktioniert und Sie zufrieden sind.'
      },
      {
        question: 'Welche Garantie bieten Sie?',
        answer: 'Wir bieten 5 Jahre Garantie auf alle unsere Produkte. Die Garantie umfasst Material- und Herstellungsfehler. Zusätzlich erhalten Sie 2 Jahre Garantie auf die Montage. Unsere Garantie ist umfassend und deckt alle Mängel ab, die auf Materialfehler oder Herstellungsfehler zurückzuführen sind. Im Garantiefall reparieren oder ersetzen wir das betroffene Produkt kostenlos. Wir stehen hinter der Qualität unserer Produkte und bieten eine der besten Garantien in der Branche. Für zusätzliche Sicherheit bieten wir auch optionale erweiterte Garantien gegen einen kleinen Aufpreis an.'
      },
      {
        question: 'Sind die Produkte CE-zertifiziert?',
        answer: 'Ja, alle unsere Produkte sind CE-zertifiziert und erfüllen die europäischen Normen. Zusätzlich sind sie ISO 9001 und TÜV geprüft. Die CE-Zertifizierung bestätigt, dass unsere Produkte alle geltenden europäischen Sicherheits-, Gesundheits- und Umweltschutzanforderungen erfüllen. Die ISO 9001-Zertifizierung belegt unser Qualitätsmanagementsystem, und die TÜV-Prüfung bestätigt die unabhängige Überprüfung unserer Produkte durch einen anerkannten Prüfdienst. Diese Zertifizierungen geben Ihnen die Sicherheit, dass Sie Produkte von höchster Qualität erhalten, die den strengsten europäischen Standards entsprechen.'
      },
      {
        question: 'Kann ich die Farben anpassen?',
        answer: 'Ja, wir bieten über 20 verschiedene Farboptionen an. Sie können die Farbe des Rahmens und des Gewebes nach Ihren Wünschen anpassen. Unsere Farbpalette umfasst neutrale Töne wie Weiß, Grau und Schwarz sowie wärmere Farben wie Beige, Braun und verschiedene Holzimitationen. Für das Gewebe bieten wir ebenfalls verschiedene Farben an, von transparent bis dunkel, um den Lichteinfall nach Ihren Wünschen zu steuern. Wir können auch Farbmuster zusenden, damit Sie die Farben in Ihrem Zuhause in verschiedenen Lichtverhältnissen prüfen können, bevor Sie sich entscheiden.'
      },
      {
        question: 'Wie pflege ich das Fliegengitter?',
        answer: 'Die Pflege ist sehr einfach. Reinigen Sie das Gewebe mit einem feuchten Tuch und mildem Reinigungsmittel. Der Rahmen kann mit einem weichen Tuch abgewischt werden. Verwenden Sie keine aggressiven Chemikalien oder Scheuermittel, da diese das Gewebe oder den Rahmen beschädigen könnten. Bei stärkerer Verschmutzung können Sie das Gewebe vorsichtig mit einer weichen Bürste und milder Seifenlösung reinigen. Lassen Sie das Fliegengitter danach vollständig an der Luft trocknen, bevor Sie es wieder schließen. Regelmäßige Reinigung alle paar Monate reicht aus, um Ihr Fliegengitter in einwandfreiem Zustand zu halten.'
      }
    ],
    table: {
      headers: ['Frage', 'Antwortzeit', 'Kosten'],
      rows: [
        ['Lieferzeit', '4-10 Tage', 'Im Preis'],
        ['Montage', '1-2 Tage', 'Im Preis'],
        ['Garantie', '5 Jahre', 'Kostenlos'],
        ['Beratung', '24h', 'Kostenlos']
      ]
    }
  } : {
    title: 'İsviçre Plise Sineklik - Sıkça Sorulan Sorular',
    subtitle: 'Bilmeniz gereken her şey',
    faqs: [
      {
        question: 'Teslimat ne kadar sürer?',
        answer: 'Teslimat süresi Avrupa\'daki hedef yere bağlı olarak siparişten sonra 4-10 gündür. İsviçre\'ye genellikle 4-6 gün içinde teslimat sağlarız. Diğer Avrupa ülkeleri için mesafeye ve yerel lojistiğe bağlı olarak teslimat süresi 5-10 gün arasında değişir. Ürünlerinizin güvenli ve zamanında ulaşmasını sağlamak için güvenilir kargo şirketleriyle çalışıyoruz. Teslimatınızı istediğiniz zaman takip edebileceğiniz bir takip numarası alırsınız. Acip siparişler için küçük bir ücret karşılığında express teslimat seçenekleri de sunuyoruz.'
      },
      {
        question: 'Profesyonel montaj sunuyor musunuz?',
        answer: 'Evet, profesyonel montaj sunuyoruz. Deneyimli montajcılarımız sinekliklerinizi hızlı, temiz ve güvenilir bir şekilde kurar. Montaj fiyata dahildir. Montajcılarımız böcek koruma sistemleri kurulumunda yılların deneyimine sahip sertifikalı uzmanlardır. Anlaşılan zamanda zamanında gelirler, temiz ve verimli çalışırlar ve iz bırakmazlar. Montaj genellikle projenin büyüklüğüne bağlı olarak 1-2 gün sürer. Kurulumdan sonra her şeyin mükemmel çalıştığından ve memnun olduğunuzdan emin olmak için nihai bir kontrol yaparız.'
      },
      {
        question: 'Ne tür garanti sunuyorsunuz?',
        answer: 'Tüm ürünlerimiz için 5 yıl garanti sunuyoruz. Garanti malzeme ve üretim hatalarını kapsar. Ayrıca montaj için 2 yıl garanti alırsınız. Garantimiz kapsamlıdır ve malzeme veya üretim hatalarından kaynaklanan tüm kusurları kapsar. Garanti durumunda etkilenen ürünü ücretsiz olarak tamir eder veya değiştiririz. Ürünlerimizin kalitesinin arkasında duruyoruz ve sektördeki en iyi garantilerden birini sunuyoruz. Ek güvenlik için küçük bir ücret karşılığında opsiyonel genişletilmiş garantiler de sunuyoruz.'
      },
      {
        question: 'Ürünler CE sertifikalı mı?',
        answer: 'Evet, tüm ürünlerimiz CE sertifikalıdır ve Avrupa normlarını karşılar. Ayrıca ISO 9001 ve TÜV onaylıdırlar. CE sertifikası ürünlerimizin geçerli tüm Avrupa güvenlik, sağlık ve çevre koruma gereksinimlerini karşıladığını teyit eder. ISO 9001 sertifikası kalite yönetim sistemimizi kanıtlar ve TÜV onayı ürünlerimizin tanınmış bir denetim hizmeti tarafından bağımsız olarak denetlendiğini doğrular. Bu sertifikalar, en sıkı Avrupa standartlarına uygun en yüksek kalitede ürünler aldığınızı size garanti eder.'
      },
      {
        question: 'Renkleri özellestirebilir miyim?',
        answer: 'Evet, 20\'den fazla farklı renk seçeneği sunuyoruz. Çerçeve ve kumaş rengini isteklerinize göre özelleştirebilirsiniz. Renk paletimiz beyaz, gri ve siyah gibi nötr tonlar ile bej, kahverengi ve çeşitli ahap taklitleri gibi daha sıcak renkleri içerir. Kumaş için de ışık girişini isteklerinize göre kontrol etmek için şeffaftan koyuya kadar çeşitli renkler sunuyoruz. Karar vermeden önce renkleri evinizde farklı ışık koşullarında test etmeniz için renk numuneleri de gönderebiliriz.'
      },
      {
        question: 'Sinekliği nasıl temizlerim?',
        answer: 'Bakım çok basittir. Kumaşı nemli bir bez ve hafif bir temizleyici ile temizleyin. Çerçeveyi yumuşak bir bezle silebilirsiniz. Kumaşı veya çerçeveyi zarar verebileceği için agresif kimyasallar veya aşındırıcı temizleyiciler kullanmayın. Daha güçlü kirlilik için kumaşı yumuşak bir fırça ve hafif sabun çözeltisi ile nazikçe temizleyebilirsiniz. Sinekliği tekrar kapatmadan tamamen havada kurumaya bırakın. Sinekliğinizi kusursuz durumda tutmak için her birkaç ayda bir düzenli temizlik yeterlidir.'
      }
    ],
    table: {
      headers: ['Soru', 'Cevap Süresi', 'Maliyet'],
      rows: [
        ['Teslimat', '4-10 gün', 'Fiyata dahil'],
        ['Montaj', '1-2 gün', 'Fiyata dahil'],
        ['Garanti', '5 yıl', 'Ücretsiz'],
        ['Danışmanlık', '24 saat', 'Ücretsiz']
      ]
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">{content.title}</h2>
          <p className="text-xl text-secondary/80">{content.subtitle}</p>
        </div>

        <div className="mb-16">
          <div className="space-y-4">
            {content.faqs.map((faq, index) => (
              <div key={index} className="bg-light rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between"
                >
                  <span className="font-semibold text-secondary">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-primary transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <p className="text-secondary/80">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-secondary mb-6">
            {language === 'de' ? 'Schnellübersicht' : 'Hızlı Özet'}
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
      </div>
    </section>
  );
}
