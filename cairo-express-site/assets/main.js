(function(){
var D=document,W=window,$=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,GO='cubic-bezier(.2,.8,.2,1)';
W.dataLayer=W.dataLayer||[];
D.addEventListener('click',function(e){var a=e.target.closest('[data-ev]');if(a)W.dataLayer.push({event:a.dataset.ev})});

if($('.stage')){ /* صفحات المقالات بلا واجهة ولا نموذج */
/* كاروسيل الواجهة: الصورة الجديدة تخرج من الحارات الحمراء على خمس شرائح */
(function(){
var S=[['truck','سيارة نقل عفش مغلقة أمام عمارة سكنية','50% 60%'],['load','تحميل العفش في سيارة مغلقة بجوار ونش','50% 60%'],['winch','ونش رفع أثاث أمام واجهة عمارة','50% 60%'],['sofas','كنب مغلف بالكامل قبل النقل','50% 50%']];
var F=+D.body.dataset.first||0;S=S.slice(F).concat(S.slice(0,F)); /* كل صفحة تبدأ بصورة مختلفة */
var stage=$('.stage'),base=$('.base',stage),ctl=$('.ctl'),tabs=$$('button:not(.pause)',ctl),pause=$('.pause'),lanes=$$('.lanes i'),cur=0,busy=false,off=still,tm,zoom,pre=[];
function pic(n){var m=new Image(),s=S[n];m.alt=s[1];m.sizes='(max-width:860px) 100vw,64vw';m.srcset='assets/img/'+s[0]+'-s.webp 640w,assets/img/'+s[0]+'.webp 1000w';m.src='assets/img/'+s[0]+'.webp';m.style.objectPosition=s[2];return m}
$('img',base).style.objectPosition=S[0][2];
function drift(){if(still)return;zoom=$('img',base).animate([{transform:'scale(1)'},{transform:'scale(1.07)'}],{duration:6500,easing:'linear',fill:'forwards'});if(off)zoom.pause()}
function plan(){clearTimeout(tm);ctl.classList.remove('run');if(off)return;void ctl.offsetWidth;ctl.classList.add('run');tm=setTimeout(function(){if(D.hidden)plan();else go((cur+1)%S.length)},4000)}
function go(n){if(busy||n===cur)return;var m=pre[n]=pre[n]||pic(n);
 if(!m.complete){m.onload=function(){go(n)};m.onerror=plan;return}
 busy=true;clearTimeout(tm);tabs[cur].removeAttribute('aria-current');tabs[n].setAttribute('aria-current','true');cur=n;ctl.classList.remove('run');
 function end(slats){base.replaceChildren(pic(n));var im=$('img',base);(im.decode?im.decode():Promise.resolve()).catch(function(){}).then(function(){slats.forEach(function(s){s.remove()});busy=false;drift();plan()})}
 if(still){end([]);return}
 var order=[2,0,3,1,4],slats=[],last;
 for(var i=0;i<5;i++){var s=D.createElement('div'),im=pic(n);s.className='slat';s.setAttribute('aria-hidden','true');s.style.top=i*20+'%';im.style.top=-i*100/1.01+'%';s.appendChild(im);stage.insertBefore(s,ctl);slats.push(s);
  last=s.animate([{transform:'translateX(102%)'},{transform:'none'}],{duration:780,delay:order[i]*85,easing:'cubic-bezier(.3,.05,.1,1)',fill:'both'});if(order[i]===4)var fin=last;
  lanes[i].animate([{transform:'scaleX(1)'},{transform:'scaleX(1.16)',offset:.3},{transform:'scaleX(1)'}],{duration:900,delay:order[i]*85,easing:'ease-in-out'})}
 fin.onfinish=function(){end(slats)}}
tabs.forEach(function(b,n){b.addEventListener('click',function(){go(n)})});
function label(){pause.classList.toggle('off',off);pause.setAttribute('aria-label',off?'تشغيل حركة الصور':'إيقاف حركة الصور')}
pause.addEventListener('click',function(){off=!off;label();if(zoom)off?zoom.pause():zoom.play();if(!busy)plan()});
if(!still)lanes.forEach(function(l,i){l.animate([{transform:'scaleX(2.400)'},{transform:'none'}],{duration:900,delay:i*70,easing:GO,fill:'backwards'})});
label();drift();plan();W.addEventListener('load',function(){S.forEach(function(s,n){if(n)pre[n]=pic(n)})});
})();

/* طلب السعر: يجهز رسالة واتساب */
var form=$('.quote');form.addEventListener('submit',function(e){e.preventDefault();var f=$('#q-from'),t=$('#q-to'),m=$('.msg'),bad=[f,t].filter(function(i){var b=!i.value.trim();i.setAttribute('aria-invalid',b);return b});
 m.classList.toggle('bad',!!bad.length);
 if(bad.length){m.textContent='اكتب منطقة التحميل ومنطقة التنزيل أولًا.';bad[0].focus();return}
 m.textContent='تم تجهيز الرسالة. راجعها على واتساب ثم أرسلها.';W.dataLayer.push({event:'quote_submit'});
 var a=D.createElement('a');a.href='https://wa.me/201002524796?text='+encodeURIComponent('السلام عليكم، أريد معرفة سعر نقل '+$('#q-kind').value+'\nمن: '+f.value.trim()+'\nإلى: '+t.value.trim());a.target='_blank';a.rel='noopener';D.body.appendChild(a);a.click();a.remove()});
form.addEventListener('input',function(e){e.target.removeAttribute('aria-invalid')});

}
/* شريط الاتصال يظهر بعد أزرار الواجهة */
var bar=$('.bar');if(!$('.pitch'))bar.classList.add('show');else new IntersectionObserver(function(x){bar.classList.toggle('show',!x[0].isIntersecting&&x[0].boundingClientRect.top<0)}).observe($('.pitch .acts'));

if(still){$$('.stop').forEach(function(s){s.classList.add('on')});return}

/* الظهور عند النزول */
D.documentElement.classList.add('js');
var io=new IntersectionObserver(function(x){x.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -9% 0px'});
$$('.head>h2,.head>p,.svc h3,.svc p,.stop>div,.areas .txt>*,.local h2,.local .txt>p,.local li,.ask h2,.reads .lead h3,.reads .lead p,.reads .list h3,.price>p,dt,dd,details,.last h2,.num,.last .acts').forEach(function(e){e.classList.add('rv');io.observe(e)});
/* العنصر المقصوص بالكامل لا يراه المراقب، لذلك نراقب الحاوية */
var iw=new IntersectionObserver(function(x){x.forEach(function(e){if(e.isIntersecting){$$('.wipe',e.target).forEach(function(w){w.classList.add('in')});iw.unobserve(e.target)}})},{threshold:.12});
$$('.svc article,.stop,.wall .cell,.reads a,.local').forEach(function(p){$$('figure',p).forEach(function(f,i){f.classList.add('wipe');f.style.setProperty('--d',Math.min(i,4)*.09+'s')});iw.observe(p)});
$$('.svc .c').forEach(function(c,i){$('figure',c).style.setProperty('--d',i*.1+'s')});

/* السيارة على الطريق، خطوط الخريطة، وسيارة الختام: كلها مربوطة بالسكرول */
var road=$('.road'),van=$('.van'),stops=$$('.stop'),ways=$$('.way'),ends=$$('.end'),map=$('.map'),last=$('.last'),drive=$('.drive'),tick=false;
function cl(v){return Math.max(0,Math.min(1,v))}
function paint(){tick=false;if(!road)return;var h=W.innerHeight,r=road.getBoundingClientRect(),y=cl((h*.55-r.top)/r.height)*(r.height-van.clientHeight||r.height-92);
 van.style.transform='translateY('+y+'px)';
 stops.forEach(function(s){s.classList.toggle('on',s.offsetTop+40<y+92)});
 if(map){var m=map.getBoundingClientRect(),p=cl((h*.85-m.top)/(h*.6));
 ways.forEach(function(w,i){var k=cl(p*2-i/ways.length);w.style.strokeDashoffset=1-k;ends[i].style.opacity=cl(k*4-3)})}
 var l=last.getBoundingClientRect(),q=cl((h-l.top)/Math.min(l.height,h*.95));drive.style.transform='translateX('+-(1-q)*(1-q)*110+'%)'}
function ask(){if(!tick){tick=true;requestAnimationFrame(paint)}}
W.addEventListener('scroll',ask,{passive:true});W.addEventListener('resize',ask);W.addEventListener('load',ask);paint();
})();
