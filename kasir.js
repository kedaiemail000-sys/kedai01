function kasir(){
 const c=['Semua',...new Set(db.Barang.map(b=>b.kategori))];
 $('main').innerHTML=`<div class="row"><input placeholder="Cari produk..." value="${esc(cari)}" oninput="cari=this.value;grid()"></div>
 <div class="cats">${c.map((k,i)=>`<button class="${k==kat?'sel':''}" data-k="${esc(k)}" onclick="kat=this.dataset.k;kasir()"><i class="fa-solid fa-${i?'bowl-food':'border-all'}"></i><br>${esc(k)}<br><small>${db.Barang.filter(b=>!i||b.kategori==k).length} item</small></button>`).join('')}</div><div class="grid"></div>`;
 grid();keranjang();
}
function grid(){
 $('.grid').innerHTML=db.Barang.filter(b=>(kat=='Semua'||b.kategori==kat)&&String(b.nama).toLowerCase().includes(cari.toLowerCase())).map(b=>{
  const q=cart[b.id];
  const img=/^(https:\/\/|data:image\/)[^'"()\s]+$/.test(b.gambar)?`style="background-image:url('${esc(b.gambar)}')">`:'><i class="fa-solid fa-utensils"></i>';
  return `<div class="card ${q?'in':''}"><div class="img" ${img}</div><div>${esc(b.nama)}</div>${b.keterangan?`<small style="color:#6b756e;font-weight:500;overflow-wrap:anywhere">${esc(b.keterangan)}</small>`:''}<div class="between"><span class="price">${rp(b.harga)}</span><small>Stok ${b.stok}</small></div>
  ${q?tombol(b.id):`<button class="add" onclick="qty('${b.id}',1)">${b.stok>0?'Tambah':'Habis'}</button>`}</div>`}).join('')||'Belum ada produk. Tambahkan di menu Barang.';
}
const tombol=id=>`<div class="row qty"><button onclick="qty('${id}',-1)">−</button><span style="text-align:center">${cart[id]}</span><button class="pri" onclick="qty('${id}',1)">+</button></div>`;
function qty(id,d){
 const b=db.Barang.find(x=>x.id==id),q=(cart[id]||0)+d;
 if(q>b.stok)return toast('Stok tidak cukup');
 q>0?cart[id]=q:delete cart[id];grid();keranjang();
}
function hitung(){
 const items=Object.entries(cart).map(([id,q])=>{const b=db.Barang.find(x=>x.id==id);return b&&{id,nama:b.nama,qty:q,harga:+b.harga,modal:+b.modal}}).filter(Boolean);
 const subtotal=items.reduce((s,i)=>s+i.qty*i.harga,0),pajak=Math.round(subtotal*toko().pajak/100);
 return{items,subtotal,pajak,total:subtotal+pajak,hpp:items.reduce((s,i)=>s+i.qty*i.modal,0)};
}
const kembalian=()=>bayar?'Kembali '+rp(bayar-hitung().total):'';
function keranjang(){
 const h=hitung();
 $('aside').innerHTML=`<div class="row"><b class="big">Meja</b><input value="${esc(meja)}" onchange="meja=this.value"></div>
 <div class="row seg">${['Dine in','Take Away','Delivery'].map(t=>`<button class="${t==tipe?'sel':''}" onclick="tipe='${t}';keranjang()">${t}</button>`).join('')}</div>
 ${h.items.map(i=>`<div class="item"><div class="between"><span>${esc(i.nama)}</span><span class="price">${rp(i.qty*i.harga)}</span></div>${tombol(i.id)}</div>`).join('')||'<p>Pilih produk untuk mulai.</p>'}
 <div class="sum"><div><span>Subtotal</span><span>${rp(h.subtotal)}</span></div><div><span>Pajak ${toko().pajak}%</span><span>${rp(h.pajak)}</span></div><div class="big"><span>Total</span><span>${rp(h.total)}</span></div></div>
 <div class="row seg">${['Tunai','Kartu','QRIS'].map(m=>`<button class="${m==metode?'sel':''}" onclick="metode='${m}';keranjang()">${m}</button>`).join('')}</div>
 ${metode=='Tunai'?`<input type="number" placeholder="Uang diterima" value="${bayar}" oninput="bayar=this.value;$('#kem').textContent=kembalian()"><div id="kem">${kembalian()}</div>`:''}
 <button class="pri" onclick="proses()">Proses pesanan</button>`;
}
async function proses(){
 const h=hitung();
 if(sibuk)return;
 if(!h.items.length)return toast('Keranjang kosong');
 const uang=metode=='Tunai'?+bayar:h.total;
 if(uang<h.total)return toast('Uang diterima kurang');
 const t={id:orderId,waktu:now(),tipe,meja,...h,items:JSON.stringify(h.items),bayar:uang,kembali:uang-h.total,metode};
 sibuk=true;toast('Menyimpan...');
 try{
  await api('sale',{row:t});
  h.items.forEach(i=>db.Barang.find(b=>b.id==i.id).stok-=i.qty);
  db.Transaksi.push(t);simpanDb();cart={};bayar='';orderId=uid();kasir();toast('Transaksi tersimpan');
  if(dev.auto)cetak(t);
 }catch(e){toast('Gagal menyimpan: '+e.message)}
 sibuk=false;
}
