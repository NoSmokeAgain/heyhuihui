'use strict';
const scenarios={
 dating:{text:'你今天怎麼都沒找我哈哈',tones:['自然隨性','溫柔體貼','幽默有梗'],replies:['哈哈今天有點忙啦，這不是來找你了嗎？','今天事情有點多，剛剛終於忙完了。你今天過得怎麼樣？','被工作綁架，現在才成功逃出來！']},
 work:{text:'下班前能把今天的進度整理給我嗎？',tones:['自然隨性','溫柔體貼','俐落專業'],replies:['沒問題，我把今天完成的項目和待確認的事情整理一下再給您。','好的，我會先整理今天的進度，也把需要確認的部分一起標出來。','收到。我先彙整完成項目、待辦及風險，整理後提供您。']},
 friend:{text:'欸，週末要不要一起吃飯？',tones:['自然隨性','溫柔體貼','幽默有梗'],replies:['可以啊！你想吃什麼？我們先對一下時間。','好呀，好久沒一起吃飯了！你週末哪個時段方便呢？','可以，我的胃已經先答應了，剩下時間要確認哈哈。']}
};
const reports={
 daily:{title:'日報',period:'示例 · 今天 18:00',complete:['行銷群｜明天 15:00 前交圖稿（陳經理）'],todo:['上線日改到 1/5','首頁照第二版做'],decision:['小美：週三前更新排程']},
 weekly:{title:'週報',period:'示例 · 最近 7 天',complete:null,todo:['活動檔期確定，1/5 上線','報價改用新版格式'],decision:['小林：補上測試結果','預算等主管確認']},
 monthly:{title:'月報',period:'示例 · 本月',complete:null,todo:['完成兩檔活動，下月一檔','客訴集中在出貨延遲'],decision:['出貨流程下月初再討論']}
};
let selectedTone=0,selectedReport='daily';
const qs=s=>document.querySelector(s),qsa=s=>[...document.querySelectorAll(s)];
function renderReply(){const value=scenarios[qs('#scenario').value];qs('#incoming').textContent=value.text;qsa('[data-tone]').forEach((b,i)=>{b.textContent=value.tones[i];b.classList.toggle('active',i===selectedTone);b.setAttribute('aria-pressed',String(i===selectedTone));});qs('#reply-output').textContent=value.replies[selectedTone];qs('#copy-status').textContent='';}
qsa('[data-tone]').forEach(b=>b.addEventListener('click',()=>{selectedTone=Number(b.dataset.tone);renderReply();}));
qs('#scenario').addEventListener('change',()=>{selectedTone=0;renderReply();});
qs('#next-tone').addEventListener('click',()=>{selectedTone=(selectedTone+1)%3;renderReply();});
async function copyText(text,status){let copied=false;try{await navigator.clipboard.writeText(text);copied=true}catch(e){const el=document.createElement('textarea');el.value=text;el.setAttribute('readonly','');el.style.position='fixed';el.style.left='-9999px';document.body.appendChild(el);el.select();try{copied=document.execCommand('copy');}catch(err){}el.remove();}status.textContent=copied?'已複製，可自行貼到聊天視窗。':'無法自動複製，請長按文字手動複製。';}
qs('#copy-reply').addEventListener('click',()=>copyText(qs('#reply-output').textContent,qs('#copy-status')));
function renderReport(){const r=reports[selectedReport];const el=qs('#report-output');el.replaceChildren();const heading=document.createElement('h4');heading.textContent=r.title;el.append(heading);const p=document.createElement('p');p.textContent=r.period;el.append(p);[['要你處理的',r.complete],['重點',r.todo],['待辦',r.decision]].filter(x=>x[1]).forEach(([label,items])=>{const title=document.createElement('strong');title.textContent=label;const ul=document.createElement('ul');items.forEach(item=>{const li=document.createElement('li');li.textContent=item;ul.append(li);});el.append(title,ul);});qs('#report-status').textContent='';qsa('[data-report]').forEach(b=>{const active=b.dataset.report===selectedReport;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});}
qsa('[data-report]').forEach(b=>b.addEventListener('click',()=>{selectedReport=b.dataset.report;renderReport();}));
qs('#copy-report').addEventListener('click',()=>{const r=reports[selectedReport];copyText([r.title,r.period,...(r.complete?['要你處理的',...r.complete]:[]),'重點',...r.todo,'待辦',...r.decision].join('\n'),qs('#report-status'));});
const works=[['日報 01/01',[['完成',['官網 banner 改版，已上傳雲端','DM 印刷 1,000 份下單，8,500 元含運，1/5 到']],['問題',['陳小姐客訴已電話聯絡，賠償方案待主管決定']],['接下來',['準備下週一會議簡報，週日前交付']]]],['部門：行銷部　日期：01/01',[['一、今日完成',['官網 banner 改版，已上傳雲端','DM 印刷 1,000 份下單，8,500 元含運，1/5 到']],['二、未完成及原因',['陳小姐客訴，待主管決定賠償方案']],['三、明日計畫',['準備下週一會議簡報']]]]];
let form=0;
function renderWork(){const [h,parts]=works[form],el=qs('#work-output');el.replaceChildren();const t=document.createElement('h4');t.textContent=h;el.append(t);parts.forEach(([l,items])=>{const b=document.createElement('strong');b.textContent=l;const ul=document.createElement('ul');items.forEach(x=>{const li=document.createElement('li');li.textContent=x;ul.append(li)});el.append(b,ul)});qs('#work-status').textContent='';qsa('[data-form]').forEach((b,i)=>{b.classList.toggle('active',i===form);b.setAttribute('aria-pressed',String(i===form))})}
qsa('[data-form]').forEach(b=>b.addEventListener('click',()=>{form=Number(b.dataset.form);renderWork()}));
qs('#copy-work').addEventListener('click',()=>{const [h,p]=works[form];copyText([h,...p.flatMap(([l,i])=>[l,...i])].join('\n'),qs('#work-status'))});
qsa('[data-seats]').forEach(b=>b.addEventListener('click',()=>{qs('#boss-price').textContent=String(Number(b.dataset.seats)*39);qsa('[data-seats]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))})}));
function setDemo(name){qsa('[data-demo]').forEach(button=>{const active=button.dataset.demo===name;button.classList.toggle('active',active);button.setAttribute('aria-selected',String(active));});qs('#demo-work').hidden=name!=='work';qs('#demo-reply').hidden=name!=='reply';qs('#demo-report').hidden=name!=='report';}
qsa('[data-demo]').forEach(b=>b.addEventListener('click',()=>setDemo(b.dataset.demo)));
qsa('[data-demo-tab]').forEach(a=>a.addEventListener('click',()=>setDemo(a.dataset.demoTab)));
qs('#assistant-name').addEventListener('input',e=>{const n=e.target.value.trim()||'回回';qs('#name-display').textContent=n;qs('#demo-assistant').textContent=n+(n==='回回'?' HuiHui':' · HuiHui');});
qsa('[data-avatar]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.avatar;qsa('[data-avatar]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});qs('.avatar-area').dataset.avatarStyle=v;qs('.tiny-avatar').dataset.avatarStyle=v;}));
const dialog=qs('#join-dialog');qsa('[data-join]').forEach(b=>b.addEventListener('click',()=>dialog.showModal()));qs('.dialog-close').addEventListener('click',()=>dialog.close());qs('#dialog-demo').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const menu=qs('.menu-toggle'),nav=qs('.nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'關閉選單':'開啟選單')});qsa('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','開啟選單')}));
renderReply();renderReport();renderWork();setDemo('work');
