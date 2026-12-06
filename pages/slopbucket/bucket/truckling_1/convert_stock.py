from fbxread import *
from scipy.spatial.transform import Rotation
import json,base64
from collections import defaultdict
from pathlib import Path
obj=next(n[2] for n in nodes if n[0]=='Objects');con=next(n[2] for n in nodes if n[0]=='Connections'); models={n[1][0]:n for n in obj if n[0]=='Model'}; geos={n[1][0]:n for n in obj if n[0]=='Geometry'}; mats={n[1][0]:n for n in obj if n[0]=='Material'}
def prop(n):return {c[1][0]:c[1][4:] for a in n[2] if a[0]=='Properties70' for c in a[2]}
def child(n,k):return next((a for a in n[2] if a[0]==k),None)
groups=defaultdict(list); allv=[]; ntri=0
for mid,m in models.items():
 pr=prop(m);rot=Rotation.from_euler('xyz',pr.get('Lcl Rotation',[0]*3),degrees=True); tr=np.array(pr.get('Lcl Translation',[0]*3));sc=np.array(pr.get('Lcl Scaling',[1]*3)); ml=[mats[c[1][1]] for c in con if c[1][2]==mid and c[1][1] in mats];
 for g in [geos[c[1][1]] for c in con if c[1][2]==mid and c[1][1] in geos]:
  v=(rot.apply(child(g,'Vertices')[1][0].reshape(-1,3)*sc)+tr)/100;allv.append(v); f=child(g,'PolygonVertexIndex')[1][0]; layer=child(g,'LayerElementMaterial'); ids=child(layer,'Materials')[1][0] if layer else [0]; ends=np.where(f<0)[0];start=0;tri=defaultdict(list)
  for i,end in enumerate(ends):
   poly=f[start:end+1].copy();poly[-1]=-poly[-1]-1;start=end+1; mi=int(ids[i] if len(ids)>1 else ids[0]); name=ml[mi][1][1].split('\0')[0] if mi<len(ml) else 'Base';
   for j in range(1,len(poly)-1):tri[name].append([poly[0],poly[j],poly[j+1]])
  for k,f in tri.items():groups[k].append(v[np.array(f)]);ntri+=len(f)
vv=np.concatenate(allv);lo=vv.min(0);hi=vv.max(0);print('bounds',lo,hi,'triangles',ntri);center=(lo+hi)/2;center[1]=lo[1];scale=4.65/(hi[2]-lo[2]);
def category(k):
 if k=='Car_paint':return 'paint'
 if k=='Glass':return 'glass'
 if k in ['Base','Black_Plastic','Material.002','Headlight detail']:return 'black'
 if 'Orange' in k:return 'orange'
 if k in ['Wheel.004','Caliper.002','Chrome (engine parts).001']:return 'red'
 if 'lense' in k or 'clear reflector' in k:return 'light'
 if k=='VOLVO LOGO':return 'blue'
 if 'Rims' in k or 'Chrome' in k or 'Silver' in k or 'reflector' in k or 'Rotors' in k or k=='Wheel.001':return 'chrome'
 return 'dark'
merged=defaultdict(list)
for k,gs in groups.items():merged[category(k)].extend(gs)
def encode(a,dtype):return base64.b64encode(np.asarray(a,dtype=dtype).tobytes()).decode()
res={}
for lod,grid in [('high',.022),('low',.09)]:
 out=[];total=0
 for k,gs in merged.items():
  tri=(np.concatenate(gs)-center)*scale; v=tri.reshape(-1,3); key=np.round(v/grid).astype(np.int32); _,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.reshape(-1); count=np.bincount(inv); p=np.stack([np.bincount(inv,weights=v[:,i])/count for i in range(3)],axis=1); f=inv.reshape(-1,3);f=f[(f[:,0]!=f[:,1])&(f[:,0]!=f[:,2])&(f[:,1]!=f[:,2])]; _,idx=np.unique(np.sort(f,axis=1),axis=0,return_index=True);f=f[np.sort(idx)]; norms=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]); n=np.zeros_like(p)
  for j in range(3):np.add.at(n,f[:,j],norms)
  n/=np.maximum(1e-9,np.linalg.norm(n,axis=1))[:,None]; print(lod,k,len(p),len(f)); total+=len(f);out.append(dict(k=k,p=encode(p,'<f4'),n=encode(n,'<f4'),f=encode(f,'<u4')))
 res[lod]=out;print(lod,total)
Path(__file__).with_name('stock_data.js').write_text('const STOCK_GEOMETRY='+json.dumps(res,separators=(',',':'))+';')
