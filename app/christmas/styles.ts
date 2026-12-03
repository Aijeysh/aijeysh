// Deliberately plain TypeScript: no CSS loader, CSS Module, or Tailwind dependency.
export const css = {
  "brand": "noel-brand",
  "brandIcon": "noel-brandIcon",
  "canopy": "noel-canopy",
  "chase": "noel-chase",
  "choices": "noel-choices",
  "color": "noel-color",
  "controlBody": "noel-controlBody",
  "copy": "noel-copy",
  "customize": "noel-customize",
  "drawer": "noel-drawer",
  "drawerContent": "noel-drawerContent",
  "drawerFoot": "noel-drawerFoot",
  "drawerHead": "noel-drawerHead",
  "drawerNotice": "noel-drawerNotice",
  "eyebrow": "noel-eyebrow",
  "field": "noel-field",
  "footer": "noel-footer",
  "footerDivider": "noel-footerDivider",
  "footerRight": "noel-footerRight",
  "giftContent": "noel-giftContent",
  "giftDialog": "noel-giftDialog",
  "giftSymbol": "noel-giftSymbol",
  "greeting": "noel-greeting",
  "group": "noel-group",
  "header": "noel-header",
  "headerActions": "noel-headerActions",
  "hero": "noel-hero",
  "heroActions": "noel-heroActions",
  "hint": "noel-hint",
  "iconButton": "noel-iconButton",
  "kicker": "noel-kicker",
  "landscape": "noel-landscape",
  "notice": "noel-notice",
  "ornament": "noel-ornament",
  "palettes": "noel-palettes",
  "period": "noel-period",
  "plainButton": "noel-plainButton",
  "present": "noel-present",
  "primary": "noel-primary",
  "quiet": "noel-quiet",
  "rainbow": "noel-rainbow",
  "rangeRow": "noel-rangeRow",
  "recipient": "noel-recipient",
  "root": "noel-root",
  "rule": "noel-rule",
  "saved": "noel-saved",
  "scenery": "noel-scenery",
  "secondary": "noel-secondary",
  "sender": "noel-sender",
  "smallNote": "noel-smallNote",
  "snow": "noel-snow",
  "steady": "noel-steady",
  "still": "noel-still",
  "swatches": "noel-swatches",
  "switch": "noel-switch",
  "tabs": "noel-tabs",
  "themes": "noel-themes",
  "topper": "noel-topper",
  "tree": "noel-tree",
  "treeArt": "noel-treeArt",
  "treeAura": "noel-treeAura",
  "treeCaption": "noel-treeCaption",
  "treeStage": "noel-treeStage",
  "twinkle": "noel-twinkle",
  "vignette": "noel-vignette"
} as const;

