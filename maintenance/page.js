/**
 * The maintenance page, as a self-contained HTML string.
 *
 * Inlined rather than served from the build output on purpose. Maintenance
 * mode is most needed exactly when something about the deployment is wrong,
 * so this page must not depend on the app's bundle, its CSS, or any asset
 * under /assets — all of which the middleware is busy intercepting anyway.
 * Everything here is inline: the mark is SVG, the styles are in a <style>,
 * and the only external request is the webfont, which has a full fallback
 * stack behind it.
 */

const PHONE_DISPLAY = '01210212792';
const PHONE_E164 = '+201210212792'; // Egypt, for tel:
const WHATSAPP = '201210212792';

export function maintenancePage({ eta = '', etaAr = '' } = {}) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>PetPluse — Scheduled Maintenance</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#071527">
<meta name="description" content="PetPluse is briefly offline for scheduled maintenance.">
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  :root{
    --ground:#071527; --raised:#0d2038; --line:rgba(122,180,255,.15);
    --brand:#2f86f0; --brand-soft:#6fb4ff; --glow:rgba(47,134,240,.45);
    --text:#eaf2fb; --muted:#93abc9;
    --display:'Outfit',ui-sans-serif,system-ui,sans-serif;
    --body:'Plus Jakarta Sans',ui-sans-serif,system-ui,-apple-system,sans-serif;
  }
  *{box-sizing:border-box}
  html,body{margin:0;padding:0}
  body{
    /* This page commits to one dark treatment, so it paints its own ground
       rather than inheriting anything from the host. */
    background:var(--ground); color:var(--text); font-family:var(--body);
    min-height:100vh; display:flex; align-items:center; justify-content:center;
    padding:48px 16px; line-height:1.6;
    background-image:
      radial-gradient(ellipse 70% 50% at 50% -10%, rgba(47,134,240,.18), transparent 70%),
      radial-gradient(ellipse 50% 40% at 50% 110%, rgba(47,134,240,.10), transparent 70%);
    background-repeat:no-repeat;
  }
  .wrap{width:100%; max-width:620px; text-align:center}

  .mark{display:flex; align-items:center; justify-content:center; gap:12px; margin-bottom:34px}
  .mark svg{width:42px; height:42px; filter:drop-shadow(0 3px 14px var(--glow))}
  .word{font-family:var(--display); font-weight:800; font-size:27px; letter-spacing:-.02em}
  .word .b{color:var(--brand-soft)}

  .pill{
    display:inline-flex; align-items:center; gap:9px; margin-bottom:26px;
    padding:7px 15px 7px 12px; border:1px solid var(--line); border-radius:999px;
    background:rgba(47,134,240,.07);
    font-size:12.5px; font-weight:600; letter-spacing:.06em; text-transform:uppercase;
    color:var(--brand-soft);
  }
  .dot{width:7px; height:7px; border-radius:50%; background:var(--brand-soft); box-shadow:0 0 0 0 var(--glow)}

  h1{
    font-family:var(--display); font-weight:800;
    font-size:clamp(30px,6.2vw,46px); line-height:1.12; letter-spacing:-.025em;
    margin:0 0 16px; text-wrap:balance;
  }
  .lead{font-size:clamp(15.5px,2.4vw,17.5px); color:var(--muted); margin:0 auto; max-width:47ch}
  .eta{margin:14px 0 0; font-size:15px; color:var(--brand-soft); font-weight:500}

  /* The ECG is lifted straight off the logo: the platform has a pulse, it is
     just resting. Reads as "under care" rather than "broken". */
  .ecg{margin:40px 0 38px; padding:22px 0; border-top:1px solid var(--line); border-bottom:1px solid var(--line)}
  .ecg svg{width:100%; height:76px; display:block; overflow:visible}
  .trace{fill:none; stroke:rgba(122,180,255,.17); stroke-width:2; stroke-linecap:round; stroke-linejoin:round}
  .beat{
    fill:none; stroke:var(--brand-soft); stroke-width:2.5; stroke-linecap:round; stroke-linejoin:round;
    filter:drop-shadow(0 0 7px var(--glow));
    stroke-dasharray:130 1100; stroke-dashoffset:130;
  }

  .ar{
    direction:rtl; text-align:center; margin-top:4px;
    font-size:15.5px; color:var(--muted); line-height:1.85;
  }
  .ar strong{display:block; color:var(--text); font-weight:600; font-size:18px; margin-bottom:5px}

  .contact{margin-top:38px; padding-top:28px; border-top:1px solid var(--line)}
  .contact p{margin:0 0 16px; font-size:13.5px; color:var(--muted)}
  .btns{display:flex; gap:11px; justify-content:center; flex-wrap:wrap}
  a.btn{
    display:inline-flex; align-items:center; gap:8px; text-decoration:none;
    padding:11px 20px; border-radius:11px; font-size:14.5px; font-weight:600;
    border:1px solid var(--line); color:var(--text); background:var(--raised);
    transition:border-color .18s, transform .18s, background .18s;
  }
  a.btn:hover{border-color:rgba(122,180,255,.42); background:#12294a; transform:translateY(-1px)}
  a.btn:focus-visible{outline:2px solid var(--brand-soft); outline-offset:3px}
  a.btn.primary{background:var(--brand); border-color:var(--brand); color:#fff}
  a.btn.primary:hover{background:#4795f5; border-color:#4795f5}
  a.btn svg{width:16px; height:16px; flex:none}

  .foot{margin-top:30px; font-size:12.5px; color:#63799a}

  @media (prefers-reduced-motion: no-preference){
    .beat{animation:sweep 3.4s cubic-bezier(.45,0,.35,1) infinite}
    .dot{animation:blip 3.4s ease-out infinite}
  }
  @keyframes sweep{
    0%{stroke-dashoffset:130}
    70%,100%{stroke-dashoffset:-1100}
  }
  @keyframes blip{
    0%,100%{box-shadow:0 0 0 0 var(--glow)}
    38%{box-shadow:0 0 0 6px rgba(47,134,240,0)}
  }
</style>
</head>
<body>
<main class="wrap">

  <div class="mark">
    <svg viewBox="0 0 48 44" role="img" aria-label="PetPluse">
      <path d="M24 41.5S4.5 29.8 4.5 16.6A10.1 10.1 0 0 1 24 12a10.1 10.1 0 0 1 19.5 4.6c0 13.2-19.5 24.9-19.5 24.9Z"
            fill="none" stroke="#2f86f0" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M11 24h7.2l2.6-5.6L25 30l3.3-8.2 2 2.2H37"
            fill="none" stroke="#6fb4ff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span class="word">Pet<span class="b">Pluse</span></span>
  </div>

  <span class="pill"><span class="dot"></span>Scheduled maintenance</span>

  <h1>We're making PetPluse better</h1>
  <p class="lead">
    The platform is offline for planned maintenance. Your account, your pets' records
    and your bookings are all safe — nothing has been lost.
  </p>
  ${eta ? `<p class="eta">${eta}</p>` : ''}

  <div class="ecg" aria-hidden="true">
    <svg viewBox="0 0 600 76" preserveAspectRatio="none">
      <path class="trace" vector-effect="non-scaling-stroke"
            d="M0 38h188l13-9 10 22 14-46 16 74 14-41h11l9 0h325"/>
      <path class="beat" vector-effect="non-scaling-stroke"
            d="M0 38h188l13-9 10 22 14-46 16 74 14-41h11l9 0h325"/>
    </svg>
  </div>

  <div class="ar" lang="ar" dir="rtl">
    <strong>الموقع تحت الصيانة حاليًا</strong>
    منصة بيت بلس متوقفة مؤقتًا لأعمال صيانة مجدولة.
    حسابك وبيانات حيواناتك الأليفة وحجوزاتك كلها في أمان ولم يُفقد أي شيء.
    ${etaAr ? `<br>${etaAr}` : ''}
  </div>

  <div class="contact">
    <p>Need something urgently? Reach us directly.</p>
    <div class="btns">
      <a class="btn primary" href="https://wa.me/${WHATSAPP}">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.4A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.8-.6-3.1-1.3-5.1-4.4-5.3-4.6-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.4.3.1.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l2 .9c.2.1.4.2.4.3.1.1.1.5-.1 1.2Z"/></svg>
        WhatsApp
      </a>
      <a class="btn" href="tel:${PHONE_E164}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>
        ${PHONE_DISPLAY}
      </a>
      <a class="btn" href="mailto:laila.mohamed.fikry@gmail.com">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
        laila.mohamed.fikry@gmail.com
      </a>
    </div>
  </div>

  <p class="foot">PetPluse · Smart care for every paw</p>
</main>
</body>
</html>`;
}
