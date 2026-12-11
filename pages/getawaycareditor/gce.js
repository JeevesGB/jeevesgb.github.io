const EXACT_CSV_HEADER = "Somehow I managed to press ,FILENAME,HP.,MAXREV,Speed,Avail.,Tract.,WEIGHT,CYL,COOL,MODEL,RPM,C O GRAV,BRAKE,ROLL S,SUSPS,DAMPER,COLOR,W. COLOR,W WIDTH,dmg_out,dmg_in,reserved cluts,group (v)an (c)ar (u)nique (p)olice (r)oof lights,TURNING,KILLSPEED,MAX ACTIVE,CLUT RGB,END";

const RAW_DEFAULT_ROWS = `AMBULANCE,AMB,200,6500,130,NO,R,2000,6,WATER,2,4300,1,2,0.25,25,8,1,0,300,1,1,0,vr,1,30,1,rgb,END
                          ALFA 154,ALFA,173,6400,230,NO,F,1285,4,WATER,1,4300,1.07,2,0.2,42,7.7,3,12,229,1,1,0,c,1,30,5,g.b.rg,END
                          BLACK CAB,TAXI,110,2800,120,NO,R,1500,4,DIESEL,4,2800,1.1,2,0.3,50,8,3,15,350,1,0.8,0,c,1.2,30,5,_.r.g,END
                          BMW_SERIE5,BMW5,235,5700,243,NO,R,1588,8,WATER,3,5000,1,2,0.1,45,8,3,0,265,1,1,0,c,1,30,3,r.rgb.b,END
                          BMW3_BOYRACER,BM3_DODGY,200,5800,243,NO,R,1200,4,WATER,1,4300,1,2,0,60,10,1,0,265,1,1,0,c,1,30,3,d,END
                          BENTLEY,BENTLEY,400,4200,220,NO,R,1899,8,WATER,3,4300,1,2,0.5,40,9,1,0,255,1,1,0,c,1,30,2,u,END
                          BENTLEY (Charlies),CHARLIE,400,4200,220,NO,R,1879,8,WATER,3,4300,1,2,0.5,40,9,1,15,255,1,1,0,c,1,30,1,_,END
                          DOCKYARD CRANE,CRANE,1000,6500,100,NO,A,10000,4,DIESEL,4,10000,1,2,0,60,7,1,0,400,1,1,0,v,1,15,1,rg,END
                          CHRYSLER_VOYAGER,VOYAGER,100,4700,158,NO,R,1535,6,WATER,2,4300,1,2,0.5,30,5,1,0,225,1,1,0,v,1,30,4,g,END
                          CITROEN SAXO,SAXO,100,5500,160,NO,F,1000,4,WATER,1,5600,1.2,2,1,45,9,3,0,280,1,1.3,0,c,1,30,5,rg.rb.b,END
                          DENNIS FIRE ENGINE,FIRE,260,4000,170,NO,R,12000,8,WATER,3,3800,1,2,1,45,10,1,0,220,1,1,0,vru,1,30,1,r,END
                          DAIHATSU HIJET,HIJET,80,4800,130,NO,F,1000,4,WATER,1,5000,1,2,0.2,20,5,3,0,240,1,3,0,v,1,30,3,rgb.rg.g,END
                          FIAT PUNTO,PUNTO,130,5000,165,NO,F,1000,4,WATER,1,4300,1,2,0,40,10,3,0,280,1,1,0,c,1,30,5,rg.r.gb,END
                          FORD ESCORT XR3i,XR3I,105,6000,190,NO,R,1050,4,WATER,1,5600,1,2,0,40,10,1,0,255,1,1,0,c,1,30,3,d,END
                          FORD TRANSIT PIG,PIG,90,3500,130,NO,R,1800,4,WATER,1,4300,1,2,0,25,6,1,0,165,1,1,0,c,1,30,1,d,END
                          FORD TRANSIT LARGE,LTRANSIT,150,4500,160,NO,R,1700,6,WATER,2,4300,1,2,0,35,7,1,0,165,1,1,0,v,1,30,1,rgb,END
                          FORD TRANSIT MEDIUM,MTRANSIT,150,4500,170,NO,R,1600,6,WATER,2,4300,1,2,0,35,8,1,0,185,1,1,0,v,1,30,1,rgb,END
                          FORD TRANSIT SMALL,STRANSIT,90,4500,160,NO,R,1500,4,WATER,1,4300,1,2,0,35,8,1,0,185,1,1,0,v,1,30,1,rgb,END
                          FORD TRANSIT SMALL BT,BTOLD,120,4500,160,NO,R,1500,4,WATER,1,4300,0.8,2,0,50,8,1,0,285,1,1,0,v,1,30,1,rgb,END
                          FORD TRANSIT SMALL BT,BTOLD_CUT,90,5000,160,NO,R,1500,4,WATER,1,4300,1,2,0,50,8,1,0,250,1,1,0,v,1,30,1,rgb,END
                          FORD TRANSIT SMALL ROYAL MAIL,MAIL,110,5000,160,NO,R,1500,4,WATER,1,4300,1,2,0,35,8,1,0,185,1,1,0,v,1,30,1,r,END
                          FORD TRANSIT MEDIUM FEDEX,FEDEX,150,5000,170,NO,R,1600,6,DIESEL,4,4300,1,2,0,35,8,1,0,185,1,1,0,v,1,30,1,rgb,END
                          FORD TRANSIT LARGE CITYLINK,CLINK,150,4500,160,NO,R,1800,6,WATER,2,4300,1,2,0,35,8,1,0,185,1,1,0,v,1,30,1,y,END
                          FORKLIFT,FORK,100,6500,250,NO,R,1400,4,DIESEL,4,4000,1,2,3,60,10,1,0,165,1,0.7,0,vu,2,30,1,rg,END
                          FORKLIFT,FORK2,100,6500,250,NO,R,1400,4,DIESEL,4,4000,1,2,3,60,10,1,0,165,1,0.7,0,vu,2,30,1,rgb,END
                          HONDA ACCORD,ACCORD,150,5300,200,NO,F,1254,4,WATER,1,5600,1,2,1,40,10,3,0,350,1,1,0,c,1,30,4,g.b.rg,END
                          LEXUS IS200,LEXUS,170,6200,215,NO,R,1370,6,WATER,2,6000,1,2,0,45,8.5,3,9,260,1,1,0,c,1,30,3,rgb.b._,END
                          JAGUAR XJ6 SOVEREIGN,XJ12,300,6000,255,NO,R,1600,12,WATER,3,5800,1,2,1,50,8,1,21,400,1,1,0,cu,1,30,1,r,END
                          JAGUAR XJ6 SOVEREIGN,XJ12_CUT,300,6000,255,NO,R,1600,12,WATER,3,5800,1,2,1,50,8,1,21,400,1,1,0,c,1,30,2,d,END
                          JAGUAR XJ6 SOVEREIGN,XJ12MOD,360,6500,275,NO,R,1589,12,WATER,3,5800,1,2,0.5,30,7,1,15,180,1,1,0,c,1.1,30,2,d,END
                          JEEP CHEROKEE,JEEP,184,4750,180,NO,A,1550,6,WATER,2,4300,1.13,2,0,40,9,3,12,400,1,1,0,c,1,30,3,r.rg._,END
                          JENSEN INTERCEPTOR,JENSENM3,284,8000,225,NO,R,1305,8,WATER,3,8000,1,2,0,35,8,3,18,450,1,1,0,c,1,30,2,rg.r.r,END
                          LOTUS ESPRIT ,ESPRIT,350,6500,282,NO,R,1378,8,WATER,3,7000,1.1,2,0,55,10,3,0,400,1,1.3,0,cu,1,30,2,b._.rgb,END
                          MERCEDES_280 SE,MERC280,185,6000,200,NO,R,1542,6,WATER,2,5600,1,2,0.5,35,9,1,0,225,1,1,0,c,1,30,2,d,END
                          MERCEDES_560 SEC,MERC560,360,5000,251,NO,R,1634,12,WATER,3,6000,1,2,0,45,10,1,12,325,1,1,0,c,1,30,2,d,END
                          MERCEDES_CLASS_A,MERCA,160,5200,195,NO,F,1020,4,WATER,4,5000,1.1,2,0.2,50,6,2,12,300,1,1,0,c,1,30,2,_.rgb,END
                          MERCEDES S CLASS,MERCS,300,6500,280,NO,R,1743,6,WATER,2,5800,1,2,1,55,8,2,12,400,1,1,0,cu,1.1,30,2,rgb._,END
                          MERCEDES S CLASS,MERCS_CUT,300,5750,250,NO,R,1884,6,WATER,2,5800,1,2,0.5,45,9,1,0,300,1,1,0,c,1,30,2,d,END
                          MITSUBISHI VR4,VR4,206,5500,228,NO,A,1570,6,WATER,2,5600,1,2,0,50,10,1,0,225,1,1,0,c,1,30,3,d,END
                          NISSAN SKYLINE ,SKYLINE,300,6400,250,NO,A,1530,6,WATER,2,7800,1,2,0,55,10,1,6,450,1,1,0,c,1,30,1,_,END
                          NISSAN MICRA,MICRA,100,6000,150,NO,F,1000,4,WATER,1,6500,1.1,2,0.25,42,7,3,0,255,1,1.1,0,c,1,30,5,b.r.g,END
                          PEUGEOT 306,PEOGOUT,167,6500,170,NO,F,1214,4,WATER,1,6500,1,2,1,50,9,3,0,290,1,1,0,c,1,30,5,r.b.rg,END
                          PRISON VAN,PRISON,500,4800,300,NO,R,3000,6,DIESEL,4,3800,1,2,1,40,8,1,0,225,1,1,0,vu,1,30,1,rgb,END
                          PRISON VAN,PRISON_CUT,190,4800,300,NO,R,3000,6,DIESEL,4,3800,1,2,1,40,8,1,0,225,1,1,0,v,1,30,1,rgb,END
                          LORRY,LORRY,230,2500,100,NO,R,4000,8,DIESEL,4,2500,1.1,2,0,40,6,1,0,225,1,1,0,v,1,30,2,rgb,END
                          RANGE_ROVER,RANGE,220,4850,180,NO,A,1800,8,WATER,3,4300,0.92,2,0.2,45,8.2,2,12,240,1,1,0,cu,0.8,30,3,_.rgb,END
                          RANGE_ROVER,RANGE_CUT,220,4850,180,NO,A,1800,8,WATER,3,4300,0.9,2,1,40,6,1,12,350,1,1,0,c,2,30,2,_,END
                          RECOVERY,RECOVERY,150,3000,160,NO,R,1800,6,WATER,2,3000,1,2,0,35,7,1,18,165,1,1,0,vru,1,30,1,rgb,END
                          ROVER_2000,ROVER,150,5000,192,NO,R,1295,8,WATER,3,4300,1,2,0.5,30,9,3,21,300,1,1,0,c,1,30,3,g.r.rg,END
                          ROVER_P7_V8,ROVERP7,165,5000,203,NO,R,1372,8,WATER,3,4300,1,2,0.25,35,10,3,21,300,1,1,0,c,1,30,3,rg.r._,END
                          ROUTEMASTER,DDBUS,150,3000,95,NO,R,7000,6,DIESEL,4,2100,1.2,2,0,40,6,1,0,1900,1,1,0,vb,1,30,1,r,END
                          SINGLEDECKER,SDBUS,170,3000,105,NO,R,9000,6,DIESEL,4,2500,1.3,1.6,0,40,6,1,0,1899,1,1,0,vb,0.8,30,1,r,END
                          SAAB 900,SAAB,175,5300,180,NO,F,1340,4,WATER,1,5000,1.1,1.6,0.4,40,8,3,6,270,1,1,0,c,1,30,4,g.r._,END
                          SAAB 900 Franks,FRANK,185,5500,180,NO,F,1290,4,WATER,1,6000,1,2,0,50,10,1,9,250,1,1,0,c,1,30,1,_,END
                          SAAB 900 Franks,FRANK_CUT,185,5500,211,NO,F,1290,4,WATER,1,6000,1,2,0,50,10,1,9,290,1,1,0,c,1,30,1,_,END
                          SAAB 93,SAAB93,220,5500,211,NO,F,1290,4,WATER,1,6000,1,2,0,50,10,3,9,290,1,1,0,c,1,30,4,rgb.b._,END
                          TANK,TANK,400,2800,70,NO,A,10000,4,DIESEL,4,3000,1,2,0,60,7,1,0,500,1,2,0,vu,1,30,1,g,END
                          TOYOTA COROLLA,COROLA,150,6000,165,NO,F,1215,4,WATER,1,5600,1.23,2,0,40,7,3,0,300,1,1,0,c,1,30,5,r.g.b,END
                          TOYOTA MR2,MR2,180,5600,201,NO,R,1030,4,WATER,1,5600,1,2,0.3,40,10,3,9,300,1,1.1,0,c,1,30,2,b.r.rg,END
                          TVR,TVR,390,7200,290,NO,R,1100,8,WATER,3,5800,1.1,2,0.3,60,9,1,12,400,1,1.3,0,cu,1,30,2,_,END
                          VAUXHALL ASTRA,ASTRAVAN,130,5500,170,NO,F,1200,4,DIESEL,4,3800,1,2,0.5,35,9,2,0,320,1,1.2,0,v,1,30,4,b.r,END
                          WOLKSVAGEN_BOYRACER,GOLFMOD,120,5600,190,NO,F,780,4,WATER,1,4300,1,2,0,60,10,1,0,300,1,1,0,c,1,30,4,u,END
                          WOLKSVAGEN_GOLF_MK3,GOLF,110,5600,200,NO,F,830,4,WATER,1,4300,1,2,0,55,10,1,0,255,1,1,0,c,1,30,5,u,END
                          RENAULT LAGUNA,LAGUNA,170,6000,183,NO,F,1300,4,WATER,1,4300,1.1,2,0.4,40,7.6,3,0,270,1,1.1,0,c,1,30,5,b._.g,END
                          SKODA FABIA,FABIA,70,5500,156,NO,F,914,4,WATER,1,4300,1,2,0,40,9,1,0,205,1,1,0,c,1,30,5,d,END
                          POLICE VECTRA,CVECTRA,250,6500,200,NO,F,1300,4,WATER,1,5000,1,2,0,40,9,1,3,350,1,1.2,0,cpr,1,30,1,rgb,END
                          POLICE VECTRA,UNMARKED,250,6500,200,NO,F,1200,4,WATER,1,5000,1,2,0,40,9,2,3,350,1,1,0,cpr,1,30,1,rgb.r,END
                          POLICE VECTRA,UNMARKED_CUT,250,5600,200,NO,F,1200,4,WATER,1,5000,1,2,0,40,9,2,3,350,1,1,0,c,1,30,1,rgb.r,END
                          POLICE VECTRA,CVECTRA_CUT,250,6500,200,NO,F,1300,4,WATER,1,5000,1.1,2,0,40,9,1,3,300,1,1,0,c,1,30,1,rgb,END
                          POLICE FIESTA,CFIESTA,150,5600,190,NO,F,1000,4,WATER,1,5500,1.1,2,0.3,45,9,1,0,280,1,1.1,0,cpr,1,30,1,rgb,END
                          POLICE TRANSIT,CTRANSIT,300,4800,170,NO,R,1500,6,WATER,2,5300,1,2,0,35,8,1,9,225,1,1,0,vpr,1,30,1,rgb,END
                          TOYOTA HIACE,HIACE,120,5000,160,NO,R,1300,4,WATER,1,4300,1,2,0,35,8,3,0,300,1,1,0,v,1,30,4,_.rgb.b,END
                          BEN TEST,ZTEST,180,6000,200,NO,R,800,4,WATER,1,4300,0.3,2,0,60,10,1,0,280,1,1,0,cu,1,30,4,rgb,END
                          LEXUS LS400,LEXUS_LS,250,6200,195,NO,R,1500,6,WATER,2,6000,1.2,3,0,43,8.4,1,9,350,1,1,0,cu,0.9,30,3,rgb,END
                          LEXUS SC,LEXUSSC,250,7000,215,NO,R,1400,6,WATER,2,7000,1.1,2,0,45,9,2,9,500,1,1.3,0,cu,1,30,3,rgb._,END
                          TOYOTA COROLLA,SPACE,110,6000,175,NO,F,1215,4,WATER,1,5600,1.1,2,0,40,7,2,0,300,1,1,0,c,1,30,4,rgb.rg,END
                          JOHNNY,JOHNNY,133,5300,200,NO,F,1254,4,WATER,1,5600,1,2,1,40,10,1,0,185,1,1,0,cu,1,30,1,g,END
                          SD1GANG,SD1GANG,180,5000,250,NO,R,1372,8,WATER,3,4300,1,2,0.25,35,10,1,12,370,1,1,0,cu,1,30,3,b,END
                          DUMPED MERC560,PARKED1,100,5000,232,NO,R,15000,4,WATER,3,6000,1,2,0,45,10,3,12,325,1,1,0,cu,1,30,1,g.rgb._,END
                          LOTUS ELITE ,ELITE,250,7900,220,NO,R,900,4,WATER,1,6500,1,2,1,50,9,3,21,265,1,1,0,c,1,30,2,b.rgb.g,END
                          LOTUS M250,M250,500,7250,300,NO,R,1100,4,WATER,4,7250,1.2,2,1.2,55,9,1,12,450,1,1.4,0,cu,1,30,2,rgb,END
                          PEUGEOT 306,BADBOY,240,7500,220,NO,F,1100,4,WATER,4,6500,1.2,2,1,50,9,2,0,265,1,1.3,0,cu,1,30,4,g.rgb,END
                          JENSEN INTERCEPTOR,JENSENSV8,350,7250,230,NO,R,1321,8,WATER,4,7250,1,2,0,45,8,2,0,450,1,1.2,0,c,1,30,2,rgb.rg,END
                          DUMPED JAG,PARKED2,190,5000,122,NO,R,15000,4,WATER,3,15000,1,2,0,45,10,3,12,325,1,1.1,0,cu,1,30,2,b._.r,END
                          SIRION,SIRION,120,5500,156,NO,F,1002,4,WATER,1,5799,1,2,0,36,8,3,0,290,1,1,0,c,1,30,4,b.g.r,END
                          SIRION,ALTEST,100,5500,156,NO,F,1002,4,WATER,1,5799,1,2,0,40,9,1,0,290,1,1,0,c,1,30,4,u,END
                          DAIHATSU HIJET PICKUP,PICKUP,70,4800,130,NO,F,1000,4,WATER,1,5000,1,2,0.2,40,7,1,0,240,1,2,0,vu,1,30,3,rgb,END
                          GOLF CART,G_MAX,74,6000,80,NO,F,800,4,WATER,1,6500,1.1,2,0.25,42,7,1,15,255,1,1.3,0,cu,1,30,5,rgb,END
                          HONDA CIVIC,CIVIC,400,6500,200,NO,F,1200,4,WATER,3,5000,1,2,0,40,9,2,12,300,1,1.1,0,cu,1,30,1,rb.g,END
                          RENAULT ESPACE,ESPACE,170,4700,170,NO,R,1535,6,WATER,2,4300,1.4,2,0.5,50,8,3,3,300,1,1,0,v,1,30,4,r.b.g,END
                          MZ2,MZ2,400,6800,290,NO,R,1000,8,WATER,3,6800,0.8,3,0,50,9,1,15,500,1,1.5,0,cu,1,30,2,b,END
                          SAAB 9X,SAAB9X,300,7900,220,NO,R,900,12,WATER,4,6500,1.1,2,1,50,9,1,12,350,1,1.5,0,cu,1,30,2,rgb,END
                          PRISON VAN,PRISON2,500,4800,300,NO,R,40000,6,DIESEL,4,3800,1,2,1,40,8,1,0,225,1,1,0,vu,1,30,1,rgb,END
                          FORKLIFT,FORK3,100,6500,250,NO,R,1400,4,DIESEL,4,4000,1,2,3,60,10,1,0,165,1,0.7,0,vu,2,30,1,_,END
                          ROVER 75,R75GANG,250,6000,255,NO,R,1200,8,WATER,3,5500,1,2,0.25,35,10,1,3,300,1,1.1,0,cu,1,30,3,r,END
                          ROVER 75,R75GANG_CUT,250,5550,192,NO,R,1200,8,WATER,3,5500,1,2,0.25,35,10,1,3,300,1,1,0,cu,1,30,3,r,END
                          NISSAN SKYLINE ,SKY,500,6800,300,NO,A,1530,6,WATER,2,7800,1,2,0,55,10,1,6,450,1,1.4,0,cu,1,30,1,rgb,END
                          ROVER 75,R75,150,5550,170,NO,R,1200,8,WATER,3,5500,1,2,0.25,35,10,3,0,280,1,1.1,0,c,1,30,3,b.r.b,END
                          RANGE_ROVER,RANGE_TR,180,4850,170,NO,A,1800,8,WATER,3,4300,0.94,2,0.2,40,8,3,12,280,1,1,0,c,0.8,30,3,b.rgb.rg,END
                          LEXUS LS400,LEX_TR,200,6200,185,NO,R,1500,6,WATER,2,6000,1.2,2,0,43,8.4,3,9,350,1,1,0,c,0.9,30,3,g.rg.g,END
                          PRISON VAN,UPSIDE,500,4800,300,NO,R,1800,6,DIESEL,4,3800,1,2,1,40,8,1,3,225,1,1,0,vu,1,30,1,rgb,END
                          PARKED LAGUNA,PARKLAG,140,6000,183,NO,F,12000,4,WATER,1,4300,1.1,2,0.4,40,7.6,3,0,205,1,1.1,0,cu,1,30,5,rgb._.g,END
                          LEXUS LS400,JAKE,250,6200,195,NO,R,1500,6,WATER,2,6000,1.2,3,0,43,8.4,1,9,350,1,1,0,cu,0.9,30,3,rgb,END
                          ROVER 75,ZT,165,5600,180,NO,R,1200,8,WATER,3,5600,1,2,0.25,35,10,3,12,300,1,1.1,0,c,1,30,3,_.g.b,END
                          BENS CONCEPT,VENOM,400,7200,290,NO,F,1200,8,WATER,3,7000,0.9,2,0.3,60,9,3,9,400,1,1.3,0,cu,1,30,2,_,END
                          capri,CAPRI,300,5000,203,NO,R,1372,8,WATER,3,4300,1,2,0.25,35,10,3,21,300,1,1,0,c,1,30,3,rg.r._,END`;

