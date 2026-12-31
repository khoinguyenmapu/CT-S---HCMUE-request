import bpy, math, random, numpy as np
from math import pi,cos,sin,sqrt
from mathutils import Matrix, Vector
from mathutils.geometry import tessellate_polygon
random.seed(7)
def lin(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]; return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)
# Nhóm L: mặt lớn, nướng ánh sáng vào ảnh. Nhóm V: chi tiết, nướng vào đỉnh.
MATL=['tuong','san','go','tham','bac','nap','gam0','gam1','gam2']; MATV=['da','tron','vai','gov']; KG=['kinh0','kinh1','kinh2','kinh3']
CO={'tuong':4,'san':4,'go':4,'bac':4,'nap':4,'da':2.6,'tron':1,'tham':1,'vai':1,'gov':2,'gam0':1.2,'gam1':1.2,'gam2':1.2}
class G:
    def __init__(s): s.v=[];s.f=[];s.uv=[];s.mat=[];s.col=[];s.grp=[];s.sm=[]
L,V_,K=G(),G(),G(); M=[Matrix.Identity(4)]; NH=[0]; LUA=[]; DEN=[]
class T:
    def __init__(s,x=0,y=0,z=0,r=0,k=1): s.m=Matrix.Translation((x,y,z))@Matrix.Rotation(r,4,'Z')@Matrix.Scale(k,4)
    def __enter__(s): M.append(M[-1]@s.m)
    def __exit__(s,*a): M.pop()
def add(mat,vs,fs,uvs=None,col='#ffffff',sm=False):
    g=K if mat in KG else L if mat in MATL else V_; b=len(g.v); m=M[-1]; w=[m@Vector(p) for p in vs]; g.v+= [tuple(p) for p in w]; c=lin(col) if isinstance(col,str) else col
    for i,f in enumerate(fs):
        g.f.append([b+j for j in f]); g.mat.append(mat); g.col.append(c); g.grp.append(NH[0]); g.sm.append(sm)
        if uvs: g.uv.append([uvs[i][k] for k in range(len(f))])
        else:
            P=[w[j] for j in f]; n=Vector((0,0,0))
            for k in range(1,len(P)-1): n+=(P[k]-P[0]).cross(P[k+1]-P[0])
            a=max(range(3),key=lambda q:abs(n[q])); s=CO[mat]; g.uv.append([((p.y,p.z) if a==0 else (p.x,p.z) if a==1 else (p.x,p.y)) for p in P]); g.uv[-1]=[(u/s,v/s) for u,v in g.uv[-1]]
def box(mat,x0,x1,y0,y1,z0,z1,col='#ffffff',bo='',chia=0):
    """bo: các mặt bỏ qua, trong x X y Y z Z"""
    F={'x':((x0,y1,z0),(x0,y0,z0),(x0,y0,z1),(x0,y1,z1)),'X':((x1,y0,z0),(x1,y1,z0),(x1,y1,z1),(x1,y0,z1)),'y':((x0,y0,z0),(x1,y0,z0),(x1,y0,z1),(x0,y0,z1)),'Y':((x1,y1,z0),(x0,y1,z0),(x0,y1,z1),(x1,y1,z1)),'z':((x0,y1,z0),(x1,y1,z0),(x1,y0,z0),(x0,y0,z0)),'Z':((x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1))}
    for k,q in F.items():
        if k in bo: continue
        if chia: luoi(mat,q,chia,col)
        else: add(mat,q,[(0,1,2,3)],None,col)
def luoi(mat,q,d,col='#ffffff',uv=None):
    a,b,c,e=[Vector(p) for p in q]; m=max(1,math.ceil((b-a).length/d)); n=max(1,math.ceil((e-a).length/d)); vs=[];uu=[]
    for j in range(n+1):
        for i in range(m+1): s,t=i/m,j/n; vs.append((a*(1-s)+b*s)*(1-t)+(e*(1-s)+c*s)*t); uu.append((s,t))
    fs=[(j*(m+1)+i,j*(m+1)+i+1,(j+1)*(m+1)+i+1,(j+1)*(m+1)+i) for j in range(n) for i in range(m)]
    U=None
    if uv: u0,v0,u1,v1=uv; U=[[(u0+(u1-u0)*uu[k][0],v0+(v1-v0)*uu[k][1]) for k in f] for f in fs]
    add(mat,vs,fs,U,col)
def lathe(mat,pf,x=0,y=0,z=0,n=12,col='#ffffff',sm=True,ph=0,mu=2):
    vs=[(x+r*cos(ph+2*pi*i/n),y+r*sin(ph+2*pi*i/n),z+h) for r,h in pf for i in range(n)]; fs=[];uv=[]; s=CO[mat]
    for j in range(len(pf)-1):
        for i in range(n): k=(i+1)%n; fs.append((j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i)); uv.append([(i/n*mu,pf[j][1]/s),((i+1)/n*mu,pf[j][1]/s),((i+1)/n*mu,pf[j+1][1]/s),(i/n*mu,pf[j+1][1]/s)])
    add(mat,vs,fs,uv,col,sm)
    if pf[-1][0]>.001: add(mat,vs[-n:],[tuple(range(n))],None,col)
def ong(mat,pts,r,n=6,col='#ffffff',kin=False,sm=True):
    P=[Vector(p) for p in pts]; vs=[]; N=len(P); up=Vector((0,0,1)); pre=None
    for i,p in enumerate(P):
        t=(P[(i+1)%N]-P[i-1]) if kin else (P[min(i+1,N-1)]-P[max(i-1,0)]); t.normalize()
        if pre is None: a=t.cross(up if abs(t.z)<.9 else Vector((1,0,0))).normalized()
        else: a=(pre-t*pre.dot(t)).normalized()
        pre=a; b=t.cross(a); vs+=[p+(a*cos(2*pi*k/n)+b*sin(2*pi*k/n))*r for k in range(n)]
    fs=[(i*n+k,((i+1)%N)*n+k,((i+1)%N)*n+(k+1)%n,i*n+(k+1)%n) for i in range(N if kin else N-1) for k in range(n)]
    # hướng pháp tuyến ra ngoài
    add(mat,vs,[f[::-1] for f in fs],None,col,sm)
def cau(mat,x,y,z,r,col='#ffffff',n=12): m=n//2; lathe(mat,[(max(.0005,r*sin(pi*j/m)),-r*cos(pi*j/m)) for j in range(m+1)],x,y,z,n,col)
def vom(u0,u1,zs,p=.1,n=12):
    """nửa trái rồi nửa phải của vòm, từ (u0,zs) lên đỉnh rồi xuống (u1,zs)"""
    w=u1-u0; r=w*(.5+p); mid=(u0+u1)/2; a1=math.acos((mid-u0-r)/r); A=[(u0+r+r*cos(pi+(a1-pi)*i/n),zs+r*sin(pi+(a1-pi)*i/n)) for i in range(n+1)]
    return A+[(u0+u1-u,z) for u,z in A[-2::-1]]
def dinhvom(w,p): r=w*(.5+p); return sqrt(r*r-(w/2-r)**2)
def tuong(O,U,N,outer,holes,th,mat='tuong',cap='nap',capz=None,hai=True):
    """tường phẳng: gốc O, trục ngang U, pháp tuyến mặt trước N, dày th về phía -N"""
    O,U,N=Vector(O),Vector(U),Vector(N); P=lambda u,z,d:O+U*u+Vector((0,0,z))-N*d
    polys=[outer]+holes; fl=[q for p in polys for q in p]; tri=tessellate_polygon([[Vector((u,z,0)) for u,z in p] for p in polys])
    flip=U.cross(Vector((0,0,1))).dot(N)<0
    def gui(d,rv):
        vs=[P(u,z,d) for u,z in fl]; fs=[]
        for t in tri:
            a,b,c=[Vector(fl[i]) for i in t]; ccw=(b-a).cross(c-a)>0; f=t if ccw!=flip else t[::-1]; fs.append(tuple(f if not rv else f[::-1]))
        add(mat,vs,fs)
    gui(0,False)
    if hai: gui(th,True)
    for k,p in enumerate(polys):
        area=sum(p[i][0]*p[(i+1)%len(p)][1]-p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p)))
        for i in range(len(p)):
            a,b=p[i],p[(i+1)%len(p)]; q=[P(*a,0),P(*b,0),P(*b,th),P(*a,th)]
            if (area>0)==(k==0) ^ flip: q=q[::-1]
            top=k==0 and abs(a[1]-b[1])<1e-6 and a[1]>max(x[1] for x in p)-1e-6
            add(cap if top else mat,q,[(0,1,2,3)])
