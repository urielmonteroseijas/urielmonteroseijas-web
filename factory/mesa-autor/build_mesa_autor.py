import bpy
import bmesh
import math
import json
import os
from mathutils import Vector, Euler
from bpy_extras.object_utils import world_to_camera_view

OUT_DIR = "C:/05_BOKE_NOIR/10_WEB/urielmonteroseijas/public/images/mesa-autor"
BLEND_DIR = "C:/05_BOKE_NOIR/10_WEB/urielmonteroseijas/factory/mesa-autor"
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(BLEND_DIR, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

engines = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
if 'CYCLES' in engines:
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 112
    scene.cycles.use_denoising = True
    try:
        prefs = bpy.context.preferences.addons['cycles'].preferences
        for dev_type in ('OPTIX', 'CUDA', 'HIP', 'ONEAPI'):
            try:
                prefs.compute_device_type = dev_type
                prefs.get_devices()
                if any(d.type != 'CPU' for d in prefs.devices):
                    for d in prefs.devices:
                        d.use = True
                    scene.cycles.device = 'GPU'
                    break
            except Exception:
                continue
    except Exception:
        pass
elif 'BLENDER_EEVEE_NEXT' in engines:
    scene.render.engine = 'BLENDER_EEVEE_NEXT'
else:
    scene.render.engine = engines[0]

# Render at true 2K QHD (2560x1440) for razor-sharp shirt & desk detail!
scene.render.resolution_x = 2560
scene.render.resolution_y = 1440
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'

try:
    scene.view_settings.view_transform = 'AgX'
    scene.view_settings.look = 'AgX - Medium High Contrast'
except Exception:
    pass

world = bpy.data.worlds.new("NoirWorld")
scene.world = world
world.use_nodes = True
bg_node = world.node_tree.nodes.get("Background")
if bg_node:
    bg_node.inputs[0].default_value = (0.010, 0.015, 0.028, 1.0)
    bg_node.inputs[1].default_value = 0.55

def make_mat(name, color=(0.5, 0.5, 0.5, 1.0), rough=0.5, metal=0.0, emit_color=None, emit_strength=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = color
        bsdf.inputs["Roughness"].default_value = rough
        bsdf.inputs["Metallic"].default_value = metal
        if emit_color is not None and "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = emit_color
            bsdf.inputs["Emission Strength"].default_value = emit_strength
    return mat

def make_hawaiian_mat():
    mat = bpy.data.materials.new("HawaiianShirtMat")
    mat.use_nodes = True
    nt = mat.node_tree
    nodes = nt.nodes
    links = nt.links
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = 0.84

    tex_coord = nodes.new("ShaderNodeTexCoord")
    mapping = nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (3.4, 3.4, 3.4)

    vor_flower = nodes.new("ShaderNodeTexVoronoi")
    vor_flower.inputs["Scale"].default_value = 9.5
    vor_flower.inputs["Randomness"].default_value = 0.85

    vor_petal = nodes.new("ShaderNodeTexVoronoi")
    vor_petal.feature = 'DISTANCE_TO_EDGE'
    vor_petal.inputs["Scale"].default_value = 18.0

    noise_leaf = nodes.new("ShaderNodeTexNoise")
    noise_leaf.inputs["Scale"].default_value = 7.5
    noise_leaf.inputs["Detail"].default_value = 8.0
    noise_leaf.inputs["Roughness"].default_value = 0.68

    mix_pat = nodes.new("ShaderNodeMix")
    mix_pat.data_type = 'FLOAT'
    mix_pat.inputs["Factor"].default_value = 0.38

    ramp = nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.12
    ramp.color_ramp.elements[0].color = (0.98, 0.80, 0.18, 1.0)  # golden stamen
    ramp.color_ramp.elements[1].position = 0.54
    ramp.color_ramp.elements[1].color = (0.018, 0.14, 0.24, 1.0)  # deep vintage navy-teal cotton ground

    e_coral = ramp.color_ramp.elements.new(0.24)
    e_coral.color = (0.92, 0.17, 0.12, 1.0)  # vivid hibiscus coral-red
    e_cream = ramp.color_ramp.elements.new(0.33)
    e_cream.color = (0.96, 0.90, 0.74, 1.0)  # cream plumeria petal
    e_green = ramp.color_ramp.elements.new(0.43)
    e_green.color = (0.10, 0.44, 0.26, 1.0)  # tropical palm leaf green

    # Subtle fabric weave bump
    weave = nodes.new("ShaderNodeTexNoise")
    weave.inputs["Scale"].default_value = 220.0
    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.10

    links.new(tex_coord.outputs["Object"], mapping.inputs["Vector"])
    links.new(mapping.outputs["Vector"], vor_flower.inputs["Vector"])
    links.new(mapping.outputs["Vector"], vor_petal.inputs["Vector"])
    links.new(mapping.outputs["Vector"], noise_leaf.inputs["Vector"])
    links.new(vor_flower.outputs["Distance"], mix_pat.inputs["A"])
    links.new(noise_leaf.outputs["Fac"], mix_pat.inputs["B"])
    links.new(mix_pat.outputs["Result"], ramp.inputs["Fac"])
    links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    links.new(mapping.outputs["Vector"], weave.inputs["Vector"])
    links.new(weave.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat

def make_wood_mat():
    mat = bpy.data.materials.new("WalnutWoodMat")
    mat.use_nodes = True
    nt = mat.node_tree
    nodes = nt.nodes
    links = nt.links
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = 0.34

    coord = nodes.new("ShaderNodeTexCoord")
    mapping = nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (1.6, 9.0, 1.0)
    noise = nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 6.5
    noise.inputs["Detail"].default_value = 9.0
    ramp = nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.24
    ramp.color_ramp.elements[0].color = (0.042, 0.022, 0.012, 1.0)
    ramp.color_ramp.elements[1].position = 0.78
    ramp.color_ramp.elements[1].color = (0.125, 0.068, 0.036, 1.0)

    links.new(coord.outputs["Object"], mapping.inputs["Vector"])
    links.new(mapping.outputs["Vector"], noise.inputs["Vector"])
    links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    return mat

mat_wood = make_wood_mat()
mat_chair_wood = make_mat("ChairWood", (0.11, 0.058, 0.030, 1.0), rough=0.36)
mat_wall = make_mat("DarkWall", (0.016, 0.020, 0.030, 1.0), rough=0.88)
mat_blind = make_mat("VenetianBlind", (0.06, 0.045, 0.035, 1.0), rough=0.45)
mat_brass = make_mat("AgedBrass", (0.80, 0.60, 0.22, 1.0), rough=0.26, metal=0.90)
mat_dark_metal = make_mat("DarkMetal", (0.06, 0.065, 0.075, 1.0), rough=0.30, metal=0.85)
mat_silver = make_mat("LaptopAluminum", (0.34, 0.37, 0.42, 1.0), rough=0.26, metal=0.88)
mat_keys = make_mat("DarkKeys", (0.035, 0.038, 0.045, 1.0), rough=0.55)
mat_screen = make_mat(
    "LaptopScreen",
    (0.025, 0.10, 0.16, 1.0),
    rough=0.14,
    emit_color=(0.12, 0.56, 0.78, 1.0),
    emit_strength=1.9,
)
mat_ceramic = make_mat("CreamCeramic", (0.88, 0.84, 0.76, 1.0), rough=0.22)
mat_tea = make_mat("HerbalInfusion", (0.46, 0.17, 0.035, 1.0), rough=0.07)
mat_tag = make_mat("TeaTag", (0.95, 0.78, 0.20, 1.0), rough=0.75)
mat_cork = make_mat("CorkCoaster", (0.32, 0.20, 0.11, 1.0), rough=0.88)
mat_paper = make_mat("ManuscriptPaper", (0.94, 0.91, 0.84, 1.0), rough=0.82)
mat_card_red = make_mat("CardHeartRed", (0.78, 0.10, 0.12, 1.0), rough=0.45)
mat_card_white = make_mat("CardWhite", (0.97, 0.95, 0.90, 1.0), rough=0.42)
mat_sunglass_frame = make_mat("TortoiseFrame", (0.03, 0.020, 0.015, 1.0), rough=0.16, metal=0.12)
mat_sunglass_lens = make_mat("DarkLens", (0.012, 0.018, 0.024, 1.0), rough=0.05, metal=0.40)
mat_hawaiian = make_hawaiian_mat()
mat_button = make_mat("CoconutButton", (0.90, 0.84, 0.70, 1.0), rough=0.35)
mat_bulb = make_mat("WarmBulb", (1.0, 0.85, 0.55, 1.0), rough=0.2, emit_color=(1.0, 0.76, 0.40, 1.0), emit_strength=16.0)
mat_cable = make_mat("LampCord", (0.045, 0.05, 0.06, 1.0), rough=0.58)
mat_pen_red = make_mat("RedInkPen", (0.72, 0.11, 0.10, 1.0), rough=0.28, metal=0.25)
mat_gold_watch = make_mat("SolidGoldWatch", (0.96, 0.76, 0.24, 1.0), rough=0.17, metal=0.96)
mat_watch_dial = make_mat("WatchDial", (0.035, 0.04, 0.05, 1.0), rough=0.20, metal=0.25)

def add_bevel(obj, width=0.008, segments=3):
    mod = obj.modifiers.new("Bevel", 'BEVEL')
    mod.width = width
    mod.segments = segments

def add_subsurf(obj, levels=1):
    mod = obj.modifiers.new("Subsurf", 'SUBSURF')
    mod.levels = levels
    mod.render_levels = levels

def smooth_obj(obj):
    for poly in obj.data.polygons:
        poly.use_smooth = True

# ==============================================================================
# 1. DESK TABLETOP (clean gap on the right so the wooden chair + draped shirt never intersect the desk!)
# ==============================================================================
bpy.ops.mesh.primitive_cube_add(size=1.0, location=(-0.31, 0.10, -0.04))
desk = bpy.context.active_object
desk.name = "Desk_Tabletop"
desk.scale = (1.52, 1.12, 0.08)
bpy.ops.object.transform_apply(scale=True)
add_bevel(desk, 0.012, 3)
desk.data.materials.append(mat_wood)

for wx, wname in ((1.40, "Wall_Right"), (-1.52, "Wall_Left")):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(wx, 1.18, 0.75))
    w = bpy.context.active_object
    w.name = wname
    w.scale = (0.95, 0.14, 2.4)
    bpy.ops.object.transform_apply(scale=True)
    w.data.materials.append(mat_wall)

for i in range(16):
    z_pos = 0.06 + i * 0.088
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(-0.06, 1.14, z_pos))
    slat = bpy.context.active_object
    slat.name = f"Venetian_Slat_{i:02d}"
    slat.scale = (1.98, 0.042, 0.007)
    slat.rotation_euler = (math.radians(32), 0, 0)
    bpy.ops.object.transform_apply(scale=True)
    slat.data.materials.append(mat_blind)

mat_bokeh_warm = make_mat("BokehWarm", (1, 0.7, 0.3, 1), emit_color=(1.0, 0.68, 0.28, 1.0), emit_strength=4.5)
mat_bokeh_cyan = make_mat("BokehCyan", (0.2, 0.8, 1.0, 1), emit_color=(0.15, 0.75, 0.95, 1.0), emit_strength=3.8)
for idx, (bx, by, bz, br, bmat) in enumerate([
    (-0.78, 3.6, 0.34, 0.04, mat_bokeh_warm),
    (-0.44, 3.8, 0.30, 0.03, mat_bokeh_cyan),
    (0.15, 3.7, 0.35, 0.045, mat_bokeh_warm),
    (0.48, 3.5, 0.32, 0.035, mat_bokeh_cyan),
]):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=br, location=(bx, by, bz))
    sp = bpy.context.active_object
    sp.name = f"BayLight_{idx}"
    sp.data.materials.append(bmat)

