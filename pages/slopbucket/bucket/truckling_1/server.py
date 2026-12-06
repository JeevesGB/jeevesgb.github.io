from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from pathlib import Path
import json, secrets, time, threading, math, sys
ROOT=Path(__file__).resolve().parent
rooms={}; lock=threading.Lock()
def now(): return int(time.time()*1000)
class Handler(BaseHTTPRequestHandler):
 def do_GET(self):
  if self.path.startswith('/music/') and self.path[7:] in [f'{i:02}.mp3' for i in range(1,11)]:
   data=(ROOT/'music'/self.path[7:]).read_bytes(); self.send_response(200); self.send_header('Content-Type','audio/mpeg'); self.send_header('Content-Length',str(len(data))); self.end_headers(); self.wfile.write(data); return
  if self.path not in ('/','/Truckling_Online.html'): self.send_error(404); return
  data=(ROOT/'Truckling_Online.html').read_bytes(); self.send_response(200); self.send_header('Content-Type','text/html'); self.send_header('Content-Length',str(len(data))); self.end_headers(); self.wfile.write(data)
 def do_POST(self):
  try:
   n=int(self.headers.get('Content-Length',0)); assert 0<n<8192,'Invalid request'; d=json.loads(self.rfile.read(n)); action=self.path.split('/')[-1]
   with lock: result=self.action(action,d)
   status=200
  except Exception as e: result={'error':str(e) or 'Invalid request'}; status=400
  b=json.dumps(result,allow_nan=False).encode(); self.send_response(status); self.send_header('Content-Type','application/json'); self.send_header('Content-Length',str(len(b))); self.end_headers(); self.wfile.write(b)
 def action(self,a,d):
  t=now()
  for code,r in list(rooms.items()):
   for k,p in list(r['players'].items()):
    if t-p['seen']>30000: del r['players'][k]
   if not r['players']: del rooms[code]
   elif r['host'] not in r['players']: r['host']=next(iter(r['players']))
  code=d.get('room',''); key=d.get('token','')
  if a in ('create','join'):
   if a=='create':
    code=secrets.token_hex(3).upper(); track=int(d['track']); assert 0<=track<17,'Invalid track'; rooms[code]={'host':None,'track':track,'start':0,'players':{}}
   else: code=d.get('code','')
   r=rooms.get(code); assert r,'Room not found'; assert not r['start'],'Race already started'; assert len(r['players'])<8,'Room full'; key=secrets.token_hex(16); r['players'][key]={'id':secrets.token_hex(5),'name':str(d.get('name','Driver'))[:20],'car':str(d.get('car',''))[:40],'rim':d.get('rim') if d.get('rim') in range(136) else None,'s':-5,'d':0,'v':0,'finish':None,'seen':t}; r['host']=r['host'] or key
  else:
   r=rooms.get(code); assert r and key in r['players'],'Room disconnected'; p=r['players'][key]; p['seen']=t
   if a=='leave': del r['players'][key]; return {}
   if a=='start':
    assert r['host']==key,'Only host can start'; assert len(r['players'])>=2,'Need at least two players'; assert not r['start'] or all(p['finish'] is not None for p in r['players'].values()),'Race already running'; r['start']=t+5000
    for p in r['players'].values(): p.update(s=-5,d=0,v=0,finish=None)
   if a=='poll' and r['start'] and isinstance(d.get('state'),dict):
    for k,lo,hi in [('s',-100,1000000),('d',-30,30),('v',0,250),('finish',0,100000)]:
     v=d['state'].get(k); p[k]=None if k=='finish' and v is None else max(lo,min(hi,float(v))) if isinstance(v,(int,float)) and math.isfinite(v) else p[k]
  return {'room':code,'token':key,'self':r['players'][key]['id'],'host':r['players'][r['host']]['id'],'track':r['track'],'start':r['start'],'now':t,'players':[{k:v for k,v in p.items() if k!='seen'} for p in r['players'].values()]}
 def log_message(self,*args): pass
if __name__=='__main__':
 port=int(sys.argv[1]) if len(sys.argv)>1 else 8080
 print(f'Open http://localhost:{port} — share host address with friends',flush=True); ThreadingHTTPServer(('0.0.0.0',port),Handler).serve_forever()
