/* Product and fabric data (from Webador capture). Edit here, pages render from it. */
/* INTERNAL (never rendered): two guesses to confirm with the client:
   1) Abigail Sectional photo was matched to this name by guess in the first draft.
   2) Claire Chair photo is a small dimension screenshot, not named on their current site.
   Item `note` fields are internal only; category `blurb` IS shown on products.html. */
var P = 'assets/products/', F = 'assets/fabrics/';
/* Seating categories get the 64-fabric picker in the product dialog (headboards do not).
   Per-item picker data (seating only):
     fabric:     board fabric shown in the item's main photo, "Family, Color" (only where known)
     realPhotos: { "Family, Color": real photo of THIS product in that board fabric } (real photos only, no AI images)
     previewDir: folder of AI previews of THIS product, one per board fabric: previewDir + <fabric slug>.jpg
                 (slug = board image name, e.g. 'hailey-cotton'). Shown captioned "Preview in ..."; realPhotos win.
   `variants` arrays are kept as data only; they are no longer rendered as chips. */
var SEATING_CATS = ['sectionals','sofas','chairs','ottomans'];
var CATEGORIES = [
  { id:'sectionals', name:'Sectionals', blurb:'Standard sectionals are 9 x 9 ft (108" x 108") but are fully customizable to your dimensions and configuration.', items:[
    { name:'Abigail Sectional', price:'$4,850.00', img:P+'abigail-sectional-ai.jpg', note:'INTERNAL: photo matched to this name by guess in first draft; styled room scene; confirm with client',
      fabric:'Phoenix, Pearl', previewDir:'assets/previews/abigail-sectional/' /* INTERNAL: main-photo fabric is a guess, see note above */,
      realPhotos:{ 'Hercules, Navy':P+'abigail-sectional-hercules-navy-high.png' }, variants:[
      { name:'Phoenix Pearl', img:P+'abigail-sectional-ai.jpg', swatch:F+'board/phoenix-pearl.jpg' },
      { name:'Hercules Navy', img:P+'abigail-sectional-hercules-navy-high.png', swatch:F+'board/hercules-navy.jpg' }
    ] },
    { name:'Carla Sectional',   price:'$4,850.00' },
    { name:'Promo Sectional',   price:'$4,850.00', img:P+'promo-sectional-ai.jpg' }
  ]},
  { id:'sofas', name:'Sofas', blurb:'Sofa length is customizable up to 100" at no extra charge. There is an upcharge to customize depth, or length over 100".', items:[
    { name:'Abigail Sofa', price:'$2,350.00' },
    { name:'Carla Sofa',   price:'$2,350.00' },
    { name:'Cube Sofa',    price:null, img:P+'cube-sofa-ai.jpg' },
    { name:'Nash Sofa',    price:'$2,350.00', img:P+'nash-sofa-ai.jpg',
      desc:'You will love the classic lines of this traditional sofa with English roll arms.',
      dims:[['Overall height','34"'],['Front to back','34"'],['Side to side','88"'],['Back cushion','20"'],['Seat depth','22.5"'],['Seat height','20"']] },
    { name:'Promo Sofa',   price:'$2,350.00', img:P+'promo-sofa-ai.jpg',
      desc:'No matter what your style, this sofa can complement your decor.' },
    { name:'Restoration Sofa', price:null, img:P+'restoration-sofa-ai.jpg',
      desc:'The sloped arms give a unique look to casual comfort.',
      dims:[['Overall height','34"'],['Front to back','39"'],['Side to side','90"'],['Back cushion','18"'],['Seat depth','23"'],['Seat height','18"']] },
    { name:'Terri Sofa',   price:null, img:P+'terri-sofa-ai.jpg' },
    { name:'Westin Sofa',  price:null, img:P+'westin-sofa-ai.jpg',
      desc:'One of our most popular sofas, it has a high back for maximum comfort.',
      dims:[['Overall height','38"'],['Front to back','38"'],['Side to side','90"'],['Back cushion','20"'],['Seat depth','23"'],['Seat height','25"']] }
  ]},
  { id:'chairs', name:'Chairs', items:[
    { name:'Abigail Chair', price:'$1,000.00' },
    { name:'Carla Chair',   price:'$1,000.00' },
    { name:'Claire Chair',  price:'$1,000.00', img:P+'claire-chair-ai.jpg', note:'INTERNAL: photo is a small dimension screenshot; not named on their current site; confirm it is Claire' },
    { name:'Cube Chair',    price:null, img:P+'cube-chair-ai.jpg',
      dims:[['Width','29.5"'],['Front to back','32.5"'],['Arm height','31"'],['Back cushion','18"'],['Seat depth','19"'],['Seat height','20"']] },
    { name:'Deanna Chair',  price:'$1,000.00', img:P+'deanna-chair-ai.jpg',
      dims:[['Overall height','34"'],['Front to back','32"'],['Width','30"'],['Back cushion','20"'],['Seat depth','19"'],['Seat height','20"']],
      fabric:'Hailey, Cotton', previewDir:'assets/previews/deanna-chair/',
      realPhotos:{ 'Hailey, Cotton':P+'deanna-chair-high.jpg', 'Phoenix, Beige':P+'deanna-chair-phoenix-beige-high.png', 'Sugarshack, Natural':P+'deanna-chair-sugarshack-natural-high.png',
                   'Hailey, Natural':P+'deanna-chair-hailey-natural-high.png', 'Meow, Pebble':P+'deanna-chair-meow-pebble-high.png' }, variants:[
      { name:'Hailey Cotton', img:P+'deanna-chair-ai.jpg', swatch:F+'board/hailey-cotton.jpg' },
      { name:'Phoenix Beige', img:P+'deanna-chair-phoenix-beige-high.png', swatch:F+'board/phoenix-beige.jpg' },
      { name:'Sugarshack Natural', img:P+'deanna-chair-sugarshack-natural-high.png', swatch:F+'board/sugarshack-natural.jpg' },
      { name:'Hailey Natural', img:P+'deanna-chair-hailey-natural-high.png', swatch:F+'board/hailey-natural.jpg' },
      { name:'Meow Pebble', img:P+'deanna-chair-meow-pebble-high.png', swatch:F+'board/meow-pebble.jpg' }
    ] },
    { name:'Emory Chair',   price:'$1,000.00', img:P+'emory-chair-ai.jpg', note:'INTERNAL: spelling Emory vs Emery unconfirmed; current site uses both',
      dims:[['Overall height','31"'],['Arm height','23"'],['Front to back','29"'],['Width','29"'],['Inside back','14"'],['Seat depth','24"'],['Seat height','18"']] },
    { name:'Estelle Chair', price:'$1,000.00' },
    { name:'Low Arm Cube Chair', price:null, img:P+'low-arm-cube-chair-ai.jpg' },
    { name:'Nash Chair',    price:'$1,000.00', img:P+'nash-chair-ai.jpg',
      dims:[['Overall height','37"'],['Front to back','36"'],['Width','32"'],['Back cushion','23"'],['Seat depth','24"'],['Seat height','19"']],
      fabric:'Hailey, Cotton',
      realPhotos:{ 'Hailey, Cotton':P+'nash-chair-high.png', 'Sugarshack, Hemp':P+'nash-chair-sugarshack-hemp-high.png', 'Sugarshack, Natural':P+'nash-chair-sugarshack-natural-high.png' }, variants:[
      { name:'Hailey Cotton', img:P+'nash-chair-ai.jpg', swatch:F+'board/hailey-cotton.jpg' },
      { name:'Sugarshack Hemp', img:P+'nash-chair-sugarshack-hemp-high.png', swatch:F+'board/sugarshack-hemp.jpg' },
      { name:'Sugarshack Natural', img:P+'nash-chair-sugarshack-natural-high.png', swatch:F+'board/sugarshack-natural.jpg' }
    ] },
    { name:'Terri Chair',   price:'$1,000.00', img:P+'terri-chair-ai-ss-beige.jpg' /* INTERNAL 2026-12-18: was terri-chair-ai-sugarshack-granite.jpg (Granite not on board); real terri-chair-sugarshack-beige-high.png is only 399x400, too soft for the card grid */,
      dims:[['Overall height','36"'],['Front to back','29"'],['Width','28"'],['Back cushion','23"'],['Seat depth','24"'],['Seat height','19"']],
      fabric:'Sugarshack, Beige',
      realPhotos:{ 'Meow, Spa':P+'terri-chair-meow-spa-high.png', 'Sugarshack, Beige':P+'terri-chair-sugarshack-beige-high.png' }, variants:[
      { name:'Doyle', img:P+'terri-chair-ai-doyle.jpg', swatch:null, oldSwatch:F+'thumbs/doyle-high.jpg' } /* INTERNAL: colorway unknown (white w/ grey stripe), not matched to a board Doyle; image hidden, name chip only */,
      { name:'Avant Garde Linen/Blue', img:P+'terri-chair-ai-ag-linen-blue.jpg', swatch:F+'board/avant-garde-linen-blue.jpg' },
      { name:'Avant Garde Linen/Taupe', img:P+'terri-chair-ai-ag-linen-taupe.jpg', swatch:F+'board/avant-garde-linen-taupe.jpg' },
      { name:'Avant Garde Navy', img:P+'terri-chair-ai-ag-navy.jpg', swatch:F+'board/avant-garde-navy.jpg' },
      { name:'Hailey Cotton', img:P+'terri-chair-ai-hailey-cotton.jpg', swatch:F+'board/hailey-cotton.jpg' },
      { name:'Hailey Linen', img:P+'terri-chair-ai-hailey-linen.jpg', swatch:F+'board/hailey-linen.jpg' },
      { name:'Hailey Mocha', img:P+'terri-chair-ai-hailey-mocha.jpg', swatch:F+'board/hailey-mocha.jpg' },
      { name:'Hailey Pewter', img:P+'terri-chair-ai-hailey-pewter.jpg', swatch:F+'board/hailey-pewter.jpg' },
      { name:'Hailey Slate', img:P+'terri-chair-ai-hailey-slate.jpg', swatch:F+'board/hailey-slate.jpg' },
      { name:'Hailey Natural', img:P+'terri-chair-ai-hailey-natural.jpg', swatch:F+'board/hailey-natural.jpg' },
      { name:'Hercules Navy', img:P+'terri-chair-ai-hercules-navy.jpg', swatch:F+'board/hercules-navy.jpg' },
      { name:'Hercules Pebble', img:P+'terri-chair-ai-hercules-pebble.jpg', swatch:F+'board/hercules-pebble.jpg' },
      { name:'Hercules Pewter', img:P+'terri-chair-ai-hercules-pewter.jpg', swatch:F+'board/hercules-pewter.jpg' },
      { name:'Hercules Silver', img:P+'terri-chair-ai-hercules-silver.jpg', swatch:F+'board/hercules-silver.jpg' },
      { name:'Hercules Spray', img:P+'terri-chair-ai-hercules-spray.jpg', swatch:F+'board/hercules-spray.jpg' },
      { name:'Hercules Steel', img:P+'terri-chair-ai-hercules-steele.jpg', swatch:F+'board/hercules-steel.jpg' },
      { name:'Meow Pebble', img:P+'terri-chair-ai-meow-pebble.jpg', swatch:F+'board/meow-pebble.jpg' },
      { name:'Meow Spa', img:P+'terri-chair-ai-meow-spa.jpg', swatch:F+'board/meow-spa.jpg' },
      { name:'Phoenix Beige', img:P+'terri-chair-ai-phoenix-beige.jpg', swatch:F+'board/phoenix-beige.jpg' },
      { name:'Sugarshack Beach', img:P+'terri-chair-ai-ss-beach.jpg', swatch:F+'board/sugarshack-beach.jpg' },
      { name:'Sugarshack Beige', img:P+'terri-chair-ai-ss-beige.jpg', swatch:F+'board/sugarshack-beige.jpg' },
      { name:'Sugarshack Charcoal', img:P+'terri-chair-ai-ss-charcoal.jpg', swatch:F+'board/sugarshack-charcoal.jpg' },
      { name:'Sugarshack Cotton', img:P+'terri-chair-ai-ss-cotton.jpg', swatch:F+'thumbs/ss-cotton-high.jpg', hidden:true } /* INTERNAL: not on the 64-swatch board; hidden */,
      { name:'Sugarshack Hemp', img:P+'terri-chair-ai-ss-hemp.jpg', swatch:F+'board/sugarshack-hemp.jpg' },
      { name:'Sugarshack Natural', img:P+'terri-chair-ai-ss-natural.jpg', swatch:F+'board/sugarshack-natural.jpg' },
      { name:'Sugarshack Pearl', img:P+'terri-chair-ai-ss-pearl.jpg', swatch:F+'board/sugarshack-pearl.jpg' },
      { name:'Sugarshack Slate', img:P+'terri-chair-ai-ss-slate.jpg', swatch:F+'board/sugarshack-slate.jpg' },
      { name:'Sugarshack Spa', img:P+'terri-chair-ai-ss-spa.jpg', swatch:F+'board/sugarshack-spa.jpg' },
      { name:'Sugarshack Wedgewood', img:P+'terri-chair-ai-ss-wedgewood.jpg', swatch:F+'board/sugarshack-wedgewood.jpg' }
    ] },
    { name:'Westin Chair',  price:'$1,000.00', img:P+'westin-chair-ai.jpg',
      dims:[['Overall height','38"'],['Front to back','37"'],['Width','30.5"'],['Back cushion','24"'],['Seat depth','24"'],['Seat height','18.5"']] },
    { name:'Wynne Chair',   price:'$1,000.00', img:P+'wynne-chair-ai.jpg',
      dims:[['Overall height','37"'],['Front to back','37"'],['Width','30"'],['Back cushion','18.5"'],['Seat depth','22"'],['Seat height','20"']] }
  ]},
  { id:'ottomans', name:'Ottomans', items:[
    { name:'Sumner Ottomans (Pair)', price:'$350.00', img:P+'sumner-ottomans-ai.jpg' },
    { name:'Round Ottoman',          price:null, img:P+'round-ottoman-ai.jpg' },
    { name:'Bench Ottoman',          price:null },
    { name:'Octagon Sumner Ottoman', price:null }
  ]},
  { id:'headboards', name:'Headboards', blurb:'We specialize in oversized headboards and upholstered wall panels. Contact us to design your own.', items:[
    { name:'Arched Headboard',       price:null, img:P+'headboard-arch-ai.jpg', note:'INTERNAL: name confirmed by David on the Dec 9, 2026 call; sizes and prices still pending' },
    { name:'Velvet Panel Headboard', price:null, img:P+'headboard-velvet-panel-ai.jpg', note:'INTERNAL: name confirmed by David on the Dec 9, 2026 call; sizes and prices still pending' },
    { name:'Cut-Corner Headboard',   price:null, img:P+'headboard-cut-corner-ai.jpg', note:'INTERNAL: name confirmed by David on the Dec 9, 2026 call; sizes and prices still pending' },
    { name:'Nailhead Headboard',     price:null, img:P+'headboard-nailhead-ai.jpg', note:'INTERNAL: name confirmed by David on the Dec 9, 2026 call; sizes and prices still pending' }
  ]}
];

