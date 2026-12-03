'use strict';

const cases = {
  bond: {category:'金融争议 · 委托理财合同纠纷',title:'陕西信合六家联社与建行陕西省分行委托理财合同纠纷案',intro:'陕西信合六家联社与相关证券营业部签订委托投资国债协议后，部分本金与收益未获归还。案件时间跨度较长，涉及主体关系复杂，取证和追偿存在困难。',work:'树理于2008年接受委托，组织团队梳理交易与主体关系，研究民事、刑事程序的衔接及证据取得路径，并随案件进展调整代理方案。案件历经一审、二审发回重审、重审、再次二审及最高人民法院再审审查。',result:'2015年11月，最高人民法院裁定驳回对方再审申请。据律所案例材料，最终为陕西信合挽回经济损失约人民币2.276亿元。',focus:'长期争议中的证据梳理、主体责任认定及诉讼路径设计。'},
  gold: {category:'民刑交叉 · 追赃挽损',title:'百亿假黄金骗贷案',intro:'案件涉及使用掺假黄金向河南、陕西等地金融机构质押贷款，涉案贷款规模达190亿元，涉及众多人员、企业及境内外资产。',work:'树理自2016年接受相关金融机构委托，持续参与财产线索调查、资产查封与处置相关法律工作，就民刑交叉、追赃挽损及境外资产问题提供法律服务。',result:'据2026年案例材料，部分刑事判决已经生效，案件仍处于执行等后续程序中。2026年3月27日，陈奕妙律师代理潼关联社参与涉外在逃人员违法所得没收程序，法院裁定没收涉外资产。',focus:'多主体、跨地域资产关系的梳理，以及长期追赃挽损工作的持续推进。'},
  mining: {category:'矿权投资 · 合同争议',title:'陕西东方能源与高能神府矿权合作合同纠纷案',intro:'双方围绕煤炭资源项目权益展开合作。东方能源支付1.6亿元后，矿权状态及项目履行产生争议，对方起诉要求继续履行并支付剩余款项。',work:'树理代理东方能源，梳理探矿权、采矿权、项目合作与合同履行关系，调整诉讼策略并提起反诉，围绕合同解除、根本违约等争议焦点提交证据与法律论证。',result:'一审驳回对方本诉，支持东方能源要求返还1.6亿元及利息的反诉请求；最高人民法院二审维持一审判决。',focus:'从项目真实履行状态出发，对交易背景、合同目的与关键权利变化进行综合分析。'},
  property: {category:'房地产 · 合作开发',title:'绿地集团西安盛都置业与西安碧江置业合作开发房地产纠纷案',intro:'双方就合作开发项目产生争议。一审判决要求绿地盛都置业向对方转让项目公司50%股权，绿地委托树理代理二审及后续程序。',work:'任向玲、何宏斌律师梳理合作背景及证据，向二审法院提出代理意见，推动案件发回重审，并在后续诉讼中就双方合作与责任承担进行沟通。',result:'一审重审改判绿地盛都置业无需向对方转让项目公司股权，仅酌定承担部分违约金。',focus:'在二审与重审中重新梳理交易实质，将法律分析与争议化解相结合。'},
  trust: {category:'信托 · 债权实现',title:'神木农商行与青云集团、华融信托相关信托纠纷案',intro:'神木农商行通过单一资金信托项目投资1亿元。资金使用方经营困难，项目本息逾期，债权实现面临障碍。',work:'树理代理后，采取财产保全措施，梳理合同权责与资金关系，通过债权转让明确直接债权人身份及相应担保权利，再行推进诉讼。',result:'北京二中院、北京高院支持诉请，判决青云集团及担保人偿还本金1亿元及相应利息、罚息和复利。',focus:'通过债权结构与诉讼主体的分析，为后续追偿及执行明确路径。'},
  quality: {category:'商事争议 · 产品质量',title:'榆林尚恒与亚士建材买卖及产品质量纠纷案',intro:'因建材货款及产品质量产生争议。供货方主张228万元未付货款及违约金，而买方因证据留存不完整，在证明产品质量损失方面存在困难。',work:'何宏斌、汪志繁律师现场调查并补充合同、沟通记录、照片及财务等证据，围绕买卖合同与产品质量争议分别设计诉讼方案，持续推动协商。',result:'双方最终以榆林尚恒支付39万元达成和解，并分别撤诉。',focus:'补强证据、分析管辖及诉讼安排，为商事争议的实质解决创造条件。'},
  administrative: {category:'行政诉讼 · 土地争议',title:'陕西大河实业与泾河新城管委会行政处罚案',intro:'企业因历史招商引资项目用地遭行政处罚，面临退还土地、拆除设施及罚款。企业认为用地具有历史审批依据，请求撤销处罚。',work:'任向玲律师梳理项目历史文件、用地手续及行政处罚程序，调取相关证据，结合诉讼、谈判等方式推进争议解决。',result:'据律所案例材料，西安铁路运输法院两次判决撤销相关行政处罚决定。',focus:'对历史形成的交易与审批关系进行系统梳理，并审查行政行为的事实和程序依据。'}
};

