const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const storeKey="memory-demo-submissions";
let submissions=JSON.parse(localStorage.getItem(storeKey)||"[]");
const openModal=id=>{const el=$("#"+id);el.classList.add("open");el.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"};
const closeModal=el=>{el.classList.remove("open");el.setAttribute("aria-hidden","true");document.body.style.overflow=""};
$$("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.closest(".modal-backdrop"))));
$$(".modal-backdrop").forEach(b=>b.addEventListener("click",e=>{if(e.target===b)closeModal(b)}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")$$(".modal-backdrop.open").forEach(closeModal)});
["share-open","share-open-bottom","share-open-band","empty-share"].forEach(id=>$("#"+id)?.addEventListener("click",()=>{resetShare();openModal("share-modal")}));
$("#letter-open").addEventListener("click",()=>{resetShare("private");openModal("share-modal")});
$("#family-open").addEventListener("click",()=>openModal("family-modal"));
$("#admin-open").addEventListener("click",()=>openModal("admin-modal"));
$("#menu-toggle").addEventListener("click",()=>$(".site-header").classList.toggle("menu-open"));
$$("nav a").forEach(a=>a.addEventListener("click",()=>$(".site-header").classList.remove("menu-open")));
function resetShare(visibility){$("#memory-form").hidden=false;$("#share-success").hidden=true;$("#memory-form").reset();if(visibility==="private")$('input[name="visibility"][value="private"]').checked=true;togglePrivate();}
$$('input[name="visibility"]').forEach(x=>x.addEventListener("change",togglePrivate));
function togglePrivate(){$("#private-fields").hidden=$('input[name="visibility"]:checked').value!=="private";}
$("#memory-form").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);const item={id:Date.now(),name:f.get("name"),message:f.get("message"),visibility:f.get("visibility"),recipient:f.get("recipient"),milestone:f.get("milestone"),files:[...($("#memory-form input[type=file]").files||[])].map(x=>x.name),status:"Pending review",created:new Date().toLocaleDateString()};submissions.unshift(item);localStorage.setItem(storeKey,JSON.stringify(submissions));$("#memory-form").hidden=true;$("#share-success").hidden=false;});
$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{$$(".filter").forEach(x=>x.classList.remove("active"));btn.classList.add("active");const kind=btn.dataset.filter;let visible=0;$$(".memory-card").forEach(card=>{const show=kind==="all"||card.dataset.kind===kind;card.hidden=!show;if(show)visible++});$("#empty-note").hidden=visible>0;}));
$("#family-form").addEventListener("submit",e=>{e.preventDefault();if(e.currentTarget.querySelector("input").value==="remember"){closeModal($("#family-modal"));renderDashboard("private");$("#dashboard").classList.add("open");}else alert("That demo access code wasn't recognised.");});
$("#admin-form").addEventListener("submit",e=>{e.preventDefault();if(e.currentTarget.querySelector("input").value==="admin123"){closeModal($("#admin-modal"));renderDashboard("submissions");$("#dashboard").classList.add("open");}else alert("That demo password wasn't recognised.");});
$("#dash-close").addEventListener("click",()=>$("#dashboard").classList.remove("open"));
$$(".dash-tab").forEach(b=>b.addEventListener("click",()=>{ $$(".dash-tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderDashboard(b.dataset.tab)}));
function renderDashboard(tab){const area=$("#dash-content");if(tab==="archive"){area.innerHTML=`<h3>Preserve the collection</h3><p class="muted">Export this browser's demo submissions as a JSON file. Uploaded file contents are not stored in this prototype.</p><button class="button button-dark" id="export-data">Export submission data ↗</button>`;$("#export-data").onclick=()=>{const blob=new Blob([JSON.stringify(submissions,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="memory-archive-demo.json";a.click();URL.revokeObjectURL(a.href)};return;}
const list=submissions.filter(x=>tab==="private"?x.visibility==="private":true);
if(!list.length){area.innerHTML='<p class="muted">No submissions yet. Guest contributions will appear here in this local preview.</p>';return;}
area.innerHTML=list.map(x=>`<article class="dash-item"><div><span class="status">${x.visibility.toUpperCase()} · ${x.status.toUpperCase()} · ${x.created}</span><h3>${escapeHtml(x.name)}</h3><p>${escapeHtml(x.message)}</p><p>${x.files.length?"Attachments selected: "+x.files.map(escapeHtml).join(", "):"No attachments"} ${x.recipient?"· For: "+escapeHtml(x.recipient):""} ${x.milestone?"· Open: "+escapeHtml(x.milestone):""}</p></div><div class="dash-actions">${tab==="submissions"&&x.visibility==="public"?`<button class="mini-btn" data-approve="${x.id}">Approve</button>`:""}<button class="mini-btn" data-delete="${x.id}">Delete</button></div></article>`).join("");
$$("[data-approve]",area).forEach(b=>b.onclick=()=>{const x=submissions.find(s=>s.id==b.dataset.approve);x.status="Approved (demo)";save();renderDashboard(tab)});
$$("[data-delete]",area).forEach(b=>b.onclick=()=>{submissions=submissions.filter(s=>s.id!=b.dataset.delete);save();renderDashboard(tab)});
}
function save(){localStorage.setItem(storeKey,JSON.stringify(submissions))}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
