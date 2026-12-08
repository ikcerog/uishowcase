import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@openfantasymap/lcars-core/dist/lcars.css';
import {
  Lcars, LcarsApp, LcarsAppSidebar, LcarsAppHeader, LcarsAppContent,
  LcarsRow, LcarsColumn, LcarsPanel, LcarsSpacer,
  LcarsElbow, LcarsBar, LcarsBarVertical, LcarsBracket, LcarsTextBox, LcarsReadout,
  LcarsButton, LcarsToggle, LcarsSlider, LcarsKeypad, LcarsKeypadKey, LcarsIndicator,
  LcarsGauge, LcarsBarGraph, LcarsDataCascade, LcarsWarpCore, LcarsAlert,
  LcarsNav, LcarsNavItem, LcarsNavSpacer, LcarsTabs, LcarsTab, LcarsBreadcrumb, LcarsCrumb,
  LcarsCompass, LcarsScanner, LcarsScannerContact, LcarsHelm,
  LcarsConduit, LcarsPower, LcarsPowerRow, LcarsMsd,
  LcarsComms, LcarsCommsChannel, LcarsWaveform, LcarsHail,
  LcarsDpad,
  useLcarsStore, useLcarsValue, useSimulate,
} from '@openfantasymap/lcars-react';
import '../shared/backlink.js';

const THEMES = ['tng', 'picard', 'ds9', 'voyager', 'klingon', 'romulan', 'cardassian', 'ferengi'];
const COLORS = ['primary', 'secondary', 'tertiary', 'accent', 'muted', 'danger', 'warning', 'success'];

const CASCADE = [
  { text: 'SUBSPACE RELAY 7 — NOMINAL' },
  { text: 'DEFLECTOR GRID — CALIBRATING' },
  { text: 'LIFE SUPPORT DECK 4 — ONLINE' },
  { text: 'PLASMA CONDUIT 12 — LOAD HIGH', tone: 'alert' },
  { text: 'SENSOR ARRAY ALPHA — SYNCED' },
  { text: 'TRANSPORTER ROOM 2 — STANDBY' },
  { text: 'HOLODECK 1 — IN USE' },
  { text: 'NAV COMPUTER — COURSE LOCKED', tone: 'ok' },
];

function Section({ title, color = 'secondary', children }) {
  return (
    <section style={{ marginBottom: '2.2rem' }}>
      <LcarsBar color={color} cap="both" fill title={title} titleSide="right" style={{ minHeight: '2.2rem' }} />
      <div style={{ padding: '1rem 0.5rem 0' }}>{children}</div>
    </section>
  );
}

function Bridge() {
  const store = useLcarsStore({ shields: 98, heading: 87, power: 64 });
  useSimulate(store, {
    shields: [20, 100],
    heading: { min: 0, max: 359, step: 8, wrap: true },
    power: [30, 95],
  });
  const shields = useLcarsValue(store, 'shields');
  const heading = useLcarsValue(store, 'heading');
  const power = useLcarsValue(store, 'power');
  return (
    <LcarsRow wrap style={{ gap: '1.5rem', alignItems: 'center' }}>
      <LcarsGauge value={Math.round(shields)} label="Shields" unit="%" color={shields < 40 ? 'danger' : 'primary'} />
      <LcarsGauge value={Math.round(power)} label="Warp Power" unit="%" color="secondary" size="lg" />
      <LcarsCompass heading={Math.round(heading)} mark={21} />
      <LcarsBarGraph values={[20, 45, 70, 55, 90, 35, 60, 80, 40, 65]} live />
    </LcarsRow>
  );
}

