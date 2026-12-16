/* CoachDW.com hero: fits the title and typed lines to the margins, shimmers
   STRENGTH FOR LIFE, types the two lines over the two photos and loops.
   After the first round it opens the welcome pop-up (first visit only). */
(function () {
const sflt=document.getElementById('sflt');
function fitSfl(){const box=sflt.parentElement,cs=getComputedStyle(box),w=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);sflt.style.fontSize='40px';sflt.style.fontSize=(40*w/sflt.getBoundingClientRect().width)+'px'}
function fitLines(){document.querySelectorAll('.line').forEach(el=>{const cs=getComputedStyle(el),w=el.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);el.style.fontSize='30px';const m=Math.max(...[...el.querySelectorAll('.ln')].map(l=>l.getBoundingClientRect().width));el.style.fontSize=(30*w/m)+'px'})}
const fitAll=()=>{fitSfl();fitLines()};
fitAll();addEventListener('resize',fitAll);document.fonts&&document.fonts.ready.then(fitAll);
function prep(el){const out=[];const walk=n=>{if(n.classList&&n.classList.contains('ln')){const before=out.length;walkKids(n);if(out.length>before)out[out.length-1].dataset.p=1;return}walkKids(n)};const walkKids=n=>{[...n.childNodes].forEach(k=>{if(k.nodeType===3){const f=document.createDocumentFragment();[...k.textContent].forEach(ch=>{const s=document.createElement('span');s.className='c';s.textContent=ch;s.setAttribute('aria-hidden','true');f.appendChild(s);out.push(s)});k.replaceWith(f)}else walk(k)})};walk(el);return out}
const caret=document.createElement('span');caret.className='caret';caret.setAttribute('aria-hidden','true');
document.querySelectorAll('.ln').forEach(l=>l.dataset.ln=1);
function type(cs,speed){return new Promise(res=>{let i=0;cs[0]&&cs[0].before(caret);const step=()=>{if(i>=cs.length){res();return}cs[i].classList.add('on');cs[i].after(caret);const ch=cs[i].textContent;i++;setTimeout(step,speed)};step()})}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const p1=document.getElementById('p1'),p2=document.getElementById('p2'),pb=document.getElementById('playbtn');
const pic=n=>{p1.classList.toggle('on',n===1);p2.classList.toggle('on',n===2);pb.classList.add('on')};
const T=[document.getElementById('t1'),document.getElementById('t3'),document.getElementById('t2')];
const P=[1,2,1];
const say=n=>T.forEach((t,i)=>t.classList.toggle('off',i!==n));
const reset=cs=>cs.forEach(c=>c.classList.remove('on'));
const popClosed=()=>new Promise(r=>{const t=setInterval(()=>{if(!(window.cdwWelcomeOpen&&window.cdwWelcomeOpen())){clearInterval(t);r()}},200)});
const open=()=>{if(window.cdwWelcomeAuto)window.cdwWelcomeAuto()};
(async()=>{if(reduce){document.querySelectorAll('.tw').forEach(e=>e.classList.remove('tw'));pic(1);say(0);await wait(3000);open();return}
const C=T.map(prep);let first=true;
while(true){
  for(let i=0;i<T.length;i++){
    reset(C[i]);say(i);pic(P[i]);
    sflt.classList.remove('shine');void sflt.offsetWidth;sflt.classList.add('shine');   // shimmer sweeps STRENGTH FOR LIFE just before each line types
    await wait(1450);
    await type(C[i],85);await wait(i===T.length-1?2200:1800);
    if(i===T.length-1&&first){first=false;open();await wait(300);await popClosed();await wait(800)}
    T[i].classList.add('off');await wait(i===T.length-1?700:200);
  }
}})();

})();

/* First screen: size the hero photo so the Join the Tribe button sits at the bottom of the screen on load */
(function () {
  var lastW = 0;
  function fitHero(force) {
    var img = document.getElementById('p1'), j = document.querySelector('.hero .jwrap');
    if (!img || !j) return;
    var w = window.innerWidth;
    if (!force && w === lastW) return; // ignore phone address-bar height changes
    lastW = w;
    var vh = window.innerHeight, root = document.documentElement;
    root.style.removeProperty('--phh');
    var cur = img.offsetHeight;
    var bottom = j.getBoundingClientRect().bottom + window.scrollY;
    var want = cur + (vh - 30 - bottom);
    want = Math.max(180, vh * 0.38, Math.min(want, w * 1.6));
    root.style.setProperty('--phh', Math.round(want) + 'px');
  }
  function all() { fitHero(true); }
  if (document.readyState === 'complete') all(); else window.addEventListener('load', all);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(all, 50); });
  window.addEventListener('resize', function () { fitHero(false); });
  window.addEventListener('orientationchange', function () { setTimeout(all, 300); });
})();

