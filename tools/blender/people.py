"""Obreros con esqueleto: junta los avatares de Microsoft Rocketbox (MIT) con sus animaciones y los exporta a un solo GLB.
Uso: python people.py <carpeta con los FBX y TGA> <salida.glb>     (necesita el módulo bpy)"""
import bpy, sys, glob, os
SRC, OUT = sys.argv[1], sys.argv[2]
WHO = {'obrero': 'Construction_Male_08', 'electricista': 'Construction_Male_03', 'ingeniera': 'Construction_Female_01'}
CLIPS = {'trabaja': 'm_work_mid', 'mesa': 'm_work_table', 'revisa': 'm_documents_check', 'habla': 'm_gestic_talk_neutral_01', 'escucha': 'm_gestic_listen_neutral_01',
         'mira': 'm_idle_look_around_01', 'espera': 'm_idle_breathe_01', 'agachado': 'm_crouch_gestic', 'senala': 'm_gestic_presentation_right_01', 'camina': '*m_walk_neutral.max'}
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.fps = 30
def imp(p):
    n = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=p); return [o for o in bpy.data.objects if o not in n]
def face(b): return any(k in b for k in ('Eye', 'Jaw', 'Lip', 'Tongue', 'Mouth', 'Masseter', 'Caninus', 'lip', 'Cheek', 'brow', 'MNose', 'Nub'))
rigs = {}
for name, folder in WHO.items():
    new = imp(f'{SRC}/{folder}/{folder}.fbx'); arm = next(o for o in new if o.type == 'ARMATURE'); mesh = next(o for o in new if o.type == 'MESH')
    for o in new:
        if o.type == 'EMPTY': bpy.data.objects.remove(o)
    arm.animation_data_clear(); arm.name = name; mesh.name = name + '_malla'
    for pb in arm.pose.bones: pb.matrix_basis.identity()
    # la cara no se anima: sus pesos pasan a la cabeza
    head = mesh.vertex_groups['Bip01 Head']; gone = [g for g in mesh.vertex_groups if face(g.name)]; ids = {g.index for g in gone}
    for v in mesh.data.vertices:
        w = sum(e.weight for e in v.groups if e.group in ids)
        if w: head.add([v.index], w, 'ADD')
    for g in gone: mesh.vertex_groups.remove(g)
    bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode='EDIT')
    for b in [b for b in arm.data.edit_bones if face(b.name)]: arm.data.edit_bones.remove(b)
    bpy.ops.object.mode_set(mode='OBJECT')
    # materiales: color y relieve en WebP
    for m in mesh.data.materials:
        part = m.name.split('_')[-1].split('.')[0]; size = {'body': 1024, 'head': 512, 'helmet': 256, 'tools': 512}.get(part, 256); m.name = f'{name}_{part}'
        m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new('ShaderNodeOutputMaterial'); s = t.nodes.new('ShaderNodeBsdfPrincipled'); t.links.new(s.outputs[0], o.inputs[0])
        s.inputs['Roughness'].default_value = {'helmet': .32, 'head': .55}.get(part, .8)
        for kind, inp in (('color', 'Base Color'), ('normal', None)):
            f = glob.glob(f'{SRC}/{folder}/*_{part}_{kind}.tga')
            if not f: print('sin', part, kind); continue
            im = bpy.data.images.load(os.path.abspath(f[0])); im.scale(size, size); im.pack(); n = t.nodes.new('ShaderNodeTexImage'); n.image = im
            if inp: t.links.new(n.outputs[0], s.inputs[inp])
            else:
                im.colorspace_settings.name = 'Non-Color'; k = t.nodes.new('ShaderNodeNormalMap'); t.links.new(n.outputs[0], k.inputs['Color']); t.links.new(k.outputs[0], s.inputs['Normal'])
    rigs[name] = (arm, mesh); print(name, len(arm.data.bones), len(mesh.data.polygons), [round(v, 2) for v in mesh.dimensions])
# animaciones: se copian en espacio de mundo y se hornean cada dos cuadros sobre el primer esqueleto
arm = rigs['obrero'][0]; names = [b.name for b in arm.data.bones]; arm.animation_data_create()
for clip, f in CLIPS.items():
    new = imp(glob.glob(f'{SRC}/anim/{f}*.fbx')[0]); src = next(o for o in new if o.type == 'ARMATURE'); a0, a1 = map(int, src.animation_data.action.frame_range)
    miss = [n for n in names if n not in src.pose.bones]
    for pb in arm.pose.bones:
        if pb.name in miss: continue
        c = pb.constraints.new('COPY_ROTATION'); c.target = src; c.subtarget = pb.name
        if pb.name == 'Bip01 Pelvis': c = pb.constraints.new('COPY_LOCATION'); c.target = src; c.subtarget = pb.name
    arm.animation_data.action = None
    bpy.context.view_layer.objects.active = arm; arm.select_set(True); bpy.ops.object.mode_set(mode='POSE'); bpy.ops.pose.select_all(action='SELECT')
    bpy.ops.nla.bake(frame_start=a0, frame_end=a1, step=2, only_selected=False, visual_keying=True, clear_constraints=True, use_current_action=False, bake_types={'POSE'})
    bpy.ops.object.mode_set(mode='OBJECT'); act = arm.animation_data.action; act.name = clip; act.use_fake_user = True
    tr = arm.animation_data.nla_tracks.new(); tr.name = clip; tr.strips.new(clip, 1, act); tr.mute = True; arm.animation_data.action = None
    print(clip, round((a1 - a0) / 30, 1), 's', 'faltan', len(miss))
    for o in new: bpy.data.objects.remove(o)
for n, (a, m) in rigs.items():
    for pb in a.pose.bones: pb.matrix_basis.identity()
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_animations=True, export_animation_mode='NLA_TRACKS', export_force_sampling=True, export_frame_step=2, export_image_format='WEBP', export_image_quality=82,
                          export_yup=True, export_skins=True, export_def_bones=False, export_optimize_animation_size=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(OUT).replace('.glb', '.blend'))
print('GLB', os.path.getsize(OUT) / 1e6)
