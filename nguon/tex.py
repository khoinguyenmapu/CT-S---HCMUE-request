import numpy as np
from PIL import Image, ImageDraw, ImageFilter
R=np.random.default_rng(5)
def noise(n,b,m=None,sx=1,sy=1):
    m=m or n; f=np.fft.fft2(R.standard_normal((m,n))); fy=np.fft.fftfreq(m)[:,None]*m*sy; fx=np.fft.fftfreq(n)[None]*n*sx
    k=np.sqrt(fx**2+fy**2); k[0,0]=1; a=np.real(np.fft.ifft2(f/k**b)); a-=a.mean(); return a/a.std()
def sm(x,a,b): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def emb(h,k): return (np.roll(h,1,0)-np.roll(h,-1,0))*-k+(np.roll(h,1,1)-np.roll(h,-1,1))*-k*.6
def save(a,name,q=88): Image.fromarray(np.clip(a,0,255).astype('uint8')).save(f'tex/{name}.png')
def C(r,g,b): return np.array([r,g,b],float)
N=1024; yy,xx=np.mgrid[0:N,0:N]
# Đá xây: 4 m, 9 hàng
def ashlar():
    d=np.full((N,N),99.); tone=np.zeros((N,N)); hue=np.zeros((N,N)); hs=[128,112,120,96,136,112,128,96,96]; y=0
    wx=noise(N,1.6)*1.6; wy=noise(N,1.6)*1.6
    X=(xx+wx)%N; Y=(yy+wy)%N
    for h in hs:
        cu=[]; x=R.integers(0,150)
        st=x
        while x<st+N-110: cu.append(x); x+=R.integers(130,270)
        cu.append(st+N)
        if cu[-1]-cu[-2]<110: cu.pop(-2)
        inr=(Y>=y)&(Y<y+h); dy=np.minimum(Y-y,y+h-Y)
        for a,b in zip(cu,cu[1:]):
            u=(X-a)%N; m=inr&(u<b-a); dd=np.minimum(dy,np.minimum(u,b-a-u)); d[m]=dd[m]; tone[m]=R.normal(0,.085); hue[m]=np.clip(R.normal(0,.8),-1.1,1.1)
        y+=h
    H=sm(d,0,7)
    n1,n2,n3=noise(N,1.1),noise(N,.55),noise(N,1.9)
    h=H*3+n1*.35*H+n2*.22
    L=.9+tone+.045*n3+.05*n1+emb(h,.085)+.02*n2
    L*=.5+.5*sm(d,.5,9); L*=.93+.07*sm(d,6,26)
    base=C(172,157,135)[None,None]+hue[...,None]*C(5,1,-6); return base*L[...,None]