const NUMERIC_FIELDS = new Set([
  'HP.', 'MAXREV', 'Speed', 'WEIGHT', 'CYL', 'MODEL', 'RPM',
  'C O GRAV', 'BRAKE', 'ROLL S', 'SUSPS', 'DAMPER',
  'COLOR', 'W. COLOR', 'W WIDTH', 'dmg_out', 'dmg_in',
  'reserved cluts', 'TURNING', 'KILLSPEED', 'MAX ACTIVE'
]);

const FIELD_KEYS = [
  'name', 'FILENAME', 'HP.', 'MAXREV', 'Speed', 'Avail.', 'Tract.', 'WEIGHT',
  'CYL', 'COOL', 'MODEL', 'RPM', 'C O GRAV', 'BRAKE', 'ROLL S', 'SUSPS',
  'DAMPER', 'COLOR', 'W. COLOR', 'W WIDTH', 'dmg_out', 'dmg_in',
  'reserved cluts', 'group', 'TURNING', 'KILLSPEED', 'MAX ACTIVE', 'CLUT RGB', 'END'
];

let vehicles = [];
let initialSnapshotJSON = "";
let activeId = null;
let activeTab = 'overview';

let searchQuery = '';
let activeCategory = 'ALL';
let sortState = { key: '__index', dir: 'asc' };