# ==============================================================================
# 2. ARCHITECT DESK LAMP + POWER CORD (exact connected joints)
# ==============================================================================
lamp_j0 = Vector((-0.78, 0.28, 0.024))
lamp_j1 = Vector((-0.68, 0.23, 0.36))
lamp_j2 = Vector((-0.40, 0.10, 0.37))

bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.092, depth=0.024, location=(-0.78, 0.28, 0.012))
lamp_base = bpy.context.active_object
lamp_base.name = "Lamp_Base"
add_bevel(lamp_base, 0.005, 3)
smooth_obj(lamp_base)
lamp_base.data.materials.append(mat_dark_metal)

def add_rod(name, p_a, p_b, rad, mat):
    vec = p_b - p_a
    mid = (p_a + p_b) * 0.5
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=rad, depth=vec.length, location=mid)
    rod = bpy.context.active_object
    rod.name = name
    rod.rotation_euler = vec.to_track_quat('Z', 'Y').to_euler()
    smooth_obj(rod)
    rod.data.materials.append(mat)
    return rod

add_rod("Lamp_Arm_Lower", lamp_j0, lamp_j1, 0.0105, mat_brass)
add_rod("Lamp_Arm_Upper", lamp_j1, lamp_j2, 0.0095, mat_brass)

for j_idx, j_pt in enumerate((lamp_j1, lamp_j2)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=0.016, location=j_pt)
    knuckle = bpy.context.active_object
    knuckle.name = f"Lamp_Joint_{j_idx}"
    smooth_obj(knuckle)
    knuckle.data.materials.append(mat_dark_metal)

bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=0.105, radius2=0.038, depth=0.14, location=(-0.38, 0.08, 0.33))
shade = bpy.context.active_object
shade.name = "Lamp_Shade"
shade.rotation_euler = (math.radians(22), math.radians(-34), math.radians(10))
add_bevel(shade, 0.003, 2)
smooth_obj(shade)
shade.data.materials.append(mat_dark_metal)

bpy.ops.mesh.primitive_uv_sphere_add(radius=0.032, location=(-0.35, 0.06, 0.30))
bulb = bpy.context.active_object
bulb.name = "Lamp_Bulb"
smooth_obj(bulb)
bulb.data.materials.append(mat_bulb)

