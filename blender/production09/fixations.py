"""The seven approved trims, now supplied with a real centre mount. A narrow
returnable-bottle stopper cannot support two unattached horns in space."""
from outils import *
bpy.ops.wm.open_mainfile(filepath=str(R/'blender/production08/masters/equipements.blend'));garn=mat('Adaptateur / PA graphite',(.032,.046,.041),.12,.39);rub=mat('Semelle élastomère',(.042,.049,.044),0,.72);metal=mat('Inserts / alu peint',(.51,.55,.49),.64,.31)
for root in list(o for o in bpy.context.scene.objects if o.type=='EMPTY' and o.name.startswith('acc_')):
    key=root.name[4:];old=set(bpy.context.scene.objects);loft('Semelle centrale / prise universelle',[(-.012,.066),(-.011,.101),(-.005,.106),(.007,.107),(.014,.095),(.015,.003)],[rub],36)
    if key in ['wings','horns','headphones']:
        for k in [-1,1]:
            z={'wings':-.064,'horns':.007,'headphones':-.039}[key];w={'wings':.217,'horns':.214,'headphones':.312}[key];wire('Raidisseur en berceau',[(k*.023,0,.01),(k*.081,0,.026),(k*.136,0,.026),(k*w*.82,0,z+.016),(k*w,0,z)],.021,garn);bead('Douille',(k*w,0,z),(.042,.03,.02),metal)
    else:
        for k in [-1,1]:wire('Lame de maintien',[(0,0,.012),(k*.117,0,.025),(k*.198,0,.019),(k*.25,0,.017)],.016,garn)
    new=sorted(set(bpy.context.scene.objects)-old,key=lambda o:o.name);unite(new,'Semelle '+key).parent=root
save('equipements',False)
