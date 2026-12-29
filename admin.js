const seed=JSON.parse(localStorage.getItem('rahala_sennar_trips')||'null')||[
{id:'1',name:'أهرامات مروي',country:'نهر النيل',type:'history',tag:'حضارة كوش',days:'رحلة يومية',desc:'أهرامات مروي والرمال الذهبية.',img:'https://www.travellocal.com/_next/image?q=75&url=https%3A%2F%2Fresources.travellocal.com%2Fwp%2Fuploads%2F2023%2F11%2F13110329%2FSudan-Hero-Image-scaled.jpg&w=3840'},
{id:'2',name:'سواكن القديمة',country:'البحر الأحمر',type:'history',tag:'تراث سوداني',days:'حسب البرنامج',desc:'مباني مرجانية بطابع معماري مميز.',img:'https://luhanhvietnam.com.vn/du-lich/vnt_upload/news/09_2022/phong-cach-kien-truc-bien-do-o-thanh-pho-Suakin-Sudan-min.jpg'},
{id:'3',name:'النيل وقت الغروب',country:'السودان',type:'nature',tag:'طبيعة وهدوء',days:'رحلة قصيرة',desc:'مناظر النيل والنخيل.',img:'https://cdn.hikb.at/pr/img/countries/sudan.jpg'}
];
let trips=seed;const req=()=>JSON.parse(localStorage.getItem('rahala_sennar_requests')||'[]');const $=s=>document.querySelector(s);
function save(){localStorage.setItem('rahala_sennar_trips',JSON.stringify(trips))}
function render(){$('#tripList').innerHTML=trips.map(t=>`<article><img src="${t.img}"><span><b>${t.name}</b><br>${t.country}</span><button data-edit="${t.id}">تعديل</button><button data-del="${t.id}">حذف</button></article>`).join('');$('#nTrips').textContent=trips.length;$('#nReq').textContent=req().length;document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>edit(b.dataset.edit));document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(confirm('متأكد داير تحذف الوجهة دي؟')){trips=trips.filter(t=>t.id!==b.dataset.del);save();render()}})}
function edit(id){const t=trips.find(x=>x.id===id);Object.keys(t).forEach(k=>{if($('#editor').elements[k])$('#editor').elements[k].value=t[k]});$('#editor').hidden=false}
$('#add').onclick=()=>{$('#editor').reset();$('#editor').elements.id.value='';$('#editor').hidden=false};
$('#cancel').onclick=()=>$('#editor').hidden=true;
$('#editor').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));if(d.id)trips=trips.map(t=>t.id===d.id?d:t);else{d.id=String(Date.now());trips.push(d)}save();render();e.target.hidden=true};
function show(v){document.querySelectorAll('.view').forEach(x=>x.hidden=x.id!==v);$('#title').textContent=v==='home'?'نظرة عامة':v==='trips'?'إدارة الوجهات':'طلبات العملاء';if(v==='requests'){const a=req();$('#requestList').innerHTML=a.length?'<table><tr><th>الوجهة</th><th>التاريخ</th><th>المسافرين</th><th>رقم التواصل</th></tr>'+a.map(r=>`<tr><td>${r.destination}</td><td>${r.date}</td><td>${r.people}</td><td>${r.phone}</td></tr>`).join('')+'</table>':'ما في طلبات محفوظة في المتصفح ده لحدي هسي.'}}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>show(b.dataset.view));render();
