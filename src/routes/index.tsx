import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Typewriter — Emails that write themselves" },
      { name: "description", content: "One sentence from you. Perfect replies forever. AI-powered email co-pilot." },
      { property: "og:title", content: "Typewriter — Emails that write themselves" },
      { property: "og:description", content: "One sentence from you. Perfect replies forever." },
    ],
  }),
  component: Index,
});

const CSS = `
:root{
  --green:#22392a; --green-deep:#1c3324; --ink:#181715;
  --mono-muted:#7d8a7f; --mono-faint:#a9b3a7; --line:#c2cdbf;
  --card:#ffffff; --tw-body:#e9e7df; --tw-body-2:#dcdacf; --tw-key:#fbfbf9;
  --platen:#1d1d1b; --bg-cream:#f4f2ea; --bg-sage:#cad4c4;
}
.tw-root *{box-sizing:border-box;}
.tw-root{
  font-family:"Space Mono",monospace;color:var(--green);
  background:radial-gradient(125% 95% at 50% -8%, #fbfaf5 0%, #f1efe6 30%, #dfe5da 60%, #c6d1c1 100%) fixed;
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow-x:hidden;min-height:900px;
}
.tw-root a{color:inherit;}
.tw-root button{font-family:inherit;}
.hero{position:relative;width:100%;max-width:1280px;margin:0 auto;min-height:clamp(700px,100vh,1000px);display:flex;flex-direction:column;padding:22px 40px 0;}
.nav{position:relative;z-index:40;display:flex;align-items:center;justify-content:space-between;gap:24px;max-width:880px;margin:0 auto;padding:13px 14px 13px 28px;background:rgba(255,255,255,0.55);border:1px solid rgba(255,255,255,0.8);border-radius:999px;backdrop-filter:blur(10px);box-shadow:0 10px 30px -18px rgba(34,57,42,0.4);width:100%;}
.brand{font-weight:700;font-size:18px;letter-spacing:-0.5px;color:var(--green-deep);}
.nav-links{display:flex;gap:34px;font-size:14px;color:var(--green);}
.nav-links a{text-decoration:none;opacity:.85;transition:opacity .2s;}
.nav-links a:hover{opacity:1;}
.nav-cta{font-family:"Space Mono",monospace;font-weight:700;font-size:13.5px;color:#f3f1ea;background:var(--ink);border:none;border-radius:999px;padding:11px 22px;cursor:pointer;transition:transform .2s,background .2s;}
.nav-cta:hover{background:#000;transform:translateY(-1px);}
.annot{position:absolute;top:128px;font-size:11px;letter-spacing:1px;color:var(--mono-muted);z-index:5;}
.annot.left{left:40px;} .annot.right{right:40px;}
.circle{position:absolute;top:96px;left:50%;transform:translateX(-50%);width:760px;height:760px;border:1px dashed var(--line);border-radius:50%;opacity:.7;z-index:1;pointer-events:none;}
.crosshair{position:absolute;top:246px;color:var(--mono-faint);font-size:22px;z-index:2;user-select:none;}
.crosshair.l{left:128px;} .crosshair.r{right:128px;}
.center{position:relative;z-index:20;text-align:center;padding-top:34px;}
.badge{display:inline-block;font-size:11.5px;font-weight:700;letter-spacing:1.5px;color:var(--green);background:rgba(255,255,255,0.5);border:1px solid var(--line);border-radius:999px;padding:8px 18px;}
.h1{font-family:"Space Grotesk",sans-serif;font-weight:700;color:var(--green-deep);font-size:clamp(46px,6.4vw,80px);line-height:.98;letter-spacing:-2.5px;margin:20px 0 0;}
.sub{margin:24px auto 0;font-size:16.5px;letter-spacing:-0.2px;color:#5f7163;}
.start{display:inline-flex;align-items:center;gap:14px;margin-top:34px;font-family:"Space Mono",monospace;font-weight:700;font-size:16px;color:#f3f1ea;background:var(--ink);border:none;border-radius:999px;padding:18px 36px;cursor:pointer;transition:transform .2s,background .2s;box-shadow:0 18px 40px -20px rgba(24,23,21,.7);}
.start:hover{background:#000;transform:translateY(-2px);}
.start .arrow{transition:transform .2s;}
.start:hover .arrow{transform:translateX(5px);}
.stage{position:relative;z-index:15;flex:1 1 auto;min-height:320px;margin-top:4px;}
.label{position:absolute;font-size:11px;letter-spacing:1.5px;color:var(--mono-faint);z-index:16;}
.typewriter{position:absolute;left:50%;bottom:-10px;transform:translateX(-50%);width:360px;z-index:18;}
.paper{position:absolute;left:50%;bottom:118px;transform:translateX(-52%) rotate(-1.5deg);width:236px;height:150px;background:#fffefb;border-radius:3px;box-shadow:0 -2px 18px -6px rgba(34,57,42,.18),0 14px 30px -22px rgba(0,0,0,.4);padding:20px 22px;z-index:17;text-align:left;}
.paper .p-label{font-size:9px;letter-spacing:1.5px;color:var(--mono-faint);display:flex;align-items:center;justify-content:space-between;}
.paper .p-label .dot{width:6px;height:6px;border-radius:50%;background:#e0892f;display:inline-block;}
.paper .rule{height:1px;background:#ece9e1;margin:8px 0 12px;}
.paper .p-line{font-size:9.5px;color:#9aa399;margin-bottom:6px;}
.paper .p-line b{color:#6c7a6e;font-weight:400;}
.tw-body{position:relative;width:360px;height:200px;background:linear-gradient(180deg,#efeee7 0%,#e4e2d9 60%,#d6d4ca 100%);border-radius:30px 30px 26px 26px;box-shadow:inset 0 2px 2px rgba(255,255,255,.9),inset 0 -10px 22px rgba(150,150,140,.25),0 36px 60px -30px rgba(40,55,42,.55);z-index:18;}
.platen{position:absolute;top:18px;left:50%;transform:translateX(-50%);width:300px;height:42px;background:linear-gradient(180deg,#2a2a27,#141413);border-radius:10px;box-shadow:inset 0 2px 3px rgba(255,255,255,.12),0 6px 14px -6px rgba(0,0,0,.5);}
.platen::before,.platen::after{content:"";position:absolute;top:7px;width:14px;height:28px;border-radius:4px;background:#0c0c0b;}
.platen::before{left:-7px;} .platen::after{right:-7px;}
.keyboard{position:absolute;top:74px;left:50%;transform:translateX(-50%);width:300px;}
.machine-label{position:absolute;top:60px;left:50%;transform:translateX(-50%);font-size:8px;letter-spacing:2px;color:#9a9a8e;}
.krow{display:flex;justify-content:center;gap:7px;margin-bottom:7px;}
.krow.r2{padding:0 12px;} .krow.r3{padding:0 26px;}
.key{width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#ffffff,#efeee8 75%);box-shadow:0 2px 3px rgba(80,80,70,.28),inset 0 1px 1px #fff;display:flex;align-items:center;justify-content:center;font-size:8.5px;font-weight:700;color:#4a4a44;}
.spacebar{margin:3px auto 0;width:150px;height:14px;border-radius:8px;background:radial-gradient(circle at 50% 20%,#ffffff,#e8e7e0);box-shadow:0 2px 4px rgba(80,80,70,.3),inset 0 1px 1px #fff;}
.raw{position:absolute;left:6px;bottom:60px;width:222px;background:#fff;border-radius:6px;padding:18px 20px 22px;transform:rotate(-3deg);box-shadow:0 26px 50px -26px rgba(40,55,42,.5);z-index:19;}
.raw .r-head{font-size:9.5px;letter-spacing:1px;color:#9aa399;display:flex;align-items:center;gap:7px;margin-bottom:10px;}
.raw .r-head .gdot{width:6px;height:6px;border-radius:50%;background:var(--green);}
.raw .hand{font-family:"Caveat",cursive;font-weight:600;font-size:26px;color:var(--green-deep);line-height:1;white-space:nowrap;}
.gen{position:absolute;right:0;bottom:18px;width:236px;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 30px 60px -28px rgba(40,55,42,.55);z-index:19;text-align:left;}
.gen .bar{display:flex;align-items:center;justify-content:space-between;padding:11px 14px;border-bottom:1px solid #f0eee7;}
.gen .lights{display:flex;gap:5px;}
.gen .lights i{width:8px;height:8px;border-radius:50%;display:block;}
.gen .lights i:nth-child(1){background:#e06a5a;}
.gen .lights i:nth-child(2){background:#e3b34e;}
.gen .lights i:nth-child(3){background:#62b06a;}
.gen .sent{font-size:9px;color:#b3bbb1;letter-spacing:.5px;}
.gen .body{padding:14px;}
.gen .from{display:flex;align-items:center;gap:9px;margin-bottom:13px;}
.gen .avatar{width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#7d8a7f,#4d5a50);flex:none;}
.gen .from .nm{font-size:10px;font-weight:700;color:#3c473d;}
.gen .from .su{font-size:8.5px;color:#aab1a6;margin-top:2px;}
.gen .msg{font-size:9.5px;line-height:1.7;color:#65726a;}
.gen .msg p{margin-bottom:9px;}
.sticky-nav{position:fixed;top:14px;left:50%;transform:translateX(-50%) translateY(-130%);z-index:120;width:min(880px,calc(100% - 36px));display:flex;align-items:center;justify-content:space-between;gap:24px;padding:11px 12px 11px 26px;background:rgba(248,247,241,.82);border:1px solid rgba(255,255,255,.85);border-radius:999px;backdrop-filter:blur(14px);box-shadow:0 14px 40px -20px rgba(34,57,42,.5);transition:transform .45s cubic-bezier(.2,.8,.2,1);}
.sticky-nav.show{transform:translateX(-50%) translateY(0);}
.sticky-nav .brand{font-size:16px;}
.sticky-nav .nav-links{font-size:13px;gap:28px;}
.sticky-nav .nav-cta{padding:9px 18px;font-size:12.5px;}
.wrap{max-width:1180px;margin:0 auto;padding:0 40px;}
.block{position:relative;padding:120px 0;}
.fig{font-size:11px;letter-spacing:1.6px;color:var(--mono-muted);display:flex;align-items:center;gap:12px;margin-bottom:22px;}
.fig::before{content:"";width:26px;height:1px;background:var(--line);}
.sec-head{max-width:760px;}
.sec-head h2{font-family:"Space Grotesk",sans-serif;font-weight:700;color:var(--green-deep);font-size:clamp(34px,4.4vw,56px);line-height:1.02;letter-spacing:-1.6px;}
.sec-head p{margin-top:18px;font-size:16px;line-height:1.7;color:#5f7163;max-width:560px;}
.reveal{opacity:0;transform:translateY(26px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1);}
.reveal.in{opacity:1;transform:none;}
.reveal.d1{transition-delay:.08s;} .reveal.d2{transition-delay:.16s;} .reveal.d3{transition-delay:.24s;}
.trust{border-top:1px solid rgba(34,57,42,.08);border-bottom:1px solid rgba(34,57,42,.08);background:rgba(255,255,255,.35);}
.trust .wrap{display:flex;align-items:center;gap:46px;padding-top:30px;padding-bottom:30px;flex-wrap:wrap;}
.trust .tlabel{font-size:11px;letter-spacing:1.4px;color:var(--mono-muted);white-space:nowrap;}
.trust .logos{display:flex;align-items:center;gap:44px;flex-wrap:wrap;flex:1;}
.trust .logos span{font-family:"Space Grotesk",sans-serif;font-weight:600;font-size:19px;color:#56655a;opacity:.7;letter-spacing:-.5px;transition:opacity .3s;}
.trust .logos span:hover{opacity:1;}
.feat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:56px;}
.fcard{background:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.9);border-radius:18px;padding:30px 28px 32px;box-shadow:0 26px 50px -34px rgba(34,57,42,.45);transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s;}
.fcard:hover{transform:translateY(-6px);box-shadow:0 34px 60px -32px rgba(34,57,42,.5);}
.ficon{width:48px;height:48px;border-radius:12px;background:var(--green-deep);display:flex;align-items:center;justify-content:center;margin-bottom:22px;}
.ficon svg{width:24px;height:24px;stroke:#f1efe6;fill:none;stroke-width:1.6;}
.fcard h3{font-family:"Space Grotesk",sans-serif;font-weight:600;font-size:21px;color:var(--green-deep);letter-spacing:-.4px;}
.fcard p{margin-top:12px;font-size:14px;line-height:1.7;color:#65726a;}
.fcard .ftag{margin-top:18px;font-size:10.5px;letter-spacing:1px;color:var(--mono-faint);}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin-top:60px;}
.step{position:relative;padding:0 34px;}
.step:not(:last-child)::after{content:"";position:absolute;top:34px;right:-1px;width:1px;height:calc(100% - 34px);background:var(--line);}
.step .num{font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:15px;color:var(--green-deep);width:54px;height:54px;border:1px dashed var(--line);border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.55);}
.step h3{font-family:"Space Grotesk",sans-serif;font-weight:600;font-size:23px;color:var(--green-deep);margin-top:26px;letter-spacing:-.4px;}
.step p{margin-top:12px;font-size:14px;line-height:1.7;color:#65726a;max-width:280px;}
.step .chip{display:inline-block;margin-top:18px;font-size:11px;letter-spacing:.5px;color:var(--mono-muted);background:rgba(34,57,42,.06);padding:6px 12px;border-radius:999px;}
.manifesto{background:radial-gradient(120% 120% at 50% 0%,#20322a 0%,#16241d 60%,#101a15 100%);color:#e7ece6;overflow:hidden;}
.manifesto .fig{color:#7f9285;}
.manifesto .fig::before{background:rgba(255,255,255,.18);}
.m-anno{position:absolute;font-size:11px;letter-spacing:1.4px;color:rgba(231,236,230,.35);}
.m-anno.tl{top:40px;left:40px;} .m-anno.tr{top:40px;right:40px;}
.m-circle{position:absolute;top:50%;left:50%;width:680px;height:680px;border:1px dashed rgba(255,255,255,.12);border-radius:50%;transform:translate(-50%,-50%);pointer-events:none;}
.m-quote{font-family:"Space Grotesk",sans-serif;font-weight:500;font-size:clamp(30px,3.8vw,50px);line-height:1.18;letter-spacing:-1.2px;max-width:900px;margin:0 auto;text-align:center;position:relative;z-index:2;}
.m-quote .accent{color:#9ec7a6;}
.m-type{font-family:"Space Mono",monospace;font-weight:700;}
.caret{display:inline-block;width:3px;height:1em;background:#9ec7a6;margin-left:4px;vertical-align:-2px;animation:tw-blink 1s step-end infinite;}
@keyframes tw-blink{50%{opacity:0;}}
.m-sign{text-align:center;margin-top:40px;font-size:13px;letter-spacing:1px;color:rgba(231,236,230,.5);position:relative;z-index:2;}
.price-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:56px;align-items:stretch;}
.pcard{background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.9);border-radius:20px;padding:34px 30px 36px;display:flex;flex-direction:column;box-shadow:0 26px 50px -36px rgba(34,57,42,.45);transition:transform .35s;}
.pcard:hover{transform:translateY(-6px);}
.pcard.feature{background:linear-gradient(180deg,#1f3328,#15231b);color:#e7ece6;border-color:rgba(255,255,255,.08);box-shadow:0 40px 70px -30px rgba(20,35,27,.7);}
.pcard .ptier{font-size:11px;letter-spacing:1.4px;color:var(--mono-muted);}
.pcard.feature .ptier{color:#9ec7a6;}
.pcard .pname{font-family:"Space Grotesk",sans-serif;font-weight:600;font-size:24px;color:var(--green-deep);margin-top:8px;letter-spacing:-.4px;}
.pcard.feature .pname{color:#fff;}
.pcard .pprice{font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:46px;color:var(--green-deep);margin-top:20px;letter-spacing:-2px;}
.pcard.feature .pprice{color:#fff;}
.pcard .pprice span{font-family:"Space Mono",monospace;font-size:13px;font-weight:400;color:var(--mono-muted);letter-spacing:0;}
.pcard.feature .pprice span{color:#8fa395;}
.pcard ul{list-style:none;margin:24px 0 28px;padding:0;display:flex;flex-direction:column;gap:13px;}
.pcard li{font-size:13.5px;color:#5f7163;display:flex;gap:10px;align-items:flex-start;line-height:1.5;}
.pcard.feature li{color:#c4cfc6;}
.pcard li::before{content:"+";color:var(--green);font-weight:700;flex:none;}
.pcard.feature li::before{color:#9ec7a6;}
.pbtn{margin-top:auto;font-family:"Space Mono",monospace;font-weight:700;font-size:14px;text-align:center;padding:15px;border-radius:999px;cursor:pointer;border:1px solid var(--ink);background:transparent;color:var(--ink);transition:background .25s,color .25s;}
.pbtn:hover{background:var(--ink);color:#f3f1ea;}
.pcard.feature .pbtn{background:#f1efe6;color:var(--ink);border-color:#f1efe6;}
.pcard.feature .pbtn:hover{background:#fff;}
.pbadge{font-size:10px;letter-spacing:1px;background:#9ec7a6;color:#15231b;padding:4px 10px;border-radius:999px;font-weight:700;align-self:flex-start;margin-bottom:14px;}
.cta{text-align:center;}
.cta h2{font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:clamp(38px,5.5vw,72px);line-height:1;letter-spacing:-2.4px;color:var(--green-deep);}
.cta p{margin:22px auto 0;font-size:16px;color:#5f7163;}
.tw-footer{border-top:1px solid rgba(34,57,42,.1);padding:60px 0 40px;}
.tw-footer .wrap{display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;gap:30px;}
.tw-footer .brand{font-family:"Space Mono",monospace;}
.tw-footer .fdesc{margin-top:14px;font-size:13px;line-height:1.7;color:#65726a;max-width:240px;}
.tw-footer h4{font-size:11px;letter-spacing:1.4px;color:var(--mono-muted);margin-bottom:16px;}
.tw-footer ul{list-style:none;padding:0;display:flex;flex-direction:column;gap:11px;}
.tw-footer a{font-size:13.5px;color:#3c473d;text-decoration:none;opacity:.85;transition:opacity .2s;}
.tw-footer a:hover{opacity:1;}
.fbottom{max-width:1180px;margin:46px auto 0;padding:24px 40px 0;border-top:1px solid rgba(34,57,42,.1);display:flex;justify-content:space-between;font-size:11px;letter-spacing:.8px;color:var(--mono-faint);}
@media (max-width:1024px){.h1{font-size:58px;letter-spacing:-1.8px;} .crosshair{display:none;} .annot{font-size:10px;}}
@media (max-width:980px){.feat-grid,.steps,.price-grid{grid-template-columns:1fr;} .step{padding:30px 0;} .step:not(:last-child)::after{display:none;} .step:not(:last-child){border-bottom:1px solid var(--line);} .tw-footer .wrap{grid-template-columns:1fr 1fr;}}
@media (max-width:680px){.hero{padding:20px 18px 0;} .nav-links{display:none;} .sticky-nav .nav-links{display:none;} .h1{font-size:40px;letter-spacing:-1px;} .circle{width:520px;height:520px;} .annot{display:none;} .raw{left:-10px;transform:rotate(-3deg) scale(.85);} .gen{right:-10px;transform:scale(.85);} .block{padding:80px 0;} .wrap{padding:0 22px;} .m-anno{display:none;}}
@media (prefers-reduced-motion:reduce){.reveal{opacity:1!important;transform:none!important;} .caret{animation:none;}}
`;

