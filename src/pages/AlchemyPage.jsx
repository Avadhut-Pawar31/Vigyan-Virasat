import { useState, useEffect } from 'react';

// Fallback static data in case the server isn't running
const ORES_FALLBACK = [
  { id: "iron",     name: "Iron Ore",    symbol: "Fe",  color: "#8B4513", desc: "Magnetite & haematite — smelted in India since 1800 BCE" },
  { id: "carbon",   name: "Charcoal",    symbol: "C",   color: "#2C2C2C", desc: "Wood charcoal — the carburising agent in ancient furnaces" },
  { id: "copper",   name: "Copper Ore",  symbol: "Cu",  color: "#B87333", desc: "Malachite & chalcopyrite — mined in Rajasthan since 3000 BCE" },
  { id: "tin",      name: "Tin Ore",     symbol: "Sn",  color: "#A8A9AD", desc: "Cassiterite — imported and smelted for bronze alloys" },
  { id: "zinc",     name: "Zinc Ore",    symbol: "Zn",  color: "#7A9BB5", desc: "Sphalerite — India pioneered zinc distillation at Zawar, 9th century CE" },
  { id: "gold",     name: "Gold",        symbol: "Au",  color: "#FFD700", desc: "Placer gold from Karnataka rivers" },
  { id: "silver",   name: "Silver Ore",  symbol: "Ag",  color: "#C0C0C0", desc: "Argentite — refined in ancient India for coinage" },
  { id: "lead",     name: "Lead Ore",    symbol: "Pb",  color: "#708090", desc: "Galena — used in Panchaloha and as a flux" },
  { id: "mercury",  name: "Mercury Ore", symbol: "Hg",  color: "#CC2200", desc: "Cinnabar (HgS) — central to Rasa Shastra" },
  { id: "sulfur",   name: "Sulfur",      symbol: "S",   color: "#E8C840", desc: "Native sulfur — used in Rasa Shastra" },
  { id: "arsenic",  name: "Arsenic Ore", symbol: "As",  color: "#4A7A4A", desc: "Orpiment (As₂S₃) — used in ancient Indian pigments" },
  { id: "antimony", name: "Antimony",    symbol: "Sb",  color: "#6A4A8A", desc: "Stibnite — used in kajal and ancient metallurgy" },
];

