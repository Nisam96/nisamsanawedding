(function(){
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s){return document.querySelector(s)},A=function(s){return [].slice.call(document.querySelectorAll(s))},i;
  // magnolia flower symbol
  var P='',Q='',S='';
  var R='';for(i=0;i<6;i++)P+='<use href="#pv" transform="rotate('+(i*60)+' 100 100)"/>';
  for(i=0;i<6;i++)Q+='<use href="#pv" transform="rotate('+(30+i*60)+' 100 100) translate(20 20) scale(.8)"/>';for(i=0;i<5;i++)R+='<use href="#pv" transform="rotate('+(15+i*72)+' 100 100) translate(42 42) scale(.58)"/>';
  for(i=0;i<28;i++){var an=i*.2244,x1=100+13*Math.cos(an),y1=100+13*Math.sin(an),x2=100+(27+(i%2)*5)*Math.cos(an),y2=100+(27+(i%2)*5)*Math.sin(an);S+='<path d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+'L'+x2.toFixed(1)+' '+y2.toFixed(1)+'" stroke="#D9A23C" stroke-width=".8"/><circle cx="'+x2.toFixed(1)+'" cy="'+y2.toFixed(1)+'" r="2.3" fill="#E2A12F"/>';}
  document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="flr" viewBox="0 0 200 200"><g fill="url(#pt)" stroke="#E4C7A2" stroke-width=".8">'+P+'</g><g fill="#FCEEDA" stroke="#E8CBA6" stroke-width=".8">'+Q+'</g><g fill="#FFFAF0" stroke="#EDD3B2" stroke-width=".7">'+R+'</g><circle cx="100" cy="100" r="14" fill="#E9B04A"/>'+S+'<circle cx="100" cy="100" r="6" fill="#B9822A"/></symbol><symbol id="fl5" viewBox="0 0 20 20"><g fill="#F3EEDD">'+[0,72,144,216,288].map(function(a){return '<ellipse cx="10" cy="5" rx="3" ry="5" transform="rotate('+a+' 10 10)"/>'}).join('')+'</g><circle cx="10" cy="10" r="2" fill="#D6B779"/></symbol></svg>');
  // wax seals
  var IC={h:'<use href="#s-heart" x="29" y="30" width="42" height="42"/>',s:'<use href="#s-star" x="26" y="26" width="48" height="48"/>',i:'<use href="#s-inf" x="22" y="37" width="56" height="28"/>',m:'<text x="50" y="62" text-anchor="middle" font-family="Great Vibes,cursive" font-size="30" fill="#F8E9B8" transform="translate(.9 .9)">M&amp;S</text><text x="50" y="62" text-anchor="middle" font-family="Great Vibes,cursive" font-size="30" fill="#7a5a22">M&amp;S</text>'};
  A('.sl').forEach(function(el){
    var pts=[],n=22,k,a,r;
    for(k=0;k<n*2;k++){a=k*Math.PI/n;r=46+(k%2?-2.6:2.4)+Math.sin(k*1.9)*1.3;pts.push((50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1));}
    el.outerHTML='<svg class="'+el.className+'" viewBox="0 0 100 100"><path d="M'+pts.join('L')+'Z" fill="url(#'+el.dataset.k+')"/><circle cx="50" cy="50" r="36" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="2"/><circle cx="50" cy="50" r="34" fill="none" stroke="rgba(255,236,170,.4)" stroke-width="1"/>'+IC[el.dataset.i]+'</svg>';
  });
  // dividers
  var C={d:'<path d="M0-5L5 0 0 5-5 0Z" fill="#D6B779"/>',h:'<use href="#s-heart" x="-8" y="-8" width="16" height="16"/>',i:'<use href="#s-inf" x="-10" y="-5" width="20" height="10"/>',o:'<circle r="4.5" fill="none" stroke="#D6B779"/><circle r="1.6" fill="#D6B779"/>',l:'<path d="M-6 0C-14-6-20-2-24 2M6 0c8-6 14-2 18 2" fill="none" stroke="#D6B779"/><circle r="2.4" fill="#D6B779"/>'};
  A('.dv').forEach(function(el){
    el.outerHTML='<svg class="dvs" viewBox="-120 -10 240 20" aria-hidden="true" style="'+(el.getAttribute('style')||'')+'"><path d="M-116 0H-30C-22 0-20-5-26-5M116 0H30C22 0 20-5 26-5" fill="none" stroke="#D6B779" stroke-width="1"/>'+C[el.dataset.c]+'</svg>';
  });
  // corners
  function cs(c){return '<svg class="cn '+c+'" viewBox="0 0 60 60" aria-hidden="true"><use href="#cn"/></svg>';}
  A('.pa').forEach(function(p){p.insertAdjacentHTML('afterbegin','<div class="fm"></div>'+cs('c1')+cs('c2')+cs('c3')+cs('c4'));});
    // preloader
  var pb=$('#pb'),pc=$('#pc'),t0=Date.now(),dur=rm?100:2200;
  var iv=setInterval(function(){var p=Math.min(100,Math.round((Date.now()-t0)/dur*100));pb.style.width=p+'%';pc.textContent=p+'%';if(p>=100){clearInterval(iv);setTimeout(function(){$('#pre').classList.add('gone');},300);}},40);
  // envelope
  var env=$('#env'),el=$('#envl');
  $('#seal').addEventListener('click',function(){
    el.classList.add('open');
    setTimeout(function(){env.classList.add('gone');document.body.classList.add('go');},rm?100:2000);
  });
  if(rm)document.body.classList.add('go');
  // calendar (Jan 2027 starts Friday)
  var h='';
  ['MON','TUE','WED','THU','FRI','SAT','SUN'].forEach(function(w){h+='<span class="w">'+w+'</span>';});
  for(i=0;i<4;i++)h+='<b></b>';
  for(i=1;i<=31;i++)h+='<b'+(i===24?' class="hl"':'')+'>'+i+'</b>';
  $('#g7').innerHTML=h;
  // venues
  var V=[['Colosseum, Renai Cochin,<br>Palarivattom, Kochi','Colosseum+Renai+Cochin+Palarivattom+Kochi','#ar1'],['Queen’s Convention Centre,<br>North Paravoor, Ernakulam','Queens+Convention+Centre+North+Paravoor+Ernakulam','#ar2']],tb=A('.tabs button');
  function sv(k){$('#vn').innerHTML=V[k][0];$('#vm').href='https://www.google.com/maps/search/?api=1&query='+V[k][1];$('#aru').setAttribute('href',V[k][2]);tb.forEach(function(b,j){b.setAttribute('aria-selected',j===k?'true':'false');});}
  tb.forEach(function(b){b.addEventListener('click',function(){sv(+b.dataset.i);});});sv(0);
  // reveal on scroll
  var els=A('.rv');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}});},{threshold:.1});els.forEach(function(e){io.observe(e);});}
  else els.forEach(function(e){e.classList.add('on');});
  // petals
  if(!rm)for(i=0;i<18;i++){
    var s=document.createElement('span'),f=i%4===0;
    s.className='pt'+(f?'':' lf'+(i%3===0?' w':''));
    if(f)s.innerHTML='<svg viewBox="0 0 20 20"><use href="#fl5"/></svg>';
    s.style.cssText='left:'+Math.random()*100+'vw;'+(f?'width:14px;height:14px;':'')+'animation-duration:'+(11+Math.random()*12)+'s;animation-delay:-'+Math.random()*20+'s;--dx:'+(Math.random()*160-80)+'px';
    document.body.appendChild(s);
  }
})();
