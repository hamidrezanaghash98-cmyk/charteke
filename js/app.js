(function(){
const MZ=4.3318;
let S={cust:[],inv:[],tr:[],arch:[],seq:{b:1000,s:1000},unit:"r",pmode:"p",g18:0,mz:0,usd:0,coin:0,upd:"",src:"",open:{k:"",p:0}};
const $=i=>document.getElementById(i);
const load=()=>{try{const r=localStorage.getItem("charteke")||localStorage.getItem("goldshop");if(r){const d=JSON.parse(r);S=Object.assign(S,d);S.cust=d.cust||[];S.inv=d.inv||[];S.tr=d.tr||[];S.open=d.open||{k:"",p:0}}}catch(e){}S.unit="r"};
const save=()=>{try{localStorage.setItem("charteke",JSON.stringify(S))}catch(e){}if(READY){clearTimeout(window._ft);window._ft=setTimeout(flush,700)}};
const num=v=>{v=String(v||"").replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[,٬]/g,"").replace("٫",".");const n=parseFloat(v);return isNaN(n)?0:n};
const f=(n,d)=>Number(n).toLocaleString("fa-IR",{maximumFractionDigits:d==null?0:d});
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const pd2=s=>String(s).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const jf=dt=>{const p=new Intl.DateTimeFormat("fa-IR-u-nu-latn",{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(dt);const g=t=>p.find(x=>x.type===t).value;return g("year")+"/"+g("month")+"/"+g("day")};
const jn=s=>{s=String(s||"").replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));const m=s.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/);if(!m)return"";const mo=+m[2],dd=+m[3];if(mo<1||mo>12||dd<1||dd>31)return"";return m[1]+"/"+String(mo).padStart(2,"0")+"/"+String(dd).padStart(2,"0")};
const today=()=>pd2(jf(new Date()));
const key=()=>jf(new Date());
const K=()=>S.unit==="r"?10:1,U=()=>S.unit==="r"?"ریال":"تومان",D=x=>x*K();
const grp=el=>{let v=el.value.replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/٫/g,".").replace(/[^\d.]/g,"");const i=v.indexOf(".");let ip=i<0?v:v.slice(0,i);const dp=i<0?null:v.slice(i+1).replace(/\./g,"");ip=ip.replace(/\B(?=(\d{3})+(?!\d))/g,",");el.value=dp===null?ip:ip+"."+dp};
const chk=()=>{const k=key();if(S.open.k!==k)S.open={k:k,p:S.g18};else if(!S.open.p&&S.g18)S.open.p=S.g18};
const applyUnit=()=>{document.querySelectorAll(".un").forEach(e=>e.textContent=U())};

/* ticker */
const tick=()=>{[["pg","g18"],["pm","mz"],["pu","usd"],["pc","coin"]].forEach(a=>{$(a[0]).value=S[a[1]]?fmt(D(S[a[1]])):""});$("tmsg").textContent=S.upd?("آخرین به‌روزرسانی: "+S.upd+(S.src?" · "+S.src:"")):"قیمت‌ها را بنویس یا دکمه‌ی قیمت لحظه‌ای را بزن. اگر مظنه بنویسی، گرم ۱۸ خودکار حساب می‌شود."};
["pg","pm","pu","pc"].forEach(i=>$(i).addEventListener("input",function(){grp(this);const v=num(this.value)/K();
if(i==="pg"){S.g18=v;S.mz=v*MZ;$("pm").value=v?fmt(D(S.mz)):""}
else if(i==="pm"){S.mz=v;S.g18=v/MZ;$("pg").value=v?fmt(D(S.g18)):""}
else if(i==="pu")S.usd=v;else S.coin=v;
chk();save();recalc()}));
$("upd").onclick=async function(){
const m=$("tmsg");m.textContent="در حال گرفتن قیمت...";
try{const sm=await claude.use("sample");if(!sm){m.textContent="به‌روزرسانی خودکار اینجا در دسترس نیست؛ قیمت‌ها را دستی بنویس.";return}
let lim=null;try{lim=await sm.limits()}catch(e){}
const r=await sm.json("Search the web for TODAY's Iranian gold market prices in Toman: price of 1 gram of 18k gold (طلای ۱۸ عیار), the mazaneh (مظنه, price of one mesqal of 17k gold), US dollar free-market rate, and Emami gold coin (سکه امامی). Reply with ONLY JSON like {\"g18\":number|null,\"mz\":number|null,\"usd\":number|null,\"coin\":number|null,\"src\":\"site name\"}. All numbers in Toman as plain integers. Use null if you could not find a value.",{webSearch:!!(lim&&lim.webSearch)});
if(!r){m.textContent="قیمتی پیدا نشد؛ دستی بنویس.";return}
if(r.g18>0)S.g18=r.g18;if(r.mz>0)S.mz=r.mz;if(r.usd>0)S.usd=r.usd;if(r.coin>0)S.coin=r.coin;
if(r.g18>0&&!(r.mz>0))S.mz=S.g18*MZ;if(r.mz>0&&!(r.g18>0))S.g18=S.mz/MZ;
S.upd=today()+" "+new Date().toLocaleTimeString("fa-IR",{hour:"2-digit",minute:"2-digit"});S.src=r.src?String(r.src).slice(0,40):"";
chk();save();tick();recalc();
}catch(e){m.textContent="گرفتن قیمت ممکن نشد؛ قیمت‌ها را دستی بنویس."}};

