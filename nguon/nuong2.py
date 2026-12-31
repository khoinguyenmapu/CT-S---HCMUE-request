import bpy,time,numpy as np,sys
bpy.ops.wm.open_mainfile(filepath='/home/claude/bl/c2.blend'); s=bpy.context.scene; oL,oV=bpy.data.objects['L'],bpy.data.objects['V']; SL,SV,RES=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3])
def chon(o): 
    for q in s.objects: q.select_set(False)
    o.select_set(True); bpy.context.view_layer.objects.active=o
t=time.time(); chon(oL); u=oL.data.uv_layers.new(name='LM'); oL.data.uv_layers.active=u
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=.0011,scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
im=bpy.data.images.new('lm',RES,RES,float_buffer=True,alpha=True); im.generated_color=(0,0,0,0)
for m in oL.data.materials: n=m.node_tree.nodes.new('ShaderNodeTexImage'); n.image=im; [setattr(k,'select',False) for k in m.node_tree.nodes]; n.select=True; m.node_tree.nodes.active=n
b=s.render.bake; b.use_pass_direct=True; b.use_pass_indirect=True; b.use_pass_color=False; b.margin=6; s.cycles.use_denoising=False
s.cycles.samples=SL; b.target='IMAGE_TEXTURES'; bpy.ops.object.bake(type='DIFFUSE'); a=np.empty(RES*RES*4,'f'); im.pixels.foreach_get(a); np.save('lm2.npy',a.reshape(RES,RES,4)); print('L xong',time.time()-t,a.max(),flush=True)
chon(oV); c=oV.data.color_attributes.new('Nuong','FLOAT_COLOR','CORNER'); oV.data.color_attributes.active_color=c; s.cycles.samples=SV; b.target='VERTEX_COLORS'; bpy.ops.object.bake(type='DIFFUSE'); print('V xong',time.time()-t,flush=True)
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/bl/n2.blend')
