(function(){
  var t=document.querySelector('.toast'),tm;
  function say(m){if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('on')},3800)}
  // hamburger
  var b=document.querySelector('.burger'),d=document.getElementById('drawer');
  if(b&&d){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);d.classList.toggle('open',o)});
    d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){b.setAttribute('aria-expanded','false');d.classList.remove('open')})});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){b.click();b.focus()}})}
  // demo buttons
  document.querySelectorAll('[data-demo]').forEach(function(x){x.addEventListener('click',function(e){e.preventDefault();say('On the live site this sends Touriffic Rides a ready-to-confirm booking request on WhatsApp.')})});
  document.querySelectorAll('input[type=date]').forEach(function(i){var n=new Date();n.setDate(n.getDate()+1);i.value=n.toISOString().slice(0,10);i.min=new Date().toISOString().slice(0,10)});
  // carousel
  var rail=document.getElementById('rail');
  if(rail){var slides=rail.querySelectorAll('.slide'),dots=document.querySelectorAll('.dot'),arrs=document.querySelectorAll('.arr');
    function step(){return slides[0].getBoundingClientRect().width+18}
    arrs.forEach(function(a){a.addEventListener('click',function(){rail.scrollBy({left:step()*+a.dataset.dir})})});
    dots.forEach(function(x){x.addEventListener('click',function(){rail.scrollTo({left:step()*+x.dataset.i})})});
    rail.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){rail.scrollBy({left:step()});e.preventDefault()}if(e.key==='ArrowLeft'){rail.scrollBy({left:-step()});e.preventDefault()}});
    function sync(){var i=Math.round(rail.scrollLeft/step()),max=rail.scrollWidth-rail.clientWidth-4;if(rail.scrollLeft>=max)i=slides.length-1;dots.forEach(function(x,k){x.setAttribute('aria-current',k===i?'true':'false')});arrs[0].disabled=rail.scrollLeft<4;arrs[1].disabled=rail.scrollLeft>=max}
    rail.addEventListener('scroll',function(){clearTimeout(rail._t);rail._t=setTimeout(sync,60)});sync()}
  // tours filters
  var list=document.getElementById('tlist');
  if(list){var cards=[].slice.call(list.querySelectorAll('.tcard')),count=document.getElementById('count'),sort=document.getElementById('sort'),price=document.getElementById('maxprice'),pv=document.getElementById('pv'),empty=document.getElementById('empty');
    function run(){var dur=[].map.call(document.querySelectorAll('[name=dur]:checked'),function(x){return x.value}),veh=[].map.call(document.querySelectorAll('[name=veh]:checked'),function(x){return x.value}),lunch=document.getElementById('lunch').checked,max=+price.value,n=0;
      pv.textContent='US$'+max;
      cards.forEach(function(c){var ok=(!dur.length||dur.indexOf(c.dataset.dur)>-1)&&(!veh.length||veh.some(function(v){return c.dataset.veh.indexOf(v)>-1}))&&(!lunch||c.dataset.lunch==='1')&&(+c.dataset.price<=max);c.hidden=!ok;if(ok)n++});
      count.textContent=n+(n===1?' tour':' tours');empty.hidden=n>0;
      var s=sort.value,sorted=cards.slice().sort(function(a,b){if(s==='low')return a.dataset.price-b.dataset.price;if(s==='high')return b.dataset.price-a.dataset.price;if(s==='short')return a.dataset.hours-b.dataset.hours;return a.dataset.rank-b.dataset.rank});
      sorted.forEach(function(c){list.appendChild(c)})}
    document.querySelectorAll('.filters input').forEach(function(i){i.addEventListener('input',run)});sort.addEventListener('change',run);
    document.getElementById('clear').addEventListener('click',function(){document.querySelectorAll('.filters input[type=checkbox]').forEach(function(i){i.checked=false});price.value=price.max;run()});
    var fd=document.querySelector('.filters details');if(fd&&matchMedia('(min-width:701px)').matches)fd.open=true;run()}
  // product tabs
  var tabs=[].slice.call(document.querySelectorAll('.tab'));
  if(tabs.length){function show(id,push){tabs.forEach(function(x){var on=x.getAttribute('aria-controls')===id;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(push)history.replaceState(null,'','#'+id)}
    tabs.forEach(function(x,i){x.addEventListener('click',function(){show(x.getAttribute('aria-controls'),true);var tb=document.querySelector('.tabs');if(tb.getBoundingClientRect().top<=80)window.scrollTo({top:tb.offsetTop-70})});
      x.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var n=tabs[(i+k+tabs.length)%tabs.length];n.focus();n.click()}})});
    var h=location.hash.slice(1);show(document.getElementById(h)&&h.match(/^(overview|itinerary|faqs)$/)?h:'overview',false);
    document.querySelectorAll('[data-tab]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();show(a.dataset.tab,true);document.querySelector('.tabs').scrollIntoView({behavior:'smooth'})})})}
  // booking total
  var bx=document.getElementById('bookbox');
  if(bx){var ad=document.getElementById('adults'),ch=document.getElementById('kids'),tot=document.getElementById('tot');
    function calc(){var v=ad.value*bx.dataset.adult+ch.value*(bx.dataset.child||0);tot.textContent='US$'+v.toLocaleString('en-US')}
    ad.addEventListener('change',calc);ch.addEventListener('change',calc);calc()}
  // lightbox
  var lb=document.querySelector('dialog.lightbox');
  if(lb){document.querySelectorAll('[data-photos]').forEach(function(x){x.addEventListener('click',function(){lb.showModal()})});lb.addEventListener('click',function(e){if(e.target===lb)lb.close()})}
})();
