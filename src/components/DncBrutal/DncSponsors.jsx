import React from 'react';
import { SHOW_XYZ_SPONSORSHIP } from '../../config/sponsorshipConfig.js';

export const DncSponsors = () => {
  return (
    <section className="section band--sun" id="sponsors" style={{ scrollMarginTop: '80px' }}>
      <div className="wrap">
        <div className="sechead sechead--split">
          <div>
            <p className="eyebrow">Conference Sponsors &amp; Partners</p>
            <h2 className="h-sec">
              Our Conf Sponsors &amp;<br />
              Ecosystem Partners.
            </h2>
          </div>
          <p className="lede">
            .NET Conf 2026 brings together the entire modern developer stack &mdash; uniting .NET 11, Enterprise AI, Microsoft Azure, and engineering tools.
          </p>
        </div>

        <div className="tiers sticker" style={{ padding: 'clamp(1.5rem, 3.5vw, 2.5rem)', marginTop: '2rem' }}>
          {/* 1. TITLE */}
          <div className="tier">
            <div className="tier__h">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FFE89E] border border-black/40 shadow-[2px_2px_0px_#120838]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]"></span>
                <span className="font-mono text-xs font-black uppercase text-[#120838] tracking-wider">
                  TITLE
                </span>
              </div>
              <b style={{ color: '#120838' }}>Title Partner</b>
              <i></i>
            </div>
            <div className="slots">
              {/* IBM User Group Amravati */}
              <div
                className="sponsor-tile hover:border-[#120838]"
                title="IBM User Group Amravati"
                aria-label="IBM User Group Amravati"
                data-sponsor-name="IBM User Group Amravati"
              >
                <img
                  src="/logos/User-Groups-page-promo.png"
                  alt="IBM User Group Amravati"
                  className="sponsor-tile-img sponsor-tile-img--square"
                  loading="lazy"
                />
                <span className="sponsor-tooltip">IBM User Group Amravati</span>
              </div>
            </div>
          </div>

          {/* 2. HOST INSTITUTE */}
          <div className="tier">
            <div className="tier__h">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FAF8FF] border border-black/40 shadow-[2px_2px_0px_#120838]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#512BD4]"></span>
                <span className="font-mono text-xs font-black uppercase text-[#120838] tracking-wider">
                  HOST
                </span>
              </div>
              <b style={{ color: '#120838' }}>Host Institute</b>
              <i></i>
            </div>
            <div className="slots">
              {/* PRPCEM Amravati */}
              <a
                href="https://prpotepatilengg.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-tile hover:border-[#120838]"
                title="PRPCEM Amravati"
                aria-label="PRPCEM Amravati"
                data-sponsor-name="PRPCEM Amravati"
              >
                <img
                  src="/logos/prpcem-logo.jpeg"
                  alt="PRPCEM Amravati"
                  className="sponsor-tile-img sponsor-tile-img--square"
                  loading="lazy"
                />
                <span className="sponsor-tooltip">PRPCEM Amravati</span>
              </a>
            </div>
          </div>

          {/* 2. SILVER */}
          <div className="tier">
            <div className="tier__h">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F1F5F9] border border-black/40 shadow-[2px_2px_0px_#120838]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#64748B]"></span>
                <span className="font-mono text-xs font-black uppercase text-[#120838] tracking-wider">
                  SILVER
                </span>
              </div>
              <b style={{ color: '#120838' }}>Silver Sponsors</b>
              <i></i>
            </div>
            <div className="slots">
              {/* Databricks */}
              <a
                href="https://www.databricks.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-tile hover:border-[#FF3621]"
                title="Databricks"
                aria-label="Databricks"
                data-sponsor-name="Databricks"
              >
                <img
                  src="/logos/databricks-logo.svg"
                  alt="Databricks"
                  className="sponsor-tile-img"
                  loading="lazy"
                />
                <span className="sponsor-tooltip">Databricks</span>
              </a>
            </div>
          </div>

          {/* 3. IN-KIND SUPPORT */}
          <div className="tier">
            <div className="tier__h">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#CFFAFE] border border-black/40 shadow-[2px_2px_0px_#120838]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4]"></span>
                <span className="font-mono text-xs font-black uppercase text-[#120838] tracking-wider">
                  IN-KIND SUPPORT
                </span>
              </div>
              <b style={{ color: '#120838' }}>Tooling, Cloud &amp; Swag Partners</b>
              <i></i>
            </div>
            <div className="slots">
              {/* JetBrains */}
              <a
                href="https://www.jetbrains.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-tile hover:border-[#FE2857]"
                title="JetBrains"
                aria-label="JetBrains"
                data-sponsor-name="JetBrains"
              >
                <img
                  src="/In%20%20kind%20support/Jetbrains/jetbrains.png"
                  alt="JetBrains"
                  className="sponsor-tile-img"
                  loading="lazy"
                />
                <span className="sponsor-tooltip">JetBrains</span>
              </a>

              {/* Microsoft Azure */}
              <a
                href="https://azure.microsoft.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-tile sponsor-tile--wide hover:border-[#0078D4]"
                title="Microsoft Azure"
                aria-label="Microsoft Azure"
                data-sponsor-name="Microsoft Azure"
              >
                <img
                  src="/In%20%20kind%20support/Microsoft%20Azure/azure.png"
                  alt="Microsoft Azure"
                  className="sponsor-tile-img sponsor-tile-img--wide"
                  loading="lazy"
                />
                <span className="sponsor-tooltip">Microsoft Azure</span>
              </a>

              {/* Packt */}
              <a
                href="https://www.packtpub.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-tile hover:border-[#F37143]"
                title="Packt"
                aria-label="Packt Publishing"
                data-sponsor-name="Packt"
              >
                <img
                  src="/logos/packt-logo.png"
                  alt="Packt"
                  className="sponsor-tile-img"
                  loading="lazy"
                />
                <span className="sponsor-tooltip">Packt</span>
              </a>

              {/* .NET Foundation */}
              <a
                href="https://dotnetfoundation.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-tile hover:border-[#68217A]"
                title=".NET Foundation"
                aria-label=".NET Foundation"
                data-sponsor-name=".NET Foundation"
              >
                <img
                  src="/logos/dotnet-foundation-logo.svg"
                  alt=".NET Foundation"
                  className="sponsor-tile-img sponsor-tile-img--square"
                  loading="lazy"
                />
                <span className="sponsor-tooltip">.NET Foundation</span>
              </a>

              {/* .xyz */}
              {SHOW_XYZ_SPONSORSHIP && (
                <a
                  href="https://gen.xyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sponsor-tile hover:border-[#120838]"
                  title=".xyz Domains"
                  aria-label=".xyz Domains"
                  data-sponsor-name=".xyz Domains"
                >
                  <img
                    src="/logos/xyz-logo-color.png"
                    alt=".xyz Domains"
                    className="sponsor-tile-img"
                    loading="lazy"
                  />
                  <span className="sponsor-tooltip">.xyz Domains</span>
                </a>
              )}
            </div>
          </div>

          {/* 4. SWAG PARTNERS */}
          <div className="tier">
            <div className="tier__h">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E0F2FE] border border-black/40 shadow-[2px_2px_0px_#120838]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7]"></span>
                <span className="font-mono text-xs font-black uppercase text-[#120838] tracking-wider">
                  SWAG PARTNERS
                </span>
              </div>
              <b style={{ color: '#120838' }}>Official Swag &amp; Merchandise Partners</b>
              <i></i>
            </div>
            <div className="slots">
              {/* Event Door */}
              <a
                href="https://eventdoor.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-tile sponsor-tile--wide hover:border-[#006CB5]"
                title="Event Door"
                aria-label="Event Door"
                data-sponsor-name="Event Door"
              >
                <img
                  src="/logos/event-door-logo.png"
                  alt="Event Door — Tech | Swags | Community"
                  className="sponsor-tile-img sponsor-tile-img--wide"
                  loading="lazy"
                />
                <span className="sponsor-tooltip">Event Door</span>
              </a>

              {/* Databricks User Group Amravati */}
              <a
                href="https://usergroups.databricks.com/amravati-databricks-user-group/"
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-tile sponsor-tile--wide hover:border-[#FF3621]"
                title="Databricks User Group Amravati"
                aria-label="Databricks User Group Amravati"
                data-sponsor-name="Databricks User Group Amravati"
              >
                <img
                  src="/logos/databricks-user-group-amravati.png"
                  alt="Databricks User Group Amravati"
                  className="sponsor-tile-img sponsor-tile-img--wide"
                  style={{ maxHeight: '58px', height: '54px' }}
                  loading="lazy"
                />
                <span className="sponsor-tooltip">Databricks User Group Amravati</span>
              </a>
            </div>
          </div>

          {/* 5. COMMUNITY SUPPORT */}
          <div className="tier">
            <div className="tier__h">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FCE7F3] border border-black/40 shadow-[2px_2px_0px_#120838]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E0199E]"></span>
                <span className="font-mono text-xs font-black uppercase text-[#120838] tracking-wider">
                  COMMUNITY SUPPORT
                </span>
              </div>
              <b style={{ color: '#120838' }}>Community Chapters &amp; Grassroots Partners</b>
              <i></i>
            </div>
            <div className="slots">
              {/* Global AI Amravati */}
              <div
                className="sponsor-tile hover:border-[#d5522b]"
                title="Global AI Amravati"
                aria-label="Global AI Amravati"
                data-sponsor-name="Global AI Amravati"
              >
                <img
                  src="/Community%20Partner/logo.svg"
                  alt="Global AI Amravati"
                  className="sponsor-tile-img"
                  loading="lazy"
                />
                <span className="sponsor-tooltip">Global AI Amravati</span>
              </div>

              {/* OpenSearch User Group Amravati */}
              <a
                href="https://www.meetup.com/opensearch-project-amravati/"
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-tile sponsor-tile--wide hover:border-[#005EB8]"
                title="OpenSearch User Group Amravati"
                aria-label="OpenSearch User Group Amravati"
                data-sponsor-name="OpenSearch User Group Amravati"
              >
                <img
                  src="/logos/opensearch-user-group-amravati.png"
                  alt="OpenSearch User Group Amravati"
                  className="sponsor-tile-img sponsor-tile-img--wide"
                  style={{ maxHeight: '58px', height: '54px' }}
                  loading="lazy"
                />
                <span className="sponsor-tooltip">OpenSearch User Group Amravati</span>
              </a>

              {/* Databricks User Group Amravati */}
              <a
                href="https://usergroups.databricks.com/amravati-databricks-user-group/"
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-tile sponsor-tile--wide hover:border-[#FF3621]"
                title="Databricks User Group Amravati"
                aria-label="Databricks User Group Amravati"
                data-sponsor-name="Databricks User Group Amravati"
              >
                <img
                  src="/logos/databricks-user-group-amravati.png"
                  alt="Databricks User Group Amravati"
                  className="sponsor-tile-img sponsor-tile-img--wide"
                  style={{ maxHeight: '58px', height: '54px' }}
                  loading="lazy"
                />
                <span className="sponsor-tooltip">Databricks User Group Amravati</span>
              </a>

              {/* Microsoft Student Club PRPCEM */}
              <a
                href="https://www.mscprpcem.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-tile hover:border-[#512BD4]"
                title="Microsoft Student Club PRPCEM"
                aria-label="Microsoft Student Club PRPCEM"
                data-sponsor-name="Microsoft Student Club PRPCEM"
              >
                <img
                  src="/logos/mscprpcem-logo.png"
                  alt="Microsoft Student Club PRPCEM"
                  className="sponsor-tile-img sponsor-tile-img--square"
                  loading="lazy"
                />
                <span className="sponsor-tooltip">Microsoft Student Club PRPCEM</span>
              </a>
            </div>
          </div>

          {/* 6. CFP PARTNER */}
          <div className="tier">
            <div className="tier__h">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EDE9FE] border border-black/40 shadow-[2px_2px_0px_#120838]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1BA39C]"></span>
                <span className="font-mono text-xs font-black uppercase text-[#120838] tracking-wider">
                  CFP PARTNER
                </span>
              </div>
              <b style={{ color: '#120838' }}>Call for Proposals Platform</b>
              <i></i>
            </div>
            <div className="slots">
              {/* Sessionize Logo Tile */}
              <a
                href="https://sessionize.com/dnc26/"
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-tile hover:border-[#1BA39C]"
                title="Sessionize"
                aria-label="Sessionize"
                data-sponsor-name="Sessionize"
              >
                <img
                  src="/CFP%20Partner/sessionize-logo.png"
                  alt="Sessionize"
                  className="sponsor-tile-img"
                  loading="lazy"
                />
                <span className="sponsor-tooltip">Sessionize</span>
              </a>
            </div>
          </div>

          {/* Footer Status Row */}
          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderTop: '1px dashed rgba(18,8,56,0.18)', paddingTop: '1.5rem' }}>
            <p style={{ color: 'var(--text-emphasis)', fontSize: '.95rem', maxWidth: '620px' }}>
              Sponsorships for .NET Conf 2026 Amravati are now closed. Thank you to all our sponsors and ecosystem partners.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                className="btn btn--ghost btn--sm inline-flex items-center gap-1.5"
                href="/press-kit.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Official Press Kit (PDF)</span>
                <svg className="btn__arrow" width="16" height="16" aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DncSponsors;