const ALLOYS_FALLBACK = [
  { id: "wootz",           ingredients: ["iron","carbon"],                          name: "Wootz Steel",        emoji: "⚔️", era: "~300 BCE",        origin: "South India", formula: "Fe + C → Fe₃C (Cementite matrix)", desc: "The world's first high-carbon steel.", reaction: "Fe + C → Fe₃C cementite bands in α-iron matrix", properties: ["Hardness: ~65 HRC","Carbon: 1.5–2.0%","Watered pattern","Self-sharpening"], significance: "Exported as Damascus steel to Persia, Arabia and Rome." },
  { id: "bronze",          ingredients: ["copper","tin"],                           name: "Bronze",             emoji: "🏺", era: "~3000 BCE",       origin: "Indus Valley", formula: "Cu + Sn → Cu-Sn Alloy (88:12)", desc: "One of humanity's first engineered alloys.", reaction: "Cu + Sn → Cu₁₂Sn alloy", properties: ["Hardness: ~120 HB","Melting: 950°C","Corrosion resistant","Castable"], significance: "The Dancing Girl of Mohenjo-daro is cast in bronze." },
  { id: "brass",           ingredients: ["copper","zinc"],                          name: "Brass",              emoji: "🔔", era: "~9th century CE", origin: "Zawar, Rajasthan", formula: "Cu + Zn → α-Brass", desc: "India operated the world's first industrial zinc smelter.", reaction: "Cu + Zn → α-brass", properties: ["Hardness: 55–185 HB","Melting: 900–940°C","Golden colour","Acoustic resonance"], significance: "Zawar zinc smelting is the oldest industrial-scale zinc production in the world." },
  { id: "panchaloha",      ingredients: ["copper","silver","gold","iron","lead"],   name: "Panchaloha",         emoji: "🛕", era: "~500 BCE",        origin: "Vedic India", formula: "Cu + Ag + Au + Fe + Pb → Sacred Five-Metal Alloy", desc: "The sacred five-metal alloy of ancient India.", reaction: "Cu + Ag + Au + Fe + Pb → complex multi-phase alloy", properties: ["Sacred composition","Corrosion resistant","Acoustic properties","Spiritual significance"], significance: "Still used today by traditional Stapathis in South India." },
  { id: "cinnabar",        ingredients: ["mercury","sulfur"],                       name: "Cinnabar (HgS)",     emoji: "🔴", era: "~600 CE",         origin: "Rasa Shastra", formula: "Hg + S → HgS (Mercuric Sulfide)", desc: "The foundational reaction of Rasa Shastra.", reaction: "Hg + S → HgS (cinnabar)", properties: ["Bright red pigment","Density: 8.1 g/cm³","Stable compound","Used in sindoor"], significance: "Rasa Shastra's mercury-sulfur chemistry predates European alchemy by centuries." },
  { id: "orpiment",        ingredients: ["arsenic","sulfur"],                       name: "Orpiment (As₂S₃)",  emoji: "🟡", era: "~200 BCE",        origin: "Ancient India", formula: "As + S → As₂S₃", desc: "Brilliant yellow-gold pigment used in ancient manuscripts.", reaction: "2As + 3S → As₂S₃", properties: ["Vivid yellow-gold","Monoclinic crystal","Pigment","Photoconductor"], significance: "Used in Ajanta cave paintings." },
  { id: "kohl",            ingredients: ["antimony","sulfur"],                      name: "Kohl / Kajal",       emoji: "🖤", era: "~2500 BCE",       origin: "Indus Valley", formula: "Sb + S → Sb₂S₃", desc: "The iconic black eye cosmetic of ancient India.", reaction: "2Sb + 3S → Sb₂S₃", properties: ["Deep black","Antimicrobial","UV protective","Cosmetic & medicinal"], significance: "Used continuously in India for 4,500+ years." },
  { id: "silver_copper",   ingredients: ["silver","copper"],                        name: "Silver-Copper Alloy",emoji: "🪙", era: "~600 BCE",        origin: "Mauryan Empire", formula: "Ag + Cu → Ag-Cu Eutectic Alloy", desc: "Ideal hardness for coinage.", reaction: "Ag + Cu → Ag-Cu eutectic alloy at 779°C", properties: ["Melting: 779°C","Hardness: ~90 HB","Tarnish resistant","Ideal for coinage"], significance: "Kautilya's Arthashastra describes precise silver-copper ratios." },
  { id: "iron_pillar",     ingredients: ["iron","lead"],                            name: "Phosphoric Iron",    emoji: "🏛️", era: "~402 CE",         origin: "Delhi Iron Pillar", formula: "Fe + P → Fe-P Passive Layer", desc: "Rust-free for 1600+ years.", reaction: "Fe + P → Fe-P alloy → FePO₄·H₃PO₄ passive layer", properties: ["98% pure iron","Rust-free 1600+ yrs","Phosphorus layer","Wrought iron"], significance: "IIT Kanpur researchers solved the mystery in 2002." },
  { id: "electrum",        ingredients: ["gold","silver"],                          name: "Electrum",           emoji: "✨", era: "~600 BCE",        origin: "Ancient Indian goldsmithing", formula: "Au + Ag → Au-Ag Natural Alloy", desc: "Used for temple gilding and sacred objects.", reaction: "Au + Ag → Au-Ag solid solution", properties: ["Pale yellow","Harder than pure gold","Corrosion resistant","Temple gilding"], significance: "Kautilya's Arthashastra describes the kasauti touchstone test." },
];

const MAX_ORES = 5;
const SMELT_STEPS = [
  '🔥 Heating crucible to 1400°C…',
  '⚗️ Ore fusion in progress…',
  '💨 Slag separation…',
  '✅ Alloy crystallising…',
];

