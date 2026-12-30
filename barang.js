function barang(){
 $('main').innerHTML=`<div class="between" style="align-items:center;margin-bottom:12px"><h2 style="margin:0">Daftar barang</h2><button class="pri" onclick="formBarang()"><i class="fa-solid fa-plus"></i> Tambah barang</button></div>`
 +tabel(['Foto','Nama','Kategori','Harga','Modal','Stok','Keterangan',''],db.Barang.map(b=>`<tr><td>${b.gambar?`<img class="mini" src="${esc(b.gambar)}" alt="">`:'-'}</td><td>${esc(b.nama)}</td><td>${esc(b.kategori)}</td><td>${rp(b.harga)}</td><td>${rp(b.modal)}</td><td>${b.stok}</td><td style="white-space:normal;min-width:160px">${esc(b.keterangan)}</td><td>${aksi('pen',`formBarang('${b.id}')`)} ${aksi('trash',`hapus('Barang','${b.id}')`)}</td></tr>`))
 +(db.Barang.length?'':'<p style="margin-top:12px">Belum ada barang.</p>');
}
let foto='';
function tutupModal(){const m=$('#modal');if(m)m.remove()}
function formBarang(id){
 const e=db.Barang.find(x=>x.id==id)||{};edit=e;foto=e.gambar||'';tutupModal();
 document.body.insertAdjacentHTML('beforeend',`<div id="modal"><form onsubmit="simpanBarang(event)"><h2>${e.id?'Ubah barang':'Tambah barang'}</h2>
 <img id="pratinjau" alt="" ${foto?`src="${esc(foto)}"`:'hidden'}>
 <label>Foto barang<input type="file" accept="image/*" onchange="pilihFoto(this.files[0])"></label>
 ${field('nama','Nama',e.nama)}${field('kategori','Kategori',e.kategori)}${field('harga','Harga jual',e.harga,'number')}${field('modal','Harga modal',e.modal,'number')}${field('stok','Stok',e.stok,'number')}
 <label>Keterangan<textarea name="keterangan" rows="3">${esc(e.keterangan)}</textarea></label>
 <div class="row"><button type="button" onclick="tutupModal()">Batal</button><button class="pri">Simpan</button></div></form></div>`);
}
// Foto diperkecil agar muat dalam satu sel Google Sheet (maks. 50.000 karakter)
async function pilihFoto(file){
 if(!file)return;
 try{
  const img=await createImageBitmap(file),c=document.createElement('canvas');
  let sisi=400,hasil;
  do{
   const s=Math.min(1,sisi/Math.max(img.width,img.height));
   c.width=img.width*s;c.height=img.height*s;
   const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
   hasil=c.toDataURL('image/jpeg',.75);sisi*=.8;
  }while(hasil.length>45000);
  foto=hasil;const p=$('#pratinjau');p.src=foto;p.hidden=false;
 }catch(e){toast('Foto tidak bisa dibaca, pilih JPG atau PNG')}
}
async function simpanBarang(ev){
 ev.preventDefault();const d=isi(ev.target),tombol=ev.target.querySelector('.pri');
 if(!d.nama||!d.harga)return toast('Nama dan harga wajib diisi');
 ['harga','modal','stok'].forEach(k=>d[k]=+d[k]);
 tombol.disabled=true;
 try{await upsert('Barang',{...d,gambar:foto,id:edit.id||uid(),kategori:d.kategori||'Lainnya'});tutupModal();barang();toast('Barang tersimpan')}
 catch(e){tombol.disabled=false;toast('Gagal: '+e.message)}
}
