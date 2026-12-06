from pathlib import Path
p=Path('expansion.js');s=p.read_text();s=s.replace('boot();','')
s=s.replace('step=4,origin=Math.floor(g.s/step)*step','step=t.L/Math.ceil(t.L/4),origin=Math.floor(g.s/step)')
s=s.replace('for(let k=start;k<end;k++){let s=origin+k*step','for(let offset=start;offset<end;offset++){let k=wrap(origin+offset,Math.ceil(t.L/4)),s=k*step')
s=s.replace('let start=t.stunt===\'loop\'?-30:-20,end=76','let start=t.stunt===\'loop\'?-30:-16,end=gl?76:48')
s=s.replace('if(gl)add(grass,loc.x,-.50,loc.z,1500,.7,1500)','if(gl)add(grass,0,-.50,0,5000,.7,5000)')
s=s.replace('let base=','let base=')
s=s.replace('base=pose(p.x,p.y,p.z,p.h,p.pitch)','base=pose(p.x,p.y,p.z,p.h,0)')
s=s.replace('let blend=1-Math.exp(-dt*(p.loop?17:5.7))','let blend=1-Math.exp(-dt*(p.loop?7:6))')
s=s.replace('let dt=clamp','let dt=clamp')
# road seams: consistent color, use stable tangents; absolute index keeps kerbs/scenery fixed.
s=s.replace('part(k%2?asphalt:asphalt2,0,-.11,0,t.width,.22,len)','part(asphalt,0,-.11,0,t.width,.22,len)')
# profile body shape rounded corners handled in separate script
p.write_text(s)
p=Path('main.js');s=p.read_text();start=s.index("let m=$('minimap'),ctx=m.getContext('2d')",s.index('function hud()'));s=s[:start]+'stableMap(g)}'+s[s.index('\n',start):];p.write_text(s)
