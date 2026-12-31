/* Bài 4. Nhóm xyclic. Cấp của một phần tử */
CTDS[4]=(()=>{
const xich=()=>{const kieu=rd([[2,3],[2,4],[3,3],[2,2,3],[5,2],[4,3],[6],[4,2],[3,5],[2,2],[7],[2,3,2],[3,4],[5,3],[6,2]]),n=kieu.reduce((a,b)=>a+b,0),x=tron(day(n)).map(i=>i+1);let i=0;return{k:kieu,t:kieu.map(l=>{const c=x.slice(i,i+l);i+=l;const m=c.indexOf(Math.min(...c));return'('+[...c.slice(m),...c.slice(0,m)].join(' ')+')'}).join(''),n}};
const uoc=n=>day(n).map(i=>i+1).filter(d=>n%d===0);
return{
dn:[['Định nghĩa 4.1','Nhóm G gọi là xyclic nếu có g ∈ G với G = ⟨g⟩. Khi đó g gọi là một phần tử sinh của G.'],['Định lý 4.5','⟨g⟩ = {gⁿ | n ∈ ℤ}.'],['Định nghĩa 4.6','Cấp của g, ký hiệu o(g), là số nguyên dương n nhỏ nhất với gⁿ = e. Nếu không có số nào như vậy thì o(g) = ∞.']],
dnGhi:'Với nhóm cộng, lũy thừa gⁿ viết thành bội ng (Ghi chú 4.4).',
xuong:{kieu:'dongho',ten:'Xưởng đồng hồ ℤₙ',lead:'Bắt đầu ở 0̄ và mỗi lần nhảy k vạch. Các điểm đi qua là nhóm con ⟨k̄⟩. Đổi n và k để xem khi nào đi hết mặt đồng hồ.',nv:[
 {id:'a',t:'Với n = 12, tìm đủ bốn phần tử sinh của ℤ₁₂.',kl:'1̄, 5̄, 7̄, 11̄: đúng các số nguyên tố cùng nhau với 12 (Định lý 4.15).'},
 {id:'b',t:'Tìm một bước nhảy có cấp 4 trong ℤ₂₀.',kl:'o(k̄) = 20/ƯCLN(20, k) = 4 khi ƯCLN(20, k) = 5, tức k = 5 hoặc 15.'},
 {id:'c',t:'Tìm n từ 10 trở lên mà mọi bước nhảy k = 1, …, n − 1 đều đi hết mặt đồng hồ.',nut:null,kl:'n phải nguyên tố. Khi đó mọi phần tử khác 0̄ đều là phần tử sinh.'},
 {id:'d',t:'Tìm hai bước nhảy k khác nhau trong cùng một ℤₙ mà đi qua đúng cùng một tập điểm, không phải cả vòng.',kl:'⟨k̄⟩ chỉ phụ thuộc ƯCLN(n, k). Ví dụ trong ℤ₁₂, 3̄ và 9̄ sinh cùng một nhóm con.'}]},
lt:[
{id:'4.1',ten:'Định nghĩa 4.1: nhóm xyclic',pb:['Nhóm G được gọi là nhóm xyclic nếu {0} một phần tử g ∈ G sao cho {1}.','Khi đó g được gọi là một {2} của G.'],
 tr:[['tồn tại',['với mọi','Trong ℤ, 2 không sinh ra cả nhóm.']],['G = ⟨g⟩',['g ∈ ⟨G⟩','Luôn đúng.'],['gⁿ = e','Đó là chuyện cấp của g.']],['phần tử sinh',['phần tử đơn vị','Đơn vị chỉ sinh ra {e}.'],['phần tử trung tâm','Trong nhóm Abel phần tử nào cũng vậy.']]],
 y:['Tồn tại g ∈ G','G = ⟨g⟩','g gọi là phần tử sinh']},
{id:'4.3',ten:'Mệnh đề 4.3: lũy thừa nguyên',pb:['Cho G là một nhóm nhân và g ∈ G. Khi đó, với mọi m, n ∈ {0}, ta có gᵐ·gⁿ = {1} và (gᵐ)ⁿ = {2}.'],
 tr:[['ℤ',['ℕ','Đúng nhưng yếu hơn: trong nhóm có cả lũy thừa âm.'],['ℝ','Lũy thừa mũ thực không có nghĩa trong nhóm bất kỳ.']],['gᵐ⁺ⁿ',['gᵐⁿ','Đó là lũy thừa của lũy thừa.']],['gᵐⁿ',['gᵐ⁺ⁿ','Đó là tích hai lũy thừa.'],['gᵐ·gⁿ','(gᵐ)ⁿ là tích của n thừa số gᵐ.']]],
 y:['Mọi m, n ∈ ℤ','gᵐgⁿ = gᵐ⁺ⁿ','(gᵐ)ⁿ = gᵐⁿ']},
{id:'4.5',ten:'Định lý 4.5: mô tả ⟨g⟩',pb:['Cho g là một phần tử của nhóm G. Khi đó ⟨g⟩ = {0}.'],
 tr:[['{gⁿ | n ∈ ℤ}',['{gⁿ | n ∈ ℕ}','Thiếu các lũy thừa âm. Trong ℤ, bội tự nhiên của 1 chỉ là ℕ.'],['{ng | n ∈ G}','n phải là số nguyên.'],['{xg | x ∈ G}','Đó là cả nhóm G.']]],
 y:['⟨g⟩ gồm đúng các lũy thừa nguyên của g']},
{id:'4.6',ten:'Định nghĩa 4.6: cấp của phần tử',pb:['Cho g là một phần tử của nhóm G. Nếu có số nguyên dương n với gⁿ = e thì {0} như vậy được gọi là cấp của g, ký hiệu {1}.','Nếu không có số nguyên dương nào như vậy thì ta nói g có cấp {2}.'],
 tr:[['số nguyên dương nhỏ nhất',['một số bất kỳ','Nếu gⁿ = e thì g²ⁿ = e, nên phải lấy số nhỏ nhất.'],['số nguyên nhỏ nhất','g⁰ = e luôn đúng, nên phải đòi số nguyên dương.']],['o(g)',['[G : g]','Chỉ số dùng cho nhóm con.'],['deg g','Ký hiệu của bậc đa thức.']],['vô hạn',['0','Cấp là số nguyên dương hoặc ∞.'],['1','Chỉ đơn vị có cấp 1 (Ghi chú 4.8).']]],
 y:['Số nguyên dương nhỏ nhất với gⁿ = e','Không có số nào thì cấp vô hạn']},
{id:'4.9',ten:'Mệnh đề 4.9: các lũy thừa của g',pb:['Cho g là một phần tử của nhóm G.','1. Nếu g có cấp vô hạn thì các lũy thừa nguyên của g {0}.','2. Nếu o(g) = n thì với k, l ∈ ℤ: gᵏ = e khi và chỉ khi {1}; gᵏ = gˡ khi và chỉ khi {2}.'],
 tr:[['đôi một khác nhau',['đều khác e','g⁰ = e. Kết luận đúng là các lũy thừa đôi một khác nhau.'],['lấp đầy G','Trong ℚ, bội của 1 chỉ là ℤ.']],['n là ước của k',['k = n','Đủ nhưng không cần: g²ⁿ = e.'],['k là ước của n','Ngược: phải là k chia hết cho n.']],['n là ước của k − l',['k = l','Đủ nhưng không cần khi cấp hữu hạn.'],['n là ước của k + l','gᵏ = gˡ ⇔ gᵏ⁻ˡ = e.']]],
 y:['Cấp vô hạn: các lũy thừa đôi một khác nhau','gᵏ = e ⇔ n | k','gᵏ = gˡ ⇔ n | k − l']},
{id:'4.10',ten:'Hệ quả 4.10',pb:['Cấp của phần tử g bằng {0} của nhóm con {1}.'],
 tr:[['cấp',['chỉ số','Chỉ số đếm số lớp ghép.']],['xyclic sinh bởi g',['chuẩn tắc sinh bởi g','Nhóm con này có thể lớn hơn ⟨g⟩.'],['tâm hóa tử của g','Tâm hóa tử chứa ⟨g⟩ và thường lớn hơn.']]],
 y:['o(g) = |⟨g⟩|']},
{id:'4.13',ten:'Định lý 4.13: cấp của lũy thừa',pb:['Cho g là phần tử có cấp {0} n. Khi đó với mọi số nguyên k, o(gᵏ) = {1}.'],
 tr:[['hữu hạn',['vô hạn','Khi đó mọi gᵏ với k ≠ 0 đều có cấp vô hạn.']],['n / ƯCLN(n, k)',['n / k','Chỉ đúng khi k là ước dương của n.'],['n·k','Cấp của gᵏ không vượt quá n.'],['ƯCLN(n, k)','Thử g cấp 12, k = 1: cấp phải là 12.']]],
 y:['o(g) = n hữu hạn','o(gᵏ) = n / ƯCLN(n, k)']},
{id:'4.14',ten:'Mệnh đề 4.14',pb:['Mọi nhóm xyclic đều là nhóm {0}.'],
 tr:[['Abel',['hữu hạn','ℤ xyclic mà vô hạn.'],['có cấp nguyên tố','ℤ₄ xyclic.']]],y:['Xyclic kéo theo Abel, không có chiều ngược (V₄)']},
{id:'4.15',ten:'Định lý 4.15: phần tử sinh',pb:['Cho G = ⟨g⟩ là nhóm xyclic cấp n. Khi đó gᵏ là phần tử sinh của G khi và chỉ khi {0}, khi và chỉ khi {1}.'],
 tr:[['o(gᵏ) = n',['o(gᵏ) = k','Phần tử sinh phải có cấp bằng cấp của nhóm.'],['gᵏ ≠ e','Trong ℤ₄, 2̄ ≠ 0̄ nhưng không sinh ra ℤ₄.']],['k và n nguyên tố cùng nhau',['k nguyên tố','Trong ℤ₄, 2 nguyên tố nhưng 2̄ không sinh ra ℤ₄.'],['k là ước của n','Khi đó cấp của gᵏ là n/k.']]],
 y:['G xyclic cấp n, sinh bởi g','gᵏ sinh G ⇔ o(gᵏ) = n','⇔ (k, n) = 1']},
{id:'4.16',ten:'Định lý 4.16: nhóm con của nhóm xyclic',pb:['Mọi nhóm con của một nhóm xyclic đều là nhóm {0}.','Áp dụng cho ℤ (Ghi chú 4.17): mọi nhóm con của ℤ đều có dạng {1}.'],
 tr:[['xyclic',['Abel','Đúng nhưng yếu hơn.'],['hữu hạn','2ℤ là nhóm con vô hạn của ℤ.']],['mℤ',['{0, m}','Không ổn định nếu m ≠ 0.'],['ℤₘ','ℤₘ là nhóm thương của ℤ, không phải nhóm con.']]],
 y:['Nhóm con của nhóm xyclic là xyclic','Nhóm con của ℤ có dạng mℤ']}],
duong:[
{ten:'Mệnh đề 4.9(2)',lead:'o(g) = n. Chứng minh gᵏ = e khi và chỉ khi n là ước của k.',tram:[
 {h:'Chiều dễ là chiều nào?',o:[D('Nếu k = nq thì gᵏ = (gⁿ)<sup>q</sup> = e<sup>q</sup> = e.'),S('Nếu gᵏ = e thì k = n vì o(g) = n.','n là số nhỏ nhất, không phải số duy nhất.')]},
 {h:'Chiều còn lại: gᵏ = e. Dùng công cụ gì?',o:[D('Chia Euclid: k = nq + r với 0 ≤ r < n.'),S('Phân tích k ra thừa số nguyên tố.','Không liên hệ được với tính nhỏ nhất của n.','Ngõ cụt.')]},
 {h:'Suy ra r = 0.',o:[D('gʳ = gᵏ·(gⁿ)<sup>−q</sup> = e. Vì 0 ≤ r < n mà n là số nguyên dương nhỏ nhất có tính chất này nên r = 0.'),T('gʳ = e nên r = 0.','Phải nhắc r < n và tính nhỏ nhất của n.')]}],ket:'Kỹ thuật chia có dư và số nhỏ nhất dùng lại ở Định lý 4.16 và ở Ví dụ 9.13 (iđêan của ℤ).'},
{ten:'Định lý 4.13',lead:'o(g) = n, d = ƯCLN(n, k), n = dn₁, k = dk₁. Chứng minh o(gᵏ) = n₁.',tram:[
 {h:'n₁ và k₁ có quan hệ gì?',o:[D('Nguyên tố cùng nhau, vì đã chia cho ước chung lớn nhất.'),S('n₁ là ước của k₁.','Ví dụ n = 12, k = 8: n₁ = 3, k₁ = 2.')]},
 {h:'(gᵏ)ᵐ = e khi nào?',o:[D('Khi và chỉ khi n | km (Mệnh đề 4.9), tức n₁ | k₁m.'),S('Khi và chỉ khi n | m.','Đó là điều kiện cho g, không phải cho gᵏ.')]},
 {h:'Kết luận.',o:[D('Vì (n₁, k₁) = 1 nên n₁ | k₁m ⇔ n₁ | m. Số nguyên dương m nhỏ nhất là n₁.'),T('n₁ | k₁m nên n₁ | m.','Phải nói rõ dùng (n₁, k₁) = 1, và kết luận về số nhỏ nhất.')]}]},
{ten:'Định lý 4.16',lead:'G = ⟨g⟩, A ≤ G. Chứng minh A xyclic.',tram:[
 {h:'Trường hợp A = {e} thì sao?',o:[D('A = ⟨e⟩ xyclic. Từ đây giả sử A ≠ {e}.'),S('Bỏ qua vì hiển nhiên không xyclic.','{e} = ⟨e⟩ là nhóm xyclic.')]},
 {h:'Chọn phần tử nào để sinh ra A?',o:[D('gᵐ với m là số nguyên dương nhỏ nhất sao cho gᵐ ∈ A.'),S('g.','g chưa chắc thuộc A.'),T('Một phần tử bất kỳ khác e của A.','Trong 2ℤ, phần tử 4 không sinh ra cả 2ℤ.','Chưa đủ tốt.')]},
 {h:'Vì sao có số m như vậy?',o:[D('A có gᵏ ≠ e. Nếu k < 0 thì g⁻ᵏ ∈ A, vì A là nhóm con. Vậy tập các số nguyên dương m với gᵐ ∈ A khác rỗng, nên có số nhỏ nhất.'),S('Vì A hữu hạn.','A có thể vô hạn.')]},
 {h:'Vì sao mọi gᵏ ∈ A đều thuộc ⟨gᵐ⟩?',o:[D('Chia k = mq + r, 0 ≤ r < m. Khi đó gʳ = gᵏ(gᵐ)<sup>−q</sup> ∈ A. Do m nhỏ nhất nên r = 0, vậy gᵏ = (gᵐ)<sup>q</sup>.'),S('Vì m là ước của mọi số nguyên.','Phải dùng phép chia có dư và tính nhỏ nhất của m.')]}]},
{ten:'Bài 4.6',lead:'ab = ba, o(a) = m, o(b) = n hữu hạn và ⟨a⟩ ∩ ⟨b⟩ = {e}. Chứng minh o(ab) = BCNN(m, n).',tram:[
 {h:'(ab)ᵏ bằng gì?',o:[D('(ab)ᵏ = aᵏbᵏ vì ab = ba.'),S('(ab)ᵏ = aᵏbᵏ, luôn đúng trong mọi nhóm.','Sai khi a, b không giao hoán.')]},
 {h:'Giả sử (ab)ᵏ = e. Suy ra gì?',o:[D('aᵏ = b⁻ᵏ ∈ ⟨a⟩ ∩ ⟨b⟩ = {e}, nên aᵏ = e và bᵏ = e.'),S('aᵏ = e và bᵏ = e vì tích bằng e.','Tích bằng e chỉ cho aᵏ = b⁻ᵏ. Phải dùng giao bằng {e}.')]},
 {h:'Kết luận.',o:[D('(ab)ᵏ = e ⇔ m | k và n | k ⇔ BCNN(m, n) | k. Vậy o(ab) = BCNN(m, n).'),S('o(ab) = mn.','Chỉ đúng khi m, n nguyên tố cùng nhau.')]}],ket:'Bỏ giả thiết giao bằng {e} thì sai: lấy b = a⁻¹ với o(a) = m > 1, khi đó ab = e có cấp 1.'}],
bt:[
{ten:'Cấp trong ℤₙ',sinh:()=>{const n=nn(6,40),k=nn(1,n-1);return so(`Trong nhóm cộng ℤ${duoi(n)}, tìm cấp của lớp ${k}.`,n/gcd(n,k),`o = ${n}/ƯCLN(${n}, ${k}) = ${n}/${gcd(n,k)} = ${n/gcd(n,k)}.`)}},
{ten:'Cấp của phép thế',sinh:()=>{const x=xich(),o=x.k.reduce(bcnn);return so(`Tìm cấp của phép thế ${x.t}.`,o,`Các vòng xích rời nhau có độ dài ${x.k.join(', ')}. Cấp là BCNN = ${o}.`)}},
{ten:'Cấp của gᵏ',sinh:()=>{const n=nn(6,60),k=nn(2,70);return so(`Cho o(g) = ${n}. Tìm o(g${mu(k)}).`,n/gcd(n,k),`Định lý 4.13: ${n}/ƯCLN(${n}, ${k}) = ${n}/${gcd(n,k)} = ${n/gcd(n,k)}.`)}},
{ten:'Phần tử sinh',sinh:()=>{const n=rd([6,7,8,9,10,12,14,15,16,18]),D_=day(n).filter(k=>gcd(n,k)===1);return chon(`Chọn mọi phần tử sinh của ℤ${duoi(n)}.`,day(n).map(String),D_,`Là các số nguyên tố cùng nhau với ${n}: ${D_.join(', ')}.`,c=>{const x=c.find(k=>gcd(n,k)!==1);return x!==undefined?`Lớp ${x} có cấp ${n/gcd(n,x)}, chưa phải ${n}.`:'Phần đã chọn đều đúng, nhưng còn thiếu.'})}},
{ten:'Tích trực tiếp',sinh:()=>{const m=nn(4,15),n=nn(4,15),a=nn(1,m-1),b=nn(1,n-1),x=m/gcd(m,a),y=n/gcd(n,b);return so(`Trong ℤ${duoi(m)} × ℤ${duoi(n)}, tìm cấp của phần tử (${a}, ${b}).`,bcnn(x,y),`o(${a}) = ${x}, o(${b}) = ${y}. Cấp của cặp là BCNN(${x}, ${y}) = ${bcnn(x,y)} (Bài 4.8).`)}},
{ten:'Đếm nhóm con',sinh:()=>{const n=rd([6,8,10,12,15,16,18,20,24,28,30,36,40,42,45,48,60]),u=uoc(n);return so(`ℤ${duoi(n)} có bao nhiêu nhóm con?`,u.length,`Mỗi ước dương của ${n} ứng với đúng một nhóm con (Bài 4.12): ${u.join(', ')}.`)}},
{ten:'Đúng hay sai',sinh:kho([
 ['Trong nhóm hữu hạn, mọi phần tử có cấp hữu hạn.',0,'⟨g⟩ hữu hạn nên o(g) hữu hạn.'],['Trong nhóm vô hạn, mọi phần tử khác đơn vị có cấp vô hạn.',1,'Trong ℝ*, −1 có cấp 2.'],['Tích của hai phần tử cấp hữu hạn có cấp hữu hạn.',1,'Bài 4.2: (0 1; −1 0) cấp 4, (0 1; −1 −1) cấp 3, tích có cấp vô hạn.'],['Tích của hai phần tử cấp vô hạn có cấp vô hạn.',1,'Trong ℤ: 1 + (−1) = 0.'],['Trong nhóm Abel, tích của hai phần tử cấp hữu hạn có cấp hữu hạn.',0,'(ab)ᵐⁿ = e khi aᵐ = bⁿ = e.'],['Mọi nhóm Abel đều xyclic.',1,'V₄ Abel nhưng không xyclic.'],['ℚ với phép cộng là nhóm xyclic.',1,'Nếu ℚ = ⟨r⟩, r ≠ 0, thì r/2 không là bội nguyên của r.'],['ℤ₂ × ℤ₃ là nhóm xyclic.',0,'2 và 3 nguyên tố cùng nhau (Bài 4.14).'],['ℤ₂ × ℤ₄ là nhóm xyclic.',1,'Mọi phần tử có cấp là ước của 4, không có phần tử cấp 8.'],['o(ab) = o(ba) với mọi a, b trong một nhóm.',0,'Bài 4.7.'],['o(g⁻¹) = o(g).',0,'(g⁻¹)ᵏ = e ⇔ gᵏ = e.'],['Nếu gⁿ = e thì o(g) = n.',1,'Chỉ suy ra o(g) là ước của n.'],['ℤ có đúng hai phần tử sinh.',0,'Là 1 và −1.'],['Nhóm mà mọi nhóm con khác chính nó đều xyclic thì cũng xyclic.',1,'S₃ và V₄ là phản ví dụ.']],([d,k,v])=>mot(d,[DS[k],DS[1-k]],v,DS))}],
viet:[
{ten:'Bài 4.2',de:['Trong GL₂(ℝ) cho A = (0 1; −1 0), B = (0 1; −1 −1). Tìm cấp của A, B và AB. Rút ra nhận xét.'],barem:[[.25,'Có tính đủ các lũy thừa của A để kết luận cấp 4?'],[.25,'Có tính B², B³ để kết luận cấp 3?'],[.25,'Có tính AB và công thức (AB)ⁿ, có chứng minh?'],[.25,'Có nhận xét về tích hai phần tử cấp hữu hạn?']],giai:['A² = (−1 0; 0 −1) = −I ≠ I, A³ = −A ≠ I, A⁴ = I. Vậy o(A) = 4.','B² = (−1 −1; 1 0) ≠ I, B³ = B²·B = (1 0; 0 1) = I. Vậy o(B) = 3.','AB = (−1 −1; 0 −1). Bằng quy nạp: (AB)ⁿ có hai phần tử trên đường chéo đều là (−1)ⁿ, phần tử góc trên bên phải là (−1)ⁿ·n, phần tử còn lại là 0. Thật vậy, nhân thêm AB thì đường chéo thành (−1)ⁿ⁺¹, góc trên bên phải thành −(−1)ⁿ − (−1)ⁿ·n = (−1)ⁿ⁺¹(n + 1).','Với n ≥ 1, góc trên bên phải khác 0 nên (AB)ⁿ ≠ I. Vậy AB có cấp vô hạn.','Nhận xét: trong nhóm không Abel, tích của hai phần tử cấp hữu hạn có thể có cấp vô hạn.']},
{ten:'Bài 4.7',de:['Chứng minh trong mọi nhóm, o(ab) = o(ba).'],barem:[[.25,'Có hệ thức nối (ab)ⁿ với (ba)ⁿ?'],[.5,'Có chứng minh (ab)ⁿ = e ⇔ (ba)ⁿ = e?'],[.25,'Có xét cả trường hợp cấp vô hạn?']],giai:['Với n ≥ 1: (ba)ⁿ = b(ab)ⁿ⁻¹a. Vì a = b⁻¹(ba) nên cũng có thể viết ba = a⁻¹(ab)a, do đó (ba)ⁿ = a⁻¹(ab)ⁿa.','Nếu (ab)ⁿ = e thì (ba)ⁿ = a⁻¹ea = e. Ngược lại, nếu (ba)ⁿ = e thì a⁻¹(ab)ⁿa = e, suy ra (ab)ⁿ = aea⁻¹ = e.','Vậy tập các số nguyên dương n với (ab)ⁿ = e trùng với tập các số nguyên dương n với (ba)ⁿ = e. Nếu tập này rỗng thì cả hai cấp vô hạn, nếu khác rỗng thì hai cấp bằng số nhỏ nhất của tập. Vậy o(ab) = o(ba).']},
{ten:'Bài 4.9: ℚ và ℤ × ℤ',de:['Chứng minh (ℚ, +) và ℤ × ℤ không phải là nhóm xyclic.'],barem:[[.25,'ℚ: có giả sử ℚ = ⟨r⟩ và nói r ≠ 0?'],[.25,'ℚ: có chỉ ra phần tử không là bội nguyên của r?'],[.5,'ℤ × ℤ: có giả sử sinh bởi (a, b) rồi dẫn tới mâu thuẫn từ hai phần tử (1, 0), (0, 1)?']],giai:['Giả sử ℚ = ⟨r⟩. Vì ℚ ≠ {0} nên r ≠ 0. Số r/2 ∈ ℚ nên có n ∈ ℤ với r/2 = nr, suy ra n = 1/2, vô lý. Vậy ℚ không xyclic.','Giả sử ℤ × ℤ = ⟨(a, b)⟩. Có m ∈ ℤ với (1, 0) = m(a, b), nên ma = 1, mb = 0. Từ ma = 1 suy ra m ≠ 0, do đó b = 0.','Có n ∈ ℤ với (0, 1) = n(a, b), nên nb = 1, trái với b = 0. Vậy ℤ × ℤ không xyclic.']},
{ten:'Định lý 4.16',de:['Phát biểu và chứng minh định lý về nhóm con của nhóm xyclic. Từ đó mô tả các nhóm con của ℤ.'],barem:[[.25,'Có xét riêng nhóm con {e}?'],[.25,'Có chọn số nguyên dương m nhỏ nhất với gᵐ ∈ A, có lý do tồn tại?'],[.25,'Có dùng phép chia có dư để được r = 0?'],[.25,'Có áp dụng cho ℤ: mọi nhóm con là mℤ?']],giai:['Định lý. Mọi nhóm con của một nhóm xyclic là nhóm xyclic.','Chứng minh. Cho G = ⟨g⟩ và A ≤ G. Nếu A = {e} thì A = ⟨e⟩. Giả sử A ≠ {e}. Khi đó có k ≠ 0 với gᵏ ∈ A. Vì A là nhóm con nên g⁻ᵏ ∈ A, do đó có số nguyên dương m với gᵐ ∈ A. Chọn m nhỏ nhất.','Rõ ràng ⟨gᵐ⟩ ⊆ A. Lấy gᵏ ∈ A bất kỳ, chia k = mq + r với 0 ≤ r < m. Ta có gʳ = gᵏ(gᵐ)<sup>−q</sup> ∈ A. Do m nhỏ nhất nên r = 0, vậy gᵏ = (gᵐ)<sup>q</sup> ∈ ⟨gᵐ⟩. Do đó A = ⟨gᵐ⟩.','Áp dụng: ℤ = ⟨1⟩ là nhóm xyclic với phép cộng, nên mọi nhóm con của ℤ có dạng ⟨m⟩ = mℤ. Có thể chọn m ≥ 0 vì ⟨m⟩ = ⟨−m⟩.']}],
sach:[
['Tên gọi','xyclic, cấp o(g)','cyclic, cấp ord(a)','cyclic group (Definition 3.8), order (Definition 3.10)'],
['Mô tả ⟨g⟩ và cấp','ĐL 4.5, MĐ 4.9, HQ 4.10','Gộp trong ĐL 2.8, kèm luôn song ánh với ℤ hoặc ℤ/nℤ','Theorem 3.9: nhóm xyclic đẳng cấu với ℤ hoặc ℤₙ'],
['Cấp của lũy thừa','ĐL 4.13','ĐL 2.12(d)','Không có định lý riêng. Bài tập mục 3.1 có Exercise 3.19 về cấp trong tích trực tiếp'],
['Nhóm con của nhóm xyclic','ĐL 4.16. Mỗi ước một nhóm con để ở Bài 4.11, 4.12','ĐL 2.12: gộp cả ba ý vào một định lý','Theorem 2.2 cho ℤ'],
['Khi nào nói tới đẳng cấu','Để tới Bài 7.13, sau khi có đồng cấu','Viết sẵn công thức ánh xạ ở ĐL 2.8, gọi tên ở Chương 5','Có đẳng cấu trước (Definition 3.3) rồi mới tới nhóm xyclic'],
['Bài để luyện','Bài 4.1–4.15','Bài tập cuối Chương 2','Bài tập sau mục 3.1']]}})();