export default function AlchemyPage() {
  const [ores, setOres]       = useState(ORES_FALLBACK);
  const [alloys, setAlloys]   = useState(ALLOYS_FALLBACK);

  const [selectedOres, setSelectedOres] = useState([]);
  const [result, setResult]             = useState(null);
  const [noMatch, setNoMatch]           = useState(false);
  const [isSmelting, setIsSmelting]     = useState(false);
  const [smeltStep, setSmeltStep]       = useState(0);

  // Try to load from server; fall back to static data silently
  useEffect(() => {
    Promise.all([
      fetch('/api/ores').then(r => r.json()),
      fetch('/api/alloys').then(r => r.json()),
    ]).then(([oresData, alloysData]) => {
      if (Array.isArray(oresData)  && oresData.length)  setOres(oresData);
      if (Array.isArray(alloysData) && alloysData.length) setAlloys(alloysData);
    }).catch(() => { /* keep fallback */ });
  }, []);

  function toggleOre(oreId) {
    setResult(null); setNoMatch(false);
    if (selectedOres.includes(oreId)) {
      setSelectedOres(selectedOres.filter(id => id !== oreId));
    } else if (selectedOres.length < MAX_ORES) {
      setSelectedOres([...selectedOres, oreId]);
    }
  }

  function removeOre(oreId) {
    setResult(null); setNoMatch(false);
    setSelectedOres(selectedOres.filter(id => id !== oreId));
  }

  function handleSmelt() {
    if (selectedOres.length < 2) return;
    setIsSmelting(true); setResult(null); setNoMatch(false); setSmeltStep(0);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setSmeltStep(step);
      if (step >= SMELT_STEPS.length - 1) {
        clearInterval(interval);
        setTimeout(() => {
          const sorted = [...selectedOres].sort();
          const match = alloys.find(a => {
            const aSorted = [...a.ingredients].sort();
            return aSorted.length === sorted.length && aSorted.every((v, i) => v === sorted[i]);
          });
          setResult(match || null);
          setNoMatch(!match);
          setIsSmelting(false); setSmeltStep(0);
        }, 600);
      }
    }, 700);
  }

  function handleReset() {
    setSelectedOres([]); setResult(null); setNoMatch(false);
    setIsSmelting(false); setSmeltStep(0);
  }

  return (
    <section className="alchemy-section">
      <div className="container">

        {/* Header */}
        <div className="alchemy-header">
          <h1 className="alchemy-title">Ancient Metallurgy Lab</h1>
          <p className="section-sub" style={{ color: 'var(--parch-300)', maxWidth: '600px', margin: '0 auto' }}>
            Select raw ores from the shelf, load them into the crucible, and smelt to discover
            the alloys and compounds mastered by ancient Indian metallurgists.
          </p>
        </div>

        {/* ── Ore Shelf (full-width grid) ── */}
        <div className="ore-shelf-panel">
          <div className="ore-shelf-header">
            <h3 className="shelf-title">⛏️ Ore Shelf</h3>
            <span className="shelf-hint">Click to select 2–5 ores · {selectedOres.length}/{MAX_ORES} selected</span>
          </div>
          <div className="ore-grid">
            {ores.map(ore => {
              const isSelected = selectedOres.includes(ore.id);
              const isDisabled = !isSelected && selectedOres.length >= MAX_ORES;
              return (
                <button
                  key={ore.id}
                  className={`ore-card ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
                  onClick={() => !isDisabled && toggleOre(ore.id)}
                  title={ore.desc}
                  type="button"
                >
                  <div className="ore-symbol-badge" style={{ background: ore.color }}>{ore.symbol}</div>
                  <span className="ore-card-name">{ore.name}</span>
                  {isSelected && <span className="ore-selected-dot" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Crucible + Results row ── */}
        <div className="lab-row">

          {/* Crucible */}
          <div className="cauldron-area">
            <div className="crucible-load-area">
              <p className="crucible-load-label">Crucible Contents</p>
              <div className="crucible-ores">
                {selectedOres.length === 0
                  ? <span className="crucible-empty-hint">Select ores above ↑</span>
                  : selectedOres.map(oreId => {
                      const ore = ores.find(o => o.id === oreId);
                      return (
                        <div
                          key={oreId}
                          className="crucible-ore-chip"
                          style={{ borderColor: ore?.color }}
                          onClick={() => removeOre(oreId)}
                          title="Click to remove"
                        >
                          <span className="chip-symbol" style={{ background: ore?.color }}>{ore?.symbol}</span>
                          <span className="chip-name">{ore?.name}</span>
                          <span className="chip-remove">×</span>
                        </div>
                      );
                    })
                }
              </div>
            </div>

            <div className="cauldron-container">
              <div className={`glow-effect ${isSmelting ? 'active' : ''}`} />
              <div className="cauldron-icon">
                {isSmelting ? '🔥' : selectedOres.length > 0 ? '🏺' : '⚗️'}
              </div>
            </div>

            {isSmelting && (
              <div className="smelt-steps">
                {SMELT_STEPS.map((step, i) => (
                  <div key={i} className={`smelt-step ${i <= smeltStep ? 'active' : ''}`}>
                    <span className="step-dot" />
                    <span className="step-text">{step}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="crucible-btns">
              <button className="brew-btn" onClick={handleSmelt} disabled={selectedOres.length < 2 || isSmelting}>
                {isSmelting ? 'Smelting…' : '🔥 Smelt'}
              </button>
              {(selectedOres.length > 0 || result || noMatch) && !isSmelting && (
                <button className="reset-btn" onClick={handleReset}>↺ Reset</button>
              )}
            </div>
            {selectedOres.length < 2 && !isSmelting && (
              <p className="crucible-tip">Add at least 2 ores to smelt</p>
            )}
          </div>

          {/* Results */}
          <div className="recipe-results">
            <h3 className="shelf-title">🧪 Smelting Result</h3>

            {!result && !noMatch && !isSmelting && (
              <div className="no-results-msg">
                <span>⚗️</span>
                <p>Load ores into the crucible and smelt to discover an ancient Indian alloy or compound.</p>
                <div className="hint-recipes">
                  <p className="hint-title">💡 Hints to try:</p>
                  <ul>
                    <li>Iron + Charcoal → ?</li>
                    <li>Copper + Tin → ?</li>
                    <li>Mercury + Sulfur → ?</li>
                    <li>Copper + Zinc → ?</li>
                  </ul>
                </div>
              </div>
            )}

            {isSmelting && (
              <div className="no-results-msg">
                <span style={{ animation: 'spin 1.5s linear infinite', display: 'inline-block' }}>🔥</span>
                <p style={{ marginTop: '12px' }}>Reaction in progress…</p>
              </div>
            )}

            {noMatch && !isSmelting && (
              <div className="no-results-msg no-match">
                <span>💨</span>
                <p>This combination doesn't produce a known ancient Indian alloy. Try a different mix.</p>
                <p className="hint-sub">Hint: Try Iron + Charcoal, or Copper + Tin</p>
              </div>
            )}

            {result && !isSmelting && (
              <div className="alloy-result">
                <div className="alloy-result-header">
                  <span className="alloy-emoji">{result.emoji}</span>
                  <div>
                    <h2 className="alloy-name">{result.name}</h2>
                    <div className="alloy-era">📅 {result.era} · {result.origin}</div>
                  </div>
                </div>
                <div className="alloy-formula">
                  <span className="formula-label">Chemical Reaction</span>
                  <code className="formula-code">{result.formula}</code>
                </div>
                <p className="alloy-desc">{result.desc}</p>
                <div className="alloy-reaction-box">
                  <span className="reaction-label">⚗️ Reaction Mechanism</span>
                  <p className="reaction-text">{result.reaction}</p>
                </div>
                <div className="alloy-properties">
                  <span className="props-label">🔬 Properties</span>
                  <div className="props-grid">
                    {result.properties.map((p, i) => <span key={i} className="prop-chip">{p}</span>)}
                  </div>
                </div>
                <div className="alloy-significance">
                  <span className="sig-label">🏛️ Historical Significance</span>
                  <p className="sig-text">{result.significance}</p>
                </div>
                <div className="alloy-ingredients">
                  <span className="ing-label">Ores Used</span>
                  <div className="ing-chips">
                    {result.ingredients.map(oreId => {
                      const ore = ores.find(o => o.id === oreId);
                      return (
                        <span key={oreId} className="ing-badge" style={{ borderColor: ore?.color }}>
                          <span className="ing-sym" style={{ background: ore?.color }}>{ore?.symbol}</span>
                          {ore?.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
