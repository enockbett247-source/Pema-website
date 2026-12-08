:root{--bg:#f3f6f6;--surf:#fff;--ink:#12302f;--mut:#5b7573;--line:#d5e0df;--acc:#0b6e6a;--acc-ink:#fff;--warn:#b3541e;--ok:#2d7a3e;color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0e1b1b;--surf:#152727;--ink:#e6f2f1;--mut:#93b0ae;--line:#26403f;--acc:#4cc4bd;--acc-ink:#062423;--warn:#f0a070;--ok:#6fcf86;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0e1b1b;--surf:#152727;--ink:#e6f2f1;--mut:#93b0ae;--line:#26403f;--acc:#4cc4bd;--acc-ink:#062423;--warn:#f0a070;--ok:#6fcf86;color-scheme:dark}
*{box-sizing:border-box}
[hidden]{display:none!important}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--ink);font:400 15px/1.5 "Public Sans",system-ui,sans-serif}
h1,h2,h3{font-family:Fraunces,Georgia,serif;font-weight:600;margin:0}
button{font:inherit;cursor:pointer}
:focus-visible{outline:3px solid var(--acc);outline-offset:2px}

/* Login and sign-up */
.login{min-height:100vh;display:grid;grid-template-columns:1fr 1fr}
.hero{background:var(--acc);color:var(--acc-ink);padding:48px;display:flex;flex-direction:column;justify-content:flex-end}
.hero h1{font-size:clamp(34px,5vw,56px);line-height:1.05;max-width:12ch}
.hero p{max-width:34ch;opacity:.9}
.panel{padding:48px;display:flex;flex-direction:column;justify-content:center;gap:18px;width:100%;max-width:480px}
.tabs{display:flex;gap:4px;border-bottom:1px solid var(--line)}
.tabs button{background:none;border:0;border-bottom:3px solid transparent;margin-bottom:-1px;padding:10px 14px;color:var(--mut);font-weight:500}
.tabs button[aria-selected=true]{color:var(--ink);border-bottom-color:var(--acc);font-weight:700}
.stack{display:flex;flex-direction:column;gap:14px}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
label{font-weight:500;font-size:13px;display:block;margin-bottom:4px}
input,select{width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:6px;background:var(--surf);color:var(--ink);font:inherit}
select:disabled{opacity:.6}
.hint{font-size:13px;color:var(--mut);margin:0}
small.hint{display:block;margin-top:4px}
.link{background:none;border:0;padding:0;color:var(--acc);text-decoration:underline;font-weight:600;font-size:inherit}
.btn{background:var(--acc);color:var(--acc-ink);border:0;border-radius:6px;padding:10px 16px;font-weight:700}
.btn.ghost{background:transparent;color:var(--ink);border:1px solid var(--line);font-weight:500}
.btn.sm{padding:5px 10px;font-size:13px}
.err{color:var(--warn);min-height:20px;font-size:13px}

/* App shell */
#app{display:none;min-height:100vh;grid-template-columns:230px 1fr}
aside{background:var(--surf);border-right:1px solid var(--line);padding:20px 14px;display:flex;flex-direction:column;gap:6px}
aside h2{font-size:20px;padding:0 8px 10px}
#nav{display:grid;gap:4px}
.who{padding:10px 8px;border-top:1px solid var(--line);margin-top:auto;font-size:13px;color:var(--mut)}
.who b{display:block;color:var(--ink);font-size:15px}
.who .btn{margin-top:8px}
.nav{background:none;border:0;text-align:left;padding:9px 10px;border-radius:6px;color:var(--ink)}
.nav[aria-current=page]{background:var(--acc);color:var(--acc-ink);font-weight:700}
main{padding:28px;max-width:1040px;width:100%}
main h1{font-size:30px}
.sub{color:var(--mut);margin:2px 0 22px}
.grid{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}
.card{background:var(--surf);border:1px solid var(--line);border-radius:8px;padding:16px;min-width:0}
.card h3{font-size:18px;margin-bottom:10px}
.card h3+.hint{margin:-6px 0 10px}
.card .sec{margin-top:22px;padding-top:16px;border-top:1px solid var(--line)}
.scroll{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:14px}
th{text-align:left;color:var(--mut);font-weight:500;border-bottom:1px solid var(--line);padding:6px 8px 6px 0}
td{padding:9px 8px 9px 0;border-bottom:1px solid var(--line);vertical-align:top}
td small{color:var(--mut)}
tr.mine td:first-child{border-left:3px solid var(--acc);padding-left:8px}
.tag{display:inline-block;padding:1px 8px;border-radius:99px;border:1px solid var(--line);font-size:12px;white-space:nowrap}
.tag.urgent{color:var(--warn);border-color:var(--warn)}
.tag.done{color:var(--ok);border-color:var(--ok)}
.tag.live{color:var(--acc);border-color:var(--acc)}
.empty{color:var(--mut);margin:0}
ul.log{list-style:none;margin:0;padding:0;font-size:14px}
ul.log li{padding:8px 0;border-bottom:1px solid var(--line);display:flex;gap:10px}
ul.log time{color:var(--mut);min-width:48px;flex:none}
ul.log b{font-weight:600}
ul.staff{list-style:none;margin:0;padding:0;font-size:14px}
ul.staff li{padding:7px 0;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:10px}
.task{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line);font-weight:400;font-size:15px;margin:0}
.task input{width:auto}
.task.on span{text-decoration:line-through;color:var(--mut)}
form.inline{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));align-items:end}
form.inline .wide{grid-column:1/-1}
form.inline .check{display:flex;gap:8px;align-items:center;font-weight:400;font-size:14px;margin:0;padding-bottom:10px}
form.inline .check input{width:auto}
.note{font-size:13px;color:var(--mut);margin-top:22px;border-top:1px solid var(--line);padding-top:12px}

@media (max-width:760px){.login{grid-template-columns:1fr}.hero{padding:28px;min-height:200px}.panel{padding:24px;max-width:none}.row2{grid-template-columns:1fr}#app{grid-template-columns:1fr}aside{flex-direction:row;flex-wrap:wrap;align-items:center}aside h2{width:100%}#nav{display:flex;flex-wrap:wrap}.who{margin:0;border:0}main{padding:18px}}
