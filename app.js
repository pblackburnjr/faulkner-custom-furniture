/* ==== SITE CONFIG: ready-but-hidden features. Flip a flag to turn one on. ==== */
var SITE_CONFIG = {
  showStartingAtPrices: false,      // set true to label prices "Starting at $X" on cards and in the product dialog
  startingAtLabel: 'Starting at',
  showReviews: false,               // set true to show the reviews section on Home once real reviews are added
  reviews: []                       // e.g. { quote:'...', name:'Customer name', detail:'Sofa, Lincolnton NC' } (real, permitted quotes only)
};
/* ============================================================================ */
(function(){
  var $ = function(s,r){return (r||document).querySelector(s)};
  var esc = function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&'+'amp;','<':'&'+'lt;','>':'&'+'gt;','"':'&'+'quot;'}[c]})};
  // fabric preview disclaimer (approved wording, Dec 19 2026): used on Products (below toolbar) and in the detail dialog
  var DISCLAIMER_HTML = '<strong>About our fabric previews:</strong> The furniture previews on this site are digital images that show how a fabric may look on each piece. Colors, texture, and pattern may look different on screen than they do in person, and screens and lighting can change how colors appear. Fabric can also vary slightly from one production run to the next. For the truest look at a color and texture, contact us for samples before you order.';

  // mobile menu
  var tg = $('.nav-toggle'), nav = $('.nav'), hdr = $('.site-header');
  if(tg && nav){
    var setNav = function(o){ if(o){nav.classList.add('open')}else{nav.classList.remove('open')} tg.setAttribute('aria-expanded',o); };
    var isOpen = function(){ return nav.classList.contains('open'); };
    tg.addEventListener('click',function(){ setNav(!isOpen()); });
    nav.addEventListener('click',function(e){ if(e.target.closest('a')) setNav(false); });
    document.addEventListener('click',function(e){ if(isOpen() && hdr && !hdr.contains(e.target)) setNav(false); });
    document.addEventListener('keydown',function(e){ if(isOpen() && (e.key==='Escape'||e.key==='Esc')){ setNav(false); tg.focus(); } });
  }

  // header "Request a quote" buttons (injected here so all 8 pages get them)
  if(nav && !$('.nav-cta',nav)){
    var nc = document.createElement('a'); nc.className = 'nav-cta'; nc.href = 'contact.html#quote'; nc.textContent = 'Request a quote';
    nav.appendChild(nc);
  }
  if(tg && !$('.hdr-cta')){
    var hc = document.createElement('a'); hc.className = 'hdr-cta'; hc.href = 'contact.html#quote'; hc.textContent = 'Get a quote';
    tg.parentNode.insertBefore(hc, tg);
  }

  var HAS_DATA = typeof CATEGORIES!=='undefined' && typeof FABRICS!=='undefined';
  var slugify = function(s){ return String(s||'').toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); };
  var params = new URLSearchParams(location.search);

  function priceText(p){ return p ? (SITE_CONFIG.showStartingAtPrices ? SITE_CONFIG.startingAtLabel+' '+p : p) : 'Custom quote'; }
  // price markup: real prices as text, null prices as a consistent "Custom quote" pill
  function priceHtml(p){ return p ? esc(priceText(p)) : '<span class="pill-quote">Custom quote</span>'; }
  function pic(it){
    return it.img ? '<img src="'+it.img+'" alt="'+esc(it.name)+'" loading="lazy">'
                  : '<div class="nophoto">[PLACEHOLDER: photo of '+esc(it.name)+']</div>';
  }
  // fab (optional): a fabric from FLIST; photographed seating cards then show their preview in that fabric
  // o.fav: add a Save button (products.html)
  function card(it, fab, o){
    var open = 'type="button" data-detail="'+esc(it.name)+'"';
    var pv = fab && it.img && it.previewDir && isSeatItem(it);
    var img = pv ? '<img src="'+it.previewDir+fab.slug+'.jpg" alt="'+esc('Preview of '+it.name+' in '+fab.label)+'" loading="lazy" data-fallback="'+esc(it.img)+'">' : pic(it);
    var fav = o && o.fav && it.img ? favBtn(it.name, pv ? fab.slug : '', 'fav-card') : '';
    return '<article class="card'+(pv?' has-pv':'')+'" id="piece-'+slugify(it.name)+'" data-piece="'+esc(it.name)+'">'+fav+'<button class="pic" '+open+' aria-label="View details for '+esc(it.name)+'">'+img+'</button><div class="body">'+
      (pv ? '<p class="card-pv">Preview in '+esc(fab.label)+'</p>' : '')+
      '<h3><button class="name-open" '+open+'>'+esc(it.name)+'</button></h3><div class="price">'+priceHtml(it.price)+'</div>'+
      '<div class="actions"><button class="btn ghost" data-detail="'+esc(it.name)+'">View details</button></div></div></article>';
  }
  function allItems(){
    if(!HAS_DATA) return [];
    var a=[]; CATEGORIES.forEach(function(c){c.items.forEach(function(i){i.cat=c.name;i.catId=c.id;a.push(i)})}); return a;
  }
  allItems(); // tags every item with cat/catId up front (card() and the catalog rely on catId)
  function isSeatItem(it){ return typeof SEATING_CATS!=='undefined' && SEATING_CATS.indexOf(it.catId)>-1; }
  // all 64 board swatches, flat
  var FLIST = [];
  if(HAS_DATA) FABRICS.forEach(function(f){ f.items.forEach(function(s){
    FLIST.push({ fam:f.fam, color:s[0], img:F+s[1], tag:s[2]||'', label:f.fam+', '+s[0],
      slug:s[1].replace(/^board\//,'').replace(/\.jpg$/,'') });
  }); });
  // accepts a slug ("doyle-sky") or a label ("Doyle, Sky" / "Doyle Sky" / "Doyle - Sky")
  function findFabric(v){
    if(!v) return null; var k = slugify(v);
    return FLIST.filter(function(x){ return x.slug===k || slugify(x.label)===k; })[0] || null;
  }
  // accepts a piece name or slug
  function findPiece(v){
    if(!v) return null; var k = slugify(v);
    return allItems().filter(function(i){ return slugify(i.name)===k; })[0] || null;
  }
  // broken preview -> fall back once to the product photo (no retry loop)
  document.addEventListener('error',function(e){
    var t = e.target; if(!t || t.tagName!=='IMG' || !t.hasAttribute('data-fallback')) return;
    var fb = t.getAttribute('data-fallback'); t.removeAttribute('data-fallback'); t.src = fb;
    var c = t.closest('.card');
    if(c){ var cap = $('.card-pv',c); if(cap) cap.remove(); var fv = $('[data-fav-piece]',c); if(fv) setFavTarget(fv, fv.getAttribute('data-fav-piece'), ''); }
  }, true);

  // ---- saved favorites (localStorage "faulkner_favorites_v1"), deduped by piece + fabric ----
  var FAV_KEY = 'faulkner_favorites_v1', favMem = [], favSubs = [];
  var HEART_OFF = '♡', HEART_ON = '♥︎';
  var favId = function(piece, slug){ return slugify(piece)+'::'+(slug||''); };
  function favLoad(){
    var raw = null;
    try{ raw = JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); }catch(err){ raw = favMem; }
    if(!Array.isArray(raw)) raw = [];
    var seen = {};
    return raw.filter(function(f){
      if(!f || typeof f.piece!=='string' || !f.piece) return false;
      var k = favId(f.piece, f.fabric); if(seen[k]) return false; seen[k] = 1; f.key = k; f.fabric = f.fabric || ''; return true;
    });
  }
  function favStore(list){
    favMem = list;
    try{ localStorage.setItem(FAV_KEY, JSON.stringify(list)); }catch(err){ /* storage blocked: keep in memory for this page */ }
    favNotify();
  }
  function favHas(piece, slug){ var k = favId(piece, slug); return favLoad().some(function(f){ return f.key===k; }); }
  function favToggle(piece, slug){
    var k = favId(piece, slug), list = favLoad(), had = list.some(function(f){ return f.key===k; });
    favStore(had ? list.filter(function(f){ return f.key!==k; }) : list.concat([{ key:k, piece:piece, fabric:slug||'', added:Date.now() }]));
  }
  function favRemove(k){ favStore(favLoad().filter(function(f){ return f.key!==k; })); }
  // display info for one saved favorite
  function favView(f){
    var it = findPiece(f.piece), fb = findFabric(f.fabric);
    return { key:f.key, name: it ? it.name : f.piece, fab: fb, fabText: fb ? fb.label : 'Default studio photo',
      thumb: it && fb && it.previewDir ? it.previewDir+fb.slug+'.jpg' : (it && it.img) || '', fallback: (it && it.img) || '' };
  }
  function favLine(v){ return v.name+' (fabric: '+(v.fab ? v.fab.label : 'default studio photo, fabric not chosen yet')+')'; }
  function favListHtml(list){
    return list.map(function(f){
      var v = favView(f);
      var img = v.thumb ? '<img src="'+esc(v.thumb)+'" alt="" width="900" height="675" loading="lazy"'+(v.fallback && v.fallback!==v.thumb ? ' data-fallback="'+esc(v.fallback)+'"' : '')+'>' : '<span class="fav-noimg" aria-hidden="true"></span>';
      return '<li class="fav-item">'+img+'<div class="fav-meta"><strong>'+esc(v.name)+'</strong><span>'+esc(v.fabText)+'</span></div>'+
        '<button type="button" class="fav-x" data-fav-remove="'+esc(v.key)+'" aria-label="Remove '+esc(v.name+', '+v.fabText)+' from saved">&times;</button></li>';
    }).join('');
  }
  function favBtn(piece, slug, cls){
    return '<button type="button" class="fav-btn'+(cls ? ' '+cls : '')+'" data-fav-piece="'+esc(piece)+'" data-fav-fabric="'+esc(slug||'')+'" aria-pressed="false">'+
      '<span class="fav-ic" aria-hidden="true">'+HEART_OFF+'</span><span class="fav-t">Save</span></button>';
  }
  function paintFav(b){
    var piece = b.getAttribute('data-fav-piece'), slug = b.getAttribute('data-fav-fabric') || '', on = favHas(piece, slug), fb = findFabric(slug);
    b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-label', 'Save '+piece+(fb ? ' in '+fb.label : ', default studio photo')+' to favorites');
    var ic = $('.fav-ic',b), t = $('.fav-t',b);
    if(ic) ic.textContent = on ? HEART_ON : HEART_OFF;
    if(t) t.textContent = on ? 'Saved' : 'Save';
  }
  function setFavTarget(b, piece, slug){ if(!b) return; b.setAttribute('data-fav-piece', piece); b.setAttribute('data-fav-fabric', slug||''); paintFav(b); }
  function favNotify(){
    document.querySelectorAll('[data-fav-piece]').forEach(paintFav);
    var list = favLoad(); favSubs.forEach(function(fn){ fn(list); });
  }
  // capture phase: Save never bubbles into the card/modal open handlers
  document.addEventListener('click',function(e){
    var b = e.target.closest && e.target.closest('[data-fav-piece],[data-fav-remove],[data-fav-clear]'); if(!b) return;
    e.stopPropagation();
    if(b.hasAttribute('data-fav-piece')) favToggle(b.getAttribute('data-fav-piece'), b.getAttribute('data-fav-fabric'));
    else if(b.hasAttribute('data-fav-remove')){
      // keep keyboard focus inside the list after removal
      var li = b.closest('li'), ul = li && li.parentNode, idx = ul ? Array.prototype.indexOf.call(ul.children, li) : -1;
      favRemove(b.getAttribute('data-fav-remove'));
      if(ul){ var xs = ul.querySelectorAll('.fav-x'); var nx = xs[Math.min(idx, xs.length-1)]; if(nx) nx.focus(); }
    }
    else favStore([]);
  }, true);
  window.addEventListener('storage',function(e){ if(e.key===FAV_KEY) favNotify(); });

  // home featured
  var feat = $('#featured');
  if(feat){
    var names=['Abigail Sectional','Promo Sofa','Terri Chair','Sumner Ottomans (Pair)'];
    feat.innerHTML = allItems().filter(function(i){return names.indexOf(i.name)>-1}).map(function(i){return card(i);}).join('');
  }

  // home: "Try 64 Fabrics Live" spotlight
  var spot = $('[data-spotlight]');
  if(spot && HAS_DATA){
    var SP_PIECES = ['Westin Sofa','Deanna Chair','Abigail Sectional','Round Ottoman'].map(findPiece).filter(function(i){ return i && i.previewDir; });
    var SP_FABS = ['doyle-sky','chevy-grayson','avant-garde-navy','hailey-natural','sugarshack-beige','meow-spa','wild-dunes-natural',
      'hercules-navy','linen-robinsegg','monaco-emerald','hailey-cotton','sugarshack-charcoal'].map(findFabric).filter(Boolean);
    if(SP_PIECES.length && SP_FABS.length){
      var sp = { p:SP_PIECES[0], f:SP_FABS[0], layer:0, token:0 };
      var spSrc = function(p,f){ return p.previewDir+f.slug+'.jpg'; };
      var spPre = {};
      var preload = function(p,f){ var u = spSrc(p,f); if(spPre[u]) return; var im = new Image(); im.src = u; spPre[u] = im; };
      spot.innerHTML =
        '<div class="spot-stage">'+
          '<div class="spot-frame">'+
            '<img class="spot-img on" src="'+spSrc(sp.p,sp.f)+'" alt="" width="900" height="675">'+
            '<img class="spot-img" alt="" width="900" height="675" aria-hidden="true">'+
          '</div>'+
          '<div class="spot-capbar"><p class="spot-cap" aria-live="polite"><span class="spot-chip"><img src="'+sp.f.img+'" alt="" width="600" height="600"></span><span class="spot-cap-t"><strong></strong><span></span></span></p>'+
          favBtn(sp.p.name, sp.f.slug, 'fav-spot')+'</div>'+
        '</div>'+
        '<div class="spot-ctrl">'+
          '<p class="spot-label" id="sp-pl">1. Choose a piece</p>'+
          '<div class="spot-pieces" role="group" aria-labelledby="sp-pl">'+SP_PIECES.map(function(p,i){
            return '<button type="button" class="spot-pill" data-sp-p="'+i+'" aria-pressed="'+(i===0)+'">'+esc(p.name)+'</button>';
          }).join('')+'</div>'+
          '<p class="spot-label" id="sp-fl">2. Tap a fabric</p>'+
          '<div class="spot-sws" role="group" aria-labelledby="sp-fl">'+SP_FABS.map(function(f,i){
            return '<button type="button" class="spot-sw" data-sp-f="'+i+'" aria-pressed="'+(i===0)+'" aria-label="'+esc(f.label)+'">'+
              '<img src="'+f.img+'" alt="" width="600" height="600" loading="lazy"><span>'+esc(f.fam)+'<br>'+esc(f.color)+'</span></button>';
          }).join('')+'</div>'+
          '<div class="spot-ctas">'+
            '<a class="btn" href="products.html">Explore All 19 Pieces &amp; 64 Fabrics &rarr;</a>'+
            '<a class="spot-quote" data-sp-quote href="#">Request Quote in This Fabric</a>'+
          '</div>'+
        '</div>';
      var imgs = spot.querySelectorAll('.spot-img');
      var spCaption = function(){
        $('.spot-chip img',spot).src = sp.f.img;
        $('.spot-cap-t strong',spot).textContent = sp.p.name;
        $('.spot-cap-t span',spot).textContent = 'in '+sp.f.label;
        $('[data-sp-quote]',spot).href = 'contact.html?piece='+encodeURIComponent(sp.p.name)+'&fabric='+encodeURIComponent(sp.f.slug)+'#quote';
        imgs[sp.layer].alt = 'Preview of '+sp.p.name+' in '+sp.f.label;
      };
      // Save follows the current pick immediately (piece + fabric)
      var spFav = function(){ setFavTarget($('[data-fav-piece]',spot), sp.p.name, sp.f.slug); };
      var spShow = function(){
        var u = spSrc(sp.p,sp.f), tok = ++sp.token;
        spFav();
        spot.querySelectorAll('[data-sp-p]').forEach(function(b){ b.setAttribute('aria-pressed', SP_PIECES[+b.getAttribute('data-sp-p')]===sp.p); });
        spot.querySelectorAll('[data-sp-f]').forEach(function(b){ b.setAttribute('aria-pressed', SP_FABS[+b.getAttribute('data-sp-f')]===sp.f); });
        var next = imgs[1-sp.layer], cur = imgs[sp.layer];
        var swapped = false;
        var swap = function(){
          if(swapped || tok!==sp.token) return; // already swapped, or a newer pick won
          swapped = true; next.onload = null;
          next.classList.add('on'); next.removeAttribute('aria-hidden');
          cur.classList.remove('on'); cur.setAttribute('aria-hidden','true');
          sp.layer = 1-sp.layer; spCaption();
        };
        next.onload = swap; next.onerror = function(){ next.onerror = null; }; // keep current image if a preview is missing
        next.src = u; if(next.complete && next.naturalWidth) swap();
        // preload the next fabric in the row for this piece
        var ni = (SP_FABS.indexOf(sp.f)+1) % SP_FABS.length; preload(sp.p, SP_FABS[ni]);
      };
      spot.addEventListener('click',function(e){
        var b = e.target.closest('[data-sp-p],[data-sp-f]'); if(!b) return;
        if(b.hasAttribute('data-sp-p')) sp.p = SP_PIECES[+b.getAttribute('data-sp-p')];
        else sp.f = SP_FABS[+b.getAttribute('data-sp-f')];
        spShow();
      });
      // warm the cache on hover/focus so the swap feels instant
      var warm = function(e){
        var b = e.target.closest && e.target.closest('[data-sp-p],[data-sp-f]'); if(!b) return;
        if(b.hasAttribute('data-sp-p')) preload(SP_PIECES[+b.getAttribute('data-sp-p')], sp.f);
        else preload(sp.p, SP_FABS[+b.getAttribute('data-sp-f')]);
      };
      spot.addEventListener('pointerover',warm); spot.addEventListener('focusin',warm);
      spCaption(); spFav();
    }
  }

  // products page: sticky toolbar (category filter + catalog-wide fabric preview) above the catalog
  var prod = $('#catalog');
  var urlFab = prod ? findFabric(params.get('fabric')) : null; // current catalog fabric (also preselects the detail dialog)
  if(prod && HAS_DATA){
    var h='';
    CATEGORIES.forEach(function(c){
      var shot = c.items.filter(function(i){ return i.img; }), soon = c.items.filter(function(i){ return !i.img; });
      h += '<section class="cat" id="'+c.id+'" aria-labelledby="h-'+c.id+'"><h2 class="cat-title" id="h-'+c.id+'">'+c.name+'</h2>';
      if(c.blurb){ h += '<p class="cat-blurb">'+esc(c.blurb)+'</p>'; }
      if(shot.length){ h += '<div class="grid g4">'+shot.map(function(i){ return card(i, urlFab, {fav:true}); }).join('')+'</div>'; }
      if(soon.length){
        h += '<div class="also"><h3 class="also-h">Also available to order <span>Studio photos coming soon</span></h3><ul class="also-list">'+
          soon.map(function(i){
            return '<li id="piece-'+slugify(i.name)+'"><span class="also-name">'+esc(i.name)+'</span><span class="also-price">'+priceHtml(i.price)+'</span>'+
              '<a class="also-link" href="contact.html?piece='+encodeURIComponent(i.name)+'#quote" aria-label="Inquire about '+esc(i.name)+'">Inquire &rarr;</a></li>';
          }).join('')+'</ul></div>';
      }
      if(c.id==='headboards'){ h += '<div class="panel hb-cta"><p>Have a shape or size in mind? We design headboards and wall panels to order.</p><a class="btn" href="contact.html?product=Custom%20headboard#quote">Request a custom headboard quote</a></div>'; }
      h += '</section>';
    });
    prod.innerHTML = h;

    // toolbar markup: fabric options grouped by color family
    var fabOpts = FABRIC_COLORS.map(function(c){
      var xs = FLIST.filter(function(x){ return x.tag===c.id; }); if(!xs.length) return '';
      return '<optgroup label="'+esc(c.name)+'">'+xs.map(function(x){ return '<option value="'+esc(x.slug)+'">'+esc(x.fam+' – '+x.color)+'</option>'; }).join('')+'</optgroup>';
    }).join('');
    var other = FLIST.filter(function(x){ return !FABRIC_COLORS.some(function(c){ return c.id===x.tag; }); });
    if(other.length) fabOpts += '<optgroup label="Other">'+other.map(function(x){ return '<option value="'+esc(x.slug)+'">'+esc(x.fam+' – '+x.color)+'</option>'; }).join('')+'</optgroup>';
    var tb = document.createElement('div');
    tb.className = 'cat-toolbar'; tb.id = 'cat-toolbar'; tb.setAttribute('role','region'); tb.setAttribute('aria-label','Filter and preview the catalog');
    tb.innerHTML = '<div class="ct-inner">'+
      '<div class="ct-pills" role="group" aria-label="Filter by category"><button type="button" class="fbtn ct-pill" data-ct-cat="" aria-pressed="true">All</button>'+
        CATEGORIES.map(function(c){ return '<button type="button" class="fbtn ct-pill" data-ct-cat="'+c.id+'" aria-pressed="false">'+esc(c.name)+'</button>'; }).join('')+'</div>'+
      '<div class="ct-fab"><label class="ct-label" for="ct-fabric">Preview all in fabric</label>'+
        '<div class="ct-fabrow"><span class="ct-chip" aria-hidden="true"><img alt="" width="600" height="600" hidden></span>'+
        '<select id="ct-fabric" class="ct-select" autocomplete="off"><option value="">Studio photos (choose a fabric…)</option>'+fabOpts+'</select>'+
        '<button type="button" class="ct-reset" data-ct-reset hidden aria-label="Reset fabric preview to studio photos">Reset</button></div></div>'+
      '</div><p class="sr-only" data-ct-status aria-live="polite"></p>';
    var sent = document.createElement('div'); sent.className = 'ct-sentinel'; sent.setAttribute('aria-hidden','true');
    prod.parentNode.insertBefore(sent, prod); prod.parentNode.insertBefore(tb, prod);
    var disc = document.createElement('p'); disc.className = 'fabric-disclaimer fd-catalog'; disc.innerHTML = DISCLAIMER_HTML;
    prod.parentNode.insertBefore(disc, prod);

    // keep the toolbar directly below the header: measure header (sticky on mobile only) + toolbar heights
    var root = document.documentElement;
    var measure = function(){
      var hh = 0;
      if(hdr){ var pos = getComputedStyle(hdr).position; if(pos==='sticky' || pos==='fixed') hh = Math.round(hdr.getBoundingClientRect().height); }
      root.style.setProperty('--hdr-h', hh+'px');
      root.style.setProperty('--ct-h', Math.round(tb.getBoundingClientRect().height)+'px');
      return hh;
    };
    measure();
    window.addEventListener('resize', measure);
    if(window.ResizeObserver){ var ro = new ResizeObserver(function(){ measure(); }); if(hdr) ro.observe(hdr); ro.observe(tb); }
    window.addEventListener('load', measure);

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var toCatalogTop = function(){
      var y = sent.getBoundingClientRect().top + window.pageYOffset - measure();
      if(window.pageYOffset > y + 2){ try{ window.scrollTo({top:y, behavior: reduce ? 'auto' : 'smooth'}); }catch(err){ window.scrollTo(0, y); } }
    };

    // category filter
    var setCat = function(id){
      prod.querySelectorAll('.cat').forEach(function(sec){ sec.hidden = !!id && sec.id!==id; });
      tb.querySelectorAll('[data-ct-cat]').forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-ct-cat')===id); });
      var c = CATEGORIES.filter(function(x){ return x.id===id; })[0];
      $('[data-ct-status]',tb).textContent = c ? 'Showing '+c.name+' only' : 'Showing all categories';
    };
    tb.addEventListener('click',function(e){
      var b = e.target.closest('[data-ct-cat]');
      if(b){
        setCat(b.getAttribute('data-ct-cat')); toCatalogTop();
        // bring the tapped pill into view inside its scrolling row only (never scrolls the page)
        var row = b.parentNode, bl = b.offsetLeft - row.offsetLeft;
        if(row.scrollWidth > row.clientWidth){
          if(bl < row.scrollLeft + 20) row.scrollLeft = Math.max(0, bl - 20);
          else if(bl + b.offsetWidth > row.scrollLeft + row.clientWidth - 20) row.scrollLeft = bl + b.offsetWidth - row.clientWidth + 20;
        }
        return;
      }
      if(e.target.closest('[data-ct-reset]')){ ctSel.value = ''; setCatFab(null); ctSel.focus(); }
    });

    // catalog-wide fabric: re-render the photographed seating cards in that fabric, sync the URL
    var ctSel = $('#ct-fabric',tb), ctChip = $('.ct-chip img',tb), ctReset = $('[data-ct-reset]',tb);
    var setCatFab = function(fab, initial){
      urlFab = fab;
      prod.querySelectorAll('.card[data-piece]').forEach(function(el){
        var it = findPiece(el.getAttribute('data-piece'));
        if(!it || !it.previewDir || !isSeatItem(it)) return;
        var wrap = document.createElement('div'); wrap.innerHTML = card(it, fab, {fav:true});
        var nc = wrap.firstChild; if(el.classList.contains('is-target')) nc.classList.add('is-target');
        el.parentNode.replaceChild(nc, el);
      });
      favNotify();
      if(fab){ ctChip.src = fab.img; ctChip.hidden = false; } else { ctChip.removeAttribute('src'); ctChip.hidden = true; }
      tb.classList.toggle('has-fab', !!fab); ctReset.hidden = !fab;
      if(!initial){
        var n = prod.querySelectorAll('.card.has-pv').length;
        $('[data-ct-status]',tb).textContent = fab ? n+' pieces now previewed in '+fab.label : 'Showing studio photos';
      }
      if(window.history && history.replaceState){
        var q = new URLSearchParams(location.search);
        if(fab) q.set('fabric', fab.slug); else q.delete('fabric');
        var qs = q.toString();
        history.replaceState(history.state, '', location.pathname+(qs ? '?'+qs : '')+location.hash);
      }
    };
    ctSel.addEventListener('change',function(){ setCatFab(findFabric(ctSel.value)); });
    if(urlFab){ ctSel.value = urlFab.slug; setCatFab(urlFab, true); }
  }

  // detail dialog (seating: "Your fabric" bar + 64-fabric picker; headboards: unchanged)
  var dlg = $('#detail');
  if(dlg){
    var byLabel = function(l){ return FLIST.filter(function(x){return x.label===l})[0] || null; };
    var isSeat = function(it){ return typeof SEATING_CATS!=='undefined' && SEATING_CATS.indexOf(it.catId)>-1; };
    var quoteHref = function(it, fab){
      return 'contact.html?product='+encodeURIComponent(it.name)+(fab ? '&fabric='+encodeURIComponent(fab.label) : '')+'#quote';
    };
    var st = { it:null, sel:null, pend:null, color:'', line:'', q:'', opener:null };

    var picHtml = function(){
      var it = st.it, sel = st.sel;
      if(sel && it.previewDir && sel.slug){
        return '<figure class="pic-main"><img src="'+it.previewDir+sel.slug+'.jpg" alt="'+esc('Preview of '+it.name+' in '+sel.label)+'" data-preview>'+
          '<figcaption class="pic-cap pic-cap-preview">Preview in '+esc(sel.label)+'</figcaption></figure>';
      }
      var main = '<figure class="pic-main">'+pic(it).replace(' loading="lazy"','')+
        (it.fabric && (!sel || sel.label===it.fabric) ? '<figcaption class="pic-cap">Shown in '+esc(it.fabric)+'</figcaption>' : '')+'</figure>';
      if(!sel || sel.label===it.fabric) return main;
      return main+'<figure class="swcard"><img src="'+sel.img+'" alt="'+esc(sel.label)+' fabric close-up" width="600" height="600">'+
        '<figcaption>'+(it.fabric ? '<span>Shown in '+esc(it.fabric)+'</span> &middot; ' : '')+'<strong>Your pick: '+esc(sel.label)+'</strong></figcaption></figure>';
    };
    var renderSel = function(){
      var it = st.it, sel = st.sel, pc = $('.dlg>.pic',dlg);
      if(pc){ pc.innerHTML = picHtml(); pc.classList.toggle('has-sw', !!$('.swcard',pc)); }
      var pv = pc && $('img[data-preview]',pc);
      if(pv) pv.onerror = function(){
        // preview missing: fall back once to the product photo, no retry loop
        pv.onerror = null;
        var cap = pv.parentNode && pv.parentNode.querySelector('.pic-cap');
        if(cap){ cap.className = 'pic-cap'; cap.textContent = 'Preview coming soon for '+sel.label; }
        if(it.img){ pv.src = it.img; pv.alt = it.name; } else pv.remove();
      };
      var bar = $('.fabbar',dlg);
      if(bar){
        $('.fb-thumb',bar).innerHTML = sel ? '<img src="'+sel.img+'" alt="">' : '';
        $('.fb-name',bar).textContent = sel ? sel.label : 'No fabric selected yet';
        bar.classList.toggle('empty', !sel);
      }
      var q = $('[data-quote]',dlg); if(q) q.href = quoteHref(it, sel);
      setFavTarget($('.dlg-fav [data-fav-piece]',dlg), it.name, sel ? sel.slug : '');
    };

    var pickerHtml = function(){
      return '<div class="picker" role="region" aria-labelledby="pk-h" hidden>'+
        '<div class="pk-head"><button type="button" class="pk-back" data-pk-close aria-label="Back to product">&larr; Back</button>'+
        '<h3 id="pk-h">Choose from 64 fabrics</h3></div>'+
        '<div class="pk-tools">'+
          '<div class="pk-pills" role="group" aria-label="Color family"><button type="button" class="fbtn" data-pk-color="" aria-pressed="true">All</button>'+
          FABRIC_COLORS.map(function(c){ return '<button type="button" class="fbtn" data-pk-color="'+c.id+'" aria-pressed="false">'+esc(c.name)+'</button>'; }).join('')+'</div>'+
          '<div class="pk-row"><label class="pk-field"><span>Fabric line</span><select data-pk-line><option value="">All lines</option>'+
          FABRICS.map(function(f){ return '<option>'+esc(f.fam)+'</option>'; }).join('')+'</select></label>'+
          '<label class="pk-field"><span>Search</span><input type="search" data-pk-q placeholder="Name, line or color" autocomplete="off"></label></div>'+
          '<div class="pk-status"><p data-pk-count aria-live="polite">Showing 64 of 64</p><button type="button" class="fab-clear" data-pk-clear>Clear</button></div>'+
        '</div>'+
        '<div class="pk-grid">'+FLIST.map(function(x,i){
          return '<button type="button" class="pk-sw" data-pk-i="'+i+'" aria-pressed="false"><img src="'+x.img+'" alt="" loading="lazy" width="600" height="600"><span>'+esc(x.label)+'</span></button>';
        }).join('')+'</div>'+
        '<p class="pk-none" hidden>No fabrics match. <button type="button" class="fab-clear" data-pk-clear>Clear filters</button></p>'+
        '<div class="pk-preview" hidden aria-live="polite"><img src="" alt="" width="600" height="600"><div><p class="pk-pv-name"></p>'+
        '<button type="button" class="btn" data-pk-use>Use this fabric</button></div></div>'+
      '</div>';
    };
    var applyFilters = function(){
      var pk = $('.picker',dlg); if(!pk) return;
      var q = st.q.trim().toLowerCase(), n = 0;
      pk.querySelectorAll('.pk-sw').forEach(function(b){
        var x = FLIST[+b.getAttribute('data-pk-i')];
        var cname = (FABRIC_COLORS.filter(function(c){return c.id===x.tag})[0]||{}).name || '';
        var ok = (!st.color || x.tag===st.color) && (!st.line || x.fam===st.line) &&
          (!q || (x.fam+' '+x.color+' '+x.label+' '+cname).toLowerCase().indexOf(q)>-1);
        b.hidden = !ok; if(ok) n++;
      });
      pk.querySelectorAll('[data-pk-color]').forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-pk-color')===st.color); });
      $('[data-pk-count]',pk).textContent = 'Showing '+n+' of '+FLIST.length;
      $('.pk-none',pk).hidden = n>0;
    };
    var markPend = function(){
      var pk = $('.picker',dlg); if(!pk) return;
      pk.querySelectorAll('.pk-sw').forEach(function(b){ b.setAttribute('aria-pressed', !!st.pend && FLIST[+b.getAttribute('data-pk-i')]===st.pend); });
      var pv = $('.pk-preview',pk);
      if(st.pend){ var im=$('img',pv); im.src = st.pend.img; im.alt = st.pend.label+' fabric close-up'; $('.pk-pv-name',pv).textContent = st.pend.label; pv.hidden = false; }
      else pv.hidden = true;
    };
    var isPicking = function(){ return dlg.classList.contains('picking'); };
    var openPicker = function(btn){
      var pk = $('.picker',dlg); if(!pk) return;
      st.opener = btn || $('[data-pk-open]',dlg); st.pend = st.sel;
      dlg.classList.add('picking'); pk.hidden = false; markPend(); applyFilters();
      pk.scrollTop = 0; var bk = $('.pk-back',pk); if(bk) bk.focus();
    };
    var closePicker = function(){
      var pk = $('.picker',dlg); if(!pk) return;
      pk.hidden = true; dlg.classList.remove('picking');
      var o = st.opener && dlg.contains(st.opener) ? st.opener : $('[data-pk-open]',dlg);
      // return focus without the scroll jump; on stacked (mobile/tablet) layouts show the photo + swatch card from the top
      if(o){ try{ o.focus({preventScroll:true}); }catch(err){ o.focus(); } }
      if(window.matchMedia && window.matchMedia('(max-width:900px)').matches) dlg.scrollTop = 0;
    };

    document.addEventListener('click',function(e){
      var b = e.target.closest('[data-detail]'); if(!b) return;
      var it = allItems().filter(function(i){return i.name===b.getAttribute('data-detail')})[0]; if(!it) return;
      openDetail(it);
    });
    var openDetail = function(it){
      var seat = isSeat(it);
      // products.html?fabric=<slug>: seating pieces open with that fabric preselected
      var pre = seat && urlFab && it.previewDir ? urlFab : (seat && it.fabric ? byLabel(it.fabric) : null);
      st = { it:it, sel: pre, pend:null, color:'', line:'', q:'', opener:null };
      var fab = seat ? '<div class="fabbar"><span class="fb-thumb" aria-hidden="true"></span><div class="fb-text"><span class="fb-label">Your fabric</span>'+
        '<strong class="fb-name" aria-live="polite"></strong></div><button type="button" class="btn ghost fb-btn" data-pk-open>Choose from 64 fabrics</button></div>'+
        '<p class="fabric-disclaimer fd-dialog">'+DISCLAIMER_HTML+'</p>' : '';
      dlg.innerHTML = '<div class="dlg"><div class="pic">'+pic(it)+'</div><div class="info">'+
        '<button class="close" aria-label="Close" data-close>&times;</button>'+
        '<h2>'+esc(it.name)+'</h2><p class="price" style="font-size:1.3rem">'+(it.price?(SITE_CONFIG.showStartingAtPrices?esc(priceText(it.price)):esc(it.price)+' <small>(base price)</small>'):priceHtml(null))+'</p>'+
        '<div class="dlg-fav">'+favBtn(it.name, '', 'fav-lg')+'</div>'+
        '<p>Category: '+esc(it.cat)+'. Made to order in our Lincolnton, NC workshop and tailored to your space: choose the fabric and, where needed, the dimensions.</p>'+fab+
        (it.desc ? '<p>'+esc(it.desc)+'</p>' : '')+
        (it.dims ? '<h3 class="dims-title">Approximate dimensions</h3><dl class="dims">'+it.dims.map(function(d){
          return '<dt>'+esc(d[0])+'</dt><dd>'+esc(d[1])+'</dd>';
        }).join('')+'</dl>'
        : '<p><span class="ph">[PLACEHOLDER: dimensions, materials and construction details for '+esc(it.name)+']</span></p>')+
        '<a class="btn" data-quote href="'+quoteHref(it,null)+'">Request a quote</a></div>'+(seat ? pickerHtml() : '')+'</div>';
      dlg.classList.remove('picking'); dlg.classList.toggle('seat', seat);
      if(seat) renderSel(); else favNotify();
      dlg.currentItem = it;
      dlg.showModal();
    };
    // products.html?piece=<slug or name>: open that piece (photographed) or scroll to its "also available" row
    var urlPiece = prod ? findPiece(params.get('piece')) : null;
    if(urlPiece){
      var target = document.getElementById('piece-'+slugify(urlPiece.name));
      if(target){ try{ target.scrollIntoView({block:'center'}); }catch(err){ target.scrollIntoView(); } target.classList.add('is-target'); }
      if(urlPiece.img) openDetail(urlPiece);
    }
    dlg.addEventListener('click',function(e){
      var t = e.target, b;
      if((b = t.closest('[data-pk-open]'))){ openPicker(b); return; }
      if(t.closest('[data-pk-close]')){ closePicker(); return; }
      if((b = t.closest('[data-pk-color]'))){ st.color = b.getAttribute('data-pk-color'); applyFilters(); return; }
      if(t.closest('[data-pk-clear]')){
        st.color=''; st.line=''; st.q=''; var pk=$('.picker',dlg);
        $('[data-pk-line]',pk).value=''; $('[data-pk-q]',pk).value=''; applyFilters();
        var a=$('[data-pk-color=""]',pk); if(a) a.focus(); return;
      }
      if((b = t.closest('.pk-sw'))){ st.pend = FLIST[+b.getAttribute('data-pk-i')]; markPend(); return; }
      if(t.closest('[data-pk-use]')){ if(st.pend){ st.sel = st.pend; renderSel(); } closePicker(); return; }
    });
    dlg.addEventListener('change',function(e){ if(e.target.matches('[data-pk-line]')){ st.line = e.target.value; applyFilters(); } });
    dlg.addEventListener('input',function(e){ if(e.target.matches('[data-pk-q]')){ st.q = e.target.value; applyFilters(); } });
    // Escape closes the picker first, then the dialog
    dlg.addEventListener('keydown',function(e){
      if((e.key==='Escape'||e.key==='Esc') && isPicking()){ e.preventDefault(); e.stopPropagation(); closePicker(); }
    });
    dlg.addEventListener('cancel',function(e){ if(isPicking()){ e.preventDefault(); closePicker(); } });
    dlg.addEventListener('close',function(){ dlg.classList.remove('picking'); });
    dlg.addEventListener('click',function(e){ if(e.target===dlg || e.target.hasAttribute('data-close')) dlg.close(); });
  }

  // reviews (Home): shown only when SITE_CONFIG.showReviews is true AND reviews exist
  var rv = $('#reviews');
  if(rv && SITE_CONFIG.showReviews && SITE_CONFIG.reviews && SITE_CONFIG.reviews.length){
    var rg = $('.review-grid',rv);
    if(rg){
      rg.innerHTML = SITE_CONFIG.reviews.map(function(r){
        return '<figure class="review"><blockquote>'+esc(r.quote||'')+'</blockquote><figcaption><strong>'+esc(r.name||'')+'</strong>'+
          (r.detail ? '<span>'+esc(r.detail)+'</span>' : '')+'</figcaption></figure>';
      }).join('');
      rv.hidden = false;
    }
  }

  // fabrics page: 64 board swatches grouped by family, with color-family filter
  var fabs = $('#fabrics');
  if(fabs){
    var famId = function(f){ return 'fam-'+f.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); };
    var total = 0;
    fabs.innerHTML = FABRICS.map(function(f){
      var id = famId(f.fam); total += f.items.length;
      return '<section class="fam" id="'+id+'" aria-labelledby="h-'+id+'"><h2 id="h-'+id+'">'+esc(f.fam)+'</h2><div class="swatches">'+f.items.map(function(s){
        var label = f.fam+' '+s[0];
        return '<div class="sw" data-color="'+esc(s[2]||'')+'"><button type="button" class="chip" data-zoom="'+esc(F+s[1])+'" data-zlabel="'+esc(f.fam+' \u2013 '+s[0])+'" aria-label="View larger: '+esc(label)+'">'+
          '<img src="'+F+s[1]+'" alt="'+esc(label)+'" loading="lazy" width="600" height="600"></button><div class="t"><strong>'+esc(f.fam)+' &ndash; '+esc(s[0])+'</strong>'+
          '<a class="sw-see" href="products.html?fabric='+encodeURIComponent(s[1].replace(/^board\//,'').replace(/\.jpg$/,''))+'">See it on furniture &rarr;</a>'+
          '<a class="price" href="contact.html?swatch='+encodeURIComponent(f.fam+' - '+s[0])+'#quote">Contact us for samples!</a></div></div>';
      }).join('')+'</div></section>';
    }).join('');
    var fn=$('#famnav'); if(fn) fn.innerHTML = FABRICS.map(function(f){return '<a href="#'+famId(f.fam)+'">'+esc(f.fam)+'</a>'}).join('');

    var cf = $('#colorfilter'), cnt = $('#fabcount'), clr = $('#fabclear');
    var setColor = function(c){
      var shown = 0;
      fabs.querySelectorAll('.fam').forEach(function(sec){
        var n = 0;
        sec.querySelectorAll('.sw').forEach(function(sw){ var ok = !c || sw.getAttribute('data-color')===c; sw.hidden = !ok; if(ok) n++; });
        sec.hidden = !n; shown += n;
      });
      if(fn) fn.querySelectorAll('a').forEach(function(a){ var sec=$(a.getAttribute('href')); a.hidden = !!(sec && sec.hidden); });
      if(cf) cf.querySelectorAll('button[data-color]').forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-color')===(c||'')); });
      if(cnt) cnt.textContent = c ? 'Showing '+shown+' of '+total+' fabrics' : 'Showing all '+total+' fabrics';
      if(clr) clr.hidden = !c;
    };
    if(cf){
      cf.innerHTML = '<button type="button" class="fbtn" data-color="" aria-pressed="true">All</button>'+FABRIC_COLORS.map(function(c){
        return '<button type="button" class="fbtn" data-color="'+c.id+'" aria-pressed="false">'+esc(c.name)+'</button>';
      }).join('');
      cf.addEventListener('click',function(e){ var b=e.target.closest('button[data-color]'); if(b) setColor(b.getAttribute('data-color')); });
    }
    if(clr) clr.addEventListener('click',function(){ setColor(''); var a=cf&&$('button[data-color=""]',cf); if(a) a.focus(); });
    setColor('');

    // larger view
    var zd = $('#swatchzoom');
    if(zd && zd.showModal){
      fabs.addEventListener('click',function(e){
        var b = e.target.closest('[data-zoom]'); if(!b) return;
        zd.innerHTML = '<div class="zbox"><button class="close" aria-label="Close" data-close>&times;</button><img src="'+b.getAttribute('data-zoom')+'" alt="'+esc(b.getAttribute('data-zlabel'))+'"><p>'+esc(b.getAttribute('data-zlabel'))+'</p></div>';
        zd.showModal();
      });
      zd.addEventListener('click',function(e){ if(e.target===zd || e.target.hasAttribute('data-close')) zd.close(); });
    }
  }

  // quote form: validate, then show an in-page summary with "Send via Email App" (mailto) + "Copy Quote Summary".
  // No backend yet; fields keep normal name attributes so the form can later point at a server endpoint.
  var form = $('[data-quote-form]');
  if(form){
    var TO = 'faulknerscustom@gmail.com';
    var NOT_SURE_PIECE = 'Not sure yet / other custom piece', HEADBOARD = 'Custom headboard', NOT_SURE_FAB = 'Not sure yet / my own fabric';
    var fe = form.elements, pieceSel = fe['piece'], fabSel = fe['fabric'];
    var done = $('#quote-done'), chip = $('#fabric-chip');
    var opt = function(v,t,extra){ return '<option value="'+esc(v)+'"'+(extra||'')+'>'+esc(t||v)+'</option>'; };

    // populate selects from data.js
    if(pieceSel && HAS_DATA){
      pieceSel.innerHTML = opt('','Choose a piece…') + CATEGORIES.map(function(c){
        return '<optgroup label="'+esc(c.name)+'">'+c.items.map(function(i){ return opt(i.name); }).join('')+
          (c.id==='headboards' ? opt(HEADBOARD) : '')+'</optgroup>';
      }).join('') + '<optgroup label="Something else">'+opt(NOT_SURE_PIECE)+'</optgroup>';
    }
    if(fabSel && HAS_DATA){
      fabSel.innerHTML = opt('','Choose a fabric…') + opt(NOT_SURE_FAB) + FABRICS.map(function(f){
        return '<optgroup label="'+esc(f.fam)+'">'+f.items.map(function(s){
          var x = findFabric(s[1].replace(/^board\//,'').replace(/\.jpg$/,''));
          return opt(x.label, f.fam+' – '+s[0], ' data-slug="'+esc(x.slug)+'"');
        }).join('')+'</optgroup>';
      }).join('');
    }
    var selFab = function(){ return fabSel ? findFabric(fabSel.value) : null; };
    var showChip = function(){
      if(!chip) return; var x = selFab();
      chip.hidden = !x;
      if(x){ var im = $('img',chip); im.src = x.img; im.alt = ''; $('span',chip).textContent = x.label; }
    };
    if(fabSel) fabSel.addEventListener('change', showChip);

    // URL pre-fill: ?piece= / ?product= (name or slug), ?fabric= (slug or "Family, Color"), ?swatch= (sample request)
    var setPiece = function(v){
      if(!pieceSel || !v) return;
      var it = findPiece(v), want = it ? it.name : null;
      if(!want){
        // match an existing option by slug (Custom headboard, Not sure yet…); unknown values are ignored
        var k = slugify(v);
        for(var oi=0; oi<pieceSel.options.length; oi++){ var ov = pieceSel.options[oi].value; if(ov && slugify(ov)===k){ want = ov; break; } }
      }
      if(want) pieceSel.value = want;
    };
    var setFab = function(v){ var x = findFabric(v); if(x && fabSel) fabSel.value = x.label; };
    setPiece(params.get('piece') || params.get('product'));
    setFab(params.get('fabric'));
    if(params.get('swatch')){
      var sx = findFabric(params.get('swatch'));
      setFab(params.get('swatch'));
      if(fe['message'] && !fe['message'].value) fe['message'].value = 'Swatch / sample request: please send me a sample of '+(sx ? sx.label : params.get('swatch'))+'.';
    }
    showChip();

    // "Your Saved Favorites" panel (live: remove x updates localStorage + panel)
    var favPanel = $('#fav-panel');
    var renderFavPanel = function(list){
      if(!favPanel) return;
      $('[data-fav-list]',favPanel).innerHTML = favListHtml(list);
      favPanel.hidden = !list.length || !done.hidden;
      // confirmation already showing: keep its summary, mailto and copy text in sync
      if(!done.hidden) renderDone();
    };
    favSubs.push(renderFavPanel); renderFavPanel(favLoad());

    // inline validation
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var setErr = function(el, msg){
      var p = document.getElementById(el.id+'-err');
      if(msg){ el.setAttribute('aria-invalid','true'); if(p){ p.textContent = msg; p.hidden = false; } }
      else { el.removeAttribute('aria-invalid'); if(p){ p.textContent = ''; p.hidden = true; } }
    };
    var check = function(){
      var bad = [], n = fe['name'], m = fe['email'];
      if(!n.value.trim()){ setErr(n,'Please enter your name.'); bad.push(n); } else setErr(n,'');
      if(!m.value.trim()){ setErr(m,'Please enter your email so we can send your quote.'); bad.push(m); }
      else if(!EMAIL_RE.test(m.value.trim())){ setErr(m,'That email doesn’t look quite right. Please check it (e.g. name@example.com).'); bad.push(m); }
      else setErr(m,'');
      return bad;
    };
    ['name','email'].forEach(function(k){
      fe[k].addEventListener('input',function(){ if(fe[k].getAttribute('aria-invalid')==='true') check(); });
    });

    // summary (plain text for email/copy, HTML for the confirmation card)
    var fields = function(){
      var x = selFab();
      return [
        ['Name', fe['name'].value.trim()], ['Email', fe['email'].value.trim()], ['Phone', fe['phone'].value.trim()],
        ['Piece', pieceSel ? pieceSel.value : ''], ['Fabric', x ? x.label : (fabSel ? fabSel.value : '')],
        ['Saved favorites', favLoad().map(function(f){ return '- '+favLine(favView(f)); }).join('\n')],
        ['Dimensions / room notes', fe['dims'].value.trim()], ['Message', fe['message'].value.trim()]
      ];
    };
    var plain = function(){
      return 'Quote request for Faulkner’s Custom Furniture\n\n'+fields().filter(function(r){ return r[1]; }).map(function(r){
        return r[1].indexOf('\n')>-1 ? r[0]+':\n'+r[1] : r[0]+': '+r[1];
      }).join('\n');
    };
    var renderDone = function(){
      var x = selFab();
      $('#quote-summary').innerHTML = fields().map(function(r){
        var v = r[1] ? esc(r[1]).replace(/\n/g,'<br>') : '<span class="q-none">Not specified</span>';
        if(r[0]==='Fabric' && x) v = '<span class="q-sumfab"><img src="'+x.img+'" alt="" width="600" height="600">'+v+'</span>';
        if(r[0]==='Phone' && !r[1]) return '';
        if(r[0]==='Message' && !r[1]) return '';
        if(r[0]==='Saved favorites'){
          var fl = favLoad(); if(!fl.length) return '';
          v = '<ul class="q-favs">'+fl.map(function(f){
            var fv = favView(f);
            return '<li>'+(fv.thumb ? '<img src="'+esc(fv.thumb)+'" alt="" width="900" height="675"'+(fv.fallback && fv.fallback!==fv.thumb ? ' data-fallback="'+esc(fv.fallback)+'"' : '')+'>' : '')+
              '<span><strong>'+esc(fv.name)+'</strong>'+esc(fv.fabText)+'</span></li>';
          }).join('')+'</ul>';
          return '<div><dt>Saved favorites ('+fl.length+')</dt><dd>'+v+'</dd></div>';
        }
        return '<div><dt>'+esc(r[0])+'</dt><dd>'+v+'</dd></div>';
      }).join('');
      var nFav = favLoad().length;
      var piece = pieceSel && pieceSel.value ? pieceSel.value+(nFav ? ' + '+nFav+' saved' : '') : (nFav ? nFav+' saved piece'+(nFav>1?'s':'') : 'custom furniture');
      $('#quote-mailto').href = 'mailto:'+TO+'?subject='+encodeURIComponent('Quote request: '+piece)+'&body='+encodeURIComponent(plain());
      $('#quote-copied').textContent = '';
    };

    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(fe['website'].value) return; // honeypot
      var bad = check();
      if(bad.length){ bad[0].focus(); return; }
      renderDone();
      form.hidden = true; done.hidden = false; if(favPanel) favPanel.hidden = true;
      var intro = $('.q-intro'); if(intro) intro.hidden = true;
      try{ done.focus({preventScroll:true}); }catch(err){ done.focus(); }
      var top = $('#quote'); if(top) top.scrollIntoView({block:'start'});
    });
    $('#quote-edit').addEventListener('click',function(){
      done.hidden = true; form.hidden = false; renderFavPanel(favLoad());
      var intro = $('.q-intro'); if(intro) intro.hidden = false;
      fe['name'].focus();
    });

    // copy with clipboard API, falling back to a hidden textarea for non-secure / older browsers
    var copied = $('#quote-copied');
    var fallbackCopy = function(t){
      var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly','');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, t.length);
      var ok = false; try{ ok = document.execCommand('copy'); }catch(err){ ok = false; }
      document.body.removeChild(ta); return ok;
    };
    var say = function(ok){
      copied.textContent = ok ? 'Copied! Paste it into an email to '+TO+'.' : 'Couldn’t copy automatically. Please select the summary above and copy it.';
      copied.classList.toggle('is-ok', ok);
    };
    $('#quote-copy').addEventListener('click',function(){
      var t = plain();
      if(navigator.clipboard && window.isSecureContext){
        navigator.clipboard.writeText(t).then(function(){ say(true); }, function(){ say(fallbackCopy(t)); });
      } else say(fallbackCopy(t));
    });
  }
  // floating "Saved (n)" bar + drawer (Home, Products, Fabrics)
  if($('[data-spotlight]') || $('#catalog') || $('#fabrics')){
    var fb = document.createElement('div');
    fb.className = 'favbar'; fb.hidden = true; fb.setAttribute('role','region'); fb.setAttribute('aria-label','Saved favorites');
    fb.innerHTML =
      '<div class="favbar-drawer" id="favbar-drawer" hidden>'+
        '<div class="favbar-dh"><strong>Your saved favorites</strong><button type="button" class="fav-clear" data-fav-clear>Clear all</button></div>'+
        '<ul class="fav-list" data-fav-list></ul>'+
      '</div>'+
      '<div class="favbar-bar">'+
        '<button type="button" class="favbar-toggle" aria-expanded="false" aria-controls="favbar-drawer">'+
          '<span class="fav-ic" aria-hidden="true">'+HEART_ON+'</span><span class="favbar-n">Saved (0)</span>'+
          '<svg class="favbar-chev" viewBox="0 0 12 8" width="12" height="8" aria-hidden="true" focusable="false"><path d="M1 7l5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>'+
        '<a class="btn favbar-cta" href="contact.html?favorites=1#quote"><span class="favbar-cta-l">Quote Saved Items</span><span class="favbar-cta-s">Get a quote</span>&nbsp;&rarr;</a>'+
      '</div>';
    document.body.appendChild(fb);
    var fbTg = $('.favbar-toggle',fb), fbDr = $('.favbar-drawer',fb);
    var setDrawer = function(o){ fbDr.hidden = !o; fbTg.setAttribute('aria-expanded', o); fb.classList.toggle('open', o); };
    var renderBar = function(list){
      var n = list.length;
      fb.hidden = !n; document.body.classList.toggle('has-favbar', !!n);
      $('.favbar-n',fb).textContent = 'Saved ('+n+')';
      $('[data-fav-list]',fb).innerHTML = favListHtml(list);
      if(!n){ var wasOpen = !fbDr.hidden; setDrawer(false); if(wasOpen && fb.contains(document.activeElement)) document.activeElement.blur(); }
    };
    fbTg.addEventListener('click',function(){ setDrawer(fbDr.hidden); });
    document.addEventListener('keydown',function(e){ if(!fbDr.hidden && (e.key==='Escape'||e.key==='Esc') && !document.querySelector('dialog[open]')){ setDrawer(false); fbTg.focus(); } });
    document.addEventListener('click',function(e){ if(!fbDr.hidden && !fb.contains(e.target) && document.contains(e.target)) setDrawer(false); });
    favSubs.push(renderBar); renderBar(favLoad());
  }
})();
