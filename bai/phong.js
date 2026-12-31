/* Các phòng học: đổi nội dung theo bài đang chọn. Nội dung từng bài nằm ở b01.js … b11.js */
const NGAY=864e5,HEN=[0,1,2,4,7],lt=nho.lt??={},xong=nho.xong??={};
const BAI=[[1,'Phép toán hai ngôi',11,'kết hợp, giao hoán, phần tử trung hòa, phần tử đối xứng'],[2,'Nhóm',17,'nửa nhóm, vị nhóm, nhóm, hai tiêu chuẩn nhóm'],[3,'Nhóm con',25,'tiêu chuẩn nhóm con, nhóm con sinh bởi một tập hợp'],[4,'Nhóm xyclic. Cấp của một phần tử',32,'lũy thừa nguyên, cấp, phần tử sinh'],[5,'Lớp ghép theo nhóm con',40,'lớp ghép, tập thương, định lý Lagrange'],[6,'Nhóm con chuẩn tắc. Nhóm thương',46,'tiêu chuẩn chuẩn tắc, nhóm thương'],[7,'Đồng cấu nhóm',51,'hạt nhân, ảnh, định lý Noether'],[8,'Vành và vành con',63,'vành, trường, tiêu chuẩn vành con'],[9,'Iđêan và vành thương',71,'iđêan, iđêan sinh bởi một tập, vành thương'],[10,'Đồng cấu vành',79,'hạt nhân, ảnh, định lý Noether cho vành'],[11,'Miền nguyên và trường',86,'ước của 0, trường con, trường các thương']];
let bai=CTDS[nho.bai]?nho.bai:5,B_=CTDS[bai];
const moiLT=()=>Object.values(CTDS).flatMap(b=>b.lt),thuoc=i=>lt[i]?.h>Date.now(),denHan=x=>lt[x.id]?.b&&!thuoc(x.id);

/* ---------- Xưởng ---------- */
/* Một xưởng nhận khung el và sổ tay so_; so_.xong(id) báo xong một thử thách */
const veNV=()=>{$('nv').innerHTML=B_.xuong.nv.map(n=>{const k=n.ma||bai+'.'+n.id;return`<li class="the ${xong[k]?'x':''}"><p>${M(n.t)}</p>${xong[k]?`<p><strong>Xong.</strong> ${M(n.kl)}</p>`:n.nut?`<button class="btn gap" data-nv="${k}">${n.nut}</button>`:''}</li>`}).join('')};
$('nv').onclick=e=>{const i=e.target.dataset.nv;if(i){xong[i]=1;luu();veNV()}};
const so_={xong:id=>{const n=B_.xuong.nv.find(x=>x.id===id),k=n.ma||bai+'.'+id;if(!xong[k]){xong[k]=1;luu();veNV();const li=$('nv').children[B_.xuong.nv.indexOf(n)];li.classList.add('moi')}},da:id=>xong[(B_.xuong.nv.find(x=>x.id===id)?.ma)||bai+'.'+id]};
const veXuong=()=>{$('xuTen').textContent=B_.xuong.ten;$('xuLead').innerHTML=M(B_.xuong.lead);const k=document.createElement('div');$('xuKhung').replaceChildren(k);XUONG[B_.xuong.kieu](k,so_);veNV();$('dnDs').innerHTML=B_.dn.map(([a,b])=>`<p><b>${a}.</b> ${M(b)}</p>`).join('');$('dnGhi').innerHTML=B_.dnGhi?M(B_.dnGhi):''};

