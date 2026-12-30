function uang(){
 const tr=db.Transaksi.filter(t=>String(t.waktu).startsWith(bulan)),ks=db.Kas.filter(k=>String(k.tanggal).startsWith(bulan));
 const sum=(a,k)=>a.reduce((s,x)=>s+ +x[k],0),jual=sum(tr,'subtotal'),hpp=sum(tr,'hpp'),masuk=sum(ks.filter(k=>k.jenis=='Masuk'),'jumlah'),keluar=sum(ks.filter(k=>k.jenis=='Keluar'),'jumlah');
 $('main').innerHTML=`<h2>Keuangan</h2><input type="month" value="${bulan}" onchange="bulan=this.value;uang()">
 <div class="box" style="margin-top:12px">${[['Penjualan',jual],['Modal terjual',hpp],['Pemasukan lain',masuk],['Pengeluaran',keluar],['Laba bersih',jual-hpp+masuk-keluar],['Pajak terkumpul',sum(tr,'pajak')]].map(a=>`<div>${a[0]}<div class="big price">${rp(a[1])}</div></div>`).join('')}</div>
 <form onsubmit="simpanKas(event)">${field('tanggal','Tanggal',now().slice(0,10),'date')}<label>Jenis<select name="jenis"><option>Keluar</option><option>Masuk</option></select></label>${field('ket','Keterangan','')}${field('jumlah','Jumlah','','number')}<button class="pri">Catat kas</button></form>`
 +tabel(['Tanggal','Jenis','Keterangan','Jumlah',''],ks.map(k=>`<tr><td>${esc(k.tanggal)}</td><td>${esc(k.jenis)}</td><td>${esc(k.ket)}</td><td>${rp(k.jumlah)}</td><td>${aksi('trash',`hapus('Kas','${k.id}')`)}</td></tr>`));
}
async function simpanKas(ev){
 ev.preventDefault();const d=isi(ev.target);
 if(!+d.jumlah)return toast('Isi jumlahnya');
 try{await upsert('Kas',{...d,jumlah:+d.jumlah,id:uid()});uang();toast('Kas tercatat')}catch(e){toast('Gagal: '+e.message)}
}
function riwayat(){
 $('main').innerHTML='<h2>Riwayat transaksi</h2>'+tabel(['Waktu','Tipe','Meja','Metode','Total','Struk'],[...db.Transaksi].reverse().map(t=>`<tr><td>${esc(t.waktu)}</td><td>${esc(t.tipe)}</td><td>${esc(t.meja)}</td><td>${esc(t.metode)}</td><td>${rp(t.total)}</td><td>${aksi('print',`cetak(db.Transaksi.find(x=>x.id=='${t.id}'))`)}</td></tr>`));
}
