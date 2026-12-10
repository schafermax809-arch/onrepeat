export const periods = {short_term:{label:'4 Wochen',days:28},medium_term:{label:'6 Monate',days:182},long_term:{label:'12 Monate',days:365},all:{label:'Gesamt',days:Infinity}};
export const demoCatalog = [
 ['BIRDS OF A FEATHER','Billie Eilish','HIT ME HARD AND SOFT'],['End of Beginning','Djo','DECIDE'],['Die With A Smile','Lady Gaga, Bruno Mars','Die With A Smile'],['Nights','Frank Ocean','Blonde'],['The Less I Know The Better','Tame Impala','Currents'],['After Hours','The Weeknd','After Hours'],['CHIHIRO','Billie Eilish','HIT ME HARD AND SOFT'],['Ivy','Frank Ocean','Blonde'],['Let It Happen','Tame Impala','Currents'],['bad idea right?','Olivia Rodrigo','GUTS'],['Starboy','The Weeknd','Starboy'],['LUNCH','Billie Eilish','HIT ME HARD AND SOFT'],['Snooze','SZA','SOS'],['Good Days','SZA','SOS'],['Somebody Else','The 1975','I like it when you sleep'],['505','Arctic Monkeys','Favourite Worst Nightmare'],['Not Strong Enough','boygenius','the record'],['One More Time','Daft Punk','Discovery'],['Pink + White','Frank Ocean','Blonde'],['Midnight City','M83','Hurry Up, We’re Dreaming']
];
export function makeDemo(now=Date.now()){
 let seed=62519;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const rows=[];
 const anchor=new Date(now);anchor.setHours(0,0,0,0);
 for(let d=0;d<410;d++){const n=14+Math.floor(rand()*45);for(let j=0;j<n;j++){const k=Math.floor(Math.pow(rand(),1.7)*demoCatalog.length);const [title,artist,album]=demoCatalog[k];const date=new Date(anchor);date.setDate(date.getDate()-d);date.setHours(7+Math.floor(rand()*17),Math.floor(rand()*60),Math.floor(rand()*60));if(+date>now)continue;const ms=Math.round((rand()<.09?10+rand()*19:140+rand()*170)*1000);rows.push({t:+date,title,artist,album,ms,uri:'',art:'',palette:k%6});}}
 return rows.sort((a,b)=>b.t-a.t);
}
export function normalizeRows(raw){
 if(!Array.isArray(raw))throw new Error('Die Datei muss eine Liste von Spotify-Hörereignissen enthalten. Bitte die JSON-Dateien aus dem Spotify-Export auswählen.');
 const rows=[];let ignored=0;
 for(const r of raw){if(!r||typeof r!=='object'){ignored++;continue;}
 const title=r.master_metadata_track_name??r.trackName;const artist=r.master_metadata_album_artist_name??r.artistName;const ms=Number(r.ms_played??r.msPlayed);let date=r.ts??r.endTime;
 if(typeof date==='string'&&/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(date))date=date.replace(' ','T')+':00Z';
 const t=Date.parse(date);if(typeof title!=='string'||!title.trim()||typeof artist!=='string'||!artist.trim()||!Number.isFinite(t)||!Number.isFinite(ms)||ms<0||ms>86400000){ignored++;continue;}
 rows.push({t,title:title.trim(),artist:artist.trim(),album:typeof r.master_metadata_album_album_name==='string'?r.master_metadata_album_album_name:'',ms,uri:/^spotify:track:[A-Za-z0-9]+$/.test(r.spotify_track_uri||'')?r.spotify_track_uri:'',art:'',palette:hash(artist)%6});
 }return {rows,ignored};
}
export function hash(str){let n=0;for(let i=0;i<str.length;i++)n=(n*31+str.charCodeAt(i))>>>0;return n;}
export function deduplicate(rows){const seen=new Set();return rows.filter(r=>{const key=JSON.stringify([r.t,r.title,r.artist,r.ms]);if(seen.has(key))return false;seen.add(key);return true;}).sort((a,b)=>b.t-a.t);}
export function inPeriod(rows,period,now=Date.now()) {const since=now-periods[period].days*86400000;return rows.filter(r=>r.t>=since&&r.t<=now);}
export function summarize(rows){
 const tracks=new Map(),artists=new Map();let ms=0,streams=0;
 for(const r of rows){ms+=r.ms;if(r.ms<30000)continue;streams++;const key=JSON.stringify([r.title,r.artist]);if(!tracks.has(key))tracks.set(key,{...r,count:0,ms:0});let track=tracks.get(key);track.count++;track.ms+=r.ms;
 if(!artists.has(r.artist))artists.set(r.artist,{name:r.artist,count:0,ms:0,palette:r.palette,art:r.art||'',uri:''});let artist=artists.get(r.artist);artist.count++;artist.ms+=r.ms;}
 return {ms,streams,tracks:[...tracks.values()].sort((a,b)=>b.count-a.count||b.ms-a.ms),artists:[...artists.values()].sort((a,b)=>b.count-a.count||b.ms-a.ms)};
}
export function dayBins(rows,now=Date.now(),days=28){const bins=[];const date=new Date(now);date.setHours(0,0,0,0);date.setDate(date.getDate()-days+1);for(let i=0;i<days;i++){const start=+date;date.setDate(date.getDate()+1);bins.push({start,end:+date,ms:0});}for(const r of rows){const i=bins.findIndex(b=>r.t>=b.start&&r.t<b.end);if(i>=0)bins[i].ms+=r.ms;}return bins;}
export function trackUrl(track){return /^spotify:track:[A-Za-z0-9]+$/.test(track.uri||'')?'https://open.spotify.com/track/'+track.uri.split(':')[2]:'https://open.spotify.com/search/'+encodeURIComponent((track.title||track.name)+' '+(track.artist||''));}
export function escapeHTML(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
