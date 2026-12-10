import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export const DncSpeakerWall = () => {
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);

  const speakerCards = [
    {
      id: 1,
      no: '01',
      isConfirmed: true,
      name: 'Manpreet Singh',
      role: 'Sr. Data and Applied Scientist',
      company: 'Microsoft | Ex-Oracle, VMware',
      companyColor: '#0078D4',
      image: '/speakers/manpreet-singh.jpg',
      bio: [
        'Senior Data & Applied Scientist with ~10 years of experience in building and scaling GenAI and ML systems across enterprise cloud platforms. Currently at Microsoft, I specialize in deploying LLM-powered Copilot experiences, semantic search, NL2SQL, recommender systems, and propensity models, and more recently enabling agentic capabilities with lightweight custom orchestrators.',
        'I’ve led the development of high-accuracy NL2SQL services (~98%) and Q-A based document search systems (~90% top-5 accuracy), directly integrated into Sales Chat and MSX Copilot. I have also worked on multiple propensity and recommendation projects influencing 15k+ Azure subscriptions and $$ pipeline values.',
        'Previously at VMware and Oracle, I built ML solutions for security and sales—delivering up to 9.2x lift in propensity models and $$ values.',
        'I enjoy solving real-world problems at the intersection of AI, product, and impact—whether it’s scaling LLM solutions, building custom orchestrators, or improving latency in ML pipelines. Always curious, always building.',
      ],
    },
    {
      id: 2,
      no: '02',
      isConfirmed: true,
      name: 'Monali Nayak',
      role: 'Senior Platform Engineer - AI',
      separator: ' @ ',
      company: 'Elastic | Docker Captain',
      companyColor: '#0B6CFF',
      image: '/speakers/monali-nayak.jpg',
      bio: [
        'Monali Nayak is a Senior AI Platform Engineer at Elastic and a Docker Captain. Building at the intersection of Platform and AI with 6+ years of experience in scaling resilient systems, she specializes in enterprise GenAI workloads, leading cloud re-architecture on GKE, and driving the adoption of LLM Gateways and MCP servers.',
        'A former researcher and Smart India Hackathon evaluator, Monali has a track record of delivering measurable impact across investment banks and research institutes. As an active tech speaker, she is dedicated to breaking down complex DevOps, SRE, and AI Infrastructure concepts into clear, actionable insights.',
      ],
    },
    {
      id: 3,
      no: '03',
      isConfirmed: true,
      name: 'Paras Thakur',
      role: 'Solutions Engineer',
      separator: ' @ ',
      company: 'Google | Content Creator | Public Speaker',
      companyColor: '#4285F4',
      image: '/speakers/paras-thakur.jpg',
      bio: [
        'Paras Thakur is a Technical Solutions Engineer at Google, where he leverages his expertise in cloud solutions. Beyond his role at Google, he actively contributes to the community through his YouTube channel, providing valuable resources and support for cloud and career development.',
      ],
      session: {
        title: 'Roadmap to Cloud Engineering: From Fundamentals to Your First GKE Cluster',
        summary: 'Explore a Cloud Engineering learning path from Linux and networking to containers, IaC, and reliability, then build, deploy to, and scale an application on a live GKE cluster.',
        description: 'Want to break into Cloud Engineering but unsure where to start? This interactive session breaks down the complete Cloud Engineering roadmap—from Linux, networking, and core cloud concepts to containers, IaC, and reliability—before wrapping up with a beginner-friendly hands-on workshop where we create a live Google Kubernetes Engine (GKE) cluster, unpack how Control Plane (Master) and Worker Nodes operate, and deploy and scale a real application.',
      },
    },
    {
      id: 4,
      no: '04',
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
      id: 5,
      no: '05',
      isConfirmed: true,
      name: 'Rutuja Ghongade',
      role: 'Student Ambassador',
      company: 'Microsoft',
      companyColor: '#0078D4',
      image: '/speakers/rutuja-ghongade.jpg',
      bio: [
        "Rutuja Ghongade is a Microsoft Student Ambassador who led Vidarbha's first Microsoft Student Club (MSC PRPCEM) at P. R. Pote Patil College of Engineering and Management, Amravati.",
        "Through her leadership, she helped establish and grow a thriving student developer community across the region—uniting builders around Microsoft technologies, modern .NET, GitHub, cloud engineering, and hands-on workshops and summits.",
        "At .NET Conf 2026 Amravati, Rutuja delivers the Day 2 Welcome Note and MSC PRPCEM Overview, sharing the story and vision behind Vidarbha's pioneering Microsoft Student Club.",
      ],
    },
    { id: 6, no: '06', isConfirmed: false, color: '#16A34A', gradient: 'linear-gradient(180deg, #DCFCE7 0%, #BBF7D0 100%)' },
    { id: 7, no: '07', isConfirmed: false, color: '#7C3AED', gradient: 'linear-gradient(180deg, #F3E8FF 0%, #E9D5FF 100%)' },
    { id: 8, no: '08', isConfirmed: false, color: '#D600AA', gradient: 'linear-gradient(180deg, #FDF4FF 0%, #F0ABFC 100%)' },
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

        {/* 8-Card Speaker Wall Grid — 4 in a row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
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
              className={`group relative bg-white border-[2.5px] border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#120838] hover:shadow-[6px_6px_0px_#512BD4] hover:-translate-y-1 transition-all flex flex-col justify-between overflow-hidden text-center select-none ${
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
                <div className="relative w-full h-48 sm:h-52 rounded-xl border-2 border-black mb-3.5 overflow-hidden group-hover:border-[#512BD4] transition-colors bg-stone-100">
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300 pointer-events-none"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div
                  className="relative w-full h-48 sm:h-52 rounded-xl border-2 border-black flex items-center justify-center p-2 mb-3.5 overflow-hidden group-hover:border-[#512BD4] transition-colors"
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
              <div className="pt-1 pb-1">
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
              <div className="relative w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-xl sm:rounded-2xl border-2 sm:border-[2.5px] border-black overflow-hidden shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000] flex-shrink-0 bg-stone-100">
                <img
                  src={selectedSpeaker.image}
                  alt={selectedSpeaker.name}
                  className="w-full h-full object-cover object-top"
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
