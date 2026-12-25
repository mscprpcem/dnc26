import React, { useState } from 'react';
import { Gift } from 'lucide-react';

const SWAG_ITEMS = [
  {
    id: 'hoodie',
    name: 'IBM UG Pullover Hoodie',
    rankTag: 'Quiz · 1st Rank Prize',
    tagBg: '#FEF3C7',
    tagColor: '#B45309',
    image: '/swags/swag-hoodie.jpg',
    fit: 'contain',
    frontBg: '#FEFEFE',
    description: 'Matte black pullover hoodie with colorful geometric IBM chest mark and blue striped bee artwork on the back.',
  },
  {
    id: 'tshirt',
    name: 'IBM UG Amravati T-Shirt',
    rankTag: 'Quiz · 2nd Rank Prize',
    tagBg: '#EDE9FE',
    tagColor: '#512BD4',
    image: '/swags/swag-tshirt.jpg',
    fit: 'contain',
    frontBg: '#E2E3E9',
    description: 'White crew-neck tee featuring the outlined geometric IBM front print and IBM UG Amravati back branding.',
  },
  {
    id: 'bottle',
    name: 'MSC-PRPCEM Insulated Bottle',
    rankTag: 'Quiz · Top 3 Ranks',
    tagBg: '#DCFCE7',
    tagColor: '#15803D',
    image: '/swags/swag-bottle.jpg',
    fit: 'contain',
    frontBg: '#F9F9FB',
    description: 'Matte black stainless steel bottle with carry loop, MSC-PRPCEM Microsoft Student Club shield, and Microsoft branding.',
  },
  {
    id: 'ibm-bob-keychain',
    name: 'IBM Bob Keychain',
    rankTag: 'Summit Swag',
    tagBg: '#E0F2FE',
    tagColor: '#0369A1',
    image: '/swags/swag-ibm-bob-keychain.svg',
    frontBg: '#F6F7FA',
    description: 'Glossy die-cut acrylic IBM Bob mascot keychain with silver split keyring.',
  },
  {
    id: 'id-card',
    name: 'Delegate ID Card & Lanyard',
    rankTag: 'All Attendees',
    tagBg: '#EDE9FE',
    tagColor: '#512BD4',
    image: '/swags/swag-id-card.svg',
    frontBg: '#FFFFFF',
    description: '.NET Conf Amravati delegate PVC pass on a custom MSC-PRPCEM × Databricks User Group Amravati lanyard with swivel metal clasp.',
  },
  {
    id: 'stickers',
    name: '.NET Conf Amravati Sticker Set',
    rankTag: 'All Attendees',
    tagBg: '#EDE9FE',
    tagColor: '#512BD4',
    image: '/swags/swag-stickers.png',
    fit: 'contain',
    frontBg: '#FFFFFF',
    description: 'Sticker sheet featuring .NET 11 rocket bots, MSC-PRPCEM shield, PRPCEM seal, .NET Bot, GitHub, npm, mscprpcem.tech, VS Code, and .NET Conf Amravati.',
  },
  {
    id: 'pen',
    name: 'GitHub Workflow Pens',
    rankTag: 'Quiz Prize Kit',
    tagBg: '#F1F5F9',
    tagColor: '#334155',
    image: '/swags/swag-pen.jpg',
    frontBg: '#EAEFF3',
    description: 'Official GitHub COMMIT · MERGE · FORK developer pens.',
  },
  {
    id: 'dbug-pen',
    name: 'DBUG Amravati Pen',
    rankTag: 'Summit Swag',
    tagBg: '#FEE2E2',
    tagColor: '#B91C1C',
    image: '/swags/swag-dbug-pen.svg',
    frontBg: '#FFFFFF',
    description: 'Databricks User Group Amravati click pens in pearl white and matte obsidian with lava-red accents and crisp DBUG Amravati branding.',
  },
  {
    id: 'ibm-stickers',
    name: 'IBM & HashiCorp Sticker Set',
    rankTag: 'All Attendees',
    tagBg: '#E0F2FE',
    tagColor: '#0369A1',
    image: '/swags/swag-ibm-stickers.jpg',
    fit: 'contain',
    frontBg: '#FFFFFF',
    description: 'IBM User Group Amravati sticker sheet featuring Eye-Bee-M, Build with IBM Bob, IBM Cloud, HashiCorp, and {!False}.',
  },
  {
    id: 'databricks-stickers',
    name: 'Databricks Sticker Set',
    rankTag: 'All Attendees',
    tagBg: '#FEE2E2',
    tagColor: '#B91C1C',
    image: '/swags/swag-databricks-stickers.jpg',
    fit: 'contain',
    frontBg: '#FFFFFF',
    description: 'Databricks User Group Amravati sticker sheet featuring Apache Spark, Kafka, Delta Lake, Unity Catalog, MLflow, Mosaic AI, and SQL/Data.',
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
                  <span
                    className="swag-flip__face swag-flip__front"
                    style={{ background: item.frontBg || '#FFFFFF' }}
                  >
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
