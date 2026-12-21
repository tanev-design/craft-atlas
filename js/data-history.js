/* ==========================================================================
   CRAFT ATLAS: DESIGN & ARCHITECTURE HISTORY, DIETER RAMS & VITRUVIAN TRIAD
   13 Chronological Movements + 10 Rams Principles + 3 Vitruvian Pillars.
   ========================================================================== */

window.CRAFT_DESIGN_HISTORY = [
  {
    id: "antiquity",
    era: "500 BCE - 100 CE",
    origin: "Athens & Rome",
    name: "Classical Antiquity & Vitruvian Proportion",
    image: "assets/plinta/era-01-antiquity.jpg",
    domain: "architecture",
    eli5: "Think of it like building with an invisible musical ruler where every column, doorway, and margin shares the exact same mathematical ratio.",
    birthStory: "Born on the limestone hill of the Athenian Acropolis in the 5th century BCE, Greek architects Ictinus and Callicrates carved subtle optical curves (entasis) into the Parthenon so long marble lines would not look bowed to the human eye. Centuries later in Rome, military engineer Marcus Vitruvius Pollio codified these harmonic ratios in De Architectura (c. 30 to 15 BCE), establishing the triad of Firmitas, Utilitas, and Venustas alongside the incised letterforms of Roman triumphal arches.",
    visualDna: {
      palette: ["#EFECE6", "#C8B9A6", "#8B4A35", "#242220"],
      geometry: "Modular column-diameter ratios, symmetrical axes, semicircular Roman arches, triangular pediments, and subtle optical curvature (entasis) correcting human perception.",
      typography: "Capitalis Monumentalis incised in marble (modeled on Trajan's Column, 113 CE), defined by sharp bracketed serifs, geometric circular bowls, and open monumental tracking.",
      materials: "Fluted Pentelic marble, volcanic pozzolana concrete, honed travertine limestone, cast bronze, and lime plaster fresco."
    },
    keyRules: [
      "Derive every spacing unit and component width from one shared modular base rather than arbitrary disconnected numbers.",
      "Correct shapes optically whenever raw math feels off, nudging circles, play icons, and baselines until they look balanced to the eye.",
      "Anchor visual hierarchy on clear structural divisions (plinth, column body, and cornice) so the viewer immediately senses weight and order."
    ],
    modernUiLesson: "Top editorial websites and design systems still rely on modular typographic scales (such as 1.250 or 1.414 ratios) and optical alignment tweaks on buttons and icons so interfaces feel calm, balanced, and permanent.",
    aiPromptSnippet: "Art-direct this interface with Classical Vitruvian restraint: use a warm honed-limestone ground (#EFECE6), deep charcoal ink (#242220), a single architectural terracotta accent (#8B4A35), and a strict 1.25 modular type scale pairing a refined serif display face with wide-tracked uppercase labels. Build clear plinth-and-column grid alignment with crisp 1px hairlines and generous vertical breathing room, strictly avoiding cheesy Greek key borders, faux marble textures, or clipart columns."
  },
  {
    id: "renaissance",
    era: "1400 - 1600",
    origin: "Florence & Mainz",
    name: "Renaissance Perspective & Movable Type",
    image: "assets/plinta/era-02-renaissance.jpg",
    domain: "graphic",
    eli5: "Think of it like inventing both the 3D vanishing point and the modular printing block, turning handwritten scrolls into crisp, repeatable page layouts.",
    birthStory: "Around 1415 in Florence, architect Filippo Brunelleschi used a painted panel and a handheld mirror outside the Baptistery to prove linear perspective mathematically, giving artists a repeatable system for spatial depth on flat surfaces. Three decades later in Mainz, goldsmith Johannes Gutenberg combined a screw press, oil-based ink, and precision-cast metal movable type around 1450, sparking Venetian printers like Nicolas Jenson and Aldus Manutius to invent Roman serifs, italics, and the harmonic Van de Graaf page margin canon.",
    visualDna: {
      palette: ["#F5EFE2", "#1C1A17", "#9E2A2B", "#C59B43"],
      geometry: "Single-point linear perspective sightlines, golden-ratio page blocks, and the Van de Graaf margin canon (2:3:4:6 inner, top, outer, and bottom margins).",
      typography: "Humanist Venetian and Old-Style serifs (Jenson, Bembo, Garamond) featuring angled calligraphic stress, bracketed serifs, and readable italic companion cuts.",
      materials: "Laid cotton rag paper, cast lead-tin-antimony type blocks, dense linseed printing ink, vellum bindings, and Florentine pietra serena sandstone."
    },
    keyRules: [
      "Give reading columns generous outer and bottom margins so text rests comfortably inside the page frame instead of crowding the viewport edge.",
      "Use a single focal sightline or vanishing point to guide the eye directly to the primary subject.",
      "Keep body copy measure between 60 and 72 characters per line with open leading so long-form reading stays effortless."
    ],
    modernUiLesson: "Modern long-form publications, documentation portals, and essays borrow Renaissance book proportions directly: disciplined 65ch reading columns, balanced serif typography, and deliberate marginalia sidebars for notes and references.",
    aiPromptSnippet: "Style this editorial web experience using Renaissance book-craft proportions: set a crisp cotton-paper canvas (#F5EFE2) with rich lampblack ink (#1C1A17) and restrained rubrication red (#9E2A2B) for active metadata or index markers. Enforce a 65ch primary reading column paired with a quiet margin-notes rail, humanist serif typography with 1.65 line-height, and clean typographic rules, strictly avoiding aged parchment stains, medieval flourishes, or faux calligraphy."
  },
  {
    id: "japanese-ma",
    era: "1500s - 1868",
    origin: "Kyoto & Edo, Japan",
    name: "Wabi-Sabi, Ma & Ukiyo-e Woodblock",
    image: "assets/plinta/era-japanese-ma.jpg",
    domain: "art",
    eli5: "Think of it like treating empty space as the most important ingredient in the room, where quiet pauses and honest natural grain carry all the impact.",
    birthStory: "In late 16th-century Kyoto, tea master Sen no Rikyu rejected ostentatious gilded courtware to elevate rustic clay bowls, weathered cedar, and intimate tatami tearooms rooted in Zen philosophy, crystallizing Wabi-Sabi (beauty in imperfection and impermanence) and Ma (meaningful negative space). Simultaneously in bustling Edo (modern Tokyo), artisans perfected multi-block woodcut printing (nishiki-e) in the 1760s, enabling masters like Katsushika Hokusai and Utagawa Hiroshige to produce crisp, asymmetrical flat-color prints that later reshaped European Modernism.",
    visualDna: {
      palette: ["#F3EFE7", "#232524", "#26466D", "#B84A39"],
      geometry: "Modular 1:2 tatami mat grid proportions, bold asymmetrical cropping, flat overlapping visual planes, and deliberate empty spatial intervals (Ma).",
      typography: "Expressive vertical or tightly grouped ink rhythm anchored by tiny carved geometric vermilion seals (hanko) acting as sharp focal points.",
      materials: "Hand-beaten washi mulberry paper, raw hinoki cypress wood, matte raku stoneware, woven igusa rush, and mineral woodblock pigments."
    },
    keyRules: [
      "Treat whitespace (Ma) as an active structural material that creates focus and cadence, never as unused void waiting to be stuffed.",
      "Balance asymmetrical layouts by pairing one bold, crisp focal object against a wide calm visual field.",
      "Favor flat, unmuddy color planes with crisp outlines and subtle natural grain over glossy synthetic gradients."
    ],
    modernUiLesson: "Minimalist product launches, architectural studios, and calm software tools apply Ma by cutting secondary chrome, holding generous viewport margins, and letting one high-craft image breathe beside a tiny vermilion or indigo accent seal.",
    aiPromptSnippet: "Compose this interface around Japanese Ma and Ukiyo-e graphic clarity: pair an unbleached washi ground (#F3EFE7) with sumi charcoal typography (#232524), Prussian indigo accents (#26466D), and a single small vermilion seal mark (#B84A39). Use asymmetrical split layouts with at least 45 percent calm open space, flat color surfaces, subtle paper-like micro-grain, and hairline dividers inspired by shoji screens, strictly avoiding anime clichés, cherry-blossom clipart, or faux brush fonts."
  },
  {
    id: "arts-crafts",
    era: "1860 - 1910",
    origin: "London, United Kingdom",
    name: "Arts & Crafts Movement",
    image: "assets/plinta/era-04-arts-crafts.jpg",
    domain: "art",
    eli5: "Think of it like rebelling against cheap factory knockoffs by insisting every joint, typeface, and pattern shows honest human workmanship.",
    birthStory: "Alarmed by the flimsy, over-ornamented machine-made goods exhibited at London's 1851 Great Exhibition, designer William Morris and architect Philip Webb built the Red House in 1859 and founded Morris, Marshall, Faulkner & Co. in 1861. Guided by critic John Ruskin's ethics of craft, the movement revived hand-block printed textiles, visible mortise-and-tenon furniture joinery, and fine private-press typography through Morris's 1891 Kelmscott Press.",
    visualDna: {
      palette: ["#F0E9D8", "#2B3A2E", "#8F3D2E", "#C28B37"],
      geometry: "Structured architectural border frames, repeating symmetrical botanical motifs, sturdy rectilinear joinery, and cohesive double-page spreads.",
      typography: "Sturdy, dark-colored Venetian-inspired serifs (such as Golden Type) set with tight, even word spacing to create rich typographic texture across the page.",
      materials: "Quarter-sawn fumed oak, hand-hammered copper, plant-dyed wool tapestries, leaded glass, and heavy letterpress cotton rag stock."
    },
    keyRules: [
      "Expose honest construction lines, borders, and seams rather than disguising how a layout or object is assembled.",
      "Unify typography, custom illustration, and structural framing into one cohesive piece instead of combining mismatched stock parts.",
      "Ground the palette in rich, natural-pigment harmonies with tactile warmth rather than harsh synthetic neon hues."
    ],
    modernUiLesson: "Boutique independent software, specialty food makers, and bespoke editorial platforms draw from Arts & Crafts through custom hand-inked spot illustrations, warm paper-and-botanical palettes, and obsessive attention to handcrafted UI states.",
    aiPromptSnippet: "Design this brand website with modern Arts & Crafts honesty: build on warm unbleached paper (#F0E9D8) with deep botanical forest ink (#2B3A2E) and madder brick highlights (#8F3D2E). Pair a robust old-style serif display face with crisp legible body copy, visible 1px architectural frame borders, restrained engraved line accents, and authentic craft photography, strictly avoiding cluttered Victorian scrollwork or unreadable blackletter body text."
  },
  {
    id: "art-nouveau",
    era: "1890 - 1910",
    origin: "Brussels, Paris & Vienna",
    name: "Art Nouveau",
    image: "assets/plinta/era-05-art-nouveau.jpg",
    domain: "art",
    eli5: "Think of it like bending rigid industrial steel and stone into flowing vine stems and arched glass portals across an entire building or poster.",
    birthStory: "Powered by newly affordable malleable wrought iron, large plate glass, and four-color chromolithography, Art Nouveau crystallized in 1893 when Belgian architect Victor Horta unveiled the Hotel Tassel in Brussels with curving iron staircases rising like living plant stems. Siegfried Bing opened Maison de l'Art Nouveau in Paris in 1895, Hector Guimard forged organic cast-iron Metro entrances, Alphonse Mucha transformed poster craft, and Vienna Secession artists distilled those curves into crisp geometric botanical grids.",
    visualDna: {
      palette: ["#F6F1E3", "#1F3B36", "#C69749", "#7C3B4B"],
      geometry: "Asymmetrical whiplash S-curves, sinuous botanical stems, arched keyhole portals, and disciplined Vienna Secession square framing.",
      typography: "High-waisted custom display letterforms with flared organic terminals, fluid stem transitions, and integrated typographic cartouches.",
      materials: "Cast and wrought iron, iridescent stained glass, glazed architectural ceramics, gilded bronze, and lithographic ink on heavy poster paper."
    },
    keyRules: [
      "Design architecture, typography, frames, and imagery as one integrated total work (Gesamtkunstwerk) rather than isolated widgets.",
      "Contrast flowing organic linework against large quiet open surfaces so curves feel graceful instead of overwhelming.",
      "Use fine double-rule hairlines and clean arched masks to frame photography with unmistakable bespoke character."
    ],
    modernUiLesson: "Luxury hospitality, perfumery, and cultural festival websites translate Art Nouveau into arched editorial photo frames, expressive high-contrast display serifs, patinated verdigris-and-brass palettes, and fluid organic motion curves.",
    aiPromptSnippet: "Art-direct this digital experience with refined Vienna Secession and Art Nouveau discipline: pair warm ivory silk (#F6F1E3) with deep patinated verdigris (#1F3B36) and brushed brass accents (#C69749). Combine an expressive high-waisted display serif with crisp modern sans-serif body text, slender double-line architectural frames, and subtle arched media masks, keeping generous whitespace and strictly avoiding gaudy gold gradients or tangled decorative clipart."
  },
  {
    id: "de-stijl",
    era: "1917 - 1931",
    origin: "Leiden, Netherlands",
    name: "De Stijl (Neoplasticism)",
    image: "assets/plinta/era-06-de-stijl.jpg",
    domain: "art",
    eli5: "Think of it like boiling the entire visual world down to straight black grid bars, crisp white space, and three fearless primary color blocks.",
    birthStory: "Launched in Leiden in 1917 while the neutral Netherlands watched World War I tear Europe apart, artist and critic Theo van Doesburg founded the journal De Stijl alongside Piet Mondrian and architect Gerrit Rietveld. Rejecting personal sentimentality and nationalist ornament, they pursued a universal visual order called Neoplasticism, stripping painting, book covers, and Rietveld's 1924 Schroder House to intersecting orthogonal planes and primary pigments.",
    visualDna: {
      palette: ["#F7F7F5", "#111111", "#D7261E", "#1B4B9E"],
      geometry: "Strict 90-degree vertical and horizontal orthogonals, asymmetrical dynamic equilibrium, zero decorative curves, and intersecting planar grids.",
      typography: "Modular blocky geometric sans-serif constructions built directly out of horizontal and vertical grid bars.",
      materials: "Smooth painted timber planes, matte primary oil pigment, structural steel beams, clear plate glass, and crisp white plaster."
    },
    keyRules: [
      "Build visual energy through asymmetrical rectangles of varied proportion rather than predictable mirrored symmetry.",
      "Reserve saturated primary colors for small high-impact anchor cells while keeping roughly 80 percent of the canvas pure white and black.",
      "Let explicit grid dividing lines serve as visible graphic structure separating functional content zones cleanly."
    ],
    modernUiLesson: "Modern CSS Grid bento compositions, design-forward agency sites, and modular dashboards directly inherit De Stijl's exposed hairline borders, asymmetric tile ratios, and surgical single-cell color accents.",
    aiPromptSnippet: "Build this web layout using De Stijl structural clarity: organize sections inside an explicit asymmetric CSS Grid with crisp 1.5px solid black borders (#111111) over a gallery-white canvas (#F7F7F5). Use saturated cobalt (#1B4B9E) or vermilion (#D7261E) sparingly to highlight only the active navigation tile or primary CTA, pair with clean geometric sans-serif typography, and strictly avoid literal cartoonish Mondrian painting parodies."
  },
  {
    id: "bauhaus",
    era: "1919 - 1933",
    origin: "Weimar & Dessau, Germany",
    name: "Bauhaus",
    image: "assets/plinta/era-bauhaus-swiss.jpg",
    domain: "industrial",
    eli5: "Think of it like an art-meets-engineering workshop where chairs, lamps, and typography are stripped to honest shapes so they work brilliantly at mass scale.",
    birthStory: "In 1919 in Weimar, architect Walter Gropius merged the Academy of Fine Art with the School of Arts and Crafts to erase the hierarchy between fine artists and industrial craftspeople. Moving to Gropius's glass curtain-wall workshop in Dessau in 1925, masters including Marcel Breuer, Marianne Brandt, Laszlo Moholy-Nagy, and Herbert Bayer created tubular steel furniture, simplified geometric alphabets, and standardized prototypes built for modern factories before the Nazi regime shuttered the school in 1933.",
    visualDna: {
      palette: ["#F2F0EB", "#181818", "#D93829", "#E5B323"],
      geometry: "Elementary Euclidean forms (circle, square, equilateral triangle), modular cantilevered volumes, and unobstructed structural curtain-wall grids.",
      typography: "Geometric sans-serif letterforms (Herbert Bayer's Universal alphabet, Futura) characterized by simplified monoline strokes, circular bowls, and bold hierarchy.",
      materials: "Bent chrome-plated tubular steel, clear plate glass, brushed aluminum, poured concrete, and taut woven canvas."
    },
    keyRules: [
      "Let form follow function: every visible element must earn its place through usability, clarity, or structural necessity.",
      "Assemble interfaces from modular, standardized geometric primitives so complex layouts scale consistently without ad-hoc tweaks.",
      "Drive navigation through crisp typography, stark scale shifts, and high-contrast functional color signals."
    ],
    modernUiLesson: "Modern component-driven design systems, Figma Variables, and headless UI libraries descend directly from the Bauhaus workshop model: crafting modular, reusable parts that snap together cleanly across any screen.",
    aiPromptSnippet: "Engineer this interface with Dessau Bauhaus functionalism: ground the page in matte architectural plaster (#F2F0EB) and carbon ink (#181818), reserving signal red (#D93829) strictly for primary interactive triggers and compass yellow (#E5B323) for subtle active states. Pair a clean geometric sans-serif with stark tabular numeric readouts, modular hairline grids, and zero decorative fluff, strictly avoiding cliché floating primary-colored triangles and circles."
  },
  {
    id: "art-deco",
    era: "1920 - 1939",
    origin: "Paris & New York",
    name: "Art Deco",
    image: "assets/plinta/era-art-nouveau-deco.jpg",
    domain: "architecture",
    eli5: "Think of it like dressing skyscraper engineering in a tailored tuxedo: crisp stepped silhouettes, metallic hairlines, and confident symmetry.",
    birthStory: "Named after the landmark 1925 Exposition Internationale des Arts Decoratifs et Industriels Modernes in Paris, Art Deco fused Cubist geometry, streamlined machine-age speed, and ancient Egyptian motifs popularized after the 1922 opening of Tutankhamun's tomb. In New York, the 1916 Zoning Resolution forced tall towers to step inward for street sunlight, inspiring architects William Van Alen (Chrysler Building, 1930) and Shreve, Lamb & Harmon (Empire State Building, 1931) to crown steel frames with gleaming stepped spires.",
    visualDna: {
      palette: ["#12151C", "#F4EFE4", "#C9A154", "#1D4E4F"],
      geometry: "Stepped ziggurat setbacks, symmetrical chevron fluting, chamfered 45-degree corners, radiating linear sunbursts, and streamlined horizontal speed bands.",
      typography: "Tall, condensed geometric display sans-serifs with sharp apexes, distinctive low or high crossbars, and wide-tracked monumental uppercase headings.",
      materials: "Brushed brass and stainless steel, fluted black marble, inlaid terrazzo, lacquered ebony wood, and frosted etched architectural glass."
    },
    keyRules: [
      "Establish presence through confident axial symmetry and stepped architectural framing.",
      "Deploy metallic tones as razor-thin structural hairlines and precision hardware accents, never as muddy oversized gradients.",
      "Contrast stately, condensed geometric display titles against clean, ultra-legible modern body text."
    ],
    modernUiLesson: "Luxury hospitality portals, private-wealth fintech apps, and flagship cinema releases adapt Art Deco via dark obsidian canvases, fine champagne-gold 1px rules, stepped frame geometry, and poised centered hero compositions.",
    aiPromptSnippet: "Art-direct this flagship site with restrained 1930s architectural Art Deco luxury: anchor on deep obsidian slate (#12151C) with warm ivory typography (#F4EFE4) and hairline brushed-brass dividers (#C9A154). Use symmetrical centered compositions, subtle stepped double-border frames, and tall geometric uppercase display headings paired with a clean modern sans-serif body, strictly avoiding loud Gatsby fan backgrounds or glittery gold text fills."
  },
  {
    id: "swiss-style",
    era: "1950 - 1975",
    origin: "Zurich & Basel, Switzerland",
    name: "Swiss International Typographic Style",
    image: "assets/plinta/era-09-swiss-grid.jpg",
    domain: "graphic",
    eli5: "Think of it like a precision Swiss watch for layouts: invisible mathematical column grids, crisp neo-grotesk type, and zero wasted pixels.",
    birthStory: "Emerging in neutral postwar Switzerland across design schools in Zurich (led by Ernst Keller and Josef Muller-Brockmann) and Basel (led by Armin Hofmann and Emil Ruder), designers needed objective visual clarity capable of uniting four national languages cleanly. Armed with newly cut neo-grotesk metal types like Max Miedinger's Neue Haas Grotesk (Helvetica, 1957 to 1960) and Adrian Frutiger's Univers (1957), they codified asymmetric column grids, flush-left typography, and unretouched photography into the global standard for modern information design.",
    visualDna: {
      palette: ["#F4F5F7", "#0E1116", "#D92B2B", "#1443D8"],
      geometry: "Strict 12-column and modular baseline grids, flush-left ragged-right text alignment, razor-sharp 1px rules, and objective rectangular photo crops.",
      typography: "Neo-grotesk sans-serifs (Helvetica, Univers, Akzidenz-Grotesk) driven by stark scale contrast, tight display tracking, and aligned tabular numerals.",
      materials: "Cool uncoated archival paper, crisp offset printing ink, monochrome halftone photography, and technical drafting grids."
    },
    keyRules: [
      "Snap every headline, paragraph, image edge, and metadata readout onto an explicit underlying column and baseline grid.",
      "Build unmistakable hierarchy through decisive size jumps, weight contrast, and crisp left-edge alignment rather than decorative boxes.",
      "Use flush-left, ragged-right text blocks and sharp objective photography instead of timid centered templates or filler icons."
    ],
    modernUiLesson: "Modern 12-column responsive CSS Grids, engineering documentation hubs, and disciplined SaaS interfaces (from Stripe to Linear) rely directly on Swiss grid mathematics, tabular figures, and distraction-free typographic clarity.",
    aiPromptSnippet: "Design this interface in the Swiss International Typographic Style: use a cool archival paper ground (#F4F5F7), carbon black ink (#0E1116), crisp 1px architectural hairlines, and a single saturated cobalt (#1443D8) or Swiss red (#D92B2B) functional accent. Lock every element onto an exact 12-column grid with flush-left typography, dramatic display-to-body scale contrast, tabular monospace readouts, and crisp objective photography, avoiding generic SaaS drop-shadow cards."
  },
  {
    id: "brutalism",
    era: "1950 - 1978",
    origin: "London & Marseille",
    name: "Brutalism (Béton Brut)",
    image: "assets/plinta/era-architecture-brutalism.jpg",
    domain: "architecture",
    eli5: "Think of it like leaving the poured concrete beams and raw structure completely unpainted so the architecture speaks with total, unvarnished honesty.",
    birthStory: "Named after the French term beton brut (raw concrete) used by Le Corbusier for his 1952 Unite d'Habitation housing block in Marseille, and championed by British architects Alison and Peter Smithson at Hunstanton School (1954), Brutalism grew out of urgent postwar European reconstruction. Working with tight public budgets and massive civic housing needs, architects turned exposed timber-board concrete, deep cantilevered shadows, and honest modular repetition into bold universities, theaters, and estates like London's Barbican.",
    visualDna: {
      palette: ["#D8D6D0", "#5A5C59", "#141414", "#C84B24"],
      geometry: "Monumental rectilinear volumes, dramatic cantilevers, deep recessed shadow reveals, repetitive structural bays, and stark 0px to 2px architectural edges.",
      typography: "Stark utilitarian grotesque and technical monospace lettering treated like stamped industrial signage or exposed system blueprints.",
      materials: "Board-formed raw concrete (beton brut), bush-hammered aggregate, weathered Cor-Ten steel, exposed brick, and heavy plate glass."
    },
    keyRules: [
      "Expose structural honesty: keep dividing lines, container boundaries, and functional controls visibly plain instead of hiding them behind soft polish.",
      "Create monumental impact with high-contrast monochrome tonal blocks, bold typographic scale, and deep light-and-shadow contrast.",
      "Keep interactions instant, direct, and unembellished: zero soft pastel gradients, zero timid blur halos."
    ],
    modernUiLesson: "Architectural portfolios, creator commerce tools (like Gumroad), and editorial financial media channel Brutalism through bold exposed borders, zero-lag instant hover states, authoritative oversized typography, and unapologetic visual grit.",
    aiPromptSnippet: "Craft this site with refined architectural Brutalism (beton brut, not unreadable parody clutter): pair raw light-concrete surfaces (#D8D6D0) and stark black structural rules (#141414) with a single utilitarian rust-orange action accent (#C84B24). Feature heavy neo-grotesk headlines, crisp exposed 1.5px borders, monospace technical metadata, sharp 0px to 2px corners, and high-contrast architectural photography while preserving strict WCAG AA contrast."
  },
  {
    id: "scandi-rams",
    era: "1955 - 1985",
    origin: "Stockholm, Copenhagen & Frankfurt",
    name: "Scandinavian Functionalism & Dieter Rams",
    image: "assets/plinta/era-11-scandi-rams.jpg",
    domain: "industrial",
    eli5: "Think of it like a sunlit wooden room holding a silent Braun radio: zero clutter, soft human ergonomics, and every button doing one obvious job.",
    birthStory: "In postwar Scandinavia, architects and furniture makers including Alvar Aalto, Arne Jacobsen, and Hans Wegner paired democratic housing with daylight-filled rooms, bent birch wood, and warm human ergonomics. At the exact same moment in 1955 Frankfurt, Braun brothers Erwin and Artur enlisted Ulm School theorists and young architect Dieter Rams to replace heavy faux-wood radio cabinets with pale sheet metal and clear acrylic, creating the iconic SK 4 phonograph (1956) and Rams' 'less, but better' philosophy.",
    visualDna: {
      palette: ["#F5F4F0", "#E3E1DA", "#222324", "#D95D24"],
      geometry: "Calm horizontal hardware bays, softly radiused ergonomic corners, uniform dot-matrix speaker grids, and cleanly grouped tactile switches.",
      typography: "Clean neo-grotesk sans-serifs (Akzidenz-Grotesk, Helvetica) applied with disciplined lowercase hardware labels and quiet optical balance.",
      materials: "Matte powder-coated sheet steel, bead-blasted aluminum, clear Perspex acrylic, natural oiled oak and birch, and soft-touch matte elastomers."
    },
    keyRules: [
      "Remove every visual cue, label, and control that does not directly serve the user's real goal ('less, but better').",
      "Use color strictly as functional semantic coding: calm neutral matte materials for structure, tiny saturated marks only for active state or primary actions.",
      "Make every interactive control immediately self-explanatory through clear physical grouping, crisp labels, and honest tactile feedback."
    ],
    modernUiLesson: "Apple hardware and iOS, Teenage Engineering instruments, and top calm productivity apps directly extend Dieter Rams and Nordic functionalism via matte neutral surfaces, color-coded tiny indicator dots, and quiet self-evident interfaces.",
    aiPromptSnippet: "Design this product interface with Dieter Rams and Scandinavian functionalist discipline: pair warm matte alabaster (#F5F4F0) and anodized cool-gray surfaces (#E3E1DA) with crisp graphite labels (#222324) and surgical Braun-orange accents (#D95D24) reserved strictly for active switches or primary triggers. Enforce generous breathing room, subtle concentric 8px hardware radii, logically grouped tactile controls, and zero promotional banners or visual noise."
  },
  {
    id: "memphis",
    era: "1981 - 1995",
    origin: "Milan, Italy",
    name: "Postmodernism & Memphis Group",
    image: "assets/plinta/era-12-memphis.jpg",
    domain: "industrial",
    eli5: "Think of it like walking into a stiff beige boardroom wearing electric turquoise sneakers and bold graphic badges to prove design can spark joy.",
    birthStory: "On a December evening in 1980 in Milan, Italian architect Ettore Sottsass gathered young rebel designers including Michele De Lucchi and Nathalie Du Pasquier while Bob Dylan's 'Stuck Inside of Mobile with the Memphis Blues Again' played repeatedly on the turntable. Debuting at the 1981 Milan Salone del Mobile with Sottsass's angled Carlton room divider, the collective used colorful plastic Abet Laminati surfaces, terrazzo patterns, and playful silhouettes to break the sober corporate conformity of late Modernism.",
    visualDna: {
      palette: ["#F9F7F2", "#17171A", "#00A6A6", "#F25C78"],
      geometry: "Playful stacked geometric totems, angled asymmetric cantilevers, bold graphic dots, terrazzo speckles, and crisp black-stroked badges.",
      typography: "Chunky geometric display faces mixed with expressive postmodern weight shifts, crisp ink-framed labels, and punchy editorial titles.",
      materials: "Printed matte plastic laminate (Abet Laminati), speckled terrazzo stone, powder-coated tubular steel, colored glass, and vivid silkscreen ink."
    },
    keyRules: [
      "Break sterile corporate sameness with expressive silhouettes, confident graphic punctuation, and unexpected chromatic pairings.",
      "Anchor vivid playful accents against a crisp clean white ground and solid black ink so readability stays sharp rather than chaotic.",
      "Concentrate personality in brand moments, interactive stickers, and empty states while keeping forms and reading flows rock solid."
    ],
    modernUiLesson: "Multiplayer creative apps (like Figma and Miro) and charismatic indie brands channel refined Postmodern energy through crisp ink-bordered tags, bright brand accent bursts, and witty micro-illustrations sitting on disciplined functional layouts.",
    aiPromptSnippet: "Infuse this brand experience with disciplined contemporary Memphis energy: keep the core layout structured on a crisp warm-white ground (#F9F7F2) with high-contrast black ink (#17171A) and clean readable typography, then deploy electric turquoise (#00A6A6) and coral (#F25C78) as sharp geometric accent blocks, bold icon badges, and crisp offset borders. Keep usability rock-solid and strictly avoid cluttered 1990s squiggle-confetti wallpaper slop."
  },
  {
    id: "digital-spatial",
    era: "2007 - 2026",
    origin: "Global Web & Hardware Studios",
    name: "Skeuomorphism to Flat, Bento & Spatial UI",
    image: "assets/plinta/era-13-spatial-ui.jpg",
    domain: "digital",
    eli5: "Think of it like watching digital screens grow up from fake leather notebooks to crisp flat cards, modular bento dashboards, and sunlit translucent glass.",
    birthStory: "When Apple launched the 2007 iPhone multitouch screen, early mobile UI leaned on skeuomorphism (stitched leather, brushed metal, glossy icons) so people immediately understood how to touch virtual objects. Once touch gestures became second nature and ultra-sharp Retina displays arrived, iOS 7 (2013) and Google Material Design (2014) shifted the world to typography-first flat minimalism, evolving into 2020s modular Bento grids and culminating in optical depth, variable fonts, and Apple Vision Pro's lighting-aware spatial glass.",
    visualDna: {
      palette: ["#0D1017", "#F5F7FA", "#2563EB", "#10B981"],
      geometry: "Concentric rounded hardware rectangles (outer radius equals inner radius plus padding), modular Bento card grids, floating glass capsules, and fluid breakpoints.",
      typography: "Optical-size variable sans-serifs (SF Pro, Inter, Golos Text) paired with aligned tabular monospace numbers for telemetry, pricing, and live interactive controls.",
      materials: "Backlit OLED glass, real-time backdrop-filter frosted acrylic, subtle 1px specular hairline rims, and interruptible spring-physics motion."
    },
    keyRules: [
      "Lock nested corners with strict concentric geometry (inner radius equals outer radius minus padding) so cards feel precision-milled.",
      "Signal depth using subtle tonal surface steps, 1px specular hairline borders, and soft ambient light instead of heavy muddy drop shadows.",
      "Drive micro-interactions with responsive, interruptible GPU transforms (transform and opacity only) that respect prefers-reduced-motion."
    ],
    modernUiLesson: "Flagship 2025 to 2026 web and native apps unite the entire history of craft: Swiss grids and Dieter Rams clarity for structure, concentric Bento modules for scannable hierarchy, and subtle optical glass depth with crisp tactile feedback.",
    aiPromptSnippet: "Design a flagship 2026 digital interface uniting Bento modularity and optical spatial craft: build on balanced light (#F5F7FA) and OLED dark (#0D1017) surfaces separated by crisp 1px specular hairline borders and strict concentric border radii (20px outer, 6px padding, 14px inner). Pair an optical-size variable sans-serif with tabular monospace metrics, translucent frosted floating navigation, and snappy 180ms GPU-only spring interactions, strictly avoiding neon purple blobs or gratuitous blur over unreadable text."
  }
];

