/* Bảo tàng: hiện vật nhóm và hiện vật vành. tc của nhóm = [Abel, xyclic, hữu hạn, mọi phần tử cấp hữu hạn]; 1 có, 0 không, chuỗi = tùy */
/* Tranh của từng hiện vật, khung 160 × 110 */
const L=(a,b,c,d,k='nn',m='')=>`<path d="M${a} ${b}L${c} ${d}" class="${k}"${m?' marker-end="url(#mt)"':''}/>`,Cc=(x,y,q,k='dd')=>`<circle cx="${x}" cy="${y}" r="${q}" class="${k}"/>`,Pp=(d,k='nn',m='')=>`<path d="${d}" class="${k}"${m?' marker-end="url(#mt)"':''}/>`,Tt=(x,y,t,k='')=>`<text x="${x}" y="${y}" class="${k}">${t}</text>`;
const anh=(a,b,c,d,t='')=>{const f=(x,y)=>`${58+36*x} ${84-36*y}`;return L(10,84,150,84,'mo')+L(58,104,58,6,'mo')+Pp(`M${f(0,0)}L${f(1,0)}L${f(1,1)}L${f(0,1)}Z`,'net')+Pp(`M${f(0,0)}L${f(a,c)}L${f(a+b,c+d)}L${f(b,d)}Z`,'to1')+Pp(`M${f(0,0)}L${f(a,c)}`,'kim',1)+Pp(`M${f(0,0)}L${f(b,d)}`,'kim2',1)+(t?Tt(122,103,t):'')};
const luoi=(x0,y0,n,m,q,k)=>day(n).map(i=>day(m).map(j=>Cc(x0+i*q,y0-j*q,2.6,k||'dd')).join('')).join('');
const da=(n,x,y,q,l=0)=>'M'+day(n).map(i=>cuc(x,y,q,l+i*360/n).join(' ')).join('L')+'Z';
const TRANH={
'ℤ':()=>L(4,72,156,72)+day(7).map(i=>Cc(14+i*22,72,4)+Tt(14+i*22,94,'−3 −2 −1 0 1 2 3'.split(' ')[i])).join('')+[3,4,5].map(i=>Pp(`M${14+i*22} 64Q${25+i*22} 36 ${34+i*22} 63`,'kim',1)).join(''),
'ℚ':()=>L(6,96,154,96)+day(9).flatMap(q=>day(3*(q+1)+1).filter(p=>gcd(p,q+1)===1).map(p=>L(12+45*p/(q+1),96,12+45*p/(q+1),96-82/(q+1),q?'nn':'kim'))).join(''),
'ℝ, ℂ':()=>L(10,92,152,92,'mo',1)+L(22,104,22,8,'mo',1)+L(22,92,98,72,'kim',1)+L(22,92,54,34,'kim2',1)+L(98,72,130,14,'net')+L(54,34,130,14,'net')+L(22,92,128,16,'nn',1),
'ℚ*, ℝ*, ℂ*':()=>L(8,58,152,58)+Cc(80,58,7,'dt')+Tt(80,82,'0')+Pp('M104 48Q80 14 56 47','kim',1)+Cc(104,58,4)+Cc(56,58,4)+Tt(104,80,'a')+Tt(56,80,'−a'),
'ℝ⁺':()=>L(8,92,152,92,'mo',1)+L(66,104,66,6,'mo',1)+Pp('M12 87Q74 82 96 52T128 8','kim')+Cc(66,78,3.5)+Tt(54,76,'1')+Tt(136,24,'2ˣ'),
'{±1}':()=>Cc(44,56,17,'to2')+Cc(116,56,17,'to1')+Tt(44,61,'1','lon')+Tt(116,61,'−1','lon')+Pp('M58 40Q80 20 101 39','nn',1)+Pp('M102 73Q80 93 59 74','nn',1),
'ℤₙ':()=>Cc(80,55,44,'dt')+day(12).map(i=>{const[a,b]=cuc(80,55,34,i*30);return Tt(a,b+4,i)}).join('')+Pp(`M80 55L${cuc(80,55,22,150).join(' ')}`,'kim',1)+Cc(80,55,3),
'Uₙ':()=>L(14,55,146,55,'mo')+L(80,4,80,106,'mo')+Cc(80,55,44,'vo')+Pp(da(5,80,55,44,90),'to1')+day(5).map(i=>Cc(...cuc(80,55,44,90+i*72),4.5)).join('')+Tt(134,50,'1'),
'U':()=>Cc(80,55,28,'vo')+day(11).flatMap(q=>day(q+1).filter(p=>gcd(p,q+1)===1).map(p=>{const g=90+360*p/(q+1);return`<path d="M${cuc(80,55,28,g).join(' ')}L${cuc(80,55,28+22/Math.sqrt(q+1),g).join(' ')}" class="${q?'nn':'kim'}"/>`})).join(''),
'H':()=>L(14,55,146,55,'mo')+L(80,4,80,106,'mo')+Cc(80,55,42,'vo')+L(80,55,122,55)+L(80,55,...cuc(80,55,42,35),'kim')+Pp('M98 55A18 18 0 0 0 91 41','kim2',1)+Cc(...cuc(80,55,42,35),4.5)+Tt(118,24,'z'),
'ℤ[i]':()=>luoi(14,98,7,5,22)+L(36,76,58,76,'kim',1)+L(36,76,36,54,'kim2',1)+Tt(52,92,'1')+Tt(26,60,'i')+L(36,76,99,33,'nn',1),
'ℚ[√2]∖{0}':()=>L(8,72,152,72,'mo')+L(52,106,52,4,'mo')+Cc(52,72,6,'dt')+L(57,72,86,72,'kim',1)+L(52,67,52,26,'kim2',1)+Tt(82,90,'1')+Tt(34,30,'√2')+Cc(121,29,4.5)+L(121,29,121,72,'net')+L(121,29,52,29,'net')+Tt(122,18,'a + b√2'),
'𝓜ₙ(ℝ)':()=>[22,94].map((x,k)=>Pp(`M${x+5} 24H${x}V86H${x+5}M${x+39} 24H${x+44}V86H${x+39}`)+day(9).map(i=>`<rect x="${x+5+(i%3)*12}" y="${30+(i/3|0)*18}" width="10" height="14" rx="2" class="${(i+k)%2?'to1':'to2'}"/>`).join('')).join('')+Tt(80,61,'+','lon'),
'GLₙ(ℝ)':()=>anh(1.35,.5,.3,1.2),
'SLₙ(ℝ)':()=>anh(1.25,.5,.4,.96,'S = 1'),
'(a −b; b a)':()=>anh(1.15,-.65,.65,1.15),
'(cos −sin; sin cos)':()=>anh(.866,-.5,.5,.866)+Pp('M104 84A46 46 0 0 0 97 60','nn',1),
'(1 a; 0 1)':()=>anh(1,.95,0,1),
'(a b; 0 c)':()=>anh(1.7,.5,0,.7),
'(a a; a a)':()=>L(10,84,150,84,'mo')+L(58,104,58,6,'mo')+Pp('M58 84H94V48H58Z','net')+L(58,84,126,16,'kim')+Cc(58,84,3)+Cc(126,16,3)+Tt(132,58,'bẹp'),
'S₃':()=>Pp('M80 12L32 92H128Z','to1')+L(80,4,80,104,'net')+L(24,96,112,47,'net')+L(136,96,48,47,'net')+[[80,12],[32,92],[128,92]].map(([a,b],i)=>Cc(a,b,9,i?'dt':'dd')+Tt(a,b+4,i+1,i?'':'tr_')).join(''),
'Sₙ':()=>[2,0,1,4,3].map((j,i)=>Pp(`M${24+i*28} 20C${24+i*28} 60 ${24+j*28} 50 ${24+j*28} 90`,i%2?'kim2':'kim')+Cc(24+i*28,20,5)+Cc(24+i*28,90,5)).join(''),
'A₄':()=>L(80,2,80,108,'net')+L(28,74,136,70,'net')+Pp('M80 14L28 74L88 98Z','to1')+Pp('M80 14L136 70L88 98Z','to2')+Pp('M62 9A19 6 0 1 0 98 9','nn',1)+[[80,14],[28,74],[88,98],[136,70]].map(([a,b])=>Cc(a,b,5)).join(''),
'V₄':()=>`<rect x="30" y="28" width="100" height="54" rx="2" class="to2"/>`+L(80,8,80,102,'net')+L(12,55,148,55,'net')+[[30,28],[130,28],[130,82],[30,82]].map(([a,b],i)=>Cc(a,b,8,i?'dt':'dd')+Tt(a,b+4,i+1,i?'':'tr_')).join(''),
'D₈':()=>`<rect x="47" y="22" width="66" height="66" rx="2" class="to1"/>`+L(80,4,80,106,'net')+L(28,55,132,55,'net')+L(36,11,124,99,'net')+L(124,11,36,99,'net')+Pp('M80 41A14 14 0 1 1 66 55','kim',1),
'Q₈':()=>['i','j','k'].map((t,i)=>{const[a,b]=cuc(80,60,40,i*120);return Cc(a,b,13,i===1?'to2':'to1')+Tt(a,b+5,t,'lon')}).join('')+day(3).map(i=>`<path d="M${cuc(80,60,40,i*120+26).join(' ')}A40 40 0 0 1 ${cuc(80,60,40,i*120+92).join(' ')}" class="nn" marker-end="url(#mt)"/>`).join('')+Tt(80,66,'ij = k'),
'S(X)':()=>`<ellipse cx="80" cy="55" rx="68" ry="46" class="vo"/>`+[[46,40],[74,28],[108,42],[60,76],[98,78]].map(([a,b])=>Cc(a,b,5)).join('')+Pp('M50 34Q58 24 67 27','kim',1)+Pp('M80 26Q98 24 105 35','kim',1)+Pp('M102 46Q74 58 52 44','kim',1)+Pp('M66 72Q80 64 92 73','kim2',1)+Pp('M92 83Q78 92 66 81','kim2',1),
'a + b + 1':()=>L(4,62,156,62)+day(7).map(i=>Cc(14+i*22,62,i===2?8:4,i===2?'to1':'dd')+Tt(14+i*22,86,'−3 −2 −1 0 1 2 3'.split(' ')[i])).join('')+Tt(58,40,'đơn vị'),
'a · t · b':()=>Cc(80,58,36,'vo')+day(8).map(i=>Cc(...cuc(80,58,36,i*45),i===3?8:4.5,i===3?'to1':'dd')).join('')+Pp('M86 14A45 45 0 0 1 119 82','kim',1)+Tt(80,14,'e')+Tt(130,98,'t⁻¹'),
'b · a':()=>Tt(38,32,'a','lon')+Tt(122,32,'b','lon')+L(46,40,112,76,'kim',1)+L(114,40,48,76,'kim2',1)+Tt(38,94,'b','lon')+Tt(122,94,'a','lon'),
'(ac, ad + b)':()=>L(8,82,152,82,'mo',1)+L(48,106,48,4,'mo',1)+L(24,106,122,8,'net')+L(12,78,150,22,'kim')+Cc(48,63.400,4)+Tt(36,60,'b')+Tt(98,14,'y = x')+Tt(126,52,'ax + b'),
'A × B':()=>`<rect x="38" y="42" width="110" height="20" rx="10" class="to2"/><rect x="60" y="8" width="20" height="76" rx="10" class="to1"/>`+luoi(48,74,5,3,22)+Tt(93,103,'A','lon')+Tt(20,56,'B','lon'),
'ℤ × ℤ':()=>luoi(14,98,7,5,22)+L(58,54,80,54,'kim',1)+L(58,54,58,32,'kim2',1)+`<rect x="62" y="60" width="42" height="16" fill="var(--panel)"/><rect x="14" y="34" width="40" height="16" fill="var(--panel)"/>`+Tt(83,72,'(1, 0)')+Tt(34,46,'(0, 1)'),
'G/A':()=>day(4).map(i=>`<rect x="${8+i*20}" y="12" width="18" height="86" rx="4" fill="${MAU[i]}" stroke="none"/>`+day(4).map(j=>Cc(17+i*20,25+j*20,3,'d0')).join('')).join('')+L(94,55,114,55,'nn',1)+day(4).map(i=>`<circle cx="136" cy="${20+i*24}" r="9" fill="${MAU[i]}" class="vien"/>`).join(''),
'ℚ/ℤ':()=>L(12,92,72,92)+Cc(12,92,5)+Cc(72,92,5,'dt')+Tt(12,78,'0')+Tt(72,78,'1')+Pp('M42 82Q48 40 74 36','nn',1)+Cc(112,46,32,'vo')+day(6).flatMap(q=>day(q+1).filter(p=>gcd(p,q+1)===1).map(p=>Cc(...cuc(112,46,32,360*p/(q+1)),q?2.6:5,q?'dd':'to1'))).join(''),
'GLₙ/SLₙ':()=>[2,1,.5,-1].map((t,i)=>Pp(`M${20+16} ${14+i*25}H118L${102} ${30+i*25}H20Z`,i===1?'to1':'to2')+Tt(136,27+i*25,String(t).replace('-','−').replace('.',','))).join(''),
'Aut(G)':()=>Pp(da(5,42,55,32),'to2')+Pp('M'+[0,2,4,1,3].map(i=>cuc(120,55,32,i*72).join(' ')).join('L')+'Z','to1')+day(5).map(i=>Cc(...cuc(42,55,32,i*72),4)+Cc(...cuc(120,55,32,i*72),4)).join('')+L(76,55,86,55,'nn',1),
'Hom(G, H)':()=>`<ellipse cx="38" cy="55" rx="28" ry="46" class="vo"/><ellipse cx="124" cy="55" rx="28" ry="46" class="vo"/>`+[[24,1],[44,1],[66,2],[86,2]].map(([y,j])=>Cc(38,y,4.500)+L(44,y,116,j*32+7,j>1?'kim2':'kim',1)).join('')+Cc(124,39,4.500)+Cc(124,71,4.500)+Cc(124,20,4.500)+Tt(80,104,'φ')};
const TC=['Abel','xyclic','hữu hạn','mọi phần tử có cấp hữu hạn'];
const GIAN={so:'Nhóm số',mt:'Nhóm ma trận',pt:'Phép thế và đối xứng',la:'Phép toán lạ',du:'Dựng từ nhóm khác'};
const BT=[
{g:'so',k:'ℤ',t:'Số nguyên',p:'(ℤ, +)',e:'0',n:'−a',tc:[1,1,0,0],o:'Ví dụ 2.3, 4.7, Ghi chú 4.17',v:'Mọi nhóm con đều có dạng mℤ. Mọi nhóm xyclic vô hạn đều đẳng cấu với ℤ.',b:'Nhóm xyclic thì hữu hạn.'},
{g:'so',k:'ℚ',t:'Số hữu tỉ, cộng',p:'(ℚ, +)',e:'0',n:'−a',tc:[1,0,0,0],o:'Ví dụ 2.3, Bài 4.9, 4.15, 7.19',v:'Nhóm con sinh bởi hữu hạn phần tử thì xyclic, nhưng cả ℚ thì không.',b:'Mọi nhóm con sinh bởi một tập hữu hạn đều xyclic thì cả nhóm xyclic.'},
{g:'so',k:'ℝ, ℂ',t:'Số thực, số phức, cộng',p:'(ℝ, +) và (ℂ, +)',e:'0',n:'−a',tc:[1,0,0,0],o:'Ví dụ 2.3, 7.2',v:'(ℝ, +) đẳng cấu với (ℝ⁺, ·) nhưng không đẳng cấu với (ℝ*, ·).'},
{g:'so',k:'ℚ*, ℝ*, ℂ*',t:'Số khác 0, nhân',p:'phép nhân số',e:'1',n:'1/a',tc:[1,0,0,0],o:'Ví dụ 2.3, 5.7, Bài 4.3, 4.9',v:'Trong ℝ*, −1 có cấp 2 còn 2 có cấp vô hạn.'},
{g:'so',k:'ℝ⁺',t:'Số thực dương, nhân',p:'(ℝ⁺, ·)',e:'1',n:'1/a',tc:[1,0,0,0],o:'Ví dụ 5.7, Bài 7.16, 7.17',v:'Đẳng cấu với (ℝ, +) qua x ↦ 2ˣ. Có chỉ số 2 trong ℝ*.'},
{g:'so',k:'{±1}',t:'Nhóm hai phần tử',p:'{−1, 1} với phép nhân',e:'1',n:'chính nó',tc:[1,1,1,1],o:'Bài 2.1, 7.18',v:'Đẳng cấu với GLₙ(ℝ)/{A | det A > 0}.'},
{g:'so',k:'ℤₙ',t:'Lớp đồng dư, cộng',p:'k̄ + s̄ là lớp của k + s (hình: n = 12)',e:'0̄',n:'lớp của −k',tc:[1,1,1,1],o:'Bài 2.4, Ví dụ 6.8, Bài 7.13',v:'Mọi nhóm xyclic cấp n đều đẳng cấu với ℤₙ. Chính là nhóm thương ℤ/nℤ.',x:'Z12'},
{g:'so',k:'Uₙ',t:'Căn bậc n của 1',p:'{z ∈ ℂ | zⁿ = 1}, phép nhân (hình: n = 5)',e:'1',n:'z̄',tc:[1,1,1,1],o:'Bài 2.1, Ví dụ 4.12',v:'Sinh bởi cos(2π/n) + i sin(2π/n). Đẳng cấu với ℤₙ.'},
{g:'so',k:'U',t:'Mọi căn của 1',p:'{z ∈ ℂ | có n ∈ ℕ* để zⁿ = 1}, phép nhân',e:'1',n:'z̄',tc:[1,0,0,1],o:'Bài 2.1, 4.3, 7.17',v:'Đẳng cấu với ℚ/ℤ.',b:'Nhóm vô hạn thì có phần tử cấp vô hạn.'},
{g:'so',k:'H',t:'Đường tròn đơn vị',p:'{z ∈ ℂ | |z| = 1}, phép nhân',e:'1',n:'z̄',tc:[1,0,0,0],o:'Bài 2.1, 5.5, 7.17',v:'Lớp ghép trong ℂ* là các đường tròn tâm O. Đẳng cấu với ℝ/ℤ và với nhóm ma trận quay.'},
{g:'so',k:'ℤ[i]',t:'Số nguyên Gauss, cộng',p:'{a + bi | a, b ∈ ℤ}, phép cộng',e:'0',n:'−a − bi',tc:[1,0,0,0],o:'Bài 2.2, 7.16',v:'Đẳng cấu với ℤ × ℤ.'},
{g:'so',k:'ℚ[√2]∖{0}',t:'Nhân trong ℚ[√2]',p:'{a + b√2 ≠ 0 | a, b ∈ ℚ}, phép nhân',e:'1',n:'(a − b√2)/(a² − 2b²)',tc:[1,0,0,0],o:'Bài 2.1, 7.2',v:'Nghịch đảo có nghĩa vì a² − 2b² ≠ 0, do √2 vô tỉ.'},
{g:'mt',k:'𝓜ₙ(ℝ)',t:'Ma trận vuông, cộng',p:'phép cộng ma trận',e:'ma trận 0',n:'−A',tc:[1,0,0,0],o:'Ví dụ 2.3',v:'Là nhóm với phép cộng. Với phép nhân chỉ là vị nhóm.'},
{g:'mt',k:'GLₙ(ℝ)',t:'Nhóm tuyến tính tổng quát, n ≥ 2',p:'ma trận khả nghịch, phép nhân',e:'Iₙ',n:'A⁻¹',tc:[0,0,0,0],o:'Ví dụ 2.3, 2.8, 5.2, Bài 4.2',v:'Không Abel với n ≥ 2.',b:'Tích hai phần tử cấp hữu hạn thì có cấp hữu hạn (Bài 4.2: cấp 4 nhân cấp 3 ra cấp vô hạn).'},
{g:'mt',k:'SLₙ(ℝ)',t:'Nhóm tuyến tính đặc biệt, n ≥ 2',p:'{A | det A = 1}, phép nhân',e:'Iₙ',n:'A⁻¹',tc:[0,0,0,0],o:'Bài 2.5, Ví dụ 3.9, 6.2, 7.17',v:'Là hạt nhân của det, nên chuẩn tắc trong GLₙ(ℝ).'},
{g:'mt',k:'(a −b; b a)',t:'ℂ* viết bằng ma trận',p:'a, b ∈ ℝ, a² + b² ≠ 0, phép nhân',e:'I₂',n:'(a b; −b a) chia cho a² + b²',tc:[1,0,0,0],o:'Ví dụ 3.9, 7.2',v:'Đẳng cấu với ℂ* qua a + bi.',b:'Nhóm ma trận cấp 2 thì không giao hoán.'},
{g:'mt',k:'(cos −sin; sin cos)',t:'Ma trận quay',p:'α ∈ ℝ, phép nhân',e:'I₂ (α = 0)',n:'quay góc −α',tc:[1,0,0,0],o:'Bài 2.6(5), 4.9',v:'Nhân hai ma trận là cộng hai góc. Đẳng cấu với H.'},
{g:'mt',k:'(1 a; 0 1)',t:'ℝ giấu trong ma trận',p:'a ∈ ℝ, phép nhân',e:'I₂ (a = 0)',n:'(1 −a; 0 1)',tc:[1,0,0,0],o:'Bài 2.6(4), Ví dụ 4.7',v:'Nhân hai ma trận là cộng hai số a. Đẳng cấu với (ℝ, +).'},
{g:'mt',k:'(a b; 0 c)',t:'Tam giác trên khả nghịch',p:'a, b, c ∈ ℝ, ac ≠ 0, phép nhân',e:'I₂',n:'(1/a −b/ac; 0 1/c)',tc:[0,0,0,0],o:'Bài 2.6(3), 6.2(3)',v:'Là nhóm con của GL₂(ℝ) nhưng không chuẩn tắc.'},
{g:'mt',k:'(a a; a a)',t:'Nhóm toàn ma trận suy biến',p:'a ∈ ℝ, a ≠ 0, phép nhân',e:'a = 1/2',n:'ứng với 1/(4a)',tc:[1,0,0,0],o:'Bài 2.6(6), 3.3, 7.16',v:'Đẳng cấu với ℝ* qua a ↦ 2a. Không là nhóm con của GL₂(ℝ).',b:'Nhóm nhân ma trận phải có đơn vị là ma trận đơn vị.'},
{g:'pt',k:'S₃',t:'Phép thế bậc 3',p:'hợp thành ánh xạ',e:'id',n:'ánh xạ ngược',tc:[0,0,1,1],o:'Ví dụ 1.4, 5.2, 6.2',v:'Nhóm không Abel có cấp nhỏ nhất.',b:'Mọi nhóm con đều chuẩn tắc.',x:'S3'},
{g:'pt',k:'Sₙ',t:'Nhóm hoán vị bậc n, n ≥ 3',p:'hợp thành ánh xạ',e:'id',n:'ánh xạ ngược',tc:[0,0,1,1],o:'Ví dụ 2.3, Bài 3.7, 4.4, 6.1',v:'Có n! phần tử. Vòng xích độ dài k có cấp k.'},
{g:'pt',k:'A₄',t:'Phép thế chẵn bậc 4',p:'hợp thành ánh xạ',e:'id',n:'ánh xạ ngược',tc:[0,0,1,1],o:'Bài 2.9, 3.6',v:'Có 12 phần tử.',b:'d là ước của |G| thì G có nhóm con cấp d: ở đây không có nhóm con cấp 6.',x:'A4'},
{g:'pt',k:'V₄',t:'Nhóm V₄ (nhóm Klein)',p:'{id, (1 2)(3 4), (1 3)(2 4), (1 4)(2 3)}',e:'id',n:'chính nó',tc:[1,0,1,1],o:'Bài 3.8, 2.14',v:'Mọi phần tử khác id có cấp 2. Đẳng cấu với ℤ₂ × ℤ₂.',b:'Nhóm Abel hữu hạn thì xyclic.',x:'V4'},
{g:'pt',k:'D₈',t:'Đối xứng của hình vuông',p:'hợp thành phép biến hình',e:'phép đồng nhất',n:'phép biến hình ngược',tc:[0,0,1,1],o:'Nhóm nhị diện D₈',v:'4 phép quay và 4 phép đối xứng trục.',b:'A ⊲ B và B ⊲ G thì A ⊲ G.',x:'D4'},
{g:'pt',k:'Q₈',t:'Nhóm quaternion',p:'{±1, ±i, ±j, ±k}, i² = j² = k² = ijk = −1',e:'1',n:'i⁻¹ = −i, …',tc:[0,0,1,1],o:'Nhóm quaternion Q₈',v:'Có đúng một phần tử cấp 2 là −1.',b:'Mọi nhóm con đều chuẩn tắc thì nhóm Abel.',x:'Q8'},
{g:'pt',k:'S(X)',t:'Song ánh từ X vào X',p:'hợp thành ánh xạ',e:'id',n:'ánh xạ ngược',tc:['khi X có không quá 2 phần tử','khi X có không quá 2 phần tử','khi X hữu hạn','khi X hữu hạn'],o:'Bài 3.9',v:'Sₙ là trường hợp X = {1, …, n}.'},
{g:'la',k:'a + b + 1',t:'ℤ với phép cộng lệch',p:'(ℤ, *), a * b = a + b + 1',e:'−1',n:'−2 − a',tc:[1,1,0,0],o:'Bài 2.3(2), 7.14',v:'Đẳng cấu với (ℤ, +) qua a ↦ a + 1.',b:'Nhóm trên tập ℤ thì đơn vị phải là 0.'},
{g:'la',k:'a · t · b',t:'Nhóm bị dời đơn vị',p:'(G, *), a * b = a·t·b, t cố định',e:'t⁻¹',n:'t⁻¹a⁻¹t⁻¹',tc:['khi G Abel','khi G xyclic','khi G hữu hạn','khi G có tính chất đó'],o:'Bài 2.11',v:'Đẳng cấu với G qua a ↦ a·t.'},
{g:'la',k:'b · a',t:'Phép nhân đảo thứ tự',p:'(G, *), a * b = b·a',e:'e',n:'a⁻¹',tc:['khi G Abel','khi G xyclic','khi G hữu hạn','khi G có tính chất đó'],o:'Bài 2.12, 7.15',v:'Đẳng cấu với G qua g ↦ g⁻¹.'},
{g:'la',k:'(ac, ad + b)',t:'Các hàm bậc nhất trên ℝ',p:'cặp (a, b), a ≠ 0, ứng với x ↦ ax + b',e:'(1, 0)',n:'(1/a, −b/a)',tc:[0,0,0,0],o:'Nhóm các hàm bậc nhất x ↦ ax + b, a ≠ 0',v:'Lấy phép này trước hay sau cho kết quả khác nhau, nên không Abel.'},
{g:'du',k:'A × B',t:'Tích trực tiếp',p:'nhân từng thành phần',e:'(e_A, e_B)',n:'(a⁻¹, b⁻¹)',tc:['khi A và B Abel','tùy A, B','khi A và B hữu hạn','khi A và B có tính chất đó'],o:'Bài 2.10, 4.8, 4.14',v:'A, B xyclic hữu hạn cấp m, n thì A × B xyclic khi và chỉ khi m, n nguyên tố cùng nhau.'},
{g:'du',k:'ℤ × ℤ',t:'Lưới điểm nguyên',p:'cộng từng tọa độ',e:'(0, 0)',n:'(−a, −b)',tc:[1,0,0,0],o:'Bài 2.3(3), 4.9(4), 7.19',v:'Không đẳng cấu với ℤ.',b:'Tích trực tiếp hai nhóm xyclic thì xyclic.'},
{g:'du',k:'G/A',t:'Nhóm thương, A ⊲ G',p:'gA · hA = ghA',e:'A',n:'g⁻¹A',tc:['chắc chắn khi G Abel','chắc chắn khi G xyclic','chắc chắn khi G hữu hạn','tùy G, A'],o:'Định lý 6.7, Ghi chú 6.9',v:'Cần A chuẩn tắc thì quy tắc nhân mới là phép toán hai ngôi.'},
{g:'du',k:'ℚ/ℤ',t:'Hữu tỉ chỉ nhớ phần lẻ',p:'cộng các lớp r + ℤ',e:'ℤ',n:'−r + ℤ',tc:[1,0,0,1],o:'Bài 5.6, 6.9, 6.10, 7.17',v:'Với mỗi n có đúng một nhóm con cấp n. Đẳng cấu với U.',b:'Mọi phần tử có cấp hữu hạn thì nhóm hữu hạn.'},
{g:'du',k:'GLₙ/SLₙ',t:'Ma trận chỉ nhớ định thức',p:'nhân các lớp A·SLₙ(ℝ)',e:'SLₙ(ℝ)',n:'A⁻¹·SLₙ(ℝ)',tc:[1,0,0,0],o:'Ví dụ 6.8, 7.17',v:'Đẳng cấu với ℝ* qua det.',b:'G không Abel thì G/A không Abel.'},
{g:'du',k:'Aut(G)',t:'Các tự đẳng cấu của G',p:'hợp thành ánh xạ',e:'id',n:'ánh xạ ngược',tc:['tùy G','tùy G','chắc chắn khi G hữu hạn','tùy G'],o:'Bài 7.10, 7.11',v:'Các tự đẳng cấu trong g ↦ aga⁻¹ tạo thành nhóm con Int(G).'},
{g:'du',k:'Hom(G, H)',t:'Các đồng cấu, G và H Abel',p:'(φ + ψ)(g) = φ(g) + ψ(g)',e:'đồng cấu tầm thường',n:'−φ',tc:[1,'tùy G, H','tùy G, H','tùy G, H'],o:'Bài 7.9',v:'Cần H Abel thì φ + ψ mới là đồng cấu.'}];
const SN=[
{k:'(ℕ, +)',o:'Ví dụ 1.2, 1.7',h:2,v:'Có đơn vị 0, nhưng 1 không có phần tử đối trong ℕ.'},
{k:'(2ℤ, −)',o:'Bài 1.1(2)',h:0,v:'(0 − 0) − 2 = −2, còn 0 − (0 − 2) = 2.'},
{k:'(ℝ, (a + b)/2)',o:'Bài 1.1(5)',h:0,v:'Với 0, 0, 4: tính trái trước ra 2, tính phải trước ra 1.'},
{k:'(ℕ, min)',o:'Bài 1.1(6)',h:1,v:'Kết hợp, nhưng đơn vị e phải thỏa e ≥ a với mọi a ∈ ℕ.'},
{k:'(ℚ, a * b = a)',o:'Bài 1.1(7)',h:1,v:'Mọi phần tử là trung hòa phải, nhưng không có trung hòa trái.'},
{k:'([0, 1], a + b − ab)',o:'Bài 1.1(8)',h:2,v:'Đơn vị là 0. Với b bất kỳ, 1 * b = 1 nên 1 không có nghịch đảo.'},
{k:'{(a b; 0 0)}, nhân',o:'Ví dụ 1.7',h:1,v:'Có vô số đơn vị trái (1 m; 0 0) nhưng không có đơn vị phải.'},
{k:'(𝓜ₙ(ℝ), ·)',o:'Ví dụ 2.3',h:2,v:'Đơn vị là Iₙ, nhưng ma trận suy biến không khả nghịch.'},
{k:'(ℝ, a³b³)',o:'Bài 2.3(1)',h:0,v:'(2 * 1) * 1 = 8 * 1 = 512, còn 2 * (1 * 1) = 2 * 1 = 8.'},
{k:'ℤ × ℤ*, (ac + bd, bd)',o:'Bài 2.3(4)',h:0,v:'Với (1,1), (0,1), (0,1): tính trái trước ra (1,1), tính phải trước ra (2,1).'},
{k:'(ℕ*, ·)',o:'Bài 2.13',h:2,v:'Có luật giản ước trái và phải mà vẫn không là nhóm: 2 không có nghịch đảo.'},
{k:'End(G), G ≠ {e}',o:'Bài 7.10',h:2,v:'Đơn vị là id, nhưng đồng cấu tầm thường không có ánh xạ ngược.'}];
const TD=['Kết hợp','Đơn vị','Nghịch đảo'];
/* ---------- Gian vành và trường ---------- */
const VTC=['giao hoán','có đơn vị','miền nguyên','trường','hữu hạn'];
const VGIAN={so:'Vành số',mt:'Vành ma trận',du:'Dựng từ vành khác'};
const oMau=(x0,y0,n,m,q,f)=>day(n).map(i=>day(m).map(j=>`<rect x="${x0+i*q}" y="${y0+j*q}" width="${q-1.5}" height="${q-1.5}" fill="${MAU[f(i,j)%12]}"/>`).join('')).join('');
const TRANHV={
z:()=>L(4,66,156,66)+day(7).map(i=>(i%3?Cc(14+i*22,66,4):`<rect x="${6+i*22}" y="58" width="16" height="16" class="to1"/>`)+Tt(14+i*22,94,'−3 −2 −1 0 1 2 3'.split(' ')[i])).join('')+Pp('M14 52Q47 14 77 51','kim',1)+Pp('M80 52Q113 14 143 51','kim',1),
nz:()=>L(4,66,156,66)+day(7).map(i=>Cc(14+i*22,66,i%2?6:4,i%2?'to1':'mo')+Tt(14+i*22,94,'−3 −2 −1 0 1 2 3'.split(' ')[i])).join('')+Tt(102,44,'1 ?'),
qrc:()=>`<ellipse cx="80" cy="55" rx="74" ry="50" class="to2"/><ellipse cx="66" cy="60" rx="52" ry="35" class="to1"/><ellipse cx="50" cy="65" rx="28" ry="20" class="vo" style="fill:var(--panel)"/>`+Tt(50,71,'ℚ','lon')+Tt(98,66,'ℝ','lon')+Tt(134,48,'ℂ','lon'),
zn:()=>oMau(33,8,5,5,19,(i,j)=>i*j%5)+day(5).map(i=>day(5).map(j=>`<text x="${42+i*19}" y="${22+j*19}" style="font-size:12px;fill:#2a1418">${i*j%5}</text>`).join('')).join(''),
zi:()=>luoi(14,99,7,5,22,'mo')+L(80,55,102,55,'kim',1)+L(80,55,80,33,'kim2',1)+L(80,55,58,55,'kim',1)+L(80,55,80,77,'kim2',1)+Tt(116,60,'1')+Tt(92,28,'i'),
zi2:()=>day(7).map(i=>day(3).map(j=>Cc(14+i*22,86-j*31,3)).join('')).join('')+L(80,86,102,86,'kim',1)+L(80,86,80,55,'kim2',1)+Tt(104,104,'1')+`<rect x="88" y="62" width="28" height="17" fill="var(--panel)"/>`+Tt(102,75,'i√2'),
z2:()=>L(6,70,154,70)+day(9).flatMap(b=>day(15).map(a=>(a-7)+(b-4)*Math.SQRT2)).filter(x=>Math.abs(x)<1.6).map(x=>L(80+44*x,62,80+44*x,78,'mo')).join('')+Cc(80,70,4.5)+Cc(124,70,4.5)+Cc(142.200,70,4.5,'to1')+Tt(80,98,'0')+Tt(122,98,'1')+Tt(144,56,'√2'),
q2:()=>Pp('M44 96V24H116V96Z')+L(44,96,116,24,'kim')+Tt(80,109,'1')+Tt(132,64,'1')+Tt(70,52,'√2','lon'),
qp:()=>L(52,55,108,55)+Tt(80,44,'a','lon')+Tt(80,80,'b','lon')+Cc(80,74,17,'vo')+Tt(134,79,'p ∤ b'),
qi:()=>luoi(14,99,13,9,11,'mo')+luoi(14,99,7,5,22)+L(80,55,91,44,'kim')+Cc(91,44,4.5,'to1')+`<rect x="97" y="24" width="54" height="18" fill="var(--panel)"/>`+Tt(124,38,'½ + ½i'),
q4:()=>['1','⁴√2','√2','⁴√8'].map((t,i)=>`<rect x="14" y="${10+i*24}" width="${60+i*12}" height="17" rx="2" class="${i===3?'to1':'to2'}"/>`+Tt(140,24+i*24,t)).join(''),
m:()=>anh(1.3,.4,.3,1.2),mc:()=>anh(.9,-.6,.6,.9),mch:()=>anh(1.9,0,0,.6),m2:()=>anh(.95,.45,.9,.95),mb:()=>anh(1.1,.5,.5,1.1),mt:()=>anh(1.05,.95,0,1.05),m3:()=>anh(.95,-.4,.8,.95),bep:()=>TRANH['(a a; a a)'](),
m0:()=>L(10,84,150,84,'mo')+Pp('M58 84H94V48H58Z','net')+L(58,84,134,84,'kim')+Pp('M76 44V72','kim2',1)+Cc(58,84,3)+Tt(124,40,'ép xuống'),
la:()=>L(18,28,142,28)+L(18,84,142,84)+[0,1].map(i=>Cc(52+i*56,28,5)+Cc(52+i*56,84,5)+Tt(52+i*56,16,i)+Tt(52+i*56,105,i)).join('')+L(52,28,105,79,'kim',1)+L(108,28,55,79,'kim2',1),
rs:()=>TRANH['A × B']().replace('>A<','>R<').replace('>B<','>S<'),
g2:()=>day(7).map(i=>day(5).map(j=>`<circle cx="${14+i*22}" cy="${11+j*22}" r="7.5" fill="${MAU[(i%2)+2*(j%2)]}"/>`).join('')).join(''),
g3:()=>day(7).map(i=>day(5).map(j=>`<circle cx="${14+i*22}" cy="${11+j*22}" r="7.5" fill="${MAU[(i%3)+3*(j%3)]}"/>`).join('')).join(''),
ra:()=>TRANH['G/A'](),
fr:()=>luoi(14,99,7,5,22,'mo')+L(14,88,146,22,'kim')+L(47,108,113,2,'kim2')+[[36,77],[80,55],[124,33]].map(([a,b])=>Cc(a,b,4)).join('')+Tt(138,46,'r/s'),
tam:()=>`<ellipse cx="80" cy="55" rx="70" ry="47" class="vo"/><ellipse cx="80" cy="55" rx="30" ry="21" class="to1"/>`+Tt(80,61,'C(R)')+Tt(130,40,'R','lon')};
/* tc theo thứ tự VTC. e đơn vị, u các phần tử khả nghịch, i iđêan */
const VB=[
{g:'so',h:'z',k:'ℤ',t:'Số nguyên',p:'cộng, nhân thường',e:'1',u:'±1',i:'đúng các nℤ, đều là iđêan chính',tc:[1,1,1,0,0],o:'Ví dụ 8.4, 9.13, 11.3, 11.14',v:'Trường các thương là ℚ. ℤ/nℤ là ℤₙ.',b:'Mọi miền nguyên đều là trường.'},
{g:'so',h:'nz',k:'nℤ, n ≥ 2',t:'Bội của n',p:'cộng, nhân thường',e:'không có',u:'không xét',i:'ví dụ (nk)ℤ với k ≥ 2',tc:[1,0,0,0,0],o:'Ví dụ 8.4, 8.9, Bài 10.6',v:'Không đẳng cấu với ℤ vì không có đơn vị. Không có ước của 0 nhưng vẫn không là miền nguyên.',b:'Vành giao hoán không có ước của 0 thì là miền nguyên.'},
{g:'so',h:'qrc',k:'ℚ, ℝ, ℂ',t:'Ba trường quen thuộc',p:'cộng, nhân thường',e:'1',u:'mọi số khác 0',i:'chỉ có {0} và cả trường',tc:[1,1,1,1,0],o:'Ví dụ 8.4, 11.3, Bài 11.3',v:'ℚ chỉ có một trường con là chính nó.'},
{g:'so',h:'zn',k:'ℤₙ, n ≥ 2',t:'Vành các lớp đồng dư',p:'cộng, nhân lớp (hình: bảng nhân của ℤ₅)',e:'1̄',u:'các k̄ với ƯCLN(k, n) = 1',i:'⟨d̄⟩ với d là ước của n',tc:[1,1,'khi n nguyên tố','khi n nguyên tố',1],o:'Bài 8.4, 9.3, 11.6, 11.7, 11.8',v:'n nguyên tố, ℤₙ là miền nguyên, ℤₙ là trường: ba điều tương đương.',x:'8'},
{g:'so',h:'zi',k:'ℤ[i]',t:'Số nguyên Gauss',p:'{a + bi | a, b ∈ ℤ}',e:'1',u:'±1, ±i',i:'ví dụ ⟨2⟩ = {2a + 2bi}',tc:[1,1,1,0,0],o:'Ví dụ 8.12, Bài 8.11, 9.7–9.10, 9.13',v:'Trường các thương là ℚ[i].',x:'9'},
{g:'so',h:'zi2',k:'ℤ[i√2]',t:'Lưới chữ nhật',p:'{a + bi√2 | a, b ∈ ℤ}',e:'1',u:'±1',i:'ví dụ ⟨2⟩',tc:[1,1,1,0,0],o:'Bài 8.2, 10.4',v:'Đẳng cấu với vành các ma trận (a b; −2b a), a, b ∈ ℤ.'},
{g:'so',h:'z2',k:'ℤ[√2]',t:'Dày đặc trên trục số',p:'{a + b√2 | a, b ∈ ℤ}',e:'1',u:'vô số, ví dụ 1 + √2 vì (1 + √2)(√2 − 1) = 1',i:'ví dụ ⟨√2⟩',tc:[1,1,1,0,0],o:'Bài 11.15',v:'Trường các thương là ℚ[√2].',b:'Vành con của ℝ có vô số phần tử khả nghịch thì là trường.'},
{g:'so',h:'q2',k:'ℚ[√2]',t:'Thêm √2 vào ℚ',p:'{a + b√2 | a, b ∈ ℚ}',e:'1',u:'mọi phần tử khác 0, (a + b√2)⁻¹ = (a − b√2)/(a² − 2b²)',i:'chỉ có {0} và cả trường',tc:[1,1,1,1,0],o:'Bài 8.2, 10.6, 10.7, 11.1, 11.2',v:'Chỉ có hai trường con là ℚ và chính nó. Không đẳng cấu với ℚ[√3].'},
{g:'so',h:'qp',k:'ℚₚ',t:'Mẫu không chia hết cho p',p:'các phân số a/b với p nguyên tố, p ∤ b',e:'1',u:'các a/b với p ∤ a và p ∤ b',i:'ví dụ ⟨p⟩ gồm các a/b với p | a',tc:[1,1,1,0,0],o:'Bài 8.10, 9.1(6)',v:'Vành con của ℚ, không là iđêan của ℚ. Trường các thương là ℚ.'},
{g:'so',h:'qi',k:'ℚ[i]',t:'Số phức hữu tỉ',p:'{a + bi | a, b ∈ ℚ}',e:'1',u:'mọi phần tử khác 0',i:'chỉ có {0} và cả trường',tc:[1,1,1,1,0],o:'Bài 11.15',v:'Là trường các thương của ℤ[i].'},
{g:'so',h:'q4',k:'ℚ[⁴√2]',t:'Bốn thành phần',p:'{a + b⁴√2 + c√2 + d⁴√8 | a, b, c, d ∈ ℚ}',e:'1',u:'mọi phần tử khác 0',i:'chỉ có {0} và cả trường',tc:[1,1,1,1,0],o:'Bài 11.1(2)',v:'Phải có hạng tử ⁴√8 = ⁴√2·√2 thì tập mới ổn định với phép nhân.'},
{g:'mt',h:'m',k:'𝓜ₙ(ℝ)',t:'Ma trận vuông, n ≥ 2',p:'cộng, nhân ma trận',e:'Iₙ',u:'GLₙ(ℝ)',i:'chỉ có {0} và cả vành, nhưng có iđêan trái, iđêan phải khác',tc:[0,1,0,0,0],o:'Ví dụ 8.4, 9.4, Bài 8.11, 9.12',v:'Là vành đơn.',b:'Vành chỉ có hai iđêan thì là trường.'},
{g:'mt',h:'mc',k:'(a −b; b a)',t:'ℂ viết bằng ma trận',p:'a, b ∈ ℝ',e:'I₂',u:'mọi ma trận khác 0',i:'chỉ có {0} và cả trường',tc:[1,1,1,1,0],o:'Ví dụ 8.12, 10.3, Ghi chú 10.11',v:'(a −b; b a) ↦ a + bi là đẳng cấu. Số i ứng với (0 −1; 1 0).'},
{g:'mt',h:'mch',k:'(a 0; 0 b)',t:'Ma trận chéo',p:'a, b ∈ ℝ',e:'I₂',u:'khi a ≠ 0 và b ≠ 0',i:'ví dụ các (a 0; 0 0)',tc:[1,1,0,0,0],o:'Ví dụ 8.12, 11.3, Bài 10.4',v:'(1 0; 0 0)·(0 0; 0 1) = 0. Đẳng cấu với ℝ × ℝ.'},
{g:'mt',h:'m2',k:'(a b; 2b a)',t:'ℚ[√2] viết bằng ma trận',p:'a, b ∈ ℚ',e:'I₂',u:'mọi ma trận khác 0',i:'chỉ có {0} và cả trường',tc:[1,1,1,1,0],o:'Bài 8.3(1), 10.3(5), 10.4',v:'Định thức a² − 2b² khác 0 vì √2 vô tỉ.'},
{g:'mt',h:'mb',k:'(a b; b a)',t:'Ma trận đối xứng đặc biệt',p:'a, b ∈ ℚ',e:'I₂',u:'khi a ≠ ±b',i:'ví dụ các (a a; a a)',tc:[1,1,0,0,0],o:'Bài 8.3(2), 9.2, 10.3(3)',v:'(1 1; 1 1)·(1 −1; −1 1) = 0. (a b; b a) ↦ a + b là đồng cấu vành.'},
{g:'mt',h:'mt',k:'(a b; 0 a)',t:'Có phần tử lũy linh',p:'a, b ∈ ℝ',e:'I₂',u:'khi a ≠ 0',i:'ví dụ các (0 b; 0 0)',tc:[1,1,0,0,0],o:'Bài 8.3(3)',v:'(0 1; 0 0)² = 0.'},
{g:'mt',h:'m3',k:'(a b; −2b a)',t:'ℤ[i√2] viết bằng ma trận',p:'a, b ∈ ℤ',e:'I₂',u:'±I₂',i:'ví dụ ⟨2I₂⟩',tc:[1,1,1,0,0],o:'Bài 8.3(4), 10.4, 11.15',v:'Định thức a² + 2b² chỉ bằng 0 khi ma trận bằng 0.'},
{g:'mt',h:'bep',k:'(a a; a a)',t:'Trường toàn ma trận suy biến',p:'a ∈ ℚ',e:'ứng với a = 1/2',u:'mọi ma trận khác 0',i:'chỉ có {0} và cả trường',tc:[1,1,1,1,0],o:'Bài 8.3(6), 9.2, 10.4',v:'Đẳng cấu với ℚ, ma trận ứng với a ↦ 2a.',b:'Vành con có đơn vị thì phải dùng chung đơn vị với vành lớn.'},
{g:'mt',h:'m0',k:'(a b; 0 0)',t:'Chỉ có đơn vị trái',p:'a, b ∈ ℝ',e:'không có, dù (1 m; 0 0) đều là đơn vị trái',u:'không xét',i:'là iđêan phải của 𝓜₂(ℝ)',tc:[0,0,0,0,0],o:'Ví dụ 1.7, 9.4',v:'Không là iđêan trái của 𝓜₂(ℝ).'},
{g:'du',h:'la',k:'(R, ⊕, ∘)',t:'Đổi chỗ 0 và 1',p:'x ⊕ y = x + y − 1, x ∘ y = x + y − xy, R có đơn vị',e:'0 (còn phần tử 0 của vành này là 1)',u:'các x với 1 − x khả nghịch trong R',i:'các 1 − A với A là iđêan của R',tc:['khi R giao hoán',1,'khi R là miền nguyên','khi R là trường','khi R hữu hạn'],o:'Bài 8.5, 10.5',v:'Đẳng cấu với R qua x ↦ 1 − x.'},
{g:'du',h:'rs',k:'R × S',t:'Tích trực tiếp, R và S khác {0}',p:'cộng, nhân từng thành phần',e:'(1, 1) khi R và S có đơn vị',u:'các (r, s) với r, s khả nghịch',i:'ví dụ {(r, 0)}',tc:['khi R và S giao hoán','khi R và S có đơn vị',0,0,'khi R và S hữu hạn'],o:'Bài 8.6, 10.6',v:'(r, 0)(0, s) = (0, 0) nên không bao giờ là miền nguyên.',b:'Tích của hai trường là trường.'},
{g:'du',h:'g2',k:'ℤ[i]/⟨2⟩',t:'Bốn lớp, có phần tử lũy linh',p:'nhân các lớp z + ⟨2⟩',e:'1 + ⟨2⟩',u:'các lớp của 1 và i',i:'{0}, ⟨1 + i⟩, cả vành',tc:[1,1,0,0,1],o:'Bài 9.10, 11.10',v:'(1 + i)² = 2i thuộc ⟨2⟩.',b:'Vành thương của một miền nguyên là miền nguyên.',x:'9'},
{g:'du',h:'g3',k:'ℤ[i]/⟨3⟩',t:'Trường có 9 phần tử',p:'nhân các lớp z + ⟨3⟩',e:'1 + ⟨3⟩',u:'cả 8 lớp khác 0',i:'chỉ có {0} và cả trường',tc:[1,1,1,1,1],o:'Bài 9.10, 11.10',v:'Miền nguyên hữu hạn nên là trường.',b:'Trường hữu hạn thì phải có số phần tử là số nguyên tố.',x:'9'},
{g:'du',h:'ra',k:'R/A',t:'Vành thương, A ⊲ R',p:'(r + A)(s + A) = rs + A',e:'1 + A khi R có đơn vị',u:'tùy R, A',i:'tùy R, A',tc:['chắc chắn khi R giao hoán','chắc chắn khi R có đơn vị','khi A nguyên tố (R giao hoán, có đơn vị)','khi A tối đại (R giao hoán, có đơn vị)','chắc chắn khi R hữu hạn'],o:'Định lý 9.14, Bài 11.12, 11.13',v:'Cần A là iđêan thì quy tắc nhân mới là phép toán hai ngôi.'},
{g:'du',h:'fr',k:'Các r/s, s ≠ 0',t:'Trường các thương của miền nguyên R',p:'(r, s) ~ (x, y) khi ry = xs',e:'1/1',u:'các r/s với r ≠ 0',i:'chỉ có {0} và cả trường',tc:[1,1,1,1,'khi R hữu hạn'],o:'Định lý 11.13, Bài 11.14–11.16',v:'Mỗi phần tử là một lớp các cặp, vẽ ra là một đường thẳng qua gốc.',x:'11'},
{g:'du',h:'tam',k:'C(R)',t:'Tâm của vành',p:'{a ∈ R | ar = ra với mọi r ∈ R}',e:'1 khi R có đơn vị',u:'tùy R',i:'tùy R',tc:[1,'chắc chắn khi R có đơn vị','tùy R','tùy R','chắc chắn khi R hữu hạn'],o:'Bài 8.8',v:'Là vành con của R, nói chung không là iđêan: tâm của 𝓜₂(ℝ) gồm các (a 0; 0 a).'}];
/* Suýt là iđêan: h = 0 không là vành con, 1 chỉ là vành con, 2 chỉ là iđêan một phía */
const VSN=[
{k:'ℤ trong ℚ',o:'Ví dụ 8.9',h:1,v:'2 ∈ ℤ nhưng (1/4)·2 = 1/2 ∉ ℤ.'},
{k:'{a + ai} trong ℤ[i]',o:'Bài 9.1(2)',h:0,v:'(1 + i)² = 2i không có dạng a + ai.'},
{k:'{2a + bi} trong ℤ[i]',o:'Bài 9.1(3)',h:0,v:'i·i = −1 có phần thực lẻ.'},
{k:'ℤ trong ℤ[i]',o:'Bài 9.1(1)',h:1,v:'i·1 = i ∉ ℤ.'},
{k:'3ℤ trong ℂ',o:'Bài 9.1(5)',h:1,v:'(1/2)·3 = 3/2 ∉ 3ℤ.'},
{k:'{(0 a; 0 b)} trong 𝓜₂(ℝ)',o:'Ví dụ 9.4',h:2,v:'Là iđêan trái. Nhân bên phải thì hỏng: (0 1; 0 0)·(0 0; 1 0) = (1 0; 0 0).'},
{k:'{(a b; 0 0)} trong 𝓜₂(ℝ)',o:'Ví dụ 9.4',h:2,v:'Là iđêan phải. Nhân bên trái thì hỏng: (0 0; 1 0)·(1 0; 0 0) = (0 0; 1 0).'},
{k:'{(a a; a a), a ∈ ℚ} trong 𝓜₂(ℝ)',o:'Bài 9.2(1)',h:1,v:'(1 0; 0 0)·(1 1; 1 1) = (1 1; 0 0), còn (1 1; 1 1)·(1 0; 0 0) = (1 0; 1 0): hỏng cả hút trái lẫn hút phải.'},
{k:'GLₙ(ℝ) trong 𝓜ₙ(ℝ)',o:'Bài 8.11',h:0,v:'Iₙ − Iₙ = 0 không khả nghịch.'},
{k:'ℚₚ trong ℚ',o:'Bài 9.1(6)',h:1,v:'Chứa 1 mà khác ℚ nên không là iđêan (Mệnh đề 9.5).'},
{k:'{(a 0; 0 a), a ∈ ℝ} trong 𝓜₂(ℝ)',o:'Bài 8.8',h:1,v:'Đây là tâm của 𝓜₂(ℝ). (1 0; 0 0)·(1 0; 0 1) ra ngoài tập.'},
{k:'2ℤ ∪ 3ℤ trong ℤ',o:'Mục 9',h:0,v:'3 − 2 = 1 không thuộc tập.'}];
/* ---------- Máy chung cho hai khu ---------- */
const KHU={n:{ten:'Bảo tàng nhóm',lead:'Các nhóm được dựng trong ví dụ và bài tập, dùng chung cho bài 1 đến bài 7. Với nhóm ma trận, hình vẽ cho thấy ma trận biến hình vuông nét đứt thành hình nào. Chạm một hiện vật để xem.',ds:BT,tc:TC,gian:GIAN,sn:SN,td:TD,snT:'Suýt là nhóm',snL:'Xét lần lượt kết hợp, đơn vị, nghịch đảo. Tiên đề nào hỏng đầu tiên?',mot:'nhóm',nut:'Hỏng ở đâu?',hinh:x=>TRANH[x.k]},
v:{ten:'Bảo tàng vành và trường',lead:'Các vành trong ví dụ và bài tập, dùng chung cho bài 8 đến bài 11. Miền nguyên ở đây là vành giao hoán, có đơn vị khác 0, không có ước của 0.',ds:VB,tc:VTC,gian:VGIAN,sn:VSN,td:['Không là vành con','Chỉ là vành con','Chỉ là iđêan trái hoặc phải'],snT:'Suýt là iđêan',snL:'Mỗi tập này dừng ở nấc nào trên đường thành iđêan?',mot:'vành',nut:'Dừng ở đâu?',hinh:x=>TRANHV[x.h]}};
let kh_='n',K=KHU.n,bm=null,sm=null,sc={},dq=null;
const ve2=x=>`<svg viewBox="0 0 160 110" aria-hidden="true">${K.hinh(x)?.()??''}</svg>`;
const opt=(a,t)=>`<option value="">${t}</option>`+a.map(([v,x])=>`<option value="${v}">${x}</option>`).join('');
const nhanTC=x=>x.tc.map((v,i)=>typeof v==='string'?`<span>${K.tc[i]}: ${v}</span>`:`<span class="c${v}">${v?'':kh_==='v'&&(i===2||i===3)?'không là ':'không '}${v?K.tc[i]:kh_==='n'&&i===3?'phải '+K.tc[i]:kh_==='v'&&i===1?'có đơn vị':K.tc[i]}</span>`).join('');
const datKhu=k=>{kh_=k;K=KHU[k];bm=null;sm=null;sc={};dq=null;$('btTen').textContent=K.ten;$('btLead').textContent=K.lead;$('snTen').textContent=K.snT;$('snLead').textContent=K.snL;document.querySelectorAll('[data-khu]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.khu===k));$('btLoai').innerHTML=opt(Object.entries(K.gian),'Tất cả');$('btCo').innerHTML=$('btKo').innerHTML=opt(K.tc.map((x,i)=>[i,x]),'Bất kỳ');$('doThoi').hidden=true;$('doKq').textContent='';$('doDe').textContent=`tìm nhanh một ${K.mot} làm phản ví dụ.`;veBTg();veSN()};
function veBTg(foc){const l=$('btLoai').value,c=$('btCo').value,k=$('btKo').value,ds=K.ds.map((x,i)=>({x,i})).filter(({x})=>(!l||x.g===l)&&(c===''||x.tc[c]===1)&&(k===''||x.tc[k]===0));
 $('btDem').textContent=ds.length?`${ds.length} hiện vật.`:'Không có hiện vật nào. Có thể hai tính chất này kéo theo nhau: thử nghĩ xem vì sao.';
 $('btDs').innerHTML=ds.map(({x,i})=>`<button class="kh" data-i="${i}" aria-expanded="${bm===i}">${ve2(x)}<b>${M(x.k)}</b><span>${x.t}</span></button>`+(bm===i?`<div class="the ct"><div class="to">${ve2(x)}</div><div><h3>${x.t}</h3><p><b>${M(x.k)}</b> ${M(x.p)}</p><p>Đơn vị: ${M(x.e)}. ${kh_==='n'?`Nghịch đảo: ${M(x.n)}.`:`Khả nghịch: ${M(x.u)}.</p><p>Iđêan: ${M(x.i)}.`}</p><div class="tg">${nhanTC(x)}</div><p>${M(x.v)}</p>${x.b?`<p><b>Bác bỏ:</b> "${x.b}"</p>`:''}<p class="lead">Gặp ở: ${x.o}.</p>${x.x?`<button class="btn main gap" data-x="${x.x}">Mở trong Xưởng</button>`:''}</div></div>`:'')).join('');
 if(foc!==undefined)$('btDs').querySelector(`[data-i="${foc}"]`)?.focus({preventScroll:true})}
$('btKhu').onclick=e=>{const k=e.target.dataset.khu;if(k)datKhu(k)};
$('btLoai').onchange=$('btCo').onchange=$('btKo').onchange=()=>{bm=null;veBTg()};
$('btDs').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x){if(kh_==='n'){moNhom=b.dataset.x;location.hash='xuong-5'}else location.hash='xuong-'+b.dataset.x;return}
 const i=+b.dataset.i;if(dq){const x=K.ds[i],[c,k]=dq,a=x.tc[c],z=x.tc[k];
  if(typeof a==='string'||typeof z==='string')$('doKq').innerHTML=`<b>${M(x.k)}</b> còn tùy trường hợp. Hãy chọn một ${K.mot} cụ thể.`;
  else if(a&&!z){$('doKq').innerHTML=`<b>Đúng, ${M(x.k)}.</b> ${M(x.v)}`;dq=null;$('doThoi').hidden=true;$('doDe').textContent='xong. Ra câu khác nhé.'}
  else $('doKq').innerHTML=`<b>Chưa được, ${M(x.k)}</b> ${!a?`không có tính chất "${K.tc[c]}"`:`lại có tính chất "${K.tc[k]}"`}.`;$('doDe').scrollIntoView({block:'center'});return}
 bm=bm===i?null:i;veBTg(i)};