/* ---------- Đường đi ---------- */
let dg=0,buocD=0,chonSai=new Set,tramO=[];
const datDuong=i=>{dg=i;buocD=0;chonSai=new Set;tramO=B_.duong[i].tram.map(t=>tron(t.o));veDuong()};
function veDuong(){const d=B_.duong[dg];
 $('dgChon').innerHTML=B_.duong.map((x,i)=>`<button class="btn" data-i="${i}" aria-pressed="${i===dg}">${xong['d'+bai+'.'+i]?'✓ ':''}${x.ten}</button>`).join('');$('dgLead').innerHTML=M(d.lead);
 const qua=d.tram.slice(0,buocD).map((t,i)=>`<div class="qua"><b>Trạm ${i+1}.</b> ${M(tramO[i].find(o=>o.d).t)}</div>`).join(''),t=d.tram[buocD];
 $('duong').innerHTML=qua+(t?`<h3 class="gap">Trạm ${buocD+1}/${d.tram.length}: ${M(t.h)}</h3>`+tramO[buocD].map((o,i)=>`<button class="opt ${chonSai.has(i)?o.k:''}" data-o="${i}">${M(o.t)}</button>${chonSai.has(i)?`<p class="vi ${o.k}"><b>${o.n}</b> ${M(o.v)}</p>`:''}`).join(''):`<p class="dem">Đi hết đường.</p>${d.ket?`<p class="gap">${M(d.ket)}</p>`:''}<div class="row gap">${dg<B_.duong.length-1?'<button class="btn main" data-tiep="1">Đường tiếp theo</button>':''}<button class="btn" data-lai="1">Đi lại từ đầu</button></div>`)}
$('dgChon').onclick=e=>{const i=e.target.dataset.i;if(i)datDuong(+i)};
$('duong').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.lai)return datDuong(dg);if(b.dataset.tiep)return datDuong(dg+1);const i=+b.dataset.o;if(tramO[buocD][i].d){buocD++;chonSai=new Set;if(buocD===B_.duong[dg].tram.length){xong['d'+bai+'.'+dg]=1;luu()}}else chonSai.add(i);veDuong()};

/* ---------- Bàn tính ---------- */
let bk=-1,cau=null,chonBT=new Set,chuoi=0,loD=0;
const deMoi=()=>{const cu=cau&&cau.de;for(let i=0;i<12;i++){const k=bk<0?rd(B_.bt):B_.bt[bk];cau=k.sinh();if(cau.de!==cu)break}chonBT=new Set;loD=0;$('kq').innerHTML='';$('btXem').hidden=true;$('cham').hidden=cau.loai==='mot';$('cham').disabled=false;veBT()};
function veBT(){$('btKieu').innerHTML=['Trộn đủ loại',...B_.bt.map(x=>x.ten)].map((t,i)=>`<button class="btn" data-i="${i-1}" aria-pressed="${i-1===bk}">${t}</button>`).join('');$('de').innerHTML=M(cau.de);
 $('chonPT').innerHTML=cau.loai==='so'?`<label for="btSo" class="nhap">Đáp số <input id="btSo" inputmode="text" autocomplete="off" size="8"></label>`:cau.pa.map((t,i)=>`<button class="pt ${cau.loai==='mot'?'dai':''}" data-x="${i}" ${cau.loai==='chon'?`aria-pressed="${chonBT.has(i)}"`:''}>${M(t)}</button>`).join('')}
