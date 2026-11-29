
const mapPlaces={
airport:{name:"제주국제공항",ll:[33.5104,126.4913],day:0},
sunpung:{name:"순풍해장국 공항본점",ll:[33.4995,126.5165],day:0},
cypress:{name:"사이프러스 리조트",ll:[33.3655,126.7770],day:0},
food2:{name:"성읍·표선 향토음식(식당 미정)",ll:[33.4080,126.8000],day:1},
stone:{name:"제주돌문화공원",ll:[33.45137,126.65677],day:1},
starbucks:{name:"스타벅스 더제주송당파크R",ll:[33.43557,126.73137],day:1},
hanwha:{name:"한화리조트 제주",ll:[33.44899,126.63741],day:1},
season:{name:"함덕 계절식탁",ll:[33.5432,126.6695],day:2},
hamdeok:{name:"함덕해수욕장",ll:[33.5435,126.6690],day:2},
seopjikoji:{name:"섭지코지",ll:[33.4241,126.9270],day:2},
samdae:{name:"삼대해녀의집 성산본점",ll:[33.406708,126.906525],day:2},
haevichi:{name:"해비치 호텔앤드리조트",ll:[33.3245,126.8430],day:2},
pyoseon:{name:"표선해수욕장",ll:[33.3260,126.8320],day:3}
};
const routeDays=[
{color:"#c18b4c",keys:["airport","sunpung","cypress"]},
{color:"#5b8a70",keys:["food2","stone","starbucks","hanwha"]},
{color:"#5286a0",keys:["season","hamdeok","seopjikoji","samdae","haevichi"]},
{color:"#8a75a8",keys:["haevichi","pyoseon","airport"]}
];
let overallMap,dailyMap,overallLayers=[],dailyLayers=[];
function markerIcon(color,label){return L.divIcon({className:"",html:'<div style="background:'+color+';color:white;border:2px solid white;border-radius:18px;min-width:27px;height:27px;padding:3px 7px;text-align:center;font-size:12px;font-weight:900;box-shadow:0 1px 5px #0005">'+label+'</div>',iconSize:[30,30],iconAnchor:[15,15]});}
function makeMap(id){const m=L.map(id,{scrollWheelZoom:false}).setView([33.42,126.70],10);L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);return m;}
function drawRoutes(map,selectedDay){const layers=[];const chosen=selectedDay===null?routeDays:routeDays.filter((r,i)=>i===selectedDay);chosen.forEach((r)=>{const idx=routeDays.indexOf(r);const pts=r.keys.map(k=>mapPlaces[k]);pts.forEach((p,j)=>{const marker=L.marker(p.ll,{icon:markerIcon(r.color,String(idx+1)+"-"+(j+1))}).bindPopup('<b>'+p.name+'</b><br>DAY '+(p.day+1));marker.addTo(map);layers.push(marker);});const line=L.polyline(pts.map(p=>p.ll),{color:r.color,weight:5,opacity:.88,dashArray:"8 6"}).addTo(map);layers.push(line);});if(selectedDay===null){const bounds=L.latLngBounds(chosen.flatMap(r=>r.keys.map(k=>mapPlaces[k].ll)));map.fitBounds(bounds.pad(.12));}else{const r=routeDays[selectedDay];map.fitBounds(L.latLngBounds(r.keys.map(k=>mapPlaces[k].ll)).pad(.28));}return layers;}
function clearLayers(map,layers){layers.forEach(l=>map.removeLayer(l));}
function initMaps(){if(!window.L){document.getElementById("overallMap").innerHTML="지도를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 열어주세요.";document.getElementById("dailyMap").innerHTML="지도를 불러오지 못했습니다.";return;}overallMap=makeMap("overallMap");overallLayers=drawRoutes(overallMap,null);dailyMap=makeMap("dailyMap");dailyLayers=drawRoutes(dailyMap,0);setTimeout(()=>{overallMap.invalidateSize();dailyMap.invalidateSize();},250);}
function updateDailyMap(i){if(!dailyMap)return;clearLayers(dailyMap,dailyLayers);dailyLayers=drawRoutes(dailyMap,i);setTimeout(()=>dailyMap.invalidateSize(),100);}