curve_data = bpy.data.curves.new('LampCableCurve', type='CURVE')
curve_data.dimensions = '3D'
curve_data.bevel_depth = 0.0055
curve_data.resolution_u = 24
spline = curve_data.splines.new('BEZIER')
cable_pts = [
    (-0.78, 0.28, 0.012),
    (-0.88, 0.04, 0.006),
    (-0.66, -0.26, 0.006),
    (-0.26, -0.42, 0.006),
    (-0.06, -0.48, -0.05),
]
spline.bezier_points.add(len(cable_pts) - 1)
for i, pt in enumerate(cable_pts):
    bp = spline.bezier_points[i]
    bp.co = pt
    bp.handle_left_type = 'AUTO'
    bp.handle_right_type = 'AUTO'
cable_obj = bpy.data.objects.new('Lamp_Cable', curve_data)
bpy.context.collection.objects.link(cable_obj)
cable_obj.data.materials.append(mat_cable)

# ==============================================================================
# 3. OBJECT 1: HERBAL INFUSION MUG + COASTER + STRING & TAG
# ==============================================================================
mug_pos = Vector((-0.56, -0.15, 0.0))

bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.085, depth=0.010, location=(mug_pos.x, mug_pos.y, 0.005))
coaster = bpy.context.active_object
coaster.name = "Infusion_Coaster"
add_bevel(coaster, 0.003, 2)
smooth_obj(coaster)
coaster.data.materials.append(mat_cork)

bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.060, depth=0.112, location=(mug_pos.x, mug_pos.y, 0.066))
mug = bpy.context.active_object
mug.name = "Infusion_Mug"
bpy.ops.object.mode_set(mode='EDIT')
bm = bmesh.from_edit_mesh(mug.data)
for f in list(bm.faces):
    if f.normal.z > 0.9:
        bm.faces.remove(f)
bmesh.update_edit_mesh(mug.data)
bpy.ops.object.mode_set(mode='OBJECT')
sol = mug.modifiers.new("Solidify", 'SOLIDIFY')
sol.thickness = 0.0075
add_bevel(mug, 0.0025, 2)
smooth_obj(mug)
mug.data.materials.append(mat_ceramic)

bpy.ops.mesh.primitive_torus_add(
    major_radius=0.039, minor_radius=0.0085,
    location=(mug_pos.x - 0.062, mug_pos.y - 0.008, 0.066),
    rotation=(math.radians(90), 0, math.radians(-12))
)
handle = bpy.context.active_object
handle.name = "Infusion_Handle"
smooth_obj(handle)
handle.data.materials.append(mat_ceramic)

bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.053, depth=0.01, location=(mug_pos.x, mug_pos.y, 0.104))
liquid = bpy.context.active_object
liquid.name = "Infusion_Liquid"
liquid.data.materials.append(mat_tea)

str_curve = bpy.data.curves.new('TeaString', type='CURVE')
str_curve.dimensions = '3D'
str_curve.bevel_depth = 0.0014
sp_s = str_curve.splines.new('BEZIER')
s_pts = [
    (mug_pos.x + 0.018, mug_pos.y - 0.01, 0.103),
    (mug_pos.x + 0.054, mug_pos.y - 0.030, 0.125),
    (mug_pos.x + 0.066, mug_pos.y - 0.036, 0.060),
]
sp_s.bezier_points.add(len(s_pts) - 1)
for i, pt in enumerate(s_pts):
    bp = sp_s.bezier_points[i]
    bp.co = pt
    bp.handle_left_type = 'AUTO'
    bp.handle_right_type = 'AUTO'
str_obj = bpy.data.objects.new('Infusion_String', str_curve)
bpy.context.collection.objects.link(str_obj)
str_obj.data.materials.append(mat_card_white)

bpy.ops.mesh.primitive_cube_add(size=1.0, location=(mug_pos.x + 0.068, mug_pos.y - 0.038, 0.046))
tea_tag = bpy.context.active_object
tea_tag.name = "Infusion_Tag"
tea_tag.scale = (0.018, 0.002, 0.024)
tea_tag.rotation_euler = (math.radians(8), math.radians(-10), math.radians(26))
bpy.ops.object.transform_apply(scale=True)
tea_tag.data.materials.append(mat_tag)

# ==============================================================================
# 4. OBJECT 2: OPEN LAPTOP
# ==============================================================================
lap_pos = Vector((-0.12, 0.22, 0.008))
lap_yaw = math.radians(-8)

bpy.ops.mesh.primitive_cube_add(size=1.0, location=(lap_pos.x, lap_pos.y, 0.009))
lap_base = bpy.context.active_object
lap_base.name = "Laptop_Base"
lap_base.scale = (0.42, 0.28, 0.015)
lap_base.rotation_euler = (0, 0, lap_yaw)
bpy.ops.object.transform_apply(scale=True)
add_bevel(lap_base, 0.004, 2)
lap_base.data.materials.append(mat_silver)

bpy.ops.mesh.primitive_cube_add(size=1.0, location=(lap_pos.x - 0.004, lap_pos.y + 0.018, 0.017))
lap_kb = bpy.context.active_object
lap_kb.name = "Laptop_Keyboard"
lap_kb.scale = (0.35, 0.13, 0.003)
lap_kb.rotation_euler = (0, 0, lap_yaw)
bpy.ops.object.transform_apply(scale=True)
lap_kb.data.materials.append(mat_keys)

hinge_offset = Vector((0.0, 0.135, 0.015))
hinge_offset.rotate(Euler((0, 0, lap_yaw)))
hinge_world = lap_pos + hinge_offset
lid_h = 0.27
tilt = math.radians(-17)

lid_center_local = Vector((0.0, -math.sin(tilt) * (lid_h / 2), math.cos(tilt) * (lid_h / 2)))
lid_center_local.rotate(Euler((0, 0, lap_yaw)))
bpy.ops.mesh.primitive_cube_add(size=1.0, location=hinge_world + lid_center_local)
lap_lid = bpy.context.active_object
lap_lid.name = "Laptop_Lid"
lap_lid.scale = (0.42, 0.010, lid_h)
lap_lid.rotation_euler = (tilt, 0, lap_yaw)
bpy.ops.object.transform_apply(scale=True)
add_bevel(lap_lid, 0.003, 2)
lap_lid.data.materials.append(mat_silver)

scr_offset = Vector((0.0, -0.007, 0.0))
scr_offset.rotate(Euler((tilt, 0, lap_yaw)))
bpy.ops.mesh.primitive_cube_add(size=1.0, location=hinge_world + lid_center_local + scr_offset)
lap_scr = bpy.context.active_object
lap_scr.name = "Laptop_Screen"
lap_scr.scale = (0.388, 0.002, 0.238)
lap_scr.rotation_euler = (tilt, 0, lap_yaw)
bpy.ops.object.transform_apply(scale=True)
lap_scr.data.materials.append(mat_screen)

