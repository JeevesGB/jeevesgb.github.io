import struct,zlib,numpy as np
from pathlib import Path
b=Path('/mnt/data/stock.fbx').read_bytes(); ver=struct.unpack_from('<I',b,23)[0]; wide=ver>=7500; fmt='<QQQB' if wide else '<IIIB'; hs=struct.calcsize(fmt)
def read(pos):
 end,n,sz,ln=struct.unpack_from(fmt,b,pos); pos+=hs
 if not end:return None,pos
 name=b[pos:pos+ln].decode();pos+=ln; props=[]
 for j in range(n):
  t=chr(b[pos]);pos+=1
  if t in 'YCI LFD'.replace(' ',''):
   f={'Y':'h','C':'?','I':'i','L':'q','F':'f','D':'d'}[t];props.append(struct.unpack_from('<'+f,b,pos)[0]);pos+=struct.calcsize(f)
  elif t in 'SR':
   ln=struct.unpack_from('<I',b,pos)[0];pos+=4;v=b[pos:pos+ln];pos+=ln;props.append(v.decode(errors='replace') if t=='S' else v)
  elif t in 'fdilbc':
   n,enc,sz=struct.unpack_from('<III',b,pos);pos+=12;raw=b[pos:pos+sz];pos+=sz;props.append(np.frombuffer(zlib.decompress(raw) if enc else raw,dtype={'f':'<f4','d':'<f8','i':'<i4','l':'<i8','b':'u1','c':'u1'}[t]))
  else:raise ValueError(t)
 children=[]
 while pos+hs<=end:
  c,pos=read(pos)
  if c is None:break
  children.append(c)
 return (name,props,children),end
nodes=[];p=27
while p+hs<len(b):
 n,p=read(p)
 if not n:break
 nodes.append(n)
def show(n,depth=0):
 name,ps,ch=n; print(' '*depth,name,[f'array {p.shape}' if isinstance(p,np.ndarray) else str(p)[:130] for p in ps]);
 if depth<2:
  for c in ch:show(c,depth+1)
if __name__=='__main__':
 for n in nodes:
  if n[0] in ['Objects','Connections','GlobalSettings']:show(n)