save(ashlar(),'tuong')
# Đá trơn
n1,n2,n3=noise(512,1.3),noise(512,.5),noise(512,2); L=.93+.045*n1+.03*n2+.035*n3+emb(n1*.6+n2*.3,.05); save((C(178,164,143)[None,None]+n3[...,None]*C(3,0,-4))*L[...,None],'da')
# Sàn bát giác + thoi: 4 m, 4 x 4
def san():
    p=N//4; cx,cy=xx//p,yy//p; u,v=(xx%p)-p/2,(yy%p)-p/2; q=p*.5; s=p*.2
    dc=np.minimum(q-abs(u),q-abs(v)); dg=(2*q-s-(abs(u)+abs(v)))/1.414
    oc=np.minimum(dc,dg); dia=-dg; isd=dg<0
    d=np.where(isd,dia,oc); d=np.where(isd,d,d)
    T=R.normal(0,.085,(5,5)); HU=np.clip(R.normal(0,.7,(5,5)),-1,1); tone=T[cy,cx]; hue=HU[cy,cx]
    ccx,ccy=((xx+p//2)//p)%4,((yy+p//2)//p)%4
    n1,n2,n3=noise(N,1.2),noise(N,.5),noise(N,1.8); L=.93+tone*(~isd)+.06*n1+.04*n3+.025*n2+emb(sm(d,0,5)*3+n1*.3+n2*.2,.07); L*=.42+.58*sm(d,1,5)
    a=C(166,149,124)[None,None]+hue[...,None]*C(9,2,-8); b=C(78,74,76)[None,None]; return np.where(isd[...,None],b,a)*L[...,None]
save(san(),'san')
# Ván gỗ: 4 m, 16 hàng
def go(base,rows=16):
    h=N//rows; r=yy//h; off=R.integers(0,N,rows); ln=R.integers(300,520,rows); d=np.minimum(yy%h,h-yy%h).astype(float); tone=np.zeros((N,N))
    for i in range(rows):
        x=(np.arange(N)+off[i])%N; k=3; sg=x//(N//k+1); t=R.normal(0,.13,k+1); edge=np.minimum(x%(N//k+1),(N//k+1)-x%(N//k+1)); sl=slice(i*h,(i+1)*h); tone[sl]=t[sg]; d[sl]=np.minimum(d[sl],edge[None])
    g=noise(N,1.0,sx=1,sy=.12); g2=noise(N,.6,sx=1,sy=.05); g=np.roll(g,0); gr=noise(N,1.1,sx=6,sy=.35)
    L=.95+tone+.09*gr+.03*g2+emb(sm(d,0,4)*2,.05); L*=.4+.6*sm(d,0,4); return C(*base)[None,None]*L[...,None]
save(go((132,88,54)),'go')
# Vải: vẽ SVG kiểu PIL, phóng 2 lần rồi thu
S=2
def moi(w,h,c): im=Image.new('RGB',(w*S,h*S),c); return im,ImageDraw.Draw(im)
def xong(im,name,k=.05):
    im=im.resize((im.width//S,im.height//S),Image.LANCZOS); a=np.asarray(im).astype(float); m,n=a.shape[:2]
    y,x=np.mgrid[0:m,0:n]; L=1+k*np.sin(x*np.pi/1.5)*np.sin(y*np.pi/1.5)+.035*noise(n,1.2,m)[...] ; save(a*L[...,None],name)
import math
V=(214,168,82); DO=(134,22,34); DA=(88,12,24); XA=(30,44,92); NG=(232,214,176); LU=(24,72,58)
def hoa(d,x,y,r,c,n=8,w=0):
    for i in range(n):
        a=2*math.pi*i/n; X,Y=x+r*.55*math.cos(a),y+r*.55*math.sin(a); d.ellipse([X-r*.27,Y-r*.27,X+r*.27,Y+r*.27],fill=c)
    d.ellipse([x-r*.25,y-r*.25,x+r*.25,y+r*.25],fill=c)
def sao(n,k,r,cx,cy,ph=-math.pi/2): return [(cx+r*math.cos(ph+2*math.pi*i*k/n),cy+r*math.sin(ph+2*math.pi*i*k/n)) for i in range(n+1)]
# Thảm chạy: v lặp
im,d=moi(512,512,DO)
for j in range(-1,5):
    for i in range(5):
        x=(116+i*70)*S; y=(j*128+(64 if i%2 else 0)+32)*S; hoa(d,x,y,30*S,(150,32,42)); d.regular_polygon((x,y,7*S),4,rotation=45,fill=(172,60,52))
for a,b,c in((0,14,DA),(14,22,V),(22,62,(96,14,26)),(62,70,V),(70,74,DA)):
    for s in(0,1): d.rectangle([(a if not s else 512-b)*S,0,(b if not s else 512-a)*S,512*S],fill=c)
for j in range(8):
    for x in(42,470): d.regular_polygon((x*S,(j*64+32)*S,15*S),4,rotation=0,fill=V); d.regular_polygon((x*S,(j*64+32)*S,8*S),4,rotation=0,fill=DA); d.ellipse([(x-4)*S,(j*64-4)*S,(x+4)*S,(j*64+4)*S],fill=V)
xong(im,'tham')
# Tấm vải gom chung 2048 x 1024: 2 thảm trải, 4 thảm treo, 2 cờ
def vien(d,w,h,cs):
    a=0
    for t,c in cs: d.rectangle([a*S,a*S,(w-a)*S,(h-a)*S],fill=c); a+=t
def tham_trai(w,h,c1,c2,n):
    im,d=moi(w,h,c1); vien(d,w,h,[(8,c2),(5,V),(34,c1),(5,V),(6,c2),(1,c1)])
    for i in range(int(w/36)): 
        for y in(30,h-30): hoa(d,(18+i*36)*S,y*S,14*S,V if i%2 else NG,6)
    for i in range(int(h/36)):
        for x in(30,w-30): hoa(d,x*S,(18+i*36)*S,14*S,V if i%2 else NG,6)
    for i in range(3,int(w/32)-2):
        for j in range(3,int(h/32)-2): 
            if (i+j)%2==0: d.regular_polygon((i*32*S+16*S,j*32*S+16*S,6*S),4,fill=c2)
    cx,cy=w/2*S,h/2*S
    for r,c in((150,c2),(140,V),(134,XA if c1!=XA else DO),(92,V),(86,c1)): d.polygon(sao(n,1,r*S,cx,cy),fill=c)
    p=sao(n,(n-1)//2 if n%2 else n//2-1,86*S,cx,cy); 
    for i in range(n): d.line([p[0] if 0 else (cx+86*S*math.cos(2*math.pi*i/n-math.pi/2),cy+86*S*math.sin(2*math.pi*i/n-math.pi/2)),(cx+86*S*math.cos(2*math.pi*(i+3)/n-math.pi/2),cy+86*S*math.sin(2*math.pi*(i+3)/n-math.pi/2))],fill=V,width=5*S)
    hoa(d,cx,cy,34*S,NG,n); return im
def treo(c1,c2,ve):
    w,h=256,512; im,d=moi(w,h,c1); vien(d,w,h,[(6,V),(20,c2),(4,V),(1,c1)])
    for j in range(16):
        for x in(16,240): d.regular_polygon((x*S,(j*32+16)*S,6*S),4,fill=V)
    ve(d,128*S,200*S)
    for i in range(5): hoa(d,(56+i*36)*S,430*S,16*S,V,6)
    d.line([(44*S,395*S),(212*S,395*S)],fill=V,width=3*S); return im
def fano(d,x,y):
    r=74*S; T=[(x+r*math.cos(-math.pi/2+2*math.pi*i/3),y+18*S+r*math.sin(-math.pi/2+2*math.pi*i/3)) for i in range(3)]; M=[((T[i][0]+T[(i+1)%3][0])/2,(T[i][1]+T[(i+1)%3][1])/2) for i in range(3)]; O=(x,y+18*S)
    d.line(T+[T[0]],fill=NG,width=4*S)
    for i in range(3): d.line([T[i],M[(i+1)%3]],fill=NG,width=4*S)
    d.ellipse([O[0]-r/2,O[1]-r/2,O[0]+r/2,O[1]+r/2],outline=NG,width=4*S)
    for p in T+M+[O]: d.ellipse([p[0]-10*S,p[1]-10*S,p[0]+10*S,p[1]+10*S],fill=V)
def cay(n):
    def f(d,x,y):
        A=sao(n,1,76*S,x,y); B=sao(n,1,42*S,x,y); d.line(A,fill=NG,width=4*S); d.line(B,fill=NG,width=4*S)
        for a,b in zip(A,B): d.line([a,b],fill=V,width=4*S)
        for p in A+B: d.ellipse([p[0]-8*S,p[1]-8*S,p[0]+8*S,p[1]+8*S],fill=V)
    return f
def saon(d,x,y):
    for k,c in((5,V),(3,NG)): d.line(sao(12,k,78*S,x,y),fill=c,width=3*S)
    hoa(d,x,y,26*S,V,12)
at=Image.new('RGB',(2048*S,1024*S),DA)
at.paste(tham_trai(512,768,DO,XA,8),(0,0)); at.paste(tham_trai(512,768,XA,DO,12),(512*S,0))
for i,t in enumerate([treo(DO,XA,fano),treo(XA,DA,cay(6)),treo(LU,DA,saon),treo(DA,LU,cay(8))]): at.paste(t,((1024+256*i)*S,0))
im,d=moi(128,384,DO); d.rectangle([64*S,0,128*S,384*S],fill=XA); d.rectangle([0,0,128*S,384*S],outline=V,width=6*S); d.polygon([(34*S,110*S),(94*S,110*S),(94*S,170*S),(64*S,205*S),(34*S,170*S)],fill=V); d.polygon(sao(3,1,24*S,64*S,158*S),fill=DA); at.paste(im,(1024*S,512*S))
# huy hiệu trên tường chiếu nghỉ
im,d=moi(256,256,(70,60,52)); d.polygon([(28*S,20*S),(228*S,20*S),(228*S,130*S),(128*S,240*S),(28*S,130*S)],fill=V); d.polygon([(40*S,32*S),(216*S,32*S),(216*S,126*S),(128*S,224*S),(40*S,126*S)],fill=DO); d.line(sao(3,1,62*S,128*S,112*S)+[],fill=NG,width=6*S)
for p in sao(3,1,62*S,128*S,112*S): d.ellipse([p[0]-11*S,p[1]-11*S,p[0]+11*S,p[1]+11*S],fill=V)
at.paste(im,(1280*S,512*S)); 
# bản đồ trên bàn
im,d=moi(256,256,(214,190,142))
for k in(5,3): d.line(sao(8,k,96*S,128*S,128*S),fill=(120,70,40),width=3*S)
d.ellipse([24*S,24*S,232*S,232*S],outline=(120,70,40),width=4*S); at.paste(im,(1536*S,512*S)); xong(at,'vai',.03)
# Kính màu: 512 x 1024, tô theo lớp ghép của mạng con
def kinh(kieu,seed):
    W,H=512,1024; y,x=np.mgrid[0:H*2,0:W*2]/2.; g=np.random.default_rng(seed)
    pal=[np.array(c,float) for c in((40,84,190),(196,34,48),(236,190,86),(238,228,196),(40,140,120),(120,60,150))]
    u=(x-256)/60; v=(y)/60
    if kieu==0:   # lục giác, 3 lớp của mạng con chỉ số 3
        q=(2/3*u); r=(-u/3+v/math.sqrt(3)); s=-q-r; rq,rr,rs=np.round(q),np.round(r),np.round(s); dq,dr,ds=abs(rq-q),abs(rr-r),abs(rs-s)
        m=(dq>dr)&(dq>ds); rq=np.where(m,-rr-rs,rq); m2=(~m)&(dr>ds); rr=np.where(m2,-rq-rs,rr); c=((rq-rr)%3).astype(int); a,b=q-rq,r-rr; e=np.max([abs(2*a+b),abs(a+2*b),abs(a-b)],0); lead=e>.9; idv=(rq*31+rr*17).astype(int); C3=[0,1,2]
        inn=e<.42; 
    elif kieu==1: # ô vuông, thương 2 x 2
        i,j=np.floor(u+.5),np.floor(v); c=((i%2)+2*(j%2)).astype(int); a,b=abs(u+.5-i-.5),abs(v-j-.5); e=np.maximum(a,b)*2; lead=e>.92; inn=(a+b)<.3; idv=(i*31+j*17).astype(int); C3=[0,2,4,1]
    else:         # tam giác, hai loại hướng
        a=u; b=v*2/math.sqrt(3); p=a-b/2; i,j=np.floor(p),np.floor(b); fp,fb=p-i,b-j; up=fp+fb<1; c=np.where(up,((i+j)%2),2+((i-j)%2)).astype(int); e=np.where(up,1-3*np.minimum(np.minimum(fp,fb),1-fp-fb),1-3*np.minimum(np.minimum(1-fp,1-fb),fp+fb-1)); lead=e>.86; inn=e<.3; idv=(i*31+j*17+up*7).astype(int); C3=[0,5,2,1]
    P=np.array([pal[k] for k in C3]); im=P[c]; im=np.where(inn[...,None],pal[3]*.95,im)
    im*= (0.82+.3*np.random.default_rng(3).random(4096)[idv%4096])[...,None]
    bo=np.minimum(x,W-x); bd=(bo<34); tt=((y//34)%2).astype(int); im=np.where(bd[...,None],np.where(tt[...,None]==0,pal[1],pal[2]),im); lead=np.where(bd,((y%34)<3)|(bo>31),lead)
    rm=np.sqrt((x-256)**2+((y-250)*1.0)**2); th=np.arctan2(y-250,x-256); n=[6,8,12][kieu]; ro=rm<176
    ring=np.digitize(rm,[44,104,160]); sec=np.floor((th/(2*math.pi)+.5)*n*np.where(ring==2,2,1)+(ring%2)*.5); cc=np.choose(ring,[np.full_like(sec,2),sec%2,1+(sec%2)*0+np.where(sec%2==0,2,0),np.full_like(sec,1)]).astype(int); K=np.array([pal[0],pal[2],pal[1],pal[3],pal[4]]); ri=K[np.clip(cc,0,4)]
    fr=((th/(2*math.pi)+.5)*n*np.where(ring==2,2,1)+(ring%2)*.5)%1; arc=np.minimum(fr,1-fr)*2*math.pi*rm/(n*np.where(ring==2,2,1)); lr=(abs(rm-44)<3)|(abs(rm-104)<3)|(abs(rm-160)<3)|(rm>171)|((arc<2)&(ring>0)&(ring<3))
    im=np.where(ro[...,None],ri,im); lead=np.where(ro,lr,lead)
    nz=np.kron(noise(512,1.4,1024),np.ones((2,2))); im=im*(1+.09*nz)[...,None]; im=np.where(lead[...,None],np.array([26,22,24.]),im)
    I=Image.fromarray(np.clip(im,0,255).astype('uint8')).resize((W,H),Image.LANCZOS); return I
for k in range(3): kinh(k,k).save(f'tex/kinh{k}.png')
# Kính quả trám nhạt
W,H=256,512; y,x=np.mgrid[0:H*2,0:W*2]/2.; a,b=(x/32+y/44),(x/32-y/44); e=np.minimum(np.minimum(a%1,1-a%1),np.minimum(b%1,1-b%1)); i=(np.floor(a)*7+np.floor(b)*13).astype(int); P=np.array([(236,232,208),(214,226,224),(240,220,170),(206,222,206),(228,236,240)],float); im=P[i%5]*(.86+.2*np.random.default_rng(1).random(997)[i%997])[...,None]; im=np.where((e<.06)[...,None],40,im); Image.fromarray(np.clip(im,0,255).astype('uint8')).resize((W,H),Image.LANCZOS).save('tex/kinh3.png')
ks=['tuong','san','go','da','tham','vai','kinh0','kinh1','kinh2','kinh3']; s=Image.new('RGB',(1500,620))
for i,k in enumerate(ks): t=Image.open(f'tex/{k}.png').convert('RGB'); t.thumbnail((296,300)); s.paste(t,((i%5)*300,(i//5)*310))
s.save('tex_all.png')
# Giấy dán tường gấm: 1,2 m, ba màu theo ba cánh
for k,(c1,c2) in enumerate([((30,84,66),(46,108,84)),((112,26,40),(140,44,54)),((34,50,98),(52,72,126))]):
    im,d=moi(256,256,c1)
    for x,y in((0,0),(256,0),(0,256),(256,256),(128,128)):
        X,Y=x*S,y*S; d.ellipse([X-46*S,Y-62*S,X+46*S,Y+62*S],outline=c2,width=5*S); hoa(d,X,Y,34*S,c2,6); d.polygon([(X,Y-92*S),(X+13*S,Y-70*S),(X,Y-52*S),(X-13*S,Y-70*S)],fill=c2); d.polygon([(X,Y+92*S),(X+13*S,Y+70*S),(X,Y+52*S),(X-13*S,Y+70*S)],fill=c2); hoa(d,X,Y,11*S,V,6)
    xong(im,f'gam{k}',.03)