def thanh(mat,A,B,w,h,col='#ffffff'):
    """thanh chữ nhật từ A tới B, đầu cắt đứng"""
    A,B=Vector(A),Vector(B); d=(B-A); s=Vector((-d.y,d.x,0)).normalized()*w/2; u=Vector((0,0,h)); n=max(1,math.ceil(d.length/.6)); vs=[]
    for i in range(n+1): p=A+d*i/n; vs+=[p-s,p+s,p+s+u,p-s+u]
    fs=[(i*4+a,i*4+b,i*4+4+b,i*4+4+a)[::-1] for i in range(n) for a,b in((0,1),(1,2),(2,3),(3,0))]+[(0,1,2,3)[::-1],tuple(n*4+k for k in range(4))]
    add(mat,vs,[f[::-1] for f in fs],None,col)
BPF=[(.075,0),(.075,.05),(.04,.09),(.062,.24),(.045,.4),(.035,.47),(.06,.5),(.06,.56)]
def lancan(A,B,cot=(1,1),h=.95):
    A,B=Vector(A),Vector(B); d=B-A; ln=Vector((d.x,d.y)).length; thanh('da',A,B,.26,.14); thanh('da',A+Vector((0,0,h-.17)),B+Vector((0,0,h-.17)),.3,.17)
    n=max(1,round(ln/.34)); 
    for i in range(n): p=A+d*(i+.5)/n; lathe('da',[(r,.12+z*1.18) for r,z in BPF],p.x,p.y,p.z,7)
    k=max(1,round(ln/2.4)); 
    for i in range(k+1):
        if (i==0 and not cot[0]) or (i==k and not cot[1]): continue
        p=A+d*i/k; box('da',p.x-.17,p.x+.17,p.y-.17,p.y+.17,p.z-.05,p.z+1.02,chia=.5,bo='z'); box('da',p.x-.21,p.x+.21,p.y-.21,p.y+.21,p.z+1.02,p.z+1.1); cau('da',p.x,p.y,p.z+1.2,.12,n=10)
def tru(x,y,z0,zs,z1,r=.3,o=.3):
    """cột chùm: lõi và 4 cột con, đầu cột ở cao độ zs"""
    def th(px,py,q,n):
        m=max(4,int((zs-z0)/.5)); a=[(q*1.9,0),(q*1.9,.14),(q*1.5,.2),(q*1.55,.3),(q,.4)]+[(q,.4+(zs-.4-z0-.4)*i/m) for i in range(1,m+1)]+[(q*1.25,zs-z0-.36),(q*1.1,zs-z0-.3),(q*1.75,zs-z0-.06),(q*1.75,zs-z0)]
        if z1>zs+.05: a+=[(q,zs-z0+.02),(q,(zs+z1)/2-z0),(q,z1-z0)]
        lathe('da',a,px,py,z0,n)
    th(x,y,r,12)
    for a in range(4): th(x+o*cos(pi/4+a*pi/2)*1.25,y+o*sin(pi/4+a*pi/2)*1.25,.115,8)
def lua(x,y,z,k=1): p=M[-1]@Vector((x,y,z)); LUA.append((p.x,p.y,p.z,k))
def den(x,y,z,w,r=.12,c=(1,.62,.3)): p=M[-1]@Vector((x,y,z)); DEN.append((tuple(p),w,r,c))
SAT='#3a342f'; VG='#c9983f'; GO='#6b4426'; GO2='#4d2f1a'; NEN='#f3e6c4'
def nen(x,y,z,h=.2,k=1): lathe('tron',[(.028*k**.5,0),(.026*k**.5,h)],x,y,z,6,NEN); lua(x,y,z+h+.05,k)
def denchum(x,y,z,r,n,zt,w):
    P=lambda a,q,h:(x+q*cos(a),y+q*sin(a),z+h)
    for h,t in((0,.035),(.2,.03)): ong('tron',[P(2*pi*i/28,r,h) for i in range(28)],t,5,SAT,True)
    for i in range(28): a=2*pi*i/28; ong('tron',[P(a,r,0),P(a,r,.2)],.012,4,VG)
    for i in range(n): a=2*pi*(i+.5)/n; lathe('tron',[(.02,-.05),(.09,0),(.09,.03)],*P(a,r+.12,.2)[:2],z+.2,8,VG); ong('tron',[P(a,r,.1),P(a,r+.12,.2)],.02,4,SAT); nen(*P(a,r+.12,.23),.24,1.2)
    for i in range(4): a=pi/2*i+pi/4; ong('tron',[P(a,r,.2),P(a,.08,r*1.2)],.018,4,SAT); ong('tron',[P(a,r,0),P(a,r*.4,-.35*r),P(a,.03,-.5*r)],.02,4,SAT)
    cau('tron',x,y,z-.5*r,.08,VG,8); cau('tron',x,y,z+r*1.2,.1,SAT,8); ong('tron',[(x,y,z+r*1.2),(x,y,zt)],.025,5,SAT)
    for i in range(4): a=pi/2*i; den(*P(a,r*.8,.62),w/4)
def cotden(x,y,w=26,h=1.45):
    lathe('tron',[(.2,0),(.2,.03),(.05,.09),(.03,.2),(.03,h*.55),(.05,h*.58),(.025,h*.62),(.02,h)],x,y,M and 0,8,SAT)
    for i in range(5): a=2*pi*i/5; px,py=x+.24*cos(a),y+.24*sin(a); ong('tron',[(x,y,h*.78),(x+.17*cos(a),y+.17*sin(a),h*.8),(px,py,h)],.013,4,SAT); lathe('tron',[(.05,0),(.05,.02)],px,py,h,6,VG); nen(px,py,h+.02,.14,.8)
    nen(x,y,h,.2,.8); den(x,y,h+.42,w,.15)
def duoc(x,y,z,nx,ny,w=30):
    ong('tron',[(x,y,z),(x+nx*.24,y+ny*.24,z+.04),(x+nx*.26,y+ny*.26,z+.3)],.025,5,SAT); lathe('tron',[(.03,0),(.1,.14),(.09,.16)],x+nx*.26,y+ny*.26,z+.28,8,SAT); lua(x+nx*.26,y+ny*.26,z+.56,2.4); den(x+nx*.36,y+ny*.36,z+.72,w,.14)
# ---------------------------------------------------------------- đồ đạc (gốc ở sàn, mặt trước nhìn về -y)
def ban(w,d,h=.78,c=GO):
    box('tron',-w/2,w/2,-d/2,d/2,h-.07,h,c,chia=.45); box('tron',-w/2+.1,w/2-.1,-d/2+.1,d/2-.1,h-.2,h-.07,GO2,'zZ',.5)
    for a in(-1,1):
        for b in(-1,1): lathe('tron',[(.07,0),(.05,.1),(.08,.3),(.05,.5),(.07,h-.2)],a*(w/2-.17),b*(d/2-.17),0,7,GO2)
def ghe(x,y,r):
    with T(x,y,0,r):
        box('tron',-.24,.24,-.24,.24,.44,.5,'#7a1f28'); box('tron',-.25,.25,.2,.26,.5,1.15,GO2); box('tron',-.17,.17,.185,.2,.6,1.05,'#7a1f28')
        for a in(-.21,.21):
            for b in(-.21,.21): box('tron',a-.03,a+.03,b-.03,b+.03,0,.45,GO2)
SACHM=['#6d1f24','#7a3b1e','#2c4a3c','#27395e','#8a6a35','#4a2332','#5b4a35','#a07d45']
def tusach(w=1.8,h=2.6,d=.42):
    box('tron',-w/2,-w/2+.07,-d,0,0,h,GO,chia=.6); box('tron',w/2-.07,w/2,-d,0,0,h,GO,chia=.6); luoi('tron',((-w/2,-.03,0),(w/2,-.03,0),(w/2,-.03,h),(-w/2,-.03,h)),.5,GO2); box('tron',-w/2-.06,w/2+.06,-d-.06,0,h,h+.12,GO,chia=.6); box('tron',-w/2,w/2,-d-.02,0,0,.14,GO2)
    n=int((h-.2)/.42)
    for j in range(n):
        z=.14+j*.42; box('tron',-w/2+.07,w/2-.07,-d,-.03,z-.03 if j else z,z+.02,GO,'xXY'); x=-w/2+.09
        while x<w/2-.16:
            t=random.uniform(.045,.085)*1.25; hh=random.uniform(.26,.35); c=random.choice(SACHM)
            if random.random()<.06: x+=.12; continue
            box('tron',x,x+t-.006,-d+.05+random.uniform(0,.04),-.06,z+.02,z+.02+hh,c,'zY'); box('tron',x+.004,x+t-.01,-d+.045,-d+.06,z+.06+hh*.6,z+.075+hh*.6,VG,'zZxXY') if random.random()<.5 else None; x+=t
def thangg(h=2.4):
    for a in(-.22,.22): ong('tron',[(a,-.9,0),(a,-.45,h)],.03,5,GO)
    for i in range(1,9): t=i/9; ong('tron',[(-.22,-.9+.45*t,h*t),(.22,-.9+.45*t,h*t)],.02,5,GO)
