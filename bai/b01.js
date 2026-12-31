/* Bài 1. Phép toán hai ngôi */
CTDS[1]=(()=>{
const PT4=sinh([[1,2,3,0],[1,0,2,3]],4);
const KHO1=[
['Phép cộng trên tập các số nguyên lẻ 2ℤ + 1.',1,'Tổng hai số lẻ là số chẵn, ví dụ 1 + 1 = 2.'],
['Phép trừ trên ℕ.',1,'1 − 2 = −1 không thuộc ℕ.'],
['Phép trừ trên 2ℤ.',0,'Hiệu hai số chẵn là số chẵn.'],
['Phép nhân trên ℤ[√2] = {a + b√2 | a, b ∈ ℤ}.',0,'(a + b√2)(c + d√2) = (ac + 2bd) + (ad + bc)√2 vẫn thuộc ℤ[√2].'],
['Phép chia trên ℚ.',1,'Không chia được cho 0.'],
['Phép chia trên ℚ*.',0,'Thương hai số hữu tỉ khác 0 là số hữu tỉ khác 0.'],
['a * b = min{a, b} trên ℕ.',0,'min{a, b} là a hoặc b, đều thuộc ℕ.'],
['a * b = a + b − ab trên đoạn [0, 1].',0,'1 − (a + b − ab) = (1 − a)(1 − b) ∈ [0, 1].'],
['Phép cộng trên GLₙ(ℝ).',1,'Iₙ + (−Iₙ) = 0 không khả nghịch.'],
['Phép nhân trên SLₙ(ℝ).',0,'det(AB) = det A · det B = 1.'],
['Phép nhân trên tập các ma trận cấp n (n ≥ 1) có định thức bằng 2.',1,'det(AB) = 2 · 2 = 4.'],
['Phép cộng trên tập các ma trận vuông có dòng cuối bằng 0.',0,'Tổng hai dòng 0 là dòng 0.'],
['Hợp thành ánh xạ trên tập các ánh xạ từ M vào M.',0,'Hợp thành của hai ánh xạ M → M là ánh xạ M → M.']];
const KHO2=[
['a * b = a − b trên 2ℤ',[3],'(0 − 0) − 2 ≠ 0 − (0 − 2). a − 0 = a nên 0 là trung hòa phải, nhưng 0 − a ≠ a.'],
['a * b = (a + b)/2 trên ℝ',[1],'Không kết hợp: (0 * 0) * 4 = 2, còn 0 * (0 * 4) = 1. e * x = x buộc e = x, không có một e chung cho mọi x.'],
['a * b = min{a, b} trên ℕ',[0,1],'Trung hòa e phải thỏa e ≥ x với mọi x ∈ ℕ, không có số nào như vậy.'],
['a * b = a trên ℚ',[0,3],'(a * b) * c = a = a * (b * c). Mọi phần tử đều là trung hòa phải; e * x = e nên không có trung hòa trái.'],
['a * b = a + b − ab trên [0, 1]',[0,1,2,3],'1 − a * b = (1 − a)(1 − b) nên phép toán giống phép nhân của các số 1 − a. Trung hòa là 0.'],
['a * b = ab trên ℤ[√2]',[0,1,2,3],'Phép nhân số thực, trung hòa là 1.'],
['Phép nhân trên M = {(a b; 0 0) | a, b ∈ ℝ}',[0,2],'Mỗi (1 m; 0 0) là một trung hòa trái, nhưng không có trung hòa phải.'],
['Phép chia trên ℚ*',[3],'(1 : 1) : 2 = 1/2, còn 1 : (1 : 2) = 2. x : 1 = x nên 1 là trung hòa phải.'],
['Hợp thành trên S₃',[0,2,3],'(1 2)(2 3) = (1 2 3), còn (2 3)(1 2) = (1 3 2).'],
['a * b = |a − b| trên ℕ',[1,2,3],'|x − 0| = |0 − x| = x nên 0 là trung hòa. Không kết hợp: ||1 − 2| − 3| = 2, còn |1 − |2 − 3|| = 0.']];
const TC4=['kết hợp','giao hoán','có trung hòa trái','có trung hòa phải'];
const bangNN=()=>{const n=3,x=day(9).map(()=>nn(0,2));return(a,b)=>x[a*n+b]};
return{
dn:[['Định nghĩa 1.1','Phép toán hai ngôi trên tập X khác rỗng là một ánh xạ X × X → X. Ảnh của (x, y) viết là x * y.'],['Định nghĩa 1.5','Phép toán kết hợp nếu (x * y) * z = x * (y * z) với mọi x, y, z ∈ X; giao hoán nếu x * y = y * x với mọi x, y ∈ X.'],['Định nghĩa 1.6','e là trung hòa trái nếu e * x = x, trung hòa phải nếu x * e = x với mọi x ∈ X; trung hòa nếu có cả hai.'],['Định nghĩa 1.9','x khả đối xứng nếu có x′ ∈ X với x * x′ = x′ * x = e.']],
dnGhi:'Trong bảng Cayley, ô ở dòng x, cột y ghi x * y (Ghi chú 1.3).',
xuong:{kieu:'bang3',ten:'Xưởng bảng Cayley',lead:'Đây là một phép toán trên ba phần tử a, b, c. Chạm vào một ô để đổi kết quả. Bốn ngọn đèn báo tính chất, kèm một phản ví dụ khi tính chất hỏng.',nv:[
 {id:'a',t:'Dựng một phép toán giao hoán, kết hợp mà không có trung hòa trái, cũng không có trung hòa phải (Bài 1.2).',kl:'Đúng. Ví dụ đơn giản nhất: mọi tích đều bằng a.'},
 {id:'b',t:'Dựng một phép toán kết hợp, có trung hòa trái, không có trung hòa phải (Bài 1.2).',kl:'Đúng. x * y = y là một ví dụ: mọi phần tử đều là trung hòa trái.'},
 {id:'c',t:'Dựng một phép toán kết hợp, có trung hòa, không giao hoán (Bài 1.2).',kl:'Đúng. Lấy a làm trung hòa, rồi cho x * y = x khi x, y ∈ {b, c}.'},
 {id:'d',t:'Dựng một phép toán giao hoán, có trung hòa, không kết hợp (Bài 1.2).',kl:'Đúng. Bảng đối xứng qua đường chéo thì giao hoán, nhưng đối xứng không cho biết gì về kết hợp.'},
 {id:'e',t:'Dựng một bảng mà mọi phần tử đều khả đối xứng và phép toán kết hợp.',kl:'Đúng, đó là một nhóm cấp 3. Chỉ có ba bảng như vậy, ứng với ba cách chọn phần tử trung hòa.'}]},
lt:[
{id:'1.1',tg:'11',ten:'Định nghĩa 1.1: phép toán hai ngôi',pb:['Cho X là một tập hợp {0}. Một phép toán hai ngôi trên X là một ánh xạ từ {1} vào {2}.'],
 tr:[['khác rỗng',['hữu hạn','Phép cộng trên ℝ vẫn là phép toán, mà ℝ vô hạn.'],['gồm các số','X có thể gồm ma trận, phép thế, tập hợp.']],['X × X',['X','Ánh xạ X → X là phép toán một ngôi.'],['X × X × X','Đó là phép toán ba ngôi.']],['X',['X × X','Kết quả phải là một phần tử của X, không phải một cặp.'],['ℝ','Kết quả phải nằm trong chính X.']]],
 y:['X khác rỗng','Là ánh xạ X × X → X']},
{id:'1.5',tg:'13',ten:'Định nghĩa 1.5: kết hợp, giao hoán',pb:['Cho * là một phép toán hai ngôi trên X. Khi đó * được gọi là:','1. kết hợp nếu (x * y) * z = {0} với mọi x, y, z ∈ X;','2. giao hoán nếu {1} với {2} x, y ∈ X.'],
 tr:[['x * (y * z)',['(y * x) * z','Đổi chỗ x và y là chuyện của tính giao hoán.'],['x * (z * y)','Kết hợp chỉ dời dấu ngoặc, không đổi thứ tự.']],['x * y = y * x',['x * y = x','Tính chất này không liên quan tới đổi chỗ.'],['x * x = x','Đây là tính lũy đẳng.']],['mọi',['có','Chỉ cần một cặp không đổi chỗ được là phép toán không giao hoán.']]],
 y:['(x * y) * z = x * (y * z) với mọi x, y, z ∈ X','x * y = y * x với mọi x, y ∈ X']},
{id:'1.6',tg:'13',ten:'Định nghĩa 1.6: phần tử trung hòa',pb:['Cho * là một phép toán hai ngôi trên X. Phần tử e ∈ X được gọi là:','1. trung hòa trái nếu {0} với mọi x ∈ X;','2. trung hòa phải nếu {1} với mọi x ∈ X;','3. trung hòa nếu e {2}.'],
 tr:[['e * x = x',['x * e = x','e đứng bên phải nên đó là trung hòa phải.'],['e * x = e','Phần tử như vậy gọi là phần tử hút, giống số 0 trong phép nhân.']],['x * e = x',['e * x = x','e đứng bên trái nên đó là trung hòa trái.'],['x * e = e','Kết quả phải là x.']],['vừa là trung hòa trái, vừa là trung hòa phải',['là trung hòa trái hoặc trung hòa phải','Trong {(a b; 0 0)}, có trung hòa trái mà không có trung hòa.']]],
 y:['Trung hòa trái: e * x = x với mọi x','Trung hòa phải: x * e = x với mọi x','Trung hòa: thỏa cả hai']},
{id:'1.8',tg:'14',ten:'Mệnh đề 1.8: trung hòa là duy nhất',pb:['Nếu phép toán * trên X có một phần tử trung hòa trái eₜ và một phần tử trung hòa phải eₚ thì {0}.','Do đó, phần tử trung hòa của một phép toán, {1}, là {2}.'],
 tr:[['eₜ = eₚ',['eₜ * eₚ = eₚ * eₜ','Đúng nhưng yếu hơn: hai phần tử này bằng nhau.'],['X chỉ có một phần tử','ℤ với phép cộng có cả hai mà vẫn vô hạn.']],['nếu tồn tại',['luôn tồn tại và','(ℕ, min) không có phần tử trung hòa.'],['khi phép toán kết hợp','Không cần kết hợp. Chỉ cần tính eₜ * eₚ.']],['duy nhất',['khả đối xứng','Đúng, nhưng không phải kết luận của mệnh đề.']]],
 y:['Có trung hòa trái eₜ và trung hòa phải eₚ','eₜ = eₚ','Trung hòa nếu có thì duy nhất']},
{id:'1.9',tg:'14',ten:'Định nghĩa 1.9: phần tử khả đối xứng',pb:['Cho phép toán * trên X có phần tử {0} e. Phần tử x ∈ X được gọi là khả đối xứng nếu {1} x′ ∈ X sao cho {2}.','Khi đó x′ được gọi là phần tử {3} của x.'],
 tr:[['trung hòa',['trung hòa trái','Cần e là trung hòa hai phía.'],['đối xứng','Phải có trung hòa trước rồi mới nói tới đối xứng.']],['tồn tại',['với mọi','Chỉ cần tìm được một x′ cho x.']],['x * x′ = x′ * x = e',['x * x′ = e','Mới có một phía, chưa đủ.'],['x * x′ = x','Kết quả phải là e.']],['đối xứng',['trung hòa','Trung hòa là e, dùng chung cho mọi x.']]],
 y:['Phép toán có phần tử trung hòa e','Tồn tại x′ ∈ X','x * x′ = x′ * x = e, đủ hai phía']},
{id:'1.10',tg:'14',ten:'Định lý 1.10: đối xứng là duy nhất',pb:['Cho phép toán * trên X có tính chất {0} và có phần tử trung hòa. Khi đó, nếu x ∈ X {1} thì phần tử đối xứng của x là {2}.'],
 tr:[['kết hợp',['giao hoán','Chứng minh dời dấu ngoặc trong x′ * x * x″, nên cần kết hợp.'],['lũy đẳng','Không liên quan.']],['khả đối xứng',['khác e','e cũng khả đối xứng, và đối xứng của e là e.']],['duy nhất',['chính x','Chỉ đúng khi x * x = e.'],['e','Chỉ đúng khi x = e.']]],
 y:['Phép toán kết hợp','Có phần tử trung hòa','Phần tử đối xứng của x, nếu có, là duy nhất']}],
duong:[
{ten:'Mệnh đề 1.8',lead:'eₜ là trung hòa trái, eₚ là trung hòa phải. Chứng minh eₜ = eₚ, rồi suy ra phần tử trung hòa là duy nhất.',tram:[
 {h:'Nên xét biểu thức nào?',o:[D('eₜ * eₚ, vì cả hai định nghĩa đều nói được về tích này.'),S('eₚ * eₜ.','eₚ là trung hòa phải nên chỉ biết x * eₚ. Khi eₚ đứng bên trái thì không dùng được gì.','Ngõ cụt.'),S('eₜ * eₜ.','Biểu thức này không chứa eₚ nên không so sánh được hai phần tử.','Ngõ cụt.')]},
 {h:'Tính eₜ * eₚ.',o:[D('eₜ * eₚ = eₚ vì eₜ là trung hòa trái, và eₜ * eₚ = eₜ vì eₚ là trung hòa phải.'),S('eₜ * eₚ = eₜ vì eₜ là trung hòa trái.','Trung hòa trái cho e * x = x, tức kết quả là phần tử đứng sau.'),T('eₜ * eₚ = eₚ vì eₜ là trung hòa trái.','Cần tính theo cách thứ hai nữa mới so sánh được.')]},
 {h:'Vì sao phần tử trung hòa là duy nhất?',o:[D('Nếu e và e′ đều trung hòa thì e là trung hòa trái, e′ là trung hòa phải, nên e = e′.'),S('Vì phép toán kết hợp.','Mệnh đề không giả thiết kết hợp, và chứng minh cũng không dùng.'),S('Vì mọi phép toán đều có đúng một phần tử trung hòa.','(ℕ, min) không có. Mệnh đề chỉ nói về trường hợp tồn tại.')]}],ket:'Hệ quả hay dùng: nếu có hai trung hòa trái khác nhau thì chắc chắn không có trung hòa phải. Đó là trường hợp ở Ví dụ 1.7.'},
{ten:'Định lý 1.10',lead:'Phép toán * kết hợp, có trung hòa e. Chứng minh phần tử đối xứng của x, nếu có, là duy nhất.',tram:[
 {h:'Bắt đầu thế nào?',o:[D('Giả sử x′ và x″ đều là đối xứng của x, rồi chứng minh x′ = x″.'),S('Giả sử x có đúng một phần tử đối xứng x′.','Đó là điều phải chứng minh.','Vòng tròn.'),S('Lấy x và y có cùng phần tử đối xứng.','Đó là bài khác. Ở đây x cố định, có thể có nhiều đối xứng.','Lạc đề.')]},
 {h:'Biểu thức nào nối được x′ với x″?',o:[D('x′ * x * x″.'),S('x′ * x″.','Không có x ở giữa thì không dùng được giả thiết.','Ngõ cụt.'),S('x * x′ * x″ * x.','Rút gọn chỉ ra x″ * x = e, không so sánh được x′ với x″.','Ngõ cụt.')]},
 {h:'Tính theo hai cách.',o:[D('(x′ * x) * x″ = e * x″ = x″ và x′ * (x * x″) = x′ * e = x′. Do kết hợp, hai vế bằng nhau.'),T('(x′ * x) * x″ = x″ và x′ * (x * x″) = x′.','Phải nói rõ hai biểu thức bằng nhau nhờ tính kết hợp.'),S('x′ * x * x″ = x″ * x * x′ do giao hoán.','Không có giả thiết giao hoán.')]},
 {h:'Bỏ giả thiết kết hợp thì sao?',o:[D('Kết luận có thể sai: có phép toán không kết hợp mà một phần tử có hai đối xứng.'),S('Vẫn đúng, vì Mệnh đề 1.8 không cần kết hợp.','Mệnh đề 1.8 nói về trung hòa. Chứng minh ở đây có dời dấu ngoặc.')]}],ket:'Phản ví dụ khi bỏ kết hợp: trên {e, a, b} lấy e là trung hòa và a * a = a * b = b * a = b * b = e. Khi đó cả a và b đều là đối xứng của a.'},
{ten:'Bài 1.5(1)',lead:'Phép nhân kết hợp và xy = yx. Chứng minh (xy)ⁿ = xⁿyⁿ với mọi n ∈ ℕ*.',tram:[
 {h:'Dùng phương pháp nào?',o:[D('Quy nạp theo n. Với n = 1 đẳng thức hiển nhiên.'),S('Lấy logarit hai vế.','x, y là phần tử của một tập bất kỳ, không phải số dương.'),S('Đếm: mỗi vế có n chữ x và n chữ y nên bằng nhau.','Thứ tự các chữ khác nhau. Phải chỉ ra vì sao đổi thứ tự được.')]},
 {h:'Cần bổ đề nào trước khi làm bước quy nạp?',o:[D('yⁿx = xyⁿ với mọi n ≥ 1, cũng chứng minh bằng quy nạp từ xy = yx.'),S('yⁿ = xⁿ.','Không có lý do gì để điều này đúng.'),S('Phép nhân giao hoán trên cả tập.','Chỉ giả thiết hai phần tử x, y này giao hoán với nhau.')]},
 {h:'Bước quy nạp.',o:[D('(xy)ⁿ⁺¹ = (xy)ⁿ(xy) = xⁿyⁿxy = xⁿxyⁿy = xⁿ⁺¹yⁿ⁺¹.'),S('(xy)ⁿ⁺¹ = xⁿ⁺¹yⁿ⁺¹ vì đúng với n thì đúng với n + 1.','Phải chỉ ra phép biến đổi, không chỉ nhắc lại nguyên lý.','Chưa phải chứng minh.')]}],ket:'Câu (2) của bài: (xy)² = x²y² không kéo theo xy = yx. Lấy xy := x trên tập có ít nhất hai phần tử: (xy)² = x = x²y² nhưng xy = x ≠ y = yx.'}],
bt:[
{ten:'Tích phép thế',sinh:()=>{let a,b;do{a=rd(PT4);b=rd(PT4)}while(hop(a,b)+''===hop(b,a)+''||!PT4.indexOf(a)||!PT4.indexOf(b));const c=hop(a,b),d=hop(b,a),pa=[ten(c),ten(d)];while(pa.length<4){const x=ten(rd(PT4));if(!pa.includes(x))pa.push(x)}return mot(`Trong S₄, tính στ với σ = ${ten(a)}, τ = ${ten(b)}.`,pa,`Tính từ phải sang trái: ${day(4).map(i=>`${i+1} → ${b[i]+1} → ${c[i]+1}`).join('; ')}. Vậy στ = ${ten(c)}. Tích theo chiều kia τσ = ${ten(d)}.`)}},
{ten:'Có là phép toán không',sinh:kho(KHO1,([d,k,v])=>mot(`${d} Đây có là phép toán hai ngôi trên tập đã nêu không?`,[CK[k],CK[1-k]],v,CK))},
{ten:'Tính chất',sinh:kho(KHO2,([d,k,v])=>chon(`Chọn mọi tính chất mà phép toán ${d} có.`,TC4,k,v))},
{ten:'Đọc bảng Cayley',sinh:()=>{const kieu=nn(0,2);let f,t,i=0;do{f=bangNN();t=tinhChat(3,f);i++}while(i<4000&&(kieu===0?!t.kh:kieu===1?t.e===undefined:t.kh));const L='abc'.split(''),dung=[];if(t.kh)dung.push(0);if(t.gh)dung.push(1);if(t.tr.length)dung.push(2);if(t.ph.length)dung.push(3);
 let g='';if(!t.kh){for(const a of day(3))for(const b of day(3))for(const c of day(3))if(!g&&f(f(a,b),c)!==f(a,f(b,c)))g=`Không kết hợp: (${L[a]}*${L[b]})*${L[c]} = ${L[f(f(a,b),c)]}, còn ${L[a]}*(${L[b]}*${L[c]}) = ${L[f(a,f(b,c))]}. `}else g='Kết hợp với cả 27 bộ ba. ';
 g+=t.gh?'Bảng đối xứng qua đường chéo nên giao hoán. ':'Bảng không đối xứng qua đường chéo nên không giao hoán. ';g+=t.tr.length?`Dòng ${t.tr.map(x=>L[x]).join(', ')} lặp lại dòng đầu nên là trung hòa trái. `:'Không dòng nào lặp lại dòng đầu. ';g+=t.ph.length?`Cột ${t.ph.map(x=>L[x]).join(', ')} lặp lại cột đầu nên là trung hòa phải.`:'Không cột nào lặp lại cột đầu.';
 return chon(`Phép toán * cho bởi bảng sau (dòng x, cột y ghi x * y). Chọn mọi tính chất đúng; nếu không có tính chất nào thì bấm Chấm luôn.${bangNho(L,f)}`,TC4,dung,g)}},
{ten:'Trung hòa, đối xứng',sinh:()=>{const c=rd([-5,-4,-3,-2,-1,1,2,3,4,5]),x=nn(-9,9),k=c>0?`+ ${c}`:`− ${-c}`;return Math.random()<.4?so(`Trên ℤ xét a * b = a + b ${k}. Tìm phần tử trung hòa.`,-c,`e * x = e + x ${k} = x khi và chỉ khi e = ${am(-c)}.`):so(`Trên ℤ xét a * b = a + b ${k}. Tìm phần tử đối xứng của ${am(x)}.`,-2*c-x,`Trung hòa là e = ${am(-c)}. Giải ${am(x)} + y ${k} = ${am(-c)} được y = ${am(-2*c-x)}.`)}}],
viet:[
{ten:'Mệnh đề 1.8 và Định lý 1.10',de:['Phát biểu và chứng minh:','a) phép toán có trung hòa trái eₜ và trung hòa phải eₚ thì eₜ = eₚ;','b) phép toán kết hợp có trung hòa thì phần tử đối xứng của mỗi phần tử khả đối xứng là duy nhất.'],barem:[[.25,'a) Có xét đúng tích eₜ * eₚ?'],[.25,'a) Có tính hai cách, mỗi cách nêu rõ dùng trung hòa phía nào?'],[.25,'b) Có gọi hai phần tử đối xứng x′, x″ của cùng một x?'],[.25,'b) Có chỉ rõ chỗ dùng tính kết hợp?']],giai:['a) Vì eₜ là trung hòa trái nên eₜ * eₚ = eₚ. Vì eₚ là trung hòa phải nên eₜ * eₚ = eₜ. Vậy eₜ = eₚ.','b) Gọi e là phần tử trung hòa. Giả sử x′ và x″ đều là phần tử đối xứng của x. Khi đó x′ = x′ * e = x′ * (x * x″). Do phép toán kết hợp, vế phải bằng (x′ * x) * x″ = e * x″ = x″. Vậy x′ = x″.']},
{ten:'Bài 1.1 (trích câu 8)',de:['Trên đoạn [0, 1] cho a * b = a + b − ab.','Chứng minh * là một phép toán hai ngôi. Xét tính kết hợp, giao hoán, phần tử trung hòa và các phần tử khả đối xứng.'],barem:[[.25,'Có chứng minh a * b ∈ [0, 1]?'],[.25,'Có chứng minh kết hợp với a, b, c bất kỳ?'],[.25,'Có chứng minh giao hoán và chỉ ra trung hòa 0?'],[.25,'Có tìm đủ phần tử khả đối xứng, kèm lý do?']],giai:['Nhận xét: 1 − (a * b) = 1 − a − b + ab = (1 − a)(1 − b). (1)','Với a, b ∈ [0, 1] thì 1 − a, 1 − b ∈ [0, 1], nên tích của chúng thuộc [0, 1]. Từ (1) suy ra a * b ∈ [0, 1]. Vậy * là phép toán hai ngôi trên [0, 1].','Từ (1): 1 − [(a * b) * c] = (1 − a)(1 − b)(1 − c) = 1 − [a * (b * c)], nên * kết hợp. Tương tự * giao hoán vì phép nhân số thực giao hoán.','a * 0 = 0 * a = a với mọi a nên 0 là phần tử trung hòa.','a khả đối xứng khi có b ∈ [0, 1] với (1 − a)(1 − b) = 1. Hai thừa số đều không vượt quá 1 nên cả hai phải bằng 1, tức a = b = 0. Vậy chỉ có 0 khả đối xứng.']},
{ten:'Bài 1.2',de:['Nêu ví dụ, có giải thích, về một phép toán:','a) giao hoán, kết hợp, không có trung hòa trái và trung hòa phải;','b) kết hợp, có trung hòa trái, không có trung hòa phải;','c) kết hợp, có trung hòa, không giao hoán;','d) giao hoán, có trung hòa, không kết hợp.'],barem:[[.25,'a) Ví dụ đúng, có lý do không có trung hòa?'],[.25,'b) Ví dụ đúng, có lý do không có trung hòa phải?'],[.25,'c) Ví dụ đúng, có một cặp không giao hoán?'],[.25,'d) Ví dụ đúng, có một bộ ba không kết hợp?']],giai:['a) min{a, b} trên ℕ = {0, 1, 2, …}. Phép toán giao hoán và kết hợp. Nếu e là trung hòa trái thì min{e, x} = x, tức x ≤ e với mọi x ∈ ℕ, vô lý khi x = e + 1. Do phép toán giao hoán, trung hòa phải cũng là trung hòa trái, nên cũng không có trung hòa phải.','b) Trên tập X có ít nhất hai phần tử lấy x * y = y. Ta có (x * y) * z = z = x * (y * z). Mọi phần tử đều là trung hòa trái. Nếu có trung hòa phải thì theo Mệnh đề 1.8 mọi trung hòa trái đều bằng nó, trái với việc X có ít nhất hai phần tử.','c) Phép nhân trên 𝓜₂(ℝ), trung hòa là I₂. Với A = (0 1; 0 0), B = (1 0; 0 0): AB = 0 còn BA = A.','d) |a − b| trên ℕ. Phép toán giao hoán, trung hòa là 0 vì |x − 0| = x. Không kết hợp: ||1 − 2| − 3| = 2 còn |1 − |2 − 3|| = 0.']}],
sach:[
['Phép toán hai ngôi','ĐN 1.1: ánh xạ X × X → X. Có thêm phép toán n ngôi (GC 1.3)','Mục 1.2, nói ngay trước định nghĩa nửa nhóm','Definition 1.1, cũng đòi tập khác rỗng'],
['Kết hợp, giao hoán','Cùng nằm trong ĐN 1.5','Mục 1.2. Có ví dụ phép toán giao hoán mà không kết hợp','Tách riêng: Definition 1.7 (kết hợp), 1.8 (hai phần tử giao hoán với nhau)'],
['Phần tử trung hòa','ĐN 1.6 phân biệt trung hòa trái, phải. MĐ 1.8 cho eₜ = eₚ','ĐL 1.8(a). Chứng minh cũng dùng một đơn vị làm đơn vị trái, đơn vị kia làm đơn vị phải','Definition 1.11 gọi là identity element, Theorem 1.15 nêu tính duy nhất'],
['Phần tử đối xứng','ĐN 1.9, ĐL 1.10 (cần kết hợp)','ĐL 1.8(a), chỉ rõ đây là chỗ dùng tính kết hợp','Theorem 1.36: nghịch đảo trái và nghịch đảo phải trong vị nhóm thì bằng nhau; Corollary 1.38: duy nhất'],
['Phép toán trên tập thương','Để tới Bài 5 và 6','ĐL 0.14: khi nào phép toán chuyển được sang tập các lớp','Nói khi xét nhóm thương, Lemma 4.32']]}})();
