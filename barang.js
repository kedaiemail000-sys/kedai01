function barang(){
 const e=edit;
 $('main').innerHTML=`<h2>${e.id?'Ubah barang':'Tambah barang'}</h2><form onsubmit="simpanBarang(event)">${field('nama','Nama',e.nama)}${field('kategori','Kategori',e.kategori)}${field('harga','Harga jual',e.harga,'number')}${field('modal','Harga modal',e.modal,'number')}${field('stok','Stok',e.stok,'number')}${field('gambar','Link gambar (https)',e.gambar)}<button class="pri">Simpan barang</button></form>`
 +tabel(['Nama','Kategori','Harga','Modal','Stok',''],db.Barang.map(b=>`<tr><td>${esc(b.nama)}</td><td>${esc(b.kategori)}</td><td>${rp(b.harga)}</td><td>${rp(b.modal)}</td><td>${b.stok}</td><td>${aksi('pen',`edit=db.Barang.find(x=>x.id=='${b.id}');barang()`)} ${aksi('trash',`hapus('Barang','${b.id}')`)}</td></tr>`));
}
async function simpanBarang(ev){
 ev.preventDefault();const d=isi(ev.target);
 if(!d.nama||!d.harga)return toast('Nama dan harga wajib diisi');
 ['harga','modal','stok'].forEach(k=>d[k]=+d[k]);
 try{await upsert('Barang',{...d,id:edit.id||uid(),kategori:d.kategori||'Lainnya'});edit={};barang();toast('Barang tersimpan')}catch(e){toast('Gagal: '+e.message)}
}