export const stylesheet = `
#noel-christmas-route .noel-root,#noel-christmas-route .noel-root *,#noel-christmas-route .noel-root *::before,#noel-christmas-route .noel-root *::after{box-sizing:border-box}
#noel-christmas-route .noel-root{--cream:#fff4df;--gold:#f4d298;--muted:#d0ded9;--icon-bg:#102b2c;position:relative;isolation:isolate;display:flex;flex-direction:column;min-height:100vh;min-height:100svh;width:100%;max-width:none;margin:0;overflow:hidden;color:var(--cream);font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color-scheme:dark;background:#06171d;line-height:1.5;letter-spacing:normal}
#noel-christmas-route .noel-root button,#noel-christmas-route .noel-root input,#noel-christmas-route .noel-root textarea{font:inherit;letter-spacing:inherit}
#noel-christmas-route .noel-root button{cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
#noel-christmas-route .noel-root button:focus-visible,#noel-christmas-route .noel-root input:focus-visible,#noel-christmas-route .noel-root textarea:focus-visible,#noel-christmas-route .noel-root [tabindex]:focus-visible{outline:2px solid #ffdb91;outline-offset:4px}
#noel-christmas-route .noel-root button:disabled{opacity:.5;cursor:not-allowed}
#noel-christmas-route .noel-root button{appearance:none}
#noel-christmas-route .noel-root p,#noel-christmas-route .noel-root h1,#noel-christmas-route .noel-root h2,#noel-christmas-route .noel-root h3{margin:0}
#noel-christmas-route .noel-root svg{max-width:100%}
#noel-christmas-route .noel-scenery{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
#noel-christmas-route .noel-landscape{position:absolute;inset:0;width:100%;height:100%;display:block}
#noel-christmas-route .noel-vignette{position:absolute;inset:0;background:linear-gradient(90deg,rgba(4,15,21,.83) 0%,rgba(4,15,21,.55) 25%,rgba(4,15,21,.19) 56%,transparent 77%),linear-gradient(0deg,rgba(4,15,21,.7),transparent 23%,transparent 80%,rgba(4,15,21,.18));}
#noel-christmas-route .noel-canopy{position:absolute;top:0;left:0;right:0;height:clamp(50px,8vw,100px);filter:drop-shadow(0 0 7px #f4ce7755)}
#noel-christmas-route .noel-canopy svg{width:100%;height:100%;display:block}
#noel-christmas-route .noel-snow{position:absolute;inset:0;overflow:hidden}
#noel-christmas-route .noel-snow i{position:absolute;display:block;left:var(--x);top:0;width:var(--size);height:var(--size);background:#f4faff;border-radius:50%;box-shadow:0 0 7px #d9f4ff66;opacity:.7;animation:noel-fall var(--duration) linear var(--delay) infinite;will-change:transform}
#noel-christmas-route .noel-snow i:nth-child(4n){filter:blur(.7px);opacity:.45}
#noel-christmas-route .noel-still .noel-snow i{animation:none;top:var(--y)}
@keyframes noel-fall{from{transform:translate3d(0,-15vh,0)}to{transform:translate3d(var(--drift),110vh,0)}}
#noel-christmas-route .noel-header{width:min(1440px,100%);margin:0 auto;position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:clamp(50px,6vw,79px) clamp(22px,5.2vw,80px) 12px;z-index:2}
#noel-christmas-route .noel-brand{display:flex;gap:12px;align-items:center;min-width:0}
#noel-christmas-route .noel-brandIcon{display:grid;place-items:center;flex:none;width:41px;height:41px;border:1px solid #f1d29a88;border-radius:50%;color:var(--gold);font-size:28px;line-height:1;box-shadow:0 0 24px #e9ba6b16}
#noel-christmas-route .noel-brand b{display:block;font-family:Georgia,"Times New Roman",serif;font-size:22px;letter-spacing:.13em;line-height:1.05;font-weight:400}
#noel-christmas-route .noel-brand div>span{display:block;font-size:9px;letter-spacing:.14em;color:#ddcfaf;margin-top:6px}
#noel-christmas-route .noel-headerActions{display:flex;align-items:center;gap:10px;flex-shrink:0}
#noel-christmas-route .noel-root .noel-iconButton{display:grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid #f6e4c342;border-radius:50%;background:#071b22aa;color:var(--cream);transition:background .2s,border-color .2s}
#noel-christmas-route .noel-root .noel-iconButton:hover{background:#24423e;border-color:var(--gold)}
#noel-christmas-route .noel-root .noel-customize{display:inline-flex;align-items:center;gap:10px;border:1px solid #f7da9c82;background:#132c2cdb;color:#f6d99d;border-radius:30px;min-height:44px;padding:9px 17px;font-weight:600;font-size:13px}
#noel-christmas-route .noel-root .noel-customize:hover{background:#26473d}
#noel-christmas-route .noel-hero{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,.93fr) minmax(0,1.07fr);align-items:center;flex:1;width:min(1440px,100%);margin:0 auto;padding:0 clamp(22px,5.2vw,80px) 12px;gap:clamp(8px,2vw,36px)}
#noel-christmas-route .noel-copy{min-width:0;position:relative;padding:14px 0 clamp(15px,4vw,48px);align-self:center;text-shadow:0 2px 24px #020b14aa}
#noel-christmas-route .noel-eyebrow{display:flex;gap:10px;align-items:center;font-size:clamp(8px,.85vw,11px);font-weight:600;letter-spacing:.18em;color:#efce92;white-space:normal}
#noel-christmas-route .noel-eyebrow span{display:inline-block;flex:none;width:18px;height:1px;background:#d8af6c90}
#noel-christmas-route .noel-copy h1{font-family:Georgia,"Times New Roman",serif;font-weight:400;font-size:clamp(64px,7.8vw,116px);line-height:.9;letter-spacing:-.07em;margin:25px 0 17px;color:#fff4df}
#noel-christmas-route .noel-copy h1>span,#noel-christmas-route .noel-copy h1 em{display:block}
#noel-christmas-route .noel-copy h1 em{font-size:.91em;font-weight:400;color:#f5d497;letter-spacing:-.085em;line-height:1.04}
#noel-christmas-route .noel-period{color:#dfad66}
#noel-christmas-route .noel-recipient{margin-top:14px!important;color:var(--gold);font-size:clamp(15px,1.3vw,19px);overflow-wrap:anywhere}
#noel-christmas-route .noel-rule{display:flex;align-items:center;gap:10px;color:var(--gold);margin:25px 0 20px;width:126px}
#noel-christmas-route .noel-rule span{flex:1;height:1px;background:#e4c78a80}
#noel-christmas-route .noel-greeting{font-family:Georgia,"Times New Roman",serif;font-weight:400;font-size:clamp(17px,1.65vw,23px);line-height:1.55;max-width:32ch;color:#f1e8d6;overflow-wrap:anywhere;white-space:pre-wrap}
#noel-christmas-route .noel-sender{margin-top:12px!important;font-family:Georgia,serif;font-style:italic;color:var(--gold);font-size:18px;overflow-wrap:anywhere}
#noel-christmas-route .noel-heroActions{display:flex;flex-wrap:wrap;align-items:center;gap:13px;margin-top:27px}
#noel-christmas-route .noel-root .noel-primary,#noel-christmas-route .noel-root .noel-secondary{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:11px 19px;border-radius:7px;font-size:13px;font-weight:700;line-height:1.3;transition:background .2s,transform .2s;color:#152c28;text-shadow:none}
#noel-christmas-route .noel-root .noel-primary{background:linear-gradient(135deg,#f8dfa8,#d9aa63);border:1px solid #f6d9a0;box-shadow:0 5px 24px #cf9d4e24}
#noel-christmas-route .noel-root .noel-primary:hover{background:#ffdf9c;transform:translateY(-1px)}
#noel-christmas-route .noel-root .noel-secondary{background:#10262b77;color:#fff2dd;border:1px solid #e4d7bb67}
#noel-christmas-route .noel-root .noel-secondary:hover{background:#29423c}
#noel-christmas-route .noel-smallNote{display:block;font-size:11px;color:#c7d4cc;margin-top:16px;letter-spacing:.015em}
#noel-christmas-route .noel-treeStage{min-width:0;position:relative;align-self:center;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 0 4px;isolation:isolate}
#noel-christmas-route .noel-treeAura{position:absolute;z-index:-1;left:4%;right:4%;top:8%;bottom:7%;background:radial-gradient(ellipse,#f3b65734 0%,#d9a36216 37%,transparent 70%);filter:blur(22px);transition:opacity .2s}
#noel-christmas-route .noel-treeArt{position:relative;width:min(100%,560px);max-width:min(100%,calc((100svh - 247px)*.758));margin:0 auto;filter:drop-shadow(0 10px 30px #04141a77)}
#noel-christmas-route .noel-tree{display:block;width:100%;height:auto;overflow:visible}
#noel-christmas-route .noel-treeCaption{display:flex;align-items:center;justify-content:center;gap:10px;max-width:100%;font-size:11px;text-align:center;letter-spacing:.04em;color:#fff0d8;text-shadow:0 1px 5px #13282d;background:#0a202a9c;border:1px solid #e7dbc229;border-radius:99px;padding:7px 15px;position:relative;margin-top:2px}
#noel-christmas-route .noel-treeCaption span{color:var(--gold)}
#noel-christmas-route .noel-ornament,#noel-christmas-route .noel-present,#noel-christmas-route .noel-topper{cursor:pointer;outline:none;touch-action:manipulation}
#noel-christmas-route .noel-ornament{transform-box:fill-box;transform-origin:50% 10%;transition:transform .2s}
#noel-christmas-route .noel-ornament:hover,#noel-christmas-route .noel-ornament:focus-visible{transform:scale(1.22)}
#noel-christmas-route .noel-topper{transform-box:fill-box;transform-origin:center;transition:transform .2s}
#noel-christmas-route .noel-topper:hover,#noel-christmas-route .noel-topper:focus-visible{transform:scale(1.1)}
#noel-christmas-route .noel-present:hover,#noel-christmas-route .noel-present:focus-visible{filter:brightness(1.25)}
#noel-christmas-route .noel-twinkle{animation:noel-twinkle 3.8s ease-in-out infinite}
#noel-christmas-route .noel-chase{animation:noel-chase 2.8s ease-in-out infinite}
#noel-christmas-route .noel-rainbow{animation:noel-rainbow 7s linear infinite}
#noel-christmas-route .noel-steady{animation:none}
@keyframes noel-twinkle{0%,100%{opacity:1}45%{opacity:.55}65%{opacity:.9}}
@keyframes noel-chase{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes noel-rainbow{to{filter:hue-rotate(360deg)}}
#noel-christmas-route .noel-footer{position:relative;z-index:1;width:min(1440px,100%);margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px clamp(22px,5.2vw,80px) 19px;font-size:10px;letter-spacing:.035em;color:#e8eee8;text-shadow:0 1px 8px #10222a}
#noel-christmas-route .noel-saved{display:inline-flex;align-items:center;gap:7px}
#noel-christmas-route .noel-saved i{width:6px;height:6px;border-radius:50%;background:#9de0ae;box-shadow:0 0 9px #a9edba66;flex:none}
#noel-christmas-route .noel-footerRight{display:flex;align-items:center;gap:12px}
#noel-christmas-route .noel-footerRight button{border:0;background:none;color:#ffe6ab;padding:5px;display:inline-flex;gap:6px;align-items:center;font-size:11px}
#noel-christmas-route .noel-footerRight button svg{width:15px;height:15px}
#noel-christmas-route .noel-footerDivider{width:1px;height:15px;background:#f3e0b54f}
#noel-christmas-route .noel-quiet .noel-copy{display:none}
#noel-christmas-route .noel-quiet .noel-hero{grid-template-columns:1fr}
#noel-christmas-route .noel-quiet .noel-treeArt{width:min(100%,600px);max-width:min(100%,calc((100svh - 247px)*.758))}
#noel-christmas-route .noel-quiet .noel-vignette{background:linear-gradient(0deg,#05182177,transparent 30%)}
#noel-christmas-route .noel-notice{position:fixed;z-index:10;bottom:22px;left:50%;transform:translate(-50%,12px);opacity:0;pointer-events:none;max-width:calc(100% - 32px);width:max-content;background:#112f2df5;border:1px solid #e6c78380;border-radius:12px;color:#fff0d4;padding:12px 18px;font-size:14px;text-align:center;box-shadow:0 10px 35px #0006;transition:transform .2s,opacity .2s}
#noel-christmas-route .noel-notice[data-visible=true]{opacity:1;transform:translate(-50%,0)}
#noel-christmas-route .noel-notice span{color:#f4d298}
#noel-christmas-route .noel-root dialog{color:var(--cream);font-family:inherit;margin:0;max-width:none;max-height:none;border:1px solid #e1c28a3c;background:#102625;box-shadow:0 20px 70px #0008}
#noel-christmas-route .noel-root dialog::backdrop{background:rgba(2,12,17,.29)}
#noel-christmas-route .noel-root .noel-drawer{position:fixed;inset:12px auto 12px 12px;width:min(440px,calc(100vw - 24px));height:calc(100dvh - 24px);padding:0;border-radius:18px;overflow:hidden}
#noel-christmas-route .noel-drawerContent{display:flex;flex-direction:column;height:100%;min-height:0;padding:24px 23px 14px}
#noel-christmas-route .noel-drawerHead{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:18px}
#noel-christmas-route .noel-kicker{font-size:10px;letter-spacing:.15em;color:#e0be7f;font-weight:700}
#noel-christmas-route .noel-drawerHead h2,#noel-christmas-route .noel-giftContent h2{font:400 32px/1.1 Georgia,serif;letter-spacing:-.045em;margin-top:6px;color:#fff2da}
#noel-christmas-route .noel-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid #e2cb9a2e;border-radius:10px;padding:4px;gap:3px;flex-shrink:0;background:#091c1e}
#noel-christmas-route .noel-tabs button{min-width:0;display:flex;align-items:center;justify-content:center;gap:4px;background:transparent;border:0;color:#b9ccc2;border-radius:7px;font-size:12px;font-weight:600;padding:9px 3px;white-space:nowrap}
#noel-christmas-route .noel-tabs button>span{font-size:16px}
#noel-christmas-route .noel-tabs button[aria-pressed=true]{background:#e8c68a;color:#18302d}
#noel-christmas-route .noel-controlBody{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:3px 3px 12px;scrollbar-width:thin;scrollbar-color:#526f62 #102625}
#noel-christmas-route .noel-group{display:grid;gap:12px;padding:19px 0 15px;border-bottom:1px solid #e9cf9f24}
#noel-christmas-route .noel-group:last-child{border-bottom:0}
#noel-christmas-route .noel-group h3{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#e3c28b;font-weight:700}
#noel-christmas-route .noel-themes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
#noel-christmas-route .noel-themes button,#noel-christmas-route .noel-palettes button{display:flex;flex-direction:column;align-items:flex-start;gap:5px;padding:6px;border:1px solid #ddc8a332;border-radius:8px;background:#183331;color:#e9eee6;font-size:10px;text-align:left;min-width:0}
#noel-christmas-route .noel-themes button[aria-pressed=true],#noel-christmas-route .noel-palettes button[aria-pressed=true],#noel-christmas-route .noel-choices button[aria-pressed=true]{border-color:var(--gold);box-shadow:0 0 0 1px #f4d29866;color:var(--gold)}
#noel-christmas-route .noel-themes button>span{display:grid;place-items:center;width:100%;height:36px;border-radius:4px;color:#f5d89a;font-size:19px}
#noel-christmas-route .noel-rangeRow{display:grid;gap:6px}
#noel-christmas-route .noel-rangeRow label{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:13px;color:#e5ece3}
#noel-christmas-route .noel-rangeRow output{color:var(--gold);font-size:12px;font-variant-numeric:tabular-nums}
#noel-christmas-route .noel-rangeRow input{appearance:none;width:100%;min-width:0;height:24px;margin:0;cursor:pointer;background:transparent}
#noel-christmas-route .noel-rangeRow input::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:linear-gradient(to right,#eac986 var(--fill),#39514b var(--fill))}
#noel-christmas-route .noel-rangeRow input::-webkit-slider-thumb{appearance:none;height:16px;width:16px;border-radius:50%;background:#f8db9f;border:2px solid #f9e5be;margin-top:-6px}
#noel-christmas-route .noel-rangeRow input::-moz-range-track{height:4px;background:#39514b;border-radius:4px}
#noel-christmas-route .noel-rangeRow input::-moz-range-progress{background:#eac986;height:4px}
#noel-christmas-route .noel-rangeRow input::-moz-range-thumb{height:14px;width:14px;border-radius:50%;background:#f8db9f;border:2px solid #f9e5be}
#noel-christmas-route .noel-switch{display:flex;align-items:center;justify-content:space-between;gap:10px;position:relative;min-height:32px;font-size:13px;cursor:pointer}
#noel-christmas-route .noel-switch input{position:absolute;width:1px;height:1px;opacity:0}
#noel-christmas-route .noel-switch i{position:relative;display:block;width:39px;height:23px;border-radius:20px;background:#334b43;flex:none;transition:background .2s}
#noel-christmas-route .noel-switch i::after{content:"";position:absolute;top:3px;left:3px;width:17px;height:17px;border-radius:50%;background:#c1d1c6;transition:transform .2s}
#noel-christmas-route .noel-switch input:checked+i{background:#e1bf80}
#noel-christmas-route .noel-switch input:checked+i::after{transform:translateX(16px);background:#243b31}
#noel-christmas-route .noel-switch input:focus-visible+i{outline:2px solid #ffdb91;outline-offset:3px}
#noel-christmas-route .noel-choices{display:flex;flex-wrap:wrap;gap:7px}
#noel-christmas-route .noel-choices button{border:1px solid #d9ca9b3b;background:#193430;color:#d5e0d7;border-radius:7px;padding:8px 12px;font-size:12px;min-height:36px}
#noel-christmas-route .noel-color{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px}
#noel-christmas-route .noel-color input{width:42px;height:31px;padding:2px;border:1px solid #ddc8a353;border-radius:6px;background:none;cursor:pointer}
#noel-christmas-route .noel-swatches{display:flex;flex-wrap:wrap;gap:8px}
#noel-christmas-route .noel-swatches button{border:1px solid #e4d7b754;width:29px;height:29px;border-radius:50%;padding:0}
#noel-christmas-route .noel-swatches button[aria-pressed=true]{outline:2px solid var(--gold);outline-offset:2px}
#noel-christmas-route .noel-palettes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
#noel-christmas-route .noel-palettes button>span{display:flex;gap:4px;align-items:center;min-height:20px}
#noel-christmas-route .noel-palettes i{width:15px;height:15px;border-radius:50%;border:1px solid #fff4}
#noel-christmas-route .noel-field{display:grid;gap:6px;font-size:13px;color:#d9e5d9}
#noel-christmas-route .noel-field input,#noel-christmas-route .noel-field textarea{color:#fff6e7;background:#091f20;border:1px solid #e4cb9a4a;border-radius:7px;padding:10px 12px;width:100%;min-width:0;font-size:16px}
#noel-christmas-route .noel-field textarea{resize:vertical}
#noel-christmas-route .noel-field small{justify-self:end;color:#bdcbbf;font-size:11px}
#noel-christmas-route .noel-hint{font-size:12px;color:#becdc2;line-height:1.5}
#noel-christmas-route .noel-root .noel-plainButton{background:none;border:1px solid #dfc99b41;border-radius:7px;color:#ead0a0;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:9px 13px;font-size:12px;min-height:40px}
#noel-christmas-route .noel-root .noel-plainButton:hover{background:#28433b}
#noel-christmas-route .noel-drawerFoot{display:flex;justify-content:space-between;gap:12px;align-items:center;border-top:1px solid #e9cf9f30;padding-top:13px;flex-shrink:0}
#noel-christmas-route .noel-drawerFoot .noel-primary{min-height:40px;padding:9px 18px}
#noel-christmas-route .noel-root .noel-giftDialog{position:fixed;inset:0;margin:auto;width:min(390px,calc(100vw - 32px));height:max-content;border-radius:18px;padding:0;background:#132d2a}
#noel-christmas-route .noel-giftContent{padding:31px 27px;text-align:center;display:grid;justify-items:center;gap:12px}
#noel-christmas-route .noel-giftSymbol{font-size:44px;line-height:1.15;color:var(--gold);text-shadow:0 0 24px #f5cc79}
#noel-christmas-route .noel-giftContent p{font:18px/1.6 Georgia,serif;color:#e9e4d3}
#noel-christmas-route .noel-giftContent .noel-primary{margin-top:9px}
@media(max-width:1050px){#noel-christmas-route .noel-hero{gap:5px}
#noel-christmas-route .noel-copy h1{font-size:clamp(60px,8.5vw,95px)}
#noel-christmas-route .noel-header,#noel-christmas-route .noel-hero,#noel-christmas-route .noel-footer{padding-left:clamp(20px,4.4vw,50px);padding-right:clamp(20px,4.4vw,50px)}
#noel-christmas-route .noel-heroActions{gap:8px}
#noel-christmas-route .noel-root .noel-primary,#noel-christmas-route .noel-root .noel-secondary{padding:10px 14px}
#noel-christmas-route .noel-treeArt{max-width:min(100%,calc((100svh - 208px)*.758))}}
@media(max-width:840px){#noel-christmas-route .noel-header{padding:43px 17px 10px}
#noel-christmas-route .noel-brandIcon{width:34px;height:34px;font-size:24px}
#noel-christmas-route .noel-brand{gap:8px}
#noel-christmas-route .noel-brand b{font-size:18px}
#noel-christmas-route .noel-brand div>span{font-size:7px;letter-spacing:.09em}
#noel-christmas-route .noel-headerActions{gap:6px}
#noel-christmas-route .noel-root .noel-customize{font-size:11px;gap:6px;padding:8px 12px;min-height:40px}
#noel-christmas-route .noel-root .noel-iconButton{width:40px;height:40px}
#noel-christmas-route .noel-hero{grid-template-columns:1fr;gap:0;padding:13px 16px 5px;flex:1;align-content:center}
#noel-christmas-route .noel-copy{text-align:center;padding:8px 0 0;justify-self:center;width:100%;max-width:540px}
#noel-christmas-route .noel-eyebrow{justify-content:center;font-size:9px;letter-spacing:.13em}
#noel-christmas-route .noel-copy h1{margin:13px 0 9px;font-size:clamp(55px,11vw,83px);line-height:.85;letter-spacing:-.065em}
#noel-christmas-route .noel-copy h1>span,#noel-christmas-route .noel-copy h1 em{display:inline}
#noel-christmas-route .noel-copy h1 em{font-size:.87em;letter-spacing:-.08em;margin-left:.14em}
#noel-christmas-route .noel-rule{width:90px;margin:10px auto}
#noel-christmas-route .noel-greeting{margin:0 auto!important;font-size:clamp(15px,3.9vw,19px);max-width:35ch;line-height:1.4}
#noel-christmas-route .noel-recipient{margin-top:9px!important;font-size:14px}
#noel-christmas-route .noel-sender{margin-top:4px!important;font-size:15px}
#noel-christmas-route .noel-heroActions{justify-content:center;margin-top:16px;gap:8px}
#noel-christmas-route .noel-root .noel-primary,#noel-christmas-route .noel-root .noel-secondary{min-height:44px;padding:9px 12px;font-size:12px}
#noel-christmas-route .noel-smallNote{display:none}
#noel-christmas-route .noel-treeStage{padding:0;align-self:center;margin-top:5px}
#noel-christmas-route .noel-treeArt,#noel-christmas-route .noel-quiet .noel-treeArt{width:min(100%,390px);max-width:min(100%,calc((100svh - 435px)*.758));min-width:min(100%,230px)}
#noel-christmas-route .noel-treeCaption{font-size:10px;padding:5px 10px;margin-top:0}
#noel-christmas-route .noel-landscape{height:100%;width:100%}
#noel-christmas-route .noel-vignette{background:linear-gradient(180deg,#03141e90 0%,#04151b63 35%,transparent 68%,#03141d85 100%)}
#noel-christmas-route .noel-footer{padding:10px 17px 16px;justify-content:space-between;font-size:9px;align-items:center}
#noel-christmas-route .noel-footerRight{gap:4px}
#noel-christmas-route .noel-footerDivider,#noel-christmas-route .noel-footerRight>span{display:none}
#noel-christmas-route .noel-footerRight button{font-size:10px;white-space:nowrap}
#noel-christmas-route .noel-quiet .noel-hero{min-height:65vh;align-content:center}
#noel-christmas-route .noel-quiet .noel-treeArt{max-width:min(100%,calc((100svh - 165px)*.758));width:min(100%,460px)}
#noel-christmas-route .noel-root .noel-drawer{inset:auto 0 0 0;width:100%;height:min(65dvh,560px);border-radius:20px 20px 0 0;border-bottom:0}
#noel-christmas-route .noel-drawerContent{padding:17px 17px max(13px,env(safe-area-inset-bottom))}
#noel-christmas-route .noel-drawerHead{margin-bottom:11px}
#noel-christmas-route .noel-drawerHead h2{font-size:27px}
#noel-christmas-route .noel-kicker{font-size:9px}
#noel-christmas-route .noel-group{padding:14px 0;gap:10px}
#noel-christmas-route .noel-root .noel-drawer::backdrop{background:#02101222}
#noel-christmas-route .noel-notice{bottom:12px}}
@media(max-width:390px){#noel-christmas-route .noel-brand div>span{display:none}
#noel-christmas-route .noel-header{padding-top:38px}
#noel-christmas-route .noel-copy h1{font-size:clamp(43px,12vw,59px)}
#noel-christmas-route .noel-eyebrow{font-size:8px;gap:5px}
#noel-christmas-route .noel-eyebrow span{width:10px}
#noel-christmas-route .noel-root .noel-customize{padding:8px 10px}
#noel-christmas-route .noel-heroActions{gap:6px}
#noel-christmas-route .noel-root .noel-primary,#noel-christmas-route .noel-root .noel-secondary{font-size:11px;padding:9px 10px}
#noel-christmas-route .noel-footer{font-size:8px}
#noel-christmas-route .noel-treeArt{min-width:min(100%,214px)}}
@media(max-height:690px) and (min-width:841px){#noel-christmas-route .noel-hero{padding-top:10px;padding-bottom:10px}
#noel-christmas-route .noel-treeArt{max-width:min(100%,calc((100svh - 183px)*.758))}
#noel-christmas-route .noel-copy{padding:8px 0}
#noel-christmas-route .noel-copy h1{font-size:clamp(52px,7vw,92px);margin:14px 0}
#noel-christmas-route .noel-rule{margin:12px 0}
#noel-christmas-route .noel-heroActions{margin-top:16px}
#noel-christmas-route .noel-header{padding-top:45px}}
@media(prefers-reduced-motion:reduce){#noel-christmas-route .noel-root *,#noel-christmas-route .noel-root *::before,#noel-christmas-route .noel-root *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
#noel-christmas-route .noel-snow i{top:var(--y)}}
#noel-christmas-route .noel-still *,#noel-christmas-route .noel-still *::before,#noel-christmas-route .noel-still *::after{animation:none!important;transition:none!important}

@media(min-width:841px){#noel-christmas-route .noel-hero{min-height:0}
#noel-christmas-route .noel-treeArt{max-width:min(100%,calc(max(280px,100svh - 247px)*.758))}}
@media(max-width:840px) and (min-width:500px){#noel-christmas-route .noel-treeArt{max-width:min(100%,calc(max(300px,100svh - 440px)*.758));width:min(100%,440px)}}

#noel-christmas-route .noel-drawerNotice{color:#f5d498;font-size:12px;padding:8px 0;text-align:center;flex-shrink:0}

#noel-christmas-route .noel-root {padding:0;min-width:0;}

`;
