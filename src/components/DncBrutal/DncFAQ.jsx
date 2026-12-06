import React, { useState } from 'react';

export const DncFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: 'What is .NET Conf 2026 Amravati?',
      a: ".NET Conf 2026 Amravati is Central India's flagship Microsoft developer summit. While rooted in modern .NET 11, the conference covers the entire modern engineering stack: Generative AI & Autonomous Agents (Semantic Kernel, Azure OpenAI), GitHub Copilot, DevOps & CI/CD pipelines, and Microsoft Azure Cloud-Native architecture alongside Microsoft MVPs and industry leaders.",
    },
    {
      q: 'Is the event only about .NET, or does it cover AI, GitHub & DevOps?',
      a: 'It covers the entire Microsoft developer ecosystem! We feature dedicated keynote sessions, technical presentations, and hands-on code labs on Generative AI & LLMs, GitHub Copilot productivity, CI/CD automation with GitHub Actions, and scalable Azure cloud systems alongside modern C# 14 and .NET 11.',
    },
    {
      q: 'What are the main conference themes and focus areas?',
      a: 'The single-stage summit is built upon four interconnected technical pillars across two days: (1) Generative AI & Autonomous Agents, (2) GitHub Copilot, DevOps & Automation, (3) Microsoft Azure Cloud Architecture, and (4) Modern .NET 11 & High-Performance C#.',
    },
    {
      q: "What is included with my delegate pass?",
      a: 'Every delegate pass includes access to all technical sessions, keynotes, interactive code labs, catered lunch with morning/evening high tea, the official .NET Bot swag kit, a verified certificate of participation, and free individual entry into the STACK TRACE Open Source Challenge (₹12,000 prize pool).',
    },
    {
      q: 'Who can join the Open Source Challenge and is there any extra fee?',
      a: 'Participation is strictly individual, and anyone who buys a .NET Conf 2026 Amravati ticket (Regular or VIP) is automatically eligible with zero extra fee. Projects must use IBM Bob throughout development, meaningfully integrate at least one Databricks technology, and be hosted on a public MIT-licensed GitHub repository.',
    },
    {
      q: 'What delegate passes are available and is there a student rate?',
      a: 'Our Early Bird Pass (₹200) is sold out. Regular Tickets (₹250) and VIP Passes (₹500) are currently open for students, faculty, and working professionals—including full 2-day access, welcome kit, meals, and digital credentials.',
    },
    {
      q: 'Can our college group or dev team book passes together?',
      a: 'Yes, we offer bulk squad rates for groups of 10 or more delegates. Reach out to our community team directly via WhatsApp to receive special group rates and travel guidance.',
    },
    {
      q: 'Where and when is the event taking place?',
      a: 'The summit takes place on Saturday & Sunday, 2–3 January 2027 at Swami Vivekanand Auditorium, PRPCEM, Kathora Road, Amravati, Maharashtra.',
    },
    {
      q: 'How can I submit a talk proposal or become a sponsor?',
      a: (
        <>
          Our Call for Speakers is open on Sessionize for 40-minute deep dives and 20-minute lightning sessions. For sponsorship opportunities, explore our{' '}
          <a
            href="/sponsorship"
            onClick={(e) => {
              e.preventDefault();
              window.history.pushState({}, '', '/sponsorship');
              window.dispatchEvent(new PopStateEvent('popstate'));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-[#512BD4] font-bold underline hover:text-[#4122AA] transition-colors"
          >
            Sponsorship Prospectus
          </a>{' '}
          or email us at{' '}
          <a
            href="mailto:dotnetconfamt@prpotepatilengg.ac.in"
            className="text-[#512BD4] font-bold underline hover:text-[#4122AA] transition-colors"
          >
            dotnetconfamt@prpotepatilengg.ac.in
          </a>
          .
        </>
      ),
    },
  ];

  return (
    <section className="section band--mint" id="faq">
      <div className="wrap">
        <div className="sechead sechead--center">
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            Frequently asked questions
          </p>
          <h2 className="h-sec">
            Everything you need to know.
          </h2>
        </div>

        <div className="faq">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`faq__item ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="faq__q"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className="faq__sign" aria-hidden="true">
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="faq__a">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DncFAQ;
