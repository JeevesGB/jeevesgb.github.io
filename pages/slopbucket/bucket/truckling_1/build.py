from pathlib import Path
p=Path(__file__).resolve().parent
s=(p/'template.html').read_text().replace('Truckling World Tour','Truckling World Tour Grand Finale').replace('<b>WORLD TOUR</b>','<b>WORLD TOUR / GRAND FINALE</b>')
s=s.replace('/*STYLE*/',(p/'style.css').read_text()).replace('/*SCRIPTS*/','\n'.join((p/f).read_text() for f in ['data.js','main.js','engine.js','render.js','expansion.js','stock_data.js','evolution.js','ultimate.js','championship.js','online.js','music_data.js','soundtrack.js','motorsport.js','impact.js','chaos.js','finale.js','grandfinal.js']))
(p/'Truckling_Online.html').write_text(s)