def treotuong(k,w=1.3,h=2.3,z=1.2):
    u=(1024+256*k)/2048; luoi('vai',((-w/2,-.05,z),(w/2,-.05,z),(w/2,-.05,z+h),(-w/2,-.05,z+h)),.3,uv=(u,.5,u+.125,1)); ong('tron',[(-w/2-.15,-.07,z+h+.02),(w/2+.15,-.07,z+h+.02)],.03,6,VG)
def co(w=.7,h=2.1,z=1.2): luoi('vai',((-w/2,-.06,z),(w/2,-.06,z),(w/2,-.06,z+h),(-w/2,-.06,z+h)),.3,uv=(.5,.125,.5625,.5)); ong('tron',[(-w/2-.1,-.07,z+h+.02),(w/2+.1,-.07,z+h+.02)],.025,6,VG)
def thamtrai(k,w,h): luoi('vai',((-w/2,-h/2,.012),(w/2,-h/2,.012),(w/2,h/2,.012),(-w/2,h/2,.012)),.3,uv=(.25*k,.25,.25*k+.25,1))
def losuoi():
    box('bac',-1.05,-.72,-.6,0,0,1.25); box('bac',.72,1.05,-.6,0,0,1.25); box('bac',-1.2,1.2,-.72,0,1.25,1.47); box('bac',-1.05,1.05,-.5,0,1.47,1.6)
    luoi('tron',((-.72,-.04,0),(.72,-.04,0),(.72,-.04,1.25),(-.72,-.04,1.25)),.25,'#2a211b'); luoi('tron',((-.72,-.6,.02),(.72,-.6,.02),(.72,0,.02),(-.72,0,.02)),.25,'#3a2e26')
    q=[(-.95,-.45,1.6),(.95,-.45,1.6),(.6,-.3,4.2),(-.6,-.3,4.2)]; luoi('bac',q,.5); luoi('bac',((-.95,0,1.6),(-.95,-.45,1.6),(-.6,-.3,4.2),(-.6,0,4.2)),.5); luoi('bac',((.95,-.45,1.6),(.95,0,1.6),(.6,0,4.2),(.6,-.3,4.2)),.5); luoi('bac',((-.6,-.3,4.2),(.6,-.3,4.2),(.6,0,4.2),(-.6,0,4.2)),.5)
    for a,b,r in((-.35,.3,.1),(-.3,.35,-.1),(-.2,.25,.02)): ong('tron',[(a,-.35+r,.12+abs(r)*.8),(b,-.35-r,.14+abs(r)*.8)],.06,7,'#3b2416')
    for x,z,k in((-.22,.35,5),(.02,.45,7),(.24,.33,5),(-.05,.3,5)): lua(x,-.36,z,k)
    den(0,-.42,.42,95,.22,(1,.45,.14)); 
    for x in(-.9,-.75,.85): nen(x,-.55,1.6-.13,.16,.8)
    luoi('vai',((-.38,-.56+.04,1.95),(.38,-.5+.0,1.95),(.38,-.42,2.75),(-.38,-.42,2.75)),.3,uv=(1280/2048,.25,1536/2048,.5))
def giuong():
    box('tron',-.95,.95,-1.1,1.1,.25,.55,GO,chia=.5); box('tron',-.9,.9,-1.05,1.05,.55,.78,'#e8dcc4',chia=.4); box('tron',-.93,.93,-1.12,.35,.6,.82,'#8c1f2c',chia=.35)
    for a in(-.42,.42): box('tron',a-.34,a+.34,.55,.95,.78,.95,'#f3ebdb',chia=.3)
    for a in(-.93,.93):
        for b in(-1.08,1.08): lathe('tron',[(.06,0),(.045,.4),(.06,.9),(.04,1.5),(.05,2.35)],a,b,0,7,GO2)
    box('tron',-1.02,1.02,-1.18,1.18,2.35,2.47,GO,chia=.5)
    for a in(-1.0,1.0): luoi('tron',((a,-1.16,2.1),(a,1.16,2.1),(a,1.16,2.36),(a,-1.16,2.36))[::1 if a>0 else -1],.4,'#8c1f2c')
    luoi('tron',((-1,-1.17,2.1),(1,-1.17,2.1),(1,-1.17,2.36),(-1,-1.17,2.36)),.4,'#8c1f2c'); luoi('tron',((-.95,1.05,.5),(.95,1.05,.5),(.95,1.05,2.36),(-.95,1.05,2.36)),.4,'#701522')
    for a in(-.9,.9):
        for b in(-1.03,1.0): lathe('tron',[(.13,.35),(.08,1.1),(.14,1.6),(.17,2.3)],a,b,0,8,'#7c1a28')
def hiepsi(k=1.,be=.5):
    A='#8e8c88'
    if be: box('bac',-.36,.36,-.36,.36,0,.1); box('bac',-.3,.3,-.3,.3,.1,be); box('bac',-.36,.36,-.36,.36,be,be+.08)
    with T(0,0,be+(.08 if be else 0),0,k):
        for a in(-.11,.11): lathe('tron',[(.075,0),(.065,.08),(.06,.4),(.085,.46),(.07,.52),(.095,.85)],a,0,0,8,A); box('tron',a-.055,a+.055,-.2,.05,0,.08,A)
        lathe('tron',[(.22,.8),(.17,.95),(.155,1.02),(.21,1.25),(.22,1.4),(.12,1.5),(.07,1.54)],0,0,0,12,A); lathe('tron',[(.165,.99),(.175,1.03)],0,0,0,12,VG)
        for a in(-1,1): cau('tron',a*.26,0,1.4,.105,A,10); ong('tron',[(a*.28,0,1.38),(a*.33,-.06,1.12),(a*.05,-.27,1.02)],.055,7,A)
        lathe('tron',[(.1,1.52),(.125,1.6),(.125,1.72),(.08,1.83),(.005,1.88)],0,0,0,12,A); box('tron',-.09,.09,-.135,-.1,1.66,1.685,'#191614'); 
        ong('tron',[(0,-.29,.05),(0,-.29,1.0)],.022,4,'#b9b7b2'); ong('tron',[(-.14,-.29,1.0),(.14,-.29,1.0)],.02,5,VG); ong('tron',[(0,-.29,1.0),(0,-.29,1.2)],.018,5,GO2)
def bucgiang():
    lathe('tron',[(.22,0),(.2,.06),(.06,.12),(.05,.95),(.1,1.0)],0,0,0,8,GO2); q=((-.32,-.22,.98),(.32,-.22,.98),(.32,.2,1.2),(-.32,.2,1.2)); luoi('tron',q,.4,GO); luoi('tron',[(x*.85,y*.8,z+.03) for x,y,z in q],.4,'#efe2c2')
def ruong(w=.9): box('tron',-w/2,w/2,-.3,.3,0,.5,GO,chia=.4); box('tron',-w/2-.03,w/2+.03,-.33,.33,.5,.62,GO2,chia=.4); [box('tron',a-.03,a+.03,-.34,.34,0,.63,VG) for a in(-w*.3,w*.3)]
def tubay(): box('tron',-.9,.9,-.5,0,0,.95,GO,chia=.4); box('tron',-.96,.96,-.55,0,.95,1.02,GO2,chia=.4); [box('tron',a-.35,a+.35,-.52,-.5,.12,.85,GO2) for a in(-.43,.43)]; nen(-.6,-.25,1.02,.2,.9); nen(-.45,-.3,1.02,.14,.8); lathe('tron',[(.08,0),(.14,.12),(.06,.25),(.08,.3)],.5,-.25,1.02,10,VG)
# đa diện
PH=(1+sqrt(5))/2
def dadien(ten,r,x,y,z,col,ph=0):
    import bmesh
    if ten=='tu': P=[(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)]
    if ten=='lp': P=[(a,b,c) for a in(-1,1) for b in(-1,1) for c in(-1,1)]
    if ten=='bat': P=[(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)]
    if ten=='hai': P=[p for a in(-1,1) for b in(-PH,PH) for p in((0,a,b),(a,b,0),(b,0,a))]
    if ten=='muoi2': P=[(a,b,c) for a in(-1,1) for b in(-1,1) for c in(-1,1)]+[p for a in(-1/PH,1/PH) for b in(-PH,PH) for p in((0,a,b),(a,b,0),(b,0,a))]
    q=sqrt(sum(t*t for t in P[0])); R=Matrix.Rotation(ph,3,'Z')@Matrix.Rotation(.5,3,'X'); bm=bmesh.new(); [bm.verts.new(R@Vector(p)*(r/q)) for p in P]; bmesh.ops.convex_hull(bm,input=bm.verts); bmesh.ops.dissolve_limit(bm,angle_limit=.02,verts=bm.verts,edges=bm.edges); bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS'); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.verts.index_update(); bm.normal_update()
    for f in bm.faces:
        P_=[v.co+Vector((x,y,z)) for v in f.verts]; c_=sum(P_,Vector())/len(P_); I_=[p+(c_-p)*.13 for p in P_]; n_=len(P_)
        add('tron',P_+I_+[c_],[(k,(k+1)%n_,n_+(k+1)%n_,n_+k) for k in range(n_)]+[(n_+k,n_+(k+1)%n_,2*n_) for k in range(n_)],None,col)
    for e in bm.edges: ong('tron',[tuple(v.co*1.005+Vector((x,y,z))) for v in e.verts],.018*r/.4,4,VG)
