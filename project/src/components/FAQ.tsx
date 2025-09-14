import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Cât durează un serviciu de detailing complet?',
      answer: 'Durata depinde de serviciul ales. Un detailing exterior simplu durează 3-4 ore, în timp ce pachetul complet CORRECTION poate dura 6-8 ore. Te vom informa exact despre timpul necesar când programezi.',
    },
    {
      question: 'Oferiți serviciu mobil la domiciliu?',
      answer: 'Da! Oferim serviciu mobil în Suceava și împrejurimi. Venim echipați complet la locația ta pentru majoritatea serviciilor. Pentru anumite lucrări complexe, recomandăm să vii la sediul nostru.',
    },
    {
      question: 'Care e diferența între detailing și spălarea obișnuită?',
      answer: 'Detailing-ul implică curățare profundă, decontaminare, polish și protecție pentru toate suprafețele. Spre deosebire de spălarea clasică, detailing-ul restaurează și protejează mașina pe termen lung.',
    },
    {
      question: 'Ce tip de ceramic coating folosiți?',
      answer: 'Folosim produse CARLEXX certificate, care oferă protecție de 2-5 ani în funcție de pachetul ales. Ceramic coating-ul protejează împotriva UV, poluării și facilitează curățarea.',
    },
    {
      question: 'Cât costă serviciile voastre?',
      answer: 'Prețurile variază în funcție de serviciu și starea mașinii. Pachetul CORRECTION costă 1500 lei, iar serviciile individuale încep de la 150 lei. Oferim și reducere 10% pentru prima lucrare!',
    },
    {
      question: 'Oferiți garanție pentru serviciile efectuate?',
      answer: 'Da, oferim garanție de satisfacție 100%. Pentru ceramic coating oferim garanție de 6 luni până la 5 ani. Dacă nu ești mulțumit, refacem serviciul gratuit.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-dark-card to-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6">
            Întrebări <span className="text-primary">Frecvente</span>
          </h2>
          <p className="font-inter text-lg text-text-muted max-w-2xl mx-auto">
            Răspunsuri la cele mai comune întrebări despre serviciile noastre
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-dark-card rounded-2xl shadow-dark">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-primary/5 transition-colors duration-200 rounded-2xl"
                >
                  <h3 className="font-poppins font-semibold text-lg text-white pr-4">
                    {faq.question}
                  </h3>
                  <ChevronDown 
                    className={`w-5 h-5 text-primary transition-transform duration-200 flex-shrink-0 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="font-inter text-text-muted leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;