import React from 'react';
import { Calendar, ExternalLink, MapPin, Navigation } from 'lucide-react';

const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=P.+R.+Pote+Patil+College+of+Engineering+and+Management,+Kathora+Road,+Amravati';

export const DncVenue = () => {
  return (
    <section
      className="section band--paper2"
      id="venue"
      style={{ scrollMarginTop: '80px' }}
    >
      <div className="wrap">
        <div className="sechead sechead--split">
          <div>
            <p className="eyebrow">Conference Venue</p>
            <h2 className="h-sec" style={{ marginBottom: 0 }}>
              Swami Vivekanand Auditorium, PRPCEM
            </h2>
          </div>
          <p className="lede">
            Hosted at P. R. Pote Patil College of Engineering and Management (PRPCEM), Kathora Road, Amravati — single-stage main auditorium with dedicated lab classrooms and campus networking zones.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          <div
            className="lg:col-span-7 sticker p-6 sm:p-8 bg-white flex flex-col justify-between gap-6"
            style={{ borderColor: '#120838', boxShadow: '6px 6px 0 #512BD4' }}
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EEEAFB] border border-[#512BD4]/30 font-mono text-xs font-bold text-[#512BD4]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Amravati, Maharashtra</span>
              </div>

              <h3 className="font-display text-2xl font-extrabold text-[#120838]">
                P. R. Pote Patil College of Engineering &amp; Management
              </h3>

              <p className="text-sm sm:text-base text-[#332B4A] leading-relaxed">
                Swami Vivekanand Auditorium, Pote Estate, Kathora Road, Amravati, Maharashtra 444602
              </p>

              <div className="pt-1 font-mono text-xs">
                <div className="inline-flex flex-col p-3.5 rounded-lg bg-[#FAF8FF] border border-black/20">
                  <div className="flex items-center gap-1.5 text-[#512BD4] font-bold uppercase mb-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Schedule Window</span>
                  </div>
                  <div className="text-[#120838] font-bold">
                    Jan 2–3, 2027 · 8:30 AM – 6:00 PM IST
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                <Navigation className="w-4 h-4" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://prpotepatilengg.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--sm"
              >
                <span>PRPCEM Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div
            className="lg:col-span-5 sticker p-6 sm:p-7 bg-[#FFFDF4] flex flex-col justify-between gap-4"
            style={{ borderColor: '#120838', boxShadow: '6px 6px 0 #F7B548' }}
          >
            <div>
              <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>
                On-Campus Spaces
              </p>
              <ul className="space-y-3 text-sm text-[#332B4A]">
                <li className="p-3 rounded-lg bg-white border border-black/15">
                  <strong className="text-[#120838] block">Swami Vivekanand Auditorium</strong>
                  <span className="text-xs text-stone-600">
                    Single-stage main keynote and technical sessions hall.
                  </span>
                </li>
                <li className="p-3 rounded-lg bg-white border border-black/15">
                  <strong className="text-[#120838] block">Technical Lab Classrooms</strong>
                  <span className="text-xs text-stone-600">
                    Hands-on code labs, Wi-Fi connectivity, and mentorship desks.
                  </span>
                </li>
                <li className="p-3 rounded-lg bg-white border border-black/15">
                  <strong className="text-[#120838] block">Experience Zones &amp; Foyer</strong>
                  <span className="text-xs text-stone-600">
                    Delegate check-in, sponsor booths, high tea, and buffet lunch zone.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DncVenue;

