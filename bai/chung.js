/* Dùng chung cho mọi phòng: lưu tiến độ, nhóm hữu hạn, hình vẽ, cách soạn câu hỏi */
const CTDS={};
const $=i=>document.getElementById(i),KEY='ctds-quest.b5';
let nho={};try{nho=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const luu=()=>{try{localStorage.setItem(KEY,JSON.stringify(nho))}catch{}};
const MAU=['#e6c26c','#86bfa2','#93b1de','#df8f96','#b39bd6','#bcc47c','#e6b0bf','#7dbcc2','#cfa77c','#b3b5bf','#f0dba4','#a9d2ba'];

/* Nhóm: phép thế lưu bằng mảng ảnh; (ab)(x)=a(b(x)) */
const hop=(a,b)=>b.map(x=>a[x]);
const ten=p=>{const s=[],d=new Set;p.forEach((_,i)=>{if(d.has(i)||p[i]===i)return;const c=[];let j=i;while(!d.has(j)){d.add(j);c.push(j+1);j=p[j]}s.push('('+c.join(' ')+')')});return s.join('')||'id'};
const sinh=(gs,n)=>{const e=[...Array(n).keys()],r=[e],k=new Set([e+'']);for(let i=0;i<r.length;i++)for(const g of gs){const x=hop(r[i],g);if(!k.has(x+'')){k.add(x+'');r.push(x)}}return r};
const tuPT=(ds,t)=>{const v=ds.map(x=>x+'');return{p:ds,ten:ds.map(t),nhan:ds.map(a=>ds.map(b=>v.indexOf(hop(a,b)+'')))}};
const S3=[[0,1,2],[1,0,2],[0,2,1],[2,1,0],[1,2,0],[2,0,1]];
const V4=[[0,1,2,3],[1,0,3,2],[2,3,0,1],[3,2,1,0]];
const G={
 S3:{k:'S₃',mt:'phép thế bậc 3',...tuPT(S3,ten)},
 D4:{k:'D₈',mt:'đối xứng hình vuông',...tuPT(sinh([[1,2,3,0],[0,3,2,1]],4),ten)},
 A4:{k:'A₄',mt:'phép thế chẵn bậc 4',...tuPT(sinh([[1,2,0,3],[1,0,3,2]],4),ten)},
 Q8:(()=>{const u=['1','−1','i','−i','j','−j','k','−k'],c=[[[0,1],[1,1],[2,1],[3,1]],[[1,1],[0,-1],[3,1],[2,-1]],[[2,1],[3,-1],[0,-1],[1,1]],[[3,1],[2,1],[1,-1],[0,-1]]];
  return{k:'Q₈',mt:'nhóm quaternion',ten:u,nhan:u.map((_,x)=>u.map((_,y)=>{const[z,d]=c[x>>1][y>>1],s=d*(x%2?-1:1)*(y%2?-1:1);return 2*z+(s<0?1:0)}))}})(),
 V4:{k:'V₄',mt:'nhóm Klein',...tuPT(V4,ten)},
 Z12:{k:'ℤ₁₂',mt:'nhóm cộng',cong:1,ten:[...Array(12).keys()].map(String),nhan:[...Array(12).keys()].map(a=>[...Array(12).keys()].map(b=>(a+b)%12))}
};
/* Hình của từng phần tử: đỉnh i sau phép thế nằm ở vị trí p(i) */
const VT={S3:[[32,9],[9,49],[55,49]],D4:[[11,11],[53,11],[53,53],[11,53]],V4:[[7,16],[57,16],[57,48],[7,48]],A4:[[32,8],[8,52],[56,52],[32,37]]};
const CANH={S3:'M32 9L9 49H55Z',D4:'M11 11H53V53H11Z',V4:'M7 16H57V48H7Z',A4:'M32 8L8 52H56ZM32 37L32 8M32 37L8 52M32 37L56 52'};
const cuc=(x,y,rr,do_)=>[x+rr*Math.sin(do_*Math.PI/180),y-rr*Math.cos(do_*Math.PI/180)];
function hinhPT(k,x){const g=G[k];let h='';
 if(VT[k]){h=`<path d="${CANH[k]}" class="nn"/>`+g.p[x].map((j,i)=>{const[a,b]=VT[k][j];return`<circle cx="${a}" cy="${b}" r="8" class="${i?'dt':'dd'}"/><text x="${a}" y="${b+4}" class="${i?'':'tr_'}">${i+1}</text>`}).join('')}
 else if(k==='Z12'){const[a,b]=cuc(32,32,19,x*30);h='<circle cx="32" cy="32" r="27" class="dt"/>'+[...Array(12).keys()].map(i=>{const p=cuc(32,32,27,i*30),q=cuc(32,32,i%3?23:20,i*30);return`<path d="M${p}L${q}" class="nn"/>`}).join('')+`<path d="M32 32L${a} ${b}" class="kim"/><circle cx="32" cy="32" r="3" class="dd"/>`}
 else{const am=x%2,t=x>>1;h=t?(()=>{const q=[[0,0],[-22,16],[24,10],[0,-26]],[u,v]=q[t],d=am?-1:1;return[1,2,3].map(i=>`<path d="M${32-q[i][0]} ${32-q[i][1]}L${32+q[i][0]} ${32+q[i][1]}" class="mo"/>`).join('')+`<path d="M32 32L${32+d*u} ${32+d*v}" class="kim" marker-end="url(#mt)"/>`})():am?'<circle cx="32" cy="32" r="14" class="dt"/>':'<circle cx="32" cy="32" r="14" class="dd"/>'}
 return`<svg viewBox="0 0 64 60" aria-hidden="true">${h}</svg>`}
const bao=(g,gs)=>{const s=new Set([0]),q=[0];while(q.length){const a=q.pop();for(const x of gs){const c=g.nhan[a][x];if(!s.has(c)){s.add(c);q.push(c)}}}return[...s].sort((a,b)=>a-b)};
const lop=(g,H,x,ph)=>H.map(h=>ph?g.nhan[h][x]:g.nhan[x][h]);
const chia=(g,H,ph)=>{const r=[],d=new Set;g.ten.forEach((_,x)=>{if(d.has(x))return;const l=lop(g,H,x,ph);l.forEach(y=>d.add(y));r.push(l)});return r};
const bang=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
const chuan=(g,H)=>g.ten.every((_,x)=>bang(lop(g,H,x),lop(g,H,x,1)));
const goi=(g,x,ph,H='H')=>g.cong?(x?`${g.ten[x]} + ${H}`:H):x?(ph?H+g.ten[x]:g.ten[x]+H):H;
/* ---- tiện ích ---- */
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),bcnn=(a,b)=>a/gcd(a,b)*b,mod=(a,n)=>((a%n)+n)%n,rd=a=>a[Math.random()*a.length|0],nn=(a,b)=>a+(Math.random()*(b-a+1)|0),day=n=>[...Array(n).keys()];
const tron=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const duoi=n=>String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]),mu=n=>String(n).replace(/[\d-]/g,d=>d==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]),am=n=>String(n).replace('-','−');
/* Ma trận viết (a b; c d) hiện thành hai hàng hai cột */
const M=t=>String(t).replace(/([e01])_([A-Z])/g,'$1<sub>$2</sub>').replace(/\(([^\s;()]+) ([^\s;()]+); ([^\s;()]+) ([^\s;()]+)\)/g,(_,a,b,c,d)=>`<span class="mtr"><span>${a}</span><span>${b}</span><span>${c}</span><span>${d}</span></span>`);
/* Trạm trên Đường đi: D đúng, S sai, T đúng mà còn thiếu */
const D=t=>({t,d:1}),S=(t,v,n='Sai.')=>({t,k:'hong',n,v}),T=(t,v,n='Đúng, nhưng còn thiếu.')=>({t,k:'thieu',n,v});
/* Câu ở Bàn tính. so: điền số; mot: chọn một (đáp án đúng viết đầu tiên); chon: chọn mọi phần tử đúng; kho: lấy câu lần lượt trong một danh sách */
const so=(de,dung,giai)=>({loai:'so',de,dung,giai});
const mot=(de,pa,giai,giu)=>{const ds=[...new Set(pa)],o=giu?[...ds].sort((a,b)=>giu.indexOf(a)-giu.indexOf(b)):tron(ds);return{loai:'mot',de,pa:o,dung:o.indexOf(pa[0]),giai}};
const chon=(de,pa,dung,giai,loi)=>({loai:'chon',de,pa,dung,giai,loi});
const kho=(ds,f)=>{let q=[];return()=>{if(!q.length)q=tron(ds);return f(q.pop())}};
const CK=['Có','Không'],DS=['Đúng','Sai'];
const tapH=(g,H)=>`{${H.map(h=>g.ten[h]).join(', ')}}`;
const capG=(g,x)=>{let k=1,y=x;while(y){y=g.nhan[y][x];k++}return k};
const nghich=(g,x)=>g.nhan[x].indexOf(0);
/* Bảng Cayley nhỏ in trong đề */
const bangNho=(ten,f,dau='*')=>`<table class="bn"><tr><th>${dau}</th>${ten.map(t=>`<th>${t}</th>`).join('')}</tr>${ten.map((t,i)=>`<tr><th>${t}</th>${ten.map((_,j)=>`<td>${ten[f(i,j)]}</td>`).join('')}</tr>`).join('')}</table>`;
/* Tính chất của phép toán trên {0, …, n−1} */
const tinhChat=(n,f)=>{const X=day(n),kh=X.every(a=>X.every(b=>X.every(c=>f(f(a,b),c)===f(a,f(b,c))))),gh=X.every(a=>X.every(b=>f(a,b)===f(b,a))),tr=X.filter(e=>X.every(x=>f(e,x)===x)),ph=X.filter(e=>X.every(x=>f(x,e)===x)),e=tr.find(x=>ph.includes(x));return{kh,gh,tr,ph,e,nd:e!==undefined&&X.every(x=>X.some(y=>f(x,y)===e&&f(y,x)===e))}};
