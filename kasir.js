:root{--g:#0a8f2c;--m:#d3eadc;--bg:#f4f5f5;--l:#e8eaea}
*{box-sizing:border-box;margin:0;padding:0}
body{font:600 14px Urbanist,sans-serif;background:#e9eeec;color:#17211b;height:100vh;padding:14px}
#app{display:flex;height:100%;background:#fff;border-radius:20px;overflow:hidden}
nav{width:180px;padding:18px 12px;display:flex;flex-direction:column;gap:6px}
nav b{font-size:17px;margin:0 8px 18px;overflow-wrap:anywhere}
button,input,select,textarea{font:inherit;color:inherit;border:1px solid var(--l);border-radius:10px;padding:9px 12px;background:#fff}
button{cursor:pointer}
nav button{border:0;text-align:left;border-radius:20px}
nav i{width:24px}
.on,.pri{background:var(--g)!important;color:#fff!important}
main{flex:1;background:var(--bg);padding:16px;overflow:auto;min-width:0}
aside{width:310px;padding:16px;display:flex;flex-direction:column;gap:10px;overflow:auto}
.row{display:flex;gap:8px;align-items:center}
.row>*{flex:1;min-width:0}
.cats{display:flex;gap:10px;overflow:auto;margin:12px 0}
.cats button{min-width:105px;text-align:left;line-height:1.7}
.cats .sel,.seg .sel{background:var(--m)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}
.card{background:#fff;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:6px;border:1.5px solid #fff}
.card.in{border-color:var(--g)}
.img{height:105px;border-radius:10px;background:var(--m) center/cover;display:grid;place-items:center;font-size:32px;color:var(--g)}
.price{color:var(--g);font-weight:800}
.add{background:var(--m);border:0}
.item{border:1px solid var(--l);border-radius:12px;padding:10px}
.qty button{flex:0 0 32px;padding:4px}
.sum{background:var(--bg);border-radius:12px;padding:12px;line-height:2}
.sum div,.between{display:flex;justify-content:space-between;gap:8px}
.big{font-size:19px;font-weight:800}
h2{margin-bottom:12px}
form,.box{background:#fff;border-radius:14px;padding:14px;margin-bottom:12px;display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}
label{display:grid;gap:4px}
.tbl{overflow:auto;background:#fff;border-radius:14px}
table{width:100%;border-collapse:collapse}
td,th{padding:10px;border-bottom:1px solid var(--l);text-align:left;white-space:nowrap}
#toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#17211b;color:#fff;padding:10px 18px;border-radius:20px;display:none;z-index:9}
#struk{display:none}
.konten{flex:1;display:flex;min-width:0;min-height:0}
nav{flex:0 0 180px;overflow:auto;border-right:1px solid var(--l)}
nav button,nav b{flex-shrink:0}
@media(max-width:850px){body{padding:0;height:100dvh}#app{border-radius:0}
nav{flex-basis:68px;padding:10px 4px}nav b{font-size:0;text-align:center;margin:0 0 10px}nav b i{font-size:22px}
nav button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 0;font-size:10px;border-radius:12px}nav i{font-size:17px}
.konten{flex-direction:column;overflow:auto}main{flex:none;overflow:visible;padding:10px}aside{width:100%;overflow:visible;padding:10px}
.grid{grid-template-columns:repeat(auto-fill,minmax(120px,1fr))}}
#login{display:none;height:100%;place-items:center}
#login form{grid-template-columns:1fr;width:min(340px,92vw);padding:24px}
@media print{@page{margin:0}body{padding:0;background:#fff;height:auto}#app,#toast{display:none!important}#struk{display:block;font:11px/1.35 monospace;color:#000;padding:2mm;white-space:pre}}
#login{position:fixed;inset:0;place-items:center;overflow:auto;padding:16px}
#login form{display:flex;flex-direction:column;gap:12px;width:100%;max-width:340px;margin:0;padding:28px;box-shadow:0 10px 30px #0002;text-align:center}
#login label{text-align:left}
.logo{align-self:center;width:56px;height:56px;border-radius:50%;background:var(--m);color:var(--g);display:grid;place-items:center;font-size:24px}
#modal{position:fixed;inset:0;background:#0006;display:grid;place-items:center;padding:16px;z-index:5;overflow:auto}
#modal form{display:flex;flex-direction:column;gap:10px;width:100%;max-width:380px;margin:0}
#modal input{width:100%}
#pratinjau{max-height:130px;object-fit:contain}
.mini{width:44px;height:44px;object-fit:cover;border-radius:8px}
@media print{#modal{display:none}}
