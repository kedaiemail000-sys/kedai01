function layarLogin(){
 $('#app').style.display='none';$('#login').style.display='grid';
 $('#login').innerHTML=`<form onsubmit="masuk(event)"><div class="logo"><i class="fa-solid fa-store"></i></div><h2>Masuk ke kasir</h2>${field('user','Username','')}${field('pass','Password','','password')}<button class="pri">Masuk</button></form>`;
}
async function masuk(ev){
 ev.preventDefault();const d=isi(ev.target);
 if(!dev.url)return toast('API_URL di config.js belum diisi');
 if(!d.user||!d.pass)return toast('Isi username dan password');
 toast('Memeriksa...');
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
