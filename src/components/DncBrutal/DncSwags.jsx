import React, { useState } from 'react';
import { Gift } from 'lucide-react';

const SWAG_ITEMS = [
  {
    id: 'hoodie',
    name: '.NET Conf Hoodie',
    rankTag: 'Quiz · 1st Rank Prize',
    tagBg: '#FEF3C7',
    tagColor: '#B45309',
    image: '/swags/swag-hoodie.jpg',
    description: 'Matte black pullover hoodie with crisp .NET Conf Amravati </> chest branding.',
  },
  {
    id: 'tshirt',
    name: '.NET Conf T-Shirt',
    rankTag: 'Quiz · 2nd Rank Prize',
    tagBg: '#EDE9FE',
    tagColor: '#512BD4',
    image: '/swags/swag-tshirt.jpg',
    description: 'Signature .NET purple crew-neck cotton tee featuring .NET Conf Amravati </> print.',
  },
  {
    id: 'notebook',
    name: 'Hardcover Dev Notebook',
    rankTag: 'Quiz · 3rd Rank Prize',
    tagBg: '#E0F2FE',
    tagColor: '#0369A1',
    image: '/swags/swag-notebook.jpg',
    description: 'Matte black hardcover journal with elastic strap and .NET Conf Amravati </> cover.',
  },
  {
    id: 'bottle',
    name: 'Insulated Sipper Bottle',
    rankTag: 'Quiz · Top 3 Ranks',
    tagBg: '#DCFCE7',
    tagColor: '#15803D',
    image: '/swags/swag-bottle.jpg',
    description: 'Matte black stainless steel insulated bottle with brushed cap and </> emblem.',
  },
  {
    id: 'stickers',
    name: 'Developer Sticker Pack',
    rankTag: 'Quiz Prize Kit',
    tagBg: '#FCE7F3',
    tagColor: '#BE185D',
    image: '/swags/swag-stickers.jpg',
    description: 'Glossy die-cut .NET, Apache Kafka, </> code, and MSC-PRPCEM Microsoft Student Club vinyl stickers.',
  },
  {
    id: 'pen',
    name: 'GitHub Workflow Pens',
    rankTag: 'Quiz Prize Kit',
    tagBg: '#F1F5F9',
    tagColor: '#334155',
    image: '/swags/swag-pen.jpg',
    description: 'Official GitHub COMMIT · MERGE · FORK developer pens.',
  },
  {
    id: 'ibm-stickers',
    name: 'IBM & HashiCorp Sticker Set',
    rankTag: 'All Attendees',
    tagBg: '#E0F2FE',
    tagColor: '#0369A1',
    image: '/swags/swag-ibm-stickers.jpg',
    fit: 'contain',
    description: 'IBM User Group Amravati sticker sheet featuring Eye-Bee-M, Build with IBM Bob, IBM Cloud, HashiCorp, and {!False}.',
  },
];

export const DncSwags = () => {
  const [flippedId, setFlippedId] = useState(null);

  const toggleFlip = (id) => {
    setFlippedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section band--sky" id="swags" style={{ scrollMarginTop: '80px' }}>
      <div className="wrap">
        <div className="sechead" style={{ textAlign: 'center', marginInline: 'auto', marginBottom: '2rem' }}>
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            <Gift className="w-3.5 h-3.5 text-[#512BD4]" />
            <span>Summit Swags</span>
          </p>
          <h2 className="h-sec" style={{ marginBottom: '0.5rem' }}>
            Swags
          </h2>
          <p className="lede" style={{ marginInline: 'auto', maxWidth: '46ch' }}>
            Hover or tap any item to see details.
          </p>
        </div>

        <div className="swags-flip-grid">
          {SWAG_ITEMS.map((item) => {
            const isFlipped = flippedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`swag-flip${isFlipped ? ' is-flipped' : ''}`}
                onClick={() => toggleFlip(item.id)}
                aria-label={`${item.name} — ${item.rankTag}. ${isFlipped ? 'Show image' : 'Show details'}`}
                aria-pressed={isFlipped}
              >
                <span className="swag-flip__inner">
                  <span className="swag-flip__face swag-flip__front">
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`swag-flip__img${item.fit === 'contain' ? ' swag-flip__img--contain' : ''}`}
                      loading="lazy"
                    />
                  </span>

                  <span className="swag-flip__face swag-flip__back">
                    <span
                      className="swag-flip__tag"
                      style={{ background: item.tagBg, color: item.tagColor }}
                    >
                      {item.rankTag}
                    </span>
                    <span className="swag-flip__title">{item.name}</span>
                    <span className="swag-flip__desc">{item.description}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DncSwags;
