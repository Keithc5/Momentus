import {localDate,uid,weekdays,type Programme,type Workout} from './model.ts';

const splits:Record<string,[string,number,string[]][]>={
 'Full body':[
  ['Full body A',0,['squat','bench-press','seated-row']],
  ['Full body B',3,['rdl','overhead-press','lat-pulldown']]
 ],
 'Upper / lower':[
  ['Upper A',0,['bench-press','seated-row','lateral-raise']],
  ['Lower A',1,['squat','leg-curl','calf-raise']],
  ['Upper B',3,['overhead-press','lat-pulldown','db-bench']],
  ['Lower B',4,['rdl','leg-press','hip-thrust']]
 ],
 'Push / pull / legs':[
  ['Push',0,['bench-press','overhead-press','triceps-pushdown']],
  ['Pull',2,['lat-pulldown','seated-row','biceps-curl']],
  ['Legs',4,['squat','rdl','calf-raise']]
 ]
};
export const templates=Object.keys(splits);
export function fromTemplate(name:string):Programme{
 return {id:uid(),name,archived:false,sequential:true,
  sessions:splits[name].map(([title,day,ids])=>({
   id:uid(),name:title,day,items:ids.map(exerciseId=>({exerciseId,sets:3,target:'8-12'}))
  }))};
}

// Only completed workouts move the rotation. Missed slots never advance it.
export function schedule(p:Programme,history:Workout[],now=new Date()){
 if(p.archived)return [];
 const today=localDate(now);
 const day=(now.getDay()+6)%7;
 const sessions=p.sessions;
 const logs=history.filter(w=>w.date<=today && sessions.some(s=>s.id===w.sessionId));
 if(!p.sequential)return sessions.filter(s=>s.day===day).map(s=>({
  session:s,when:'Today',done:logs.some(w=>w.date===today&&w.sessionId===s.id)
 }));
 const last=logs.reduce<Workout|undefined>((a,w)=>!a||w.date>=a.date?w:a,undefined);
 const next=sessions[(sessions.findIndex(s=>s.id===last?.sessionId)+1)%sessions.length];
 const days=sessions.map(s=>s.day);
 const offset=Array.from({length:7},(_,i)=>i+(last?.date===today?1:0))
  .find(n=>days.includes((day+n)%7))!;
 return [{session:next,when:offset?'Next · '+weekdays[(day+offset)%7]:'Today',done:false}];
}