# ==============================================================================
# 5. OBJECT 3: FULL RECOGNIZABLE SLATTED WOODEN CHAIR + AUTHENTIC TAILORED HAWAIIAN SHIRT
# ==============================================================================
# Placed cleanly to the right of Desk_Tabletop (desk ends at x=+0.45, shirt leftmost sleeve is ~+0.51),
# backrest leaning slightly BACKWARD (-8 deg around local X) like a real wooden chair so spindles
# NEVER poke through the shirt front, while the right half of the chair backrest & wooden seat remain clearly exposed!
chair_root = Vector((0.82, -0.02, -0.25))
chair_yaw = math.radians(-28)
back_tilt = math.radians(-8)  # negative X tilts +Z toward +Y (backward away from seat!)

def chair_world(lx, ly, lz):
    v = Vector((lx, ly, lz))
    v.rotate(Euler((0, 0, chair_yaw)))
    return chair_root + v

def chair_back_world(lx, z_along, y_off=0.0):
    # Points along the tilted backrest plane starting at backrest base (ly=0.02, lz=0.0)
    v = Vector((lx, y_off, z_along))
    v.rotate(Euler((back_tilt, 0, 0)))
    v += Vector((0.0, 0.02, 0.0))
    v.rotate(Euler((0, 0, chair_yaw)))
    return chair_root + v

# Wooden chair seat
bpy.ops.mesh.primitive_cube_add(size=1.0, location=chair_world(0.0, -0.20, 0.0))
c_seat = bpy.context.active_object
c_seat.name = "Chair_Seat"
c_seat.scale = (0.52, 0.46, 0.036)
c_seat.rotation_euler = (0, 0, chair_yaw)
bpy.ops.object.transform_apply(scale=True)
add_bevel(c_seat, 0.010, 3)
c_seat.data.materials.append(mat_chair_wood)

# Front & back chair legs
for lx in (-0.22, 0.22):
    for ly in (-0.39, 0.0):
        bpy.ops.mesh.primitive_cylinder_add(
            vertices=20, radius=0.019, depth=0.45,
            location=chair_world(lx, ly, -0.23)
        )
        leg = bpy.context.active_object
        leg.name = f"Chair_Leg_{lx}_{ly}"
        smooth_obj(leg)
        leg.data.materials.append(mat_chair_wood)

# Backrest side posts (stiles) rising along back_tilt
back_rot = Euler((back_tilt, 0, 0))
back_rot.rotate(Euler((0, 0, chair_yaw)))

for side_x in (-0.23, 0.23):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=24, radius=0.020, depth=0.64,
        location=chair_back_world(side_x, 0.32)
    )
    stile = bpy.context.active_object
    stile.name = f"Chair_Stile_{side_x}"
    stile.rotation_euler = back_rot
    smooth_obj(stile)
    stile.data.materials.append(mat_chair_wood)

# 4 vertical wooden spindles inside the chair backrest (right spindles clearly visible beside the shirt!)
for sp_x in (-0.135, -0.045, 0.045, 0.135):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=16, radius=0.010, depth=0.57,
        location=chair_back_world(sp_x, 0.295)
    )
    spindle = bpy.context.active_object
    spindle.name = f"Chair_Spindle_{sp_x:.2f}"
    spindle.rotation_euler = back_rot
    smooth_obj(spindle)
    spindle.data.materials.append(mat_chair_wood)

# Top crest rail of chair backrest (right third uncovered so wooden chair top rail & post read immediately!)
bpy.ops.mesh.primitive_cube_add(size=1.0, location=chair_back_world(0.0, 0.60))
crest = bpy.context.active_object
crest.name = "Chair_CrestRail"
crest.scale = (0.50, 0.036, 0.076)
crest.rotation_euler = back_rot
bpy.ops.object.transform_apply(scale=True)
add_bevel(crest, 0.014, 3)
crest.data.materials.append(mat_chair_wood)

# ------------------------------------------------------------------------------
# TAILORED HAWAIIAN CAMP-COLLAR SHIRT (draped casually over the left-center of
# the chair backrest: open V-neck showing inner back yoke + neck label, flat
# notched Cuban camp-collar lapels, seamless draped short sleeves, overlapping
# button placket with 4 coconut buttons, parted front hem over the chair seat!)
# ------------------------------------------------------------------------------
shirt_origin = chair_back_world(-0.075, 0.642, y_off=-0.012)
shirt_rot = Euler((math.radians(-3), math.radians(-2), chair_yaw + math.radians(4)))

mat_shirt_inside = make_mat("HawaiianInnerYoke", (0.015, 0.09, 0.15, 1.0), rough=0.88)
mat_neck_label = make_mat("ShirtWovenLabel", (0.93, 0.90, 0.82, 1.0), rough=0.75)

