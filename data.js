/* Product and fabric data (from Webador capture). Edit here, pages render from it. */
/* INTERNAL (never rendered): two guesses to confirm with the client:
   1) Abigail Sectional photo was matched to this name by guess in the first draft.
   2) Claire Chair photo is a small dimension screenshot, not named on their current site.
   Item `note` fields are internal only; category `blurb` IS shown on products.html. */
var P = 'assets/products/', F = 'assets/fabrics/';
var CATEGORIES = [
  { id:'sectionals', name:'Sectionals', blurb:'Standard sectionals are 9 x 9 ft (108" x 108") but are fully customizable to your dimensions and configuration.', items:[
    { name:'Abigail Sectional', price:'$4,850.00', img:P+'abigail-sectional-ai.jpg', note:'INTERNAL: photo matched to this name by guess in first draft; styled room scene; confirm with client', variants:[
      { name:'Phoenix Pearl', img:P+'abigail-sectional-ai.jpg' },
      { name:'Hercules Navy', img:P+'abigail-sectional-hercules-navy-high.png', swatch:F+'herculesnavy-high.jpg' }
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
      dims:[['Overall height','34"'],['Front to back','32"'],['Width','30"'],['Back cushion','20"'],['Seat depth','19"'],['Seat height','20"']], variants:[
      { name:'Hailey Cotton', img:P+'deanna-chair-ai.jpg', swatch:F+'haileycotton-high.jpg' },
      { name:'Phoenix Beige', img:P+'deanna-chair-phoenix-beige-high.png', swatch:F+'pheonixbeige-high.jpg' },
      { name:'Sugarshack Natural', img:P+'deanna-chair-sugarshack-natural-high.png', swatch:F+'ss-natural-high.jpg' },
      { name:'Hailey Natural', img:P+'deanna-chair-hailey-natural-high.png', swatch:F+'haileynatural-high.jpg' },
      { name:'Meow Pebble', img:P+'deanna-chair-meow-pebble-high.png', swatch:F+'meowpebble-high.jpg' }
    ] },
    { name:'Emory Chair',   price:'$1,000.00', img:P+'emory-chair-ai.jpg', note:'INTERNAL: spelling Emory vs Emery unconfirmed; current site uses both',
      dims:[['Overall height','31"'],['Arm height','23"'],['Front to back','29"'],['Width','29"'],['Inside back','14"'],['Seat depth','24"'],['Seat height','18"']] },
    { name:'Estelle Chair', price:'$1,000.00' },
    { name:'Low Arm Cube Chair', price:null, img:P+'low-arm-cube-chair-ai.jpg' },
    { name:'Nash Chair',    price:'$1,000.00', img:P+'nash-chair-ai.jpg',
      dims:[['Overall height','37"'],['Front to back','36"'],['Width','32"'],['Back cushion','23"'],['Seat depth','24"'],['Seat height','19"']], variants:[
      { name:'Hailey Cotton', img:P+'nash-chair-ai.jpg', swatch:F+'haileycotton-high.jpg' },
      { name:'Sugarshack Hemp', img:P+'nash-chair-sugarshack-hemp-high.png', swatch:F+'ss-hemp-high.jpg' },
      { name:'Sugarshack Natural', img:P+'nash-chair-sugarshack-natural-high.png', swatch:F+'ss-natural-high.jpg' }
    ] },
    { name:'Terri Chair',   price:'$1,000.00', img:P+'terri-chair-ai-sugarshack-granite.jpg',
      dims:[['Overall height','36"'],['Front to back','29"'],['Width','28"'],['Back cushion','23"'],['Seat depth','24"'],['Seat height','19"']], variants:[
      { name:'Doyle', img:P+'terri-chair-ai-doyle.jpg', swatch:F+'thumbs/doyle-high.jpg' },
      { name:'Avany Garde Linen/Blue', img:P+'terri-chair-ai-ag-linen-blue.jpg', swatch:F+'thumbs/ag-linenblue-high.jpg' },
      { name:'Avany Garde Linen/Taupe', img:P+'terri-chair-ai-ag-linen-taupe.jpg', swatch:F+'thumbs/ag-linentaupe-high.jpg' },
      { name:'Avany Garde Navy', img:P+'terri-chair-ai-ag-navy.jpg', swatch:F+'thumbs/ag-navy-high.jpg' },
      { name:'Hailey Cotton', img:P+'terri-chair-ai-hailey-cotton.jpg', swatch:F+'thumbs/haileycotton-high.jpg' },
      { name:'Hailey Linen', img:P+'terri-chair-ai-hailey-linen.jpg', swatch:F+'thumbs/haileylinen-high.jpg' },
      { name:'Hailey Mocha', img:P+'terri-chair-ai-hailey-mocha.jpg', swatch:F+'thumbs/haileymocha-high.jpg' },
      { name:'Hailey Pewter', img:P+'terri-chair-ai-hailey-pewter.jpg', swatch:F+'thumbs/haileypewter-high.jpg' },
      { name:'Hailey Slate', img:P+'terri-chair-ai-hailey-slate.jpg', swatch:F+'thumbs/haileyslate-high.jpg' },
      { name:'Hailey Natural', img:P+'terri-chair-ai-hailey-natural.jpg', swatch:F+'thumbs/haileynatural-high.jpg' },
      { name:'Hercules Navy', img:P+'terri-chair-ai-hercules-navy.jpg', swatch:F+'thumbs/herculesnavy-high.jpg' },
      { name:'Hercules Pebble', img:P+'terri-chair-ai-hercules-pebble.jpg', swatch:F+'thumbs/herculespebble-high.jpg' },
      { name:'Hercules Pewter', img:P+'terri-chair-ai-hercules-pewter.jpg', swatch:F+'thumbs/herculespewter-high.jpg' },
      { name:'Hercules Silver', img:P+'terri-chair-ai-hercules-silver.jpg', swatch:F+'thumbs/herculessilver-high.jpg' },
      { name:'Hercules Spray', img:P+'terri-chair-ai-hercules-spray.jpg', swatch:F+'thumbs/herculesspray-high.jpg' },
      { name:'Hercules Steele', img:P+'terri-chair-ai-hercules-steele.jpg', swatch:F+'thumbs/herculessteele-high.jpg' },
      { name:'Meow Pebble', img:P+'terri-chair-ai-meow-pebble.jpg', swatch:F+'thumbs/meowpebble-high.jpg' },
      { name:'Meow Spa', img:P+'terri-chair-ai-meow-spa.jpg', swatch:F+'thumbs/meowspa-high.jpg' },
      { name:'Phoenix Beige', img:P+'terri-chair-ai-phoenix-beige.jpg', swatch:F+'thumbs/pheonixbeige-high.jpg' },
      { name:'Sugarshack Beach', img:P+'terri-chair-ai-ss-beach.jpg', swatch:F+'thumbs/ss-beach-high.jpg' },
      { name:'Sugarshack Beige', img:P+'terri-chair-ai-ss-beige.jpg', swatch:F+'thumbs/ss-beige-high.jpg' },
      { name:'Sugarshack Charcoal', img:P+'terri-chair-ai-ss-charcoal.jpg', swatch:F+'thumbs/ss-charcoal-high.jpg' },
      { name:'Sugarshack Cotton', img:P+'terri-chair-ai-ss-cotton.jpg', swatch:F+'thumbs/ss-cotton-high.jpg' },
      { name:'Sugarshack Hemp', img:P+'terri-chair-ai-ss-hemp.jpg', swatch:F+'thumbs/ss-hemp-high.jpg' },
      { name:'Sugarshack Natural', img:P+'terri-chair-ai-ss-natural.jpg', swatch:F+'thumbs/ss-natural-high.jpg' },
      { name:'Sugarshack Pearl', img:P+'terri-chair-ai-ss-pearl.jpg', swatch:F+'thumbs/ss-pearl-high.jpg' },
      { name:'Sugarshack Slate', img:P+'terri-chair-ai-ss-slate.jpg', swatch:F+'thumbs/ss-slate-high.jpg' },
      { name:'Sugarshack Spa', img:P+'terri-chair-ai-ss-spa.jpg', swatch:F+'thumbs/ss-spa-high.jpg' },
      { name:'Sugarshack Wedgewood', img:P+'terri-chair-ai-ss-wedgewood.jpg', swatch:F+'thumbs/ss-wedgewood-high.jpg' }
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

var FABRICS = [
  { fam:'Avany Garde', items:[['Linen/Blue','ag-linenblue-high.jpg'],['Linen/Taupe','ag-linentaupe-high.jpg'],['Navy','ag-navy-high.jpg']] },
  { fam:'Balsam Court', items:[] },
  { fam:'Chevy Grayson', items:[['Grayson','chevygrayson-high.jpg']] },
  { fam:'Cobblestone', items:[] },
  { fam:'Darwin', items:[] },
  { fam:'Doyle', items:[] },
  { fam:'Five by Five', items:[['Cotton',null]] },
  { fam:'Hailey', items:[['Cotton','haileycotton-high.jpg'],['Linen','haileylinen-high.jpg'],['Mocha','haileymocha-high.jpg'],['Pewter','haileypewter-high.jpg'],['Slate','haileyslate-high.jpg'],['Natural','haileynatural-high.jpg']] },
  { fam:'Hercules', items:[['Natural','herculesnatural-high.jpg'],['Navy','herculesnavy-high.jpg'],['Pebble','herculespebble-high.jpg'],['Pewter','herculespewter-high.jpg'],['Silver','herculessilver-high.jpg'],['Spray','herculesspray-high.jpg'],['Steele','herculessteele-high.jpg'],['Wheat','herculeswheat-high.jpg']] },
  { fam:'Leather', items:[] },
  { fam:'Linen', items:[['Alabaster','linenalabaster-high.jpg'],['Eggshell','lineneggshell-high.jpg'],['Robinsegg','linenrobinsegg-high.jpg']] },
  { fam:'Meow', items:[['Pebble','meowpebble-high.jpg'],['Spa','meowspa-high.jpg']] },
  { fam:'Monaco', items:[] },
  { fam:'Perf Beck', items:[] },
  { fam:'Phoenix', items:[['Beige','pheonixbeige-high.jpg'],['Pearl',null],['Pewter','phoenixpewter-high.jpg'],['Slate','phoenixslate-high.jpg']] },
  { fam:'Picadilly', items:[['Cream','picadillycream-high.jpg'],['Taupe','picadillytaupe-high.jpg']] },
  { fam:'Showbiz', items:[['Cloud','showbizcloud-high.jpg'],['Cotton','showbizcotton-high.jpg'],['Silver','showbizsilver-high.jpg']] },
  { fam:'Sugarshack', items:[['Ashe','ss-ashe-high.jpg'],['Beach','ss-beach-high.jpg'],['Beige','ss-beige-high.jpg'],['Charcoal','ss-charcoal-high.jpg'],['Cotton','ss-cotton-high.jpg'],['Hemp','ss-hemp-high.jpg'],['Natural','ss-natural-high.jpg'],['Navy','ss-navy-high.jpg'],['Pearl','ss-pearl-high.jpg'],['Slate','ss-slate-high.jpg'],['Spa','ss-spa-high.jpg'],['Wedgewood','ss-wedgewood-high.jpg']] },
  { fam:'Velveteen', items:[['Crest','velveteencrest-high.jpg'],['Dream','velveteendream-high.jpg'],['Midnight','velveteenmidnight-high.jpg'],['Star','velveteenstar-high.jpg']] },
  { fam:'Wild Dunes', items:[] }
];
