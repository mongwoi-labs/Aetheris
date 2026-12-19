// Named public city reference points. Coordinates rounded for weather lookup, not private positions.
// GeoNames CC BY 4.0: https://www.geonames.org/ ; regional examples are editorial selections.
import {localPlaces,coordinatePlace} from './locations.js';
import {cities,validPlace,rounded} from './weather.js';
const norm=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s+/g,' ');
const entries={
siberia:[['Novosibirsk','Novosibirsk Oblast, Russia',55.041,82.934],['Yakutsk','Sakha Republic, Russia',62.034,129.733],['Krasnoyarsk','Krasnoyarsk Krai, Russia',56.010,92.792]],
alaska:[['Anchorage','Alaska, United States',61.218,-149.900],['Fairbanks','Alaska, United States',64.838,-147.716],['Juneau','Alaska, United States',58.302,-134.420]],
sahara:[['Tamanrasset','Algeria',22.785,5.523],['Djanet','Algeria',24.555,9.485],['Sabha','Libya',27.037,14.429]],
bangladesh:[['Dhaka','Bangladesh',23.710,90.407],['Chattogram','Bangladesh',22.339,91.832],['Sylhet','Bangladesh',24.900,91.872]],
japan:[['Tokyo','Japan',35.689,139.692],['Sapporo','Hokkaido, Japan',43.064,141.347],['Osaka','Japan',34.694,135.502]],
'russia':[['Moscow','Russia',55.752,37.618],['Novosibirsk','Russia',55.041,82.934],['Vladivostok','Russia',43.106,131.874]],
'united states':[['Washington, DC','United States',38.895,-77.036],['New York','United States',40.714,-74.006],['Los Angeles','United States',34.052,-118.244]],
'united kingdom':[['London','England, United Kingdom',51.509,-.126],['Edinburgh','Scotland, United Kingdom',55.952,-3.196],['Cardiff','Wales, United Kingdom',51.480,-3.180]],
'australia':[['Canberra','Australia',-35.283,149.128],['Sydney','Australia',-33.868,151.207],['Perth','Australia',-31.952,115.861]],
'india':[['New Delhi','India',28.614,77.209],['Mumbai','India',19.076,72.878],['Kolkata','India',22.572,88.364]],
'canada':[['Ottawa','Canada',45.411,-75.698],['Vancouver','Canada',49.250,-123.120],['Toronto','Canada',43.700,-79.416]],
'antarctica':[['McMurdo Station','Ross Island, Antarctica',-77.846,166.668],['Amundsen–Scott South Pole Station','Antarctica',-90,0]],
'amazon rainforest':[['Manaus','Amazonas, Brazil',-3.102,-60.025],['Iquitos','Loreto, Peru',-3.749,-73.253]],
'khagrachhari':[['Khagrachhari','Chattogram Division, Bangladesh',23.108,91.970],['Manikchhari','Khagrachhari District, Bangladesh',22.84733,91.83714]]
};
const aliases={'siberia russia':'siberia','siberian region':'siberia','siberian':'siberia','siberia, russia':'siberia','alaska usa':'alaska','alaska, usa':'alaska','sahara desert':'sahara','the sahara':'sahara','usa':'united states','us':'united states','uk':'united kingdom','great britain':'united kingdom','khagrachari':'khagrachhari','khagrachhari district':'khagrachhari','খাগড়াছড়ি':'khagrachhari'};
const regionNames={siberia:'Siberia',alaska:'Alaska',sahara:'Sahara Desert',bangladesh:'Bangladesh',japan:'Japan',russia:'Russia','united states':'United States','united kingdom':'United Kingdom',australia:'Australia',india:'India',canada:'Canada',antarctica:'Antarctica','amazon rainforest':'Amazon rainforest',khagrachhari:'Khagrachhari District'};
export function regionalPlaces(q){const k=aliases[norm(q)]||norm(q);if(!Object.hasOwn(entries,k))return [];return entries[k].map(([name,region,latitude,longitude])=>({name,region,latitude,longitude,source:'representative',matchedRegion:regionNames[k]}));}
export function describePlace(p){if(p.source==='representative')return 'Representative location for '+p.matchedRegion+' · not a regional average';if(p.source==='area')return 'Reference point for this area · not a regional average';if(p.source==='manual')return 'Selected coordinates';if(p.source==='town')return 'Town reference point';return 'Weather for this location';}
export const placeKey=p=>Math.round(p.latitude*1000)+':'+Math.round(p.longitude*1000);
export function recentPlaces(list,p){if(!validPlace(p)||p.source==='network')return Array.isArray(list)?list.filter(validPlace).slice(0,8):[];return [rounded(p),...(Array.isArray(list)?list:[]).filter(x=>validPlace(x)&&placeKey(x)!==placeKey(p)&&x.source!=='network')].slice(0,8);}
function merge(a,b){const out=[];for(const p of [...a,...b])if(validPlace(p)&&!out.some(x=>norm(x.name)===norm(p.name)&&Math.abs(x.latitude-p.latitude)<.035&&Math.abs(x.longitude-p.longitude)<.035))out.push(p);return out.slice(0,12);}
export function instantResults(q){const coord=coordinatePlace(q);if(coord)return [coord];return merge(localPlaces(q),regionalPlaces(q));}
export async function searchWorld(query,signal,lookup=cities){const q=String(query||'').trim();if(q.length<2||q.length>100)return {places:[],unavailable:false};const coord=coordinatePlace(q);if(coord)return {places:[coord],unavailable:false};const curated=regionalPlaces(q);if(curated.length)return {places:curated,unavailable:false};const local=localPlaces(q);try{let remote=await lookup(q,signal);if(!remote.length&&q.includes(',')){const [first,...rest]=q.split(',').map(s=>s.trim());const tail=norm(rest.join(' '));if(first.length>=2&&tail){remote=(await lookup(first,signal)).filter(p=>norm(p.region).includes(tail)||norm(p.country).includes(tail));}}return {places:merge(local,remote),unavailable:false};}catch(e){if(signal?.aborted)throw e;return {places:local,unavailable:true};}}