const days=[
{date:"12월 11일 · 금요일",title:"제주 도착과 첫 저녁",stay:"사이프러스 리조트",desc:"공항 도착 후 육내장 식사부터 시작합니다.",items:[
["16:00","제주공항 도착","수하물 수령 및 렌터카 수령"],
["17:00–18:00","저녁 · 순풍해장국 공항본점","첫 식사: 고사리 육내탕 / 공항점 저녁 영업 여부 사전 확인"],
["18:00–19:00","사이프러스 리조트 이동","체크인 및 휴식"],
["19:00 이후","숙소 휴식","첫날은 별도 관광 없이 여유롭게"]],map:"https://www.google.com/maps/dir/?api=1&origin=Jeju+International+Airport&destination=순풍해장국+공항본점&travelmode=driving"},
{date:"12월 12일 · 토요일",title:"돌문화공원과 송당 카페",stay:"한화리조트 제주",desc:"제주 돌문화와 자연을 즐기고 송당에서 커피 타임.",items:[
["10:00–11:00","아점 · 성읍/표선 인근 향토음식","고기국수·몸국 등 제주 향토음식 후보"],
["12:00–13:30","관광 ① · 제주돌문화공원","돌문화와 설문대할망 신화, 야외 산책"],
["14:00–15:30","관광 ② · 스타벅스 더제주송당파크R","건축 공간과 커피·디저트"],
["15:30–16:30","한화리조트 이동 및 체크인","숙소에서 휴식"],
["18:00–19:30","저녁 · 한화리조트 또는 인근 식당","당일 운영 식당 확인 후 선택"]],map:"https://www.google.com/maps/dir/?api=1&origin=제주돌문화공원&destination=한화리조트+제주&waypoints=스타벅스+더제주송당파크R&travelmode=driving"},
{date:"12월 13일 · 일요일",title:"함덕 바다와 성산 해녀 음식",stay:"해비치 호텔앤드리조트",desc:"해안 풍경 두 곳을 둘러보고 해녀 음식으로 저녁.",items:[
["10:30–11:30","아점 · 함덕 계절식탁","갈치요리 등 메뉴 확인"],
["11:30–12:30","관광 ① · 함덕해수욕장","바닷가 산책과 사진 촬영"],
["13:30–14:30","관광 ② · 섭지코지","해안 절경과 등대 주변 산책"],
["15:00–16:30","표선 방향 이동 및 휴식","교통 상황에 따라 시간 조정"],
["17:00–18:30","저녁 · 삼대해녀의집","해산물 모둠·전복죽 등 / 저녁 영업 여부 확인"],
["18:30 이후","해비치 이동 및 체크인","호텔 휴식"]],map:"https://www.google.com/maps/dir/?api=1&origin=함덕+계절식탁&destination=해비치+호텔앤드리조트&waypoints=함덕해수욕장%7C섭지코지%7C삼대해녀의집&travelmode=driving"},
{date:"12월 14일 · 월요일",title:"표선의 아침과 귀국",stay:"13:00 제주 출발",desc:"호텔 조식 후 가까운 바다를 산책하고 공항으로 이동.",items:[
["07:30–08:30","아침 · 해비치 호텔 조식","조식 미이용 시 간단한 식사로 대체"],
["08:30–09:15","관광 ① · 표선해수욕장","마지막 제주 바다 산책"],
["09:15–10:00","호텔 복귀 및 체크아웃","짐과 소지품 확인"],
["10:00–11:30","제주공항 이동 및 렌터카 반납","교통·반납 절차 고려해 여유 있게"],
["11:30–12:30","공항 수속","탑승 준비"],
["13:00","제주 출발","여행 종료"]],map:"https://www.google.com/maps/dir/?api=1&origin=해비치+호텔앤드리조트&destination=제주국제공항&waypoints=표선해수욕장&travelmode=driving"}
];

