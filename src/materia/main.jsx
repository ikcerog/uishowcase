import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@bruceblay/materia-ui/styles.css';
import {
  SoundProvider, useSound,
  Window, Card, CardHeader, CardTitle, CardContent, CardFooter, Separator,
  Button, ButtonGroup, Badge, Alert, AlertTitle, AlertDescription, Banner,
  Command, CommandItem,
  Tabs, TabsList, Tab, TabsPanel,
  Accordion, AccordionItem, AccordionTrigger, AccordionContent,
  Progress, Gauge, Chart, Spinner, Skeleton, StatTable, Counter,
  Input, Textarea, Label, Checkbox, RadioGroup, RadioGroupItem, Switch, Slider, Toggle,
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
  Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose,
  AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogAction, AlertDialogCancel,
  Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription,
  Tooltip, TooltipTrigger, TooltipContent,
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator,
  Pagination, DataTable,
  Toaster, createToaster,
} from '@bruceblay/materia-ui';
import '../shared/backlink.js';
document.body.style.background = '#03040c';
document.body.style.margin = '0';

const THEMES = [
  ['', 'Classic Blue'], ['mako', 'Mako Green'], ['crimson', 'Shinra Crimson'],
  ['amethyst', 'Midgar Purple'], ['midnight', 'Midnight Dark'], ['gold', 'Gold Saucer'],
];

const PARTY = [
  { name: 'Cloud', job: 'Soldier', level: 42, hp: 3187 },
  { name: 'Tifa', job: 'Monk', level: 40, hp: 2744 },
  { name: 'Barret', job: 'Gunner', level: 41, hp: 3560 },
  { name: 'Aerith', job: 'Healer', level: 39, hp: 2210 },
  { name: 'Red XIII', job: 'Beast', level: 38, hp: 2905 },
  { name: 'Yuffie', job: 'Ninja', level: 36, hp: 2098 },
];

const toaster = createToaster();

function Row({ children }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>{children}</div>;
}
function Block({ title, children }) {
  return (
    <Window style={{ marginBottom: 20 }}>
      <h2 style={{ margin: '0 0 12px', fontSize: 16 }}>{title}</h2>
      {children}
    </Window>
  );
}

function SoundToggle() {
  const s = useSound();
  return (
    <Switch checked={s.enabled} onCheckedChange={s.setEnabled} aria-label="Sound effects" offLabel="SFX OFF" onLabel="SFX ON" />
  );
}