let isMultiSelectMode = false;
let selectedIds = new Set();

let undoStack = [];
let redoStack = [];
const MAX_HISTORY = 40;

function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

function parseCsvText(csvString, hasHeader = true) {
  const lines = csvString.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n').filter(l => l.trim().length > 0);
  const startIndex = hasHeader ? 1 : 0;
  const parsed = [];

  for (let i = startIndex; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    if (cols.length < 2) continue;
    const obj = { __id: 'veh_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8) };
    FIELD_KEYS.forEach((key, idx) => {
      let val = cols[idx] !== undefined ? cols[idx] : (key === 'END' ? 'END' : '');
      if (NUMERIC_FIELDS.has(key)) {
        const num = parseFloat(val);
        obj[key] = isNaN(num) ? 0 : num;
      } else {
        obj[key] = val;
      }
    });
    parsed.push(obj);
  }
  return parsed;
}

function escapeCsvCell(val) {
  const str = val === null || val === undefined ? '' : String(val);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function generateCsvString() {
  const rows = [EXACT_CSV_HEADER];
  vehicles.forEach(v => {
    const rowCells = FIELD_KEYS.map(key => escapeCsvCell(v[key]));
    rows.push(rowCells.join(','));
  });
  return rows.join('\n');
}

function pushUndoSnapshot() {
  undoStack.push(JSON.stringify(vehicles));
  if (undoStack.length > MAX_HISTORY) undoStack.shift();
  redoStack = [];
  updateUndoRedoUI();
}

function undo() {
  if (undoStack.length === 0) return;
  redoStack.push(JSON.stringify(vehicles));
  vehicles = JSON.parse(undoStack.pop());
  ensureValidActiveId();
  renderAll();
  showToast('Undid last change');
}

function redo() {
  if (redoStack.length === 0) return;
  undoStack.push(JSON.stringify(vehicles));
  vehicles = JSON.parse(redoStack.pop());
  ensureValidActiveId();
  renderAll();
  showToast('Redid change');
}

function updateUndoRedoUI() {
  document.getElementById('btnUndo').disabled = undoStack.length === 0;
  document.getElementById('btnRedo').disabled = redoStack.length === 0;
  const isDirty = JSON.stringify(vehicles) !== initialSnapshotJSON;
  document.getElementById('badgeUnsaved').classList.toggle('gce-hidden', !isDirty);
}

function ensureValidActiveId() {
  if (!vehicles.some(v => v.__id === activeId)) {
    activeId = vehicles.length > 0 ? vehicles[0].__id : null;
  }
  const validSet = new Set(vehicles.map(v => v.__id));
  selectedIds.forEach(id => {
    if (!validSet.has(id)) selectedIds.delete(id);
  });
}

function getActiveVehicle() {
  return vehicles.find(v => v.__id === activeId) || null;
}

let lastMutationTime = 0;
function updateActiveField(key, value) {
  const v = getActiveVehicle();
  if (!v) return;
  const now = Date.now();
  if (now - lastMutationTime > 600) {
    pushUndoSnapshot();
  }
  lastMutationTime = now;
  v[key] = value;
  updateUndoRedoUI();
  renderRoster();
  renderEditor();
  if (activeTab === 'spreadsheet') renderSpreadsheet();
}

function matchesCategory(v, catKey) {
  const grp = String(v.group || '');
  const file = String(v.FILENAME || '');
  switch (catKey) {
    case 'ALL': return true;
    case 'CARS': return grp.includes('c') && !grp.includes('p') && !file.includes('_CUT');
    case 'VANS': return grp.includes('v') || grp.includes('b');
    case 'POLICE': return grp.includes('p') || grp.includes('r');
    case 'UNIQUE': return grp.includes('u');
    case 'CUT': return file.includes('_CUT');
    default: return true;
  }
}

function getFilteredVehicles() {
  const q = searchQuery.trim().toLowerCase();
  return vehicles
    .map((v, idx) => ({
      ...v,
      __index: idx + 1,
      __ptw: v.WEIGHT > 0 ? (v['HP.'] / (v.WEIGHT / 1000)) : 0
    }))
    .filter(v => {
      if (!matchesCategory(v, activeCategory)) return false;
      if (q) {
        const matchName = (v.name || '').toLowerCase().includes(q);
        const matchFile = (v.FILENAME || '').toLowerCase().includes(q);
        if (!matchName && !matchFile) return false;
      }
      return true;
    });
}

function setCategory(catKey) {
  activeCategory = catKey;
  renderAll();
}

function onSearchInput() {
  searchQuery = document.getElementById('searchInput').value;
  document.getElementById('clearSearchBtn').classList.toggle('gce-hidden', searchQuery.length === 0);
  renderRoster();
  if (activeTab === 'spreadsheet') renderSpreadsheet();
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  onSearchInput();
}

function sortBy(key) {
  if (sortState.key === key) {
    sortState.dir = sortState.dir === 'asc' ? 'desc' : 'asc';
  } else {
    sortState.key = key;
    sortState.dir = 'asc';
  }
  renderSpreadsheet();
}

function renderAll() {
  renderCategoryPills();
  renderRoster();
  renderEditor();
  updateMultiSelectBar();
  updateUndoRedoUI();
  if (activeTab === 'spreadsheet') renderSpreadsheet();
}

function renderCategoryPills() {
  const categories = [
    { key: 'ALL', label: `All (${vehicles.length})` },
    { key: 'CARS', label: 'Cars' },
    { key: 'VANS', label: 'Vans & Buses' },
    { key: 'POLICE', label: 'Police & Emergency' },
    { key: 'UNIQUE', label: 'Unique / Special' },
    { key: 'CUT', label: 'Cut / Unused' }
  ];

  const bar = document.getElementById('categoryFilterBar');
  bar.innerHTML = categories.map(cat => {
    const isActive = activeCategory === cat.key;
    const cls = isActive ? 'gce-cat-btn gce-cat-btn--active' : 'gce-cat-btn';
    return `<button type="button" onclick="setCategory('${cat.key}')" class="${cls}">${cat.label}</button>`;
  }).join('');
}

function renderRoster() {
  const list = document.getElementById('vehicleRosterList');
  const filtered = getFilteredVehicles();

  document.getElementById('rosterCountText').textContent =
    filtered.length === vehicles.length
      ? `Showing all ${vehicles.length} vehicles`
      : `Showing ${filtered.length} of ${vehicles.length} vehicles`;

  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="gce-empty-state">
        <p><strong>No matching vehicles found</strong></p>
        <p class="gce-help">Try clearing your search or switching category filters.</p>
        <button type="button" class="gce-btn-primary" onclick="activeCategory='ALL'; clearSearch(); renderAll();">Show All Vehicles</button>
      </div>
    `;
    return;
  }

  list.innerHTML = filtered.map(v => {
    const isSelected = v.__id === activeId;
    const isChecked = selectedIds.has(v.__id);
    const driveLabel = v['Tract.'] === 'R' ? 'RWD' : v['Tract.'] === 'F' ? 'FWD' : 'AWD';
    const isCut = (v.FILENAME || '').includes('_CUT');

    return `
      <div onclick="selectVehicle('${v.__id}')" class="gce-roster-item ${isSelected ? 'gce-roster-item--active' : ''}">
        ${isMultiSelectMode ? `
          <input type="checkbox" ${isChecked ? 'checked' : ''} onclick="event.stopPropagation(); toggleVehicleCheckbox('${v.__id}', this.checked)" />
        ` : ''}
        <div class="gce-roster-body">
          <div class="gce-roster-top">
            <span class="gce-roster-name">${escapeHtml(v.name || 'Unnamed')}</span>
            <span class="gce-code-pill">${escapeHtml(v.FILENAME)}</span>
          </div>
          <div class="gce-roster-stats">
            <span class="gce-drive-tag">${driveLabel}</span>
            <span><strong>${v['HP.']} HP</strong></span>
            <span>•</span>
            <span>Speed ${v['Speed']}</span>
            <span>•</span>
            <span>${Number(v['WEIGHT']).toLocaleString()} kg</span>
            ${isCut ? '<span class="gce-cut-tag">CUT</span>' : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function switchTab(tabKey) {
  activeTab = tabKey;
  document.querySelectorAll('.editor-tab, .gce-tab').forEach(btn => {
    const isCurrent = btn.getAttribute('data-tab') === tabKey;
    btn.classList.toggle('gce-tab--active', isCurrent);
  });

  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.toggle('gce-hidden', panel.id !== `tabPanel_${tabKey}`);
  });

  if (tabKey === 'spreadsheet') {
    renderSpreadsheet();
  }
}

function renderEditor() {
  const v = getActiveVehicle();
  if (!v) return;

  const idx = vehicles.findIndex(item => item.__id === v.__id) + 1;
  const driveFull = v['Tract.'] === 'R' ? 'Rear-Wheel Drive (RWD)' : v['Tract.'] === 'F' ? 'Front-Wheel Drive (FWD)' : 'All-Wheel Drive (AWD)';

  document.getElementById('editorVehicleName').textContent = v.name || 'Unnamed Vehicle';
  document.getElementById('editorFilenameBadge').textContent = v.FILENAME || 'NO_CODE';
  document.getElementById('editorRowNumber').textContent = `Vehicle #${idx} of ${vehicles.length}`;
  document.getElementById('editorVehicleSummary').textContent =
    `${driveFull} • ${v['HP.']} HP • Top Speed ${v['Speed']} • ${Number(v['WEIGHT']).toLocaleString()} kg`;

  renderPerformanceBenchmark(v);
  setInputValue('inp_name', v.name);
  setInputValue('inp_FILENAME', v.FILENAME);
  setInputValue('inp_MAX_ACTIVE', v['MAX ACTIVE']);
  document.getElementById('rng_MAX_ACTIVE').value = Math.min(10, Math.max(0, v['MAX ACTIVE']));
  document.getElementById('val_MAX_ACTIVE').textContent = v['MAX ACTIVE'];

  styleToggleBtn('btnAvailNO', v['Avail.'] === 'NO');
  styleToggleBtn('btnAvailYES', v['Avail.'] === 'YES');

  setInputValue('inp_group', v.group);
  const grp = String(v.group || '');
  ['c', 'v', 'u', 'p', 'r', 'b'].forEach(flag => {
    const checked = grp.includes(flag);
    const card = document.getElementById(`roleCard_${flag}`);
    const chk = document.getElementById(`chk_group_${flag}`);
    if (chk) chk.checked = checked;
    if (card) {
      card.classList.toggle('gce-role-card--active', checked);
    }
  });

  setInputValue('inp_HP.', v['HP.']);
  document.getElementById('rng_HP.').value = Math.min(1000, Math.max(50, v['HP.']));
  setInputValue('inp_Speed', v['Speed']);
  document.getElementById('rng_Speed').value = Math.min(350, Math.max(50, v['Speed']));
  setInputValue('inp_MAXREV', v['MAXREV']);
  setInputValue('inp_RPM', v['RPM']);
  setInputValue('inp_CYL', v['CYL']);
  setInputValue('inp_KILLSPEED', v['KILLSPEED']);

  styleToggleBtn('btnCoolWATER', v['COOL'] === 'WATER');
  styleToggleBtn('btnCoolDIESEL', v['COOL'] === 'DIESEL');

  [1, 2, 3, 4].forEach(m => {
    styleToggleBtn(`btnModel${m}`, Number(v['MODEL']) === m);
  });

  setInputValue('inp_WEIGHT', v['WEIGHT']);
  document.getElementById('rng_WEIGHT').value = Math.min(15000, Math.max(700, v['WEIGHT']));

  styleToggleBtn('btnTractR', v['Tract.'] === 'R');
  styleToggleBtn('btnTractF', v['Tract.'] === 'F');
  styleToggleBtn('btnTractA', v['Tract.'] === 'A');

  setInputValue('inp_TURNING', v['TURNING']);
  setInputValue('inp_BRAKE', v['BRAKE']);
  setInputValue('inp_C_O_GRAV', v['C O GRAV']);
  setInputValue('inp_ROLL_S', v['ROLL S']);
  setInputValue('inp_SUSPS', v['SUSPS']);
  setInputValue('inp_DAMPER', v['DAMPER']);
  setInputValue('inp_W_WIDTH', v['W WIDTH']);

  setInputValue('inp_CLUT_RGB', v['CLUT RGB']);
  renderClutVisualPreview(v['CLUT RGB']);
  setInputValue('inp_COLOR', v['COLOR']);
  setInputValue('inp_W_COLOR', v['W. COLOR']);
  setInputValue('inp_reserved_cluts', v['reserved cluts']);
  setInputValue('inp_dmg_in', v['dmg_in']);
  setInputValue('inp_dmg_out', v['dmg_out']);
}

function renderPerformanceBenchmark(v) {
  const count = Math.max(1, vehicles.length);
  const avgHp = vehicles.reduce((acc, item) => acc + (Number(item['HP.']) || 0), 0) / count;
  const avgSpd = vehicles.reduce((acc, item) => acc + (Number(item['Speed']) || 0), 0) / count;
  const avgWgt = vehicles.reduce((acc, item) => acc + (Number(item['WEIGHT']) || 0), 0) / count;

  const ptw = v.WEIGHT > 0 ? (v['HP.'] / (v.WEIGHT / 1000)) : 0;

  document.getElementById('benchTotalCount').textContent = vehicles.length;
  document.getElementById('benchPtwBadge').textContent = `${ptw.toFixed(1)} HP / Tonne`;

  document.getElementById('benchHpVal').textContent = `${v['HP.']} HP`;
  document.getElementById('benchHpBar').style.width = `${Math.min(100, (v['HP.'] / 500) * 100)}%`;
  document.getElementById('benchHpAvg').textContent = `Dataset Avg: ${Math.round(avgHp)} HP`;

  document.getElementById('benchSpdVal').textContent = `${v['Speed']}`;
  document.getElementById('benchSpdBar').style.width = `${Math.min(100, (v['Speed'] / 300) * 100)}%`;
  document.getElementById('benchSpdAvg').textContent = `Dataset Avg: ${Math.round(avgSpd)}`;

  document.getElementById('benchWgtVal').textContent = `${Number(v['WEIGHT']).toLocaleString()} kg`;
  document.getElementById('benchWgtBar').style.width = `${Math.min(100, (v['WEIGHT'] / 10000) * 100)}%`;
  document.getElementById('benchWgtAvg').textContent = `Dataset Avg: ${Math.round(avgWgt).toLocaleString()} kg`;
}

function renderSpreadsheet() {
  const tbody = document.getElementById('spreadsheetBody');
  const rows = getFilteredVehicles();
  const { key, dir } = sortState;
  const mult = dir === 'asc' ? 1 : -1;

  rows.sort((a, b) => {
    const va = a[key];
    const vb = b[key];
    if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * mult;
    return String(va || '').localeCompare(String(vb || '')) * mult;
  });

  document.getElementById('sheetCountBadge').textContent = `${rows.length} vehicles`;

  document.querySelectorAll('[id^="sort_"]').forEach(el => el.textContent = '');
  const sortEl = document.getElementById(`sort_${key}`);
  if (sortEl) sortEl.textContent = dir === 'asc' ? '▲' : '▼';

  tbody.innerHTML = rows.map(r => {
    const isSel = r.__id === activeId;
    const driveLabel = r['Tract.'] === 'R' ? 'RWD' : r['Tract.'] === 'F' ? 'FWD' : 'AWD';
    return `
      <tr onclick="selectVehicle('${r.__id}'); switchTab('overview');" class="${isSel ? 'gce-tr-selected' : ''}">
        <td class="gce-mono-col">${r.__index}</td>
        <td><strong>${escapeHtml(r.name)}</strong></td>
        <td class="gce-mono-col">${escapeHtml(r.FILENAME)}</td>
        <td class="gce-num-col">${r['HP.']}</td>
        <td class="gce-num-col">${r['Speed']}</td>
        <td class="gce-num-col">${Number(r['WEIGHT']).toLocaleString()}</td>
        <td class="gce-num-col">${r.__ptw.toFixed(0)}</td>
        <td class="gce-center-col">${driveLabel}</td>
        <td class="gce-center-col">${r['COOL'] === 'WATER' ? 'Petrol' : 'Diesel'}</td>
        <td class="gce-center-col gce-mono-col">${r['CYL']}</td>
        <td class="gce-mono-col">${escapeHtml(r.group)}</td>
        <td class="gce-center-col gce-mono-col">${r['MAX ACTIVE']}</td>
        <td class="gce-mono-col">${escapeHtml(r['CLUT RGB'])}</td>
      </tr>
    `;
  }).join('');
}

function setInputValue(id, val) {
  const el = document.getElementById(id);
  if (el && document.activeElement !== el) {
    el.value = val !== undefined && val !== null ? val : '';
  }
}

function styleToggleBtn(id, isActive) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('gce-seg-btn--active', isActive);
}

function toggleGroupFlag(flagChar) {
  const v = getActiveVehicle();
  if (!v) return;
  pushUndoSnapshot();
  let current = String(v.group || '');
  if (current.includes(flagChar)) {
    current = current.replace(new RegExp(flagChar, 'g'), '');
  } else {
    const order = ['c', 'v', 'p', 'r', 'u', 'b'];
    const chars = new Set((current + flagChar).split(''));
    const ordered = order.filter(ch => chars.has(ch));
    chars.forEach(ch => { if (!order.includes(ch)) ordered.push(ch); });
    current = ordered.join('');
  }
  v.group = current;
  renderAll();
}

function appendClutChar(ch) {
  const v = getActiveVehicle();
  if (!v) return;
  pushUndoSnapshot();
  const cur = String(v['CLUT RGB'] || '');
  const base = (cur === 'd' || cur === 'u') ? '' : cur;
  v['CLUT RGB'] = base + ch;
  renderAll();
}

function setClutPreset(presetStr) {
  const v = getActiveVehicle();
  if (!v) return;
  pushUndoSnapshot();
  v['CLUT RGB'] = presetStr;
  renderAll();
}

function getClutChipInfo(ch) {
  switch (ch) {
    case 'r': return { label: 'Red (r)', cls: 'gce-clut-chip--r' };
    case 'g': return { label: 'Green (g)', cls: 'gce-clut-chip--g' };
    case 'b': return { label: 'Blue (b)', cls: 'gce-clut-chip--b' };
    case 'y': return { label: 'Yellow (y)', cls: 'gce-clut-chip--y' };
    case '_': return { label: 'Base (_)', cls: 'gce-clut-chip--blank' };
    case 'd': return { label: 'Default Paint (d)', cls: 'gce-clut-chip--d' };
    case 'u': return { label: 'Unique Paint (u)', cls: 'gce-clut-chip--u' };
    default: return { label: ch, cls: 'gce-clut-chip--other' };
  }
}

function renderClutVisualPreview(clutStr) {
  const box = document.getElementById('clutVisualPreview');
  const str = String(clutStr || '').trim();
  if (!str) {
    box.innerHTML = '<span class="gce-help">No color channels assigned yet</span>';
    return;
  }

  const segments = str.split('.');
  box.innerHTML = segments.map((seg, idx) => {
    const chips = seg.split('').map(ch => {
      const info = getClutChipInfo(ch);
      return `<span class="gce-clut-chip ${info.cls}">${escapeHtml(info.label)}</span>`;
    }).join('');
    return `
      <div class="gce-clut-group">
        <span>Group ${idx + 1}:</span>
        ${chips || '<span>Empty</span>'}
      </div>
    `;
  }).join('<span>•</span>');
}

function selectVehicle(id) {
  activeId = id;
  renderRoster();
  renderEditor();
}

function addNewVehicle() {
  pushUndoSnapshot();
  const newVeh = {
    __id: 'veh_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
    name: 'NEW VEHICLE',
    FILENAME: 'NEWCAR_' + (vehicles.length + 1),
    'HP.': 180,
    MAXREV: 6000,
    Speed: 200,
    'Avail.': 'NO',
    'Tract.': 'R',
    WEIGHT: 1350,
    CYL: 4,
    COOL: 'WATER',
    MODEL: 1,
    RPM: 5000,
    'C O GRAV': 1,
    BRAKE: 2,
    'ROLL S': 0.25,
    SUSPS: 40,
    DAMPER: 8.5,
    COLOR: 1,
    'W. COLOR': 0,
    'W WIDTH': 260,
    dmg_out: 1,
    dmg_in: 1,
    'reserved cluts': 0,
    group: 'c',
    TURNING: 1,
    KILLSPEED: 30,
    'MAX ACTIVE': 3,
    'CLUT RGB': 'rgb',
    END: 'END'
  };
  vehicles.unshift(newVeh);
  activeId = newVeh.__id;
  activeCategory = 'ALL';
  clearSearch();
  renderAll();
  showToast('Created new vehicle');
}

function duplicateActiveVehicle() {
  const src = getActiveVehicle();
  if (!src) return;
  pushUndoSnapshot();
  const copy = JSON.parse(JSON.stringify(src));
  copy.__id = 'veh_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
  copy.name = src.name + ' (Copy)';
  copy.FILENAME = src.FILENAME + '_COPY';
  const idx = vehicles.findIndex(v => v.__id === src.__id);
  vehicles.splice(idx + 1, 0, copy);
  activeId = copy.__id;
  renderAll();
  showToast(`Duplicated "${src.name}"`);
}

function deleteActiveVehicle() {
  const src = getActiveVehicle();
  if (!src) return;
  if (vehicles.length <= 1) {
    showToast('At least one vehicle must remain in the file', 'error');
    return;
  }
  pushUndoSnapshot();
  const idx = vehicles.findIndex(v => v.__id === src.__id);
  vehicles.splice(idx, 1);
  selectedIds.delete(src.__id);
  activeId = vehicles[Math.min(idx, vehicles.length - 1)].__id;
  renderAll();
  showToast(`Deleted "${src.name}"`);
}

function toggleMultiSelectMode() {
  isMultiSelectMode = !isMultiSelectMode;
  if (!isMultiSelectMode) selectedIds.clear();
  document.getElementById('btnToggleMulti').textContent = isMultiSelectMode ? 'Cancel Select' : 'Select Multiple';
  updateMultiSelectBar();
  renderRoster();
}

function toggleVehicleCheckbox(id, checked) {
  if (checked) selectedIds.add(id);
  else selectedIds.delete(id);
  updateMultiSelectBar();
}

function selectAllFiltered() {
  getFilteredVehicles().forEach(v => selectedIds.add(v.__id));
  updateMultiSelectBar();
  renderRoster();
}

function clearMultiSelect() {
  selectedIds.clear();
  updateMultiSelectBar();
  renderRoster();
}

function updateMultiSelectBar() {
  const bar = document.getElementById('multiSelectBar');
  bar.classList.toggle('gce-hidden', !isMultiSelectMode);
  document.getElementById('multiSelectCount').textContent = `${selectedIds.size} vehicle${selectedIds.size === 1 ? '' : 's'} selected`;
}

function deleteSelectedBatch() {
  if (selectedIds.size === 0) return;
  if (selectedIds.size >= vehicles.length) {
    showToast('Cannot delete all vehicles', 'error');
    return;
  }
  pushUndoSnapshot();
  const count = selectedIds.size;
  vehicles = vehicles.filter(v => !selectedIds.has(v.__id));
  selectedIds.clear();
  isMultiSelectMode = false;
  document.getElementById('btnToggleMulti').textContent = 'Select Multiple';
  ensureValidActiveId();
  renderAll();
  showToast(`Deleted ${count} vehicles`);
}

function openBatchModal() {
  if (selectedIds.size === 0) {
    showToast('Tick at least one vehicle checkbox first', 'error');
    return;
  }
  document.getElementById('batchModalCount').textContent = selectedIds.size;
  document.getElementById('batchValueInput').value = '';
  updateBatchOperatorUI();
  document.getElementById('batchEditModal').classList.remove('gce-hidden');
}

function updateBatchOperatorUI() {
  const field = document.getElementById('batchFieldSelect').value;
  const isNum = NUMERIC_FIELDS.has(field);
  document.getElementById('batchOpWrapper').classList.toggle('gce-hidden', !isNum);
}

function applyBatchEdit() {
  const field = document.getElementById('batchFieldSelect').value;
  const mode = document.getElementById('batchModeSelect').value;
  const rawVal = document.getElementById('batchValueInput').value.trim();
  if (!rawVal) {
    showToast('Please enter a value first', 'error');
    return;
  }

  const isNum = NUMERIC_FIELDS.has(field);
  if (isNum && isNaN(parseFloat(rawVal))) {
    showToast('Please enter a valid number', 'error');
    return;
  }

  pushUndoSnapshot();
  const numVal = parseFloat(rawVal);

  vehicles.forEach(v => {
    if (!selectedIds.has(v.__id)) return;
    if (!isNum) {
      v[field] = rawVal;
    } else if (mode === 'set') {
      v[field] = numVal;
    } else if (mode === 'pct') {
      v[field] = Math.round((v[field] * (numVal / 100)) * 100) / 100;
    } else if (mode === 'add') {
      v[field] = Math.round((v[field] + numVal) * 100) / 100;
    }
  });

  closeModal('batchEditModal');
  renderAll();
  showToast(`Updated ${selectedIds.size} vehicles`);
}

function handleFileImport(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const text = e.target.result;
      const firstLine = text.split('\n')[0] || '';
      const hasHeader = firstLine.includes('FILENAME') || firstLine.includes('HP.');
      const imported = parseCsvText(text, hasHeader);
      if (imported.length === 0) {
        showToast('No valid vehicle rows found in CSV', 'error');
        return;
      }
      pushUndoSnapshot();
      vehicles = imported;
      selectedIds.clear();
      activeId = vehicles[0].__id;
      activeCategory = 'ALL';
      renderAll();
      showToast(`Imported ${imported.length} vehicles from ${file.name}`);
    } catch (err) {
      showToast('Could not read CSV file', 'error');
    }
    event.target.value = '';
  };
  reader.readAsText(file);
}