const dungBT=()=>{chuoi++;const k='t'+bai;nho[k]=(nho[k]||0)+1;luu();$('kq').innerHTML=`<b>Đúng.</b> ${M(cau.giai)}`;$('cham').disabled=true;$('btXem').hidden=true;$('chonPT').querySelectorAll('button,input').forEach(b=>b.disabled=true);ghiChuoi()},saiBT=m=>{chuoi=0;loD++;$('kq').innerHTML=m;$('btXem').hidden=false;ghiChuoi()},ghiChuoi=()=>{$('chuoi').textContent=(chuoi?`Đúng liên tiếp: ${chuoi}. `:'')+(nho['t'+bai]?`Đã đúng ${nho['t'+bai]} câu của bài này.`:'')};
$('btKieu').onclick=e=>{const i=e.target.dataset.i;if(i!==undefined){bk=+i;deMoi()}};
$('chonPT').onclick=e=>{const x=e.target.closest('[data-x]')?.dataset.x;if(x===undefined||$('cham').disabled)return;if(cau.loai==='mot'){if(+x===cau.dung){dungBT();$('chonPT').children[x].classList.add('dung')}else{$('chonPT').children[x].classList.add('hong');saiBT('<b>Chưa đúng.</b> Chọn lại, hoặc xem lời giải.')}return}chonBT.has(+x)?chonBT.delete(+x):chonBT.add(+x);veBT();$('chonPT').querySelector(`[data-x="${x}"]`).focus()};
$('chonPT').onkeydown=e=>{if(e.key==='Enter'&&e.target.id==='btSo')$('cham').click()};
$('cham').onclick=()=>{if(cau.loai==='so'){const v=$('btSo').value.trim().replace(/[−–]/g,'-').replace(/\s/g,'');if(!/^-?\d+$/.test(v)){$('kq').textContent='Nhập một số nguyên.';return}return+v===cau.dung?dungBT():saiBT('<b>Chưa đúng.</b> Tính lại, hoặc xem lời giải.')}
 const c=[...chonBT];if(!c.length){if(!cau.dung.length){return dungBT()}$('kq').textContent='Chưa chọn phần tử nào.';return}if(bang(c,cau.dung))return dungBT();const thua=c.filter(x=>!cau.dung.includes(x)).length,thieu=cau.dung.filter(x=>!c.includes(x)).length;saiBT('<b>Chưa đúng.</b> '+M(cau.loi?.(c)||(thua&&thieu?'Có chỗ thừa và có chỗ thiếu.':thua?'Các phần tử đúng đã có đủ, nhưng chọn thừa.':'Phần đã chọn đều đúng, nhưng còn thiếu.')))};
$('btXem').onclick=()=>{$('kq').innerHTML=`<b>Lời giải.</b> ${cau.loai==='so'?`Đáp số ${am(cau.dung)}. `:cau.loai==='mot'?`Đáp án: ${M(cau.pa[cau.dung])}. `:cau.dung.length?`Các lựa chọn đúng: ${cau.dung.map(i=>M(cau.pa[i])).join('; ')}. `:'Không có lựa chọn nào đúng. '}${M(cau.giai)}`;$('cham').disabled=true;$('btXem').hidden=true;$('chonPT').querySelectorAll('button,input').forEach(b=>b.disabled=true)};
$('moi').onclick=deMoi;