window.CRAFT_RAMS_PRINCIPLES = [
  {
    number: "01",
    id: "rams-01",
    title: "Good design is innovative",
    summary: "True innovation grows alongside real technological capability and never exists as novelty for its own sake.",
    digitalCraft: "Adopt modern web primitives like CSS Container Queries, View Transitions, variable fonts, and hardware-accelerated interactions only when they genuinely sharpen speed, clarity, or ergonomics.",
    checkQuestion: "Does this new interaction solve a real human friction point, or is it just showing off a shiny browser trick?"
  },
  {
    number: "02",
    id: "rams-02",
    title: "Good design makes a product useful",
    summary: "A product exists to be used, fulfilling functional, psychological, and aesthetic criteria while discarding anything that hinders usefulness.",
    digitalCraft: "Prioritize core user jobs first: instant search, clear primary actions, fast checkout or onboarding, and readable layouts on a 390px phone before adding secondary decorative bells.",
    checkQuestion: "Can a first-time visitor complete the primary task within seconds without hunting through clutter?"
  },
  {
    number: "03",
    id: "rams-03",
    title: "Good design is aesthetic",
    summary: "Visual quality is inseparable from usefulness because the objects and interfaces we use every day shape our focus and well-being.",
    digitalCraft: "Execute typography, spacing cadence, color contrast, optical alignment, and photography with museum-grade discipline so daily tools feel calm and rewarding to open.",
    checkQuestion: "Would this interface still feel calm and composed after staring at it for four straight hours?"
  },
  {
    number: "04",
    id: "rams-04",
    title: "Good design makes a product understandable",
    summary: "Great structure makes an object talk clearly, explaining its own function without requiring an instruction manual.",
    digitalCraft: "Use unmistakable interactive affordances, clear plain-language button labels, obvious active/focus states, and intuitive visual hierarchy instead of mystery-meat icon buttons or onboarding tooltip walls.",
    checkQuestion: "If you deleted every explanatory tooltip and help banner, would every control still be obvious?"
  },
  {
    number: "05",
    id: "rams-05",
    title: "Good design is unobtrusive",
    summary: "Functional tools are neither decorative ornaments nor ego statements; they stay restrained to leave room for the user's own work.",
    digitalCraft: "Keep interface chrome quiet, neutral, and out of the way so the user's content, photography, code, or reading takes center stage instead of loud competing UI frames.",
    checkQuestion: "Is the interface spotlighting the user's content and goal, or begging for applause for itself?"
  },
  {
    number: "06",
    id: "rams-06",
    title: "Good design is honest",
    summary: "Honest design never makes a product appear more innovative, powerful, or valuable than it truly is, and never manipulates with empty promises.",
    digitalCraft: "Ban dark patterns completely: show transparent pricing, real metrics, honest cancellation flows, authentic client photos, and truthful loading or error messages.",
    checkQuestion: "Does every badge, metric, price, and button label tell the plain truth without manipulation?"
  },
  {
    number: "07",
    id: "rams-07",
    title: "Good design is long-lasting",
    summary: "By avoiding fleeting fashionable gimmicks, grounded design stays credible and useful long after seasonal trends look dated.",
    digitalCraft: "Anchor design systems on strong typography, clean semantic HTML, accessible contrast, and proportional grids rather than chasing short-lived visual fads that require a full rewrite next year.",
    checkQuestion: "Will this layout and typography still look authoritative and clear five years from now?"
  },
  {
    number: "08",
    id: "rams-08",
    title: "Good design is thorough down to the last detail",
    summary: "Nothing may be left to arbitrary chance; care and precision throughout every tiny edge show genuine respect for the user.",
    digitalCraft: "Craft the overlooked states: keyboard :focus-visible rings, 404 pages, empty states, loading skeletons, favicon crispness, concentric border radii, tabular numbers, and mobile tap targets of at least 44px.",
    checkQuestion: "Have you inspected empty states, error states, keyboard focus, dark mode, and 320px viewports with the same care as the hero?"
  },
  {
    number: "09",
    id: "rams-09",
    title: "Good design is environmentally friendly",
    summary: "Responsible design conserves physical resources and minimizes both material and visual pollution across the product's entire lifecycle.",
    digitalCraft: "Respect user devices, bandwidth, and energy: ship lean JavaScript bundles, compress images to AVIF or WebP, eliminate wasteful background loops, support dark OLED efficiency, and avoid visual pollution.",
    checkQuestion: "Are you burning user battery, CPU, and megabytes on heavy bloated assets that add zero real value?"
  },
  {
    number: "10",
    id: "rams-10",
    title: "Good design is as little design as possible",
    summary: "Less, but better: concentrate strictly on the essential aspects so the result returns to purity, clarity, and simplicity.",
    digitalCraft: "Audit every finished screen and delete redundant borders, extra font weights, nested card wrappers, filler badges, and unnecessary animations until removing one more element would break clarity.",
    checkQuestion: "What single element on this screen can you remove right now to make everything else stronger?"
  }
];

