/* FiscalVivienda & ImportarCoche BOE 2026 — Conversion UX Module (Zero PII / GDPR) */
(function() {
  'use strict';

  var BOE_MODELS = [{"k":"bmw 118d serie 1 bmw 118d m sport bmw","n":"BMW 118d M Sport","b":"BMW","v":34200,"c":129,"p":0},{"k":"bmw 128ti bmw 128ti 265 cv bmw","n":"BMW 128ti 265 CV","b":"BMW","v":42500,"c":157,"p":0},{"k":"bmw m135i bmw m135i xdrive bmw","n":"BMW M135i xDrive","b":"BMW","v":53800,"c":168,"p":0},{"k":"bmw 320d serie 3 bmw 320d touring / berlina bmw","n":"BMW 320d Touring / Berlina","b":"BMW","v":46800,"c":132,"p":0},{"k":"bmw 330e phev bmw 330e híbrido enchufable bmw","n":"BMW 330e Híbrido Enchufable","b":"BMW","v":51200,"c":34,"p":1},{"k":"bmw m340i bmw m340i xdrive bmw","n":"BMW M340i xDrive","b":"BMW","v":69500,"c":182,"p":0},{"k":"bmw m3 competition bmw m3 competition m xdrive bmw","n":"BMW M3 Competition M xDrive","b":"BMW","v":98000,"c":228,"p":0},{"k":"bmw 420d serie 4 coupe gran bmw 420d coupé / gran coupé bmw","n":"BMW 420d Coupé / Gran Coupé","b":"BMW","v":50400,"c":135,"p":0},{"k":"bmw m4 competition bmw m4 competition coupé bmw","n":"BMW M4 Competition Coupé","b":"BMW","v":101500,"c":226,"p":0},{"k":"bmw 520d serie 5 bmw 520d xdrive berlina/touring bmw","n":"BMW 520d xDrive Berlina/Touring","b":"BMW","v":58900,"c":141,"p":0},{"k":"bmw 530d bmw 530d xdrive 286 cv bmw","n":"BMW 530d xDrive 286 CV","b":"BMW","v":67400,"c":156,"p":0},{"k":"bmw x1 18d 20d bmw x1 sdrive18d / xdrive20d bmw","n":"BMW X1 sDrive18d / xDrive20d","b":"BMW","v":41200,"c":129,"p":0},{"k":"bmw x3 20d bmw x3 xdrive20d bmw","n":"BMW X3 xDrive20d","b":"BMW","v":54500,"c":148,"p":0},{"k":"bmw x3 30e phev bmw x3 xdrive30e phev bmw","n":"BMW X3 xDrive30e PHEV","b":"BMW","v":59800,"c":46,"p":1},{"k":"bmw x3 m40i m40d bmw x3 m40i / m40d bmw","n":"BMW X3 M40i / M40d","b":"BMW","v":74200,"c":199,"p":0},{"k":"bmw x5 30d bmw x5 xdrive30d bmw","n":"BMW X5 xDrive30d","b":"BMW","v":76500,"c":189,"p":0},{"k":"bmw x5 45e 50e phev bmw x5 xdrive45e / 50e phev bmw","n":"BMW X5 xDrive45e / 50e PHEV","b":"BMW","v":84900,"c":31,"p":1},{"k":"bmw x6 40d m50i bmw x6 xdrive40d bmw","n":"BMW X6 xDrive40d","b":"BMW","v":85400,"c":194,"p":0},{"k":"bmw i4 edrive40 m50 bmw i4 edrive40 eléctrico bmw","n":"BMW i4 eDrive40 Eléctrico","b":"BMW","v":57900,"c":0,"p":1},{"k":"mercedes a180 a200 clase a mercedes-benz a 200 amg line mercedes","n":"Mercedes-Benz A 200 AMG Line","b":"Mercedes","v":36900,"c":133,"p":0},{"k":"mercedes a35 amg mercedes-amg a 35 4matic mercedes","n":"Mercedes-AMG A 35 4MATIC","b":"Mercedes","v":56800,"c":189,"p":0},{"k":"mercedes a45 amg mercedes-amg a 45 s 4matic+ mercedes","n":"Mercedes-AMG A 45 S 4MATIC+","b":"Mercedes","v":74900,"c":208,"p":0},{"k":"mercedes cla 200 220d mercedes-benz cla 200 / 220d coupé mercedes","n":"Mercedes-Benz CLA 200 / 220d Coupé","b":"Mercedes","v":42600,"c":134,"p":0},{"k":"mercedes c200 c220d clase c mercedes-benz c 220d berlina/estate mercedes","n":"Mercedes-Benz C 220d Berlina/Estate","b":"Mercedes","v":49500,"c":131,"p":0},{"k":"mercedes c300e c300de phev mercedes-benz c 300e / c 300de phev mercedes","n":"Mercedes-Benz C 300e / C 300de PHEV","b":"Mercedes","v":56900,"c":19,"p":1},{"k":"mercedes c63 c43 amg mercedes-amg c 43 / c 63 mercedes","n":"Mercedes-AMG C 43 / C 63","b":"Mercedes","v":84500,"c":214,"p":0},{"k":"mercedes e220d clase e mercedes-benz e 220d 4matic mercedes","n":"Mercedes-Benz E 220d 4MATIC","b":"Mercedes","v":61800,"c":139,"p":0},{"k":"mercedes e300de phev mercedes-benz e 300de híbrido phev mercedes","n":"Mercedes-Benz E 300de Híbrido PHEV","b":"Mercedes","v":68400,"c":33,"p":1},{"k":"mercedes gla 200 200d mercedes-benz gla 200d mercedes","n":"Mercedes-Benz GLA 200d","b":"Mercedes","v":43500,"c":140,"p":0},{"k":"mercedes glc 220d mercedes-benz glc 220d 4matic mercedes","n":"Mercedes-Benz GLC 220d 4MATIC","b":"Mercedes","v":58400,"c":146,"p":0},{"k":"mercedes glc 300de 300e phev mercedes-benz glc 300de phev mercedes","n":"Mercedes-Benz GLC 300de PHEV","b":"Mercedes","v":65200,"c":18,"p":1},{"k":"mercedes gle 300d 400d mercedes-benz gle 300d / 400d 4matic mercedes","n":"Mercedes-Benz GLE 300d / 400d 4MATIC","b":"Mercedes","v":79500,"c":195,"p":0},{"k":"mercedes gle 350de phev mercedes-benz gle 350de phev mercedes","n":"Mercedes-Benz GLE 350de PHEV","b":"Mercedes","v":81000,"c":28,"p":1},{"k":"mercedes clase v v250d v300d marco polo mercedes-benz clase v 250d / marco polo mercedes","n":"Mercedes-Benz Clase V 250d / Marco Polo","b":"Mercedes","v":69800,"c":194,"p":0},{"k":"mercedes g63 g400d clase g mercedes-benz clase g 400d / amg g63 mercedes","n":"Mercedes-Benz Clase G 400d / AMG G63","b":"Mercedes","v":158000,"c":289,"p":0},{"k":"audi a3 35 tfsi 35 tdi audi a3 sportback 35 tdi / tfsi audi","n":"Audi A3 Sportback 35 TDI / TFSI","b":"Audi","v":34500,"c":126,"p":0},{"k":"audi s3 audi s3 sportback quattro audi","n":"Audi S3 Sportback quattro","b":"Audi","v":53900,"c":183,"p":0},{"k":"audi rs3 audi rs3 sportback 400 cv audi","n":"Audi RS3 Sportback 400 CV","b":"Audi","v":74800,"c":205,"p":0},{"k":"audi a4 35 tdi 40 tdi avant audi a4 avant 40 tdi quattro audi","n":"Audi A4 Avant 40 TDI quattro","b":"Audi","v":46900,"c":138,"p":0},{"k":"audi a5 sportback 40 tdi audi a5 sportback 40 tdi s line audi","n":"Audi A5 Sportback 40 TDI S line","b":"Audi","v":51400,"c":141,"p":0},{"k":"audi a6 40 tdi 45 tdi avant audi a6 avant 40 tdi quattro audi","n":"Audi A6 Avant 40 TDI quattro","b":"Audi","v":59800,"c":149,"p":0},{"k":"audi rs6 avant audi rs6 avant performance audi","n":"Audi RS6 Avant Performance","b":"Audi","v":132000,"c":282,"p":0},{"k":"audi q3 35 tdi sportback audi q3 sportback 35 tdi audi","n":"Audi Q3 Sportback 35 TDI","b":"Audi","v":43900,"c":142,"p":0},{"k":"audi q3 45 tfsie phev audi q3 45 tfsie híbrido phev audi","n":"Audi Q3 45 TFSIe Híbrido PHEV","b":"Audi","v":49800,"c":38,"p":1},{"k":"audi q5 40 tdi quattro audi q5 40 tdi quattro audi","n":"Audi Q5 40 TDI quattro","b":"Audi","v":55200,"c":154,"p":0},{"k":"audi q5 50 tfsie phev audi q5 50 tfsie quattro phev audi","n":"Audi Q5 50 TFSIe quattro PHEV","b":"Audi","v":63500,"c":39,"p":1},{"k":"audi q7 50 tdi audi q7 50 tdi quattro audi","n":"Audi Q7 50 TDI quattro","b":"Audi","v":78900,"c":208,"p":0},{"k":"audi q8 50 tdi rsq8 audi q8 50 tdi quattro s line audi","n":"Audi Q8 50 TDI quattro S line","b":"Audi","v":88500,"c":214,"p":0},{"k":"audi etron q4 q8 audi q4 / q8 e-tron eléctrico audi","n":"Audi Q4 / Q8 e-tron Eléctrico","b":"Audi","v":58500,"c":0,"p":1},{"k":"porsche macan 2.0 base porsche macan 265 cv porsche","n":"Porsche Macan 265 CV","b":"Porsche","v":68500,"c":228,"p":0},{"k":"porsche macan s gts porsche macan s / gts porsche","n":"Porsche Macan S / GTS","b":"Porsche","v":82500,"c":251,"p":0},{"k":"porsche cayenne v6 porsche cayenne 3.0 v6 porsche","n":"Porsche Cayenne 3.0 V6","b":"Porsche","v":89500,"c":246,"p":0},{"k":"porsche cayenne e-hybrid phev porsche cayenne e-hybrid phev porsche","n":"Porsche Cayenne E-Hybrid PHEV","b":"Porsche","v":96000,"c":44,"p":1},{"k":"porsche panamera 4 e-hybrid porsche panamera 4 e-hybrid porsche","n":"Porsche Panamera 4 E-Hybrid","b":"Porsche","v":112000,"c":49,"p":1},{"k":"porsche 911 carrera 992 porsche 911 carrera / carrera s (992) porsche","n":"Porsche 911 Carrera / Carrera S (992)","b":"Porsche","v":128000,"c":236,"p":0},{"k":"porsche 911 gt3 turbo porsche 911 turbo / gt3 porsche","n":"Porsche 911 Turbo / GT3","b":"Porsche","v":198000,"c":275,"p":0},{"k":"porsche 718 cayman boxster porsche 718 cayman / boxster porsche","n":"Porsche 718 Cayman / Boxster","b":"Porsche","v":66500,"c":202,"p":0},{"k":"porsche taycan 4s cross turismo porsche taycan 4s eléctrico porsche","n":"Porsche Taycan 4S Eléctrico","b":"Porsche","v":104000,"c":0,"p":1},{"k":"vw golf 8 tdi tsi volkswagen golf 8 2.0 tdi / 1.5 etsi volkswagen","n":"Volkswagen Golf 8 2.0 TDI / 1.5 eTSI","b":"Volkswagen","v":32900,"c":119,"p":0},{"k":"vw golf gti clubsport volkswagen golf 8 gti volkswagen","n":"Volkswagen Golf 8 GTI","b":"Volkswagen","v":44200,"c":166,"p":0},{"k":"vw golf r volkswagen golf 8 r 320 cv 4motion volkswagen","n":"Volkswagen Golf 8 R 320 CV 4Motion","b":"Volkswagen","v":52800,"c":178,"p":0},{"k":"vw tiguan tdi r-line volkswagen tiguan 2.0 tdi r-line volkswagen","n":"Volkswagen Tiguan 2.0 TDI R-Line","b":"Volkswagen","v":42800,"c":144,"p":0},{"k":"vw tiguan ehybrid volkswagen tiguan ehybrid phev volkswagen","n":"Volkswagen Tiguan eHybrid PHEV","b":"Volkswagen","v":46500,"c":38,"p":1},{"k":"vw touareg v6 tdi volkswagen touareg 3.0 v6 tdi volkswagen","n":"Volkswagen Touareg 3.0 V6 TDI","b":"Volkswagen","v":74500,"c":214,"p":0},{"k":"vw passat variant tdi volkswagen passat variant 2.0 tdi volkswagen","n":"Volkswagen Passat Variant 2.0 TDI","b":"Volkswagen","v":41500,"c":131,"p":0},{"k":"vw arteon shooting brake volkswagen arteon r-line 2.0 tdi volkswagen","n":"Volkswagen Arteon R-Line 2.0 TDI","b":"Volkswagen","v":48900,"c":138,"p":0},{"k":"vw t-roc r volkswagen t-roc 1.5 tsi / r volkswagen","n":"Volkswagen T-Roc 1.5 TSI / R","b":"Volkswagen","v":33500,"c":139,"p":0},{"k":"vw california ocean beach t6 volkswagen california t6.1 ocean/beach volkswagen","n":"Volkswagen California T6.1 Ocean/Beach","b":"Volkswagen","v":68500,"c":196,"p":0},{"k":"vw multivan t7 ehybrid volkswagen multivan t7 ehybrid volkswagen","n":"Volkswagen Multivan T7 eHybrid","b":"Volkswagen","v":58900,"c":41,"p":1},{"k":"vw id3 id4 id5 volkswagen id.4 pro eléctrico volkswagen","n":"Volkswagen ID.4 Pro Eléctrico","b":"Volkswagen","v":45800,"c":0,"p":1},{"k":"volvo xc40 b3 b4 volvo xc40 b4 mild hybrid volvo","n":"Volvo XC40 B4 Mild Hybrid","b":"Volvo","v":40500,"c":152,"p":0},{"k":"volvo xc40 recharge t4 t5 volvo xc40 recharge phev volvo","n":"Volvo XC40 Recharge PHEV","b":"Volvo","v":46800,"c":45,"p":1},{"k":"volvo xc60 b4 b5 awd volvo xc60 b4 awd plus volvo","n":"Volvo XC60 B4 AWD Plus","b":"Volvo","v":53800,"c":158,"p":0},{"k":"volvo xc60 t6 t8 recharge volvo xc60 t6 / t8 recharge phev volvo","n":"Volvo XC60 T6 / T8 Recharge PHEV","b":"Volvo","v":64200,"c":29,"p":1},{"k":"volvo xc90 b5 t8 volvo xc90 t8 recharge 7 plazas volvo","n":"Volvo XC90 T8 Recharge 7 Plazas","b":"Volvo","v":81500,"c":34,"p":1},{"k":"volvo v60 cross country volvo v60 b4 / cross country volvo","n":"Volvo V60 B4 / Cross Country","b":"Volvo","v":46900,"c":146,"p":0},{"k":"cupra formentor 150 cupra formentor 1.5 tsi / 2.0 tdi 150 cv cupra","n":"Cupra Formentor 1.5 TSI / 2.0 TDI 150 CV","b":"Cupra","v":34900,"c":141,"p":0},{"k":"cupra formentor ehybrid cupra formentor vz e-hybrid 204/245 cv cupra","n":"Cupra Formentor VZ e-Hybrid 204/245 CV","b":"Cupra","v":42800,"c":33,"p":1},{"k":"cupra formentor vz 310 vz5 cupra formentor vz 310 cv 4drive cupra","n":"Cupra Formentor VZ 310 CV 4Drive","b":"Cupra","v":48900,"c":186,"p":0},{"k":"cupra leon sportstourer cupra león vz 300 cv cupra","n":"Cupra León VZ 300 CV","b":"Cupra","v":43500,"c":172,"p":0},{"k":"seat leon tdi fr seat león fr 2.0 tdi / 1.5 etsi seat","n":"SEAT León FR 2.0 TDI / 1.5 eTSI","b":"SEAT","v":28900,"c":118,"p":0},{"k":"seat ateca tarraco seat ateca / tarraco 2.0 tdi seat","n":"SEAT Ateca / Tarraco 2.0 TDI","b":"SEAT","v":34500,"c":139,"p":0},{"k":"skoda octavia combi rs skoda octavia combi rs 2.0 tdi/tsi skoda","n":"Skoda Octavia Combi RS 2.0 TDI/TSI","b":"Skoda","v":38900,"c":149,"p":0},{"k":"skoda kodiaq superb skoda kodiaq / superb 2.0 tdi dsg skoda","n":"Skoda Kodiaq / Superb 2.0 TDI DSG","b":"Skoda","v":42500,"c":146,"p":0},{"k":"tesla model 3 rwd lr tesla model 3 gran autonomía tesla","n":"Tesla Model 3 Gran Autonomía","b":"Tesla","v":44900,"c":0,"p":1},{"k":"tesla model y tesla model y gran autonomía / performance tesla","n":"Tesla Model Y Gran Autonomía / Performance","b":"Tesla","v":49900,"c":0,"p":1},{"k":"tesla model s plaid tesla model s dual motor tesla","n":"Tesla Model S Dual Motor","b":"Tesla","v":94900,"c":0,"p":1},{"k":"polestar 2 polestar 2 long range polestar","n":"Polestar 2 Long Range","b":"Polestar","v":49500,"c":0,"p":1},{"k":"range rover evoque p300e d200 range rover evoque d200 / p300e land rover","n":"Range Rover Evoque D200 / P300e","b":"Land Rover","v":54500,"c":168,"p":1},{"k":"range rover velar range rover velar d200 / p400e land rover","n":"Range Rover Velar D200 / P400e","b":"Land Rover","v":72500,"c":175,"p":0},{"k":"range rover sport range rover sport d300 / p460e land rover","n":"Range Rover Sport D300 / P460e","b":"Land Rover","v":96500,"c":198,"p":0},{"k":"land rover defender 110 land rover defender 110 d250 land rover","n":"Land Rover Defender 110 D250","b":"Land Rover","v":78900,"c":228,"p":0},{"k":"mini cooper s jcw mini cooper s / john cooper works mini","n":"MINI Cooper S / John Cooper Works","b":"MINI","v":34800,"c":148,"p":0},{"k":"mini countryman cooper se mini countryman cooper s / se all4 mini","n":"MINI Countryman Cooper S / SE ALL4","b":"MINI","v":41500,"c":144,"p":0},{"k":"toyota rav4 hybrid toyota rav4 220h hybrid toyota","n":"Toyota RAV4 220H Hybrid","b":"Toyota","v":40500,"c":129,"p":0},{"k":"toyota corolla chr yaris gr toyota c-hr / corolla hybrid toyota","n":"Toyota C-HR / Corolla Hybrid","b":"Toyota","v":31500,"c":110,"p":0},{"k":"toyota gr yaris supra toyota gr yaris / gr supra toyota","n":"Toyota GR Yaris / GR Supra","b":"Toyota","v":46500,"c":186,"p":0},{"k":"toyota land cruiser toyota land cruiser 2.8 d-4d toyota","n":"Toyota Land Cruiser 2.8 D-4D","b":"Toyota","v":68500,"c":248,"p":0},{"k":"lexus nx 350h 450h lexus nx 350h / 450h+ lexus","n":"Lexus NX 350h / 450h+","b":"Lexus","v":53900,"c":133,"p":1},{"k":"lexus rx 450h 500h lexus rx 450h+ lexus","n":"Lexus RX 450h+","b":"Lexus","v":79500,"c":29,"p":1},{"k":"ford mustang gt v8 ford mustang gt 5.0 v8 fastback ford","n":"Ford Mustang GT 5.0 V8 Fastback","b":"Ford","v":57500,"c":268,"p":0},{"k":"ford kuga phev ford kuga 2.5 phev st-line ford","n":"Ford Kuga 2.5 PHEV ST-Line","b":"Ford","v":39800,"c":26,"p":1},{"k":"ford ranger raptor ford ranger raptor ecoblue/v6 ford","n":"Ford Ranger Raptor EcoBlue/V6","b":"Ford","v":63500,"c":245,"p":0},{"k":"hyundai tucson hev phev hyundai tucson 1.6 tgdi hev hyundai","n":"Hyundai Tucson 1.6 TGDI HEV","b":"Hyundai","v":37900,"c":131,"p":1},{"k":"hyundai i30n hyundai i30 n performance 280 cv hyundai","n":"Hyundai i30 N Performance 280 CV","b":"Hyundai","v":39500,"c":182,"p":0},{"k":"kia sportage phev hev kia sportage 1.6 t-gdi hev/phev kia","n":"Kia Sportage 1.6 T-GDI HEV/PHEV","b":"Kia","v":38500,"c":129,"p":1},{"k":"peugeot 3008 5008 hybrid peugeot 3008 hybrid 225 e-eat8 peugeot","n":"Peugeot 3008 Hybrid 225 e-EAT8","b":"Peugeot","v":41900,"c":32,"p":0},{"k":"renault austral megane etech renault austral e-tech full hybrid renault","n":"Renault Austral E-Tech Full Hybrid","b":"Renault","v":36900,"c":106,"p":0},{"k":"alfa romeo giulia stelvio veloce alfa romeo stelvio / giulia 2.2 diesel q4 alfa romeo","n":"Alfa Romeo Stelvio / Giulia 2.2 Diesel Q4","b":"Alfa Romeo","v":52500,"c":156,"p":0},{"k":"mazda cx5 cx-5 skyactiv mazda cx-5 2.0 e-skyactiv g mazda","n":"Mazda CX-5 2.0 e-Skyactiv G","b":"Mazda","v":35900,"c":146,"p":0},{"k":"mazda cx-60 phev d200 mazda cx-60 e-skyactiv phev / d mazda","n":"Mazda CX-60 e-Skyactiv PHEV / D","b":"Mazda","v":51800,"c":33,"p":1},{"k":"ferrari f8 roma portofino 296 ferrari roma / f8 tributo ferrari","n":"Ferrari Roma / F8 Tributo","b":"Ferrari","v":248000,"c":265,"p":0},{"k":"lamborghini urus huracan lamborghini urus v8 lamborghini","n":"Lamborghini Urus V8","b":"Lamborghini","v":256000,"c":325,"p":0}];

  var I18N = {
    es: {
      applied: '✅ Aplicado de tablas BOE:',
      pdfKicker: 'DOSSIER PDF A4 · TABLAS OFICIALES 2026',
      pdfTitle: 'Enviar copia del cálculo + Abrir PDF A4',
      pdfCalcPrefix: 'Tu cálculo actual:',
      pdfDescCar: 'Recibe en tu correo esta liquidación exacta con las 4 casillas críticas (COC K y V.7 + factura §25a UStG) y abre al instante tu Dossier PDF A4:',
      pdfDescM210: 'Recibe en tu correo una copia de tu cuota calculada + la guía de 4 casillas del Modelo 210 (valor catastral 1,1%/2%, plazo 31 dic vs 20 abr y NIE por cotitular) y abre ahora el PDF A4:',
      pdfDescRe: 'Recibe en tu correo una copia de este cálculo desglosado + resumen de plazos AEAT y abre ahora tu Memorándum PDF A4:',
      pdfDescUs: 'Send a copy of this exact worksheet to your inbox and immediately open your printable A4 Property Tax Appeal PDF:',
      ph: 'tu@email.com',
      submit: '📩 Enviar copia + Abrir PDF A4 →',
      sending: 'Abriendo PDF...',
      waBtn: '💬 Guardar este resumen en WhatsApp',
      skip: 'Solo imprimir sin copia por correo',
      close: 'Cerrar',
      priv: 'RGPD · Cero spam · Solo tu copia y herramientas de autoservicio.',
      icsToast: '✅ Archivo .ics descargado con tu cuota exacta para Apple / Google Calendar'
    },
    ca: {
      applied: '✅ Aplicat de taules BOE:',
      pdfKicker: 'DOSSIER PDF A4 · TAULES OFICIALS 2026',
      pdfTitle: 'Enviar còpia del càlcul + Obrir PDF A4',
      pdfCalcPrefix: 'El teu càlcul:',
      pdfDescCar: 'Rep al teu correu aquesta liquidació exacta amb les 4 caselles crítiques (COC K i V.7 + factura §25a UStG) i obre al moment el Dossier PDF A4:',
      pdfDescM210: 'Rep al teu correu una còpia de la teva quota calculada + guia de 4 caselles del Model 210 (valor cadastral 1,1%/2%, termini 31 des vs 20 abr i NIE) i obre ara el PDF A4:',
      pdfDescRe: 'Rep al teu correu una còpia d\'aquest càlcul detallat i obre ara el teu Memoràndum PDF A4:',
      pdfDescUs: 'Email yourself a copy of this worksheet and immediately open your printable PDF:',
      ph: 'el-teu@email.com',
      submit: '📩 Enviar còpia + Obrir PDF A4 →',
      sending: 'Obrint PDF...',
      waBtn: '💬 Guardar aquest resum a WhatsApp',
      skip: 'Només imprimir sense còpia per correu',
      close: 'Tancar',
      priv: 'RGPD · Sense spam.',
      icsToast: '✅ Arxiu .ics descarregat amb la teva quota exacta al calendari'
    },
    en: {
      applied: '✅ Applied from BOE tables:',
      pdfKicker: 'PRINTABLE A4 PDF DOSSIER · 2026 TABLES',
      pdfTitle: 'Email calculation copy + Open A4 PDF',
      pdfCalcPrefix: 'Your figure:',
      pdfDescCar: 'Get a saved copy of your exact import breakdown with the 4 critical boxes (COC K & V.7 + §25a UStG invoice) and open your A4 PDF now:',
      pdfDescM210: 'Get a saved copy of your exact Modelo 210 figure + 4-box filing guide (1.1%/2% cadastral value, Dec 31 vs Apr 20 deadline & NIE split) and open your A4 PDF now:',
      pdfDescRe: 'Get a saved copy of this breakdown + tax deadline summary and open your printable A4 PDF now:',
      pdfDescUs: 'Email yourself a copy of this worksheet and immediately open your printable A4 Appeal PDF:',
      ph: 'you@example.com',
      submit: '📩 Email copy + Open A4 PDF →',
      sending: 'Opening PDF...',
      waBtn: '💬 Save this summary on WhatsApp',
      skip: 'Print only without email copy',
      close: 'Close',
      priv: 'GDPR compliant · Zero spam · Saved copy only.',
      icsToast: '✅ .ics reminder downloaded with your exact Modelo 210 tax figure'
    },
    de: {
      applied: '✅ Aus BOE-Tabelle übernommen:',
      pdfKicker: 'PDF-DOSSIER A4 · AMTLICHE TABELLEN 2026',
      pdfTitle: 'Berechnung sichern + A4-PDF öffnen',
      pdfCalcPrefix: 'Aktuelle Berechnung:',
      pdfDescCar: 'Erhalten Sie Ihre exakte Import-Berechnung samt 4 Pflichtfeldern (COC K & V.7 + §25a-Rechnung) per E-Mail und öffnen Sie sofort Ihr A4-PDF:',
      pdfDescM210: 'Erhalten Sie Ihre exakte Modelo-210-Summe samt 4-Felder-Prüfguide (1,1%/2,0% Katasterwert, Frist 31.12. vs. 20.04., NIE-Aufteilung) per E-Mail und öffnen Sie sofort Ihr A4-PDF:',
      pdfDescRe: 'Erhalten Sie diese Berechnung als E-Mail-Kopie und öffnen Sie sofort Ihr druckfertiges A4-PDF:',
      pdfDescUs: 'Enter your email to immediately open your PDF worksheet:',
      ph: 'ihre@email.de',
      submit: '📩 Kopie senden + A4-PDF öffnen →',
      sending: 'PDF wird geöffnet...',
      waBtn: '💬 Ergebnis per WhatsApp speichern',
      skip: 'Nur drucken ohne E-Mail-Kopie',
      close: 'Schließen',
      priv: 'DSGVO-konform · Kein Spam · Nur Ihre Berechnung.',
      icsToast: '✅ .ics-Termin mit Ihrem exakten Modelo-210-Betrag heruntergeladen'
    },
    ru: {
      applied: '✅ Подставлено из таблиц BOE:',
      pdfKicker: 'ДОСЬЕ PDF A4 · ОФИЦИАЛЬНЫЕ ТАБЛИЦЫ 2026',
      pdfTitle: 'Сохранить расчёт на почту + Открыть PDF А4',
      pdfCalcPrefix: 'Текущий расчёт:',
      pdfDescCar: 'Получите точный расчёт с памяткой по 4 обязательным графам (COC K и V.7 + счёт §25a UStG) на почту и сразу откройте PDF-досье А4:',
      pdfDescM210: 'Получите копию вашего точного расчёта Modelo 210 и шпаргалку по 4 графам (кадастр 1,1%/2,0%, срок 31.12/20.04 и разделение по NIE) на почту и откройте PDF А4:',
      pdfDescRe: 'Получите копию этого расчёта на почту и сразу откройте PDF А4 для печати:',
      pdfDescUs: 'Введите email для мгновенного открытия PDF-листа расчёта:',
      ph: 'you@example.com',
      submit: '📩 Сохранить копию + Открыть PDF А4 →',
      sending: 'Открываем PDF...',
      waBtn: '💬 Сохранить расчёт в WhatsApp',
      skip: 'Только печать без копии на почту',
      close: 'Закрыть',
      priv: 'Без спама · Только копия расчёта.',
      icsToast: '✅ Файл .ics с вашей точной суммой налога Modelo 210 скачан в календарь'
    }
  };

  function detectLang() {
    var p = window.location.pathname.toLowerCase();
    if (p.indexOf('/appealdesk') === 0) return 'en';
    var segs = p.split('/');
    for (var i = 0; i < segs.length; i++) {
      if (segs[i] === 'ca' || segs[i] === 'en' || segs[i] === 'de' || segs[i] === 'ru') return segs[i];
    }
    var hl = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
    return I18N[hl] ? hl : 'es';
  }

  function pingEvent(src) {
    try {
      fetch('https://mcp.fiscalvivienda.com/ref-hit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source: src, page: window.location.pathname }),
        keepalive: true
      }).catch(function() {});
    } catch (e) {}
  }

  function fmtNum(n) {
    return Math.round(n).toLocaleString('es-ES') + ' €';
  }

  /* 1. Live Mobile Sticky € Strip Updater (Car Calculators) */
  function syncMobileStickyNumbers() {
    var totEl = document.getElementById('totalOut');
    var sc2El = document.getElementById('sc2Out');
    var rowEl = document.getElementById('agyMobileLiveRow');
    var sTot = document.getElementById('agyStickyTot');
    var sSc2 = document.getElementById('agyStickySc2');
    if (totEl && rowEl && sTot) {
      rowEl.classList.remove('hidden');
      sTot.textContent = totEl.textContent;
      if (sc2El && sSc2) sSc2.textContent = sc2El.textContent;
    }
  }

  /* 2. Instant 112-Model BOE Quick-Picker */
  function initBoePicker() {
    var sel = document.getElementById('agyBoeSelect');
    var inp = document.getElementById('agyBoeSearch');
    var note = document.getElementById('agyBoePickedNote');
    var boeIn = document.getElementById('boeInput');
    var co2In = document.getElementById('co2Input');
    if (!sel || !boeIn || !co2In) return;

    function populateOptions(query) {
      var q = (query || '').toLowerCase().trim();
      var tokens = q ? q.split(/\s+/) : [];
      var prevVal = sel.value;
      sel.innerHTML = '';
      var placeholder = document.createElement('option');
      placeholder.value = '';
      var matched = [];
      for (var i = 0; i < BOE_MODELS.length; i++) {
        var m = BOE_MODELS[i];
        var ok = true;
        for (var t = 0; t < tokens.length; t++) {
          if (m.k.indexOf(tokens[t]) === -1) { ok = false; break; }
        }
        if (ok) matched.push({ idx: i, m: m });
      }
      placeholder.textContent = q
        ? ('▼ ' + matched.length + ' modelos encontrados — toca para aplicar')
        : ('▼ Elegir entre ' + BOE_MODELS.length + ' modelos oficiales BOE 2026...');
      sel.appendChild(placeholder);

      for (var j = 0; j < matched.length; j++) {
        var item = matched[j];
        var opt = document.createElement('option');
        opt.value = String(item.idx);
        opt.textContent = item.m.n + ' — BOE ' + fmtNum(item.m.v) + ' · ' + item.m.c + ' g/km CO₂';
        sel.appendChild(opt);
      }
      if (matched.length === 1 && q.length >= 3) {
        sel.value = String(matched[0].idx);
        applyModel(matched[0].m);
      } else if (prevVal) {
        sel.value = prevVal;
      }
    }

    function applyModel(m) {
      if (!m) return;
      boeIn.value = String(m.v);
      co2In.value = String(m.c);
      var evEl = document.getElementById('evRangeIn');
      if (evEl) evEl.value = m.p ? 'ge40' : 'unknown';
      if (typeof window.recalc === 'function') window.recalc();
      syncMobileStickyNumbers();
      if (note) {
        var L = I18N[detectLang()] || I18N.es;
        note.textContent = L.applied + ' ' + m.n + ' (' + fmtNum(m.v) + ' · ' + m.c + ' g/km CO₂)';
        note.classList.remove('hidden');
      }
    }

    populateOptions('');
    if (inp) {
      inp.addEventListener('input', function() { populateOptions(inp.value); });
    }
    sel.addEventListener('change', function() {
      if (sel.value === '') return;
      var m = BOE_MODELS[parseInt(sel.value, 10)];
      applyModel(m);
    });
  }

  /* 3. 1-Step PDF Dossier Email + WhatsApp Gate */
  var modalEl = null;
  function getLiveCalcSummary() {
    var ids = ['tax210Out', 'totalOut', 'resTax', 'rowGrandTotal', 'maxHouseOut', 'outNet', 'netOut', 'totalTaxOut'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && el.textContent && el.textContent.trim()) {
        var txt = el.textContent.replace(/\s+/g, ' ').trim();
        if (txt.length <= 40) return txt;
      }
    }
    return '';
  }
  function ensurePdfModal() {
    if (modalEl) return modalEl;
    var lg = detectLang();
    var L = I18N[lg] || I18N.es;
    var p = window.location.pathname.toLowerCase();
    var isCar = p.indexOf('/importar-coche-espana') === 0;
    var isUs = p.indexOf('/appealdesk') === 0;
    var isM210 = p.indexOf('210') !== -1;
    var desc = isCar ? L.pdfDescCar : (isUs ? L.pdfDescUs : (isM210 ? L.pdfDescM210 : L.pdfDescRe));

    var wrap = document.createElement('div');
    wrap.id = 'agyPdfGateModal';
    wrap.className = 'no-print fixed inset-0 z-50 hidden items-center justify-center bg-black/75 p-4';
    wrap.innerHTML =
      '<div class="bg-white text-[#0B1220] max-w-md w-full p-6 sm:p-7 border-2 border-[#0B1220] shadow-2xl space-y-4">' +
        '<div class="flex justify-between items-start gap-3">' +
          '<div>' +
            '<div class="text-[10px] font-extrabold uppercase tracking-widest text-[#B45309]">' + L.pdfKicker + '</div>' +
            '<h3 class="font-serif text-2xl font-bold mt-0.5">' + L.pdfTitle + '</h3>' +
          '</div>' +
          '<button type="button" id="agyPdfCloseBtn" class="text-xs font-bold uppercase px-2.5 py-1 border border-slate-300 hover:bg-slate-100">' + L.close + '</button>' +
        '</div>' +
        '<div id="agyPdfCalcPreview" class="hidden px-3 py-2 bg-[#F5F4F0] border-l-4 border-[#B45309] text-xs font-bold text-[#0B1220]"></div>' +
        '<p class="text-xs text-slate-600 leading-relaxed">' + desc + '</p>' +
        '<form id="agyPdfGateForm" class="space-y-2.5">' +
          '<input id="agyPdfGateEmail" name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="off" autocorrect="off" spellcheck="false" required placeholder="' + L.ph + '" class="w-full p-3 bg-[#F5F4F0] border border-slate-300 text-base sm:text-xs font-semibold text-[#0B1220]" />' +
          '<button id="agyPdfGateSubmit" type="submit" class="w-full bg-[#0B1220] hover:bg-[#D97706] hover:text-[#0B1220] text-white font-extrabold text-xs uppercase tracking-wider py-3.5 px-4 transition">' + L.submit + '</button>' +
        '</form>' +
        (isUs ? '' : '<button type="button" id="agyPdfWaBtn" class="block w-full text-center text-xs font-semibold text-emerald-700 hover:text-emerald-900 py-2 border border-emerald-200 bg-emerald-50/70 transition">' + L.waBtn + '</button>') +
        '<div class="pt-1 flex items-center justify-between gap-2 text-[11px] text-slate-500">' +
          '<span>' + L.priv + '</span>' +
        '</div>' +
        '<button type="button" id="agyPdfSkipBtn" class="block w-full text-center text-[11px] text-slate-400 underline hover:text-slate-600 pt-0.5">' + L.skip + '</button>' +
      '</div>';
    document.body.appendChild(wrap);
    modalEl = wrap;

    function closeM() {
      wrap.classList.add('hidden');
      wrap.classList.remove('flex');
    }
    function closeWithLog() {
      pingEvent('pdf_close');
      closeM();
    }
    function triggerPrint() {
      closeM();
      setTimeout(function() { window.print(); }, 150);
    }

    document.getElementById('agyPdfCloseBtn').addEventListener('click', closeWithLog);
    wrap.addEventListener('click', function(e) { if (e.target === wrap) closeWithLog(); });
    document.getElementById('agyPdfSkipBtn').addEventListener('click', function() {
      pingEvent('pdf_skip');
      triggerPrint();
    });

    var waBtn = document.getElementById('agyPdfWaBtn');
    if (waBtn) {
      waBtn.addEventListener('click', function(ev) {
        closeM();
        if (typeof window.agyShareCarWa === 'function') {
          window.agyShareCarWa(ev, lg);
          return;
        }
        var existingWa = document.getElementById('waShareMain') || document.getElementById('wa210Btn') || document.getElementById('wa620Btn') || document.getElementById('waAffBtn') || document.getElementById('waShareYield');
        if (existingWa && existingWa.href && existingWa.href.indexOf('wa.me/') !== -1) {
          pingEvent('wa_share_out');
          window.open(existingWa.href, '_blank', 'noopener');
          return;
        }
        pingEvent('wa_share_out');
        var h1 = document.querySelector('h1');
        var t = (h1 ? h1.textContent : document.title).replace(/\s+/g, ' ').trim();
        var u = 'https://fiscalvivienda.com' + window.location.pathname + '?utm_source=wa_share';
        window.open('https://wa.me/?text=' + encodeURIComponent('📌 ' + t + '\n👉 ' + u), '_blank', 'noopener');
      });
    }

    document.getElementById('agyPdfGateForm').addEventListener('submit', function(ev) {
      ev.preventDefault();
      var emEl = document.getElementById('agyPdfGateEmail');
      var subBtn = document.getElementById('agyPdfGateSubmit');
      var em = emEl ? emEl.value.trim() : '';
      if (!em) return;
      var sku = isCar ? 'car_boe_checklist_waitlist' : (isUs ? 'appeal_desk_diy_39' : 'casa_calendario_49');
      if (subBtn) { subBtn.disabled = true; subBtn.textContent = L.sending; }
      fetch('https://mcp.fiscalvivienda.com/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: em,
          sku: sku,
          lang: lg,
          page: window.location.pathname + window.location.search + (isM210 ? '#m210_pdf_gate' : '#pdf_gate')
        }),
        keepalive: true
      }).catch(function() {}).finally(function() {
        try { window.localStorage.setItem('fv_pdf_unlocked', '1'); } catch (e) {}
        if (subBtn) { subBtn.disabled = false; subBtn.textContent = L.submit; }
        triggerPrint();
      });
    });

    return wrap;
  }

  window.agyOpenPdfGate = function(ev) {
    if (ev) ev.preventDefault();
    pingEvent('pdf_click');
    try {
      if (window.localStorage && window.localStorage.getItem('fv_pdf_unlocked') === '1') {
        window.print();
        return false;
      }
    } catch (e) {}
    var m = ensurePdfModal();
    var prevEl = document.getElementById('agyPdfCalcPreview');
    if (prevEl) {
      var fig = getLiveCalcSummary();
      var L = I18N[detectLang()] || I18N.es;
      if (fig) {
        prevEl.textContent = L.pdfCalcPrefix + ' ' + fig;
        prevEl.classList.remove('hidden');
      } else {
        prevEl.classList.add('hidden');
      }
    }
    m.classList.remove('hidden');
    m.classList.add('flex');
    setTimeout(function() {
      var inp = document.getElementById('agyPdfGateEmail');
      if (inp) inp.focus();
    }, 60);
    return false;
  };

  function trackUtmSourceSitewide() {
    try {
      var qs = new URLSearchParams(window.location.search);
      var src = (qs.get('utm_source') || '').toLowerCase();
      var allowed = ['yt_short', 'yt_long', 'yt_m210', 'yt_bio', 'tg_feed', 'mcp_tool', 'wa_share'];
      if (allowed.indexOf(src) !== -1 && window.sessionStorage && !window.sessionStorage.getItem('fv_ref_' + src)) {
        window.sessionStorage.setItem('fv_ref_' + src, '1');
        pingEvent(src);
      }
    } catch (e) {}
  }

  function trackOrganicReferrer() {
    try {
      var qs = new URLSearchParams(window.location.search);
      if (qs.get('utm_source')) return;
      if (!document.referrer || !window.sessionStorage) return;
      if (window.sessionStorage.getItem('fv_org_ref')) return;
      var refUrl = new URL(document.referrer);
      var rh = (refUrl.hostname || '').toLowerCase();
      if (!rh || rh === window.location.hostname.toLowerCase() || rh.indexOf('fiscalvivienda.com') !== -1) return;
      var src = '';
      if (rh.indexOf('youtube.com') !== -1 || rh === 'youtu.be' || rh.indexOf('.youtu.be') !== -1) {
        src = 'yt_ref';
      } else if (
        (rh.indexOf('google.') !== -1 && rh.indexOf('tagassistant.') === -1) ||
        rh.indexOf('bing.com') !== -1 ||
        rh.indexOf('duckduckgo.com') !== -1 ||
        rh.indexOf('search.yahoo.com') !== -1 ||
        rh.indexOf('ecosia.org') !== -1 ||
        rh.indexOf('yandex.') !== -1
      ) {
        src = 'seo_search';
      } else if (
        rh.indexOf('chatgpt.com') !== -1 ||
        rh.indexOf('openai.com') !== -1 ||
        rh.indexOf('perplexity.ai') !== -1 ||
        rh.indexOf('claude.ai') !== -1 ||
        rh.indexOf('gemini.google.com') !== -1 ||
        rh.indexOf('copilot.microsoft.com') !== -1
      ) {
        src = 'ai_search';
      }
      if (src) {
        window.sessionStorage.setItem('fv_org_ref', src);
        pingEvent(src);
      }
    } catch (e) {}
  }

  /* 4. Instant 1-Click .ics Calendar Generator on Modelo 210 Pages (embeds exact calculated € quota) */
  function initM210InlineIcs() {
    var taxEl = document.getElementById('tax210Out');
    if (!taxEl) return;
    var links = document.querySelectorAll('a[href*="casa-calendario.html"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var inResultCard = a.parentElement && a.parentElement.querySelector('#tax210Out');
      if (!inResultCard) continue;
      a.addEventListener('click', function(ev) {
        ev.preventDefault();
        pingEvent('ics_click');
        var lg = detectLang();
        var L = I18N[lg] || I18N.es;
        var taxStr = (document.getElementById('tax210Out') || {}).textContent || '0 €';
        var baseStr = (document.getElementById('base210Out') || {}).textContent || '0 €';
        var rateStr = (document.getElementById('rate210Out') || {}).textContent || '19%';
        var ownEl = document.getElementById('ownIn');
        var ownStr = ownEl ? (ownEl.value + '%') : '100%';
        var useEl = document.getElementById('useIn');
        var isRent = useEl && useEl.value === 'rent';
        var pageUrl = 'https://fiscalvivienda.com' + window.location.pathname;
        var calUrl = 'https://fiscalvivienda.com/' + (lg === 'es' ? '' : (lg + '/')) + 'casa-calendario.html';
        var isZero = isRent && parseFloat(baseStr) === 0; // resultado cero: 1-20 enero; a ingresar: 1-20 abril
        var dtStart = isRent ? (isZero ? '20270115' : '20270414') : '20261228';
        var dtEnd = isRent ? (isZero ? '20270121' : '20270421') : '20270101';
        var deadlineTxt = isRent ? (isZero ? '20/01/2027 (Alquiler 2026, resultado cero)' : '20/04/2027 (Alquiler 2026 a ingresar; domiciliacion hasta el 15/04)') : '31/12/2026 (Renta imputada IRNR)';
        var summary = 'AEAT Modelo 210: ' + taxStr.trim() + ' — Plazo ' + (isRent ? (isZero ? '20/01' : '20/04') : '31/12');
        var desc = (
          'Cuota orientativa Modelo 210 (IRNR): ' + taxStr.trim() +
          ' | Base: ' + baseStr.trim() +
          ' | Tipo: ' + rateStr.trim() +
          ' | Titularidad: ' + ownStr +
          ' | Plazo: ' + deadlineTxt +
          '\nRecalcular o descargar PDF A4: ' + pageUrl +
          '\nGestionar varios titulares / inmuebles: ' + calUrl
        );
        var icsLines = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//FiscalVivienda//Modelo 210 Tax Reminder//ES',
          'CALSCALE:GREGORIAN',
          'METHOD:PUBLISH',
          'BEGIN:VEVENT',
          'UID:m210-' + (isRent ? (isZero ? '20270120' : '20270420') : '20261231') + '-' + Date.now() + '@fiscalvivienda.com',
          'DTSTAMP:20261208T100000Z',
          'DTSTART;VALUE=DATE:' + dtStart,
          'DTEND;VALUE=DATE:' + dtEnd,
          'SUMMARY:' + summary,
          'DESCRIPTION:' + desc,
          'URL:' + pageUrl,
          'BEGIN:VALARM',
          'TRIGGER:-P3D',
          'ACTION:DISPLAY',
          'DESCRIPTION:' + summary,
          'END:VALARM',
          'END:VEVENT',
          'END:VCALENDAR'
        ];
        var blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
        var dl = document.createElement('a');
        dl.href = URL.createObjectURL(blob);
        dl.download = isRent ? (isZero ? 'modelo-210-alquiler-20-enero.ics' : 'modelo-210-alquiler-20-abril.ics') : 'modelo-210-vivienda-31-diciembre.ics';
        document.body.appendChild(dl);
        dl.click();
        setTimeout(function() {
          URL.revokeObjectURL(dl.href);
          dl.remove();
        }, 500);
        var prevTxt = a.textContent;
        a.textContent = L.icsToast;
        setTimeout(function() { a.textContent = prevTxt; }, 4500);
      });
    }
  }

  /* 5. Sitewide Outbound Partner Slot (`cpa_click`) & WhatsApp Share (`wa_share_out`) Telemetry */
  function initOutboundClickTelemetry() {
    document.addEventListener('click', function(ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (!a) return;
      var h = (a.getAttribute('href') || '').toLowerCase();
      var rel = (a.getAttribute('rel') || '').toLowerCase();
      if (h.indexOf('t.me/importarcocheboe_bot') !== -1) {
        pingEvent('tg_bot_click');
        return;
      }
      if (h.indexOf('wa.me/') !== -1 || h.indexOf('api.whatsapp.com/') !== -1) {
        pingEvent('wa_share_out');
        return;
      }
      if (
        rel.indexOf('sponsored') !== -1 ||
        h.indexOf('kelisto.') !== -1 ||
        h.indexOf('tarifalo.') !== -1 ||
        h.indexOf('carvertical.') !== -1 ||
        h.indexOf('autodna.') !== -1 ||
        h.indexOf('abodemoney.') !== -1 ||
        h.indexOf('ownwell.') !== -1
      ) {
        pingEvent('cpa_click');
      }
    }, true);
  }

  /* 6. Direct 0 € Email Checklist Waitlist Button on Car Import Pages */
  function initCarChecklistWaitlist() {
    var tgBtn = document.getElementById('tgDeepLink');
    if (!tgBtn || !tgBtn.parentElement || document.getElementById('agyCarChecklistBtn')) return;
    var lg = detectLang();
    var labels = {
      es: '📩 Recibir Checklist BOE PDF + Alerta DGT/ZBE por Email (0 €) →',
      ca: '📩 Rebre Checklist BOE PDF + Alerta DGT/ZBE per Email (0 €) →',
      en: '📩 Email Me BOE Checklist PDF + 2027 DGT Alerts (0 €) →',
      de: '📩 BOE-Checkliste PDF + DGT-Infos per E-Mail (0 €) →',
      ru: '📩 Чек-лист BOE PDF + оповещения DGT на Email (0 €) →'
    };
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'agyCarChecklistBtn';
    btn.setAttribute('data-sku', 'car_boe_checklist_waitlist');
    btn.className = 'no-print mt-2.5 block w-full text-center bg-emerald-500 hover:bg-emerald-400 text-[#0B1220] font-extrabold text-xs uppercase tracking-wider py-3 px-4 transition';
    btn.textContent = labels[lg] || labels.es;
    btn.addEventListener('click', function(ev) {
      return window.agyOpenPdfGate(ev);
    });
    tgBtn.insertAdjacentElement('afterend', btn);
  }

  function boot() {
    trackUtmSourceSitewide();
    trackOrganicReferrer();
    initBoePicker();
    initM210InlineIcs();
    initCarChecklistWaitlist();
    initOutboundClickTelemetry();
    syncMobileStickyNumbers();
    document.addEventListener('input', syncMobileStickyNumbers);
    document.addEventListener('change', syncMobileStickyNumbers);
    document.addEventListener('click', function() { setTimeout(syncMobileStickyNumbers, 20); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