/* ---------- Lý thuyết ---------- */
let LT=B_.lt,lm=0,lc='dien',lf=[],la=0,lg=0,lo=[],lx=0;
/* gc: ghi chú ngoài phát biểu; td: cách nói tương đương */
const phu=m=>(m.td?`<p class="gap"><b>Viết thế này cũng đúng:</b> ${m.td.map(M).join('; ')}.</p>`:'')+(m.gc?`<p class="lead gap"><b>Ghi chú.</b> ${M(m.gc)}</p>`:'');
const lai=()=>{lf=[];la=0;lg=0;lx=0;lo=LT[lm].tr.map(t=>tron([t[0],...t.slice(1).map(x=>x[0])]))};
function veLT(foc){const m=LT[lm],het=lf.filter(x=>x!==undefined).length===m.tr.length,saiO=m.tr.map((t,i)=>lg&&lf[i]!==undefined&&lf[i]!==t[0]),xongL=het&&lg&&!saiO.some(Boolean);
 $('ltTien').textContent=`Bài ${bai}: điền đúng ${LT.filter(x=>lt[x.id]?.d).length}/${LT.length}, đang thuộc ${LT.filter(x=>thuoc(x.id)).length}/${LT.length}, đến hạn ôn ${LT.filter(denHan).length}.`;
 $('ltMuc').innerHTML=LT.map((x,i)=>`<button data-i="${i}" class="${thuoc(x.id)?'t2':lt[x.id]?.d?'t1':''}" ${i===lm?'aria-current="true"':''} aria-label="${x.ten}">${x.id}</button>`).join('');
 $('ltDien').setAttribute('aria-pressed',lc==='dien');$('ltTron').setAttribute('aria-pressed',lc==='tron');
 const dayP=(o)=>m.pb.map(p=>`<p>${M(p).replace(/\{(\d)\}/g,(_,i)=>o(+i))}</p>`).join('');let h=`<h3>${m.ten}</h3>`;
 if(lc==='dien'){
  h+=`<div class="pb gap">${dayP(i=>`<button class="tr ${lg&&lf[i]!==undefined?(saiO[i]?'hong':'dung'):''}" data-o="${i}" aria-pressed="${!xongL&&i===la}" aria-label="Chỗ trống ${i+1}${lf[i]?': '+lf[i]:''}">${lf[i]!==undefined?M(lf[i]):'…'}</button>`)}</div>`;
  if(lg)h+=m.tr.map((t,i)=>saiO[i]?`<p class="vi"><b>${M(lf[i])}:</b> ${M(t.slice(1).find(x=>x[0]===lf[i])[1])}</p>`:'').join('');
  h+=xongL?`<p class="gap"><b>Đúng cả.</b></p>${phu(m)}<div class="row gap"><button class="btn main" data-v="tron">Thử phát biểu trọn</button><button class="btn" data-v="sau">Mục sau</button></div>`:lg&&saiO.some(Boolean)?`<button class="btn main gap" data-v="sua">Sửa chỗ sai</button>`:`<div class="cc" role="group" aria-label="Chọn cho chỗ trống ${la+1}">${lo[la].map((x,j)=>`<button data-c="${j}">${M(x)}</button>`).join('')}</div><button class="btn main gap" data-v="cham" ${het?'':'disabled'}>Chấm</button>`;
 }else if(!lx)h+=`<p class="gap">Viết trọn phát biểu ra giấy, đủ giả thiết và kết luận. Viết xong mới mở.</p><button class="btn main gap" data-v="mo">Mở phát biểu</button>`;
 else h+=`<div class="pb gap" style="line-height:1.8">${dayP(i=>`<b>${M(m.tr[i][0])}</b>`)}</div>${phu(m)}<p class="gap">Bài của bạn có đủ các ý này không? Chỉ xét ý toán, không cần trùng từng chữ. Dòng ghi Hệ quả thì không bắt buộc.</p><div class="brm">${m.y.map((y,i)=>`<label for="y${i}"><input type="checkbox" id="y${i}"><span>${M(y)}</span></label>`).join('')}</div><button class="btn main gap" data-v="ghi">Ghi kết quả</button><p class="gap" id="ltKq" aria-live="polite"></p>`;
 $('ltThe').innerHTML=h;if(foc)$('ltThe').querySelector(foc)?.focus({preventScroll:true})}
