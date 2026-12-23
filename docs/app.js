const urls=["https://jdxxgk.jhun.edu.cn/92/e1/c5235a234209/page.htm","https://yanzhao.bjut.edu.cn/info/1019/18198.htm","https://xxgk.shiep.edu.cn/_upload/article/files/2b/48/584bed914229b5acda896b77d040/e0d6f0fd-d03a-4179-859f-79e15e06003c.pdf#page=11","https://yjsb.sie.edu.cn/__local/9/C8/38/BE52A44A19D7D063F22F2621919_14AC3B16_201D7.pdf#page=1","https://site.gdupt.edu.cn/jsjxy/info/1105/3323.htm","https://ie.zjut.edu.cn/jsp/news.jsp?neId=18469","https://yz.neu.edu.cn/2025/1009/c5933a293436/pagem.htm","https://yzb.nwpu.edu.cn/__local/8/B0/B5/14CF80A60BF4DCDBAAEC25077E4_3B451FA3_190D0A.pdf#page=13"]
const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),names=['数学','英语','专业课'],esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),date=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,0)+'-'+String(d.getDate()).padStart(2,0),today=()=>date(new Date()),data=JSON.parse(localStorage.yanji||'null')||{logs:[],goal:[120,60,90],course:'自动控制原理',fav:[]},save=()=>localStorage.yanji=JSON.stringify(data)
let page=0
const paths=['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M5 3h15v18H5zM3 7h4M3 12h4M3 17h4M10 8h6M10 12h5','M2 9l10-6 10 6-10 5zM6 12v6q6 5 12 0v-6M22 9v8','M3 5h18v16H3zM7 3v4M17 3v4M3 10h18','M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 0-4-2-9 0zM12 6v14','M5 5h14v14H5zM9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3','M3 6h7M14 6h7M3 18h3M10 18h11M10 4h4v4h-4zM6 16h4v4H6z']
const icon=(i,w=18)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
function modal(title,html,fn){dlg.innerHTML='<form><div class=row><h3>'+title+'</h3><button type=button onclick="dlg.close()">✕</button></div>'+html+'<button class=green style="width:100%">保存</button></form>';dlg.querySelector('form').onsubmit=e=>{e.preventDefault();fn(Object.fromEntries(new FormData(e.target)));save();dlg.close();render(page)};dlg.showModal()}
function opts(a,i){return a.map((v,j)=>'<option value="'+j+'" '+(j==i?'selected':'')+'>'+v+'</option>').join('')}
function edit(s=0,id=-1){let r=data.logs[id]||{s,d:today(),m:45,n:''};modal(id<0?'记录学习':'修改记录','<label>科目<select name=s>'+opts([...names.slice(0,2),'专业课 · '+esc(data.course)],r.s)+'</select></label><label>学习日期<input name=d type=date required max="'+today()+'" value="'+r.d+'"></label><label>学习时长（分钟）<input name=m type=number min=1 max=1440 required value="'+r.m+'"></label><label>学习内容<textarea name=n rows=3 maxlength=600 placeholder="今天学了什么？有哪些需要复习的知识点？">'+esc(r.n)+'</textarea></label>'+(id>=0?'<button type=button onclick="removeRow('+id+')">删除记录</button>':''),o=>{o.s=+o.s;o.m=+o.m;o.course=o.s===2?(r.course||data.course):'';data.logs.splice(id<0?0:id,id<0?0:1,o)})}
function removeRow(i){if(confirm('确定删除这条学习记录？')){data.logs.splice(i,1);save();dlg.close();render(page)}}
function goals(){modal('学习设置',names.map((v,i)=>'<label>'+v+'每日目标（分钟）<input required type=number min=1 max=1440 name="'+i+'" value="'+data.goal[i]+'"></label>').join('')+'<label>专业课名称<input name=c required maxlength=28 value="'+esc(data.course)+'"></label>',o=>{data.goal=names.map((_,i)=>+o[i]);data.course=o.c.trim()||'自动控制原理'})}
const sum=a=>a.reduce((n,r)=>n+r.m,0),time=m=>(m>=60?'<b>'+Math.floor(m/60)+'</b>小时 ':'')+'<b>'+m%60+'</b>分钟'
function render(p){page=p;$('nav').innerHTML=['学习概览','学习记录','0854 择校'].map((v,i)=>'<button class="'+(p===i?'on':'')+'" onclick="render('+i+')">'+icon(i)+v+'</button>').join('')
let now=new Date(),a=data.logs.filter(r=>r.d===today()),days=new Set(data.logs.map(r=>r.d)),week=new Date();week.setDate(now.getDate()-(now.getDay()+6)%7)
if(!p)main.innerHTML='<div class=hero><div class=flex>'+icon(3)+now.toLocaleDateString('zh-CN',{year:'numeric',month:'long',day:'numeric',weekday:'long'})+'</div><h1>今天，也向目标近一步</h1><div class=metrics>'+['今日学习','本周学习','累计学习'].map((v,i)=>'<div><small>'+v+'</small><br>'+[time(sum(a)),time(sum(data.logs.filter(r=>r.d>=date(week)))),'<b>'+days.size+'</b>天'][i]+'</div>').join('')+'</div></div><div class=row><h2>今日科目</h2><button onclick="goals()">'+icon(6)+'设置目标</button></div><div class=grid>'+names.map((v,i)=>{let n=sum(a.filter(r=>r.s===i)),pct=Math.round(n/data.goal[i]*100);return '<article style="'+['--bg:#edf5ff;--lite:#d7e9ff;--c:#3775cc','--bg:#fff6e6;--lite:#ffebbf;--c:#c67a15','--bg:#f4efff;--lite:#e6dbff;--c:#8055cd'][i]+'"><div class=row><div class=flex><i>'+(i?icon(i+3,25):'ƒx')+'</i><div><h3>'+v+'</h3><small>'+['高数 · 线代','词汇 · 阅读',esc(data.course)][i]+'</small></div></div><button onclick="edit('+i+')">＋ 记录</button></div><div class=row><div><b>'+n+'</b><small> / '+data.goal[i]+' 分钟</small></div><small style="color:var(--c)">'+pct+'%</small></div><aside><div style="width:'+pct+'%"></div></aside></article>'}).join('')+'</div><section><div class=row><h2>最近学习记录</h2><button onclick="render(1)">查看全部</button></div><div id=list></div></section>'
if(p===1)main.innerHTML='<h2>学习记录</h2><div class=filters><select id=sub onchange="logs()">'+opts(['全部科目',...names],0)+'</select><input aria-label="筛选日期" type=date id=day onchange="logs()"><button onclick="render(1)">重置</button></div><section id=list></section>'
if(p===2)main.innerHTML='<h2>0854 电子信息 · 择校库</h2><p>以控制工程为主，按院校招生年份分别展示。初试均含 101 思想政治理论，计划数不等于最终录取数。</p><div class=filters><input id=q placeholder="搜索学校、城市、专业或代码" oninput="schools()"><select id=exam onchange="schools()">'+opts(['全部专业课','仅自动控制原理','其他相关科目'],0)+'</select><select id=math onchange="schools()">'+opts(['全部公共课','数一英一','数二英二'],0)+'</select><button id=fav onclick="this.classList.toggle(\'on\');schools()">☆ 只看收藏</button></div><section id=list></section>'
main.innerHTML+='<footer><small>记录与收藏保存在当前浏览器 · </small><button onclick="backup()">导出备份</button><button onclick="document.getElementById(\'import-file\').click()">导入备份</button><input type=file id=import-file accept=".json,application/json" style="display:none" onchange="importBackup(this)"></footer>';p===2?schools():logs()}
function logs(){let a=data.logs.filter(r=>(!+$('#sub')?.value||r.s+1==$('#sub').value)&&(!$('#day')?.value||r.d==$('#day').value)).sort((a,b)=>b.d.localeCompare(a.d));$('#list').innerHTML=(page?'<small>共 '+a.length+' 条 · 合计 '+sum(a)+' 分钟</small>':'')+(a.length?a.slice(0,page?a.length:5).map(r=>'<div class="row entry"><div style="flex:1;min-width:120px">'+names[r.s]+' <small>'+r.d+' '+esc(r.course)+'</small><div style="white-space:pre-wrap">'+esc(r.n)+'</div></div>'+r.m+' 分钟<button onclick="edit(0,'+data.logs.indexOf(r)+')">编辑</button></div>').join(''):'<div class=empty>'+icon(1,36)+(data.logs.length?'没有符合条件的记录':'还没有学习记录，点击「＋ 记录学习」开始吧')+'</div>')}
function backup(){let a=document.createElement('a');a.download='研迹-'+today()+'.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
const rows=[
...[ '085406 控制工程','085407 仪器仪表工程','085410 人工智能'].map(v=>[0,'江汉大学','武汉','807','—','智能制造学院 · 复试控制系统综合',v]),
[1,'北京工业大学','北京','821','97','3 年 · 8000 元/学年 · 含重点实验室 3 人'],
[2,'上海电力大学','上海','830','63（含推免）','自动化工程学院 · 复试可选单片机原理及应用或过程控制系统设计'],
[3,'沈阳工程学院','沈阳','831','10','自动化学院 · 复试电子技术基础（模拟与数字）'],
[4,'广东石油化工学院','茂名','802','—','计算机学院 · 模式识别与智能系统 · 复试电路'],
[7,'西北工业大学','西安','821','1（仅此条目）','动力与能源学院方向 · 复试动力与能源专业综合'],
[5,'浙江工业大学','杭州','828','—','信息工程学院 · 初试调整公告',undefined,'自动控制理论'],
[6,'东北大学','沈阳','839','—','01 控制工程方向 · 注意过程控制部分',undefined,'自动控制原理及过程控制']]
function star(i){let f=data.fav;f.includes(i)?f.splice(f.indexOf(i),1):f.push(i);save();schools()}
function schools(){let items=rows.map(([k,name,city,c,num,n,major='085406 控制工程',subject='自动控制原理'],i)=>{
let liked=data.fav.includes(i),m=[4,5].includes(k)?1:2,year=k?2026:2027
if(![name,city,c,major,subject,n,year].join('').includes($('#q').value.trim())||($('#fav').classList.contains('on')&&!liked)||(+$('#exam').value&&+$('#exam').value!==(k===5||k===6?2:1))||(+$('#math').value&&+$('#math').value!==m))return ''
return '<tr><td><button aria-label="收藏'+name+major+'" onclick="star('+i+')"><b>'+(liked?'★':'☆')+'</b></button></td><td><strong style="font-size:16px;letter-spacing:0">'+name+'</strong><br><small>'+city+' · '+year+'</small></td><td>'+major+'<br><small>'+ (m===1?'301 数一 · 201 英一':'302 数二 · 204 英二')+'</small></td><td>'+c+' '+subject+'</td><td>'+num+'</td><td style="white-space:normal;min-width:180px"><small>'+n+'</small><br><a target=_blank rel=noopener href="'+urls[k]+'">院校原文</a></td></tr>'}).filter(Boolean)
$('#list').innerHTML='<p>共 '+items.length+' 个专业条目 <small> · 横滑查看详情 · — 表示未收录</small></p>'+(items.length?'<div class=scroll><table><tr><th>收藏</th><th>院校 / 年份</th><th>专业 / 公共课</th><th>初试专业课</th><th>拟招人数</th><th>详情与来源</th></tr>'+items.join('')+'</table></div>':'没有匹配的条目')+'<p><small>手动整理的历年样本，不实时更新。报考前请查看目标年份招生目录和考试大纲，同名科目的范围也可能不同。</small></p>'}
function validateBackup(raw){
  const validMinutes=n=>Number.isInteger(n)&&n>=1&&n<=1440
  if(!raw||!Array.isArray(raw.logs)||!Array.isArray(raw.goal)||raw.goal.length!==3||!raw.goal.every(validMinutes)||typeof raw.course!=='string'||!raw.course.trim()||raw.course.length>28||!Array.isArray(raw.fav))throw Error('备份格式不正确')
  const logs=raw.logs.map(r=>{
    if(!r||!Number.isInteger(r.s)||r.s<0||r.s>2||typeof r.d!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(r.d)||Number.isNaN(Date.parse(r.d))||new Date(r.d).toISOString().slice(0,10)!==r.d||r.d>today()||!validMinutes(r.m)||typeof r.n!=='string'||r.n.length>600||!(r.course===undefined||typeof r.course==='string'&&r.course.length<=28))throw Error('备份包含无效的学习记录')
    return {s:r.s,d:r.d,m:r.m,n:r.n,course:r.s===2?(r.course||raw.course):''}
  })
  if(!raw.fav.every(i=>Number.isInteger(i)&&i>=0&&i<rows.length))throw Error('备份包含无效的院校收藏')
  return {logs,goal:[...raw.goal],course:raw.course,fav:[...new Set(raw.fav)]}
}
async function importBackup(input){
  const file=input.files?.[0];if(!file)return
  try{
    if(file.size>5*1024*1024)throw Error('备份文件超过 5 MB')
    const clean=validateBackup(JSON.parse(await file.text()))
    if(!confirm('导入 '+clean.logs.length+' 条学习记录？此操作将替换当前记录、目标和收藏，请先导出当前备份。'))return
    localStorage.yanji=JSON.stringify(clean)
    Object.assign(data,clean)
    render(page)
    alert('备份导入成功')
  }catch(e){alert('无法导入备份：'+e.message)}finally{input.value=''}
}
render(0)
