from aiohttp import web
import secrets, string, math
from pathlib import Path
rooms={}
async def broadcast(r,m,exclude=None):
    for p in list(r['players']):
        if p['id']!=exclude and not p['ws'].closed:
            try: await p['ws'].send_json(m)
            except ConnectionError: pass

def roster(r): return [{k:p[k] for k in ('id','name','car','ready','slot')} for p in r['players']]
async def update(r): await broadcast(r,dict(type='room',code=r['code'],players=roster(r)))
async def socket(req):
    ws=web.WebSocketResponse(max_msg_size=4096,heartbeat=20);await ws.prepare(req)
    uid=secrets.token_hex(8);r=None;p=None
    await ws.send_json(dict(type='welcome',id=uid))
    async def error(msg): await ws.send_json(dict(type='error',message=msg))
    try:
        async for event in ws:
            if event.type!=web.WSMsgType.TEXT: continue
            try:
                m=event.json();t=m.get('type')
                if t in ('host','join') and r is None:
                    car=int(m.get('car',0));track=int(m.get('track',0))
                    if not 0<=car<9 or not 0<=track<3: continue
                    if t=='host':
                        code=''.join(secrets.choice(string.ascii_uppercase+string.digits) for _ in range(6))
                        while code in rooms: code=secrets.token_hex(3).upper()
                        r=rooms[code]=dict(code=code,track=track,players=[],launched=False,started=False)
                    else:
                        candidate=rooms.get(str(m.get('code','')).upper())
                        if not candidate or candidate['launched'] or len(candidate['players'])>=6: await error('Room unavailable or full');continue
                        r=candidate
                    p=dict(id=uid,name=str(m.get('name','Racer'))[:24],car=car,ready=False,slot=len(r['players']),loaded=False,ws=ws);r['players'].append(p);await update(r)
                elif r and t=='ready' and not r['launched']:
                    p['ready']=not p['ready'];await update(r)
                elif r and t=='launch' and not r['launched']:
                    if r['players'][0]!=p or not all(x['ready'] for x in r['players']): await error('Host only; all racers must be ready');continue
                    r['launched']=True
                    for j,x in enumerate(r['players']): x['slot']=j
                    await broadcast(r,dict(type='launch',track=r['track'],players=roster(r)))
                elif r and t=='loaded' and r['launched'] and not r['started']:
                    p['loaded']=True
                    if all(x['loaded'] for x in r['players']): r['started']=True;await broadcast(r,dict(type='start',delay=5000))
                elif r and t=='state' and r['started']:
                    vals=m['p']+m['q']+[m['u'],m['v']];finish=m.get('finish')
                    if len(m['p'])!=3 or len(m['q'])!=4 or not all(isinstance(v,(int,float)) and math.isfinite(v) and abs(v)<10000 for v in vals):continue
                    if finish is not None and (not isinstance(finish,(int,float)) or not math.isfinite(finish)):continue
                    await broadcast(r,dict(type='state',id=uid,p=m['p'],q=m['q'],u=m['u'],v=m['v'],finish=finish),uid)
            except (ValueError,TypeError,KeyError,AttributeError): continue
    finally:
        if r and p in r['players']:
            r['players'].remove(p)
            if not r['players']: rooms.pop(r['code'],None)
            else:
                await broadcast(r,dict(type='left',id=uid));await update(r)
                if r['launched'] and not r['started'] and all(x['loaded'] for x in r['players']):r['started']=True;await broadcast(r,dict(type='start',delay=5000))
    return ws
async def index(req): return web.FileResponse(Path(__file__).with_name('Cold_Ovals_V139.html'))
app=web.Application();app.router.add_get('/',index);app.router.add_get('/ws',socket)
if __name__=='__main__': web.run_app(app,host='0.0.0.0',port=8080)