def build_tailored_shirt():
    bm_s = bmesh.new()

    # Clean quad topology (18x22) -> silky smooth with Subsurf(2) in Color/Clay,
    # and clean architectural grid in Wireframe when Subsurf is turned off!
    width = 0.39
    length = 0.56

    def shoulder_drop_fn(u_val):
        # Smooth anatomical shoulder slope + natural 2.4cm gravity droop on the free right shoulder (u > 0)!
        u_abs = abs(u_val)
        base_slope = max(0.0, u_abs - 0.34) * 0.115
        free_sag = (max(0.0, (u_val + 0.15) / 1.15) ** 1.5) * 0.026
        return base_slope + free_sag

    # Build LEFT front panel (u in [-1.0 .. -0.02]) and RIGHT front panel (u in [+0.02 .. +1.0], overlapping to -0.055 below V-neck!)
    # Having TWO genuinely separate front panels makes the open V-neck, button placket overlap, and parted bottom hem 100% real!
    ny = 22
    nx_half = 9

    def make_front_panel(is_right_side):
        # Viewer's left side is u < 0; viewer's right side (shirt's left chest with pocket) overlaps on top down center placket!
        panel_rows = []
        for j in range(ny + 1):
            v = j / ny  # 0 at shoulder seam, 1 at bottom hem
            row = []
            for i in range(nx_half + 1):
                t_u = i / nx_half  # 0 = center front edge (V-neck -> placket -> hem), 1 = outer side / armhole
                # Open V-neck above v=0.23, overlapping placket from v=0.23..0.84, slight natural hem part at v>0.84!
                if v < 0.23:
                    # V-neck opening tapers smoothly from neck (|u|=0.36 at v=0) down to first button (u=0 at v=0.23)
                    k = 1.0 - (v / 0.23)
                    u_inner = (0.36 * (k ** 0.85)) * (1.0 if is_right_side else -1.0)
                else:
                    # Placket overlap: top panel extends 0.038 across center; bottom hem parts gently
                    hem_part = max(0.0, (v - 0.84) / 0.16) ** 1.5 * 0.045
                    if is_right_side:
                        u_inner = -0.038 + hem_part
                    else:
                        u_inner = 0.022 - hem_part

                u_outer = (1.0 if is_right_side else -1.0) * (1.0 + 0.10 * (v ** 1.3))
                u = u_inner + t_u * (u_outer - u_inner)

                x = u * (width * 0.5)
                sh_drop = shoulder_drop_fn(max(-1.0, min(1.0, u)))
                # Subtle natural hem curve
                hem_dip = 0.014 * math.sin(t_u * math.pi) * v
                z = -v * length - sh_drop - hem_dip

                # Drape in Y: front panels hang cleanly in front of the inner back yoke (y_back ~ -0.026)
                crest_wrap = 0.018 * ((1.0 - min(1.0, v * 5.2)) ** 2)
                seat_kick = -0.064 * (max(0.0, (v - 0.72) / 0.28) ** 1.8)
                # Natural vertical fabric drape pleats
                pleat = math.sin(u * 11.5 + (0.4 if is_right_side else -0.5)) * 0.012 * (v ** 0.85)
                overlap_offset = -0.0065 if is_right_side else 0.0

                y = -0.054 + crest_wrap + seat_kick + pleat + overlap_offset
                row.append(bm_s.verts.new((x, y, z)))
            panel_rows.append(row)

        for j in range(ny):
            for i in range(nx_half):
                v1 = panel_rows[j][i]
                v2 = panel_rows[j][i + 1]
                v3 = panel_rows[j + 1][i + 1]
                v4 = panel_rows[j + 1][i]
                if is_right_side:
                    bm_s.faces.new((v1, v2, v3, v4))
                else:
                    bm_s.faces.new((v2, v1, v4, v3))
        return panel_rows

    left_panel = make_front_panel(False)
    right_panel = make_front_panel(True)

    # Back panel & inner upper back yoke (visible through the open V-neck, cleanly in front of the wooden rail!)
    nx_b = 18
    ny_b = 14
    back_rows = []
    for j in range(ny_b + 1):
        vb = j / ny_b
        brow = []
        for i in range(nx_b + 1):
            u = (i / nx_b) * 2.0 - 1.0
            sh_drop = shoulder_drop_fn(u)
            neck_rise = max(0.0, 1.0 - (abs(u) / 0.40) ** 2) * 0.015 * (1.0 - min(1.0, vb * 2.5))
            # Left shoulder & collar hook back over the chair crest rail; inner V-neck yoke stays in front of the wood (-0.026)!
            x = u * (width * 0.5) * (1.0 + 0.05 * vb)
            if vb <= 0.14:
                # Top collar/shoulder edge hooking slightly back onto the top of the wooden crest rail
                t = vb / 0.14
                y = -0.012 - t * 0.016
                z = -sh_drop + neck_rise - vb * 0.34
            else:
                y = -0.028 - ((vb - 0.14) ** 1.4) * 0.022 + math.sin(u * 9.0) * 0.006 * vb
                z = -sh_drop - vb * 0.42
            brow.append(bm_s.verts.new((x, y, z)))
        back_rows.append(brow)

    for j in range(ny_b):
        for i in range(nx_b):
            bm_s.faces.new((back_rows[j][i + 1], back_rows[j][i], back_rows[j + 1][i], back_rows[j + 1][i + 1]))

    # Bridge left shoulder seam (u from -1.0 to -0.36) and right shoulder seam (u from +0.36 to +1.0)
    # left_panel[0][i] has i=0 at u=-0.36 .. i=nx_half at u=-1.0
    # back_rows[0] has idx=0 at u=-1.0 .. idx=6 at u=-0.33, idx=12 at u=+0.33 .. idx=18 at u=+1.0
    for k in range(6):
        lp_a = left_panel[0][nx_half - int(round(k * nx_half / 6))]
        lp_b = left_panel[0][nx_half - int(round((k + 1) * nx_half / 6))]
        if lp_a != lp_b:
            bm_s.faces.new((lp_a, back_rows[0][k], back_rows[0][k + 1], lp_b))

        rp_a = right_panel[0][int(round(k * nx_half / 6))]
        rp_b = right_panel[0][int(round((k + 1) * nx_half / 6))]
        if rp_a != rp_b:
            bm_s.faces.new((rp_a, rp_b, back_rows[0][12 + k + 1], back_rows[0][12 + k]))

    # Connect outer side seams (armhole ends at j=7 -> v=0.32; below j=7 bridge front side edge to back side edge for real garment depth!)
    for j_f in range(7, 15):
        jb = min(ny_b - 1, int(round((j_f / 15) * ny_b)))
        jb_next = min(ny_b, jb + 1)
        bm_s.faces.new((left_panel[j_f][nx_half], back_rows[jb][0], back_rows[jb_next][0], left_panel[j_f + 1][nx_half]))
        bm_s.faces.new((right_panel[j_f + 1][nx_half], back_rows[jb_next][nx_b], back_rows[jb][nx_b], right_panel[j_f][nx_half]))

    mesh_s = bpy.data.meshes.new("HawaiianShirtTorsoMesh")
    bm_s.to_mesh(mesh_s)
    bm_s.free()

    obj_s = bpy.data.objects.new("Hawaiian_Shirt_Torso", mesh_s)
    bpy.context.collection.objects.link(obj_s)
    obj_s.location = shirt_origin
    obj_s.rotation_euler = shirt_rot
    sol_m = obj_s.modifiers.new("Solidify", 'SOLIDIFY')
    sol_m.thickness = 0.0038
    add_subsurf(obj_s, 2)
    smooth_obj(obj_s)
    obj_s.data.materials.append(mat_hawaiian)
    return obj_s

shirt_obj = build_tailored_shirt()

# Small woven brand label inside the back neck yoke (visible inside the V-neck opening!)
lbl_loc = Vector((0.0, -0.024, -0.048))
lbl_loc.rotate(shirt_rot)
bpy.ops.mesh.primitive_cube_add(size=1.0, location=shirt_origin + lbl_loc)
neck_lbl = bpy.context.active_object
neck_lbl.name = "Hawaiian_NeckLabel"
neck_lbl.scale = (0.028, 0.002, 0.015)
neck_lbl.rotation_euler = shirt_rot
bpy.ops.object.transform_apply(scale=True)
neck_lbl.data.materials.append(mat_neck_label)

