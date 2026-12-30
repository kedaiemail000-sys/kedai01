function layarLogin(){
 $('#app').style.display='none';$('#login').style.display='grid';
 $('#login').innerHTML=`<form onsubmit="masuk(event)"><h2>Masuk ke kasir</h2>${field('user','Username','')}${field('pass','Password','','password')}${field('url','URL Apps Script',dev.url,'url')}<button class="pri">Masuk</button></form>`;
}
async function masuk(ev){
 ev.preventDefault();const d=isi(ev.target);
 if(!d.url||!d.user||!d.pass)return toast('Lengkapi semua isian');
 dev.url=d.url.trim();taruh('pos_dev',dev);toast('Memeriksa...');
 try{sesi=await api('login',{user:d.user,pass:d.pass});taruh('pos_sesi',sesi);mulai()}catch(e){toast(e.message)}
}
function mulai(){
 $('#login').style.display='none';$('#app').style.display='flex';
 view='kasir';cart={};render();muat();
}
function keluar(){
 api('logout').catch(()=>{});sesi=null;cart={};
 db={Barang:[],Transaksi:[],Kas:[],Pengaturan:[]};
 try{localStorage.removeItem('pos_sesi');localStorage.removeItem('pos_db')}catch(e){}
 layarLogin();
}
async function simpanAkun(ev){
 ev.preventDefault();const f=ev.target;
 try{await api('user',isi(f));f.reset();toast('Akun tersimpan')}catch(e){toast(e.message)}
}
async function hapusAkun(user){
 if(!user||!confirm('Hapus akun '+user+'?'))return;
 try{await api('hapusUser',{user});toast('Akun dihapus')}catch(e){toast(e.message)}
}