function App() {
  const [theme, setTheme] = useState('');
  const [hp, setHp] = useState(72);
  const [page, setPage] = useState(1);

  const applyTheme = (t) => {
    setTheme(t);
    if (t) document.documentElement.setAttribute('data-mako-theme', t);
    else document.documentElement.removeAttribute('data-mako-theme');
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '56px 16px 40px' }}>
      <Banner style={{ marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22 }}>MATERIA UI — KITCHEN SINK</h1>
          <p style={{ margin: '6px 0 0' }}>React 19 · 45 components · Final Fantasy VII menu style · MIT</p>
        </div>
      </Banner>

      <Block title="Config → Window Color">
        <Row>
          <ButtonGroup>
            {THEMES.map(([k, l]) => (
              <Button key={l} size="sm" variant={theme === k ? 'window' : 'ghost'} onClick={() => applyTheme(k)}>{l}</Button>
            ))}
          </ButtonGroup>
          <SoundToggle />
        </Row>
      </Block>

      <Block title="Main Menu (keyboard: ↑ ↓ Enter)">
        <Row>
          <div style={{ minWidth: 220 }}>
            <Command aria-label="Main menu" defaultValue="item">
              <CommandItem value="item" quantity=": 52">Item</CommandItem>
              <CommandItem value="magic">Magic</CommandItem>
              <CommandItem value="materia">Materia</CommandItem>
              <CommandItem value="equip">Equip</CommandItem>
              <CommandItem value="status">Status</CommandItem>
              <CommandItem value="save" disabled>Save</CommandItem>
            </Command>
          </div>
          <div style={{ flex: 1, minWidth: 260 }}>
            <StatTable rows={[
              { label: 'Gil', value: '184,320' },
              { label: 'Time', value: '28:41:07' },
              { label: 'Battles', value: 312, delta: 4 },
              { label: 'Escapes', value: 17, delta: -1 },
            ]} />
          </div>
        </Row>
      </Block>

      <Block title="Gauges & Progress">
        <div style={{ display: 'grid', gap: 12, maxWidth: 520 }}>
          <Gauge variant="hp" label="HP" value={hp * 40} max={4000} showValues />
          <Gauge variant="mp" label="MP" value={186} max={240} showValues />
          <Gauge variant="limit" label="LIMIT" value={100} max={100} />
          <Gauge variant="atb" label="ATB" value={hp} max={100} />
          <Progress variant="exp" value={hp} label="EXP" />
          <Slider value={hp} min={0} max={100} onValueChange={setHp} aria-label="HP percent" minLabel="0" maxLabel="100" />
        </div>
      </Block>

      <Block title="Buttons, Badges, Alerts">
        <Row>
          <Button>Window</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
          <Badge>Default</Badge><Badge variant="cyan">Cyan</Badge><Badge variant="yellow">Yellow</Badge><Badge variant="destructive">Destructive</Badge>
        </Row>
        <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
          <Alert><AlertTitle>Information</AlertTitle><AlertDescription>The Highwind is docked at Junon.</AlertDescription></Alert>
          <Alert variant="warning"><AlertTitle>Warning</AlertTitle><AlertDescription>Weapon is approaching.</AlertDescription></Alert>
          <Alert variant="destructive"><AlertTitle>Danger</AlertTitle><AlertDescription>Meteor impact in 7 days.</AlertDescription></Alert>
        </div>
      </Block>

      <Block title="Forms">
        <div style={{ display: 'grid', gap: 14, maxWidth: 480 }}>
          <div><Label htmlFor="nm">Character name</Label><Input id="nm" placeholder="Cloud" /></div>
          <div><Label htmlFor="notes">Notes</Label><Textarea id="notes" placeholder="Limit break strategies…" /></div>
          <Select defaultValue="soldier">
            <SelectTrigger aria-label="Job"><SelectValue placeholder="Pick a job" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="soldier">Soldier</SelectItem>
              <SelectItem value="monk">Monk</SelectItem>
              <SelectItem value="gunner">Gunner</SelectItem>
            </SelectContent>
          </Select>
          <Checkbox defaultChecked aria-label="Auto-battle">Auto-battle</Checkbox>
          <RadioGroup defaultValue="normal" aria-label="Battle speed">
            <RadioGroupItem value="fast">Fast</RadioGroupItem>
            <RadioGroupItem value="normal">Normal</RadioGroupItem>
            <RadioGroupItem value="slow">Slow</RadioGroupItem>
          </RadioGroup>
          <Switch defaultChecked aria-label="Vibration" onLabel="VIBRATE ON" offLabel="VIBRATE OFF" />
          <Toggle aria-label="Bold" defaultPressed>Toggle</Toggle>
        </div>
      </Block>

      <Block title="Tabs, Accordion, Breadcrumb, Pagination">
        <Tabs defaultValue="status">
          <TabsList aria-label="Sections">
            <Tab value="status">Status</Tab><Tab value="equip">Equip</Tab><Tab value="materia">Materia</Tab>
          </TabsList>
          <TabsPanel value="status">Cloud · Lv 42 · Buster Sword equipped.</TabsPanel>
          <TabsPanel value="equip">Armlet: Mythril. Accessory: Ribbon.</TabsPanel>
          <TabsPanel value="materia">Fire · Ice · Lightning · Restore · Summon (Ifrit).</TabsPanel>
        </Tabs>
        <Separator style={{ margin: '14px 0' }} />
        <Accordion defaultValue={['a']}>
          <AccordionItem value="a"><AccordionTrigger>What is Materia?</AccordionTrigger><AccordionContent>Crystallized Mako energy that grants magic and abilities.</AccordionContent></AccordionItem>
          <AccordionItem value="b"><AccordionTrigger>Where is Midgar?</AccordionTrigger><AccordionContent>A plate city on the Eastern continent.</AccordionContent></AccordionItem>
        </Accordion>
        <Separator style={{ margin: '14px 0' }} />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="/jg-ui-showroom/">Showroom</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink href="#">Final Fantasy VII</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>Materia UI</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div style={{ marginTop: 12 }}><Pagination pageCount={8} page={page} onPageChange={setPage} aria-label="Pages" /></div>
      </Block>

      <Block title="Overlays & Feedback">
        <Row>
          <Dialog>
            <DialogTrigger>Open Dialog</DialogTrigger>
            <DialogContent>
              <DialogTitle>Save your game?</DialogTitle>
              <DialogDescription>Progress will be written to Memory Card 1.</DialogDescription>
              <DialogClose>Close</DialogClose>
            </DialogContent>
          </Dialog>
          <AlertDialog>
            <AlertDialogTrigger>Alert Dialog</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>Discard materia?</AlertDialogTitle>
              <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Discard</AlertDialogAction>
            </AlertDialogContent>
          </AlertDialog>
          <Popover>
            <PopoverTrigger>Popover</PopoverTrigger>
            <PopoverContent><PopoverTitle>Hint</PopoverTitle><PopoverDescription>Press ◯ to cancel.</PopoverDescription></PopoverContent>
          </Popover>
          <Tooltip>
            <TooltipTrigger><Button variant="ghost">Hover me</Button></TooltipTrigger>
            <TooltipContent>Restores 100 HP</TooltipContent>
          </Tooltip>
          <DropdownMenu>
            <DropdownMenuTrigger>Menu ▾</DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Party</DropdownMenuLabel>
              <DropdownMenuItem value="swap">Swap member</DropdownMenuItem>
              <DropdownMenuItem value="order">Change order</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button onClick={() => toaster('Cloud learned Omnislash!')}>Toast</Button>
          <Spinner label="Loading" />
        </Row>
        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <Skeleton width={120} height={16} /><Skeleton width={200} height={16} /><Skeleton width={80} height={16} />
        </div>
      </Block>

      <Block title="Data — Table, Chart, Counter">
        <DataTable
          data={PARTY}
          filterKey="name"
          filterPlaceholder="Filter party…"
          pageSize={4}
          columns={[
            { key: 'name', header: 'Name', sortable: true },
            { key: 'job', header: 'Job', sortable: true },
            { key: 'level', header: 'Lv', sortable: true, align: 'right' },
            { key: 'hp', header: 'HP', sortable: true, align: 'right' },
          ]}
        />
        <div style={{ marginTop: 16 }}>
          <Chart title="HP by member" max={4000} height={160}
            data={PARTY.map((p) => ({ label: p.name, value: p.hp, variant: 'hp' }))} />
        </div>
        <div style={{ marginTop: 16 }}>
          <Counter items={[{ label: 'GIL', value: '184,320' }, { label: 'TIME', value: '28:41' }]} />
        </div>
      </Block>

      <Card>
        <CardHeader><CardTitle>Card</CardTitle></CardHeader>
        <CardContent>Cards are Windows with a header, content and footer.</CardContent>
        <CardFooter><Button size="sm">Confirm</Button></CardFooter>
      </Card>

      <Toaster toaster={toaster} />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <SoundProvider>
    <App />
  </SoundProvider>
);
