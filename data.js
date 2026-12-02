/* Product and fabric data (from Webador capture). Edit here, pages render from it. */
var P = 'assets/products/', F = 'assets/fabrics/';
var CATEGORIES = [
  { id:'sectionals', name:'Sectionals', items:[
    { name:'Abigail Sectional', price:'$4,850.00', img:P+'abigail-sectional.png', variants:[
      { name:'Phoenix Pearl', img:P+'abigail-sectional.png' },
      { name:'Hercules Navy', img:P+'abigail-sectional-hercules-navy-high.png', swatch:F+'herculesnavy-high.jpg' }
    ] },
    { name:'Carla Sectional',   price:'$4,850.00' },
    { name:'Promo Sectional',   price:'$4,850.00', img:P+'sectional2-high.png' }
  ]},
  { id:'sofas', name:'Sofas', items:[
    { name:'Abigail Sofa', price:'$2,350.00' },
    { name:'Carla Sofa',   price:'$2,350.00' },
    { name:'Nash Sofa',    price:'$2,350.00' },
    { name:'Promo Sofa',   price:'$2,350.00', img:P+'promosofa-high.jpg' }
  ]},
  { id:'chairs', name:'Chairs', items:[
    { name:'Abigail Chair', price:'$1,000.00' },
    { name:'Carla Chair',   price:'$1,000.00' },
    { name:'Claire Chair',  price:'$1,000.00', img:P+'claire-chair-screenshot-high.png' },
    { name:'Deanna Chair',  price:'$1,000.00', img:P+'deanna-chair-high.jpg', variants:[
      { name:'Hailey Cotton', img:P+'deanna-chair-high.jpg', swatch:F+'haileycotton-high.jpg' },
      { name:'Phoenix Beige', img:P+'deanna-chair-phoenix-beige-high.png', swatch:F+'pheonixbeige-high.jpg' },
      { name:'Sugarshack Natural', img:P+'deanna-chair-sugarshack-natural-high.png', swatch:F+'ss-natural-high.jpg' },
      { name:'Hailey Natural', img:P+'deanna-chair-hailey-natural-high.png', swatch:F+'haileynatural-high.jpg' },
      { name:'Meow Pebble', img:P+'deanna-chair-meow-pebble-high.png', swatch:F+'meowpebble-high.jpg' }
    ] },
    { name:'Emory Chair',   price:'$1,000.00' },
    { name:'Estelle Chair', price:'$1,000.00' },
    { name:'Nash Chair',    price:'$1,000.00', img:P+'nash-chair-high.png', variants:[
      { name:'Hailey Cotton', img:P+'nash-chair-high.png', swatch:F+'haileycotton-high.jpg' },
      { name:'Sugarshack Hemp', img:P+'nash-chair-sugarshack-hemp-high.png', swatch:F+'ss-hemp-high.jpg' },
      { name:'Sugarshack Natural', img:P+'nash-chair-sugarshack-natural-high.png', swatch:F+'ss-natural-high.jpg' }
    ] },
    { name:'Terri Chair',   price:'$1,000.00', img:P+'terri-chair-ai-sugarshack-granite.jpg', variants:[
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
    { name:'Westin Chair',  price:'$1,000.00', img:P+'westin-white-high.png' },
    { name:'Wynne Chair',   price:'$1,000.00', img:P+'wynne2-high.png' }
  ]},
  { id:'ottomans', name:'Ottomans', items:[
    { name:'Sumner Ottomans (Pair)', price:'$350.00', img:P+'sumner-high.jpg' },
    { name:'Round Ottoman',          price:null, img:P+'roundott-high.jpg' },
    { name:'Bench Ottoman',          price:null },
    { name:'Octagon Sumner Ottoman', price:null }
  ]},
  { id:'headboards', name:'Headboards', items:[] }
];

var FABRICS = [
  { fam:'Avany Garde', items:[['Linen/Blue','ag-linenblue-high.jpg'],['Linen/Taupe','ag-linentaupe-high.jpg'],['Navy','ag-navy-high.jpg']] },
  { fam:'Balsam Court', items:[] },
  { fam:'Cobblestone', items:[] },
  { fam:'Darwin', items:[] },
  { fam:'Doyle', items:[] },
  { fam:'Five by Five', items:[['Cotton',null]] },
  { fam:'Hailey', items:[['Cotton','haileycotton-high.jpg'],['Linen','haileylinen-high.jpg'],['Mocha','haileymocha-high.jpg'],['Pewter','haileypewter-high.jpg'],['Slate','haileyslate-high.jpg'],['Natural','haileynatural-high.jpg']] },
  { fam:'Hercules', items:[['Navy','herculesnavy-high.jpg'],['Pebble','herculespebble-high.jpg'],['Pewter','herculespewter-high.jpg'],['Silver','herculessilver-high.jpg'],['Spray','herculesspray-high.jpg'],['Steele','herculessteele-high.jpg']] },
  { fam:'Leather', items:[] },
  { fam:'Linen', items:[] },
  { fam:'Meow', items:[['Pebble','meowpebble-high.jpg'],['Spa','meowspa-high.jpg']] },
  { fam:'Monaco', items:[] },
  { fam:'Perf Beck', items:[] },
  { fam:'Phoenix', items:[['Beige','pheonixbeige-high.jpg'],['Pearl',null]] },
  { fam:'Sugarshack', items:[['Beach','ss-beach-high.jpg'],['Beige','ss-beige-high.jpg'],['Charcoal','ss-charcoal-high.jpg'],['Cotton','ss-cotton-high.jpg'],['Hemp','ss-hemp-high.jpg'],['Natural','ss-natural-high.jpg'],['Pearl','ss-pearl-high.jpg'],['Slate','ss-slate-high.jpg'],['Spa','ss-spa-high.jpg'],['Wedgewood','ss-wedgewood-high.jpg']] },
  { fam:'Wild Dunes', items:[] }
];