def be(x,y,ten,col):
    lathe('da',[(.34,0),(.34,.1),(.24,.16),(.2,.3),(.2,.75),(.26,.86),(.33,.92),(.33,1)],x,y,0,14)
    if ten=='xuyen': ong('tron',[(x+.24*cos(2*pi*i/24),y,1.42+.24*sin(2*pi*i/24)) for i in range(24)],.09,10,col,True)
    else: dadien(ten,.38,x,y,1.42,col,x*3+y)
def vong(x,y,z,R,r,col,ng=0,xoay=0,n=32): A=Matrix.Rotation(xoay,3,'Z')@Matrix.Rotation(ng,3,'X'); ong('tron',[Vector((x,y,z))+A@Vector((R*cos(2*pi*i/n),R*sin(2*pi*i/n),0)) for i in range(n)],r,8,col,True)
# mô hình của 11 bài, đặt trên bệ tròn
XD,XL,HV,DO,NG='#2f62c4','#1f8f5f','#e0a93a','#c22f3f','#efe3c8'
def mohinh(n):
    lathe('da',[(.98,0),(.98,.1),(.88,.16),(.88,.42),(.96,.5),(.96,.56)],0,0,0,28,mu=6); lathe('tron',[(.9,.562),(.9,.575)],0,0,0,28,VG); NH[0]=n; z=.58
    if n==1:
        B=[[0,1,2,3],[1,2,3,0],[2,3,0,1],[3,0,1,2]]; c=[HV,XD,XL,DO]
        for i in range(4):
            for j in range(4): k=B[i][j]; box('tron',-.6+j*.3,-.6+j*.3+.28,.6-i*.3-.28,.6-i*.3,z,z+.12+k*.16,c[k],'z')
    if n==2:
        A=[(.62*cos(pi/2+2*pi*i/3),.62*sin(pi/2+2*pi*i/3),z+.2) for i in range(3)]; t=(0,0,z+1.05)
        for i in range(3): ong('tron',[A[i],A[(i+1)%3]],.05,8,VG); ong('tron',[A[i],t],.035,8,NG); cau('tron',*A[i],.17,[XD,XL,DO][i],16)
        cau('tron',*t,.17,HV,16)
    if n==3:
        P={'e':(0,0,z+.12),'a':(-.5,0,z+.5),'b':(-.17,.0,z+.5),'c':(.17,0,z+.5),'d':(.5,0,z+.62),'g':(0,0,z+1.08)}
        for a,b in('ea','eb','ec','ed','ag','bg','cg','dg'): ong('tron',[P[a],P[b]],.03,7,VG)
        for k,c in zip('eabcdg',[NG,XD,XD,XD,XL,DO]): cau('tron',*P[k],.13 if k!='g' else .18,c,16)
    if n==4:
        with T(0,0,0): 
            vong(0,.1,z+.78,.62,.045,VG,pi/2); lathe('tron',[(.3,0),(.2,.12),(.06,.2)],0,.1,z,14,VG)
            for i in range(12): a=pi/2-2*pi*i/12; cau('tron',.62*cos(a),.1,z+.78+.62*sin(a),.095 if i%3==0 else .07,DO if i%3==0 else NG,12)
            ong('tron',[(0,.04,z+.78),(.5*cos(pi/6),.04,z+.78+.5*sin(pi/6))],.035,6,XD); cau('tron',0,.06,z+.78,.08,HV,10)
    if n==5:
        for i,c in enumerate([XD,XL,HV]):
            box('tron',-.62,.62,-.6+i*.42,-.6+i*.42+.38,z,z+.16+i*.2,c,'z',.3)
            for x in(-.34,.34): cau('tron',x,-.41+i*.42,z+.3+i*.2,.15,['#7fa8f0','#6fd0a0','#f6d488'][i],16)
    if n==6:
        for i in range(2):
            for j in range(2): 
                c=[[XD,HV],[XL,DO]][i][j]
                for a in range(2):
                    for b in range(2): box('tron',-.62+j*.68+a*.28,-.62+j*.68+a*.28+.26,-.62+i*.68+b*.28,-.62+i*.68+b*.28+.26,z,z+.3+.2*((a+b)%2)+.25*i,c,'z')
    if n==7:
        for x,q,c in((-.42,.4,XD),(.48,.28,DO)): lathe('tron',[(q,0),(q,.12)],x,0,z,20,NG)
        for i in range(4): a=pi/4+pi/2*i; p=(-.42+.24*cos(a),.24*sin(a),z+.22); cau('tron',*p,.1,[XD,HV][i%2],12); t=(.48+(.12 if i%2 else -.12),0,z+.2); ong('tron',[tuple(p[k]*(1-s)+t[k]*s+(.55*4*s*(1-s) if k==2 else 0) for k in range(3)) for s in[q/12 for q in range(13)]],.018,5,VG)
        for a,c in((-.12,XD),(.12,HV)): cau('tron',.48+a,0,z+.22,.11,c,12)
    if n==8: vong(-.24,0,z+.55,.42,.085,HV,pi/2,.35); vong(.24,0,z+.5,.42,.085,XD,pi/2-.5,-.7); lathe('tron',[(.3,0),(.18,.1)],0,0,z,16,VG)
    if n==9:
        for i in range(-3,4):
            for j in range(-3,4):
                if i*i+j*j>13: continue
                k=(i+2*j)%5==0; ong('tron',[(i*.2,j*.2,z),(i*.2,j*.2,z+(.45 if k else .1))],.014,4,VG); cau('tron',i*.2,j*.2,z+(.5 if k else .14),.085 if k else .055,DO if k else NG,10)
    if n==10:
        vong(-.42,0,z+.42,.32,.07,XL,pi/2,.2); vong(.42,0,z+.42,.32,.07,HV,pi/2,-.2)
        for s in(-.12,0,.12): ong('tron',[(-.42+.84*t,s,z+.75+.45*4*t*(1-t)) for t in[q/14 for q in range(15)]],.02,5,VG)
    if n==11: dadien('hai',.5,0,0,z+.62,XD); vong(0,0,z+.62,.72,.025,VG,.5); vong(0,0,z+.62,.72,.025,VG,-.6,.6); lathe('tron',[(.24,0),(.08,.12)],0,0,z,12,VG)
    NH[0]=0
def san_(m,x0,x1,y0,y1,z,d=4.5):
    nx,ny=max(1,round((x1-x0)/d)),max(1,round((y1-y0)/d)); vs=[(x0+(x1-x0)*i/nx,y0+(y1-y0)*j/ny,z) for j in range(ny+1) for i in range(nx+1)]; add(m,vs,[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)])
def cua(c,w,zb,zs,p=.35): return [(c-w/2,zb)]+vom(c-w/2,c+w/2,zs,p)+[(c+w/2,zb)]
def khung(O,U,N,c,w,zb,zs,p,g,tr=1,no=.3):
    O,U,N=Vector(O),Vector(U),Vector(N); P=lambda u,z,d:tuple(O+U*u+Vector((0,0,z))-N*d); a=cua(c,w,zb,zs,p); h=dinhvom(w,p); n=len(a); top=zs+h
    poly=[P(u,z,no) for u,z in a]; uv=[((u-c)/w+.5,(z-zb)/(top-zb)) for u,z in a]
    if g=='kinh3': uv=[((u-c)/1.2,(z-zb)/2.4) for u,z in a]
    idx=tuple(range(n)); f=(Vector(poly[1])-Vector(poly[0])).cross(Vector(poly[-1])-Vector(poly[0])); idx=idx if f.dot(N)>0 else idx[::-1]; add(g,poly,[idx],[[uv[i] for i in idx]])
    ong('da',[P(u,z,-.02) for u,z in [(c-w/2-.05,zb)]+vom(c-w/2-.05,c+w/2+.05,zs,p)+[(c+w/2+.05,zb)]],.09 if w<2 else .13,7)
    if tr==1: ong('da',[P(c,zb,no-.06),P(c,zs+h*.35,no-.06)],.045,6); [ong('da',[P(u,z,no-.06) for u,z in vom(l,l+w/2,zs,.3,6)],.035,5) for l in(c-w/2,c)]
    if tr==2:
        for u in(c-w/4,c,c+w/4): ong('da',[P(u,zb,no-.08),P(u,zs-.35 if u!=c else zs-.1,no-.08)],.05,6)
        for i in range(4): ong('da',[P(u,z,no-.08) for u,z in vom(c-w/2+i*w/4,c-w/2+(i+1)*w/4,zs-.75,.3,6)],.04,5)
        ong('da',[P(c+w*.345*cos(2*pi*i/28),zb+(top-zb)*(1-250/1024)+w*.345*sin(2*pi*i/28),no-.1) for i in range(28)],.07,7,kin=True)
    b=P(c,zb,0); thanh('bac',P(c-w/2-.15,zb-.12,-.06),P(c+w/2+.15,zb-.12,-.06),.3,.12)