$('doMoi').onclick=()=>{const q=[];K.tc.forEach((_,c)=>K.tc.forEach((_,k)=>{if(c!==k&&K.ds.some(x=>x.tc[c]===1&&x.tc[k]===0))q.push([c,k])}));let n;do n=rd(q);while(dq&&q.length>1&&n+''===dq+'');dq=n;$('doThoi').hidden=false;bm=null;for(const i of['btLoai','btCo','btKo'])$(i).value='';veBTg();$('doKq').textContent='';$('doDe').textContent=`Chạm một ${K.mot} có tính chất "${K.tc[n[0]]}" mà không có tính chất "${K.tc[n[1]]}".`};
$('doThoi').onclick=()=>{dq=null;$('doThoi').hidden=true;$('doKq').textContent='';$('doDe').textContent=`tìm nhanh một ${K.mot} làm phản ví dụ.`};
function veSN(foc){$('snDs').innerHTML=K.sn.map((x,i)=>`<button class="kh" data-i="${i}" aria-expanded="${sm===i}"><b>${M(x.k)}</b><span>${sc[i]===x.h?(kh_==='n'?'Hỏng: '+K.td[x.h].toLowerCase():K.td[x.h]):K.nut}</span></button>`+(sm===i?`<div class="the ct"><div class="row">${K.td.map((t,j)=>`<button class="btn" data-h="${j}" aria-pressed="${sc[i]===j}">${t}</button>`).join('')}</div>${sc[i]===undefined?'':sc[i]===x.h?`<p><b>Đúng.</b> ${M(x.v)}</p><p class="lead">Gặp ở: ${x.o}.</p>`:`<p><b>Chưa đúng.</b> ${kh_==='n'?(sc[i]<x.h?`${K.td[sc[i]]} vẫn thỏa. Xét tiên đề sau.`:'Có tiên đề hỏng sớm hơn.'):sc[i]<x.h?'Tập này lên được nấc cao hơn.':'Tập này hỏng sớm hơn.'}</p>`}</div>`:'')).join('');if(foc)$('snDs').querySelector(foc)?.focus({preventScroll:true})}
$('snDs').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.h!==undefined){sc[sm]=+b.dataset.h;veSN(`[data-h="${b.dataset.h}"]`)}else{const i=+b.dataset.i;sm=sm===i?null:i;veSN(`[data-i="${i}"]`)}};
datKhu('n');
