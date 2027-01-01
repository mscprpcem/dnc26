import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export const DncSpeakerWall = () => {
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);

  const speakerCards = [
    {
      id: 1,
      no: '01',
      isConfirmed: true,
      name: 'Aashish Patil',
      role: 'Senior Technical Solutions Engineer',
      company: 'Google',
      companyColor: '#4285F4',
      image: '/speakers/aashish-patil.jpg',
      bio: [
        'Aashish Patil is a Senior Technical Solutions Engineer at Google Cloud based in Pune, India, focusing on serverless architectures, cloud-native systems, and modern developer workflows. He enjoys helping developers build scalable, production-ready applications on Google Cloud and exploring practical agentic AI development patterns. With over 10 years of experience in enterprise infrastructure, cloud architecture, and product support, I currently serve as a Senior Technical Solutions Engineer and Product Engagement Lead (PEL) at Google Cloud. I specialize in Serverless architectures and AI-driven developer tools, including Gemini Code Assist, Gemini CLI & Google Antigravity.',
        'At Google, my focus is bridging the gap between complex enterprise challenges and product engineering. I lead global supportability strategies, ensuring our AI tools and IDE integrations are built for enterprise scale. I am deeply passionate about operational excellence—architecting automated frameworks and leveraging AI to streamline support workflows, reduce Time to Resolution and eliminate engineering toil.',
        'Prior to Google, I built a strong foundation in middleware architecture, JVM performance tuning, and disaster recovery as a SME at Red Hat, stc pay, and HSBC. I am a dedicated technical storyteller and mentor, having authored multiple articles on JVM performance and Garbage Collection for DZone and Red Hat Developer.',
      ],
    },
    {
      id: 2,
      no: '02',
      isConfirmed: true,
      name: 'Ajay Makode',
      role: 'Senior Software Engineer',
      company: 'Microsoft',
      companyColor: '#0078D4',
      image: '/speakers/ajay-makode.jpg',
      bio: [
        'Ajay Makode is a Senior Software Engineer at Microsoft.',
      ],
    },
    {
      id: 3,
      no: '03',
      isConfirmed: true,
      name: 'Amit Kumar Yadav',
      role: 'SDE 1',
      company: 'MetaMorphoSys Technologies',
      companyColor: '#E11D48',
      image: '/speakers/amit-kumar-yadav.jpg',
      bio: [
        'Amit Kumar Yadav is an SDE 1 at MetaMorphoSys Technologies and the Founder & Former President of Microsoft Student Club PRPCEM (MSC PRPCEM), Vidarbha’s first Microsoft Student Club. A Gold Microsoft Learn Student Ambassador, he built the club from the ground up to bridge academic learning and industry-ready engineering across Microsoft technologies, cloud computing, and AI.',
        'Alongside his software engineering work, Amit leads regional developer community initiatives as an Organizer of IBM User Group Amravati—hosting technical meetups, hands-on workshops, and community conferences including IBM Tech Connect and Dev Conf Amravati 2027 focused on AI, IBM Cloud, and modern engineering workflows.',
        'He holds multiple industry certifications across Azure and data—including Microsoft Azure AI Fundamentals, Azure Data Fundamentals, Azure Fundamentals, Azure Data Scientist Associate, Power BI Data Analyst Associate, GitHub Foundations, and Zero Trust Cyber Associate (ZTCA)—and actively mentors student developers across Amravati and Vidarbha.',
      ],
    },
    {
      id: 4,
      no: '04',
      isConfirmed: true,
      name: 'Karamveer Oberoi',
      role: 'Product Engineer',
      company: 'Gyanvix',
      companyColor: '#059669',
      image: '/speakers/karamveer-oberoi.jpg',
      imagePosition: '50% 22%',
      bio: [
        'Karamveer Oberoi is a Product Engineer at Gyanvix, where he focuses on building modern software products and engineering reliable web and developer-facing experiences.',
        'Deeply active in Amravati’s developer ecosystem, he serves as an Organizer with IBM User Group Amravati and previously contributed as Web Development Co-Lead at Microsoft Student Club PRPCEM (2024–25), supporting student builders and campus engineering initiatives.',
        'A hands-on community mentor and technical facilitator, Karamveer has led practical workshops including sessions on GitHub Copilot and agent-driven development workflows, helping developers move quickly from ideas to working implementations.',
      ],
    },
    {
      id: 5,
      no: '05',
      isConfirmed: true,
      name: 'Aditi Deshmukh',
      role: 'Lead',
      company: 'IBM UG Amravati',
      companyColor: '#0F62FE',
      image: '/speakers/aditi-deshmukh.jpg',
      bio: [
        'Aditi Deshmukh is the Lead and Organizer at IBM User Group Amravati, focusing on community building and event coordination for Amravati’s developer ecosystem.',
        'Through IBM User Group Amravati, she helps plan and coordinate technical talks, hands-on workshops, conferences, and local meetups covering AI, IBM Bob, IBM Cloud, and modern software engineering practices.',
        'Committed to making emerging technologies accessible to students and developers across Vidarbha, she brings speakers, community volunteers, and learners together to foster collaborative learning and practical technical growth.',
      ],
    },
  ];

  // Lock body scroll and listen for Escape key when modal is open
  useEffect(() => {
    if (selectedSpeaker) {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setSelectedSpeaker(null);
      };
      const origOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = origOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [selectedSpeaker]);

  return (
    <section
      className="section band--mint"
      id="speakers"
      style={{
        scrollMarginTop: '80px',
        zIndex: selectedSpeaker ? 10001 : undefined,
        position: 'relative',
      }}
    >
      <div className="wrap">
        {/* Section Header */}
        <div className="sechead sechead--center">
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            <span>Speaker Wall</span>
          </p>
          <h2 className="h-sec">
            Speaker Lineup
          </h2>
        </div>

        {/* 5-Card Speaker Wall Grid — 3 on top, 2 centered below */}
        <div className="flex flex-wrap justify-center gap-5 sm:gap-6 max-w-5xl mx-auto items-stretch">
          {speakerCards.map((speaker) => (
            <div
              key={speaker.id}
              onClick={speaker.isConfirmed ? () => setSelectedSpeaker(speaker) : undefined}
              role={speaker.isConfirmed ? 'button' : undefined}
              tabIndex={speaker.isConfirmed ? 0 : undefined}
              onKeyDown={speaker.isConfirmed ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedSpeaker(speaker);
                }
              } : undefined}
              className={`group relative w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)] bg-white border-[2.5px] border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#120838] hover:shadow-[6px_6px_0px_#512BD4] hover:-translate-y-1 transition-all flex flex-col overflow-hidden text-center select-none ${
                speaker.isConfirmed ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#512BD4]' : ''
              }`}
            >
              {/* Top Card Badge */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs font-black uppercase px-2.5 py-0.5 rounded-md border border-black/25 bg-[#FAF8FF] text-[#512BD4]">
                  Speaker #{speaker.no}
                </span>
                {!speaker.isConfirmed && (
                  <span className="font-mono text-xs font-bold text-stone-500">
                    TBA
                  </span>
                )}
              </div>

              {/* Showcase Container: Photo for Confirmed, Mascot for TBA */}
              {speaker.isConfirmed ? (
                <div className="relative w-full aspect-square rounded-xl border-2 border-black mb-3.5 overflow-hidden group-hover:border-[#512BD4] transition-colors bg-white shrink-0">
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: speaker.imagePosition || 'center top',
                    }}
                    className="block group-hover:scale-105 transition-transform duration-300 pointer-events-none"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div
                  className="relative w-full aspect-square rounded-xl border-2 border-black flex items-center justify-center p-2 mb-3.5 overflow-hidden group-hover:border-[#512BD4] transition-colors shrink-0"
                  style={{ background: speaker.gradient }}
                >
                  <img
                    src="/assets/dotnet-bot-head.png"
                    alt=".NET Bot Speaker Mascot"
                    className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 object-contain group-hover:scale-110 transition-transform duration-300 pointer-events-none"
                    loading="lazy"
                  />
                </div>
              )}

              {/* Clean Speaker Metadata */}
              <div className="pt-1 pb-1 flex-1 flex flex-col justify-center">
                {speaker.isConfirmed ? (
                  <>
                    <h3 className="font-sans font-black text-lg text-[#120838] leading-snug">
                      {speaker.name}
                    </h3>
                    <p className="font-sans font-bold text-xs text-stone-700 mt-1.5 leading-snug">
                      {speaker.role}
                      {speaker.separator ?? ', '}
                      <span style={{ color: speaker.companyColor || '#635BFF' }} className="font-black">
                        {speaker.company}
                      </span>
                    </p>
                  </>
                ) : (
                  <h3 className="font-sans font-black text-lg text-[#120838] leading-snug">
                    Speaker To Be Announced
                  </h3>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* And many more normal text */}
        <div className="text-center mt-6 sm:mt-8">
          <p className="font-sans font-bold text-base sm:text-lg text-stone-700">
            ...and many more
          </p>
        </div>
      </div>

      {/* Speaker Bio Modal with Responsive Media Queries */}
      {selectedSpeaker && (
        <div
          className="speaker-modal-overlay"
          onClick={() => setSelectedSpeaker(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="speaker-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedSpeaker(null)}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#FFE4E6] hover:bg-[#FECDD3] text-black border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center font-black cursor-pointer transition-transform hover:scale-105 active:scale-95 z-20"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
            </button>

            {/* Header Section */}
            <div className="flex flex-row items-center sm:items-start gap-3 sm:gap-5 mb-3 sm:mb-4 shrink-0 pr-8">
              <div className="relative w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-xl sm:rounded-2xl border-2 sm:border-[2.5px] border-black overflow-hidden shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000] flex-shrink-0 bg-white">
                <img
                  src={selectedSpeaker.image}
                  alt={selectedSpeaker.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: selectedSpeaker.imagePosition || 'center top',
                  }}
                  className="block"
                />
              </div>

              <div className="flex-1 text-left min-w-0">
                <span className="inline-block px-2 sm:px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-black/25 text-[#512BD4] font-mono text-[10px] sm:text-xs font-black uppercase mb-1">
                  Speaker #{selectedSpeaker.no}
                </span>

                <h3 className="font-sans font-black text-lg sm:text-2xl md:text-3xl text-[#120838] uppercase tracking-tight leading-tight truncate">
                  {selectedSpeaker.name}
                </h3>

                <p className="font-sans font-bold text-xs sm:text-sm text-stone-700 mt-1 leading-snug">
                  {selectedSpeaker.role}
                  {selectedSpeaker.separator ?? ', '}
                  <span style={{ color: selectedSpeaker.companyColor || '#635BFF' }} className="font-black">
                    {selectedSpeaker.company}
                  </span>
                </p>
              </div>
            </div>

            <div className="border-t-2 border-black/10 my-2 sm:my-3 shrink-0" />

            {/* Biography (Scrollable) */}
            <div className="flex-1 min-h-0 overflow-y-auto pr-2 text-stone-800 font-sans space-y-3 text-xs sm:text-sm md:text-[15px] leading-relaxed custom-modal-scrollbar">
              {selectedSpeaker.bio?.map((paragraph, idx) => (
                <p key={idx} className="text-stone-700 font-normal">
                  {paragraph}
                </p>
              ))}
              {selectedSpeaker.session && (
                <div className="mt-4 pt-4 border-t-2 border-black/10 space-y-2">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-black/20 text-[#512BD4] font-mono text-[10px] sm:text-xs font-black uppercase">
                    Session
                  </span>
                  <h4 className="font-sans font-black text-sm sm:text-base text-[#120838] leading-snug">
                    {selectedSpeaker.session.title}
                  </h4>
                  {selectedSpeaker.session.summary && (
                    <p className="text-stone-800 font-medium">
                      {selectedSpeaker.session.summary}
                    </p>
                  )}
                  {selectedSpeaker.session.description && (
                    <p className="text-stone-700 font-normal">
                      {selectedSpeaker.session.description}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Modal Bottom Bar */}
            <div className="pt-3 sm:pt-4 border-t-2 border-black flex items-center justify-end shrink-0 mt-3">
              <button
                type="button"
                onClick={() => setSelectedSpeaker(null)}
                className="w-full sm:w-auto px-5 py-2 rounded-xl font-mono text-xs font-black uppercase bg-[#512BD4] text-white border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-[#4322B0] transition-all cursor-pointer text-center"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default DncSpeakerWall;