def thamchay(pts,Uo,w):
    """pts: đường gấp khúc giữa thảm; Uo: hướng ngang"""
    U=Vector(Uo); P=[Vector(p) for p in pts]; l=0
    for a,b in zip(P,P[1:]):
        d=(b-a).length; k=max(1,math.ceil(d/2.4))
        for i in range(k): p,q_=a+(b-a)*i/k,a+(b-a)*(i+1)/k; v0,v1=(l+d*i/k)/w,(l+d*(i+1)/k)/w; add('tham',(p-U*w/2,p+U*w/2,q_+U*w/2,q_-U*w/2),[(0,1,2,3)],[[(0,v0),(1,v0),(1,v1),(0,v1)]])
        l+=d

# ================================================================ KIẾN TRÚC (khung nhìn cố định, chính diện)
TH=math.radians(18); LW=21.5; RB,YB=8.0,16.6; q=lambda m,*p:add(m,p,[tuple(range(len(p)))])
FL=(-RB-LW*sin(TH),YB-LW*cos(TH)); WL=lambda:T(FL[0],FL[1],0,pi/2-TH); WR=lambda:T(RB,YB,0,-(pi/2-TH)); WB=lambda:T(0,YB,0,0)
CL=[4.7,8.9,13.1,17.3]; CR=[4.2,8.4,12.6,16.8]; CB=[-5.1,0,5.1]; GL,GR=10.3,11.2
CUA={}
def ghicua(n,c,w,z,h):
    m=M[-1]; f=lambda x,y:[round(v,4) for v in (m@Vector((x,y,z)))]
    d=(m.to_3x3()@Vector((0,1,0))); CUA[n]={'c':f(c,0),'d':[round(d.x,5),round(d.y,5)],'a':f(c-w/2,.16),'b':f(c+w/2,.16),'w':w,'h':h}
def canh(n,k,c,w,zb,zs,p,mau='#ffffff'):
    """một cánh cửa gỗ (k=0 trái, 1 phải) với đai sắt, vòng tay nắm"""
    NH[0]=100+2*k_n(n)+k; r=w*(.5+p); H=lambda u:zs+sqrt(max(0,r*r-(r-(w/2-abs(u-c)))**2)); a,b=(c-w/2+.015,c-.008) if k==0 else (c+.008,c+w/2-.015); nu=max(5,int(w*4)); nz=max(8,int((zs-zb)*4)); y0,y1=.12,.2
    U=[a+(b-a)*i/nu for i in range(nu+1)]; vs=[(u,y0,zb+.01+(H(u)-.02-zb)*j/nz) for j in range(nz+1) for u in U]; vb=[(x,y1,z) for x,y,z in vs]; W_=nu+1
    fs=[(j*W_+i,j*W_+i+1,(j+1)*W_+i+1,(j+1)*W_+i) for j in range(nz) for i in range(nu)]; uv=lambda V:[[(V[m][2]/2,V[m][0]/1.6) for m in f] for f in fs]
    add('gov',vs,fs,uv(vs),mau); add('gov',vb,[f[::-1] for f in fs],[x[::-1] for x in uv(vb)],mau)
    e=b if k==0 else a; Q=[(e,y0,zb),(e,y1,zb),(e,y1,H(e)-.02),(e,y0,H(e)-.02)]; luoi('tron',Q if k==0 else Q[::-1],.4,GO2)
    dd=.05; bo=[(U[0]+dd,zb+.06)]+[(max(U[0]+dd,min(U[-1]-dd,u)),H(max(U[0]+dd,min(U[-1]-dd,u)))-.09) for u in U]+[(U[-1]-dd,zb+.06)]
    ong('tron',[(u,y0-.005,z) for u,z in bo],.035,5,GO2,True)
    hg=a if k==0 else b; ln=(b-a)*.86
    for f in(.14,.5,.86): z=zb+(zs-zb)*f*1.12; x0,x1=(hg,hg+ln) if k==0 else (hg-ln,hg); box('tron',x0,x1,y0-.025,y0,z-.035,z+.035,SAT,'Y',.3); e2=x1 if k==0 else x0; cau('tron',e2,y0-.02,z,.055,SAT,8); [cau('tron',x0+(x1-x0)*t,y0-.03,z,.022,VG,6) for t in(.15,.4,.65,.9)]
    xh=(b-.16) if k==0 else (a+.16); zh=zb+1.12; lathe('tron',[(.001,0),(.05,0)],xh,y0-.02,zh,8,VG); vong(xh,y0-.05,zh-.07,.085,.014,VG,pi/2,0,18); cau('tron',xh,y0-.04,zh+.015,.035,VG,8)
    NH[0]=0
k_n=lambda n:{'bt':12,'tv':13}.get(n,n)
def song(c,w,zb,zs,p,y=.16):
    r=w*(.5+p); H=lambda u:zs+sqrt(max(0,r*r-(r-(w/2-abs(u-c)))**2)); n=max(2,round(w/.24)); top=H(c)
    for i in range(1,n): u=c-w/2+w*i/n; ong('tron',[(u,y,zb),(u,y,(zb+H(u))/2),(u,y,H(u))],.014 if w<1 else .02,4,SAT)
    k=round((top-zb)/.32)
    for i in range(1,k): z=zb+(top-zb)*i/k; h=w/2 if z<zs else r-w*p-0 if 0 else max(.02,w/2-(r-sqrt(max(0,r*r-(z-zs)**2)))) ; ong('tron',[(c-h,y,z),(c+h,y,z)],.012 if w<1 else .016,4,SAT)
def vien_(c,w,zb,zs,p,r=.09,san=False):
    pts=[(c-w/2-.05,zb)]+vom(c-w/2-.05,c+w/2+.05,zs,p)+[(c+w/2+.05,zb)]; ong('da',[(u,-.02,z) for u,z in pts],r,7)
    if not san: thanh('bac',(c-w/2-.16,-.07,zb-.13),(c+w/2+.16,-.07,zb-.13),.3,.13)
DP=(2.1,4.98,6.75,.2); WP=(.62,5.95,7.35,.35)
def canhnha(cs,ns,x0,x1,g=None,ten=None,tren=9.6):
    """mặt tiền một cánh: cửa phòng tầng 1 và cửa phòng dưới sảnh"""
    H=[]; w,zb,zs,p=DP
    for c in cs:
        H.append([(c-w/2,zb)]+vom(c-w/2,c+w/2,zs,p)+[(c+w/2,zb)])
        for s in(-1,1): H.append(cua(c+s*1.6,*WP))
    pts=[(x0,0),(x0,tren),(x1,tren),(x1,0)][::-1]
    if g:
        pts=[(x0,0),(g-1.5,0)]+vom(g-1.5,g+1.5,2.3,.1)+[(g+1.5,0),(x1,0),(x1,tren),(x0,tren)]; GW=[(g+d,1.5,1.0,2.5,.3) for d in(-6.1,-3.3,3.3,6.1)]
        for h in GW: H.append(cua(*h))
    else: pts=[(x0,4.7),(x1,4.7),(x1,tren),(x0,tren)]
    if g or tren<9.7: tuong((0,0,0),(1,0,0),(0,-1,0),pts,[h[::-1] for h in H],.35,hai=False)
    for c,n in zip(cs,ns):
        vien_(c,w,zb,zs,p,.1,True); vien_(c,w+.3,zb,zs,p,.05,True); ghicua(n,c,w,5.0,3.1)
        for k in(0,1): canh(n,k,c,w,5.0,zs,p)
        for s in(-1,1): vien_(c+s*1.6,*WP,.045); song(c+s*1.6,*WP)
    if g:
        vien_(g,3,0,2.3,.1,.14,True); vien_(g,3.4,0,2.3,.1,.07,True); ghicua(ten,g,3,0,3.9)
        for k in(0,1): canh(ten,k,g,3,.01,2.3,.1)
        for h in GW: vien_(*h,.08); song(*h)
