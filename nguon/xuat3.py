import bpy,json,numpy as np,struct
from PIL import Image
exec(open('build2.py').read().split('random.seed(7)')[0].split('import bpy')[0])
bpy.ops.wm.open_mainfile(filepath='/home/claude/bl/n3.blend'); s=bpy.context.scene; RL=8.
# khử nhiễu ảnh sáng bằng OIDN trong bộ dựng hình
a=np.load('lm2.npy'); H=a.shape[0]
im=bpy.data.images.new('vao',H,H,float_buffer=True); b=a.copy(); b[...,:3]=np.minimum(b[...,:3],RL); b[...,3]=1; im.pixels.foreach_set(b.ravel()); im.filepath_raw='/home/claude/bl/lm_in.exr'; im.file_format='OPEN_EXR'; im.save()
s2=bpy.data.scenes.new('kn'); ng=bpy.data.node_groups.new('kn','CompositorNodeTree'); s2.compositing_node_group=ng; ng.interface.new_socket(name='Image',in_out='OUTPUT',socket_type='NodeSocketColor')
i=ng.nodes.new('CompositorNodeImage'); i.image=bpy.data.images.load('/home/claude/bl/lm_in.exr'); d=ng.nodes.new('CompositorNodeDenoise'); o=ng.nodes.new('NodeGroupOutput'); ng.links.new(i.outputs[0],d.inputs[0]); ng.links.new(d.outputs[0],o.inputs[0])
s2.render.resolution_x=s2.render.resolution_y=H; s2.render.engine='BLENDER_WORKBENCH'; s2.view_settings.view_transform='Raw' if 0 else 'Standard'; s2.render.image_settings.file_format='OPEN_EXR'; s2.render.filepath='/home/claude/bl/lm_out.exr'; c=bpy.data.objects.new('cc',bpy.data.cameras.new('cc')); s2.collection.objects.link(c); s2.camera=c
bpy.context.window.scene=s2 if bpy.context.window else s2
bpy.ops.render.render(write_still=True,scene='kn')
r=bpy.data.images.load('/home/claude/bl/lm_out.exr'); r.colorspace_settings.name='Non-Color'; q=np.empty(H*H*4,'f'); r.pixels.foreach_get(q); q=q.reshape(H,H,4)[...,:3]; print('nhieu',abs(q-b[...,:3]).mean(),q.mean(),b[...,:3].mean())
Image.fromarray((np.sqrt(np.clip(q[::-1]/RL,0,1))*255+.5).astype('uint8')).save('/home/claude/ctds/anh-sang.webp',quality=90,method=6)
# lưới
bufs=[]; off=0; ds=[]
def day(x):
    global off; y=np.ascontiguousarray(x).tobytes(); y+=b'\0'*(-len(y)%4); bufs.append(y); p=off; off+=len(y); return p
def lay(o,ten,loai):
    me=o.data; me.calc_loop_triangles(); nt=len(me.loop_triangles); tl=np.empty(nt*3,'i'); me.loop_triangles.foreach_get('loops',tl); tp=np.empty(nt,'i'); me.loop_triangles.foreach_get('polygon_index',tp)
    nl=len(me.loops); lv=np.empty(nl,'i'); me.loops.foreach_get('vertex_index',lv); co=np.empty(len(me.vertices)*3,'f'); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)
    uv=np.empty(nl*2,'f'); me.uv_layers['UV'].uv.foreach_get('vector',uv); uv=uv.reshape(-1,2); np_=len(me.polygons); mi=np.empty(np_,'i'); me.polygons.foreach_get('material_index',mi); gr=np.empty(np_,'i'); me.attributes['grp'].data.foreach_get('value',gr); al=np.empty(np_*4,'f'); me.attributes['alb'].data.foreach_get('color',al); al=al.reshape(-1,4)[:,:3]
    nr=np.empty(np_*3,'f'); me.polygons.foreach_get('normal',nr); nr=nr.reshape(-1,3); ct=np.empty(np_*3,'f'); me.polygons.foreach_get('center',ct); ct=ct.reshape(-1,3)
    ex=None
    if loai=='L': ex=np.empty(nl*2,'f'); me.uv_layers['LM'].uv.foreach_get('vector',ex); ex=np.round(np.clip(ex.reshape(-1,2),0,1)*65535).astype('u2')
    if loai=='V':
        ex=np.empty(nl*4,'f'); me.color_attributes['Nuong'].data.foreach_get('color',ex); ex=ex.reshape(-1,4)[:,:3]; pl=np.empty(np_,'i'); me.polygons.foreach_get('loop_total',pl); ex=np.maximum(ex,np.median(ex,0)*.42) if ten=='DH' else ex; ex=ex*np.repeat(al,pl,0); ex=np.round(np.sqrt(np.clip(ex/RL,0,1))*255).astype('u1'); ex=np.concatenate([ex,np.full((nl,1),255,'u1')],1)
    ngoai=np.zeros(np_,bool)
    tl=tl.reshape(-1,3)
    for m in range(len(me.materials)):
        for g in np.unique(gr):
            k=(mi[tp]==m)&(gr[tp]==g)&~ngoai[tp]
            if not k.any(): continue
            L=tl[k].ravel(); P=co[lv[L]]; P=np.round(np.stack([P[:,0],P[:,2],-P[:,1]],1)*1000).astype('i2'); U=uv[L]; sc=max(1,np.ceil(abs(U).max())); U=np.round(U/sc*32767).astype('i2')
            rec=[P,np.zeros((len(P),1),'i2'),U]+([ex[L].view('i2').reshape(len(P),-1)] if ex is not None else [])
            R=np.concatenate(rec,1); z,ix=np.unique(R,axis=0,return_inverse=True); ix=ix.ravel().astype('u4'); z=z.astype('i2'); tt=me.materials[m].name
            e={'m':tt.split('.')[0],'g':int(g),'l':loai,'n':len(z),'k':len(ix),'uv':float(sc),'p':day(z[:,:4].copy()),'u':day(z[:,4:6].copy()),'i':day(ix.astype('u2') if len(z)<65536 else ix),'i16':bool(len(z)<65536)}
            if ex is not None: e['x']=day(z[:,6:8].copy())
            ds.append(e)
lay(bpy.data.objects['L'],'L','L'); lay(bpy.data.objects['V'],'V','V'); lay(bpy.data.objects['K'],'K','K'); lay(bpy.data.objects['DH'],'DH','V')
mt=json.load(open('meta3.json')); h=json.dumps({'ds':ds,'lua':[[round(v,3) for v in p] for p in mt['lua']],'cua':mt['cua'],'R':RL},separators=(',',':')).encode(); h+=b' '*(-len(h)%4)
DL=struct.pack('<I',len(h))+h+b''.join(bufs); import base64; S=base64.b64encode(DL).decode(); open('/home/claude/ctds/lau-dai.json','w').write('[\n'+',\n'.join(json.dumps(S[i:i+60000]) for i in range(0,len(S),60000))+'\n]'); print('kb',(off+len(h))//1024,'tam giac',sum(e['k'] for e in ds)//3,'dinh',sum(e['n'] for e in ds),'lan ve',len(ds))
for t in('tuong','san','go','tham','vai','da','kinh0','kinh1','kinh2','kinh3','gam0','gam1','gam2'): Image.open(f'tex/{t}.png').convert('RGB').save(f'/home/claude/ctds/{t}.webp',quality=86,method=6)