window.CRAFT_VITRUVIUS = [
  {
    id: "firmitas",
    latin: "Firmitas",
    english: "Durability & Strength",
    romanOrigin: "In De Architectura, Vitruvius demanded solid foundations, load-bearing arches, and honest materials capable of standing firm for centuries without cracking or settling.",
    eli5: "Think of it like the invisible steel skeleton and deep foundation that keeps a site rock-solid on every browser, screen size, and connection speed.",
    digitalCraft: "In modern web and software craft, Firmitas means resilient semantic HTML, rock-solid responsive architecture from 320px phones to 4K monitors, fast Core Web Vitals, zero layout shift, strict WCAG accessibility, and defensive error handling.",
    modernSignals: [
      "LCP under 2.5s, INP under 200ms, and CLS equal to 0.00 across real devices",
      "Zero console errors, zero horizontal overflow, and full resilience from 320px to 1440px+",
      "Clean semantic HTML5 landmarks, keyboard navigation, and WCAG 2.2 AA contrast"
    ]
  },
  {
    id: "utilitas",
    latin: "Utilitas",
    english: "Utility & Function",
    romanOrigin: "Vitruvius insisted that every Roman bath, forum, and home arrange its rooms, entrances, and light logically so daily civic life flowed effortlessly without obstruction.",
    eli5: "Think of it like clear airport signage and effortless doors where visitors immediately know where they are and finish their goal without guessing.",
    digitalCraft: "In digital product craft, Utilitas governs information architecture, intuitive navigation, crisp plain-language microcopy, effortless forms, responsive touch ergonomics, and predictable workflows that respect the user's time.",
    modernSignals: [
      "Clear value proposition and primary action visible immediately above the fold",
      "Self-evident interactive states (default, hover, active, focus, disabled, error)",
      "Fast task completion with honest error recovery and minimum 44x44px mobile touch targets"
    ]
  },
  {
    id: "venustas",
    latin: "Venustas",
    english: "Beauty & Delight",
    romanOrigin: "Vitruvius taught that proportion, harmony, and refined craft elevate a durable, functional building into a place that moves the human spirit.",
    eli5: "Think of it like the unmistakable calm thrill of holding a precision-milled camera or opening a beautifully typeset book.",
    digitalCraft: "In modern interfaces, Venustas lives in cohesive color tokens, disciplined typographic hierarchy, balanced negative space, authentic art direction, and snappy GPU-only micro-interactions that make the software feel unmistakably studio-crafted.",
    modernSignals: [
      "Unified :root design token system for color, spacing, type scale, and concentric radii",
      "Intentional visual rhythm across sections with authentic imagery and zero generic template slop",
      "Tactile, purposeful GPU motion that sharpens clarity and honors prefers-reduced-motion"
    ]
  }
];