# Build TWO SEAMLESS DRAPED SHORT SLEEVES (matching asymmetric right shoulder droop!)
def build_draped_sleeve(side):
    bm_sl = bmesh.new()
    rings = 10
    segs = 16
    ring_verts = []
    right_drop = 0.026 if side == 1 else 0.002
    for r in range(rings + 1):
        t = r / rings  # 0 = tucked shoulder cap, 1 = open short-sleeve cuff
        cx = side * (0.186 + 0.072 * (t ** 0.92))
        cy = -0.032 - 0.020 * math.sin(t * 2.0)
        cz = -0.128 - right_drop - t * 0.205

        # At r=0 (armhole), oval spans z from -0.076 (exact shoulder tip!) down to -0.180 (underarm),
        # tapering inward slightly at r=0 so it sockets cleanly inside the shoulder seam with ZERO upward protrusion!
        cap_tuck = 0.88 if r == 0 else 1.0
        rz = (0.052 - 0.010 * t) * cap_tuck
        ry = (0.044 + 0.012 * t) * cap_tuck

        row = []
        for s in range(segs):
            ang = (s / segs) * 2.0 * math.pi  # ang=0 is top of sleeve, ang=pi is underarm
            fold = 1.0 + 0.08 * t * math.sin(ang * 3.0 + side * 0.7)
            # Tilt the sleeve cross-section so at r=0 it lies parallel to the armhole plane, and by r=1 it opens horizontally as a short-sleeve cuff!
            cuff_blend = t ** 0.85
            armhole_z = math.cos(ang) * rz * (1.0 - 0.72 * cuff_blend)
            cuff_x = side * math.cos(ang) * (0.036 * cuff_blend) * fold
            px = cx + cuff_x - side * (0.010 if (r == 0 and math.cos(ang) > 0) else 0.0)
            py = cy + math.sin(ang) * ry * fold
            pz = cz + armhole_z - (0.012 * cuff_blend * (1.0 - math.cos(ang)))
            row.append(bm_sl.verts.new((px, py, pz)))
        ring_verts.append(row)

    for r in range(rings):
        for s in range(segs):
            s_next = (s + 1) % segs
            if side == 1:
                bm_sl.faces.new((ring_verts[r][s], ring_verts[r][s_next], ring_verts[r + 1][s_next], ring_verts[r + 1][s]))
            else:
                bm_sl.faces.new((ring_verts[r][s_next], ring_verts[r][s], ring_verts[r + 1][s], ring_verts[r + 1][s_next]))

    m_sl = bpy.data.meshes.new(f"HawaiianSleeveMesh_{side}")
    bm_sl.to_mesh(m_sl)
    bm_sl.free()
    o_sl = bpy.data.objects.new(f"Hawaiian_Sleeve_{side}", m_sl)
    bpy.context.collection.objects.link(o_sl)
    o_sl.location = shirt_origin
    o_sl.rotation_euler = shirt_rot
    sol_sl = o_sl.modifiers.new("Solidify", 'SOLIDIFY')
    sol_sl.thickness = 0.0036
    add_subsurf(o_sl, 2)
    smooth_obj(o_sl)
    o_sl.data.materials.append(mat_hawaiian)

build_draped_sleeve(-1)
build_draped_sleeve(1)

# Build CRISP FLAT CUBAN / CAMP COLLAR (low 1.8cm neck stand around the open neck + flat pointed lapels lying on the chest!)
def build_camp_collar():
    bm_c = bmesh.new()
    steps = 18
    c_rows = []
    for row_i in range(4):
        # row 0: inner neck seam, row 1: crisp collar fold crease, row 2..3: turned-down flat pointed camp-collar leaf!
        r_list = []
        for s in range(steps + 1):
            u = (s / steps) * 2.0 - 1.0  # -1 left front V-lapel, 0 back center neck, +1 right front V-lapel
            ang = u * math.pi * 0.78
            # Open horseshoe neck curve matching u_inner=+-0.36 -> x=+-0.070 at front, curving behind neck to y=+0.018
            nx_pt = math.sin(ang) * 0.076
            ny_pt = math.cos(ang) * 0.028 - 0.034
            frontness = abs(u) ** 1.6
            sag = (max(0.0, (u + 0.15) / 1.15) ** 1.5) * 0.010

            if row_i == 0:
                px, py = nx_pt, ny_pt
                pz = 0.002 - frontness * 0.034 - sag
            elif row_i == 1:
                px = nx_pt * 1.03
                py = ny_pt - 0.002
                pz = 0.021 - frontness * 0.040 - sag
            else:
                t = (row_i - 1) / 2.0
                point_flare = 0.030 + 0.046 * (abs(u) ** 2.0)
                px = nx_pt + math.sin(ang) * (t * point_flare * 1.18)
                py = ny_pt + math.cos(ang) * (t * 0.018) - (frontness * t * 0.032)
                pz = (0.021 - frontness * 0.040 - sag) - t * (0.028 + 0.044 * frontness)
            r_list.append(bm_c.verts.new((px, py, pz)))
        c_rows.append(r_list)

    for r in range(3):
        for s in range(steps):
            bm_c.faces.new((c_rows[r][s], c_rows[r][s + 1], c_rows[r + 1][s + 1], c_rows[r + 1][s]))

    m_c = bpy.data.meshes.new("HawaiianCampCollarMesh")
    bm_c.to_mesh(m_c)
    bm_c.free()
    o_c = bpy.data.objects.new("Hawaiian_CampCollar", m_c)
    bpy.context.collection.objects.link(o_c)
    o_c.location = shirt_origin
    o_c.rotation_euler = shirt_rot
    sol_c = o_c.modifiers.new("Solidify", 'SOLIDIFY')
    sol_c.thickness = 0.0032
    add_subsurf(o_c, 2)
    smooth_obj(o_c)
    o_c.data.materials.append(mat_hawaiian)

build_camp_collar()

# Breast pocket + 4 coconut buttons down the overlapping center-front placket
pocket_local = Vector((0.088, -0.056, -0.21))
pocket_local.rotate(shirt_rot)
bpy.ops.mesh.primitive_cube_add(size=1.0, location=shirt_origin + pocket_local)
pocket = bpy.context.active_object
pocket.name = "Hawaiian_Pocket"
pocket.scale = (0.066, 0.004, 0.076)
pocket.rotation_euler = shirt_rot
bpy.ops.object.transform_apply(scale=True)
add_bevel(pocket, 0.002, 2)
pocket.data.materials.append(mat_hawaiian)

for b_i in range(4):
    bz = -0.145 - b_i * 0.086
    by = -0.058 - 0.005 * b_i
    b_loc = Vector((-0.006, by, bz))
    b_loc.rotate(shirt_rot)
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=16, radius=0.0065, depth=0.0032,
        location=shirt_origin + b_loc,
        rotation=(math.radians(90) + shirt_rot.x, shirt_rot.y, shirt_rot.z)
    )
    btn = bpy.context.active_object
    btn.name = f"Hawaiian_Button_{b_i}"
    smooth_obj(btn)
    btn.data.materials.append(mat_button)

# ==============================================================================
# 6. OBJECT 4: MANUSCRIPT STACK + J-HEART BOOKMARK + SUNGLASSES + RED PEN
# ==============================================================================
ms_pos = Vector((0.04, -0.19, 0.0))
ms_yaw = math.radians(8)

for p_idx in range(5):
    z_p = 0.004 + p_idx * 0.0052
    rot_jitter = ms_yaw + math.radians((p_idx - 2) * 1.3)
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(ms_pos.x + (p_idx - 2) * 0.003, ms_pos.y, z_p))
    sheet = bpy.context.active_object
    sheet.name = f"Manuscript_Sheet_{p_idx}"
    sheet.scale = (0.30, 0.39, 0.004)
    sheet.rotation_euler = (0, 0, rot_jitter)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(sheet, 0.001, 2)
    sheet.data.materials.append(mat_paper)

card_pos = ms_pos + Vector((0.16, 0.045, 0.025))
bpy.ops.mesh.primitive_cube_add(size=1.0, location=card_pos)
j_card = bpy.context.active_object
j_card.name = "Bookmark_Card_JHeart"
j_card.scale = (0.102, 0.148, 0.0022)
j_card.rotation_euler = (0, 0, ms_yaw - math.radians(22))
bpy.ops.object.transform_apply(scale=True)
add_bevel(j_card, 0.0008, 2)
j_card.data.materials.append(mat_card_white)

