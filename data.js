const $=s=>document.querySelector(s);
const ambil=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const taruh=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const rp=n=>'Rp'+Math.round(+n||0).toLocaleString('id-ID');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const now=()=>new Date().toLocaleString('sv-SE');
const toast=t=>{const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(e.t);e.t=setTimeout(()=>e.style.display='none',3500)};
const contoh=[['Burger Daging','Makanan',25000],['Nasi Goreng','Makanan',20000],['Jus Jeruk','Minuman',12000],['Es Teh','Minuman',5000]]
 .map((a,i)=>({id:'c'+i,nama:a[0],kategori:a[1],harga:a[2],modal:a[2]*.6,stok:50,gambar:''}));
let db=ambil('pos_db',{Barang:contoh,Transaksi:[],Kas:[],Pengaturan:[]});
let dev=ambil('pos_dev',{url:'',key:'',mode:'browser',kertas:'58',auto:true});
let view='kasir',cart={},kat='Semua',cari='',tipe='Dine in',meja='1',metode='Tunai',bayar='',orderId=uid(),edit={},bulan=now().slice(0,7),ble,sibuk=false;
const toko=()=>db.Pengaturan[0]||{id:'toko',nama:'Kedai Saya',alamat:'',telp:'',pajak:0,footer:'Terima kasih'};
let sesi=ambil('pos_sesi',null);
const simpanDb=()=>taruh('pos_db',db);

async function api(action,data={}){
 if(!dev.url)return;
 const r=await fetch(dev.url,{method:'POST',body:JSON.stringify({token:sesi&&sesi.token,action,...data})});
 const j=await r.json();
 if(!j.ok){if(j.error=='Sesi habis'&&sesi)keluar();throw Error(j.error)}
 return j.data;
}
async function upsert(n,row){
 await api('save',{sheet:n,row});
 const i=db[n].findIndex(x=>x.id==row.id);
 i<0?db[n].push(row):db[n][i]=row;simpanDb();
}
async function hapus(n,id){
 if(!confirm('Hapus data ini?'))return;
 try{await api('del',{sheet:n,id});db[n]=db[n].filter(x=>x.id!=id);delete cart[id];simpanDb();render()}catch(e){toast('Gagal: '+e.message)}
}
async function muat(){
 if(!dev.url)return;
 try{db=await api('all');simpanDb();render()}catch(e){toast('Tidak tersambung: '+e.message)}
}

const field=(n,l,v,t='text')=>`<label>${l}<input name="${n}" type="${t}" value="${esc(v)}" ${t=='number'?'min="0" step="any"':''}></label>`;
const tabel=(h,r)=>`<div class="tbl"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.join('')}</table></div>`;
const aksi=(ikon,fn)=>`<button onclick="${fn}"><i class="fa-solid fa-${ikon}"></i></button>`;
const isi=f=>Object.fromEntries(new FormData(f));