const people = {
  zhao:{name:'赵振凯',role:'律师',education:'西北政法大学法学本科毕业，1994年起执业。',paragraphs:['曾从事法学教学及军队律师工作，2004年起在陕西树理律师事务所执业。长期办理合同、担保、金融、投资、房地产、股权及公司改制等法律事务。','曾代理陕西六家信合与建行陕西省分行委托理财合同纠纷等复杂案件，并为金融机构及企业提供常年法律顾问服务，涉及内控、投资、日常运营、劳动管理与合规事务。'],areas:'合同与担保、金融投资、公司事务、复杂争议解决、企业法律顾问。'},
  ren:{name:'任向玲',role:'主任 · 合伙人',education:'西北政法大学毕业，诉讼法学硕士。',paragraphs:['曾为陕西省农村信用社联合社、秦农银行、陕西金控集团、延安车村煤业集团、绿地集团西北事业部等机构和企业提供诉讼及非诉法律服务。','长期处理争议标的较大、关系复杂的民商事诉讼及执行案件，在金融业务、不良资产处置、合同及房地产纠纷等领域积累了实务经验；参与企业合同审查、制度建设、培训与商业谈判等顾问工作。'],areas:'银行与金融、民商事诉讼、不良资产处置、合同纠纷、企业法律顾问。'},
  he:{name:'何宏斌',role:'合伙人',education:'2011年毕业于中南财经政法大学。',paragraphs:['曾在酒泉钢铁集团法务及律师事务部门工作，2015年底起在陕西树理律师事务所执业，历任专职律师、合伙人。','曾参与金融借款、矿权投资、公司股权及房地产合作等诉讼与非诉法律事务，具有企业法务与律师执业相结合的经验，注重在复杂案件中梳理事实、证据及程序路径。'],areas:'民商事争议、民刑交叉、金融经济类案件、强制执行及衍生争议、常年与专项法律顾问。'},
  wang:{name:'汪志繁',role:'律师',education:'2011年毕业于中南财经政法大学法学院。具有注册税务师、中级会计师、中级经济师及高级企业合规师等专业背景。',paragraphs:['曾长期从事记账、审计及涉税服务工作，具有法律与财税相结合的知识和实践积累。','曾作为自然资源部门常驻法律顾问及政府顾问律师团成员，参与多个部门的重大项目谈判、法律咨询及相关制度起草，办理行政、民事、刑事及非诉法律事务。'],areas:'行政诉讼、企业合规、涉税法律事务、政府及企业法律顾问。'},
  chen:{name:'陈奕妙',role:'律师',education:'西安财经大学毕业，经济法学硕士，具有金融专业背景。',paragraphs:['曾为曲江大雁塔景区管理有限公司、西安机电信息研究所及中小企业提供常年法律服务，代理诉讼与非诉法律事务。','业务涉及民商事争议、企业合规、合同及劳动人事事务。持续参与潼关“519”黄金骗贷案追赃挽损工作，并代理相关金融机构案件。'],areas:'公司业务、合同纠纷、劳动人事争议、企业合规、合同起草审核。'},
  hexb:{name:'贺雪波',role:'合伙人',education:'法学本科学历，2008年毕业于解放军西安政治学院。',paragraphs:['长期从事公司法律诉讼及非诉工作，为企业提供风险评估、收购法律意见、尽职调查及可行性分析等专项服务。','曾服务城市投资、能源、交通及金融等行业的机构和企业，办理金融借款、公司及房地产相关争议，具有诉讼、仲裁与非诉代理经验。'],areas:'公司民商事诉讼与仲裁、建筑房地产、金融与资本业务、合同与非诉服务。'},
  bo:{name:'薄舒心',role:'实习律师',education:'法学本科毕业，已取得法律职业资格。',paragraphs:['曾在西安市未央区人民法院立案庭、执行局及商事调解机构参与案件办理，具有合同纠纷、民间借贷、劳动争议及企业非诉业务经验。','实习期间参与两家医疗器械企业的常年法律顾问工作，其中一家进入华熙生物相关医美产品前五大经销商名单；现主要为该企业提供合同审查、经营合规及法律风险防控服务。','同时关注法律与人工智能的交叉研究，论文获HHAI 2026国际研讨会发表，并受邀赴比利时布鲁塞尔参加会议，英文可作为其工作语言完成论文展示与汇报。','她注重将法律专业能力与企业实际需求相结合，是一名兼具实务经验、研究能力与国际视野的青年法律从业者。'],areas:'合同审查、经营合规、企业法律风险防控、法律与人工智能交叉研究。'}
};