/* Fabric color-family filter (fabrics.html). Order = button order. */
var FABRIC_COLORS = [
  { id:'whites',    name:'Whites & Creams' },
  { id:'neutrals',  name:'Neutrals & Tans' },
  { id:'greys',     name:'Greys & Charcoals' },
  { id:'blues',     name:'Blues & Teals' },
  { id:'greens',    name:'Greens' },
  { id:'patterns',  name:'Patterns & Stripes' }
];
/* FABRICS = exactly the 64 approved board swatches (swatches-board/manifest.md, #1-#64, same order).
   Item shape: [color name, image path under assets/fabrics/, color-family id from FABRIC_COLORS].
   INTERNAL change notes vs the old list (2026-12-18, never rendered):
   - Images now come from assets/fabrics/board/<slug>.jpg (600x600). Old fabric images are kept on disk, unused here.
   - "Avany Garde" typo -> "Avant Garde"; "Five by Five" -> "5x5"; "Chevy Grayson" family -> "Chevy"; Hercules "Steele" -> "Steel".
   - Removed (not on the board): empty families Balsam Court, Leather, Perf Beck; Picadilly Taupe; Sugarshack Cotton; Velveteen Midnight.
   - Placeholders "Five by Five Cotton" and "Phoenix Pearl" now use their board photos (5x5 Cotton, Phoenix Pearl).
   - Cobblestone, Darwin, Doyle, Monaco, Wild Dunes, 5x5 Pearl/Seabreeze, Velveteen Navy now have swatches.
   - New on the board: Hercules Beach, Macarena Gray, Sugarshack Mist. */