bpy.ops.mesh.primitive_cube_add(size=1.0, location=card_pos + Vector((0.025, 0.034, 0.0016)))
pip = bpy.context.active_object
pip.name = "Card_Heart_Accent"
pip.scale = (0.020, 0.020, 0.001)
pip.rotation_euler = (0, 0, ms_yaw + math.radians(23))
bpy.ops.object.transform_apply(scale=True)
pip.data.materials.append(mat_card_red)

bpy.ops.mesh.primitive_cylinder_add(
    vertices=24, radius=0.0062, depth=0.21,
    location=(ms_pos.x - 0.185, ms_pos.y - 0.02, 0.007),
    rotation=(math.radians(90), 0, math.radians(-20))
)
pen = bpy.context.active_object
pen.name = "Editing_Pen"
smooth_obj(pen)
pen.data.materials.append(mat_pen_red)

sg_center = ms_pos + Vector((-0.01, 0.01, 0.036))
sg_yaw = ms_yaw - math.radians(15)
sg_pitch = math.radians(16)

for side in (-1, 1):
    local_off = Vector((side * 0.055, 0.0, 0.0))
    local_off.rotate(Euler((0, 0, sg_yaw)))
    rim_loc = sg_center + local_off
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.037, minor_radius=0.0052,
        location=rim_loc,
        rotation=(sg_pitch, 0, sg_yaw)
    )
    rim = bpy.context.active_object
    rim.name = f"Sunglasses_Rim_{side}"
    rim.scale = (1.16, 0.90, 1.0)
    smooth_obj(rim)
    rim.data.materials.append(mat_sunglass_frame)

    bpy.ops.mesh.primitive_cylinder_add(
        vertices=36, radius=0.035, depth=0.0028,
        location=rim_loc,
        rotation=(sg_pitch, 0, sg_yaw)
    )
    lens = bpy.context.active_object
    lens.name = f"Sunglasses_Lens_{side}"
    lens.scale = (1.15, 0.89, 1.0)
    smooth_obj(lens)
    lens.data.materials.append(mat_sunglass_lens)

    temple_off = Vector((side * 0.092, 0.072, 0.004))
    temple_off.rotate(Euler((0, 0, sg_yaw)))
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=sg_center + temple_off)
    temple = bpy.context.active_object
    temple.name = f"Sunglasses_Temple_{side}"
    temple.scale = (0.0045, 0.135, 0.0065)
    temple.rotation_euler = (math.radians(-4), 0, sg_yaw - side * math.radians(7))
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(temple, 0.0015, 2)
    temple.data.materials.append(mat_sunglass_frame)

bridge_off = Vector((0.0, -0.004, 0.004))
bridge_off.rotate(Euler((0, 0, sg_yaw)))
bpy.ops.mesh.primitive_cylinder_add(
    vertices=16, radius=0.0042, depth=0.034,
    location=sg_center + bridge_off,
    rotation=(0, math.radians(90), sg_yaw)
)
bridge = bpy.context.active_object
bridge.name = "Sunglasses_Bridge"
smooth_obj(bridge)
bridge.data.materials.append(mat_brass)

# ==============================================================================
# 6B. OBJECT 5: STOLEN SOLID-GOLD WRISTWATCH ("EL RELOJERO")
# ==============================================================================
watch_pos = Vector((-0.28, -0.15, 0.011))
watch_yaw = math.radians(22)

bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.042, depth=0.014, location=(watch_pos.x, watch_pos.y, watch_pos.z + 0.004))
w_case = bpy.context.active_object
w_case.name = "GoldWatch_Case"
add_bevel(w_case, 0.003, 3)
smooth_obj(w_case)
w_case.data.materials.append(mat_gold_watch)

bpy.ops.mesh.primitive_torus_add(
    major_radius=0.040, minor_radius=0.0042,
    location=(watch_pos.x, watch_pos.y, watch_pos.z + 0.011)
)
w_bezel = bpy.context.active_object
w_bezel.name = "GoldWatch_Bezel"
smooth_obj(w_bezel)
w_bezel.data.materials.append(mat_gold_watch)

bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.035, depth=0.002, location=(watch_pos.x, watch_pos.y, watch_pos.z + 0.011))
w_dial = bpy.context.active_object
w_dial.name = "GoldWatch_Dial"
w_dial.data.materials.append(mat_watch_dial)

for h_len, h_ang in ((0.020, 35), (0.028, -65)):
    h_off = Vector((math.cos(math.radians(h_ang)) * h_len * 0.45, math.sin(math.radians(h_ang)) * h_len * 0.45, 0.013))
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=watch_pos + h_off)
    hand = bpy.context.active_object
    hand.name = f"GoldWatch_Hand_{h_ang}"
    hand.scale = (h_len, 0.003, 0.0015)
    hand.rotation_euler = (0, 0, math.radians(h_ang))
    bpy.ops.object.transform_apply(scale=True)
    hand.data.materials.append(mat_gold_watch)

crown_off = Vector((0.045, 0.0, 0.005))
crown_off.rotate(Euler((0, 0, watch_yaw)))
bpy.ops.mesh.primitive_cylinder_add(
    vertices=20, radius=0.0055, depth=0.009,
    location=watch_pos + crown_off,
    rotation=(0, math.radians(90), watch_yaw)
)
w_crown = bpy.context.active_object
w_crown.name = "GoldWatch_Crown"
w_crown.data.materials.append(mat_gold_watch)

for side in (-1, 1):
    for link_i in range(5):
        dist = 0.049 + link_i * 0.020
        curve_z = -0.0014 * link_i
        curve_x = side * (link_i ** 1.35) * 0.0038
        l_off = Vector((curve_x, side * dist, 0.003 + curve_z))
        l_off.rotate(Euler((0, 0, watch_yaw)))
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=watch_pos + l_off)
        w_link = bpy.context.active_object
        w_link.name = f"GoldWatch_Link_{side}_{link_i}"
        w_link.scale = (0.034, 0.016, 0.006)
        w_link.rotation_euler = (0, 0, watch_yaw - side * math.radians(link_i * 4))
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(w_link, 0.0016, 2)
        w_link.data.materials.append(mat_gold_watch)

# ==============================================================================
# 7. LIGHTING (Warm key lamp + cool window slats + dedicated crisp key/rim on the shirt!)
# ==============================================================================
bpy.ops.object.light_add(type='SPOT', location=(-0.33, 0.05, 0.31))
spot = bpy.context.active_object
spot.name = "Key_DeskLamp_Spot"
spot.data.energy = 75.0
spot.data.color = (1.0, 0.77, 0.44)
spot.data.spot_size = math.radians(88)
spot.data.spot_blend = 0.55
spot.data.shadow_soft_size = 0.04
spot_dir = Vector((-0.04, -0.17, 0.0)) - spot.location
spot.rotation_euler = spot_dir.to_track_quat('-Z', 'Y').to_euler()