/* images */
const LOGO=document.querySelector("link[rel=apple-touch-icon]").href;$("lg").src=LOGO;
const _idb=()=>window._cdb||(window._cdb=new Promise((res,rej)=>{const r=indexedDB.open("charteke",1);r.onupgradeneeded=()=>r.result.createObjectStore("im");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
const idbPut=async(k,v)=>{try{const d=await _idb();await new Promise((res,rej)=>{const t=d.transaction("im","readwrite");t.objectStore("im").put(v,k);t.oncomplete=res;t.onerror=rej})}catch(e){}};
const idbGet=async k=>{try{const d=await _idb();return await new Promise((res,rej)=>{const q=d.transaction("im").objectStore("im").get(k);q.onsuccess=()=>res(q.result||null);q.onerror=rej})}catch(e){return null}};
const d2b=d=>{const p=d.split(","),m=/:(.*?);/.exec(p[0])[1],bin=atob(p[1]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:m})};
const isA=k=>/^[0-9a-f]{32}$/.test(k||"");
const imPut=async v=>{if(!v)return null;if(ASSETS){try{return(await ASSETS.upload(d2b(v))).id}catch(e){}}const k=id();await idbPut(k,v);return k};
const imSrc=async k=>isA(k)?"/_blob/"+k:await idbGet(k);
const hydrate=root=>root.querySelectorAll("img[data-im]").forEach(async e=>{const v=await imSrc(e.dataset.im);if(v)e.src=v});
const imDel=async ids=>{for(const k of ids||[]){if(isA(k)&&ASSETS){try{await ASSETS.delete(k)}catch(e){}}}};
const shrink=(file,max,q)=>new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",q))};im.onerror=()=>res(null);im.src=r.result};r.onerror=()=>res(null);r.readAsDataURL(file)});
let IV=null;
$("iimg").addEventListener("change",async function(){IV=this.files[0]?await shrink(this.files[0],480,.6):null;const im=$("iimp");if(IV){im.src=IV;im.classList.remove("hid")}else im.classList.add("hid")});
const norm=()=>{S.seq=S.seq||{b:1000,s:1000};S.tr.forEach(x=>{if(/^\d{4}-\d\d-\d\d$/.test(x.k))x.k=jf(new Date(x.k));if(!x.items)x.items=[{n:x.n||"-",w:x.w||0,a:x.a||18,tot:x.tot}];if(!x.no)x.no=(x.t==="s"?"ف-":"خ-")+(++S.seq[x.t])})};

/* persistence */
let DBR=null,UID=null,READY=false,FL=false,FR=false,ASSETS=null,LASTJ={};
const cols=["cust","inv","tr","arch"];
const PP=c=>"data/users/"+UID+"/lists/"+c;
const metaObj=()=>({seq:S.seq,unit:S.unit,pmode:S.pmode,g18:S.g18,mz:S.mz,usd:S.usd,coin:S.coin,upd:S.upd,src:S.src,open:S.open});
const dbs=t=>{const e=$("dbs");if(e)e.textContent=t};
const markLast=()=>{LASTJ={};LASTJ["meta/main"]=JSON.stringify(metaObj());cols.forEach(c=>S[c].forEach(x=>{if(x&&x.id)LASTJ[c+"/"+x.id]=JSON.stringify(x)}))};
const flush=async()=>{if(!READY)return;if(FL){FR=true;return}FL=true;
try{const mj=JSON.stringify(metaObj());if(LASTJ["meta/main"]!==mj){await DBR.doc(PP("meta")+"/main").set(JSON.parse(mj));LASTJ["meta/main"]=mj}
for(const c of cols){const cur={};S[c].forEach(x=>{if(x&&x.id)cur[x.id]=JSON.stringify(x)});
for(const k in cur){if(LASTJ[c+"/"+k]!==cur[k]){await DBR.doc(PP(c)+"/"+k).set(JSON.parse(cur[k]));LASTJ[c+"/"+k]=cur[k]}}
for(const k of Object.keys(LASTJ)){if(k.indexOf(c+"/")===0&&!(k.slice(c.length+1) in cur)){await DBR.doc(PP(c)+"/"+k.slice(c.length+1)).delete();delete LASTJ[k]}}}
dbs("☁️ ذخیره‌ی دائمی فعال است؛ اطلاعات و عکس‌ها پاک نمی‌شوند.")}
catch(e){dbs("⚠️ ذخیره‌ی دائمی با خطا روبه‌رو شد ("+(e&&e.code?e.code:"?")+"). اطلاعات فعلاً روی همین مرورگر است.")}
FL=false;if(FR){FR=false;flush()}};
const cp=o=>JSON.parse(JSON.stringify(o));
const applyRemote=(m,rest)=>{const md=m.docs.find(d=>d.id==="main");if(md){const d=cp(md.data());["seq","unit","pmode","g18","mz","usd","coin","upd","src","open"].forEach(k=>{if(d[k]!==undefined)S[k]=d[k]})}
cols.forEach((c,i)=>{S[c]=rest[i].docs.map(d=>cp(d.data())).filter(x=>x&&x.id).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0)});S.unit="r"};
const reAll=()=>{tick();buildForms();renderC();renderI();renderP();renderA();names();lists();mcalc();$("idt").value=key()};
const initDb=async()=>{if(typeof claude==="undefined"){dbs("⚠️ ذخیره‌ی دائمی در این محیط نیست؛ اطلاعات فقط روی همین مرورگر می‌ماند.");return}
dbs("در حال اتصال به ذخیره‌ی دائمی...");
try{await Promise.race([(async()=>{
const [db,user,as]=await Promise.all([claude.use("db"),claude.use("user"),claude.use("assets")]);ASSETS=as||null;
if(!db||!user)throw{code:"unavailable"};UID=await user.id();if(!UID)throw{code:"no_user"};DBR=db;
const qs=await Promise.all(["meta",...cols].map(c=>DBR.collection(PP(c)).get()));
const any=qs.some(q=>q.size>0),fc=qs.some(q=>q.metadata&&q.metadata.fromCache);
if(!any&&fc)throw{code:"cache"};
if(any){applyRemote(qs[0],qs.slice(1));markLast();norm();chk();reAll()}
READY=true;save();flush()})(),new Promise((_,rej)=>setTimeout(()=>rej({code:"timeout"}),15000))])}
catch(e){dbs("⚠️ اتصال به ذخیره‌ی دائمی ممکن نشد ("+(e&&e.code?e.code:"?")+"). اطلاعات فعلاً روی همین مرورگر است.")}};

/* invoices */
const L={},HW={},HWID={},EDIT={};
const bindPm=()=>document.querySelectorAll(".pmode").forEach(e=>{e.value=S.pmode||"p";e.onchange=()=>{S.pmode=e.value;document.querySelectorAll(".pmode").forEach(z=>z.value=S.pmode);save()}});
const gotoTab=t=>{const b=document.querySelector('nav button[data-t="'+t+'"]');if(b)b.click()};
const nextNo=p=>(p==="s_"?"ف-":"خ-")+((S.seq[p[0]]||1000)+1);
const rowH=()=>`<div class="card item"><div class="row"><b>قلم</b><button class="del rm" style="flex:0 0 60px">حذف</button></div>
<label>نام کالا</label><input data-f="n" list="invnames" placeholder="مثلاً گوشواره">
<label>عکس کالا (اختیاری)</label><input data-f="img" type="file" accept="image/*"><img class="pv hid">
<div class="row"><div><label>وزن (گرم)</label><input data-f="w" inputmode="decimal"></div><div><label>عیار (۰ تا ۲۴)</label><input data-f="k" inputmode="decimal" value="18"></div></div>
<div class="row"><div><label>اجرت %</label><input data-f="oj" inputmode="decimal" value="0"></div><div><label>مالیات %</label><input data-f="tx" inputmode="decimal" value="0"></div></div>
<label>سود</label><div class="row"><input data-f="sd" inputmode="decimal" value="0"><select data-f="sdm"><option value="p">درصد %</option><option value="t">مبلغ ثابت</option></select></div>
<label>روش محاسبه</label><select data-f="cm"><option value="f">از قیمت و وزن</option><option value="r">از مبلغ کل (تفکیک)</option></select>
<div class="tb hid"><label>مبلغ کل این قلم (<span class="un"></span>)</label><input data-f="tt" inputmode="decimal"></div>
<div class="mu rr" style="margin-top:8px"></div></div>`;
const form=p=>`<div class="ban">${p==="s_"?"💎 فروش":"💍 خرید"}</div><div class="card hid" id="${p}eb" style="border-color:#d4a62a"><b id="${p}ebt"></b><div style="margin-top:8px"><button class="sec" id="${p}ec">لغو ویرایش</button></div></div><div class="card"><b>${p==="s_"?"🧾 فاکتور فروش":"🧾 فاکتور خرید"}</b> <span class="mu" id="${p}no"></span>
<div class="row"><div><label>تاریخ (شمسی)</label><input id="${p}dt" inputmode="numeric" placeholder="1405/09/27"></div><div><label>مشتری</label><select id="${p}cu"></select></div></div>
<label>قیمت (خالی = قیمت بالای صفحه)</label><div class="row"><input id="${p}pr" inputmode="decimal"><select id="${p}pm"><option value="g">گرم ۱۸ عیار</option><option value="m">مظنه</option></select></div></div>
<div id="${p}it"></div>
<button class="sec" id="${p}add" style="width:100%;margin-bottom:12px">➕ افزودن قلم جدید (گوشواره، گردنبند، ...)</button>
<div class="card res" id="${p}res"></div>
<div class="card"><b>🖨 چاپ فاکتور</b><label>نوع خروجی</label><select class="pmode"><option value="p">ساده (فقط اطلاعات فاکتور)</option><option value="f">با سربرگ و لوگوی چرتکه</option></select><div class="row" style="margin-top:10px"><button class="sec" id="${p}ei">🖼 خروجی عکس</button><button class="sec" id="${p}ep">📄 خروجی PDF</button></div></div>
<div class="card"><b>💳 پرداخت</b>
<label>پرداخت ریالی (<span class="un"></span>)</label><input id="${p}pc" inputmode="decimal">
<label>پرداخت طلایی (گرم ۱۸ عیار)</label><input id="${p}pg" inputmode="decimal">
<label>توضیحات</label><input id="${p}ds" placeholder="مثلاً مدل، یادداشت">
<label>عکس فاکتور دست‌نویس</label><input id="${p}hw" type="file" accept="image/*"><img id="${p}hwp" class="pv hid">
<button id="${p}sv" style="width:100%;margin-top:12px">ثبت فاکتور</button></div>
<div class="card" id="${p}list"></div>`;
const addRow=p=>{const d=document.createElement("div");d.innerHTML=rowH();$(p+"it").appendChild(d.firstElementChild);applyUnit()};
const rowCalc=(r,p18)=>{const v=s=>r.querySelector("[data-f="+s+"]");const kv=v("k").value.trim(),k=kv===""?18:Math.min(24,Math.max(0,num(kv))),w=num(v("w").value),oj=num(v("oj").value)/100,sd=num(v("sd").value),tx=num(v("tx").value)/100,fx=v("sdm").value==="t",S0=sd/K(),s=sd/100,rev=v("cm").value==="r",T=rev?num(v("tt").value)/K():0;
let base,ojr,sod,tax,tot;
if(!rev){base=w*p18*k/18;ojr=base*oj;sod=fx?S0:(base+ojr)*s;tax=(ojr+sod)*tx;tot=base+ojr+sod+tax}
else{tot=T;if(fx){base=Math.max(0,(T-S0*(1+tx))/(1+oj+oj*tx));ojr=base*oj;sod=S0}else{base=T/((1+oj)*(1+s)+tx*(oj+(1+oj)*s));ojr=base*oj;sod=(base+ojr)*s}tax=(ojr+sod)*tx}
return{n:v("n").value.trim()||"-",w,a:k,base,ojr,sod,tax,tot,g:w*k/18,ppg:rev&&w>0&&k>0?base/(w*k/18):0}};
const calc=p=>{const pv=num($(p+"pr").value)/K();const p18=pv?($(p+"pm").value==="m"?pv/MZ:pv):S.g18;
if(!p18){$(p+"res").innerHTML="<span class='mu'>اول قیمت گرم ۱۸ عیار یا مظنه را بالای صفحه بنویس.</span>";L[p]=null;return}
const items=[...$(p+"it").children].map(r=>{const o=rowCalc(r,p18);r.querySelector(".rr").textContent=`خام ${f(D(o.base))} · اجرت ${f(D(o.ojr))} · سود ${f(D(o.sod))} · مالیات ${f(D(o.tax))} · جمع ${f(D(o.tot))} ${U()}${o.ppg?` · فی گرم ۱۸: ${f(D(o.ppg))}`:""}`;return o});
const tot=items.reduce((s,x)=>s+x.tot,0),fee=items.reduce((s,x)=>s+x.ojr+x.sod,0),g=items.reduce((s,x)=>s+x.g,0);
const pc=num($(p+"pc").value)/K(),pgd=num($(p+"pg").value),rem=tot-pc-pgd*p18;
L[p]={items,tot,fee,g,p18,pc,pgd,rem};
const R=(a,b)=>`<div><span>${a}</span><b>${b}</b></div>`;
$(p+"res").innerHTML=R("قیمت هر گرم ۱۸ عیار",f(D(p18)))+R("تعداد قلم",f(items.length))+`<div class="tot"><span>جمع کل (${U()})</span><b>${f(D(tot))}</b></div>`+R("معادل طلایی (گرم ۱۸ عیار)",f(tot/p18,3))+R("باقی‌مانده ("+U()+")",f(D(rem)))+R("باقی‌مانده (گرم ۱۸ عیار)",f(rem/p18,3))};
const buildForms=()=>{["b_","s_"].forEach(p=>{$("t-"+p[0]).innerHTML=form(p);const it=$(p+"it");addRow(p);$(p+"dt").value=key();
it.addEventListener("input",e=>{const f2=e.target.dataset.f;if(f2==="tt"||f2==="sd")grp(e.target);calc(p)});
it.addEventListener("change",async e=>{const el=e.target;if(el.dataset.f==="img"){const row=el.closest(".item"),v=el.files[0]?await shrink(el.files[0],480,.6):null;row._img=v;const im=row.querySelector(".pv");if(v){im.src=v;im.classList.remove("hid")}else im.classList.add("hid")}else{if(el.dataset.f==="cm")el.closest(".item").querySelector(".tb").classList.toggle("hid",el.value!=="r");calc(p)}});
it.addEventListener("click",e=>{if(e.target.classList.contains("rm")){e.target.closest(".item").remove();if(!it.children.length)addRow(p);calc(p)}});
$(p+"add").onclick=()=>{addRow(p);calc(p)};
["pr","pc"].forEach(i=>$(p+i).addEventListener("input",function(){grp(this)}));
["pr","pm","pc","pg"].forEach(i=>{const e=$(p+i);e.addEventListener("input",()=>calc(p));e.addEventListener("change",()=>calc(p))});
$(p+"hw").addEventListener("change",async function(){const v=this.files[0]?await shrink(this.files[0],1000,.6):null;HW[p]=v;const im=$(p+"hwp");if(v){im.src=v;im.classList.remove("hid")}else im.classList.add("hid")});
$(p+"sv").onclick=()=>saveTr(p);$(p+"ec").onclick=()=>resetForm(p);
["ei","ep"].forEach(k=>$(p+k).onclick=function(){const x=curInv(p),t0=this.textContent;if(!x){this.textContent="اول اطلاعات را پر کن";setTimeout(()=>{this.textContent=t0},1500);return}exportInv(x,k==="ei"?"img":"pdf",this)});
$(p+"no").textContent=" شماره: "+pd2(nextNo(p))});
applyUnit();fillCust();calc("b_");calc("s_");lists();bindPm()};
const rowRaw=r=>{const o={};["n","w","k","oj","tx","sd","sdm","cm","tt"].forEach(f=>{o[f]=r.querySelector("[data-f="+f+"]").value});return o};
const rmLedger=x=>{const cc=S.cust.find(c=>c.id===x.lcu);if(cc&&x.lid)cc.e=cc.e.filter(e=>e.id!==x.lid)};
const resetForm=p=>{const was=EDIT[p];EDIT[p]=null;HWID[p]=null;HW[p]=null;$(p+"it").innerHTML="";addRow(p);["pc","pg","ds"].forEach(i=>$(p+i).value="");if(was){$(p+"pr").value="";$(p+"pm").value="g"}$(p+"cu").value="";$(p+"hw").value="";$(p+"hwp").classList.add("hid");$(p+"dt").value=key();$(p+"eb").classList.add("hid");$(p+"sv").textContent="ثبت فاکتور";$(p+"no").textContent=" شماره: "+pd2(nextNo(p));calc(p)};
const saveTr=async p=>{const c=L[p];if(!c||!c.tot)return;const sell=p==="s_",rows=[...$(p+"it").children],items=[],gone=[];
const ed=EDIT[p]?S.tr.find(y=>y.id===EDIT[p]):null;
for(let i=0;i<c.items.length;i++){const o=c.items[i],r=rows[i];if(r){o.raw=rowRaw(r);if(r._img)o.img=await imPut(r._img);else if(r._imgid)o.img=r._imgid}items.push(o)}
let hw=HWID[p]||null;if(HW[p])hw=await imPut(HW[p]);
if(ed){if(ed.hw&&ed.hw!==hw)gone.push(ed.hw);(ed.items||[]).forEach(i=>{if(i.img&&!items.some(n=>n.img===i.img))gone.push(i.img)});rmLedger(ed)}
const dv=jn($(p+"dt").value)||key(),cu=$(p+"cu").value,cc=S.cust.find(x=>x.id===cu),ds=$(p+"ds").value.trim(),no=ed?ed.no:(sell?"ف-":"خ-")+(++S.seq[p[0]]);
const x={id:ed?ed.id:id(),t:sell?"s":"b",no,k:dv,d:pd2(dv),cu,cn:cc?cc.n:"",ds,items,tot:c.tot,fee:c.fee,g:c.g,p:c.p18,pr:$(p+"pr").value,pm:$(p+"pm").value,pc:c.pc,pg:c.pgd,rem:c.rem,hw};
if(cc&&c.rem>0){x.lid=id();x.lcu=cc.id;cc.e.push({id:x.lid,dir:sell?"b":"c",m:c.rem,g:0,t:(sell?"فروش ":"خرید ")+no+(ds?" - "+ds:""),d:pd2(dv)})}
if(ed)S.tr[S.tr.indexOf(ed)]=x;else S.tr.push(x);
imDel(gone);save();resetForm(p);renderC();renderP();lists();
const b=$(p+"sv");b.textContent="ثبت شد ✓";setTimeout(()=>{b.textContent="ثبت فاکتور"},1500)};
const editInv=x=>{const p=x.t==="s"?"s_":"b_";resetForm(p);EDIT[p]=x.id;const it=$(p+"it");it.innerHTML="";
(x.items||[]).forEach(i=>{addRow(p);const r=it.lastElementChild,raw=i.raw||{n:i.n,w:i.w,k:i.a,oj:"0",tx:"0",sd:"0",sdm:"p",cm:"r",tt:fmt(D(i.tot))};
["n","w","k","oj","tx","sd","sdm","cm","tt"].forEach(f=>{r.querySelector("[data-f="+f+"]").value=raw[f]==null?"":raw[f]});
r.querySelector(".tb").classList.toggle("hid",raw.cm!=="r");
if(i.img){r._imgid=i.img;const im=r.querySelector(".pv");im.dataset.im=i.img;im.classList.remove("hid");hydrate(r)}});
if(!it.children.length)addRow(p);
$(p+"dt").value=x.k;$(p+"cu").value=x.cu||"";$(p+"pr").value=x.pr!=null?x.pr:fmt(D(x.p||0));$(p+"pm").value=x.pm||"g";$(p+"pc").value=x.pc?fmt(D(x.pc)):"";$(p+"pg").value=x.pg||"";$(p+"ds").value=x.ds||"";
HWID[p]=x.hw||null;if(x.hw){const im=$(p+"hwp");im.dataset.im=x.hw;im.classList.remove("hid");hydrate(im.parentNode)}
$(p+"eb").classList.remove("hid");$(p+"ebt").textContent="✏️ ویرایش فاکتور "+pd2(x.no);$(p+"sv").textContent="ذخیره‌ی تغییرات";$(p+"no").textContent=" شماره: "+pd2(x.no);
calc(p);gotoTab(p[0]);window.scrollTo(0,0)};
const delInv=x=>{rmLedger(x);const ids=(x.items||[]).map(i=>i.img).filter(Boolean);if(x.hw)ids.push(x.hw);imDel(ids);S.tr=S.tr.filter(y=>y!==x);save();lists();renderC();renderP()};
const invAct=e=>{const b=e.target.closest("[data-x]");if(!b)return;const x=S.tr.find(y=>y.id===b.dataset.id);if(!x)return;const a=b.dataset.x;
if(a==="del"){if(!b.dataset.c){b.dataset.c=1;b.textContent="مطمئنی؟";return}delInv(x)}else if(a==="edit")editInv(x);else exportInv(x,a,b)};
const fillCust=()=>{["b_","s_"].forEach(p=>{const e=$(p+"cu");if(!e)return;const v=e.value;e.innerHTML="<option value=''>بدون مشتری</option>"+S.cust.map(c=>`<option value="${c.id}">${esc(c.n)}</option>`).join("");e.value=v})};
const curInv=p=>{const c=L[p];if(!c||!c.tot)return null;const cc=S.cust.find(x=>x.id===$(p+"cu").value),dv=jn($(p+"dt").value)||key();return{t:p==="s_"?"s":"b",no:nextNo(p),k:dv,d:pd2(dv),cn:cc?cc.n:"",ds:$(p+"ds").value.trim(),items:c.items,tot:c.tot,fee:c.fee,g:c.g,p:c.p18,pc:c.pc,pg:c.pgd,rem:c.rem}};
const recalc=()=>{calc("b_");calc("s_");renderI();renderP();mcalc()};
const invHtml=x=>`<div class="it" style="align-items:flex-start"><div><div><b>${pd2(x.no)}</b> · ${x.t==="s"?"فروش":"خرید"} · ${esc(x.d)}${x.cn?" · "+esc(x.cn):""}</div><div class="mu">${(x.items||[]).map(i=>esc(i.n)).join("، ")} · ${f(D(x.tot))} ${U()}</div><div class="mu">باقی‌مانده: ${f(D(x.rem||0))} ${U()}</div>${x.ds?`<div class="mu">${esc(x.ds)}</div>`:""}${x.hw?`<img class="pv" data-im="${x.hw}">`:""}<div class="row" style="margin-top:6px"><button class="sec" data-x="edit" data-id="${x.id}">✏️ ویرایش</button><button class="sec" data-x="img" data-id="${x.id}">🖼 عکس</button><button class="sec" data-x="pdf" data-id="${x.id}">📄 PDF</button></div></div><button class="del" data-x="del" data-id="${x.id}">حذف</button></div>`;
const renderV=()=>{const q=($("vq").value||"").trim(),t=$("vf").value,nn=z=>+String(z.no).replace(/\D/g,"");
const a=S.tr.filter(x=>(!t||x.t===t)&&(!q||(x.no+" "+(x.cn||"")+" "+(x.ds||"")+" "+(x.items||[]).map(i=>i.n).join(" ")).includes(q))).sort((p1,p2)=>p1.k<p2.k?1:p1.k>p2.k?-1:nn(p2)-nn(p1));
const sb=a.filter(x=>x.t==="s").reduce((s,x)=>s+x.tot,0),bb=a.filter(x=>x.t==="b").reduce((s,x)=>s+x.tot,0);
$("vsum").textContent=`${f(a.length)} فاکتور · جمع فروش ${f(D(sb))} · جمع خرید ${f(D(bb))} ${U()}`;
$("vlist").innerHTML=a.length?a.map(invHtml).join(""):"<div class='mu'>فاکتوری پیدا نشد.</div>";hydrate($("vlist"))};
const lists=()=>{["b_","s_"].forEach(p=>{const el=$(p+"list");if(!el)return;const a=S.tr.filter(x=>x.t===p[0]).slice(-20).reverse();el.innerHTML="<b>📚 آخرین فاکتورها</b>"+(a.length?a.map(invHtml).join(""):"<div class='mu' style='margin-top:8px'>هنوز فاکتوری ثبت نشده.</div>");hydrate(el);el.onclick=invAct});renderV()};
$("vlist").onclick=invAct;

/* export */
const mkPdf=(b64,w,h)=>{const bin=atob(b64),by=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)by[i]=bin.charCodeAt(i);
const W=595,H=Math.round(595*h/w),parts=[],offs=[],enc=new TextEncoder();let off=0;
const push=x=>{const u=typeof x==="string"?enc.encode(x):x;parts.push(u);off+=u.length};
push("%PDF-1.4\n");offs[1]=off;push("1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n");
offs[2]=off;push("2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n");
offs[3]=off;push(`3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>endobj\n`);
offs[4]=off;push(`4 0 obj<</Type/XObject/Subtype/Image/Width ${w}/Height ${h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${by.length}>>stream\n`);push(by);push("\nendstream endobj\n");
const cs=`q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;offs[5]=off;push(`5 0 obj<</Length ${cs.length}>>stream\n${cs}\nendstream endobj\n`);
const xr=off;let x="xref\n0 6\n0000000000 65535 f \n";for(let i=1;i<=5;i++)x+=String(offs[i]).padStart(10,"0")+" 00000 n \n";
push(x+`trailer<</Size 6/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`);return new Blob(parts,{type:"application/pdf"})};
const drawInv=async x=>{const plain=S.pmode!=="f",n=(x.items||[]).length,W=1000,hh=plain?30:170,H=660+hh+n*70+(x.ds?90:0);
const cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d");
const ink=plain?"#111":"#3a2a12",ln=plain?"#bbb":"#dcc58a";
c.fillStyle=plain?"#fff":"#fffaf0";c.fillRect(0,0,W,H);
c.direction="rtl";c.textAlign="right";
if(!plain){const gr=c.createLinearGradient(0,0,W,0);gr.addColorStop(0,"#3b2606");gr.addColorStop(.5,"#9a6b0c");gr.addColorStop(1,"#3b2606");c.fillStyle=gr;c.fillRect(0,0,W,170);
await new Promise(r=>{const im=new Image();im.onload=()=>{c.drawImage(im,W-150,25,120,120);r()};im.onerror=r;im.src=LOGO});
c.fillStyle="#ffe9a8";c.font="bold 56px Tahoma,sans-serif";c.fillText("چرتکه",W-170,95);c.font="26px Tahoma,sans-serif";c.fillText("حساب هوشمند طلافروشی",W-170,138)}
c.fillStyle=ink;c.font="bold 36px Tahoma,sans-serif";c.fillText((x.t==="s"?"فاکتور فروش":"فاکتور خرید")+"  "+pd2(x.no),W-40,hh+65);
c.font="28px Tahoma,sans-serif";c.fillText("تاریخ: "+x.d,W-40,hh+115);if(x.cn)c.fillText("مشتری: "+x.cn,W-40,hh+160);
let y=hh+200;c.fillStyle=plain?"#eee":"#e8d6a0";c.fillRect(30,y,W-60,56);c.fillStyle=ink;c.font="bold 24px Tahoma,sans-serif";
const X=[940,640,520,330];["نام کالا","وزن (گرم)","عیار","مبلغ (ریال)"].forEach((t,i)=>c.fillText(t,X[i],y+38));
y+=56;c.font="26px Tahoma,sans-serif";
(x.items||[]).forEach(i=>{c.fillStyle=ink;c.fillText(String(i.n).slice(0,22),X[0],y+44);c.fillText(f(i.w,2),X[1],y+44);c.fillText(f(i.a),X[2],y+44);c.fillText(f(D(i.tot)),X[3],y+44);c.strokeStyle=ln;c.beginPath();c.moveTo(30,y+70);c.lineTo(W-30,y+70);c.stroke();y+=70});
y+=40;
const L2=(a,b,bold)=>{c.font=(bold?"bold 32px":"26px")+" Tahoma,sans-serif";c.fillStyle=bold?(plain?"#000":"#8a5a00"):ink;c.fillText(a,W-40,y);c.textAlign="left";c.fillText(b,40,y);c.textAlign="right";y+=bold?58:46};
L2("جمع کل (ریال)",f(D(x.tot)),1);
if(x.pc)L2("پرداخت ریالی",f(D(x.pc)));
if(x.pg)L2("پرداخت طلایی (گرم ۱۸ عیار)",f(x.pg,3));
L2("باقی‌مانده (ریال)",f(D(x.rem)));
if(x.p)L2("باقی‌مانده طلایی (گرم ۱۸ عیار)",f(x.rem/x.p,3));
if(x.ds){y+=10;c.font="24px Tahoma,sans-serif";c.fillStyle=plain?"#333":"#6b5a38";c.fillText("توضیحات: "+x.ds,W-40,y)}
if(!plain){c.textAlign="center";c.fillStyle="#9a6b0c";c.font="22px Tahoma,sans-serif";c.fillText("◆ چرتکه ◆",W/2,H-30)}
return cv};
const exportInv=async(x,kind,btn)=>{const old=btn.textContent;btn.textContent="...";
try{const cv=await drawInv(x),dl=await claude.use("downloads");if(!dl){btn.textContent="ذخیره در دسترس نیست";return}
const fn="invoice-"+x.no.replace(/\D/g,"")+(x.t==="s"?"-sell":"-buy");
if(kind==="img"){const b=await new Promise(r=>cv.toBlob(r,"image/png"));await dl.save({filename:fn+".png",data:b})}
else{await dl.save({filename:fn+".pdf",data:mkPdf(cv.toDataURL("image/jpeg",.92).split(",")[1],cv.width,cv.height)})}}catch(e){}
btn.textContent=old};

/* archive */
let AV=[],EA=null;
const names=()=>{$("invnames").innerHTML=[...S.inv,...S.arch].map(x=>`<option value="${esc(x.n)}">`).join("")};
const aimgs=x=>x.imgs||(x.img?[x.img]:[]);
const thumbsA=()=>{$("aimps").innerHTML=AV.map((x,i)=>`<div class="th"><img ${x.id?`data-im="${x.id}"`:`src="${x.d}"`}><button class="x" data-r="${i}">✕</button></div>`).join("");hydrate($("aimps"))};
$("aimps").onclick=e=>{const b=e.target.closest("[data-r]");if(!b)return;AV.splice(+b.dataset.r,1);thumbsA()};
$("aimg").addEventListener("change",async function(){const fl=[...this.files];for(const z of fl){const d=await shrink(z,600,.65);if(d)AV.push({d})}this.value="";thumbsA()});
$("awm").addEventListener("change",function(){$("awf").classList.toggle("hid",this.value!=="f");$("awr").classList.toggle("hid",this.value!=="r")});
$("aoj").addEventListener("input",function(){if($("aojm").value==="t")grp(this)});
const wtxt=x=>x.wm==="r"?`${f(x.w,2)} تا ${f(x.w2,2)} گرم`:`${f(x.w,2)} گرم`;
const resetA=()=>{EA=null;AV=[];thumbsA();["an","aw","aw1","aw2","ads"].forEach(i=>$(i).value="");$("aoj").value="0";$("ak").value="18";$("aojm").value="p";$("awm").value="f";$("awf").classList.remove("hid");$("awr").classList.add("hid");$("addA").textContent="افزودن به آرشیو";$("cnA").classList.add("hid")};
$("cnA").onclick=resetA;
const renderA=()=>{const q=($("aq").value||"").trim(),a=S.arch.filter(x=>!q||(x.n+" "+(x.ds||"")).includes(q)).slice().reverse();
$("alist").innerHTML=a.length?a.map(x=>`<div class="it" style="align-items:flex-start"><div>${aimgs(x).length?`<div class="thumbs">${aimgs(x).map(i=>`<div class="th"><img data-im="${i}"></div>`).join("")}</div>`:""}<div><b>${esc(x.n)}</b></div><div class="mu">وزن: ${wtxt(x)} · عیار ${f(x.k)}</div><div class="mu">اجرت: ${x.ojm==="t"?f(D(x.oj))+" "+U():f(x.oj,2)+" درصد"}</div>${x.ds?`<div class="mu">${esc(x.ds)}</div>`:""}<div class="mu">${esc(x.d||"")}</div><div style="margin-top:6px"><button class="sec" data-ea="${x.id}">✏️ ویرایش</button></div></div><button class="del" data-a="${x.id}">حذف</button></div>`).join(""):"<div class='mu'>"+(S.arch.length?"موردی پیدا نشد.":"آرشیو خالی است.")+"</div>";
hydrate($("alist"))};
$("aq").addEventListener("input",renderA);
$("alist").onclick=e=>{const ed=e.target.closest("[data-ea]");if(ed){const x=S.arch.find(y=>y.id===ed.dataset.ea);if(!x)return;resetA();EA=x.id;$("an").value=x.n;$("ak").value=x.k;$("aojm").value=x.ojm;$("aoj").value=x.ojm==="t"?fmt(D(x.oj)):x.oj;$("awm").value=x.wm;$("awf").classList.toggle("hid",x.wm!=="f");$("awr").classList.toggle("hid",x.wm!=="r");if(x.wm==="f")$("aw").value=x.w;else{$("aw1").value=x.w;$("aw2").value=x.w2}$("ads").value=x.ds||"";AV=aimgs(x).map(id=>({id}));thumbsA();$("addA").textContent="ذخیره‌ی تغییرات";$("cnA").classList.remove("hid");window.scrollTo(0,0);return}
const b=e.target.closest("[data-a]");if(!b)return;if(!b.dataset.c){b.dataset.c=1;b.textContent="مطمئنی؟";return}const x=S.arch.find(y=>y.id===b.dataset.a);if(x)imDel(aimgs(x));S.arch=S.arch.filter(y=>y.id!==b.dataset.a);save();renderA();names()};
$("addA").onclick=async()=>{const n=$("an").value.trim();if(!n)return;const wm=$("awm").value,w=num(wm==="f"?$("aw").value:$("aw1").value),w2=wm==="r"?num($("aw2").value):0,kv=$("ak").value.trim(),k=kv===""?18:Math.min(24,Math.max(0,num(kv))),ojm=$("aojm").value,ov=num($("aoj").value);
const imgs=[];for(const z of AV){imgs.push(z.id?z.id:await imPut(z.d))}
const old=EA?S.arch.find(y=>y.id===EA):null;
const obj={id:old?old.id:id(),n,imgs,k,oj:ojm==="t"?ov/K():ov,ojm,wm,w,w2:wm==="r"?Math.max(w,w2):0,ds:$("ads").value.trim(),d:old?old.d:today()};
if(old){imDel(aimgs(old).filter(i=>!imgs.includes(i)));S.arch[S.arch.indexOf(old)]=obj}else S.arch.push(obj);
resetA();save();renderA();names()};

/* calculator */
const mval=i=>num($(i).value),mR=(id,rows)=>{$(id).innerHTML=rows.map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join("")};
const mcalc=()=>{
const w=mval("m1w"),den=$("m1u").value==="m"?1000:24,a=Math.min(1,mval("m1a")/den),b=Math.min(1,mval("m1b")/den),pure=w*a;
mR("m1r",[["طلای خالص داخل وزن",f(pure,3)+" گرم"],["وزن معادل در عیار مقصد",b>0?f(pure/b,3)+" گرم":"—"]]);
const mz=mval("m2m"),g2=mval("m2g");
mR("m2r",[["مظنه ← گرم ۱۸ عیار",mz?f(mz/MZ)+" "+U():"—"],["گرم ۱۸ عیار ← مظنه",g2?f(g2*MZ)+" "+U():"—"]]);
const ph=S.g18?fmt(D(S.g18)):"قیمت بالای صفحه";$("m3p").placeholder=ph;$("m5p").placeholder=ph;$("m6r").placeholder=S.usd?fmt(D(S.usd)):"قیمت بالای صفحه";
const p3=mval("m3p")||D(S.g18),k3=mval("m3k");
mR("m3r",(k3?[["قیمت هر گرم عیار "+f(k3),p3?f(p3*k3/18)+" "+U():"—"]]:[]).concat([24,22,21,18,14,9].map(k=>["قیمت هر گرم "+f(k)+" عیار",p3?f(p3*k/18)+" "+U():"—"])));
const FM={g:1,m:4.6083,n:4.6083/24,o:31.1035},gr=mval("m4v")*FM[$("m4u").value];
mR("m4r",[["گرم",f(gr,3)],["مثقال",f(gr/FM.m,3)],["نخود",f(gr/FM.n,2)],["اونس تروی",f(gr/FM.o,4)]]);
const p5=mval("m5p")||D(S.g18),am=mval("m5a"),g5=mval("m5g");
mR("m5r",[["مبلغ ← گرم ۱۸ عیار",p5&&am?f(am/p5,3)+" گرم":"—"],["مبلغ ← گرم ۲۴ عیار",p5&&am?f(am/(p5*24/18),3)+" گرم":"—"],["گرم ۱۸ عیار ← مبلغ",p5&&g5?f(g5*p5)+" "+U():"—"]]);
const oz=mval("m6o"),r6=mval("m6r")||D(S.usd),g24=oz&&r6?oz*r6/31.1035:0;
mR("m6x",[["قیمت هر گرم ۲۴ عیار",g24?f(g24)+" "+U():"—"],["قیمت هر گرم ۱۸ عیار",g24?f(g24*.75)+" "+U():"—"],["مظنه (تقریبی)",g24?f(g24*.75*MZ)+" "+U():"—"]])};

/* customers */
let cur=null;
const bal=c=>{let m=0,g=0;c.e.forEach(x=>{const s=x.dir==="b"?1:-1;m+=s*x.m;g+=s*x.g});return{m,g}};
const bt=b=>{const one=(v,u)=>v?`<span class="${v>0?"neg":"pos"}">${f(Math.abs(v),3)} ${u}${v>0?" بدهکار":" بستانکار"}</span>`:"";return(one(D(b.m),U())+" "+one(b.g,"گرم طلا")).trim()||"<span class='mu'>تسویه</span>"};
const renderC=()=>{
if(cur){const c=S.cust.find(x=>x.id===cur);if(!c){cur=null;renderC();return}
$("clist").classList.add("hid");$("cdet").classList.remove("hid");
let h=`<div class="card"><button class="sec" id="back">← برگشت</button><h3 style="margin:12px 0 4px">${esc(c.n)}</h3><div>${bt(bal(c))}</div></div>
<div class="card"><label>نوع</label><select id="ed"><option value="b">مشتری بدهکار شد (از ما گرفت)</option><option value="c">مشتری بستانکار شد (به ما پرداخت)</option></select>
<div class="row"><div><label>مبلغ (${U()})</label><input id="em" inputmode="decimal"></div><div><label>طلا (گرم)</label><input id="eg" inputmode="decimal"></div></div>
<label>تاریخ</label><input id="edt" value="${today()}"><label>توضیح</label><input id="et"><div style="margin-top:12px"><button id="addE" style="width:100%">ثبت</button></div></div><div class="card">`;
if(!c.e.length)h+="<span class='mu'>هنوز چیزی ثبت نشده.</span>";
c.e.slice().reverse().forEach(x=>{h+=`<div class="it"><div><div>${esc(x.t||"-")}</div><div class="mu">${esc(x.d)} · ${x.dir==="b"?"بدهکار":"بستانکار"}: ${f(D(x.m))} ${U()}، ${f(x.g,3)} گرم</div></div><button class="del" data-e="${x.id}">حذف</button></div>`});
h+=`</div><button class="del" id="delC">حذف این مشتری</button>`;
$("cdet").innerHTML=h;
$("back").onclick=()=>{cur=null;renderC()};
$("em").addEventListener("input",function(){grp(this)});
$("addE").onclick=()=>{const m=num($("em").value)/K(),g=num($("eg").value);if(!m&&!g)return;c.e.push({id:id(),dir:$("ed").value,m,g,t:$("et").value,d:$("edt").value||today()});save();renderC()};
$("delC").onclick=function(){if(!c.cf){c.cf=1;this.textContent="دوباره بزن تا حذف شود";return}S.cust=S.cust.filter(x=>x!==c);cur=null;save();renderC();fillCust()};
$("cdet").querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>{c.e=c.e.filter(x=>x.id!==b.dataset.e);save();renderC()});
return}
$("cdet").classList.add("hid");$("clist").classList.remove("hid");
$("clist").innerHTML=S.cust.length?`<div class="card">${S.cust.map(c=>`<div class="it" data-c="${c.id}" style="cursor:pointer"><b>${esc(c.n)}</b><span>${bt(bal(c))}</span></div>`).join("")}</div>`:"<div class='card mu'>هنوز مشتری‌ای اضافه نکردی.</div>";
$("clist").querySelectorAll("[data-c]").forEach(r=>r.onclick=()=>{cur=r.dataset.c;renderC()})};
$("addC").onclick=()=>{const n=$("cn").value.trim();if(!n)return;S.cust.push({id:id(),n,e:[]});$("cn").value="";save();renderC();fillCust()};

/* inventory */
const g18of=x=>x.w*x.q*x.a/18;
const renderI=()=>{let G=0,C=0,h="";
S.inv.forEach(x=>{const g=g18of(x);G+=g;C+=x.cm==="g"?(x.gp||0)*S.g18:g*(x.c||0);h+=`<div class="it"><div><b>${esc(x.n)}</b>${x.img?`<img class="pv" data-im="${x.img}">`:""}<div class="mu">عیار ${f(x.a)} · ${f(x.w,2)} گرم · تعداد ${f(x.q)} · ${x.d||""}</div><div class="mu">ارزش امروز: ${f(D(g*S.g18))} ${U()}</div><div class="mu">${x.cm==="g"?"خرید طلایی: "+f(x.gp||0,3)+" گرم ۱۸ عیار":"خرید پولی: "+f(D(g*(x.c||0)))+" "+U()}</div></div><button class="del" data-i="${x.id}">حذف</button></div>`});
if(!S.inv.length)h="<span class='mu'>موجودی خالی است.</span>";
else h=`<div style="font-weight:bold;margin-bottom:6px">جمع: ${f(G,2)} گرم معادل ۱۸ عیار · ارزش امروز ${f(D(G*S.g18))} ${U()}</div>`+h;
$("ilist").innerHTML=h;names();hydrate($("ilist"));
$("ilist").querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{S.inv=S.inv.filter(x=>x.id!==b.dataset.i);save();recalc()})};
$("ic").addEventListener("input",function(){grp(this)});
$("addI").onclick=async()=>{const n=$("in").value.trim(),w=num($("iw").value),q=num($("iq").value)||1;if(!n||!w)return;
const av=$("ia").value.trim(),a=av===""?18:Math.min(24,Math.max(0,num(av))),dv=jn($("idt").value)||key(),gold=$("ict").value==="g";
let c=S.g18,gp=0;
if(gold){gp=num($("icw").value)}else{const pv=num($("ic").value)/K();if(pv)c=$("icb").value==="m"?pv/MZ:pv}
let im=null;if(IV){im=await imPut(IV);IV=null;$("iimp").classList.add("hid");$("iimg").value=""}
S.inv.push({id:id(),n,a,w,q,c,cm:gold?"g":"m",gp,img:im,k:dv,d:pd2(dv)});
$("in").value="";$("iw").value="";$("iq").value="1";$("ic").value="";$("icw").value="";save();recalc()};
$("ict").addEventListener("change",function(){$("icm").classList.toggle("hid",this.value==="g");$("icg").classList.toggle("hid",this.value!=="g")});

/* profit */
const renderP=()=>{chk();if(!$("pd").value)$("pd").value=key();const k=jn($("pd").value)||key(),isT=k===key(),T=S.tr.filter(x=>x.k===k);
const sells=T.filter(x=>x.t==="s"),buys=T.filter(x=>x.t==="b");
const sum=(a,fn)=>a.reduce((s,x)=>s+fn(x),0);
const fees=sum(sells,x=>x.fee);
let G=0,C=0;S.inv.forEach(x=>{const g=g18of(x);G+=g;C+=x.cm==="g"?(x.gp||0)*S.g18:g*(x.c||0)});
const dayCh=isT?G*(S.g18-(S.open.p||S.g18)):0,unreal=G*S.g18-C,total=fees+dayCh;
const cl=v=>v>=0?"pos":"neg";
const R=(a,b,c)=>`<div><span>${a}</span><b class="${c||""}">${b}</b></div>`;
$("pro").innerHTML=R("تاریخ گزارش",pd2(k))+R("تعداد فروش / خرید",f(sells.length)+" / "+f(buys.length))+R("جمع فروش ("+U()+")",f(D(sum(sells,x=>x.tot))))+R("جمع خرید ("+U()+")",f(D(sum(buys,x=>x.tot))))+R("طلای فروخته‌شده (گرم ۱۸)",f(sum(sells,x=>x.g),3))+R("طلای خریداری‌شده (گرم ۱۸)",f(sum(buys,x=>x.g),3))+R("اجرت و سود فروش امروز",f(D(fees)),cl(fees))+R("تغییر ارزش موجودی از اول امروز",f(D(dayCh)),cl(dayCh))+`<div class="tot"><span>سود / زیان امروز (${U()})</span><b class="${cl(total)}">${f(D(total))}</b></div>`+R("سود/زیان کل موجودی نسبت به قیمت خرید",f(D(unreal)),cl(unreal));
const by={};S.tr.filter(x=>x.t==="s").forEach(x=>{by[x.k]=by[x.k]||{d:x.d,n:0,f:0};by[x.k].n++;by[x.k].f+=x.fee});
const ks=Object.keys(by).sort().reverse().slice(0,7);
$("hist").innerHTML="<b>📅 اجرت و سود روزهای گذشته</b>"+(ks.length?ks.map(x=>`<div class="it"><span>${esc(by[x].d)} · ${f(by[x].n)} فروش</span><b>${f(D(by[x].f))} ${U()}</b></div>`).join(""):"<div class='mu' style='margin-top:8px'>هنوز فروشی ثبت نشده.</div>")};

/* tabs, unit, backup */
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("on",x===b));["b","s","v","c","i","p","a","m"].forEach(t=>$("t-"+t).classList.toggle("hid",t!==b.dataset.t));window.scrollTo(0,0)});

$("bk").onclick=async function(){const data=JSON.stringify(S);try{const dl=await claude.use("downloads");if(dl){await dl.save({filename:"charteke-backup.json",data});return}}catch(e){}try{await navigator.clipboard.writeText(data);this.textContent="کپی شد ✓"}catch(e){this.textContent="پشتیبان‌گیری ممکن نشد"}};
$("rs").onclick=()=>$("rf").click();
$("rf").onchange=function(){const fl=this.files[0];if(!fl)return;const r=new FileReader();r.onload=()=>{try{S=Object.assign(S,JSON.parse(r.result));S.unit="r";save();tick();buildForms();renderC();recalc()}catch(e){}};r.readAsText(fl)};

load();norm();chk();save();applyUnit();tick();buildForms();renderC();renderI();$("idt").value=key();$("pd").addEventListener("change",renderP);renderP();renderA();names();thumbsA();mcalc();bindPm();
$("vq").addEventListener("input",renderV);$("vf").addEventListener("change",renderV);$("vnb").onclick=()=>{resetForm("b_");gotoTab("b")};$("vns").onclick=()=>{resetForm("s_");gotoTab("s")};
$("t-m").addEventListener("input",e=>{if(e.target.dataset.g)grp(e.target);mcalc()});$("t-m").addEventListener("change",mcalc);
initDb();
})();