var FABRICS = [
  { fam:'5x5', items:[['Cotton','board/5x5-cotton.jpg','whites'],['Pearl','board/5x5-pearl.jpg','neutrals'],['Seabreeze','board/5x5-seabreeze.jpg','greens']] },
  { fam:'Avant Garde', items:[['Linen/Blue','board/avant-garde-linen-blue.jpg','patterns'],['Linen/Taupe','board/avant-garde-linen-taupe.jpg','patterns'],['Navy','board/avant-garde-navy.jpg','patterns']] },
  { fam:'Chevy', items:[['Grayson','board/chevy-grayson.jpg','patterns']] },
  { fam:'Cobblestone', items:[['Spa','board/cobblestone-spa.jpg','patterns']] },
  { fam:'Darwin', items:[['Natural','board/darwin-natural.jpg','patterns']] },
  { fam:'Doyle', items:[['Grayeige','board/doyle-grayeige.jpg','patterns'],['Natural','board/doyle-natural.jpg','patterns'],['Pewter','board/doyle-pewter.jpg','patterns'],['Sky','board/doyle-sky.jpg','patterns']] },
  { fam:'Hailey', items:[['Cotton','board/hailey-cotton.jpg','whites'],['Linen','board/hailey-linen.jpg','neutrals'],['Mocha','board/hailey-mocha.jpg','neutrals'],['Natural','board/hailey-natural.jpg','neutrals'],['Pewter','board/hailey-pewter.jpg','greys'],['Slate','board/hailey-slate.jpg','greys']] },
  { fam:'Hercules', items:[['Beach','board/hercules-beach.jpg','neutrals'],['Natural','board/hercules-natural.jpg','whites'],['Navy','board/hercules-navy.jpg','blues'],['Pebble','board/hercules-pebble.jpg','neutrals'],['Pewter','board/hercules-pewter.jpg','greys'],['Silver','board/hercules-silver.jpg','greys'],['Spray','board/hercules-spray.jpg','greens'],['Steel','board/hercules-steel.jpg','greys'],['Wheat','board/hercules-wheat.jpg','neutrals']] },
  { fam:'Linen', items:[['Alabaster','board/linen-alabaster.jpg','neutrals'],['Eggshell','board/linen-eggshell.jpg','whites'],['Robinsegg','board/linen-robinsegg.jpg','blues']] },
  { fam:'Macarena', items:[['Gray','board/macarena-gray.jpg','greys']] },
  { fam:'Meow', items:[['Pebble','board/meow-pebble.jpg','patterns'],['Spa','board/meow-spa.jpg','patterns']] },
  { fam:'Monaco', items:[['Charcoal','board/monaco-charcoal.jpg','greys'],['Emerald','board/monaco-emerald.jpg','greens'],['Navy','board/monaco-navy.jpg','blues'],['Sky','board/monaco-sky.jpg','blues'],['Taupe','board/monaco-taupe.jpg','neutrals']] },
  { fam:'Phoenix', items:[['Beige','board/phoenix-beige.jpg','neutrals'],['Pearl','board/phoenix-pearl.jpg','whites'],['Pewter','board/phoenix-pewter.jpg','greys'],['Slate','board/phoenix-slate.jpg','greys']] },
  { fam:'Picadilly', items:[['Cream','board/picadilly-cream.jpg','patterns']] },
  { fam:'Showbiz', items:[['Cloud','board/showbiz-cloud.jpg','whites'],['Cotton','board/showbiz-cotton.jpg','whites'],['Silver','board/showbiz-silver.jpg','greys']] },
  { fam:'Sugarshack', items:[['Ashe','board/sugarshack-ashe.jpg','greys'],['Beach','board/sugarshack-beach.jpg','neutrals'],['Beige','board/sugarshack-beige.jpg','neutrals'],['Charcoal','board/sugarshack-charcoal.jpg','greys'],['Hemp','board/sugarshack-hemp.jpg','neutrals'],['Mist','board/sugarshack-mist.jpg','greys'],['Natural','board/sugarshack-natural.jpg','whites'],['Navy','board/sugarshack-navy.jpg','blues'],['Pearl','board/sugarshack-pearl.jpg','whites'],['Slate','board/sugarshack-slate.jpg','greys'],['Spa','board/sugarshack-spa.jpg','greens'],['Wedgewood','board/sugarshack-wedgewood.jpg','blues']] },
  { fam:'Velveteen', items:[['Crest','board/velveteen-crest.jpg','neutrals'],['Dream','board/velveteen-dream.jpg','greys'],['Navy','board/velveteen-navy.jpg','blues'],['Star','board/velveteen-star.jpg','greys']] },
  { fam:'Wild Dunes', items:[['Natural','board/wild-dunes-natural.jpg','whites']] }
];
