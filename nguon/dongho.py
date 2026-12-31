import bpy,json,time
s0=open('/home/claude/bl/build2.py').read(); exec(s0[:s0.index('# ================================================================ KIẾN TRÚC')])
CZ,YF,YS=4.72,13.32,13.95
def bang(pts,y0,y1,c='#ffffff',m='da'):
    """tấm đứng theo đường viền (x,z), chia dải ngang để ánh sáng mịn"""
    for (a,za,zb),(b,zc,zd) in zip(pts,pts[1:]): luoi(m,((a,y0,za),(b,y0,zc),(b,y0,zd),(a,y0,zb)),.25,c); luoi(m,((a,y0,zb),(b,y0,zd),(b,y1,zd),(a,y1,zb)),.25,c)
R=1.24; n=20
xs=[-R*cos(pi*i/n) for i in range(n+1)]; bang([(x,3.3,CZ+sqrt(max(0,R*R-x*x))) for x in xs],YF,YS)
for s in(-1,1): q=((s*R,YF,3.0),(s*R,YS,3.0),(s*R,YS,CZ),(s*R,YF,CZ)); luoi('da',q if s>0 else q[::-1],.25)
box('da',-1.38,1.38,YF-.12,YS,3.0,3.3,chia=.25,bo='zY'); box('da',-1.32,1.32,YF-.06,YS,3.3,3.38,chia=.25,bo='zY')
arc=lambda r,y,z0=None:([(-r,y,z0)] if z0 else [])+[(-r*cos(pi*i/28),y,CZ+r*sin(pi*i/28)) for i in range(29)]+([(r,y,z0)] if z0 else [])
ong('da',arc(R+.02,YF-.02,3.38),.09,9); ong('tron',arc(R-.12,YF-.01,3.5),.022,6,VG); ong('da',arc(R+.1,YF+.12,3.38),.06,7)
tr=lambda r,y,k=48:[(r*cos(2*pi*i/k),y,CZ+r*sin(2*pi*i/k)) for i in range(k)]
ong('tron',tr(.99,YF-.03),.055,9,VG,True); ong('tron',tr(1.06,YF-.015),.025,6,GO2,True); ong('tron',tr(.93,YF-.05),.02,6,VG,True)
for i in range(12): a=pi/2-2*pi*i/12; cau('tron',.99*cos(a),YF-.085,CZ+.99*sin(a),.035,'#7a1424' if i%3 else '#f0d080',10)
# bệ dưới mặt số: ba ô chạm và dải lá
for x in(-.62,0,.62): box('tron',x-.24,x+.24,YF-.02,YF,3.46,3.62,'#5b1428','Y',.2); ong('tron',[(x-.24,YF-.025,3.46),(x+.24,YF-.025,3.46),(x+.24,YF-.025,3.62),(x-.24,YF-.025,3.62)],.014,5,VG,True)
# chỏm trên đỉnh
lathe('da',[(.2,-.06),(.2,.05),(.1,.1),(.08,.16)],0,YF+.22,CZ+R+.02,12); cau('tron',0,YF+.22,CZ+R+.27,.13,VG,14); lathe('tron',[(.03,0),(.001,.16)],0,YF+.22,CZ+R+.38,8,VG)
# hai trụ đèn hai bên, che chỗ kiếm chéo cũ
for s in(-1,1):
    x=s*1.66; box('da',x-.27,x+.27,YF+.02,YS,3.0,4.62,chia=.25,bo='zY'); box('da',x-.33,x+.33,YF-.05,YS,3.0,3.3,chia=.25,bo='zY'); box('da',x-.33,x+.33,YF-.05,YS+.05,4.62,4.74,chia=.25)
    luoi('tron',((x-.15,YF+.012,3.5),(x+.15,YF+.012,3.5),(x+.15,YF+.012,4.42),(x-.15,YF+.012,4.42)),.2,'#5b1428'); ong('tron',[(x-.15,YF,3.5),(x+.15,YF,3.5),(x+.15,YF,4.42),(x-.15,YF,4.42)],.016,5,VG,True)
    lathe('tron',[(.16,0),(.13,.04),(.05,.09),(.05,.16),(.17,.26),(.18,.3)],x,YF+.26,4.74,12,VG)
    for i in range(3): a=2*pi*i/3+.5; nen(x+.09*cos(a),YF+.26+.09*sin(a),5.0,.2+.05*(i==0),1)
bpy.ops.wm.open_mainfile(filepath='/home/claude/bl/n2.blend'); sc=bpy.context.scene; ds=['da','tron']; g=V_
me=bpy.data.meshes.new('DH'); me.from_pydata(g.v,[],g.f); me.polygons.foreach_set('material_index',[ds.index(m) for m in g.mat]); [me.materials.append(bpy.data.materials[m]) for m in ds]
u=me.uv_layers.new(name='UV'); u.data.foreach_set('uv',[c for f in g.uv for p in f for c in p]); me.polygons.foreach_set('use_smooth',g.sm)
a=me.attributes.new('alb','FLOAT_COLOR','FACE'); a.data.foreach_set('color',[c for q in g.col for c in(*q,1)]); a=me.attributes.new('grp','INT','FACE'); a.data.foreach_set('value',g.grp); me.update(); o=bpy.data.objects.new('DH',me); sc.collection.objects.link(o)
for p,w,c in [((s*1.66,YF-.25,5.5),30,(1,.62,.3)) for s in(-1,1)]+[((0,10.6,5.6),70,(1,.84,.62))]:
    l=bpy.data.lights.new('d','POINT'); l.energy=w*1.7; l.color=c; l.shadow_soft_size=.25; k=bpy.data.objects.new('d',l); k.location=p; sc.collection.objects.link(k)
for q in sc.objects: q.select_set(False)
o.select_set(True); bpy.context.view_layer.objects.active=o; c=me.color_attributes.new('Nuong','FLOAT_COLOR','CORNER'); me.color_attributes.active_color=c
b=sc.render.bake; b.use_pass_direct=True; b.use_pass_indirect=True; b.use_pass_color=False; b.target='VERTEX_COLORS'; sc.cycles.samples=320; t=time.time(); bpy.ops.object.bake(type='DIFFUSE'); print('DH xong',len(g.f),time.time()-t)
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/bl/n3.blend'); mt=json.load(open('meta2.json')); mt['lua']+=LUA; json.dump(mt,open('meta3.json','w'))
c=bpy.data.cameras.new('c'); k=bpy.data.objects.new('c',c); sc.collection.objects.link(k); sc.camera=k; k.location=(0,8.6,5.3); k.rotation_euler=(Vector((0,13.4,4.6))-Vector((0,8.6,5.3))).to_track_quat('-Z','Y').to_euler(); c.angle=1.0; sc.cycles.samples=24; sc.cycles.use_denoising=True; sc.render.resolution_x=760; sc.render.resolution_y=560; sc.render.filepath='/home/claude/bl/dh.png'; bpy.ops.render.render(write_still=True)
