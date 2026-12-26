/* تقييمات عملاء حقيقيين وصلت عبر واتساب. لا تغيّر النص أو النجوم، ولإضافة تقييم انسخ سطرًا. at: خط العرض والطول لمكان الدبوس */
var REVIEWS=[
{name:'شريف عبد الرحمن',stars:4.8,area:'مدينة نصر',at:[30.056, 31.345],text:'الشباب وصلوا في المعاد والنقل تم بشكل كويس جدًا.'},
{name:'وائل فتحي',stars:5.0,area:'مصر الجديدة',at:[30.091, 31.325],text:'التغليف كان كويس والعفش وصل من غير خدوش.'},
{name:'خالد رجب',stars:4.5,area:'التجمع الخامس',at:[30.008, 31.43],text:'التعامل محترم والسعر كان مناسب للخدمة.'},
{name:'ياسر إبراهيم',stars:4.0,area:'6 أكتوبر',at:[29.965, 30.935],text:'الشغل كويس بس اتأخروا شوية عن المعاد.'},
{name:'حسام شعبان',stars:4.9,area:'الشيخ زايد',at:[30.04, 30.985],text:'فريق متعاون وفك وتركيب الأثاث تم باحترافية.'},
{name:'أشرف مجدي',stars:4.6,area:'المعادي',at:[29.962, 31.262],text:'تجربة كويسة والعمال كانوا حريصين على العفش.'},
{name:'طارق السيد',stars:4.7,area:'الرحاب',at:[30.06, 31.49],text:'نقلوا الشقة بسرعة والتعامل كان محترم.'},
{name:'نجلاء حسن',stars:4.9,area:'شيراتون',at:[30.105, 31.375],text:'ناس ذوق والتغليف كان ممتاز والعفش وصل سليم.'},
{name:'منى عبد العزيز',stars:3.8,area:'الدقي',at:[30.038, 31.211],text:'الخدمة جيدة والسعر مناسب، عندي ملاحظة بسيطة على الانتظار.'},
{name:'رامي فؤاد',stars:4.5,area:'المهندسين',at:[30.057, 31.2],text:'أول مرة أتعامل معاهم والتجربة كانت مرضية.'}];
(function(){
var D=document,quote=D.querySelector('.quote');
  /* خريطة تعبيرية للقاهرة الكبرى، وكل تقييم يعرض الجزء الخاص بمنطقته */
  var K = 1000, X = function (lon) { return (lon - 30.8) * .866 * K; }, Y = function (lat) { return (30.25 - lat) * K; };
  var path = function (pts, close) {
    var p = pts.map(function (q) { return [X(q[1]), Y(q[0])]; }), n = p.length, d = '';
    var mid = function (a, b) { return ((a[0] + b[0]) / 2).toFixed(1) + ' ' + ((a[1] + b[1]) / 2).toFixed(1); };
    if (close) { d = 'M' + mid(p[n - 1], p[0]); p.forEach(function (a, i) { d += 'Q' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' ' + mid(a, p[(i + 1) % n]); }); return d + 'Z'; }
    d = 'M' + p[0].map(function (v) { return v.toFixed(1); }).join(' ');
    for (var i = 1; i < n - 1; i++) d += 'Q' + p[i][0].toFixed(1) + ' ' + p[i][1].toFixed(1) + ' ' + mid(p[i], p[i + 1]);
    return d + 'L' + p[n - 1].map(function (v) { return v.toFixed(1); }).join(' ');
  };
  var NILE = path([[30.2, 31.12], [30.13, 31.2], [30.1, 31.236], [30.07, 31.226], [30.045, 31.229], [30.02, 31.222], [29.99, 31.226], [29.96, 31.243], [29.92, 31.275], [29.84, 31.292]]);
  var RING = path([[30.13, 31.3], [30.12, 31.375], [30.06, 31.41], [30, 31.385], [29.972, 31.31], [29.985, 31.22], [30, 31.14], [30.05, 31.145], [30.1, 31.18], [30.14, 31.24]], true);
  var ROADS = [
    [[30.06, 31.205], [30.055, 31.08], [30.045, 30.98], [29.97, 30.92], [29.9, 30.88]],
    [[30.02, 31.2], [29.985, 31.13], [29.97, 31.03], [29.96, 30.9]],
    [[30.1, 30.99], [30.03, 31.01], [29.95, 30.98]],
    [[30.095, 31.33], [30.085, 31.42], [30.09, 31.5], [30.1, 31.62], [30.12, 31.8]],
    [[30.095, 31.325], [30.125, 31.345], [30.17, 31.43]],
    [[30.02, 31.275], [30.01, 31.3], [30.005, 31.325]],
    [[30.12, 31.59], [30.085, 31.625], [30.06, 31.68]],
    [[30.03, 31.38], [30.015, 31.43], [30.01, 31.5], [30.02, 31.56]],
    [[30.11, 31.38], [30.07, 31.345], [30.02, 31.31], [29.95, 31.285], [29.87, 31.31]],
    [[30.12, 31.4], [30.095, 31.34], [30.06, 31.285], [30.01, 31.24]],
    [[30.07, 31.24], [30.066, 31.32], [30.05, 31.36], [30.045, 31.41]],
    [[30.09, 31.5], [30.05, 31.475], [30, 31.47], [29.96, 31.44]],
    [[30.09, 31.2], [30.06, 31.195], [30.03, 31.21], [29.95, 31.215]]
  ].map(function (r) { return path(r); });
  var blob = function (lat, lon, rx, ry, c) { return '<ellipse cx="' + X(lon) + '" cy="' + Y(lat) + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '"/>'; };
  var BASE = '<rect x="-100" y="-50" width="1150" height="600" fill="#e6e8ea"/>' +
    '<rect x="-100" y="-50" width="1150" height="600" fill="url(#rvGrid)"/>' +
    [[30.04, 31.262, 7, 9], [30.047, 31.223, 3, 7], [30.075, 31.35, 9, 5], [30.022, 31.213, 6, 5], [29.968, 31.28, 6, 4], [30.03, 31.455, 9, 6], [30.065, 31.505, 6, 5], [30.05, 31, 8, 5], [30.028, 30.968, 6, 5], [29.975, 30.95, 9, 6], [29.95, 30.915, 6, 5], [30.1, 31.34, 5, 4], [30.052, 31.188, 4, 3], [30.012, 31.405, 6, 5], [30.1, 31.65, 9, 6], [30.075, 31.62, 7, 5], [30.02, 31.305, 6, 4], [30.135, 31.36, 6, 4]].map(function (g) { return blob(g[0], g[1], g[2], g[3], '#a5dbae'); }).join('') +
    '<rect x="' + X(31.392) + '" y="' + Y(30.135) + '" width="38" height="20" rx="4" fill="#d5d9dc"/>' +
    '<path d="M' + (X(31.392) + 5) + ' ' + (Y(30.135) + 14) + 'l28-8" stroke="#fff" stroke-width="3"/>' +
    '<path d="M' + X(31.128) + ' ' + Y(29.972) + 'l6-10 6 10zM' + (X(31.128) + 9) + ' ' + Y(29.972) + 'l4-7 4 7z" fill="#e2b85a"/>' +
    '<path d="' + NILE + '" fill="none" stroke="#8cc4f3" stroke-width="10"/>' +
    [RING].concat(ROADS).map(function (d) { return '<path d="' + d + '" fill="none" stroke="#b3bac0" stroke-width="4.6"/>'; }).join('') +
    ROADS.map(function (d) { return '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="3"/>'; }).join('') +
    '<path d="' + RING + '" fill="none" stroke="#f0898c" stroke-width="3"/>';
  var MAP = function (at, w, h) {
    return '<svg viewBox="' + (X(at[1]) - w / 2).toFixed(1) + ' ' + (Y(at[0]) - h * .58).toFixed(1) + ' ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid slice"><defs><pattern id="rvGrid" width="7" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><path d="M0 0H7M0 0V6" stroke="#f6f7f8" stroke-width="1.5"/></pattern></defs>' + BASE + '</svg>' +
      '<i class="rf-ring"></i><svg class="rf-pin" viewBox="0 0 30 40"><path d="M15 1C7 1 1 7 1 15c0 10 14 24 14 24s14-14 14-24C29 7 23 1 15 1z" fill="#c4161c" stroke="#fff" stroke-width="2"/><circle cx="15" cy="15" r="5.500" fill="#fff"/></svg>';
  };

/* تقييم المنطقة نفسها يظهر أولًا في صفحتها */
var here=D.body.dataset.area;REVIEWS=REVIEWS.filter(function(r){return r.area===here}).concat(REVIEWS.filter(function(r){return r.area!==here}));
var box=D.createElement('aside'),q=function(s){return box.querySelector(s)},i=-1,tm,closed=false,held=false;
box.className='rf';box.setAttribute('aria-label','آراء العملاء');
box.innerHTML='<div class="rf-map" aria-hidden="true"></div><div class="rf-b"><p class="rf-n"><b></b><span></span></p><p class="rf-s" role="img"></p><p class="rf-t"></p></div><button type="button" aria-label="إغلاق التقييمات">×</button>';
D.body.appendChild(box);
function later(f,ms){clearTimeout(tm);tm=setTimeout(f,ms)}
function hide(){if(held)return later(hide,1500);box.classList.remove('show');later(show,2000)}
function show(){if(closed)return;if(above()||D.hidden)return later(show,700);
 i=(i+1)%REVIEWS.length;var r=REVIEWS[i],n=Math.max(0,Math.min(5,r.stars||0)),s=q('.rf-s');
 q('.rf-map').innerHTML=MAP(r.at,92,112);q('.rf-n b').textContent=r.name;q('.rf-n span').textContent=r.area;q('.rf-t').textContent=r.text;
 s.hidden=!n;s.innerHTML='<span>★★★★★<i style="width:'+n*20+'%">★★★★★</i></span><b>'+n.toFixed(1)+'</b>';s.setAttribute('aria-label',n.toFixed(1)+' من 5 نجوم');
 box.classList.add('show');later(hide,7000)}
box.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')held=true});box.addEventListener('pointerleave',function(){held=false});
box.addEventListener('focusin',function(e){held=e.target.matches(':focus-visible')});box.addEventListener('focusout',function(){held=false});
q('button').addEventListener('click',function(){closed=true;clearTimeout(tm);box.classList.remove('show')});
/* لا تظهر قبل أن يتجاوز الزائر نموذج طلب السعر */
function above(){return quote&&quote.getBoundingClientRect().bottom>76}
addEventListener('scroll',function(){if(box.classList.contains('show')&&above()){held=false;hide()}},{passive:true});
later(show,1500);
})();
