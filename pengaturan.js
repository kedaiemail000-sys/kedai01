function atur(){
 const s=toko(),sel=(n,l,o)=>`<label>${l}<select name="${n}">${o.map(([v,t])=>`<option value="${v}" ${String(dev[n])==v?'selected':''}>${t}</option>`).join('')}</select></label>`;
 $('main').innerHTML=`<h2>Profil kedai</h2><form onsubmit="simpanToko(event)">${field('nama','Nama kedai',s.nama)}${field('alamat','Alamat',s.alamat)}${field('telp','Telepon',s.telp)}${field('pajak','Pajak (%)',s.pajak,'number')}${field('footer','Pesan bawah struk',s.footer)}<button class="pri">Simpan profil</button></form>
 <h2>Printer, struk, dan koneksi</h2><form onsubmit="simpanDev(event)">${sel('mode','Koneksi printer',[['browser','Dialog cetak (USB/driver)'],['ble','Bluetooth (BLE)']])}${sel('kertas','Lebar kertas',[['58','58 mm'],['80','80 mm']])}${sel('auto','Cetak otomatis',[['true','Ya'],['false','Tidak']])}${field('url','URL Apps Script',dev.url,'url')}<button class="pri">Simpan perangkat</button></form>
 <div class="row"><button onclick="sambung()"><i class="fa-brands fa-bluetooth-b"></i> Hubungkan printer</button><button onclick="tes()"><i class="fa-solid fa-print"></i> Tes cetak</button><button onclick="muat()"><i class="fa-solid fa-rotate"></i> Muat ulang data</button></div>`;
 if(sesi.role!='admin'){$('main h2').remove();$('main form').remove();return}
 $('main').insertAdjacentHTML('beforeend',`<h2 style="margin-top:16px">Akun pengguna</h2><form onsubmit="simpanAkun(event)">${field('user','Username','')}${field('pass','Password (min. 6)','','password')}<label>Peran<select name="role"><option value="kasir">Kasir</option><option value="admin">Admin</option></select></label><button class="pri">Simpan akun</button><button type="button" onclick="hapusAkun(this.form.user.value)">Hapus akun</button></form>`);
}
async function simpanToko(ev){
 ev.preventDefault();const d=isi(ev.target);
 try{await upsert('Pengaturan',{...d,pajak:+d.pajak,id:'toko'});render();toast('Profil tersimpan')}catch(e){toast('Gagal: '+e.message)}
}
function simpanDev(ev){
 ev.preventDefault();const d=isi(ev.target);
 dev={...d,auto:d.auto=='true'};taruh('pos_dev',dev);toast('Perangkat tersimpan');cart={};muat();
}
function tes(){cetak({waktu:now(),tipe:'Tes',meja:'-',items:'[{"nama":"Contoh","qty":1,"harga":1000}]',subtotal:1000,pajak:0,total:1000,metode:'Tunai',bayar:1000,kembali:0})}
