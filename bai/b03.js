/* Bài 3. Nhóm con */
CTDS[3]=(()=>{
const NC=[
['ℤ trong (ℚ, +)',0,'Hiệu hai số nguyên là số nguyên.'],
['ℕ trong (ℤ, +)',2,'ℕ ổn định với phép cộng, nhưng đối của 1 là −1 không thuộc ℕ.'],
['tập các số lẻ trong (ℤ, +)',1,'1 + 1 = 2 không lẻ. Tập này cũng không chứa 0.'],
['ℚ⁺ = {q ∈ ℚ | q > 0} trong (ℚ*, ·)',0,'Thương hai số hữu tỉ dương là số hữu tỉ dương.'],
['ℚ* trong (ℝ*, ·)',0,'Thương hai số hữu tỉ khác 0 là số hữu tỉ khác 0.'],
['ℤ∖{0} trong (ℚ*, ·)',2,'Ổn định với phép nhân, nhưng 1/2 không thuộc ℤ∖{0}.'],
['SLₙ(ℝ) trong GLₙ(ℝ)',0,'det(AB⁻¹) = det A · (det B)⁻¹ = 1.'],
['{A ∈ GLₙ(ℝ) | det A > 0} trong GLₙ(ℝ)',0,'det(AB⁻¹) > 0.'],
['{A ∈ GL₂(ℝ) | det A = 2} trong GL₂(ℝ)',1,'det(AB) = 4.'],
['{A ∈ GL₂(ℝ) | các phần tử của A đều nguyên} trong GL₂(ℝ)',2,'Ổn định với phép nhân, nhưng (2 0; 0 1) có nghịch đảo (1/2 0; 0 1).'],
['{(1 a; 0 1) | a ∈ ℝ} trong GL₂(ℝ)',0,'Ma trận ứng với a nhân nghịch đảo của ma trận ứng với b ra ma trận ứng với a − b.'],
['tập các phép thế lẻ trong S₄',1,'Tích hai phép thế lẻ là phép thế chẵn.'],
['Aₙ trong Sₙ',0,'Nghịch đảo và tích của các phép thế chẵn là phép thế chẵn.'],
['{σ ∈ Sₙ | σ(1) = 1} trong Sₙ',0,'Nếu σ, τ cùng cố định 1 thì στ⁻¹ cũng cố định 1.'],
['{id, (1 2), (1 3)} trong S₃',1,'(1 2)(1 3) = (1 3 2) không thuộc tập.'],
['{z ∈ ℂ | |z| = 1} trong (ℂ*, ·)',0,'|zw⁻¹| = |z|/|w| = 1.'],
['{x ∈ ℝ | x ≥ 1} trong (ℝ⁺, ·)',2,'Ổn định với phép nhân, nhưng 1/2 < 1.'],
['ℤ[i] trong (ℂ, +)',0,'Hiệu hai số nguyên Gauss là số nguyên Gauss.']],TD=['Là nhóm con','Không ổn định với phép toán','Ổn định nhưng có phần tử mà nghịch đảo nằm ngoài tập'];
const tenG={S3:'S₃',D4:'D₈',A4:'A₄',Z12:'ℤ₁₂',Q8:'Q₈'};
return{
dn:[['Định nghĩa 3.1','Tập con A khác rỗng của nhóm G gọi là ổn định nếu ab ∈ A với mọi a, b ∈ A. Khi đó phép toán của G thu hẹp trên A gọi là phép toán cảm sinh.'],['Định nghĩa 3.2','A là nhóm con của G, viết A ≤ G, nếu A khác rỗng, ổn định và cùng phép toán cảm sinh lập thành một nhóm.'],['Định lý 3.7','Tập A khác rỗng là nhóm con của G khi và chỉ khi ab⁻¹ ∈ A với mọi a, b ∈ A.'],['Định nghĩa 3.11','⟨M⟩ là nhóm con nhỏ nhất của G chứa M.']],
xuong:{kieu:'nhomcon',ten:'Xưởng nhóm con',lead:'Chạm các phần tử để chọn tập M. Máy nhân dần để ra ⟨M⟩, tô theo từng bước. Mỗi nhóm con tìm được sẽ hiện lên sơ đồ bên cạnh, nối nhóm con với nhóm lớn hơn chứa nó.',nv:[
 {id:'a',t:'Tìm đủ 6 nhóm con của S₃.',kl:'{id}, ba nhóm con cấp 2, A₃ và S₃.'},
 {id:'b',t:'Tìm đủ 5 nhóm con của V₄.',kl:'Ba nhóm con cấp 2 nằm giữa {id} và V₄. Hợp của hai nhóm con cấp 2 không phải nhóm con.'},
 {id:'c',t:'Tìm đủ 6 nhóm con của ℤ₁₂.',kl:'Mỗi ước của 12 ứng với đúng một nhóm con (Bài 4.12).'},
 {id:'d',t:'Tìm đủ 10 nhóm con của D₈.',kl:'Có 5 nhóm con cấp 2 và 3 nhóm con cấp 4, trong đó chỉ một nhóm con cấp 4 là xyclic.'},
 {id:'e',t:'Trong A₄, tìm một tập M hai phần tử mà ⟨M⟩ = A₄.',kl:'Ví dụ (1 2 3) và (1 2)(3 4). A₄ không xyclic nên không thể chỉ dùng một phần tử.'}]},
lt:[
{id:'3.1',ten:'Định nghĩa 3.1: tập ổn định',pb:['Cho G là một nhóm và A là một tập con {0} của G. A được gọi là {1} đối với phép toán của G nếu {2} với mọi a, b ∈ A.','Khi đó phép toán của G thu hẹp trên A được gọi là phép toán {3} trên A.'],
 tr:[['khác rỗng',['hữu hạn','ℤ là tập con ổn định vô hạn của ℚ.']],['ổn định',['nhóm con','Ổn định chưa đủ để là nhóm con: ℕ trong (ℤ, +).']],['ab ∈ A',['ab ∈ G','Điều này luôn đúng.'],['ab⁻¹ ∈ A','Đó là tiêu chuẩn nhóm con, mạnh hơn.']],['cảm sinh',['đồng nhất','Từ này dùng cho ánh xạ x ↦ x.']]],
 y:['A khác rỗng','ab ∈ A với mọi a, b ∈ A','Phép toán thu hẹp gọi là phép toán cảm sinh']},
{id:'3.2',ten:'Định nghĩa 3.2: nhóm con',pb:['Tập con A khác rỗng của nhóm G được gọi là một nhóm con của G, ký hiệu {0}, nếu A {1} đối với phép toán của G và A cùng với {2} lập thành một {3}.'],
 tr:[['A ≤ G',['A ⊲ G','Ký hiệu này dành cho nhóm con chuẩn tắc.'],['A ⊆ G','Chỉ nói A là tập con.']],['ổn định',['giao hoán','Nhóm con không cần Abel.']],['phép toán cảm sinh',['một phép toán nào đó','Phải đúng là phép toán của G thu hẹp lại. ℝ* không là nhóm con của (ℝ, +).']],['nhóm',['nửa nhóm','(ℕ*, +) là nửa nhóm trong ℤ nhưng không là nhóm con.']]],
 y:['A khác rỗng, ổn định','Cùng phép toán cảm sinh','Lập thành một nhóm']},
{id:'3.4',ten:'Mệnh đề 3.4: đơn vị và nghịch đảo',pb:['Cho A là một nhóm con của nhóm G. Khi đó phần tử đơn vị của A {0} phần tử đơn vị của G, và với mỗi a ∈ A, nghịch đảo của a trong A {1} nghịch đảo của a trong G.'],
 tr:[['trùng với',['có thể khác','Từ e_A·e_A = e_A, giản ước trong G được e_A = e_G.']],['trùng với',['là đối của','Hai nghịch đảo cùng thỏa ax = e, nên bằng nhau.']]],
 y:['Đơn vị của A là đơn vị của G','Nghịch đảo trong A là nghịch đảo trong G']},
{id:'3.6',ten:'Định lý 3.6: tiêu chuẩn thứ nhất',pb:['Cho A là một tập con {0} của nhóm G. Khi đó A là nhóm con của G {1}:','1. {2} với mọi a, b ∈ A;','2. {3} với mọi a ∈ A.'],
 tr:[['khác rỗng',['hữu hạn','Tiêu chuẩn đúng cả với tập vô hạn.']],['khi và chỉ khi',['nếu','Đúng nhưng thiếu một chiều.'],['chỉ khi','Đúng nhưng thiếu một chiều.']],['ab ∈ A',['ab = ba','Nhóm con không cần Abel.']],['a⁻¹ ∈ A',['a² ∈ A','Đã nằm trong điều kiện 1.'],['e ∈ A','Chưa đủ: ℕ trong (ℤ, +) có 0.']]],
 y:['A khác rỗng','ab ∈ A với mọi a, b ∈ A','a⁻¹ ∈ A với mọi a ∈ A','Khi và chỉ khi']},
{id:'3.7',ten:'Định lý 3.7: tiêu chuẩn thứ hai',pb:['Cho A là một tập con khác rỗng của nhóm G. Khi đó A là nhóm con của G khi và chỉ khi {0} với {1} a, b ∈ A.','Với nhóm cộng, điều kiện này viết là {2}.'],
 tr:[['ab⁻¹ ∈ A',['ab ∈ A','Mới là tính ổn định. ℕ trong (ℤ, +) cho phản ví dụ.'],['(ab)⁻¹ ∈ A','A = {1̄} trong ℤ₃ thỏa điều kiện này, vì −(1̄ + 1̄) = 1̄, mà không là nhóm con.']],['mọi',['có','Phải đúng với mọi cặp.']],['a − b ∈ A',['a + b ∈ A','Đó chỉ là tính ổn định.'],['a : b ∈ A','Nhóm cộng dùng phép trừ.']]],
 y:['A khác rỗng','ab⁻¹ ∈ A với mọi a, b ∈ A','Khi và chỉ khi','Lối cộng: a − b ∈ A']},
{id:'3.10',ten:'Mệnh đề 3.10: giao các nhóm con',pb:['{0} của {1} các nhóm con của nhóm G là một {2} của G.'],
 tr:[['Giao',['Hợp','⟨(1 2)⟩ ∪ ⟨(1 3)⟩ không ổn định trong S₃.'],['Tích','AB là nhóm con khi và chỉ khi AB = BA (Bài 3.14).']],['một họ bất kỳ',['hai','Đúng nhưng yếu hơn: họ có thể vô hạn.'],['một họ hữu hạn','Đúng nhưng yếu hơn: họ có thể vô hạn. Định lý 3.13 cần trường hợp tùy ý.']],['nhóm con',['nhóm con chuẩn tắc','Chỉ đúng khi các nhóm con đã chuẩn tắc.']]],
 y:['Một họ bất kỳ các nhóm con','Giao là nhóm con']},
{id:'3.11',ten:'Định nghĩa 3.11: nhóm con sinh bởi một tập',pb:['Cho M là một tập con của nhóm G. Nhóm con {0} của G chứa M được gọi là nhóm con {1} M, ký hiệu {2}.'],
 tr:[['nhỏ nhất',['lớn nhất','Nhóm con lớn nhất chứa M luôn là G.'],['duy nhất','Có thể có nhiều nhóm con chứa M.']],['sinh bởi',['chứa trong','M nằm trong ⟨M⟩, không phải ngược lại.']],['⟨M⟩',['|M|','Đó là số phần tử của M.'],['G/M','Đó là tập thương.']]],
 y:['Nhóm con nhỏ nhất','Chứa M','Ký hiệu ⟨M⟩']},
{id:'3.13',ten:'Định lý 3.13: mô tả ⟨M⟩',pb:['Cho M là một tập con của nhóm G. Khi đó nhóm con sinh bởi M {0} và bằng {1} của tất cả các nhóm con của G {2}.'],
 tr:[['luôn tồn tại',['tồn tại khi M hữu hạn','M vô hạn vẫn được, ví dụ tập các số nguyên tố trong (ℝ, +) sinh ra ℤ.']],['giao',['hợp','Hợp của các nhóm con chứa M là G, vì G cũng chứa M.']],['chứa M',['nằm trong M','Phải lấy những nhóm con chứa M.'],['giao với M','Phải chứa trọn M.']]],
 y:['⟨M⟩ luôn tồn tại','Bằng giao tất cả nhóm con chứa M']}],
duong:[
{ten:'Định lý 3.7',lead:'A khác rỗng, A ⊆ G và ab⁻¹ ∈ A với mọi a, b ∈ A. Chứng minh A ≤ G.',tram:[
 {h:'Bước đầu tiên?',o:[D('Vì A khác rỗng nên có a ∈ A. Cho b = a được e = aa⁻¹ ∈ A.'),S('e ∈ A vì mọi tập con của nhóm đều chứa e.','Tập {1} trong (ℤ, +) không chứa 0.'),S('Lấy a, b ∈ A, suy ra ab ∈ A.','Giả thiết cho ab⁻¹, chưa cho ab.','Vội quá.')]},
 {h:'Vì sao b⁻¹ ∈ A?',o:[D('Áp dụng giả thiết cho cặp e, b: b⁻¹ = eb⁻¹ ∈ A.'),S('Vì A là nhóm con.','Đó là điều phải chứng minh.','Vòng tròn.'),S('Áp dụng giả thiết cho cặp b, e.','be⁻¹ = b, không cho gì mới.','Nhầm thứ tự.')]},
 {h:'Vì sao ab ∈ A?',o:[D('b⁻¹ ∈ A nên a(b⁻¹)⁻¹ = ab ∈ A.'),S('Vì ab⁻¹ ∈ A nên ab ∈ A.','Phải thay b bằng b⁻¹, và điều đó cần b⁻¹ ∈ A.','Thiếu lý do.')]},
 {h:'Bỏ giả thiết A khác rỗng thì sao?',o:[D('Sai: tập rỗng thỏa điều kiện ab⁻¹ ∈ A một cách hiển nhiên, nhưng không là nhóm.'),S('Vẫn đúng.','Với A = ∅ không có cặp a, b nào để vi phạm, vậy mà ∅ không có đơn vị.')]}],ket:'Khi làm bài, câu đầu tiên nên là: "e ∈ A nên A khác rỗng".'},
{ten:'Mệnh đề 3.10',lead:'(Aᵢ) là một họ khác rỗng các nhóm con của G. Chứng minh A = ⋂Aᵢ là nhóm con.',tram:[
 {h:'Vì sao A khác rỗng?',o:[D('e thuộc mọi Aᵢ nên e ∈ A.'),S('Vì các Aᵢ đều khác rỗng.','Các tập khác rỗng vẫn có thể có giao rỗng.')]},
 {h:'Lấy a, b ∈ A. Kết luận gì?',o:[D('Với mọi i: a, b ∈ Aᵢ nên ab⁻¹ ∈ Aᵢ. Vậy ab⁻¹ ∈ A.'),S('Có i với a, b ∈ Aᵢ nên ab⁻¹ ∈ Aᵢ, do đó ab⁻¹ ∈ A.','Phải nói với mọi i mới suy ra thuộc giao.')]},
 {h:'Có thể thay giao bằng hợp không?',o:[D('Không. Trong S₃, (1 2) và (1 3) thuộc hợp của hai nhóm con nhưng tích của chúng thì không.'),S('Có, chứng minh tương tự.','a và b có thể nằm ở hai nhóm con khác nhau, nên ab⁻¹ không thuộc nhóm nào.')]}]},
{ten:'Bài 3.13',lead:'G là nhóm hữu hạn, A khác rỗng và ổn định. Chứng minh A ≤ G.',tram:[
 {h:'Theo Định lý 3.6 còn thiếu gì?',o:[D('a⁻¹ ∈ A với mọi a ∈ A.'),S('ab ∈ A.','Đã có từ giả thiết ổn định.')]},
 {h:'Dùng G hữu hạn thế nào?',o:[D('Các lũy thừa a, a², a³, … đều thuộc A. A hữu hạn nên có r > s ≥ 1 với aʳ = aˢ, tức aʳ⁻ˢ = e.'),S('G hữu hạn nên a² = e.','Chỉ đúng với phần tử có cấp 1 hoặc 2.'),T('G hữu hạn nên A hữu hạn.','Đúng, nhưng phải dùng nó để tìm hai lũy thừa trùng nhau.')]},
 {h:'Suy ra a⁻¹ ∈ A.',o:[D('Đặt k = r − s ≥ 1. Nếu k = 1 thì a = e và a⁻¹ = e = a ∈ A. Nếu k ≥ 2 thì a⁻¹ = aᵏ⁻¹ ∈ A.'),T('a⁻¹ = aᵏ⁻¹ ∈ A.','Khi k = 1, lũy thừa a⁰ không nằm trong danh sách a, a², …, nên phải xét riêng.')]}],ket:'Bỏ "hữu hạn" thì sai: ℕ* ổn định trong (ℤ, +) nhưng không là nhóm con.'},
{ten:'Bài 3.11',lead:'Trong (ℤ, +) với m, n không cùng bằng 0, d = ƯCLN(m, n). Chứng minh ⟨m, n⟩ = dℤ.',tram:[
 {h:'Mô tả ⟨m, n⟩.',o:[D('⟨m, n⟩ = {mx + ny | x, y ∈ ℤ}, vì tập này là nhóm con chứa m, n, và mọi nhóm con chứa m, n đều chứa nó.'),S('⟨m, n⟩ = {m, n, m + n}.','Phải lấy mọi tổng, hiệu, bội.'),S('⟨m, n⟩ = mnℤ.','mn chỉ là một phần tử, và m thường không phải bội của mn.')]},
 {h:'Vì sao ⟨m, n⟩ ⊆ dℤ?',o:[D('d là ước của m và n nên là ước của mx + ny.'),S('Vì d = mx + ny.','Đẳng thức đó dùng cho chiều ngược lại.','Nhầm chiều.')]},
 {h:'Vì sao dℤ ⊆ ⟨m, n⟩?',o:[D('Theo Bézout có x, y với d = mx + ny, nên d và mọi bội của d thuộc ⟨m, n⟩.'),S('Vì d nhỏ hơn m và n.','Nhỏ hơn không cho biết gì về việc thuộc nhóm con.')]}]}],
bt:[
{ten:'Tìm ⟨M⟩',sinh:()=>{let k,g,M_,H;do{k=rd(['S3','D4','A4','Z12','Q8']);g=G[k];M_=[nn(1,g.ten.length-1)];if(Math.random()<.45){const y=nn(1,g.ten.length-1);if(y!==M_[0])M_.push(y)}H=bao(g,M_)}while(H.length===g.ten.length&&Math.random()<.8||H.length>6&&Math.random()<.6);return chon(`Trong ${tenG[k]}${k==='Z12'?' (phép cộng)':''}, tìm ⟨${M_.map(x=>g.ten[x]).join(', ')}⟩. Chọn mọi phần tử của nhóm con này.`,g.ten,H,`⟨${M_.map(x=>g.ten[x]).join(', ')}⟩ = ${tapH(g,H)}, có ${H.length} phần tử.`,c=>!c.includes(0)?'Nhóm con nào cũng chứa phần tử đơn vị.':M_.some(x=>!c.includes(x))?'⟨M⟩ phải chứa M.':(()=>{for(const a of c)for(const b of c)if(!c.includes(g.nhan[a][b]))return`Tập bạn chọn chưa ổn định: ${g.ten[a]}${g.cong?' + ':'·'}${g.ten[b]} = ${g.ten[g.nhan[a][b]]} chưa có trong tập.`;return'Tập bạn chọn là một nhóm con chứa M, nhưng chưa phải nhỏ nhất.'})())}},
{ten:'⟨m, n⟩ trong ℤ',sinh:()=>{const d=nn(1,12),a=nn(2,9),b=nn(2,9),m=d*a,n=d*b;return m===n?so(`Trong (ℤ, +), ⟨${m}⟩ = dℤ với d nguyên dương nào?`,m,`Nhóm con sinh bởi một số m là mℤ.`):so(`Trong (ℤ, +), ⟨${m}, ${n}⟩ = dℤ với d nguyên dương nào?`,gcd(m,n),`d = ƯCLN(${m}, ${n}) = ${gcd(m,n)} (Bài 3.11).`)}},
{ten:'Có là nhóm con không',sinh:kho(NC,([d,k,v])=>mot(`Xét ${d}. Kết luận nào đúng?`,[TD[k],...TD.filter((_,i)=>i!==k)],v,TD))},
{ten:'Tâm và tâm hóa tử',sinh:()=>{const k=rd(['S3','D4','A4','Q8']),g=G[k],n=g.ten.length;if(Math.random()<.3){const C=day(n).filter(x=>day(n).every(y=>g.nhan[x][y]===g.nhan[y][x]));return chon(`Tìm tâm C(${tenG[k]}), tức tập các phần tử giao hoán với mọi phần tử của ${tenG[k]}.`,g.ten,C,`C(${tenG[k]}) = ${tapH(g,C)}.`)}const x=nn(1,n-1),C=day(n).filter(y=>g.nhan[x][y]===g.nhan[y][x]);return chon(`Trong ${tenG[k]}, tìm tâm hóa tử của ${g.ten[x]}, tức mọi phần tử giao hoán với ${g.ten[x]}.`,g.ten,C,`Tâm hóa tử là ${tapH(g,C)}. Nó luôn chứa ⟨${g.ten[x]}⟩.`)}},
{ten:'Đúng hay sai',sinh:kho([
 ['Hợp của hai nhóm con của G là nhóm con của G.',1,'Trong S₃, ⟨(1 2)⟩ ∪ ⟨(1 3)⟩ không ổn định.'],['Giao của hai nhóm con của G là nhóm con của G.',0,'Mệnh đề 3.10.'],['Tập con ổn định, khác rỗng của một nhóm hữu hạn là nhóm con.',0,'Bài 3.13.'],['Tập con ổn định, khác rỗng của một nhóm là nhóm con.',1,'ℕ* ổn định trong (ℤ, +).'],['ℝ* là nhóm con của (ℝ, +).',1,'Phép toán khác nhau, và ℝ* không chứa 0.'],['Nếu A ≤ B và B ≤ G thì A ≤ G.',0,'A khác rỗng và ab⁻¹ ∈ A với mọi a, b ∈ A, phép toán đều là của G.'],['Trong (ℝ, +), nhóm con sinh bởi các số nguyên tố là ℤ.',0,'1 = 3 − 2 thuộc nhóm con này.'],['Trong ℂ*, nhóm con sinh bởi các số nguyên tố là ℤ∖{0}.',1,'Đó là ℚ⁺: phải có cả nghịch đảo 1/p, và mọi phần tử đều dương.'],['G Abel khi và chỉ khi tâm của G bằng G.',0,'Bài 3.17.'],['Nhóm con sinh bởi tập rỗng là tập rỗng.',1,'Là {e}, vì nhóm con không bao giờ rỗng.'],['Mọi nhóm con của nhóm Abel đều Abel.',0,'Phép toán cảm sinh vẫn giao hoán.'],['G không Abel thì mọi nhóm con khác {e} của G không Abel.',1,'S₃ không Abel nhưng A₃ Abel.']],([d,k,v])=>mot(d,[DS[k],DS[1-k]],v,DS))}],
viet:[
{ten:'Ví dụ 3.9',de:['Chứng minh M = {(a −b; b a) | a, b ∈ ℝ, a² + b² ≠ 0} là nhóm con của GL₂(ℝ). M có Abel không?'],barem:[[.25,'Có chỉ ra M khác rỗng và M ⊆ GL₂(ℝ) (định thức khác 0)?'],[.25,'Có tính tích và viết kết quả đúng dạng?'],[.25,'Có tính nghịch đảo (hoặc AB⁻¹) đúng dạng, kèm điều kiện khác 0?'],[.25,'Có kết luận M Abel, có lý do?']],giai:['Định thức của (a −b; b a) là a² + b² ≠ 0 nên M ⊆ GL₂(ℝ). I₂ ứng với a = 1, b = 0 nên M khác rỗng.','Tích: (a −b; b a)·(c −d; d c) = (x −y; y x) với x = ac − bd, y = ad + bc. Ta có x² + y² = (a² + b²)(c² + d²) ≠ 0. Vậy tích thuộc M.','Nghịch đảo của (a −b; b a) là (p −q; q p) với p = a/(a² + b²), q = −b/(a² + b²), và p² + q² = 1/(a² + b²) ≠ 0. Vậy nghịch đảo thuộc M.','Theo Định lý 3.6, M ≤ GL₂(ℝ).','Đổi vai trò (a, b) và (c, d) thì x, y không đổi, nên M Abel. M chính là ℂ* viết bằng ma trận.']},
{ten:'Bài 3.17',de:['Tâm của nhóm G là C(G) = {a ∈ G | ag = ga với mọi g ∈ G}. Chứng minh C(G) ≤ G, và G Abel khi và chỉ khi C(G) = G.'],barem:[[.25,'Có e ∈ C(G)?'],[.25,'Có chứng minh ab ∈ C(G)?'],[.25,'Có chứng minh a⁻¹ ∈ C(G)?'],[.25,'Có đủ hai chiều của ý sau?']],giai:['eg = ge với mọi g nên e ∈ C(G), do đó C(G) khác rỗng.','Lấy a, b ∈ C(G) và g ∈ G. Ta có (ab)g = a(bg) = a(gb) = (ag)b = (ga)b = g(ab), nên ab ∈ C(G).','Từ ag = ga, nhân a⁻¹ vào hai phía: a⁻¹(ag)a⁻¹ = a⁻¹(ga)a⁻¹, tức ga⁻¹ = a⁻¹g. Vậy a⁻¹ ∈ C(G). Theo Định lý 3.6, C(G) ≤ G.','Nếu G Abel thì mọi a ∈ G đều giao hoán với mọi g nên C(G) = G. Ngược lại, nếu C(G) = G thì ag = ga với mọi a, g ∈ G, tức G Abel.']},
{ten:'Bài 3.16',de:['Cho H ≤ G và g ∈ G. Chứng minh gHg⁻¹ = {ghg⁻¹ | h ∈ H} là nhóm con của G.'],barem:[[.25,'Có chỉ ra tập khác rỗng?'],[.25,'Có tính đúng nghịch đảo (gkg⁻¹)⁻¹ = gk⁻¹g⁻¹?'],[.5,'Có rút gọn tích ra dạng g(hk⁻¹)g⁻¹ với hk⁻¹ ∈ H?']],giai:['e = geg⁻¹ ∈ gHg⁻¹ nên tập khác rỗng.','Lấy hai phần tử x = ghg⁻¹, y = gkg⁻¹ với h, k ∈ H. Ta có y⁻¹ = (gkg⁻¹)⁻¹ = gk⁻¹g⁻¹.','Do đó xy⁻¹ = ghg⁻¹·gk⁻¹g⁻¹ = g(hk⁻¹)g⁻¹. Vì H ≤ G nên hk⁻¹ ∈ H, suy ra xy⁻¹ ∈ gHg⁻¹.','Theo Định lý 3.7, gHg⁻¹ ≤ G.']},
{ten:'Bài 3.14',de:['Cho A, B ≤ G. Chứng minh AB là nhóm con của G khi và chỉ khi AB = BA.'],barem:[[.25,'Chiều thuận: có dùng nghịch đảo để đổi thứ tự?'],[.25,'Chiều thuận: có đủ hai bao hàm thức?'],[.25,'Chiều đảo: có chứng minh khác rỗng và ổn định?'],[.25,'Chiều đảo: có xét nghịch đảo?']],giai:['(⇒) Giả sử AB ≤ G. Lấy ba ∈ BA với b ∈ B, a ∈ A. Ta có ba = (a⁻¹b⁻¹)⁻¹, mà a⁻¹b⁻¹ ∈ AB và AB là nhóm con, nên ba ∈ AB. Vậy BA ⊆ AB.','Lấy x ∈ AB. Khi đó x⁻¹ ∈ AB nên x⁻¹ = ab với a ∈ A, b ∈ B. Suy ra x = b⁻¹a⁻¹ ∈ BA. Vậy AB ⊆ BA, do đó AB = BA.','(⇐) Giả sử AB = BA. e = ee ∈ AB nên AB khác rỗng.','Lấy x = ab và y = cd trong AB. Ta có bc ∈ BA = AB nên bc = a′b′ với a′ ∈ A, b′ ∈ B. Khi đó xy = a(bc)d = (aa′)(b′d) ∈ AB.','x⁻¹ = b⁻¹a⁻¹ ∈ BA = AB. Theo Định lý 3.6, AB ≤ G.']}],
sach:[
['Tiêu chuẩn nhóm con','ĐL 3.6 (hai điều kiện) và ĐL 3.7 (ab⁻¹ ∈ A)','ĐL 2.1, dùng xy⁻¹ ∈ H; nhấn mạnh vì sao không bỏ được giả thiết khác rỗng','Theorem 1.110, các điều kiện tương đương'],
['Nhóm con sinh bởi tập','ĐN 3.11, ĐL 3.13: giao các nhóm con chứa M. Dạng tích để ở Bài 3.10','ĐL 2.5: mô tả ngay bằng các tích hữu hạn','Trình bày chung cho nhóm, vành, không gian vectơ ở mục 1.7'],
['Nhóm con của ℤ','GC 4.17: mọi nhóm con có dạng mℤ','ĐL 2.12(a): dạng dℤ với d ≥ 0, duy nhất','Theorem 2.2'],
['Tâm','Bài 3.17','Mục 4.2.1, ký hiệu Z(G)','Ký hiệu Z(G), nêu trong mục 1.6.1'],
['Tâm hóa tử, chuẩn hóa tử','Bài 3.18, 3.19','Không tìm thấy trong phần chính','Tâm hóa tử ở Exercise 1.139, chung cho nhóm và vành'],
['Bài để luyện','Bài 3.1–3.19','Bài tập cuối Chương 2','Bài tập sau mục 1.6 và 1.7']]}})();
