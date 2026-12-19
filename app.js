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

  function priceText(p){ return p ? (SITE_CONFIG.showStartingAtPrices ? SITE_CONFIG.startingAtLabel+' '+p : p) : 'Request a quote'; }
  function pic(it){
    return it.img ? '<img src="'+it.img+'" alt="'+esc(it.name)+'" loading="lazy">'
                  : '<div class="nophoto">[PLACEHOLDER: photo of '+esc(it.name)+']</div>';
  }
  function card(it){
    var q = 'contact.html?product='+encodeURIComponent(it.name)+'#quote';
    var open = 'type="button" data-detail="'+esc(it.name)+'"';
    return '<article class="card"><button class="pic" '+open+' aria-label="View details for '+esc(it.name)+'">'+pic(it)+'</button><div class="body">'+
      '<h3><button class="name-open" '+open+'>'+esc(it.name)+'</button></h3><div class="price">'+esc(priceText(it.price))+'</div>'+
      '<div class="actions"><button class="btn ghost" data-detail="'+esc(it.name)+'">View details</button></div></div></article>';
  }
  function allItems(){
    var a=[]; CATEGORIES.forEach(function(c){c.items.forEach(function(i){i.cat=c.name;i.catId=c.id;a.push(i)})}); return a;
  }

  // home featured
  var feat = $('#featured');
  if(feat){
    var names=['Abigail Sectional','Promo Sofa','Terri Chair','Sumner Ottomans (Pair)'];
    feat.innerHTML = allItems().filter(function(i){return names.indexOf(i.name)>-1}).map(card).join('');
  }

  // products page
  var prod = $('#catalog');
  if(prod){
    var h='', navh='';
    CATEGORIES.forEach(function(c){
      navh += '<a href="#'+c.id+'">'+c.name+'</a>';
      h += '<section id="'+c.id+'" aria-labelledby="h-'+c.id+'"><h2 class="cat-title" id="h-'+c.id+'">'+c.name+'</h2>';
      if(c.blurb){ h += '<p class="cat-blurb">'+esc(c.blurb)+'</p>'; }
      if(c.items.length){ h += '<div class="grid g4">'+c.items.map(card).join('')+'</div>'; }
      if(c.id==='headboards'){ h += (c.items.length?'<div style="height:24px"></div>':'')+'<div class="panel"><a class="btn" href="contact.html?product=Custom%20headboard#quote">Request a custom headboard quote</a></div>'; }
      h += '</section><div style="height:48px"></div>';
    });
    prod.innerHTML = h; var cn=$('#catnav'); if(cn) cn.innerHTML=navh;
  }

  // detail dialog (seating: "Your fabric" bar + 64-fabric picker; headboards: unchanged)
  var dlg = $('#detail');
  if(dlg){
    var FLIST = [];
    FABRICS.forEach(function(f){ f.items.forEach(function(s){
      FLIST.push({ fam:f.fam, color:s[0], img:F+s[1], tag:s[2]||'', label:f.fam+', '+s[0],
        slug:s[1].replace(/^board\//,'').replace(/\.jpg$/,'') });
    }); });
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
      var real = sel && it.realPhotos && it.realPhotos[sel.label];
      if(real){
        return '<figure class="pic-main"><img src="'+real+'" alt="'+esc(it.name+' in '+sel.label)+'"><figcaption class="pic-cap">Shown in '+esc(sel.label)+'</figcaption></figure>';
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
      var seat = isSeat(it);
      st = { it:it, sel: seat && it.fabric ? byLabel(it.fabric) : null, pend:null, color:'', line:'', q:'', opener:null };
      var fab = seat ? '<div class="fabbar"><span class="fb-thumb" aria-hidden="true"></span><div class="fb-text"><span class="fb-label">Your fabric</span>'+
        '<strong class="fb-name" aria-live="polite"></strong></div><button type="button" class="btn ghost fb-btn" data-pk-open>Choose from 64 fabrics</button></div>' : '';
      dlg.innerHTML = '<div class="dlg"><div class="pic">'+pic(it)+'</div><div class="info">'+
        '<button class="close" aria-label="Close" data-close>&times;</button>'+
        '<h2>'+esc(it.name)+'</h2><p class="price" style="font-size:1.3rem">'+(it.price?(SITE_CONFIG.showStartingAtPrices?esc(priceText(it.price)):esc(it.price)+' <small>(base price)</small>'):'Request a quote')+'</p>'+
        '<p>Category: '+esc(it.cat)+'. Made to order in our Lincolnton, NC workshop and tailored to your space: choose the fabric and, where needed, the dimensions.</p>'+fab+
        (it.desc ? '<p>'+esc(it.desc)+'</p>' : '')+
        (it.dims ? '<h3 class="dims-title">Approximate dimensions</h3><dl class="dims">'+it.dims.map(function(d){
          return '<dt>'+esc(d[0])+'</dt><dd>'+esc(d[1])+'</dd>';
        }).join('')+'</dl>'
        : '<p><span class="ph">[PLACEHOLDER: dimensions, materials and construction details for '+esc(it.name)+']</span></p>')+
        '<a class="btn" data-quote href="'+quoteHref(it,null)+'">Request a quote</a></div>'+(seat ? pickerHtml() : '')+'</div>';
      dlg.classList.remove('picking'); dlg.classList.toggle('seat', seat);
      if(seat) renderSel();
      dlg.currentItem = it;
      dlg.showModal();
    });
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

  // quote form -> mailto (no backend)
  var form = $('#quote-form');
  if(form){
    var params = new URLSearchParams(location.search);
    var msg = form.elements['message'];
    if(params.get('product')) form.elements['interest'].value = params.get('product');
    if(params.get('swatch')){ form.elements['interest'].value = 'Swatch request: '+params.get('swatch'); }
    if(params.get('fabric') && form.elements['fabric']) form.elements['fabric'].value = params.get('fabric');
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(form.elements['website'].value) return; // honeypot
      var f = form.elements;
      var body = 'Name: '+f.name.value+'\nEmail: '+f.email.value+'\nPhone: '+f.phone.value+
        '\nInterested in: '+f.interest.value+'\nPreferred fabric: '+f.fabric.value+'\nDimensions / room notes: '+f.dims.value+
        '\n\n'+f.message.value;
      location.href = 'mailto:faulknerscustom@gmail.com?subject='+encodeURIComponent('Quote request: '+(f.interest.value||'custom furniture'))+'&body='+encodeURIComponent(body);
      var ok=$('#form-ok'); if(ok) ok.hidden=false;
    });
  }
})();