let activeDay=0;
function loadSavedDays(){try{const saved=JSON.parse(localStorage.getItem("jejuTripDays2026")||"null");if(Array.isArray(saved)&&saved.length===days.length){saved.forEach((d,i)=>{days[i]={...days[i],...d};});}}catch(e){}}
function saveDays(){try{localStorage.setItem("jejuTripDays2026",JSON.stringify(days));return true;}catch(e){alert("이 브라우저에 저장하지 못했습니다.");return false;}}
function editorMarkup(i){const d=days[i];return '<section class="panel editor"><div class="dayhead"><div><h3 style="margin:0">✏️ '+(i+1)+'일차 일정 편집</h3><div class="sub">내용을 바꾸고 저장하면 이 휴대폰의 일정 화면에 바로 반영됩니다.</div></div></div><label>날짜</label><input id="editDate" value="'+escapeHtml(d.date)+'"><label>일정 제목</label><input id="editTitle" value="'+escapeHtml(d.title)+'"><label>숙소</label><input id="editStay" value="'+escapeHtml(d.stay)+'"><label>설명</label><textarea id="editDesc" rows="2">'+escapeHtml(d.desc)+'</textarea><label>시간별 일정 (한 줄에 하나씩, 시간 | 장소·활동 | 설명)</label><textarea id="editItems" rows="7">'+d.items.map(x=>x.map(escapeText).join(" | ")).join("\n")+'</textarea><div class="actions"><button class="btn primary" id="saveDay">변경 내용 저장</button><button class="btn" id="resetDay">원래 일정으로 복원</button></div><p class="maphint">저장 내용은 현재 휴대폰의 크롬에 보관됩니다. 다른 사람의 휴대폰에도 자동 동기화하려면 별도 온라인 데이터 저장소 연결이 필요합니다.</p></section>'}
function escapeText(v){return String(v).replace(/\\n/g," ").replace(/\\|/g,"/");}
function escapeHtml(v){return String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function wireEditor(i){document.getElementById("saveDay").addEventListener("click",()=>{const lines=document.getElementById("editItems").value.split("\n").map(x=>x.trim()).filter(Boolean);const items=lines.map(line=>{const p=line.split("|").map(x=>x.trim());return [p[0]||"",p[1]||"",p.slice(2).join(" | ")||""];});if(!items.length){alert("시간별 일정을 한 줄 이상 입력해 주세요.");return;}days[i]={...days[i],date:document.getElementById("editDate").value,title:document.getElementById("editTitle").value,stay:document.getElementById("editStay").value,desc:document.getElementById("editDesc").value,items};if(saveDays()){render(i);alert("일정이 저장되고 화면에 반영됐습니다.");}});document.getElementById("resetDay").addEventListener("click",()=>{if(confirm("이 날짜의 변경 내용을 원래 일정으로 되돌릴까요?")){localStorage.removeItem("jejuTripDays2026");location.reload();}});}
loadSavedDays();
function render(i){const d=days[i];updateDailyMap(i);document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"));document.querySelectorAll("[data-day]").forEach(b=>{if(Number(b.dataset.day)===i)b.classList.add("active")});document.getElementById("daycontent").innerHTML='<section class="panel"><div class="dayhead"><div><div class="eyebrow" style="color:#9a825c">DAY 0'+(i+1)+'</div><h2>'+d.date+'</h2><div class="sub">'+d.title+'</div></div><span class="stay">'+d.stay+'</span></div><p class="sub" style="margin-top:14px">'+d.desc+'</p><div class="timeline">'+d.items.map(x=>'<div class="item"><div class="time">'+x[0]+'</div><div class="event"><strong>'+x[1]+'</strong><p>'+x[2]+'</p></div></div>').join('')+'</div><a class="maplink" href="'+d.map+'" target="_blank" rel="noopener"><b>📍 오늘의 이동 경로를 지도에서 보기</b><span>Google 지도에서 경로와 예상 소요시간 확인 ↗</span></a></section>'+editorMarkup(i));wireEditor(i);}
function renderAll(){
document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"));
document.getElementById("allDays").classList.add("active");
document.getElementById("daycontent").innerHTML=days.map((d,i)=>'<section class="panel"><div class="dayhead"><div><div class="eyebrow" style="color:#9a825c">DAY 0'+(i+1)+'</div><h2>'+d.date+'</h2><div class="sub">'+d.title+'</div></div><span class="stay">'+d.stay+'</span></div><p class="sub" style="margin-top:12px">'+d.desc+'</p><div class="timeline">'+d.items.map(x=>'<div class="item"><div class="time">'+x[0]+'</div><div class="event"><strong>'+x[1]+'</strong><p>'+x[2]+'</p></div></div>').join('')+'</div><a class="maplink" href="'+d.map+'" target="_blank" rel="noopener"><b>📍 DAY 0'+(i+1)+' 이동 경로 지도</b><span>이 날짜의 장소와 운전 경로만 지도에서 확인 ↗</span></a></section>').join('');
}
document.querySelectorAll("[data-day]").forEach(b=>b.addEventListener("click",()=>render(Number(b.dataset.day))));
function showView(name){document.querySelectorAll(".view-section").forEach(s=>s.hidden=s.id!=="view-"+name);document.querySelectorAll(".mainnav-btn").forEach(b=>b.classList.toggle("active",b.dataset.view===name));setTimeout(()=>{if(name==="overall"&&overallMap)overallMap.invalidateSize();if(name==="daily"&&dailyMap)dailyMap.invalidateSize();},120);}
document.querySelectorAll(".mainnav-btn").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
const destinationSelect=document.getElementById("destinationSelect");
const currentRouteLink=document.getElementById("currentRouteLink");
function updateCurrentRoute(){const d=encodeURIComponent(destinationSelect.value);currentRouteLink.href="https://www.google.com/maps/dir/?api=1&origin=My+Location&destination="+d+"&travelmode=driving";}
destinationSelect.addEventListener("change",updateCurrentRoute);
updateCurrentRoute();
showView("overall");initMaps();render(0);
document.getElementById("share").addEventListener("click",async()=>{const data={title:"제주 겨울 여행 일정",text:"2026년 12월 11~14일 제주 3박 4일 여행 일정과 날짜별 지도입니다.",url:location.href};if(navigator.share){try{await navigator.share(data)}catch(e){}}else{await navigator.clipboard.writeText(location.href);alert("링크를 복사했습니다.")}});
document.getElementById("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href);alert("여행 앱 링크를 복사했습니다. 카카오톡에 붙여넣어 공유하세요.")}catch(e){prompt("아래 링크를 복사하세요",location.href)}});
