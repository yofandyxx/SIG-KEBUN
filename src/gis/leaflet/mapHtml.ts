export const leafletHtml = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/><style>html,body,#map{height:100%;margin:0} .leaflet-popup-content{font:14px Arial}</style></head><body><div id="map"></div><script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script><script>
const map=L.map('map').setView([0.5071,101.4478],11);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
let layer=L.layerGroup().addTo(map);let draft=[];let draftLayer=L.layerGroup().addTo(map);
function send(type,payload){window.ReactNativeWebView.postMessage(JSON.stringify({type,payload}));}
map.on('click',e=>{send('MAP_TAP',{latitude:e.latlng.lat,longitude:e.latlng.lng});});
function receive(event){let msg;try{msg=JSON.parse(event.data)}catch(e){return}if(!msg||typeof msg.type!=='string')return;
if(msg.type==='SET_PLANTATIONS'){layer.clearLayers();(msg.payload||[]).forEach(p=>{if(p.latitude==null||p.longitude==null)return;L.marker([p.latitude,p.longitude]).bindPopup('<b>'+String(p.name).replace(/[<>]/g,'')+'</b><br>'+String(p.code).replace(/[<>]/g,'')).addTo(layer);if(p.polygon_geojson){try{const g=JSON.parse(p.polygon_geojson);L.geoJSON(g,{style:{color:p.crop_color||'#087A55',weight:3,fillOpacity:.18}}).addTo(layer)}catch(e){}}});}
if(msg.type==='CENTER'){map.setView([msg.payload.latitude,msg.payload.longitude],16);}
if(msg.type==='DRAFT_ADD'){const p=msg.payload;draft.push([p.longitude,p.latitude]);drawDraft();}
if(msg.type==='DRAFT_UNDO'){draft.pop();drawDraft();}
if(msg.type==='DRAFT_RESET'){draft=[];drawDraft();}
}
function drawDraft(){draftLayer.clearLayers();draft.forEach(c=>L.circleMarker([c[1],c[0]],{radius:5,color:'#d97706'}).addTo(draftLayer));if(draft.length>1)L.polyline(draft.map(c=>[c[1],c[0]]),{color:'#d97706'}).addTo(draftLayer);if(draft.length>=3)L.polygon(draft.map(c=>[c[1],c[0]]),{color:'#d97706',fillOpacity:.12}).addTo(draftLayer);}
document.addEventListener('message',receive);window.addEventListener('message',receive);
</script></body></html>`;
