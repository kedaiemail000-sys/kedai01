const menu=[['kasir','utensils','Kasir'],['barang','box','Barang'],['uang','wallet','Keuangan'],['riwayat','receipt','Riwayat'],['atur','gear','Pengaturan']];
function go(v){view=v;edit={};render()}
function render(){
 $('nav').innerHTML=`<b><i class="fa-solid fa-store"></i> ${esc(toko().nama)}</b>`+menu.map(m=>`<button class="${view==m[0]?'on':''}" onclick="go('${m[0]}')"><i class="fa-solid fa-${m[1]}"></i> ${m[2]}</button>`).join('');
 $('aside').style.display=view=='kasir'?'':'none';
 ({kasir,barang,uang,riwayat,atur})[view]();
}
render();muat();