const dialog=document.querySelector('#detail-dialog');
const dialogContent=document.querySelector('#dialog-content');
const dialogKicker=document.querySelector('#dialog-kicker');
let dialogOpener=null;
const escapeHTML=(value)=>value.replace(/[&<>"']/g,(ch)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const paragraph=(value)=>`<p>${escapeHTML(value)}</p>`;

function openDialog(content,kicker,opener){
  dialogOpener=opener;
  dialogContent.innerHTML=content;
  dialogKicker.textContent=kicker;
  document.body.classList.add('modal-open');
  dialog.showModal();
  dialog.scrollTop=0;
}
document.querySelectorAll('[data-case]').forEach((button)=>button.addEventListener('click',()=>{
  const entry=cases[button.dataset.case];
  if(!entry)return;
  openDialog(`<h2 id="dialog-title">${escapeHTML(entry.title)}</h2><h3>案件背景</h3>${paragraph(entry.intro)}<h3>树理的工作</h3>${paragraph(entry.work)}<div class="detail-result"><strong>办理结果与进展</strong>${paragraph(entry.result)}</div><h3>专业关注</h3>${paragraph(entry.focus)}<p class="detail-note">根据律所提供的2026年案例材料整理，内容为过往办案经历摘要。个案结果取决于具体事实、证据与法律适用，不构成对其他案件结果的承诺。</p>`,entry.category,button);
}));
document.querySelectorAll('[data-person]').forEach((button)=>button.addEventListener('click',()=>{
  const entry=people[button.dataset.person];
  if(!entry)return;
  openDialog(`<h2 id="dialog-title">${escapeHTML(entry.name)}</h2><span class="dialog-role">${escapeHTML(entry.role)}</span>${paragraph(entry.education)}${entry.paragraphs.map(paragraph).join('')}<h3>业务与研究方向</h3>${paragraph(entry.areas)}`,'专业团队 · SHULI LAW FIRM',button);
}));
document.querySelectorAll('.dialog-close,.dialog-done').forEach((button)=>button.addEventListener('click',()=>dialog.close()));
let pointerOnBackdrop=false;
dialog.addEventListener('pointerdown',(event)=>{const box=dialog.getBoundingClientRect();pointerOnBackdrop=event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom;});
dialog.addEventListener('click',(event)=>{if(pointerOnBackdrop&&event.target===dialog)dialog.close();pointerOnBackdrop=false;});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');dialogOpener?.focus({preventScroll:true});});

document.querySelectorAll('[data-filter]').forEach((button)=>button.addEventListener('click',()=>{
  const selected=button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach((item)=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
  let count=0;
  document.querySelectorAll('.case-card').forEach((card)=>{card.hidden=selected!=='all'&&card.dataset.category!==selected;if(!card.hidden)count++;});
  document.querySelector('#filter-status').textContent=`${button.textContent}，显示${count}个案例`;
}));

const menuButton=document.querySelector('.menu-toggle');
const menu=document.querySelector('#navigation');
function closeMenu(){menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.querySelector('.sr-only').textContent='打开导航菜单';}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menu.classList.toggle('open',open);menuButton.querySelector('.sr-only').textContent=open?'关闭导航菜单':'打开导航菜单';});
menu.querySelectorAll('a').forEach((link)=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',(event)=>{if(event.key==='Escape'&&menu.classList.contains('open')){closeMenu();menuButton.focus();}});
document.addEventListener('click',(event)=>{if(!event.target.closest('.header'))closeMenu();});
window.matchMedia('(min-width: 801px)').addEventListener('change',(event)=>{if(event.matches)closeMenu();});

if('IntersectionObserver' in window){
  const observer=new IntersectionObserver((entries)=>{for(const entry of entries){if(entry.isIntersecting){menu.querySelectorAll('a').forEach((link)=>{if(link.hash===`#${entry.target.id}`)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}}},{rootMargin:'-15% 0px -55% 0px',threshold:0});
  document.querySelectorAll('main>section[id]').forEach((section)=>observer.observe(section));
}

let toastTimer;
function toast(message){const element=document.querySelector('#toast');element.textContent=message;element.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>element.classList.remove('show'),3200);}
const address='陕西省西安市曲江新区商通大道6号曲江智慧大厦7楼709室';
document.querySelector('#copy-address').addEventListener('click',async()=>{
  try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(address);}else{const field=document.createElement('textarea');field.value=address;field.setAttribute('readonly','');field.style.cssText='position:fixed;top:0;left:-9999px';document.body.append(field);field.select();const copied=document.execCommand('copy');field.remove();if(!copied)throw new Error('copy failed');}toast('办公地址已复制');}catch{openDialog(`<h2 id="dialog-title">办公地址</h2>${paragraph(address)}<p>请长按或选中文字，复制办公地址。</p>`,'到访树理',document.querySelector('#copy-address'));}
});
document.querySelector('#save-contact').addEventListener('click',()=>{
  const escapeVcard=(value)=>value.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
  const lines=['BEGIN:VCARD','VERSION:3.0','N:;陕西树理律师事务所;;;','FN:陕西树理律师事务所','ORG:陕西树理律师事务所',`ADR;TYPE=WORK:;;${escapeVcard(address)};;;;`,'NOTE:成立于2004年，专注金融、公司及民商事复杂争议解决。'];
  if(location.protocol==='https:')lines.push(`URL:${location.origin}${location.pathname}`);
  lines.push('END:VCARD');
  const blob=new Blob(['\uFEFF'+lines.join('\r\n')+'\r\n'],{type:'text/vcard;charset=utf-8'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='陕西树理律师事务所.vcf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('地址卡已生成，可保存至通讯录');
});
document.querySelector('#year').textContent=String(new Date().getFullYear());
