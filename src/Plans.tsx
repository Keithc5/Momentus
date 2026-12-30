import {templates,fromTemplate} from './schedule.ts';
import {useState} from 'react';
import {uid, weekdays, validProgramme, type Programme, type Session, type Exercise} from './model.ts';

const session=(day:number):Session=>({id:uid(),day,name:'',items:[]});
type Props={
 plans:Programme[];
 all:Exercise[];
 busy:boolean;
 save:(p:Programme)=>void;
 start:(p:Programme,s:Session)=>void;
};
export function Plans({plans,all,busy,save,start}:Props){
 const [edit,setEdit]=useState<Programme|null>(null);
 const [invalid,setInvalid]=useState(false);
 const begin=(p:Programme|null)=>{setEdit(p);setInvalid(false);window.scrollTo(0,0)};
 if(!edit)return <>
  <div className="page-title"><h2>Programmes</h2>
   <button className="primary" onClick={()=>begin({id:uid(),name:'',archived:false,sessions:[session(0)]})}>+ New plan</button>
  </div>
  {!plans.length&&<div className="hero"><h3>Build your training week</h3><p>Choose your training days and set targets. Start any session here or find today’s sessions in Training.</p></div>}
  <details className="panel"><summary>Start from a template</summary>
   <p className="muted">Choose a split, then customise the days and exercises before saving.</p>
   <div className="slot">{templates.map(name=><button key={name} className="secondary" onClick={()=>begin(fromTemplate(name))}>{name}</button>)}</div>
  </details>
  {busy&&<p>Save or discard your current workout before starting another.</p>}
  {plans.map(p=><article className="panel plan" key={p.id}>
   <p className="eyebrow">{p.archived?'Archived':p.sessions.length+' per week · '+(p.sequential?'Sequential':'Fixed')}</p>
   <h3>{p.name}</h3>
   {p.sequential&&<p>Training days · {[...p.sessions].sort((a,b)=>a.day-b.day).map(s=>weekdays[s.day]).join(', ')}</p>}
   {(p.sequential?p.sessions:[...p.sessions].sort((a,b)=>a.day-b.day)).map((s,index)=><div key={s.id} className="slot">
    <strong>{p.sequential?'Session '+(index+1):weekdays[s.day]} · {s.name}</strong>
    {s.items.map((i,k)=>{
     const ex=all.find(e=>e.id===i.exerciseId)!;
     return <div key={k} className="muted">{ex.name} · {i.sets} × {i.target} {ex.kind==='cardio'?'min':'reps'}</div>
    })}
    {!p.archived&&<button disabled={busy} className="secondary" onClick={()=>start(p,s)}>Start {s.name}</button>}
   </div>)}
   <div className="actions"><button className="text-button" onClick={()=>begin(p)}>Edit plan</button>
    <button className="text-button" onClick={()=>save({...p,archived:!p.archived})}>{p.archived?'Reactivate':'Archive'}</button></div>
  </article>)}
 </>;
 function patch(id:string,changes:Partial<Session>){
  setEdit(p=>p&&({...p,sessions:p.sessions.map(s=>s.id===id?{...s,...changes}:s)}));
 }
 return <>
  <div className="page-title"><h2>Weekly programme</h2><button className="secondary" onClick={()=>begin(null)}>Cancel</button></div>
  <label>Programme name<input placeholder="Strength block" value={edit.name} onChange={e=>setEdit({...edit,name:e.target.value})}/></label>
  <label>Schedule<select value={edit.sequential?'sequence':'fixed'} onChange={e=>setEdit({...edit,sequential:e.target.value==='sequence'})}>
   <option value="fixed">Fixed weekdays</option><option value="sequence">Sequential</option>
  </select></label>
  <p className="muted">{edit.sequential?'Choose one distinct training day per session. Sessions rotate in the order below. If you miss a day, the same session moves to your next training day. Starting a different session advances the rotation once saved.':'Each session repeats on its assigned weekday.'}</p>
  {edit.sessions.map((s,n)=><article className="panel plan" key={s.id}>
   <div className="section-title"><h3>Session {n+1}</h3>
    {edit.sessions.length>1&&<button className="text-button" onClick={()=>setEdit({...edit,sessions:edit.sessions.filter(x=>x!==s)})}>Remove day</button>}
   </div>
   <label>Session name<input placeholder="Upper body" value={s.name} onChange={e=>patch(s.id,{name:e.target.value})}/></label>
   <label>{edit.sequential?'Training day':'Weekday'}<select value={s.day} onChange={e=>patch(s.id,{day:Number(e.target.value)})}>{weekdays.map((d,k)=><option key={d} value={k}>{d}</option>)}</select></label>
   {s.items.map((i,k)=>{
    const ex=all.find(e=>e.id===i.exerciseId)!;
    const change=(changes:Partial<typeof i>)=>patch(s.id,{items:s.items.map(x=>x===i?{...i,...changes}:x)});
    return <div key={k} className="slot">
     <div className="section-title"><strong>{ex.name}</strong><button className="text-button" onClick={()=>patch(s.id,{items:s.items.filter(x=>x!==i)})}>Remove</button></div>
     <div className="dose"><label>Sets<input type="number" min="1" max="50" value={i.sets||''} onChange={e=>change({sets:Number(e.target.value)})}/></label>
     <label>{ex.kind==='cardio'?'Minutes':'Reps'} per set<input placeholder="8 or 8-12" value={i.target} onChange={e=>change({target:e.target.value.replace(/[–—]/g,'-')})}/></label></div>
    </div>
   })}
   <select aria-label="Add exercise" value="" onChange={e=>{
    const exerciseId=e.target.value;
    const cardio=all.find(x=>x.id===exerciseId)?.kind==='cardio';
    patch(s.id,{items:[...s.items,{exerciseId,sets:cardio?1:3,target:cardio?'20':'8-12'}]});
   }}><option disabled value="">+ Add exercise</option>{all.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select>
  </article>)}
  <button className="secondary" onClick={()=>setEdit({...edit,sessions:[...edit.sessions,session((edit.sessions.at(-1)!.day+1)%7)]})}>+ Add session</button>
  {edit.sequential&&new Set(edit.sessions.map(s=>s.day)).size!==edit.sessions.length&&<p role="alert">Choose different weekdays for sequential training. You can schedule up to seven sessions.</p>}
  {invalid&&<p role="alert">Name the programme and each session. Add at least one exercise per session with 1–50 sets and a positive whole number or range such as 8-12.</p>}
  <button className="primary" onClick={()=>{
   if(!validProgramme(edit,all)){setInvalid(true);return}
   save(edit);begin(null);
  }}>Save programme</button>
 </>;
}