$('ltMuc').onclick=e=>{const i=e.target.dataset.i;if(i){lm=+i;lai();veLT()}};
$('ltDien').onclick=()=>{lc='dien';lai();veLT()};$('ltTron').onclick=()=>{lc='tron';lai();veLT()};
$('ltThe').onclick=e=>{const b=e.target.closest('button');if(!b)return;const m=LT[lm],{o,c,v}=b.dataset;
 if(o!==undefined){if(lg)return;la=+o;veLT(`[data-o="${o}"]`)}
 else if(c!==undefined){lf[la]=lo[la][c];for(let k=1;k<=m.tr.length;k++){const j=(la+k)%m.tr.length;if(lf[j]===undefined){la=j;break}}veLT(m.tr.every((_,i)=>lf[i]!==undefined)?'[data-v=cham]':'.cc button')}
 else if(v==='cham'){lg=1;if(m.tr.every((t,i)=>lf[i]===t[0])){(lt[m.id]??={}).d=1;luu()}veLT('.btn')}
 else if(v==='sua'){m.tr.forEach((t,i)=>{if(lf[i]!==t[0])lf[i]=undefined});la=m.tr.findIndex((_,i)=>lf[i]===undefined);lg=0;veLT('.cc button')}
 else if(v==='tron'){lc='tron';lai();veLT('.btn')}
 else if(v==='sau'){lm=(lm+1)%LT.length;lc='dien';lai();veLT('.tr')}
 else if(v==='mo'){lx=1;veLT('input')}
 else if(v==='ghi'){const th=m.y.filter((y,i)=>!y.startsWith('Hệ quả')&&!$('y'+i).checked),s=lt[m.id]??={};s.b=th.length?0:Math.min((s.b||0)+1,4);s.h=Date.now()+HEN[s.b]*NGAY;if(th.length)s.d=0;luu();veLT();
  $('ltThe').querySelector('.brm')?.remove();$('ltThe').querySelector('[data-v=ghi]').remove();$('ltKq').innerHTML=(th.length?`<b>Còn thiếu:</b> ${M(th.join('; '))}. Quay lại điền khuyết mục này một lượt.`:`<b>Đủ ý.</b> Hẹn ôn lại sau ${HEN[s.b]} ngày.`)+`<br><button class="btn main gap" data-v="${th.length?'lai':'sau'}">${th.length?'Điền khuyết lại':'Mục sau'}</button>`;veOnHet()}
 else if(v==='lai'){lc='dien';lai();veLT('.tr')}};
/* Mục đến hạn của mọi bài */
const veOnHet=()=>{const ds=Object.entries(CTDS).flatMap(([n,b])=>b.lt.map((x,i)=>({n:+n,i,x}))).filter(({x})=>denHan(x));$('ltHan').innerHTML=ds.length?`<p><b>Đến hạn ôn ở mọi bài:</b></p><div class="ltm gap">${ds.slice(0,24).map(({n,i,x})=>`<button data-n="${n}" data-i="${i}">${x.id}</button>`).join('')}</div>`:'';$('ltHan').hidden=!ds.length};
$('ltHan').onclick=e=>{const{n,i}=e.target.dataset;if(n){const k=+i;if(+n!==bai)datBai(+n);lm=k;lc='tron';lai();veLT();history.replaceState(null,'','#ly-thuyet-'+n)}};

/* ---------- Phòng viết ---------- */
let vm=0;const veViet=()=>{const v=B_.viet[vm],p=x=>String(x).replace('.',',');$('vtChon').innerHTML=B_.viet.map((x,i)=>`<button class="btn" data-i="${i}" aria-pressed="${i===vm}">${xong['v'+bai+'.'+i]?'✓ ':''}${x.ten}</button>`).join('');$('vtDe').innerHTML=v.de.map(x=>`<p>${M(x)}</p>`).join('');
 $('mo').hidden=false;$('barem').hidden=true;$('ds').innerHTML=v.barem.map((b,i)=>`<label for="b${i}"><input type="checkbox" id="b${i}"><span>${M(b[1])} (${p(b[0])} điểm)</span></label>`).join('');$('vtGiai').innerHTML=v.giai.map(x=>`<p class="gap">${M(x)}</p>`).join('');
 const cong=()=>{const t=v.barem.reduce((s,b)=>s+b[0],0),d=v.barem.reduce((s,b,i)=>s+($('b'+i).checked?b[0]:0),0);$('diem').textContent=`Tự chấm: ${p(d)} / ${p(t)} điểm`;if(d===t&&!xong['v'+bai+'.'+vm]){xong['v'+bai+'.'+vm]=1;luu();$('vtChon').children[vm].prepend('✓ ')}};$('ds').onchange=cong;$('mo').onclick=()=>{$('barem').hidden=false;$('mo').hidden=true;cong()}};
