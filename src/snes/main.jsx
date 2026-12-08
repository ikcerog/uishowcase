import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/press-start-2p/400.css';
import './snes.css';
import '../shared/backlink.js';

const colors = ['plumber', 'sunshine', 'ocean', 'turquoise', 'phantom', 'rose', 'galaxy', 'ember'];

const page = {
  minHeight: '100vh', padding: '64px 20px 60px', background: '#f4e7c5',
  fontFamily: "'Press Start 2P', system-ui", color: '#212529', fontSize: 12, lineHeight: 1.6,
};
const wrap = { maxWidth: 1000, margin: '0 auto', display: 'grid', gap: 32 };
const row = { display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' };
const cols = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 24 };

function Section({ title, color = 'ember', bg = 'has-white-bg', children }) {
  return (
    <div className={`snes-container ${bg}`} style={{ padding: 24 }}>
      <h3 className={`snes-container-title has-${color}-underline`}>{title}</h3>
      <div style={{ display: 'grid', gap: 18, marginTop: 14 }}>{children}</div>
    </div>
  );
}

function App() {
  const [text, setText] = useState('');
  const [sel, setSel] = useState('2');
  const [songs, setSongs] = useState({ forest: true, fire: true, water: false });
  const [cont, setCont] = useState('yes');
  const [cls, setCls] = useState('warrior');
  const [stats, setStats] = useState({ hp: 91, atk: 134, def: 95, spd: 80 });
  const rangeColor = { hp: 'has-nature-bg has-soft-green-thumb', atk: 'has-plumber-bg', def: 'has-ocean-bg', spd: 'has-sunshine-bg' };

  return (
    <div style={page}>
      <div style={wrap}>
        <div className="snes-container has-aged-yellow-bg" style={{ padding: 24, textAlign: 'center' }}>
          <h1 className="snes-container-title has-plumber-underline" style={{ fontSize: 18 }}>SNES.css · Kitchen Sink</h1>
          <p style={{ marginTop: 16 }}>16-bit Super Nintendo styling in pure CSS. Every component below is live.</p>
        </div>

        <Section title="Buttons" color="ember">
          <div style={row}>
            <button className="snes-button">Nature</button>
            {colors.map((c) => <button key={c} className={`snes-button has-${c}-color`}>{c}</button>)}
            <button className="snes-button has-ember-color" disabled>Disabled</button>
          </div>
        </Section>

        <div style={cols}>
          <Section title="Inputs" color="ocean">
            <div className="snes-form-group"><label>Input Text</label>
              <div className="snes-input"><input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Input text" /></div></div>
            <div className="snes-form-group"><label>Success</label>
              <div className="snes-input is-success"><input type="text" defaultValue="Determined" /></div></div>
            <div className="snes-form-group"><label>Warning</label>
              <div className="snes-input is-warning"><input type="text" defaultValue="Bad time ahead" /></div></div>
            <div className="snes-form-group"><label>Error</label>
              <div className="snes-input is-error"><input type="text" defaultValue="Hesitation is defeat" /></div></div>
            <div className="snes-form-group"><label>Date</label>
              <div className="snes-input"><input type="date" defaultValue="1991-08-23" /></div></div>
          </Section>

          <Section title="Select+Text" color="galaxy">
            <div className="snes-form-group"><label>Select</label>
              <div className="snes-input"><select value={sel} onChange={(e) => setSel(e.target.value)}>
                <option value="1">Warrior</option>
                <option value="2">Mystic</option>
                <option value="3">Guardian</option>
              </select></div></div>
            <div className="snes-form-group"><label>Success Select</label>
              <div className="snes-input is-success"><select defaultValue="1"><option value="1">Invincible courage</option><option value="2">Inner strength</option></select></div></div>
            <div className="snes-form-group"><label>Textarea</label>
              <div className="snes-input"><textarea placeholder="Write your quest log..." /></div></div>
            <div className="snes-form-group"><label>Error Textarea</label>
              <div className="snes-input is-error"><textarea defaultValue="Hesitation is defeat" /></div></div>
          </Section>
        </div>

        <div style={cols}>
          <Section title="Checkboxes" color="nature">
            <div className="snes-form-group"><label>LEARNED WARP SONGS</label>
              <div className="snes-checkbox snes-checkbox--vertical">
                {[['forest', 'Minuet of Forest', 'nature'], ['fire', 'Bolero of Fire', 'ember'], ['water', 'Serenade of Water', 'ocean']].map(([k, l, c]) => (
                  <label key={k} className={`snes-checkbox__item has-${c}-icon`}>
                    <input type="checkbox" checked={songs[k]} onChange={(e) => setSongs({ ...songs, [k]: e.target.checked })} />
                    <span className="snes-checkbox__item__content">{l}</span>
                  </label>
                ))}
              </div></div>
          </Section>

          <Section title="Radios" color="plumber">
            <div className="snes-form-group"><label>CONTINUE?</label>
              <div className="snes-radio">
                {['yes', 'no'].map((v) => (
                  <label key={v} className="snes-radio__item">
                    <input type="radio" name="continue" value={v} checked={cont === v} onChange={() => setCont(v)} />
                    <span className="snes-radio__item__content">{v}</span>
                  </label>
                ))}
              </div></div>
            <div className="snes-form-group"><label>STARTING CLASS</label>
              <div className="snes-radio snes-radio--vertical has-ember-icons">
                {['warrior', 'mage', 'thief'].map((v) => (
                  <label key={v} className="snes-radio__item">
                    <input type="radio" name="class" value={v} checked={cls === v} onChange={() => setCls(v)} />
                    <span className="snes-radio__item__content">{v}</span>
                  </label>
                ))}
              </div></div>
          </Section>
        </div>

        <Section title="Range Sliders" color="sunshine">
          {[['hp', 'HP'], ['atk', 'Attack'], ['def', 'Defense'], ['spd', 'Speed']].map(([k, l]) => (
            <div key={k} className="snes-form-group"><label>{l}: {stats[k]}</label>
              <input type="range" min="0" max="255" value={stats[k]} className={`snes-range ${rangeColor[k]}`}
                onChange={(e) => setStats({ ...stats, [k]: Number(e.target.value) })} /></div>
          ))}
        </Section>

        <div style={cols}>
          <Section title="Lists" color="turquoise">
            <ul className="snes-list is-plumber-list-color"><li>Sorry, Mario</li><li>But the Princess</li><li>Is in another castle</li></ul>
            <ul className="snes-list is-nature-list-color"><li>I'm not a pet.</li><li>I'm a Knight.</li></ul>
            <ul className="snes-list is-phantom-list-color"><li>Estuans interius</li><li>Ira vehementi</li></ul>
            <ul className="snes-list is-ocean-list-color"><li>It's easy to forget</li><li>what a sin is</li></ul>
          </Section>

          <Section title="Links & Quotes" color="rose">
            <div style={{ display: 'grid', gap: 12 }}>
              {['plumber', 'ocean', 'turquoise', 'phantom', 'ember'].map((c) => (
                <a key={c} href="#" onClick={(e) => e.preventDefault()} className={`snes-link has-${c}-underline`}>A {c} link</a>
              ))}
            </div>
            <blockquote className="snes-blockquote"><p>It's dangerous to go alone! Take this.</p></blockquote>
            <blockquote className="snes-blockquote has-plumber-color"><p>Thank you Mario! But our Princess is in another castle!</p></blockquote>
          </Section>
        </div>

        <Section title="Text Colors" color="galaxy">
          <div style={row}>
            {['plumber', 'sunshine', 'ocean', 'turquoise', 'phantom', 'rose', 'galaxy', 'ember', 'nature'].map((c) => (
              <span key={c} className={`text-${c}-color`}>{c}</span>
            ))}
          </div>
        </Section>

        <Section title="Container Backgrounds" color="phantom" bg="has-aged-yellow-bg">
          <div style={cols}>
            {['has-white-bg', 'has-grey-bg', 'has-aged-yellow-bg', 'has-secondary-purple-bg'].map((b) => (
              <div key={b} className={`snes-container ${b}`} style={{ padding: 16 }}>.{b}</div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