function downloadCSV() {
  const csvContent = generateCsvString();
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'cars.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Downloaded cars.csv');
}

function openRawModal() {
  document.getElementById('rawCsvOutput').textContent = generateCsvString();
  document.getElementById('rawCsvModal').classList.remove('gce-hidden');
}

function copyRawCsvToClipboard() {
  const textarea = document.createElement('textarea');
  textarea.value = generateCsvString();
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    showToast('Copied CSV to clipboard');
  } catch (err) {
    showToast('Failed to copy CSV', 'error');
  }
  document.body.removeChild(textarea);
}

function openResetModal() {
  document.getElementById('resetConfirmModal').classList.remove('gce-hidden');
}

function confirmResetDefault() {
  pushUndoSnapshot();
  vehicles = parseCsvText(RAW_DEFAULT_ROWS, false);
  selectedIds.clear();
  activeId = vehicles[0].__id;
  activeCategory = 'ALL';
  closeModal('resetConfirmModal');
  renderAll();
  showToast('Restored original 106 vehicles');
}

function closeModal(id) {
  document.getElementById(id).classList.add('gce-hidden');
}

function escapeHtml(str) {
  return String(str === null || str === undefined ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = type === 'error' ? 'gce-toast gce-toast--error' : 'gce-toast';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 2400);
}

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
    if (document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      undo();
    }
  } else if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))) {
    if (document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      redo();
    }
  }
});

window.onload = function () {
  vehicles = parseCsvText(RAW_DEFAULT_ROWS, false);
  initialSnapshotJSON = JSON.stringify(vehicles);
  activeId = vehicles[0].__id;
  renderAll();
};