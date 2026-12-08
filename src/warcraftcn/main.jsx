import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'sonner';
import './styles.css';
import '../shared/backlink.js';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar } from './ui/avatar';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './ui/accordion';
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider, TooltipTitle, TooltipBody } from './ui/tooltip';
import { Skeleton } from './ui/skeleton';
import { Spinner } from './ui/spinner';
import { Cursor } from './ui/cursor';
import { triggerScrollToast } from './ui/toast';
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator,
} from './ui/dropdown-menu';
import {
  Pagination, PaginationContent, PaginationItem, PaginationLink,
  PaginationPrevious, PaginationNext, PaginationEllipsis,
} from './ui/pagination';

const FACTIONS = ['default', 'human', 'orc', 'elf', 'undead'];
const FACTION_LABEL = { default: 'Neutral', human: 'Human', orc: 'Orc', elf: 'Night Elf', undead: 'Undead' };
const QUOTES = {
  default: 'Work, work.', human: 'For the Alliance!', orc: 'Lok\'tar ogar!',
  elf: 'Elune be with you.', undead: 'The dead shall serve.',
};

function Panel({ title, children }) {
  return (
    <section className="mb-10">
      <h2 className="fantasy mb-4 border-b border-amber-900/60 pb-2 text-xl font-bold text-amber-300">{title}</h2>
      {children}
    </section>
  );
}

