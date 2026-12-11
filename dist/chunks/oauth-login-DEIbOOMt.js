import{R as e}from"./webapi-B2JTupyg.js";import{g as t,l as n,m as r,u as i}from"./dist-HptiAKcl.js";import{o as a,u as o}from"./auth-UMQCo-ad-SRr3Pvx4.js";import{p as s}from"./env-CIbwevdV.js";import{a as c,d as l}from"./result-envelope-DQJnSiD_.js";import{a as u,i as d,n as ee}from"./openapi-call-Dm24PRor.js";import{o as f,r as p}from"./api-target-BPWApxQ0.js";import{n as te,t as m}from"./credential-redaction-C8G5QGjj.js";import{l as h,t as ne}from"./credential-store-VNq0AOSS.js";import"./dist-DP5yAS0i.js";import{c as g,d as _,f as v,g as re,h as y,i as ie,l as b,m as x,n as S,o as C,p as w,t as T}from"./oauth-credential-Ds0iSZtQ.js";import{t as E}from"./provider-catalog-CqqRmrLT.js";import{i as ae}from"./oauth-bearer-credential-tc2kEMcH.js";import{once as oe}from"node:events";import{stderr as D}from"node:process";import{createServer as se}from"node:http";import{randomBytes as ce,timingSafeEqual as le}from"node:crypto";import{setTimeout as ue}from"node:timers/promises";var de=5e3,O=500,k=`Approval poll was interrupted; retrying.
`,A=`urn:ietf:params:oauth:grant-type:device_code`;function j(e){let t=Reflect.get(e,`device_authorization_endpoint`);if(typeof t!=`string`)throw Error(`OAuth authorization-server metadata lacks device_authorization_endpoint`);return y(t,`device authorization endpoint`,!0)}async function M(e,t){if(t.grant_types_supported?.includes(A)!==!0)throw Error(`OAuth authorization-server metadata must advertise the device authorization grant`);let n=await fetch(j(t),{method:`POST`,headers:{"Content-Type":`application/x-www-form-urlencoded`},body:new URLSearchParams({client_id:b(e),scope:v(e).join(` `),resource:_(e).toString()})});if(!n.ok)throw Error(`device authorization endpoint answered ${n.status}`);return P(await N(n,`device authorization`),Date.now())}async function N(e,t){try{return await e.json()}catch(n){throw Error(`${t} endpoint answered ${e.status} without a JSON body`,{cause:n})}}function P(e,t){if(typeof e!=`object`||!e)throw Error(`device authorization response is not an object`);let n=Reflect.get(e,`device_code`),r=Reflect.get(e,`user_code`),i=Reflect.get(e,`verification_uri_complete`),a=Reflect.get(e,`verification_uri`),o=Reflect.get(e,`expires_in`),s=Reflect.get(e,`interval`);if(typeof n!=`string`||typeof r!=`string`||n.length===0||r.length===0)throw Error(`device authorization response lacks device_code or user_code`);let c=typeof i==`string`&&i.length>0?i:a;if(typeof c!=`string`)throw Error(`device authorization response lacks a verification URI`);if(typeof o!=`number`||o<=0)throw Error(`device authorization response lacks a positive expires_in`);return{deviceCode:n,userCode:r,verificationUri:y(c,`verification URI`,!0),expiresAt:t+o*1e3,intervalMilliseconds:(typeof s==`number`&&s>=0?s:5)*1e3}}async function F(e,t,n){let r=y(t.token_endpoint,`token endpoint`,!0),i=n.intervalMilliseconds,s=null;for(;Date.now()<n.expiresAt;){await ue(i);let t;try{t=await fetch(r,{method:`POST`,headers:{"Content-Type":`application/x-www-form-urlencoded`},body:new URLSearchParams({client_id:b(e),grant_type:A,device_code:n.deviceCode})})}catch(e){s=`the token endpoint was unreachable — ${m(e)}`,D.write(k);continue}if(t.status>=O){await t.body?.cancel(),s=`the token endpoint answered ${t.status}`,D.write(k);continue}s=null;let c=await N(t,`token`);if(t.ok){let e=o.safeParse(c);if(!e.success)throw Error(`token endpoint returned an invalid token response`);return e.data}let l=a.safeParse(c),u=l.success?l.data.error:`HTTP ${t.status}`;if(u!==`authorization_pending`){if(u===`slow_down`)i+=de;else throw Error(u===`access_denied`?`the sign-in was denied in the browser`:u===`expired_token`?`the device code expired before approval`:`token endpoint answered ${u}`)}}throw Error(s===null?`the device code expired before approval`:`the device code expired before approval — last failure: ${s}`)}var I=`https://docs.aventure.vc/agent-setup`,L=`Set up aVenture for me. Fetch ${I}.md and follow its instructions.`;function R(){return V(`Authorization granted`,`Return to your terminal to finish signing in.`,`${pe}${me}`,he)}function z(e){return V(e===`not-found`?`Page not found`:`Authorization not completed`,B(e),``,``)}function B(e){switch(e){case`not-found`:return`This address only receives the aVenture CLI sign-in response.`;case`state-mismatch`:return`This response does not match the login waiting in your terminal. Return to your terminal and run the login again.`;case`authorization-error`:return`The sign-in was denied or failed before approval. Return to your terminal to try again.`;case`missing-code`:return`The sign-in response carried no authorization code. Return to your terminal and run the login again.`;case`issuer-conflict`:return`The sign-in response named more than one issuer. Return to your terminal and run the login again.`;default:return e}}function V(e,t,n,r){return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>${e} - aVenture</title>
<style>${H}</style>
</head>
<body>
${fe}
<main>
  <div class="content">
    <svg class="wordmark-inline" viewBox="0 0 240 50" role="img" aria-label="aVenture"><use href="#wordmark"/></svg>
    <h1>${e}</h1>
    <p class="state">${t}</p>${n}
  </div>
</main>
<aside><svg viewBox="0 0 240 50" role="img" aria-label="aVenture"><use href="#wordmark"/></svg></aside>${r}
</body>
</html>
`}var H=`
  :root {
    --page: #ffffff;
    --panel: #f0f2f5;
    --panel-edge: transparent;
    --text: #1a202c;
    --muted: #646c83;
    --link: #134e88;
    --rule: #e2e8f0;
    --wordmark: #0a2540;
    --button-fill: #0a2540;
    --button-label: #ffffff;
    --button-hover: #134e88;
    --button-pressed: color-mix(in srgb, #0a2540 88%, #22262a);
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --page: #0a2540;
      --panel: #14273c;
      --panel-edge: rgb(255 255 255 / 0.16);
      --text: rgb(255 255 255 / 0.92);
      --muted: rgb(255 255 255 / 0.68);
      --link: #cfe5fa;
      --rule: rgb(255 255 255 / 0.16);
      --wordmark: #ffffff;
      --button-fill: #cfe5fa;
      --button-label: #0a2540;
      --button-hover: #ffffff;
      --button-pressed: color-mix(in srgb, #cfe5fa 85%, #205f9d);
    }
  }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  * { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; }
  body {
    margin: 0;
    min-height: 100dvh;
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    background: var(--page);
    color: var(--text);
    font: 400 clamp(16px, 0.9vw, 18px)/1.5 ui-sans-serif, system-ui, -apple-system, "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  main { display: grid; place-items: center; padding: 48px 24px; }
  .content { width: min(clamp(616px, 38.4vw, 768px), 100%); }
  h1 {
    margin: 0;
    font-size: clamp(21px, 1.2vw, 24px);
    font-weight: 600;
    line-height: 1.3;
    letter-spacing: -0.01em;
    text-wrap: balance;
  }
  .state { margin: 8px 0 0; color: var(--muted); text-wrap: pretty; }
  .agent {
    margin-top: clamp(24px, 1.6vw, 32px);
    padding: clamp(24px, 1.6vw, 32px);
    border-radius: 8px;
    background: var(--panel);
    box-shadow: inset 0 0 0 1px var(--panel-edge);
  }
  .apps { display: flex; gap: clamp(16px, 1vw, 20px); margin: 0; padding: 0; list-style: none; }
  .apps svg { display: block; width: clamp(28px, 1.6vw, 32px); height: auto; aspect-ratio: 1; fill: var(--text); }
  .apps .claude svg { fill: #d97757; }
  h2 { margin: clamp(18px, 1.2vw, 24px) 0 0; font-size: inherit; font-weight: 600; line-height: 1.4; }
  .agent p { margin: 6px 0 0; color: var(--muted); text-wrap: pretty; }
  .copy {
    display: inline-grid;
    grid-auto-flow: column;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    margin-top: 20px;
    padding: 13px 24px 13px 20px;
    border: 1px solid transparent;
    border-radius: 8px;
    background: var(--button-fill);
    color: var(--button-label);
    font: inherit;
    font-size: 16px;
    font-weight: 700;
    line-height: 20px;
    cursor: pointer;
    transition: background-color 120ms cubic-bezier(0.2, 0, 0, 1);
  }
  .copy svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .copy .done, .copy[data-copied] .idle { display: none; }
  .copy[data-copied] .done { display: block; }
  @media (hover: hover) and (pointer: fine) { .copy:hover { background: var(--button-hover); } }
  .copy:active { background: var(--button-pressed); }
  .copy:focus-visible, a:focus-visible { outline: 2px solid var(--link); outline-offset: 3px; }
  .agent .view { margin-top: 20px; font-size: 0.84em; text-wrap: balance; }
  .agent .manual { display: none; margin-top: 20px; }
  .agent .manual[data-shown] { display: block; }
  .manual code {
    display: block;
    margin-top: 8px;
    padding: 12px 14px;
    border-radius: 6px;
    background: var(--page);
    color: var(--text);
    font: 14px/1.5 ui-monospace, Menlo, monospace;
    overflow-wrap: anywhere;
    user-select: all;
  }
  a { color: var(--text); text-decoration: none; }
  .view a { color: var(--link); text-decoration: underline; text-underline-offset: 3px; }
  a:hover { text-decoration: underline; text-underline-offset: 3px; }
  nav { display: flex; flex-wrap: wrap; gap: 8px 28px; margin-top: clamp(18px, 1.2vw, 24px); font-size: 0.84em; }
  nav a { color: var(--muted); }
  aside { position: relative; border-left: 1px solid var(--rule); }
  aside svg {
    position: absolute;
    top: 50%;
    left: clamp(-22px, -1.1vw, -16px);
    box-sizing: content-box;
    width: clamp(193px, 13.4vw, 268px);
    height: auto;
    padding-block: clamp(26px, 2vw, 40px);
    translate: 0 -50%;
    background: var(--page);
    fill: var(--wordmark);
  }
  .wordmark-inline { display: none; }
  @media (max-width: 1023px) {
    body { grid-template-columns: minmax(0, 1fr); }
    aside { display: none; }
    main { place-items: start center; padding-top: 40px; }
    .wordmark-inline { display: block; width: 150px; height: auto; margin-bottom: 48px; fill: var(--wordmark); }
  }
  @media (max-width: 520px) {
    .agent { padding: 24px 20px; }
    nav { display: grid; justify-items: start; gap: 0; margin-top: 16px; }
    nav a { display: inline-flex; align-items: center; min-height: 44px; }
  }
  @media (prefers-reduced-motion: reduce) { .copy { transition-duration: 0s; } }
  @media (forced-colors: active) { .copy { border-color: ButtonText; } }
`,fe=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="wordmark" viewBox="0 0 240 50"><path d="M0 36.5437C0 34.024 0.507399 31.7893 1.5222 29.8396C2.56774 27.8898 3.96694 26.39 5.71977 25.3402C7.50335 24.2903 9.48682 23.7654 11.6702 23.7654C13.5768 23.7654 15.2373 24.1403 16.6519 24.8902C18.0972 25.6401 19.2504 26.585 20.1114 27.7249V24.1703L26.6154 23.0397V49.097H20.1114V45.4525C19.2812 46.6224 18.128 47.5972 16.6519 48.3771C15.2066 49.127 13.5306 49.502 11.624 49.502C9.47144 49.502 7.50335 48.9621 5.71977 47.8822C3.96694 46.8023 2.56774 45.2875 1.5222 43.3378C0.507399 41.3581 0 39.0934 0 36.5437ZM20.1114 36.6337C20.1114 35.1039 19.8039 33.7991 19.1889 32.7192C18.5739 31.6093 17.7436 30.7695 16.698 30.1995C15.6525 29.5996 14.5301 29.2997 13.3307 29.2997C12.1314 29.2997 11.0244 29.5846 10.0096 30.1545C8.9948 30.7245 8.16451 31.5644 7.51873 32.6742C6.9037 33.7541 6.59618 35.0439 6.59618 36.5437C6.59618 38.0435 6.9037 39.3633 7.51873 40.5032C8.16451 41.613 8.9948 42.4679 10.0096 43.0678C11.0551 43.6678 12.1622 43.9677 13.3307 43.9677C14.5301 43.9677 15.6525 43.6828 16.698 43.1128C17.7436 42.5129 18.5739 41.673 19.1889 40.5932C19.8039 39.4833 20.1114 38.1635 20.1114 36.6337Z"/><path d="M59.5379 17.6912L47.7294 49.097H39.8877L28.0792 17.6912H34.9983L43.8547 42.6629L52.665 17.6912H59.5379Z"/><path d="M84.8588 36.0938C84.8588 36.9936 84.7973 37.8035 84.6743 38.5234H65.9928C66.1466 40.3232 66.7924 41.733 67.9302 42.7529C69.068 43.7727 70.4672 44.2827 72.1277 44.2827C74.5263 44.2827 76.2331 43.2778 77.2478 41.2681H84.213C83.475 43.6678 82.0604 45.6475 79.9693 47.2073C77.8782 48.7371 75.3105 49.502 72.2661 49.502C69.806 49.502 67.5919 48.9771 65.6238 47.9272C63.6865 46.8473 62.1643 45.3325 61.0572 43.3828C59.9809 41.4331 59.4428 39.1833 59.4428 36.6337C59.4428 34.054 59.9809 31.7893 61.0572 29.8396C62.1335 27.8898 63.6403 26.39 65.5777 25.3402C67.515 24.2903 69.7445 23.7654 72.2661 23.7654C74.6955 23.7654 76.8634 24.2753 78.77 25.2952C80.7074 26.315 82.1988 27.7699 83.2444 29.6596C84.3207 31.5194 84.8588 33.6641 84.8588 36.0938ZM78.1704 34.294C78.1396 32.6742 77.54 31.3844 76.3714 30.4245C75.2029 29.4346 73.7729 28.9397 72.0816 28.9397C70.4825 28.9397 69.1295 29.4196 68.0224 30.3795C66.9461 31.3094 66.285 32.6142 66.0389 34.294H78.1704Z"/><path d="M101.427 23.8104C104.472 23.8104 106.932 24.7553 108.807 26.645C110.683 28.5048 111.621 31.1144 111.621 34.474V49.097H105.163V35.3289C105.163 33.3491 104.656 31.8343 103.641 30.7845C102.626 29.7046 101.243 29.1647 99.4898 29.1647C97.7062 29.1647 96.2916 29.7046 95.2461 30.7845C94.2313 31.8343 93.7239 33.3491 93.7239 35.3289V49.097H87.2661V24.1703L93.7239 23.0397V27.2749C94.5849 26.1951 95.6766 25.3552 96.9989 24.7553C98.352 24.1253 99.828 23.8104 101.427 23.8104Z"/><path d="M122.975 29.3446V41.4031C122.975 42.2429 123.175 42.8579 123.574 43.2478C124.005 43.6078 124.712 43.7877 125.696 43.7877H128.694V49.097H124.635C119.192 49.097 116.471 46.5174 116.471 41.3581V29.3446H113.426V24.1703H116.471V18.0061L122.975 16.8755V24.1703H128.694V29.3446H122.975Z"/><path d="M155.157 23.0397V49.097H148.653V45.9475C147.823 47.0273 146.731 47.8822 145.378 48.5121C144.056 49.112 142.611 49.412 141.042 49.412C139.044 49.412 137.275 49.0071 135.738 48.1972C134.2 47.3573 132.986 46.1424 132.094 44.5526C131.233 42.9329 130.802 41.0131 130.802 38.7934V24.1703L137.26 23.0397V37.8935C137.26 39.8733 137.767 41.4031 138.782 42.4829C139.797 43.5328 141.181 44.0577 142.934 44.0577C144.717 44.0577 146.116 43.5328 147.131 42.4829C148.146 41.4031 148.653 39.8733 148.653 37.8935V24.1703L155.157 23.0397Z"/><path d="M165.68 28.0398C166.511 26.72 167.587 25.6851 168.909 24.9352C170.262 24.1853 171.8 23.8104 173.522 23.8104V30.4245H171.815C169.786 30.4245 168.248 30.8894 167.203 31.8193C166.188 32.7492 165.68 34.369 165.68 36.6787V49.097H159.223V24.1703H165.68V28.0398Z"/><path d="M199.321 36.0938C199.321 36.9936 199.259 37.8035 199.136 38.5234H180.455C180.609 40.3232 181.254 41.733 182.392 42.7529C183.53 43.7727 184.929 44.2827 186.59 44.2827C188.988 44.2827 190.695 43.2778 191.71 41.2681H198.675C197.937 43.6678 196.522 45.6475 194.431 47.2073C192.34 48.7371 189.773 49.502 186.728 49.502C184.268 49.502 182.054 48.9771 180.086 47.9272C178.148 46.8473 176.626 45.3325 175.519 43.3828C174.443 41.4331 173.905 39.1833 173.905 36.6337C173.905 34.054 174.443 31.7893 175.519 29.8396C176.596 27.8898 178.102 26.39 180.04 25.3402C181.977 24.2903 184.206 23.7654 186.728 23.7654C189.157 23.7654 191.325 24.2753 193.232 25.2952C195.169 26.315 196.661 27.7699 197.706 29.6596C198.783 31.5194 199.321 33.6641 199.321 36.0938ZM192.632 34.294C192.602 32.6742 192.002 31.3844 190.833 30.4245C189.665 29.4346 188.235 28.9397 186.544 28.9397C184.945 28.9397 183.591 29.4196 182.484 30.3795C181.408 31.3094 180.747 32.6142 180.501 34.294H192.632Z"/><path d="M222.7 26.4885L223.328 26.8564C220.888 32.8553 220.289 36.5188 220.437 43.5344H218.426C218.756 42.5116 218.677 40.4686 218.677 40.346C218.677 39.6982 216.216 33.3875 213.506 30.3456L212.393 29.3091C212.764 29.5793 213.137 29.9323 213.506 30.3456L215.158 31.8843C216.929 33.6163 217.765 34.8863 218.929 37.7707C219.697 33.1122 220.572 30.6592 222.7 26.4885Z"/><path d="M234.967 48.9294C224.655 42.7634 214.675 42.7634 204.031 48.9294H234.967Z"/><path d="M239.544 0C241.932 20.9701 234.767 31.7617 222.323 27.1017C225.194 21.6477 227.378 18.8888 232.002 14.348C227.434 18.1325 225.026 20.5693 221.317 26.1207C208.873 9.81058 235.27 4.78266 239.544 0Z"/><path d="M201.855 17.8532C202.889 30.6209 208.425 36.2552 215.297 32.0891C212.947 29.1579 211.321 27.7568 208.033 25.5656C211.199 27.3122 212.92 28.4963 215.782 31.3921C221.289 20.2809 204.963 20.2277 201.855 17.8532Z"/></symbol></svg>`,pe=`
    <section class="agent" aria-labelledby="agent-heading">
      <ul class="apps" aria-label="Works with Claude, ChatGPT, Cursor, and Gemini">
        <li class="claude"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg></li>
        <li><svg viewBox="2 2 20 20" aria-hidden="true"><path d="M20.5624 10.1875C20.8124 9.5 20.8749 8.8125 20.8124 8.125C20.7499 7.4375 20.4999 6.75 20.1874 6.125C19.6249 5.1875 18.8124 4.4375 17.8749 4C16.8749 3.5625 15.8124 3.4375 14.7499 3.6875C14.2499 3.1875 13.6874 2.75 13.0624 2.4375C12.4374 2.125 11.6874 2 10.9999 2C9.9374 2 8.8749 2.3125 7.9999 2.9375C7.1249 3.5625 6.4999 4.4375 6.1874 5.4375C5.4374 5.625 4.8124 5.9375 4.1874 6.3125C3.6249 6.75 3.1874 7.3125 2.8124 7.875C2.24991 8.8125 2.06241 9.875 2.18741 10.9375C2.31241 12 2.7499 13 3.4374 13.8125C3.1874 14.5 3.1249 15.1875 3.1874 15.875C3.2499 16.5625 3.4999 17.25 3.8124 17.875C4.3749 18.8125 5.1874 19.5625 6.1249 20C7.1249 20.4375 8.1874 20.5625 9.2499 20.3125C9.7499 20.8125 10.3124 21.25 10.9374 21.5625C11.5624 21.875 12.3124 22 12.9999 22C14.0624 22 15.1249 21.6875 15.9999 21.0625C16.8749 20.4375 17.4999 19.5625 17.8124 18.5625C18.4999 18.4375 19.1874 18.125 19.7499 17.6875C20.3124 17.25 20.8124 16.75 21.1249 16.125C21.6874 15.1875 21.8749 14.125 21.7499 13.0625C21.6249 12 21.2499 11 20.5624 10.1875ZM13.0624 20.6875C12.0624 20.6875 11.3124 20.375 10.6249 19.8125C10.6249 19.8125 10.6874 19.75 10.7499 19.75L14.7499 17.4375C14.8749 17.375 14.9374 17.3125 14.9999 17.1875C15.0624 17.0625 15.0624 17 15.0624 16.875V11.25L16.7499 12.25V16.875C16.8124 19.0625 15.0624 20.6875 13.0624 20.6875ZM4.9999 17.25C4.5624 16.5 4.3749 15.625 4.5624 14.75C4.5624 14.75 4.6249 14.8125 4.6874 14.8125L8.6874 17.125C8.8124 17.1875 8.8749 17.1875 8.9999 17.1875C9.1249 17.1875 9.2499 17.1875 9.3124 17.125L14.1874 14.3125V16.25L10.1249 18.625C9.2499 19.125 8.2499 19.25 7.3124 19C6.3124 18.75 5.4999 18.125 4.9999 17.25ZM3.9374 8.5625C4.3749 7.8125 5.0624 7.25 5.8749 6.9375V7.0625V11.6875C5.8749 11.8125 5.8749 11.9375 5.9374 12C5.9999 12.125 6.0624 12.1875 6.1874 12.25L11.0624 15.0625L9.3749 16.0625L5.3749 13.75C4.4999 13.25 3.8749 12.4375 3.6249 11.5C3.3749 10.5625 3.4374 9.4375 3.9374 8.5625ZM17.7499 11.75L12.8749 8.9375L14.5624 7.9375L18.5624 10.25C19.1874 10.625 19.6874 11.125 19.9999 11.75C20.3124 12.375 20.4999 13.0625 20.4374 13.8125C20.3749 14.5 20.1249 15.1875 19.6874 15.75C19.2499 16.3125 18.6874 16.75 17.9999 17V12.25C17.9999 12.125 17.9999 12 17.9374 11.9375C17.9374 11.9375 17.8749 11.8125 17.7499 11.75ZM19.4374 9.25C19.4374 9.25 19.3749 9.1875 19.3124 9.1875L15.3124 6.875C15.1874 6.8125 15.1249 6.8125 14.9999 6.8125C14.8749 6.8125 14.7499 6.8125 14.6874 6.875L9.8124 9.6875V7.75L13.8749 5.375C14.4999 5 15.1874 4.875 15.9374 4.875C16.6249 4.875 17.3124 5.125 17.9374 5.5625C18.4999 6 18.9999 6.5625 19.2499 7.1875C19.4999 7.8125 19.5624 8.5625 19.4374 9.25ZM8.9374 12.75L7.2499 11.75V7.0625C7.2499 6.375 7.4374 5.625 7.8124 5.0625C8.1874 4.4375 8.7499 4 9.3749 3.6875C9.9999 3.375 10.7499 3.25 11.4374 3.375C12.1249 3.4375 12.8124 3.75 13.3749 4.1875C13.3749 4.1875 13.3124 4.25 13.2499 4.25L9.2499 6.5625C9.1249 6.625 9.0624 6.6875 8.9999 6.8125C8.9374 6.9375 8.9374 7 8.9374 7.125V12.75ZM9.8124 10.75L11.9999 9.5L14.1874 10.75V13.25L11.9999 14.5L9.8124 13.25V10.75Z"/></svg></li>
        <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23"/></svg></li>
        <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"/></svg></li>
      </ul>
      <h2 id="agent-heading">Use aVenture with your AI agent</h2>
      <p>Paste this into your agent to fetch the official aVenture setup instructions:</p>
      <button class="copy" type="button" data-prompt="${L}">
        <svg class="idle" viewBox="0 0 24 24" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>
        <svg class="done" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
        <span>Copy prompt</span>
      </button>
      <p class="manual" role="alert">Copy failed. Select the prompt and copy it manually.<code></code></p>
      <output class="sr-only" aria-live="polite"></output>
      <p class="view">Or <a href="${I}">view the agent setup prompt</a> in your browser.</p>
    </section>`,me=`
    <nav aria-label="aVenture developer links">
      <a href="https://aventure.vc/settings/developer">Developer settings</a>
      <a href="https://docs.aventure.vc/mcp">MCP setup guides</a>
      <a href="https://docs.aventure.vc/cli">aVenture CLI</a>
    </nav>`,he=`
<script>
  const button = document.querySelector(".copy");
  const label = button.querySelector("span");
  const manual = document.querySelector(".manual");
  const status = document.querySelector("output");
  const copied = "Prompt copied to clipboard";
  let reset;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.prompt);
      manual.removeAttribute("data-shown");
      // A repeat copy alternates a zero-width space so screen readers announce it again.
      status.textContent = status.textContent === copied ? copied + "\\u200B" : copied;
      button.setAttribute("data-copied", "");
      label.textContent = "Copied";
      clearTimeout(reset);
      reset = setTimeout(() => {
        button.removeAttribute("data-copied");
        status.textContent = "";
        label.textContent = "Copy prompt";
      }, 2000);
    } catch {
      clearTimeout(reset);
      button.removeAttribute("data-copied");
      label.textContent = "Copy prompt";
      status.textContent = "";
      manual.querySelector("code").textContent = button.dataset.prompt;
      manual.setAttribute("data-shown", "");
    }
  });
<\/script>`,ge=3e5;function _e(e){let t;try{t=new URL(e.redirectUri)}catch(e){throw Error(`OAuth callback configuration is not a valid URL`,{cause:e})}if(t.protocol!==`http:`||t.hostname!==`127.0.0.1`||t.port.length>0||t.pathname!==`/callback`||t.username.length>0||t.password.length>0||t.search.length>0||t.hash.length>0)throw Error(`OAuth callback configuration must be http://127.0.0.1/callback without a port, query, or fragment`);return t}async function ve(e,t){let n,r=new Promise(e=>{n=e}),i=se((r,i)=>{i.setHeader(`Cache-Control`,`no-store`),i.setHeader(`Content-Type`,`text/html; charset=utf-8`);let a=new URL(r.url??`/`,e);if(r.method!==`GET`||a.pathname!==e.pathname){i.statusCode=404,i.end(z(`not-found`));return}let o=a.searchParams.getAll(`state`),s=Buffer.from(o[0]??``),c=Buffer.from(t);if(o.length!==1||s.length!==c.length||!le(s,c)){i.statusCode=400,i.end(z(`state-mismatch`));return}if(a.searchParams.has(`error`)){i.statusCode=400,i.end(z(`authorization-error`)),n({state:`failed`,message:`OAuth authorization server returned an error`});return}let l=a.searchParams.getAll(`code`),u=l[0]?.trim();if(l.length!==1||u===void 0||u.length===0){i.statusCode=400,i.end(z(`missing-code`));return}let d=a.searchParams.getAll(`iss`);d.length>1?(i.statusCode=400,i.end(z(`issuer-conflict`))):(i.statusCode=200,i.end(R()),n({state:`code`,authorizationCode:u,iss:d[0]}))});i.on(`error`,e=>n({state:`failed`,message:`OAuth callback listener failed: ${m(e)}`}));try{let t=oe(i,`listening`);i.listen({host:`127.0.0.1`,port:0}),await t;let n=i.address();if(n===null||typeof n==`string`||n.port<=0)throw Error(`OAuth callback listener did not receive an ephemeral loopback port`);let a=new URL(e);return a.port=String(n.port),{redirectUri:a,waitForAuthorizationCode:async()=>{let e;return await Promise.race([r,new Promise(t=>{e=setTimeout(()=>t({state:`timed-out`}),ge)})]).finally(()=>{e!==void 0&&clearTimeout(e)})},close:async()=>await U(i)}}catch(e){throw i.listening&&await U(i),e}}function U(e){return new Promise((t,n)=>{e.close(e=>e===void 0?t():n(e))})}var W=`the OAuth credential is valid, but the API refused this account (HTTP 403); signing in again will not change that`;async function ye(t){let n;try{n=p(s().host)}catch(e){return c(`auth login: invalid API host — ${m(e)}`)}let r=await ie(n);if(r.state===`missing`)return G(n,t);if(r.state===`unavailable`)return c(`auth login: ${r.summary}`);if(r.state===`invalid`)return G(n,t,`Saved OAuth credential cannot be read — ${r.summary}`);let{stored:i}=r;if(C(i.credential))return await be(i,t);let a;try{a=await d(i.credential.tokens.access_token,_(i.credential.client),{replayRateLimit:!0})}catch(t){if(t instanceof e)a=null;else return c(`auth login: saved OAuth credential could not be verified — ${m(t,w(i.credential.tokens))}`)}if(a===`forbidden`)return c(`auth login: ${W}`);if(a===null){let e=await Z(n,i.credential);return e===null?G(n,t,`Saved OAuth credential was rejected`):e}return l(`OAuth CLI access token is already stored and verified.`,$(i))}async function be(e,t){let n=await x(e.host);if(n.state===`unavailable`)return c(`auth login: ${n.summary}`);let{tokens:r}=e.credential;if(r.refresh_token===void 0)return G(e.host,t,`Saved OAuth access token expired`,n);let i;try{i=await ae(e)}catch(i){return G(e.host,t,`Saved OAuth credential could not be renewed — ${m(i,w(r))}`,n)}if(!i.persisted)return c(`auth login: OAuth credential could not be durably stored — ${m(i.error,w(i.stored.credential.tokens))}`);let a=i.stored,o=await X(a.credential);if(o.state===`failed`)return c(`auth login: ${o.summary}`);if(o.state===`rejected`){let r=await Z(e.host,a.credential);return r===null?G(e.host,t,`Renewed OAuth access token was rejected`,n):r}return Q(a.provider),l(`OAuth CLI access token renewed and verified.`,$(a))}async function G(e,n,r,a){let o=a??await x(e);if(o.state===`unavailable`)return c(`auth login: ${o.summary}`);r!==void 0&&D.write(`${r}; continuing to browser sign-in.\n`);let s;try{let e=(await J()).oauthClient;if(e==null)throw Error(`the API does not advertise an OAuth CLI client`);s=e}catch(e){return c(`auth login: OAuth configuration is unavailable — ${m(e)}`)}let l;try{l=await Y(s)}catch(e){return c(`auth login: OAuth authorization-server discovery failed — ${m(e)}`)}if(n.noBrowser)return await K(e,s,l);let u=ce(32).toString(`base64url`),d;try{d=await ve(_e(s),u);let n=await t(g(s),{metadata:l,clientInformation:{client_id:b(s)},redirectUrl:d.redirectUri,resource:_(s),scope:v(s).join(` `),state:u});n.authorizationUrl.searchParams.delete(`prompt`);let r=await h(n.authorizationUrl,{noBrowser:!1});r.state===`opened`?D.write(`Browser sign-in opened: choose the account, then approve. Waiting for the loopback callback...
`):D.write(`Browser not opened automatically (${r.reason}).\nOpen this private sign-in URL in a browser that can reach this machine's loopback callback:
${n.authorizationUrl.toString()}\nWaiting for the loopback callback...\n`);let a=await d.waitForAuthorizationCode();if(a.state===`timed-out`)return await d.close(),d=void 0,D.write(`Browser sign-in was not completed; continuing with a device code.
`),await K(e,s,l);if(a.state===`failed`)return c(`auth login: ${a.message}`);let o;try{o=await i(g(s),{metadata:l,clientInformation:{client_id:b(s)},authorizationCode:a.authorizationCode,...a.iss===void 0?{}:{iss:a.iss},codeVerifier:n.codeVerifier,redirectUri:d.redirectUri,resource:_(s)})}catch(e){return c(`auth login: OAuth token exchange failed — ${m(e,[a.authorizationCode,n.codeVerifier])}`)}return await q(e,s,o)}catch(e){return c(`auth login: OAuth browser authorization failed — ${m(e)}`)}finally{await d?.close()}}async function K(e,t,n){let r;try{r=await M(t,n)}catch(e){return c(`auth login: OAuth device authorization request failed — ${m(e)}`)}D.write([`Open this link to sign in: ${r.verificationUri.toString()}`,`Confirm that the page shows code ${r.userCode} before approving.`,"That page approves with the account already signed in there; to pick an account, run `auth login` on a machine with a browser.",`Waiting for approval...
`].join(`
`));let i;try{i=await F(t,n,r)}catch(e){return c(`auth login: OAuth device authorization did not complete — ${m(e,[r.deviceCode])}`)}return await q(e,t,i)}async function q(e,t,n){let r=await Se(t,n);return r.state===`failed`?c(`auth login: ${r.summary}`):r.state===`rejected`?c(`auth login: OAuth access token was rejected and was not stored`):await Ce(e,r.credential)}async function xe(e){let{client:t,tokens:n}=e.credential;if(n.refresh_token===void 0)throw Error(`saved OAuth credential has no refresh token`);let i=await Y(t);return await r(g(t),{metadata:i,clientInformation:{client_id:b(t)},refreshToken:n.refresh_token,resource:_(t)})}async function J(){let e=await u(f(s()),{method:`GET`,path:ee(`getAuthProviderCatalog`,{}),headers:{}},E);if(e.ok&&e.redirect)throw Error(`provider catalog returned unexpected redirect ${e.status}`);if(!e.ok)throw Error(`provider catalog request failed: ${te(e.problem)}`);return e.data}async function Y(e){let t=await n(g(e));if(t===void 0||t.issuer!==e.authorizationServer)throw Error(`OAuth authorization-server metadata issuer must match its configured server`);if(!t.response_types_supported.includes(`code`)||t.code_challenge_methods_supported?.includes(`S256`)!==!0)throw Error(`OAuth authorization-server metadata must advertise authorization-code and PKCE S256 support`);return y(t.authorization_endpoint,`authorization endpoint`,!0),y(t.token_endpoint,`token endpoint`,!0),t}async function Se(e,t){let n;try{n=T(e,t)}catch(e){return{state:`failed`,summary:`OAuth token response is invalid — ${m(e,w(t))}`}}return await X(n)}async function X(t){let n;try{n=await d(t.tokens.access_token,_(t.client),{replayRateLimit:!0})}catch(n){return n instanceof e?{state:`rejected`}:{state:`failed`,summary:`OAuth access token could not be verified — ${m(n,w(t.tokens))}`}}return n===`forbidden`?{state:`failed`,summary:W}:n===null?{state:`rejected`}:{state:`accepted`,credential:t}}async function Z(e,t){try{return await S(e,{ifAccessToken:t.tokens.access_token}),null}catch(e){return c(`auth login: rejected OAuth credential could not be removed — ${m(e,w(t.tokens))}`)}}async function Ce(e,t){try{let n=await re(e,t);return Q(n.provider),l(`Signed in.`,$(n))}catch(e){return c(`auth login: OAuth credential could not be durably stored — ${m(e,w(t.tokens))}`)}}function Q(e){e===`file`&&D.write(`Credentials saved to ${ne()}.\n`)}function $(e){return{host:e.host,provider:e.provider,expiresAt:e.credential.expiresAt,client:e.credential.client}}export{xe as i,J as n,ye as r,Y as t};