def phong(c,k,zb=5.0,b=2.04,y1=5.2,h=3.4):
    x0,x1,y0,zt=c-b,c+b,.35,zb+h; g=f'gam{k}'; zl=zb+1.05
    q('go',(x0,0,zb),(x1,0,zb),(x1,y1,zb),(x0,y1,zb)); q('go',(x0,y1,zt),(x1,y1,zt),(x1,y0,zt),(x0,y0,zt))
    for m,a,e in(('go',zb,zl),(g,zl,zt)): q(m,(x0,y0,a),(x0,y1,a),(x0,y1,e),(x0,y0,e)); q(m,(x0,y1,a),(x1,y1,a),(x1,y1,e),(x0,y1,e)); q(m,(x1,y1,a),(x1,y0,a),(x1,y0,e),(x1,y1,e))
    for z,w,t in((zb,.05,.16),(zl-.04,.09,.1),(zt-.2,.12,.2)):
        box('tron',x0,x0+w,y0,y1,z,z+t,GO2,'xyY',.5); box('tron',x1-w,x1,y0,y1,z,z+t,GO2,'XyY',.5); box('tron',x0,x1,y1-w,y1,z,z+t,GO2,'YxX',.5)
    for i in range(9): x=x0+(x1-x0)*i/8; box('tron',x-.035,x+.035,y1-.03,y1,zb+.16,zl-.04,GO2,'YzZ',.5)
    for i in range(10): y=y0+(y1-y0)*i/9; [box('tron',a,e,y-.035,y+.035,zb+.16,zl-.04,GO2,'zZ',.5) for a,e in((x0,x0+.03),(x1-.03,x1))]
    for y in(1.5,3.2,4.7): box('tron',x0,x1,y-.09,y+.09,zt-.2,zt,GO2,'ZxX',.5)
def cuagia(c,y,w,zb,zs,p=.35,g='kinh3'): khung((0,y,0),(1,0,0),(0,-1,0),c,w,zb,zs,p,g,1,-.03)
# ---- sàn sảnh, tường sau chiếu nghỉ, hành lang
ef=lambda y:RB+(YB-y)*math.tan(TH)
q('san',(-FL[0]*-1,-14,0),(-FL[0],-14,0),(-FL[0],FL[1],0),(FL[0],FL[1],0)); q('san',(FL[0],FL[1],0),(-FL[0],FL[1],0),(ef(13.9),13.9,0),(-ef(13.9),13.9,0))
inn=lambda y:ef(y)-2.1/cos(TH)
q('tuong',(-10.4,13.9,0),(10.4,13.9,0),(10.4,13.9,4.7),(-10.4,13.9,4.7)); q('tuong',(-inn(13.9),13.9,4.7),(inn(13.9),13.9,4.7),(inn(13.9),13.9,5),(-inn(13.9),13.9,5)); thanh('bac',(-inn(13.9),13.8,4.78),(inn(13.9),13.8,4.78),.36,.22)
cx,cy=RB-2.1*cos(TH),YB-2.1*sin(TH)
q('san',(-inn(13.9),13.9,5),(inn(13.9),13.9,5),(cx,cy,5),(RB,YB,5),(-RB,YB,5),(-cx,cy,5))
lancan((-inn(13.9)+.1,13.97,5),(inn(13.9)-.1,13.97,5),(0,0))
SX=6.4
for s in(-1,1):
    P=[(s*SX,11.5),(s*inn(11.5),11.5),(s*inn(13.9),13.9),(s*SX,13.9)]; P=P if s>0 else P[::-1]
    q('san',*[(x,y,5) for x,y in P]); q('tuong',*[(x,y,4.72) for x,y in P[::-1]]); thanh('bac',(s*SX,11.44,4.7),(s*inn(11.5),11.44,4.7),.2,.3); lancan((s*(SX+.0),11.6,5),(s*(inn(11.5)-.1),11.6,5),(0,1))
def hanhlang(xa,xb):
    q('san',(0,-2.1,5),(LW,-2.1,5),(LW,0,5),(0,0,5)); q('tuong',(0,0,4.7),(LW,0,4.7),(LW,-2.1,4.7),(0,-2.1,4.7)); thanh('bac',(0,-2.12,4.72),(LW,-2.12,4.72),.16,.3); thanh('bac',(0,-2.16,4.88),(LW,-2.16,4.88),.3,.13)
    lancan((xa,-1.95,5),(xb,-1.95,5),(1,1))
def conson(xs):
    for x in xs:
        for a,b,z0,z1 in((-1.75,0,4.42,4.7),(-1.15,0,4.12,4.42),(-.6,0,3.8,4.12)): box('bac',x-.17,x+.17,a,b,z0,z1,bo='Y')
def tru_(xs,z0,z1,w=.34,d=.17):
    for x in xs: box('bac',x-w/2,x+w/2,-d,0,z0,z1,bo='YzZ'); box('bac',x-w/2-.07,x+w/2+.07,-d-.07,0,z0,z0+.3,bo='Yz'); box('bac',x-w/2-.07,x+w/2+.07,-d-.07,0,z1-.22,z1,bo='Y')
for W_,cs,ns,g,ten,xa,xb in((WL,CL,(1,2,3,4),GL,'bt',.1,16.7),(WR,CR,(8,9,10,11),GR,'tv',4.8,21.4)):
    with W_():
        canhnha(cs,ns,0,LW,g,ten); hanhlang(xa,xb); bd=[cs[0]-2.1+4.2*i for i in range(5)]; tru_(bd,5,9.3); conson([x for x in bd]+[(a+b)/2 for a,b in zip(bd,bd[1:]) if abs((a+b)/2-g)>1.9]); thanh('bac',(0,-.1,9.3),(LW,-.1,9.3),.36,.3)
        tru_([g-2.35,g+2.35],0,3.8,.36,.14); thanh('bac',(0,-.05,.0),(g-1.75,-.05,.0),.14,.3); thanh('bac',(g+1.75,-.05,0),(LW,-.05,0),.14,.3)
        for x in bd: duoc(x,-.17,7.0,0,-1,30)
        for x in(g-2.35,g+2.35,g-4.7,g+4.7): duoc(x,-.14 if abs(x-g)<3 else 0,2.55,0,-1,36)
        for i,c in enumerate(cs):
            phong(c,0 if ten=='bt' else 2)
            if i<4: thamchay([(c-2.1,-1.0,5.02),(c+2.1,-1.0,5.02)],(0,-1,0),1.2) if 0 else None
        # phòng lớn dưới sảnh
        x0,x1,y0,y1,z=1.6,19.9,.35,7.2,4.6
        q('go',(x0,0,0.004),(x1,0,.004),(x1,y1,.004),(x0,y1,.004)); q('go',(x0,y1,z),(x1,y1,z),(x1,y0,z),(x0,y0,z)); q('tuong',(x0,y0,0),(x0,y1,0),(x0,y1,z),(x0,y0,z)); q('tuong',(x0,y1,0),(x1,y1,0),(x1,y1,z),(x0,y1,z)); q('tuong',(x1,y1,0),(x1,y0,0),(x1,y0,z),(x1,y1,z))
        for i in range(8): x=x0+(x1-x0)*(i+.5)/8; box('tron',x-.13,x+.13,y0,y1,z-.3,z,GO2,'ZyY',.6)
        thanh('bac',(x0,y1-.06,0),(x1,y1-.06,0),.12,.3)
# mặt tiền sau: ba cửa, ba kính màu, đỉnh theo vòm trần
HV_=lambda t:6+2.4*t
def mai_(s,t):
    """mặt vòm trần: s 0..1 từ chân trái qua đỉnh sang chân phải; t 0 ở trong, 1 ở ngoài"""
    y=YB-(YB-FL[1])*min(t,1)-(5.5*(t-1) if t>1 else 0); w=RB+(-FL[0]-RB)*min(t,1); r=1.12; a1=math.acos(-.12/r); 
    if s<=.5: a=pi+(pi-a1-pi)*(s*2) if 0 else pi-(a1-0)*0-(pi-a1)*0
    k=min(s,1-s)*2; am=math.acos(.12/r); th=am*k; x=-(r*cos(th)-.12); zz=r*sin(th)/sqrt(r*r-.12**2); return Vector(((x if s<=.5 else -x)*w,y,9.6+zz*HV_(min(t,1))))
pf=[mai_(i/40,0) for i in range(41)]; xw=[(c,2.7,8.95,11.0,.3) for c in CB]
with WB():
    H=[];w,zb,zs,p=DP
    for c in CB:
        H.append([(c-w/2,zb)]+vom(c-w/2,c+w/2,zs,p)+[(c+w/2,zb)]); H+= [cua(c+s*1.6,*WP) for s in(-1,1)]
    for h in xw: H.append(cua(*h))
    tuong((0,0,0),(1,0,0),(0,-1,0),[(-RB,4.7),(RB,4.7)]+[(v.x,v.z) for v in pf[::-1]],[h[::-1] for h in H],.35,cap='tuong',hai=False)
    canhnha(CB,(5,6,7),0,0,None,None,99)
    for i,h in enumerate(xw): khung((0,0,0),(1,0,0),(0,-1,0),*h,f'kinh{i}',2)
    for c in CB: phong(c,1)
    tru_([-2.55,2.55],5,8.6,.4); tru_([-7.55,7.55],5,9.3,.4); thanh('bac',(-RB,-.08,8.5),(RB,-.08,8.5),.3,.2)
    for x in(-2.55,2.55): duoc(x,-.17,7.2,0,-1,28)
    for x in(-7.55,7.55): duoc(x,-.17,7.0,0,-1,22)