bpy.ops.object.light_add(type='AREA', location=(-0.35, 2.35, 1.25))
ven_light = bpy.context.active_object
ven_light.name = "Venetian_Window_Light"
ven_light.data.energy = 125.0
ven_light.data.color = (0.30, 0.72, 1.0)
ven_light.data.size = 0.90
ven_dir = Vector((0.05, -0.05, 0.05)) - ven_light.location
ven_light.rotation_euler = ven_dir.to_track_quat('-Z', 'Y').to_euler()

# Dedicated soft warm room bounce illuminating the Hawaiian shirt & wooden chair clearly!
bpy.ops.object.light_add(type='AREA', location=(0.92, -1.15, 0.85))
shirt_fill = bpy.context.active_object
shirt_fill.name = "Shirt_Warm_Key"
shirt_fill.data.energy = 62.0
shirt_fill.data.color = (1.0, 0.86, 0.64)
shirt_fill.data.size = 0.72
sf_dir = (shirt_origin + Vector((0.0, 0.0, -0.22))) - shirt_fill.location
shirt_fill.rotation_euler = sf_dir.to_track_quat('-Z', 'Y').to_euler()

bpy.ops.object.light_add(type='AREA', location=(lap_pos.x, lap_pos.y + 0.04, 0.16))
lap_light = bpy.context.active_object
lap_light.name = "Laptop_Glow_Light"
lap_light.data.energy = 8.0
lap_light.data.color = (0.18, 0.78, 0.98)
lap_light.data.size = 0.32
ll_dir = Vector((lap_pos.x, lap_pos.y - 0.3, 0.0)) - lap_light.location
lap_light.rotation_euler = ll_dir.to_track_quat('-Z', 'Y').to_euler()

# ==============================================================================
# 8. LOCKED 2K CAMERA (Framing all 5 elements + full chair & shirt comfortably in frame!)
# ==============================================================================
cam_loc = Vector((0.06, -1.82, 1.12))
cam_target = Vector((0.06, 0.20, 0.26))
bpy.ops.object.camera_add(location=cam_loc)
cam = bpy.context.active_object
cam.name = "Hero_Locked_Camera"
cam.data.lens = 34.0
cam_dir = cam_target - cam_loc
cam.rotation_euler = cam_dir.to_track_quat('-Z', 'Y').to_euler()
scene.camera = cam

bpy.context.view_layer.update()

shirt_center_3d = shirt_origin + Vector((0.0, -0.04, -0.22))
anchors_3d = {
    "infusion": Vector((mug_pos.x, mug_pos.y, 0.07)),
    "portatil": Vector((lap_pos.x, lap_pos.y + 0.05, 0.15)),
    "reloj": Vector((watch_pos.x, watch_pos.y, 0.02)),
    "camisa": shirt_center_3d,
    "manuscrito": Vector((ms_pos.x + 0.01, ms_pos.y + 0.01, 0.04)),
    "cable_borde": Vector((-0.06, -0.46, -0.02)),
    "lampara": Vector((-0.38, 0.08, 0.34)),
}
projected = {}
for key, vec in anchors_3d.items():
    co_2d = world_to_camera_view(scene, cam, vec)
    projected[key] = {
        "xPct": round(float(co_2d.x) * 100.0, 2),
        "yPct": round((1.0 - float(co_2d.y)) * 100.0, 2),
    }

with open(f"{OUT_DIR}/coords.json", "w", encoding="utf-8") as f:
    json.dump(projected, f, indent=2)

blend_path = f"{BLEND_DIR}/mesa_autor.blend"
bpy.ops.wm.save_as_mainfile(filepath=blend_path)

# PASS 1: 2K 3D COLOR
scene.render.filepath = f"{OUT_DIR}/mesa-3d-color.png"
bpy.ops.render.render(write_still=True)

# PASS 2: 2K 3D CLAY MAQUETTE
mat_clay = make_mat("ArchitectClay", (0.72, 0.70, 0.66, 1.0), rough=0.68, metal=0.0)
keep_emission_objs = {"Lamp_Bulb", "Laptop_Screen"} | {f"BayLight_{i}" for i in range(4)}

for obj in scene.objects:
    if obj.type in {'MESH', 'CURVE'} and obj.name not in keep_emission_objs:
        obj.data.materials.clear()
        obj.data.materials.append(mat_clay)

scene.render.filepath = f"{OUT_DIR}/mesa-3d-clay.png"
bpy.ops.render.render(write_still=True)

# PASS 3: 2K 3D BLUEPRINT WIREFRAME
# Turn off Subsurf on shirt meshes for crisp, clean architectural wireframe topology!
for obj in scene.objects:
    if obj.name.startswith("Hawaiian_"):
        for mod in obj.modifiers:
            if mod.type == 'SUBSURF':
                mod.show_render = False

if bg_node:
    bg_node.inputs[0].default_value = (0.014, 0.020, 0.032, 1.0)
    bg_node.inputs[1].default_value = 1.0

mat_wire = bpy.data.materials.new("BlueprintWireMat")
mat_wire.use_nodes = True
w_nt = mat_wire.node_tree
w_nodes = w_nt.nodes
w_links = w_nt.links
w_nodes.clear()

out_n = w_nodes.new("ShaderNodeOutputMaterial")
mix_s = w_nodes.new("ShaderNodeMixShader")
wire_n = w_nodes.new("ShaderNodeWireframe")
wire_n.use_pixel_size = True
wire_n.inputs["Size"].default_value = 1.6

dark_body = w_nodes.new("ShaderNodeBsdfDiffuse")
dark_body.inputs["Color"].default_value = (0.018, 0.025, 0.038, 1.0)

cyan_edge = w_nodes.new("ShaderNodeEmission")
cyan_edge.inputs["Color"].default_value = (0.38, 0.84, 0.96, 1.0)
cyan_edge.inputs["Strength"].default_value = 2.3

w_links.new(wire_n.outputs["Fac"], mix_s.inputs["Fac"])
w_links.new(dark_body.outputs["BSDF"], mix_s.inputs[1])
w_links.new(cyan_edge.outputs["Emission"], mix_s.inputs[2])
w_links.new(mix_s.outputs["Shader"], out_n.inputs["Surface"])

mat_wire_gold = mat_wire.copy()
mat_wire_gold.name = "BlueprintWireGold"
for n in mat_wire_gold.node_tree.nodes:
    if n.type == 'EMISSION':
        n.inputs["Color"].default_value = (1.0, 0.82, 0.24, 1.0)
        n.inputs["Strength"].default_value = 2.7

gold_prefixes = ("Infusion_", "GoldWatch_", "Manuscript_", "Sunglasses_", "Bookmark_", "Card_", "Hawaiian_", "Editing_")
for obj in scene.objects:
    if obj.type == 'LIGHT':
        obj.hide_render = True
    elif obj.type in {'MESH', 'CURVE'}:
        obj.data.materials.clear()
        if obj.name.startswith(gold_prefixes):
            obj.data.materials.append(mat_wire_gold)
        else:
            obj.data.materials.append(mat_wire)

scene.render.filepath = f"{OUT_DIR}/mesa-3d-wire.png"
bpy.ops.render.render(write_still=True)

print("BLENDER_MESA_V2_SUCCESS:", json.dumps(projected))
