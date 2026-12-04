export interface ChapterSpec {
  id: number;
  shortLabel: string;
  chapterLabel: string;
  eraLabel: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  bottleneck: string;
  breakthrough: string;
  analogyTitle: string;
  analogyText: string;
  showDiagram?: boolean;
  diagramCaption?: string;
}

export const CHAPTERS: ChapterSpec[] = [
  {
    id: 0,
    shortLabel: '1. Trapping Light',
    chapterLabel: 'Chapter 01',
    eraLabel: 'Optics & Energy',
    title: 'Trapping Electricity & Reflecting Light',
    subtitle: 'From still water and polished glass mirrors to vacuum filaments and micro-LEDs.',
    paragraphs: [
      'Humanity’s journey toward modern screens began with two fundamental quests: seeing our reflection in still water and polished mirrors, and learning how to trap electrical energy inside a vacuum glass bulb to cast steady light in the dark.',
      'Early incandescent bulbs forced electricity through a resistant metal wire until it glowed white-hot—wasting most of its energy as heat. Over a century of materials engineering replaced that fragile hot filament with semiconductor crystals (LEDs and micro-LEDs) that emit brilliant, directional light at a fraction of the power.',
    ],
    bottleneck: 'Incandescent filaments wasted over 90% of input electricity as heat and scattered light unpredictably in all directions.',
    breakthrough: 'Precision mirrors taught engineers to steer beams geometrically, while solid-state LEDs trapped electrons in semiconductor junctions to produce cool, near-zero-waste light.',
    analogyTitle: 'Core Insight',
    analogyText: 'Upgrading from a filament bulb to a micro-LED is like replacing a roaring bonfire inside a glass jar with millions of tiny, cold, instant-response light switches.',
  },
  {
    id: 1,
    shortLabel: '2. Broadcast Chain',
    chapterLabel: 'Chapter 02',
    eraLabel: 'Wireless Radio Waves',
    title: 'TV Station to Living Room Broadcast',
    subtitle: 'Carrying synchronized sight and sound across thousands of miles of empty space.',
    paragraphs: [
      'Before fiber-optic internet existed, engineers discovered how to encode moving images and live audio onto invisible electromagnetic carrier waves. A broadcast studio captured light and sound, modulated them onto radio frequencies, and beamed them skyward.',
      'An orbiting satellite received the faint uplink, shifted its frequency, and reflected the stream back down to rooftop dish antennas—delivering synchronized video and audio straight into millions of living room televisions simultaneously.',
    ],
    bottleneck: 'Wired cables could not span oceans or rural terrain economically for live mass-market video and audio.',
    breakthrough: 'High-frequency electromagnetic modulation allowed a single studio transmitter and orbital relay to broadcast synchronized picture frames and sound waveforms at the speed of light.',
    analogyTitle: 'Engineering Marvel',
    analogyText: 'Think of electromagnetic waves as invisible express trains traveling through space—carrying picture frames in one carriage and sound waves in the next, arriving on the exact millisecond.',
  },
  {
    id: 2,
    shortLabel: '3. CRT Picture Tube',
    chapterLabel: 'Chapter 03',
    eraLabel: 'Raster Scanning',
    title: 'CRT Picture Tubes: The Disco Beam Behind Glass',
    subtitle: 'How a single sweeping electron beam tricked the human eye into seeing solid motion.',
    paragraphs: [
      'Inside a classic Cathode Ray Tube (CRT) television, an electron gun sat behind phosphor-coated glass. Magnetic deflection coils steered a single beam left-to-right and top-to-bottom across hundreds of scanlines—painting an entire picture 60 times every second.',
      'Because phosphor dots faded moments after the beam moved on, engineers needed high-speed memory to feed pixel brightness values in exact lockstep with the sweep—giving birth to the Frame Buffer, the direct ancestor of modern VRAM.',
    ],
    bottleneck: 'Phosphor glass had no built-in memory, and a single slow electron beam produced jarring flicker below 50–60 Hz.',
    breakthrough: 'High-speed raster scanning paired with dedicated Frame Buffer memory exploited human persistence of vision so rapidly fading dots blended into continuous motion.',
    analogyTitle: 'Visual Analogy',
    analogyText: 'A CRT acts like a single ultra-fast disco light sweeping behind a frosted mirror so quickly that your eyes blend the fleeting flashes into one solid, glowing photograph.',
    showDiagram: true,
    diagramCaption: 'Single sweeping electron beam inside a CRT vs. a modern parallel GPU pixel matrix.',
  },
  {
    id: 3,
    shortLabel: '4. GPU Lichu-Lights',
    chapterLabel: 'Chapter 04',
    eraLabel: 'Parallel Silicon',
    title: 'Modern GPUs: Millions of Synchronized Lichu-Lights',
    subtitle: 'Replacing one sequential worker with thousands of parallel silicon cores.',
    paragraphs: [
      'When displays grew from fuzzy TV tubes to 4K screens with over 8.3 million RGB pixels, a single sequential CPU core hit a severe timing wall. Computing every pixel one-by-one could no longer keep up with real-time 60+ FPS graphics.',
      'Hardware architects (led by modern GPU pioneers such as Nvidia) solved this using chips etched with extreme ultraviolet (ASML EUV) lithography at foundries like TSMC—packing thousands of compact arithmetic cores that illuminate an entire pixel matrix simultaneously.',
    ],
    bottleneck: 'A single powerful CPU core processes pixels sequentially, stalling under the multi-million-pixel math of 4K frames and AI matrices.',
    breakthrough: 'Massively parallel GPU architectures divide the screen into thousands of simultaneous threads, updating millions of sub-pixels in parallel within milliseconds.',
    analogyTitle: 'Visual Analogy',
    analogyText: 'Instead of one fast disco spotlight racing line by line, a modern GPU and LED panel act like millions of neatly wired Lichu-lights (festival fairy lights) flashing in perfect unison.',
    showDiagram: true,
    diagramCaption: 'How parallel GPU cores drive millions of discrete pixels simultaneously rather than scanning sequentially.',
  },
  {
    id: 4,
    shortLabel: '5. EMI Graph Meter',
    chapterLabel: 'Chapter 05',
    eraLabel: 'Hardware Validation',
    title: 'Electromagnetic (EMI) Graph Meter: Taming Invisible Noise',
    subtitle: 'Hunting unintended radio emissions on high-speed GPU circuit boards.',
    paragraphs: [
      'Modern GPUs switch billions of transistors every second. At gigahertz speeds, tiny copper PCB traces, voltage regulator modules (VRMs), clock crystals, and VRAM buses accidentally behave like miniature radio transmitters—radiating electromagnetic interference (EMI).',
      'Before any hardware product can legally ship, validation engineers sweep near-field magnetic and electric probes across the circuit board while watching a Spectrum Analyzer plot decibel-microvolt (dBµV) spikes against strict FCC and CE regulatory limit lines.',
    ],
    bottleneck: 'Unshielded high-frequency clock harmonics and VRM switching noise can disrupt nearby wireless receivers, medical electronics, and aviation radios.',
    breakthrough: 'Near-field probe mapping isolates noisy traces early, allowing engineers to add ground-plane stitching, ferrite beads, spread-spectrum clocking, and RF shielding cans.',
    analogyTitle: 'Radio Heritage',
    analogyText: 'The very same radio-wave physics that carried broadcasts to living rooms now lets hardware engineers listen for invisible electrical chatter leaking off a silicon circuit board.',
  },
  {
    id: 5,
    shortLabel: '6. Data Center Engine',
    chapterLabel: 'Chapter 06',
    eraLabel: 'Global Infrastructure',
    title: 'From Broadcast Towers to Two-Way AI Data Centers',
    subtitle: 'Server racks packed with GPUs acting as personal broadcast studios for millions.',
    paragraphs: [
      'Twentieth-century television stations operated on a strict one-way broadcast model: one studio transmitted the exact same signal to millions of passive living rooms. Modern AI Data Centers invert that architecture completely.',
      'Inside hyperscale facilities, racks of liquid-cooled GPUs connected by optical fiber act as personalized, real-time compute studios—receiving prompts, running massive parallel inference, and streaming tailored responses back to millions of users simultaneously. Looking forward, hybrid electro-mechanical computing explores pairing physical optical trays, precision actuation, and real-time telemetry for next-generation thermal and spatial efficiency.',
    ],
    bottleneck: 'One-way radio towers could not deliver individualized, bidirectional computation or sub-second interactive AI feedback at global scale.',
    breakthrough: 'Fiber-optic fabrics and dense GPU server clusters turned centralized infrastructure into two-way interactive engines—with emerging hybrid electro-mechanical systems pushing physical compute frontiers even further.',
    analogyTitle: 'Future Horizon',
    analogyText: 'If 1980s TV was a megaphone shouting one show to an entire city, a modern AI Data Center is a million private optical fibers whispering custom answers back and forth in milliseconds.',
  },
];