# trần vòm và gân
TS=[1-x/LW for x in(21.5,19.4,15.2,11,6.8,2.6,0)]+[2]; vs=[];uvs=[];fs=[];NS=40; TT_=[]
for a,b in zip(TS,TS[1:]): TT_+=[a+(b-a)*i/4 for i in range(4)]
TT_.append(2); l0=0
for j,t in enumerate(TT_):
    row=[mai_(i/NS,t) for i in range(NS+1)]; d=0; l0+= (row[0]-vs[-NS-1]).length if vs else 0
    for i,p in enumerate(row): d+=(p-row[i-1]).length if i else 0; vs.append(p); uvs.append(((d-0)/2.6,l0/2.6))
W_=NS+1
for j in range(len(TT_)-1):
    for i in range(NS): fs.append((j*W_+i,j*W_+i+1,(j+1)*W_+i+1,(j+1)*W_+i))
nf=(vs[fs[20][1]]-vs[fs[20][0]]).cross(vs[fs[20][3]]-vs[fs[20][0]]); fs=fs if nf.z<0 else [f[::-1] for f in fs]
add('bac',[tuple(v) for v in vs],fs,[[uvs[k] for k in f] for f in fs],sm=True)
for t in TS[:-1]: ong('da',[tuple(mai_(i/40,t)-Vector((0,0,.04))) for i in range(41)],.2 if t else .24,8)
for a,b in zip(TS,TS[1:-1]):
    for r_ in(0,1): ong('da',[tuple(mai_(i/40,(a+(b-a)*(i/40 if r_ else 1-i/40)))-Vector((0,0,.03))) for i in range(41)],.12,7)
    cau('tron',*(mai_(.5,(a+b)/2)-Vector((0,0,.1))),.26,VG,12)
ong('da',[tuple(mai_(.5,t)-Vector((0,0,.03))) for t in TT_[:-4]],.12,7)
def bac(): 
    y=0.; r=[]; 
    for i in range(15):
        d=.5+(1.3 if i==7 else 0); r.append((y,y+d,(i+1)*.2)); y+=d
    return r
B=bac(); YE=B[-1][1]; W=lambda y:3.15-.75*min(1,max(0,y/YE))
for a,b,z in B:
    w0,w1=W(a),W(b); add('bac',((-w0,a,z-.2),(w0,a,z-.2),(w0,a,z),(-w0,a,z)),[(0,1,2,3)]); add('bac',((-w0,a,z),(w0,a,z),(w1,b,z),(-w1,b,z)),[(0,1,2,3)])
    for s in(-1,1): add('tuong',((s*w0,a,0),(s*w1,b,0),(s*w1,b,z),(s*w0,a,z)),[(0,1,2,3) if s>0 else (3,2,1,0)])
    ong('da',[(-w0,a,z-.03),(w0,a,z-.025)],.018,5)
YL=YE; san_('bac',-2.4,2.4,YL,13.9,3.0,3); box('tuong',-2.4,2.4,YL,11.5,0,3,bo='zZyY')
# lan can cầu thang chính
for s in(-1,1):
    k7=B[7]; A=(s*(W(.25)-.16),.25,.2); m0=(s*(W(k7[0])-.16),k7[0],1.4+.12); m1=(s*(W(k7[1])-.16),k7[1],1.6+.12); E_=(s*(W(YE)-.16),YE,3.0)
    lancan(A,m0,(0,1)); lancan(m0,m1,(0,1)); lancan(m1,E_,(0,1)); lancan((s*2.24,YE,3),(s*2.24,11.3,3),(0,1))
    box('bac',s*3.25-.5,s*3.25+.5,-.75,.25,0,1.15,bo='z'); box('bac',s*3.25-.58,s*3.25+.58,-.83,.33,1.15,1.28); box('bac',s*3.25-.56,s*3.25+.56,-.81,.31,0,.16,bo='z')
    with T(s*3.25,-.25,1.28): hiepsi(1.12,.12)
    # hai nhánh thang
    n=10; dx=(SX-2.4)/n
    for i in range(n):
        x0,x1,z=2.4+i*dx,2.4+(i+1)*dx,3.2+i*.2; a,b=sorted((s*x0,s*x1)); add('bac',((s*x0,11.5,z-.2),(s*x0,13.9,z-.2),(s*x0,13.9,z),(s*x0,11.5,z)),[(3,2,1,0) if s>0 else (0,1,2,3)]); add('bac',((a,11.5,z),(b,11.5,z),(b,13.9,z),(a,13.9,z)),[(0,1,2,3)]); ong('da',[(s*x0,11.5,z-.03),(s*x0,13.9,z-.025)],.018,5)
    pts=[(2.4,0)]+[(3.05,0)]+vom(3.05,5.85,1.6,.05)+[(5.85,0),(SX,0),(SX,5.0)]
    for i in reversed(range(n)): pts+=[(2.4+(i+1)*dx,3.2+i*.2),(2.4+i*dx,3.2+i*.2)]
    pts+=[(2.4,3.0)]; pp=[p for i,p in enumerate(pts) if p!=pts[i-1]]; tuong((0,11.5,0),(s,0,0),(0,-1,0),pp,[],.3)
    for y in(11.44,): ong('da',[(s*u,y,w) for u,w in vom(2.97,5.93,1.6,.05)],.09,7); thanh('bac',(s*2.4,y,2.86),(s*SX,y,4.86),.2,.13)
    lancan((s*2.4,11.6,3.05),(s*(SX-.1),11.6,5.0),(0,1))
# thảm: chạy theo mặt bậc

pt=[(0,-13.8,.022),(0,-.022,.022)]; e=.022
for a,b,z in B: pt+=[(0,a-e,z+e),(0,b-e,z+e)]
pt+=[(0,13.6,3+e)]; thamchay(pt,(1,0,0),2.5)
for s in(-1,1):
    pt=[(s*1.27,12.7,3+e),(s*(2.4-e),12.7,3+e)]
    for i in range(10): z=3.2+i*.2+e; pt+=[(s*(2.4+i*dx-e),12.7,z),(s*(2.4+(i+1)*dx-e),12.7,z)]
    pt+=[(s*7.2,12.7,5+e)]; thamchay(pt,(0,-s,0),1.6)
with WL(): thamchay([(.2,-1.05,5+e*.7),(LW-.9,-1.05,5+e*.7)],(0,-1,0),1.3)
with WR(): thamchay([(.9,-1.05,5+e*.7),(LW-.2,-1.05,5+e*.7)],(0,-1,0),1.3)
thamchay([(-6.6,15.4,5+e*1.2),(6.6,15.4,5+e*1.2)],(0,-1,0),1.4)
# tường chiếu nghỉ, đèn
luoi('vai',((-.55,13.86,3.35),(.55,13.86,3.35),(.55,13.86,4.55),(-.55,13.86,4.55)),.3,uv=(1280/2048,.25,1536/2048,.5))
for s in(-1,1):
    ong('tron',[(s*1.1,13.85,3.4),(s*1.5,13.85,4.4)],.03,5,'#b9b7b2'); ong('tron',[(s*1.5,13.85,3.4),(s*1.1,13.85,4.4)],.03,5,'#b9b7b2')
    with T(s*4.45,13.9,0): treotuong(1 if s<0 else 2,1.2,2.1,.6)
    duoc(s*3.4,13.88,2.3,0,-1,26); duoc(s*5.5,13.88,2.3,0,-1,20)
    lathe('tron',[(.12,0),(.05,.05),(.04,.18),(.12,.22)],s*(W(4.3)-.16),4.35,2.75,8,VG)
    for a in range(3): nen(s*(W(4.3)-.16)+.07*cos(a*2.1),4.35+.07*sin(a*2.1),2.97,.18,.9)
    den(s*(W(4.3)-.3),4.35,3.5,18)
    with T(s*2.55,15.9,5): hiepsi(1,.2)
denchum(0,3,12.5,1.6,12,16.2,260)
# ================================================================ NỘI THẤT TỪNG PHÒNG
SAU=5.17
def trong(c): return T(c,0,5)
def goc_(xs=(-1.65,1.65),y=4.75,w=30):
    for x in xs:
        with T(x,y,0): cotden(0,0,w,1.3)
