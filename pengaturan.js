function teks(t){
 const w=dev.kertas=='80'?48:32,s=toko(),g='-'.repeat(w);
 const tengah=x=>(String(x).match(new RegExp('.{1,'+w+'}','g'))||[]).map(l=>' '.repeat((w-l.length)>>1)+l).join('\n');
 const baris=(a,b)=>a+' '.repeat(Math.max(1,w-a.length-b.length))+b;
 const n=x=>Math.round(x).toLocaleString('id-ID');
 return [tengah(s.nama),tengah(s.alamat),tengah(s.telp),g,t.waktu,`${t.tipe} / Meja ${t.meja}`,g,
  ...JSON.parse(t.items).map(i=>i.nama+'\n'+baris(`  ${i.qty} x ${n(i.harga)}`,n(i.qty*i.harga))),g,
  baris('Subtotal',n(t.subtotal)),baris('Pajak',n(t.pajak)),baris('TOTAL',n(t.total)),baris(t.metode,n(t.bayar)),baris('Kembali',n(t.kembali)),g,tengah(s.footer)].filter(Boolean).join('\n');
}
async function sambung(){
 try{
  const sv=['000018f0-0000-1000-8000-00805f9b34fb','0000ff00-0000-1000-8000-00805f9b34fb','49535343-fe7d-4ae5-8fa9-9fafd205e455','e7810a71-73ae-499d-8c15-faa9aef0c3f2'];
  const d=await navigator.bluetooth.requestDevice({acceptAllDevices:true,optionalServices:sv});
  const g=await d.gatt.connect();
  ble=null;
  for(const s of await g.getPrimaryServices())for(const c of await s.getCharacteristics())if(!ble&&(c.properties.write||c.properties.writeWithoutResponse))ble=c;
  toast(ble?'Printer terhubung: '+d.name:'Printer tidak didukung');
 }catch(e){toast('Bluetooth gagal: '+e.message)}
}
async function cetak(t){
 if(dev.mode=='browser'){$('#struk').textContent=teks(t);return print()}
 if(!ble||!ble.service.device.gatt.connected)return toast('Hubungkan printer di Pengaturan, lalu cetak dari Riwayat');
 try{
  const x=new TextEncoder().encode('\x1b@'+teks(t)+'\n\n\n\n');
  for(let i=0;i<x.length;i+=100){const p=x.slice(i,i+100);ble.properties.write?await ble.writeValueWithResponse(p):await ble.writeValueWithoutResponse(p)}
 }catch(e){toast('Cetak gagal: '+e.message)}
}

