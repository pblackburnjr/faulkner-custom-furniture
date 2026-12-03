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
    var a=[]; CATEGORIES.forEach(function(c){c.items.forEach(function(i){i.cat=c.name;a.push(i)})}); return a;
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

  // detail dialog
  var dlg = $('#detail');
  if(dlg){
    document.addEventListener('click',function(e){
      var b = e.target.closest('[data-detail]'); if(!b) return;
      var it = allItems().filter(function(i){return i.name===b.getAttribute('data-detail')})[0]; if(!it) return;
      var fab = it.variants ? '<div class="variants" role="group" aria-label="Fabric"><p class="v-label">Fabric: <strong data-vname aria-live="polite">'+esc(it.variants[0].name)+'</strong></p><div class="v-chips">'+
        it.variants.map(function(v,i){
          return '<button type="button" class="v-chip" data-vi="'+i+'" aria-pressed="'+(i===0)+'" aria-label="'+esc(v.name)+'" title="'+esc(v.name)+'"><img src="'+(v.swatch||v.img)+'" alt="" loading="lazy"></button>';
        }).join('')+'</div></div>' : '';
      var dlgPic = (it.variants && it.variants[0] && it.variants[0].img)
        ? '<img src="'+it.variants[0].img+'" alt="'+esc(it.name)+' in '+esc(it.variants[0].name)+'" loading="lazy">'
        : pic(it);
      dlg.innerHTML = '<div class="dlg"><div class="pic">'+dlgPic+'</div><div class="info">'+
        '<button class="close" aria-label="Close" data-close>&times;</button>'+
        '<h2>'+esc(it.name)+'</h2><p class="price" style="font-size:1.3rem">'+(it.price?(SITE_CONFIG.showStartingAtPrices?esc(priceText(it.price)):esc(it.price)+' <small>(base price)</small>'):'Request a quote')+'</p>'+
        '<p>Category: '+esc(it.cat)+'. Made to order in our Lincolnton, NC workshop and tailored to your space: choose the fabric and, where needed, the dimensions.</p>'+fab+
        (it.desc ? '<p>'+esc(it.desc)+'</p>' : '')+
        (it.dims ? '<h3 class="dims-title">Approximate dimensions</h3><dl class="dims">'+it.dims.map(function(d){
          return '<dt>'+esc(d[0])+'</dt><dd>'+esc(d[1])+'</dd>';
        }).join('')+'</dl>'
        : '<p><span class="ph">[PLACEHOLDER: dimensions, materials and construction details for '+esc(it.name)+']</span></p>')+
        '<a class="btn" href="contact.html?product='+encodeURIComponent(it.name)+'#quote">Request a quote</a></div></div>';
      dlg.currentItem = it;
      dlg.showModal();
    });
    dlg.addEventListener('click',function(e){
      var c = e.target.closest('.v-chip'); if(!c || !dlg.currentItem) return;
      var v = dlg.currentItem.variants[+c.getAttribute('data-vi')], im = $('.pic img',dlg), nm = $('[data-vname]',dlg);
      if(!v || !im) return;
      im.src = v.img; im.alt = dlg.currentItem.name+' in '+v.name;
      if(nm) nm.textContent = v.name;
      dlg.querySelectorAll('.v-chip').forEach(function(b){ b.setAttribute('aria-pressed', b===c); });
    });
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

  // fabrics page
  var fabs = $('#fabrics');
  if(fabs){
    fabs.innerHTML = FABRICS.map(function(f){
      var id = f.fam.toLowerCase().replace(/[^a-z]+/g,'-');
      var body = f.items.length ? '<div class="swatches">'+f.items.map(function(s){
        var chip = s[1] ? '<img src="'+F+s[1]+'" alt="'+esc(f.fam+' '+s[0])+'" loading="lazy">'
                        : '<div class="nophoto">[PLACEHOLDER: swatch photo]</div>';
        return '<div class="sw"><div class="chip">'+chip+'</div><div class="t"><strong>'+esc(f.fam)+' &ndash; '+esc(s[0])+'</strong>'+
          '<a class="price" href="contact.html?swatch='+encodeURIComponent(f.fam+' - '+s[0])+'#quote">Contact us for samples!</a></div></div>';
      }).join('')+'</div>'
      : '<div class="fam-empty"><span class="ph">[PLACEHOLDER: colors and swatch photos for '+esc(f.fam)+']</span> &mdash; listed in the draft with no colors.</div>';
      return '<section class="fam" id="'+id+'"><h2>'+esc(f.fam)+'</h2>'+body+'</section>';
    }).join('');
    var fn=$('#famnav'); if(fn) fn.innerHTML = FABRICS.map(function(f){return '<a href="#'+f.fam.toLowerCase().replace(/[^a-z]+/g,'-')+'">'+esc(f.fam)+'</a>'}).join('');
  }

  // quote form -> mailto (no backend)
  var form = $('#quote-form');
  if(form){
    var params = new URLSearchParams(location.search);
    var msg = form.elements['message'];
    if(params.get('product')) form.elements['interest'].value = params.get('product');
    if(params.get('swatch')){ form.elements['interest'].value = 'Swatch request: '+params.get('swatch'); }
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