function App() {
  const [faction, setFaction] = useState('human');
  const [page, setPage] = useState(2);

  return (
    <TooltipProvider>
      <main className="fantasy mx-auto max-w-5xl px-4 pb-16 pt-16">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-amber-300 [text-shadow:0_0_14px_rgba(251,191,36,0.45)]">warcraftcn/ui</h1>
          <p className="mt-2 text-amber-100/80">Warcraft III–style components · React + Tailwind + Radix · MIT</p>
        </header>

        <Panel title="Faction">
          <div className="flex flex-wrap gap-3">
            {FACTIONS.map((f) => (
              <Button key={f} variant={f === faction ? 'frame' : 'default'} onClick={() => setFaction(f)}>
                {FACTION_LABEL[f]}
              </Button>
            ))}
          </div>
          <p className="mt-3 italic text-amber-100/80">“{QUOTES[faction]}”</p>
        </Panel>

        <Panel title="Buttons & Badges">
          <div className="flex flex-wrap items-center gap-4">
            <Button>Default</Button>
            <Button variant="frame">Frame</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge faction="alliance">Alliance</Badge>
            <Badge faction="horde">Horde</Badge>
            <Badge shape="shield" size="lg">Shield</Badge>
            <Badge shape="banner">Banner</Badge>
          </div>
        </Panel>

        <Panel title="Avatars">
          <div className="flex flex-wrap items-end gap-6">
            {FACTIONS.map((f) => (
              <div key={f} className="text-center">
                <Avatar faction={f} size="sm" fallback={{ default: '⚔️', human: '🛡️', orc: '🪓', elf: '🌙', undead: '💀' }[f]} />
                <div className="mt-1 text-xs text-amber-100/70">{FACTION_LABEL[f]}</div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Card">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-amber-200">Quest: Defend Goldshire</CardTitle>
                <CardDescription className="text-amber-100/70">Kill 12 Defias Bandits</CardDescription>
              </CardHeader>
              <CardContent className="text-amber-50/90">The bandits have been raiding the lumber mill. Return to Marshal Dughan when finished.</CardContent>
              <CardFooter className="pb-6"><Button variant="frame">Accept</Button></CardFooter>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-amber-200">Inventory</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2"><Spinner className="size-6" /> Loading items…</div>
                <Skeleton faction={faction} className="h-5 w-48" />
                <Skeleton faction={faction} variant="circular" className="size-10" />
              </CardContent>
            </Card>
          </div>
        </Panel>

        <Panel title="Form Controls">
          <div className="grid max-w-xl gap-5">
            <div className="grid gap-2"><Label htmlFor="n">Hero name</Label><Input id="n" placeholder="Arthas" /></div>
            <div className="grid gap-2"><Label htmlFor="t" variant="muted">Battle notes</Label><Textarea id="t" placeholder="Strategy for Lordaeron…" /></div>
            <div className="flex flex-wrap gap-x-6">
              {FACTIONS.map((f) => (
                <Checkbox key={f} faction={f} id={`c-${f}`} defaultChecked={f === 'orc'}>{FACTION_LABEL[f]}</Checkbox>
              ))}
            </div>
            <RadioGroup defaultValue="normal">
              {['easy', 'normal', 'hard'].map((d) => (
                <div key={d} className="flex items-center gap-2"><RadioGroupItem value={d} id={`d-${d}`} /><Label htmlFor={`d-${d}`}>{d}</Label></div>
              ))}
            </RadioGroup>
          </div>
        </Panel>

        <Panel title="Tabs (per faction)">
          <Tabs faction={faction} defaultValue="one" key={faction}>
            <TabsList>
              <TabsTrigger value="one">Attack</TabsTrigger>
              <TabsTrigger value="two">Defend</TabsTrigger>
              <TabsTrigger value="three">Build</TabsTrigger>
            </TabsList>
            <TabsContent value="one">Rally the troops and march on the enemy base.</TabsContent>
            <TabsContent value="two">Fortify the town hall with guard towers.</TabsContent>
            <TabsContent value="three">Construct barracks, farms and a lumber mill.</TabsContent>
          </Tabs>
        </Panel>

        <Panel title="Accordion">
          <Accordion type="single" collapsible defaultValue="a">
            <AccordionItem value="a"><AccordionTrigger>What is the Frozen Throne?</AccordionTrigger><AccordionContent>Seat of power of the Lich King in Northrend.</AccordionContent></AccordionItem>
            <AccordionItem value="b"><AccordionTrigger>Who leads the Horde?</AccordionTrigger><AccordionContent>Thrall, Warchief of the Horde.</AccordionContent></AccordionItem>
          </Accordion>
        </Panel>

        <Panel title="Overlays — Tooltip, Dropdown, Toast">
          <div className="flex flex-wrap items-center gap-5">
            {['default', 'uncommon', 'rare', 'epic', 'legendary'].map((v) => (
              <Tooltip key={v}>
                <TooltipTrigger asChild><Button>{v}</Button></TooltipTrigger>
                <TooltipContent variant={v}>
                  <TooltipTitle>Thunderfury</TooltipTitle>
                  <TooltipBody>Blessed Blade of the Windseeker ({v})</TooltipBody>
                </TooltipContent>
              </Tooltip>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="frame">Command ▾</Button></DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Orders</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Move</DropdownMenuItem>
                <DropdownMenuItem>Attack</DropdownMenuItem>
                <DropdownMenuItem>Hold position</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            {['default', 'success', 'error', 'warning', 'info'].map((v) => (
              <Button key={v} onClick={() => triggerScrollToast({ message: `${QUOTES[faction]} (${v})`, faction, position: 'top-center', variant: v })}>
                Toast {v}
              </Button>
            ))}
          </div>
        </Panel>

        <Panel title="Pagination">
          <Pagination>
            <PaginationContent>
              <PaginationItem><PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); setPage((p) => Math.max(1, p - 1)); }} /></PaginationItem>
              {[1, 2, 3].map((n) => (
                <PaginationItem key={n}><PaginationLink href="#" isActive={page === n} onClick={(e) => { e.preventDefault(); setPage(n); }}>{n}</PaginationLink></PaginationItem>
              ))}
              <PaginationItem><PaginationEllipsis /></PaginationItem>
              <PaginationItem><PaginationNext href="#" onClick={(e) => { e.preventDefault(); setPage((p) => Math.min(3, p + 1)); }} /></PaginationItem>
            </PaginationContent>
          </Pagination>
        </Panel>

        <Panel title="Faction Cursor">
          <Cursor faction={faction === 'default' ? 'human' : faction} className="flex h-32 items-center justify-center rounded border border-amber-900/60 bg-black/40">
            Hover here — your pointer becomes a {FACTION_LABEL[faction === 'default' ? 'human' : faction]} cursor
          </Cursor>
        </Panel>
      </main>
      <Toaster />
    </TooltipProvider>
  );
}

createRoot(document.getElementById('root')).render(<App />);