$('vtChon').onclick=e=>{const i=e.target.dataset.i;if(i){vm=+i;veViet()}};

/* ---------- Thư viện ---------- */
const veSach=()=>{$('tvTen').textContent=`Thư viện: định nghĩa và định lý bài ${bai}`;$('tvChon').innerHTML=BAI.map(([n,t])=>`<button class="btn" data-n="${n}" aria-pressed="${n===bai}" aria-label="Bài ${n}: ${t}">${n}</button>`).join('');$('traCuu').innerHTML=B_.lt.map(m=>`<div class="the gap"><h3>${m.ten}</h3>${m.pb.map(p=>`<p class="gap">${M(p).replace(/\{(\d)\}/g,(_,i)=>`<b>${M(m.tr[+i][0])}</b>`)}</p>`).join('')}${phu(m)}</div>`).join('')};
$('tvChon').onclick=e=>{const n=e.target.dataset.n;if(n)location.hash='tra-cuu-'+n};

/* ---------- Đổi bài ---------- */
const TENP={xuong:'Xưởng','duong-di':'Đường đi','ban-tinh':'Bàn tính','ly-thuyet':'Lý thuyết','phong-viet':'Phòng viết'};
/* Tệp lời giải 140 bài tập; LGT là trang bắt đầu của từng bài */
const LG='https://khoinguyenmapu.github.io/CT-S---HCMUE-request/loi-giai-bai-tap.pdf',LGT=[2,5,9,13,16,19,21,26,29,33,36];
/* Tệp 110 bài bổ sung và 10 đề luyện thi; BST, BSG là trang đầu của đề bài và của lời giải từng bài, BSD là trang đầu của phần đề luyện thi */
const BS=LG.replace('loi-giai-bai-tap','bai-tap-bo-sung'),BST=[2,2,3,4,4,5,5,6,7,7,8],BSG=[13,14,16,17,19,20,21,23,25,26,28],BSD=9;
const veDau=()=>{document.querySelectorAll('[data-lg]').forEach(x=>{x.href=LG+'#page='+LGT[bai-1];x.textContent=`Lời giải các bài tập của bài ${bai} (PDF, trang ${LGT[bai-1]})`});document.querySelectorAll('[data-bs]').forEach(x=>{x.href=BS+'#page='+BST[bai-1];x.textContent=`10 bài bổ sung của bài ${bai} (PDF, trang ${BST[bai-1]}; lời giải trang ${BSG[bai-1]})`});document.querySelectorAll('[data-de]').forEach(x=>{x.href=BS+'#page='+BSD;x.textContent=`10 đề luyện thi 90 phút, có thang điểm (PDF, trang ${BSD})`});document.querySelectorAll('[data-thi]').forEach(x=>{x.href=LG.replace('loi-giai-bai-tap','loi-giai-de-thi');x.textContent='Lời giải 10 đề thi các năm (PDF)'});$('btPT').hidden=bai>7;$('chonBai').value=bai;document.querySelectorAll('[data-tb]').forEach(x=>x.textContent=`Bài ${bai}. ${BAI[bai-1][1]}`)};
function datBai(n){if(!CTDS[n])return;bai=n;B_=CTDS[n];nho.bai=n;luu();LT=B_.lt;lm=0;lc='dien';vm=0;bk=-1;chuoi=0;cau=null;veDau();veXuong();datDuong(0);deMoi();ghiChuoi();lai();veLT();veOnHet();veViet();veSach()}
$('chonBai').innerHTML=BAI.map(([n,t])=>`<option value="${n}">Bài ${n}. ${t}</option>`).join('');
$('chonBai').onchange=e=>{const n=+e.target.value,h=location.hash.slice(1).replace(/-\d+$/,'');if(TENP[h]||h==='tra-cuu')location.hash=h+'-'+n;else{datBai(n);location.hash='xuong-'+n}};