def trai(y,z=0): return T(-2.0,y,z,pi/2)
def phai(y,z=0): return T(2.0,y,z,-pi/2)
def noithat(n):
    with T(0,2.75,0): thamtrai(n%2,3.3,3.0); mohinh(n)
    denchum(0,1.75,2.75,.36,5,3.3,46); den(0,.75,2.5,42,.25,(1,.83,.62))
    if n in(1,3,4,6,8,9,11): cuagia(0,SAU,1.15,1.35,2.35)
    if n in(2,10):
        with T(0,SAU,0,0,.77): losuoi()
        for a in(-1.4,1.4):
            with T(a,SAU,0): treotuong((n+int(a>0))%4,.8,1.75,1.3)
        goc_()
    if n in(1,4,8):
        for a in(-1.3,1.3):
            with T(a,SAU,0): tusach(1.15,2.7,.36)
        goc_((-1.7,1.7),1.0,24)
    if n in(3,9,11):
        for a in(-1.35,1.35):
            with T(a,SAU,0): treotuong((n+int(a>0))%4,.95,1.8,1.25)
        with T(-1.35,SAU,0): ruong(.95)
        with T(1.35,SAU,0): ruong(.95)
        goc_((-1.7,1.7),4.2 if n!=9 else 1.0,26)
    if n in(5,6,7):
        for a in(-1.4,1.4):
            with T(a,SAU,0): treotuong((n+int(a>0))%4,1.0,1.85,1.2)
        goc_()
    if n in(5,7): 
        with T(0,SAU,0): tusach(1.5,2.75,.36)
    for y in((1.3,2.9) if n%2 else (2.1,)):
        with trai(y): treotuong((n+int(y))%4,.9,1.8,1.25)
        with phai(y): treotuong((n+1+int(y))%4,.9,1.8,1.25)
    if n%2==0:
        with trai(3.6): tusach(1.3,2.6,.34)
        with phai(3.6): tusach(1.3,2.6,.34)
for W_,cs,ns in((WL,CL,(1,2,3,4)),(WB,CB,(5,6,7)),(WR,CR,(8,9,10,11))):
    with W_():
        for c,n in zip(cs,ns):
            with trong(c): noithat(n)
# Bảo tàng
with WL():
    g=GL
    with T(g,7.2,0): losuoi()
    with T(g,3.4,0): thamtrai(0,4.2,3.4)
    with T(g,3.6,0,0,1.25): be(0,0,'muoi2','#7b4bb3')
    for d,k,c in((-1.75,'hai',HV),(1.75,'bat',XL)): be(g+d,4.5,k,c)
    for d,k,c in((-3.6,'lp',XD),(3.6,'xuyen','#d07a2e'),(-5.4,'tu',DO),(5.4,'hai','#2f8f8a'),(-7,'bat','#8a2f3c'),(7,'lp','#c9983f')): be(g+d,2.9,k,c)
    for d in(-6,6):
        with T(g+d,3.3,0): thamtrai(1,3.6,2.8)
    for d in(-3.1,3.1): cuagia(g+d,7.17,1.6,1.3,2.9)
    for i,d in enumerate((-6.6,-1.95,1.95,6.6)):
        with T(g+d,7.17,0): treotuong(i,1.2 if abs(d)>2 else .85,2.4,1.1)
    for d in(-4.9,4.9):
        with T(g+d,6.6,0): hiepsi(1,.25)
    for d in(-4.2,4.2): denchum(g+d,3.2,3.35,.6,6,4.55,95)
    denchum(g,2.2,3.75,.45,5,4.55,60); den(g,1.0,3.2,70,.3,(1,.83,.62))
    for d in(-2.5,2.5):
        with T(g+d,6.4,0): cotden(0,0,34)
# Thư viện
with WR():
    g=GR
    with T(g,3.4,0): thamtrai(1,4.2,3.6)
    with T(g,3.4,0):
        lathe('tron',[(.45,0),(.4,.08),(.1,.16),(.12,.6),(.25,.7)],0,0,0,12,GO2); lathe('tron',[(1.15,.7),(1.18,.74),(1.15,.79)],0,0,0,28,GO); luoi('vai',((-.62,-.55,.8),(.55,-.62,.8),(.62,.55,.8),(-.55,.62,.8)),.3,uv=(1536/2048,.25,1792/2048,.5)); nen(.75,.3,.79,.22); nen(-.8,.3,.79,.18); den(0,.3,1.5,26)
        for a in(.2,1.1,2.05,2.95): ghe(1.6*cos(a),1.6*sin(a),a-pi/2)
    for d in(-7.4,-5.2,-3.0,-1.05,1.05,3.0,5.2,7.4):
        with T(g+d,7.17,0): tusach(1.95,3.3 if abs(d)>2 else 3.0)
    with T(g-3.0,6.8,0): thangg(2.8)
    with T(g+5.2,6.8,0): thangg(2.8)
    for d in(-5.6,5.6):
        with T(g+d,3.2,0): thamtrai(0,3.4,2.8); ban(2.0,1.0); ghe(0,.85,0); cau('tron',.6,.1,1.08,.2,'#2f6f9a',14); lathe('tron',[(.12,0),(.03,.06),(.03,.1)],.6,.1,.79,8,VG); [box('tron',-.75+i*.02,-.4-i*.015,-.2,.1,.79+i*.06,.845+i*.06,SACHM[i]) for i in range(4)]; nen(-.1,.25,.78,.2); den(-.1,.2,1.35,24)
    for d in(-2.9,2.9):
        with T(g+d,2.4,0,.3 if d<0 else -.3): bucgiang()
    for d in(-4.2,4.2): denchum(g+d,3.2,3.35,.6,6,4.55,95)
    denchum(g,2.2,3.75,.45,5,4.55,60); den(g,1.0,3.2,70,.3,(1,.83,.62))
    for d in(-2.1,2.1):
        with T(g+d,6.2,0): cotden(0,0,34)
print('L',len(L.f),'V',len(V_.f),'den',len(DEN),'lua',len(LUA))
# ================================================================ đưa vào Blender
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
def mat(ten):
    m=bpy.data.materials.new(ten); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); d=nt.nodes.new('ShaderNodeBsdfDiffuse')
    f={'bac':'da','gov':'go','nap':None,'tron':None}.get(ten,ten)
    if ten in KG:
        d=nt.nodes.new('ShaderNodeBsdfTransparent'); 
    if f:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(f'/home/claude/bl/tex/{f}.png',check_existing=True); uv=nt.nodes.new('ShaderNodeUVMap'); uv.uv_map='UV'; nt.links.new(uv.outputs[0],t.inputs[0]); nt.links.new(t.outputs[0],d.inputs[0])
    elif ten=='nap': d.inputs[0].default_value=(*lin('#5a2130'),1)
    else: a=nt.nodes.new('ShaderNodeAttribute'); a.attribute_name='alb'; nt.links.new(a.outputs[0],d.inputs[0])
    nt.links.new(d.outputs[0],o.inputs[0]); return m
mats={k:mat(k) for k in MATL+MATV+KG}
def obj(g,ten,ds):
    me=bpy.data.meshes.new(ten); me.from_pydata(g.v,[],g.f); me.polygons.foreach_set('material_index',[ds.index(m) for m in g.mat]); [me.materials.append(mats[m]) for m in ds]
    u=me.uv_layers.new(name='UV'); u.data.foreach_set('uv',[c for f in g.uv for p in f for c in p]); me.polygons.foreach_set('use_smooth',g.sm)
    a=me.attributes.new('alb','FLOAT_COLOR','FACE'); a.data.foreach_set('color',[c for q in g.col for c in(*q,1)]); a=me.attributes.new('grp','INT','FACE'); a.data.foreach_set('value',g.grp); me.update(); o=bpy.data.objects.new(ten,me); sc.collection.objects.link(o); return o
oL,oV,oK=obj(L,'L',MATL),obj(V_,'V',MATV),obj(K,'K',KG)
for p,w,r,c in DEN:
    l=bpy.data.lights.new('d','POINT'); l.energy=w*1.7; l.color=c; l.shadow_soft_size=r; o=bpy.data.objects.new('d',l); o.location=p; sc.collection.objects.link(o)
def dt(ten,loc,huong,w,h,e,c):
    l=bpy.data.lights.new(ten,'AREA'); l.shape='RECTANGLE'; l.size=w; l.size_y=h; l.energy=e; l.color=c; o=bpy.data.objects.new(ten,l); o.location=loc; o.rotation_euler=Vector(huong).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
dt('sau',(0,23.5,12.2),(0,-1,-.1),16,6,3600,(.93,.96,1)); dt('tren',(0,4,13.2),(0,0,-1),12,18,1000,(1,.9,.74)); dt('truoc',(0,-19,9),(0,1,-.05),24,14,1500,(1,.92,.8))
su=bpy.data.lights.new('nang','SUN'); su.energy=22; su.color=(1,.9,.72); su.angle=.012; o=bpy.data.objects.new('nang',su); o.rotation_euler=Vector((-.3,-1,-.62)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.75,.82,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.2
sc.render.engine='CYCLES'; sc.cycles.use_denoising=True; sc.cycles.max_bounces=5; sc.cycles.diffuse_bounces=4; sc.cycles.transparent_max_bounces=8; sc.cycles.sample_clamp_indirect=6
import json; json.dump({'lua':LUA,'cua':CUA,'den':[(p,w) for p,w,r,c in DEN]},open('/home/claude/bl/meta2.json','w'))
if __name__=='__main__': bpy.ops.wm.save_as_mainfile(filepath='/home/claude/bl/c2.blend')