function App() {
  const [theme, setTheme] = useState('tng');
  const [tab, setTab] = useState('ops');
  const [color, setColor] = useState('primary');
  const [dir, setDir] = useState('—');
  const [cond, setCond] = useState('yellow');
  const [warp, setWarp] = useState(true);
  const [shield, setShield] = useState(false);

  return (
    <Lcars theme={theme} style={{ minHeight: '100vh', padding: '3.2rem 1rem 2rem' }}>
      <LcarsApp>
        <LcarsAppHeader>
          <LcarsRow spaceBetween style={{ alignItems: 'center' }}>
            <LcarsTextBox size="huge">LCARS CORE</LcarsTextBox>
            <LcarsReadout label="STARDATE" value="61204.7" />
          </LcarsRow>
          <LcarsBar color="primary" cap="both" fill />
        </LcarsAppHeader>

        <LcarsAppSidebar>
          <LcarsElbow corner="left-bottom" color="primary" label="KITCHEN SINK" />
          <LcarsNav>
            {['Theme', 'Layout', 'Controls', 'Systems', 'Navigation', 'Conn', 'Engineering', 'Comms'].map((n) => (
              <LcarsNavItem key={n} href={'#' + n.toLowerCase()} style={{ color: '#000' }}>{n}</LcarsNavItem>
            ))}
            <LcarsNavSpacer />
          </LcarsNav>
          <LcarsBarVertical color="tertiary" capBottom style={{ flex: 1, minHeight: '4rem' }} />
        </LcarsAppSidebar>

        <LcarsAppContent>
          <LcarsBreadcrumb>
            <LcarsCrumb href="/jg-ui-showroom/">Showroom</LcarsCrumb>
            <LcarsCrumb href="#">Star Trek</LcarsCrumb>
            <LcarsCrumb current>LCARS Core</LcarsCrumb>
          </LcarsBreadcrumb>

          <div id="theme" />
          <Section title="THEMES — FEDERATION ERAS & FACTIONS" color="primary">
            <LcarsRow wrap style={{ gap: '0.5rem' }}>
              {THEMES.map((t) => (
                <LcarsButton key={t} color={t === theme ? 'accent' : 'secondary'} shape="rounded" onClick={() => setTheme(t)}>
                  {t}
                </LcarsButton>
              ))}
            </LcarsRow>
          </Section>

          <div id="layout" />
          <Section title="LAYOUT & PRIMITIVES" color="secondary">
            <LcarsRow wrap style={{ gap: '1.5rem' }}>
              <LcarsColumn style={{ gap: '0.5rem', minWidth: '16rem' }}>
                <LcarsBar color="primary" cap="left" fill title="Primary" />
                <LcarsBar color="secondary" cap="right" fill title="Secondary" />
                <LcarsBar color="tertiary" cap="both" fill decorated title="Decorated" />
                <LcarsBar color="danger" fill title="Danger" titleSide="left" />
              </LcarsColumn>
              <LcarsColumn style={{ gap: '0.5rem' }}>
                <LcarsBracket side="full" color="accent"><LcarsTextBox size="big">BRACKET</LcarsTextBox></LcarsBracket>
                <LcarsReadout label="POWER" value="1.21 GW" color="secondary" />
                <LcarsReadout label="WARP" value="9.6" color="tertiary" />
              </LcarsColumn>
              <LcarsRow style={{ gap: '1rem' }}>
                {[['left-top', 'L·TOP'], ['left-bottom', 'L·BTM'], ['right-top', 'R·TOP'], ['right-bottom', 'R·BTM']].map(([c, l]) => (
                  <LcarsElbow key={c} corner={c} color="accent" arm={4} bar={1.2} label={l} style={{ minWidth: '9rem', minHeight: '6rem' }} />
                ))}
              </LcarsRow>
            </LcarsRow>
          </Section>

          <div id="controls" />
          <Section title="CONTROLS" color="tertiary">
            <LcarsRow wrap style={{ gap: '1rem', marginBottom: '1rem' }}>
              {COLORS.map((c) => (
                <LcarsButton key={c} color={c} onClick={() => setColor(c)} badge={c === color ? '●' : undefined}>{c}</LcarsButton>
              ))}
              {['default', 'rounded', 'left', 'square'].map((s) => (
                <LcarsButton key={s} color={color} shape={s}>{s}</LcarsButton>
              ))}
              <LcarsButton inactive>Inactive</LcarsButton>
            </LcarsRow>
            <LcarsRow wrap style={{ gap: '2rem', alignItems: 'flex-start' }}>
              <LcarsColumn style={{ gap: '0.8rem', minWidth: '16rem' }}>
                <LcarsToggle label="Warp Drive" color="primary" checked={warp} onChange={(e) => setWarp(e.target.checked)} />
                <LcarsToggle label="Shields" color="secondary" checked={shield} onChange={(e) => setShield(e.target.checked)} />
                <LcarsSlider value={72} color="secondary" showValue />
                <LcarsSlider value={35} color="tertiary" showValue />
                <LcarsRow style={{ gap: '1rem' }}>
                  <LcarsIndicator state="online" label="Online" />
                  <LcarsIndicator state="standby" label="Standby" />
                  <LcarsIndicator state="offline" label="Offline" />
                  <LcarsIndicator state="alert" label="Alert" />
                </LcarsRow>
              </LcarsColumn>
              <LcarsKeypad cols={3}>
                {['1','2','3','4','5','6','7','8','9'].map((k) => <LcarsKeypadKey key={k}>{k}</LcarsKeypadKey>)}
                <LcarsKeypadKey accent>*</LcarsKeypadKey>
                <LcarsKeypadKey>0</LcarsKeypadKey>
                <LcarsKeypadKey accent>#</LcarsKeypadKey>
              </LcarsKeypad>
              <LcarsColumn style={{ alignItems: 'center', gap: '0.5rem' }}>
                <LcarsDpad onSelect={(d) => setDir(d)} />
                <LcarsReadout label="DIRECTION" value={dir} />
              </LcarsColumn>
            </LcarsRow>
          </Section>

          <div id="systems" />
          <Section title="SYSTEMS — LIVE TELEMETRY" color="primary">
            <Bridge />
            <LcarsRow wrap style={{ gap: '1.5rem', marginTop: '1.5rem', alignItems: 'flex-start' }}>
              <LcarsDataCascade lines={CASCADE} style={{ height: '12rem', minWidth: '18rem' }} />
              <LcarsWarpCore state="running" orientation="vertical" rate={2} style={{ height: '12rem' }} />
              <LcarsColumn style={{ gap: '0.6rem', minWidth: '16rem' }}>
                <LcarsRow wrap style={{ gap: '0.4rem' }}>
                  {['red', 'yellow', 'blue', 'green'].map((c) => (
                    <LcarsButton key={c} color={c === 'red' ? 'danger' : c === 'yellow' ? 'warning' : c === 'green' ? 'success' : 'accent'} shape="rounded" onClick={() => setCond(c)}>{c}</LcarsButton>
                  ))}
                </LcarsRow>
                <LcarsAlert condition={cond} text={`${cond.toUpperCase()} ALERT`} flash={cond === 'red'} />
              </LcarsColumn>
            </LcarsRow>
          </Section>

          <div id="navigation" />
          <Section title="NAVIGATION" color="secondary">
            <LcarsTabs>
              {[['ops', 'Operations'], ['sci', 'Science'], ['eng', 'Engineering']].map(([k, l]) => (
                <LcarsTab key={k} active={tab === k} onClick={() => setTab(k)}>{l}</LcarsTab>
              ))}
            </LcarsTabs>
            <LcarsPanel style={{ marginTop: '0.6rem' }}>
              <LcarsTextBox>
                {tab === 'ops' && 'OPERATIONS: All departments report ready.'}
                {tab === 'sci' && 'SCIENCE: Long-range scan complete — 3 anomalies.'}
                {tab === 'eng' && 'ENGINEERING: Warp core efficiency at 98.4%.'}
              </LcarsTextBox>
            </LcarsPanel>
          </Section>

          <div id="conn" />
          <Section title="CONN — HELM, SCANNER, COMPASS" color="tertiary">
            <LcarsRow wrap style={{ gap: '2rem', alignItems: 'center' }}>
              <LcarsHelm warp={6.2} impulse={75} throttle={80} readouts={[{ label: 'ETA', value: '00:14' }, { label: 'COURSE', value: '087 MARK 21' }]} />
              <LcarsScanner rate={4} scopeR={7}>
                <LcarsScannerContact range={0.6} bearing={40} kind="default" />
                <LcarsScannerContact range={0.3} bearing={200} kind="default" />
              </LcarsScanner>
              <LcarsCompass heading={142} mark={30} />
            </LcarsRow>
          </Section>

          <div id="engineering" />
          <Section title="ENGINEERING — POWER, CONDUITS, MSD" color="primary">
            <LcarsRow wrap style={{ gap: '2rem', alignItems: 'flex-start' }}>
              <LcarsPower title="POWER DISTRIBUTION" total="1.8 TW">
                <LcarsPowerRow label="Warp Core" value={92} state="nominal" display="92%" />
                <LcarsPowerRow label="Shields" value={61} state="warning" display="61%" />
                <LcarsPowerRow label="Life Support" value={100} state="nominal" display="100%" />
                <LcarsPowerRow label="Weapons" value={18} state="critical" display="18%" />
                <LcarsPowerRow label="Holodeck" value={0} state="offline" display="OFF" />
              </LcarsPower>
              <LcarsColumn style={{ gap: '0.8rem', minWidth: '14rem' }}>
                <LcarsConduit load={70} rate={2} state="normal" />
                <LcarsConduit load={95} rate={1} state="critical" />
                <LcarsConduit load={0} state="offline" />
              </LcarsColumn>
              <LcarsMsd name="U.S.S. SHOWROOM" saucer="nominal" neck="nominal" hull="warning" nacelleLeft="nominal" nacelleRight="critical" />
            </LcarsRow>
          </Section>

          <div id="comms" />
          <Section title="COMMS" color="secondary">
            <LcarsRow wrap style={{ gap: '2rem', alignItems: 'flex-start' }}>
              <LcarsComms title="SUBSPACE" freq="412.7 MHz">
                <LcarsCommsChannel name="Starfleet Command" signal={92} active />
                <LcarsCommsChannel name="Starbase 74" signal={64} />
                <LcarsCommsChannel name="U.S.S. Voyager" signal={31} />
              </LcarsComms>
              <LcarsWaveform color="accent" live values={[10, 40, 75, 30, 90, 55, 20, 65, 85, 35, 50, 15, 70, 45]} />
              <LcarsHail title="INCOMING TRANSMISSION" subtitle="Admiral Janeway" variant="priority"
                actions={<LcarsButton color="success" shape="rounded">Accept</LcarsButton>} />
            </LcarsRow>
          </Section>

          <LcarsBar color="primary" cap="both" fill title="END OF KITCHEN SINK" />
          <LcarsSpacer />
        </LcarsAppContent>
      </LcarsApp>
    </Lcars>
  );
}

createRoot(document.getElementById('root')).render(<App />);