const ROW1 = ["Q","W","E","R","T","Y","U","I","O","P"];
const ROW2 = ["A","S","D","F","G","H","J","K","L"];
const ROW3 = ["Z","X","C","V","B","N","M"];
const PHRASES = ["the work that matters.","judgment, not jargon.","the next big idea.","being a human."];

function Index() {
  const [sticky, setSticky] = useState(false);
  const [typed, setTyped] = useState("");
  const manifestoRef = useRef<HTMLElement | null>(null);
  const typingStarted = useRef(false);

  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const pending = new Set(reveals);
    const check = () => {
      const h = window.innerHeight;
      for (const el of Array.from(pending)) {
        if (el.getBoundingClientRect().top < h * 0.9) {
          el.classList.add("in");
          pending.delete(el);
        }
      }
      setSticky(window.scrollY > window.innerHeight * 0.85);
      if (!typingStarted.current && manifestoRef.current &&
          manifestoRef.current.getBoundingClientRect().top < window.innerHeight * 0.6) {
        typingStarted.current = true;
        let pi = 0, ci = 0, deleting = false;
        const tick = () => {
          const word = PHRASES[pi];
          if (!deleting) {
            ci++; setTyped(word.slice(0, ci));
            if (ci === word.length) { deleting = true; setTimeout(tick, 1600); return; }
          } else {
            ci--; setTyped(word.slice(0, ci));
            if (ci === 0) { deleting = false; pi = (pi + 1) % PHRASES.length; }
          }
          setTimeout(tick, deleting ? 38 : 78);
        };
        tick();
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    const id = window.setInterval(check, 200);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.clearInterval(id);
    };
  }, []);

  const smooth = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute("href") || "";
    if (href.startsWith("#") && href.length > 1) {
      const t = document.querySelector(href);
      if (t) { e.preventDefault(); const y = (t as HTMLElement).getBoundingClientRect().top + window.scrollY - 20; window.scrollTo({ top: y, behavior: "smooth" }); }
    }
  };

  return (
    <div className="tw-root">
      <style>{CSS}</style>

      <main className="hero">
        <nav className="nav">
          <div className="brand">Typewriter</div>
          <div className="nav-links">
            <a href="#features" onClick={smooth}>Features</a>
            <a href="#pricing" onClick={smooth}>Pricing</a>
            <a href="#manifesto" onClick={smooth}>Manifesto</a>
          </div>
          <button className="nav-cta">Get Access</button>
        </nav>

        <div className="circle" />
        <div className="annot left">FIG. 01 — AUTO_PILOT_INTERFACE</div>
        <div className="annot right">SECURE_CONNECTION: ESTABLISHED</div>
        <div className="crosshair l">+</div>
        <div className="crosshair r">+</div>

        <section className="center">
          <span className="badge">AI-POWERED EMAIL CO-PILOT V2.0</span>
          <h1 className="h1">Emails that<br />write themselves.</h1>
          <p className="sub">One sentence from you. Perfect replies forever.</p>
          <button className="start">Start Typing <span className="arrow">→</span></button>
        </section>

        <section className="stage">
          <div className="label" style={{ left: 178, bottom: 248 }}>RAW INPUT</div>
          <div className="label" style={{ right: 84, bottom: 228 }}>GENERATED DRAFT</div>

          <div className="raw">
            <div className="r-head"><span className="gdot" />BRIEF</div>
            <div className="hand">&ldquo;No budget til Q3.&rdquo;</div>
          </div>

          <div className="typewriter">
            <div className="paper">
              <div className="p-label">AUTOMATED DRAFT <span className="dot" /></div>
              <div className="rule" />
              <div className="p-line">To: <b>Board of Directors</b></div>
              <div className="p-line">Subject: <b>Q3 Financial Strategy</b></div>
            </div>
            <div className="tw-body">
              <div className="platen" />
              <div className="machine-label">HERMES 3000</div>
              <div className="keyboard">
                <div className="krow r1">{ROW1.map(k => <div key={k} className="key">{k}</div>)}</div>
                <div className="krow r2">{ROW2.map(k => <div key={k} className="key">{k}</div>)}</div>
                <div className="krow r3">{ROW3.map(k => <div key={k} className="key">{k}</div>)}</div>
                <div className="spacebar" />
              </div>
            </div>
          </div>

          <div className="gen">
            <div className="bar">
              <div className="lights"><i /><i /><i /></div>
              <div className="sent">Sent</div>
            </div>
            <div className="body">
              <div className="from">
                <div className="avatar" />
                <div>
                  <div className="nm">Julian Marsh</div>
                  <div className="su">Subject: Re: Budget Allocation</div>
                </div>
              </div>
              <div className="msg">
                <p>Hi David,</p>
                <p>Thanks for the update. We understand the Q3 constraints and will revisit the allocation</p>
                <p>Best,<br />Julian</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <nav className={`sticky-nav${sticky ? " show" : ""}`}>
        <div className="brand">Typewriter</div>
        <div className="nav-links">
          <a href="#features" onClick={smooth}>Features</a>
          <a href="#pricing" onClick={smooth}>Pricing</a>
          <a href="#manifesto" onClick={smooth}>Manifesto</a>
        </div>
        <button className="nav-cta">Get Access</button>
      </nav>

      <div className="trust">
        <div className="wrap">
          <div className="tlabel">TRUSTED_BY OPERATORS AT</div>
          <div className="logos">
            <span>Northwind</span><span>Helios</span><span>Ledgerly</span><span>Cohort</span><span>Maple&amp;Co</span>
          </div>
        </div>
      </div>

      <section className="block" id="features">
        <div className="wrap">
          <div className="fig reveal">FIG. 02 — CAPABILITIES</div>
          <div className="sec-head">
            <h2 className="reveal">It reads the room,<br />then reads your mind.</h2>
            <p className="reveal d1">Typewriter studies the thread, your tone, and your history — then drafts a reply you'd actually send. You stay in command; it does the keystrokes.</p>
          </div>
          <div className="feat-grid">
            <article className="fcard reveal">
              <div className="ficon"><svg viewBox="0 0 24 24"><path d="M3 5h18M3 12h12M3 19h16" /></svg></div>
              <h3>Tone matching</h3>
              <p>Learns how you write from your sent folder — punchy with the team, polished with the board. Never sounds like a robot.</p>
              <div className="ftag">MODEL_FIT: PERSONAL</div>
            </article>
            <article className="fcard reveal d1">
              <div className="ficon"><svg viewBox="0 0 24 24"><path d="M12 3v18M5 10l7-7 7 7" /></svg></div>
              <h3>One-line briefs</h3>
              <p>Type the gist — "push the call to Friday" — and get a complete, context-aware reply with the right people and the right ask.</p>
              <div className="ftag">INPUT: 1_SENTENCE</div>
            </article>
            <article className="fcard reveal d2">
              <div className="ficon"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M9 12l2 2 4-4" /></svg></div>
              <h3>Approve &amp; send</h3>
              <p>Nothing leaves without your nod. Review, tweak a word, hit send — or let trusted threads go on autopilot.</p>
              <div className="ftag">CONTROL: HUMAN_LOOP</div>
            </article>
          </div>
        </div>
      </section>

      <section className="block" id="how">
        <div className="wrap">
          <div className="fig reveal">FIG. 03 — THE PROCESS</div>
          <div className="sec-head">
            <h2 className="reveal">Three keys. One sent reply.</h2>
            <p className="reveal d1">From a half-formed thought to a sent email in the time it takes to read this sentence.</p>
          </div>
          <div className="steps">
            <div className="step reveal">
              <div className="num">01</div>
              <h3>Brief it</h3>
              <p>Drop a sentence — or a few words. Typewriter pulls the thread context automatically.</p>
              <span className="chip">&ldquo;No budget til Q3.&rdquo;</span>
            </div>
            <div className="step reveal d1">
              <div className="num">02</div>
              <h3>It drafts</h3>
              <p>The co-pilot writes a full reply in your voice, complete with greeting, ask, and sign-off.</p>
              <span className="chip">HERMES_3000 :: TYPING</span>
            </div>
            <div className="step reveal d2">
              <div className="num">03</div>
              <h3>You approve</h3>
              <p>Read it, nudge it, send it. The whole loop takes seconds and stays under your control.</p>
              <span className="chip">STATUS :: SENT</span>
            </div>
          </div>
        </div>
      </section>

      <section className="block manifesto" id="manifesto" ref={manifestoRef as any}>
        <div className="m-anno tl">FIG. 04 — MANIFESTO</div>
        <div className="m-anno tr">RUNTIME: ALWAYS_ON</div>
        <div className="m-circle" />
        <div className="wrap">
          <div className="fig reveal" style={{ justifyContent: "center" }}>OUR POSITION</div>
          <p className="m-quote reveal">
            The inbox was never the work. It was the <span className="accent">friction</span> in front of the work.
            We built a machine that handles the keystrokes so you can spend your hours on{" "}
            <span className="m-type">{typed}</span><span className="caret" />
          </p>
          <div className="m-sign reveal d1">— THE TYPEWRITER TEAM</div>
        </div>
      </section>

      <section className="block" id="pricing">
        <div className="wrap">
          <div className="fig reveal">FIG. 05 — ACCESS</div>
          <div className="sec-head">
            <h2 className="reveal">Pricing that pays<br />for itself by Tuesday.</h2>
            <p className="reveal d1">Every plan includes tone-matching, one-line briefs, and human-in-the-loop sending. Cancel anytime.</p>
          </div>
          <div className="price-grid">
            <article className="pcard reveal">
              <div className="ptier">TIER_01</div>
              <div className="pname">Solo</div>
              <div className="pprice">$0 <span>/ forever</span></div>
              <ul><li>20 drafts per month</li><li>Single mailbox</li><li>Tone matching</li><li>Community support</li></ul>
              <button className="pbtn">Start free</button>
            </article>
            <article className="pcard feature reveal d1">
              <span className="pbadge">MOST POPULAR</span>
              <div className="ptier">TIER_02</div>
              <div className="pname">Pro</div>
              <div className="pprice">$18 <span>/ month</span></div>
              <ul><li>Unlimited drafts</li><li>Up to 3 mailboxes</li><li>Autopilot for trusted threads</li><li>Priority model &amp; support</li></ul>
              <button className="pbtn">Get Access</button>
            </article>
            <article className="pcard reveal d2">
              <div className="ptier">TIER_03</div>
              <div className="pname">Team</div>
              <div className="pprice">$49 <span>/ seat / mo</span></div>
              <ul><li>Everything in Pro</li><li>Shared voice profiles</li><li>Admin &amp; audit log</li><li>SSO &amp; SLA</li></ul>
              <button className="pbtn">Talk to sales</button>
            </article>
          </div>
        </div>
      </section>

      <section className="block cta">
        <div className="wrap">
          <h2 className="reveal">Stop typing.<br />Start sending.</h2>
          <p className="reveal d1">One sentence from you. Perfect replies forever.</p>
          <button className="start reveal d2" style={{ marginTop: 30 }}>Start Typing <span className="arrow">→</span></button>
        </div>
      </section>

      <footer className="tw-footer">
        <div className="wrap">
          <div>
            <div className="brand">Typewriter</div>
            <p className="fdesc">The AI email co-pilot that drafts in your voice and sends on your command.</p>
          </div>
          <div>
            <h4>PRODUCT</h4>
            <ul>
              <li><a href="#features" onClick={smooth}>Features</a></li>
              <li><a href="#pricing" onClick={smooth}>Pricing</a></li>
              <li><a href="#how" onClick={smooth}>How it works</a></li>
              <li><a href="#">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h4>COMPANY</h4>
            <ul>
              <li><a href="#manifesto" onClick={smooth}>Manifesto</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>LEGAL</h4>
            <ul>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
              <li><a href="#">Security</a></li>
              <li><a href="#">DPA</a></li>
            </ul>
          </div>
        </div>
        <div className="fbottom">
          <span>© 2026 TYPEWRITER LABS, INC.</span>
          <span>FIG. 06 — END_OF_DOCUMENT</span>
        </div>
      </footer>
    </div>
  );
}