/* ECG pulse behind STRENGTH FOR LIFE, looping all the time.
   Four equal heartbeats, evenly spaced along the full title, one at a time from left to right, then round again.
   The shimmer is a soft repeating sheen that glides across on its own slower loop. */
(function () {
  var sflt = document.getElementById('sflt'); if (!sflt) return;
  var band = sflt.parentElement, NS = 'http://www.w3.org/2000/svg';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'ecg'); svg.setAttribute('aria-hidden', 'true');
  band.appendChild(svg);
  var BEATS = 4, DRAW = 300, HOLD = 100, FADE = 300, STEP = DRAW + HOLD + FADE, PERIOD = BEATS * STEP, LOW = 0.1, SHEEN = 3600;   // SHEEN: ms for the sheen to cross the title once
  var paths = [0, 1, 2, 3].map(function () { var p = document.createElementNS(NS, 'path'); p.style.opacity = 0; svg.appendChild(p); return p; });
  function build() {
    var b = band.getBoundingClientRect(), t = sflt.getBoundingClientRect();
    svg.setAttribute('viewBox', '0 0 ' + b.width + ' ' + b.height);
    var top = 2, bot = b.height - 2, base = t.top - b.top + t.height * (0.5 + LOW), amp = base - top, fs = parseFloat(getComputedStyle(sflt).fontSize), u = Math.min(fs * 0.14, 11);
    paths.forEach(function (p, k) {
      var c = t.left - b.left + t.width * (k + .5) / BEATS, d = 'M' + (c - 7 * u).toFixed(1) + ' ' + base.toFixed(1);
      var L = function (dx, dy) { d += ' L' + (c + dx * u).toFixed(1) + ' ' + (base - dy).toFixed(1); };
      // P wave, Q dip, tall R spike, deep S, back to baseline, T wave
      L(-4.6, 0); L(-3.8, amp * .12); L(-3.0, 0);
      L(-1.2, 0); L(-0.6, -amp * .14); L(0, amp); L(0.7, -(bot - base)); L(1.3, 0);
      L(2.6, 0); L(3.6, amp * .22); L(4.6, 0); L(7, 0);
      p.setAttribute('d', d); p.style.strokeDasharray = p.getTotalLength();
    });
  }
  function beat(k) {   // draw, hold, fade
    var p = paths[k], len = p.getTotalLength();
    p.getAnimations().forEach(function (a) { a.cancel(); });   // clear last time round's fade, or it holds the beat invisible
    p.style.opacity = 1;
    p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: DRAW, easing: 'linear', fill: 'forwards' }).onfinish = function () {
      p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE, delay: HOLD, easing: 'ease-out', fill: 'forwards' }).onfinish = function () { p.style.opacity = 0; };
    };
  }
  var sheen = null, t0 = 0, last = -1;
  function start() {
    if (!paths[0].animate) return;
    build();
    var W = sflt.getBoundingClientRect().width;
    if (sheen) sheen.cancel();
    sflt.style.backgroundSize = W + 'px 100%'; sflt.style.backgroundRepeat = 'repeat-x';
    // a tile one title wide with the highlight in its middle, moving one width every SHEEN ms
    sheen = sflt.animate([{ backgroundPosition: (-W / 2) + 'px 0' }, { backgroundPosition: (W / 2) + 'px 0' }], { duration: SHEEN, iterations: Infinity, easing: 'linear' });
    t0 = performance.now(); last = -1;
  }
  function tick(now) {   // fire each beat on the same clock as the sheen, so they never drift apart
    requestAnimationFrame(tick);
    if (!sheen) return;
    var slot = Math.floor((now - t0 + DRAW / 2 - STEP / 2) / STEP);
    if (slot !== last && slot >= 0) { last = slot; beat(((slot % BEATS) + BEATS) % BEATS); }
  }
  function go() { start(); requestAnimationFrame(tick); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(go, 300); }); else setTimeout(go, 300);
  var rw = 0; window.addEventListener('resize', function () { if (window.innerWidth !== rw) { rw = window.innerWidth; setTimeout(start, 200); } });
})();
