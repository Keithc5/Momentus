export const groups = ['Chest','Shoulders','Back','Arms','Legs','Core','Cardio'] as const;
export type Group = typeof groups[number];
export type Exercise = {id:string; name:string; groups:Group[]; kind:'strength'|'cardio'; custom?:boolean};
export type SetEntry = {id:string; weight:number|null; reps:number|null; done:boolean; minutes?:number|null; distance?:number|null};
export type ExerciseLog = {target?:string; id:string; exerciseId:string; name:string; sets:SetEntry[]; notes:string; kind:'strength'|'cardio'; legacy?:unknown};
export type Workout = {sessionId?:string; id:string; date:string; name:string; location:string; notes:string; exercises:ExerciseLog[]};
export type State = {programmes?:Programme[]; version:1; userId:string; customExercises:Exercise[]; workouts:Workout[]; draft:Workout|null; importedLegacyIds:string[]};
export const uid = () => crypto.randomUUID();
export function localDate(d=new Date()) {return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const item = (id:string,name:string,g:Group[],kind:Exercise['kind']='strength'):Exercise => ({id,name,groups:g,kind});
export const library:Exercise[] = [
 item('bench-press','Bench press',['Chest','Shoulders','Arms']),item('incline-press','Incline bench press',['Chest','Shoulders']),item('db-bench','Dumbbell bench press',['Chest','Shoulders']),item('chest-press','Chest press',['Chest','Arms']),item('pec-deck','Pec deck',['Chest']),item('push-up','Push-up',['Chest','Shoulders','Core','Arms']),item('cable-fly','Cable fly',['Chest']),
 item('overhead-press','Overhead press',['Shoulders','Arms']),item('shoulder-press','Shoulder press',['Shoulders','Arms']),item('lateral-raise','Lateral raise',['Shoulders']),item('rear-delt-fly','Rear delt fly',['Shoulders','Back']),item('face-pull','Face pull',['Shoulders','Back']),
 item('lat-pulldown','Lat pulldown',['Back','Arms']),item('pull-up','Pull-up',['Back','Arms']),item('seated-row','Seated row',['Back','Arms']),item('bent-over-row','Bent-over row',['Back','Arms']),item('db-row','Dumbbell row',['Back','Arms']),item('deadlift','Deadlift',['Back','Legs','Core']),item('toe-rows','Cross-body kettlebell toe rows',['Back','Core','Legs']),
 item('biceps-curl','Biceps curl',['Arms']),item('hammer-curl','Hammer curl',['Arms']),item('triceps-pushdown','Triceps pushdown',['Arms']),item('triceps-extension','Triceps extension',['Arms']),item('dip','Dip',['Arms','Chest','Shoulders']),item('wrist-extension','Wrist extension',['Arms']),
 item('squat','Squat',['Legs','Core']),item('goblet-squat','Goblet squat',['Legs','Core']),item('leg-press','Leg press',['Legs']),item('leg-extension','Leg extension',['Legs']),item('leg-curl','Leg curl',['Legs']),item('calf-raise','Calf raise',['Legs']),item('lunge','Single-leg reverse lunge',['Legs','Core']),item('rdl','Romanian deadlift',['Legs','Back']),item('hip-thrust','Hip thrust',['Legs']),item('kb-swing','Kettlebell swing',['Legs','Core','Back']),item('hack-squat','Hack squat',['Legs']),item('squat-calf','Squat and calf raise superset',['Legs']),
 item('plank','Plank',['Core']),item('crunch','Crunch',['Core']),item('dead-bug','Dead bug',['Core']),item('pallof-press','Pallof press',['Core']),item('leg-raise','Leg raise',['Core']),item('bird-dog','Bird dog',['Core','Back']),
 item('running','Running',['Cardio'],'cardio'),item('rowing','Rowing',['Cardio','Back'],'cardio'),item('cycling','Cycling',['Cardio'],'cardio'),item('walking','Walking',['Cardio'],'cardio'),item('cross-trainer','Cross trainer',['Cardio'],'cardio')
];
export const emptyState=():State=>({version:1,userId:uid(),customExercises:[],workouts:[],draft:null,importedLegacyIds:[]});
export const blankSet=(weight:number|null=null):SetEntry=>({id:uid(),weight,reps:null,done:false});
export const newWorkout=(date=localDate()):Workout=>({id:uid(),date,name:'Workout',location:'',notes:'',exercises:[]});
export const newExercise=(e:Exercise):ExerciseLog=>({id:uid(),exerciseId:e.id,name:e.name,kind:e.kind,sets:e.kind==='cardio'?[{...blankSet(),minutes:null,distance:null}]:[blankSet(),blankSet(),blankSet()],notes:''});
export const validSet=(s:SetEntry,kind:ExerciseLog['kind'])=>kind==='cardio'?Number.isFinite(s.minutes)&&s.minutes!>0&&(s.distance==null||Number.isFinite(s.distance)&&s.distance>=0):Number.isInteger(s.reps)&&s.reps!>0&&(s.weight==null||Number.isFinite(s.weight)&&s.weight>=0);
export function completedWorkout(w:Workout):Workout {
 return {...w,exercises:w.exercises.map(e=>({...e,sets:e.sets.filter(s=>s.done&&validSet(s,e.kind))})).filter(e=>e.sets.length)};
}
export function previousSets(state:State,exerciseId:string,before:string,excludeId?:string,location?:string) {
 const prior=state.workouts.filter(w=>w.date<=before&&w.id!==excludeId&&(location===undefined||w.location===location)).sort((a,b)=>b.date.localeCompare(a.date)||state.workouts.indexOf(b)-state.workouts.indexOf(a));
 for(const w of prior){const e=w.exercises.find(e=>e.exerciseId===exerciseId&&e.sets.some(s=>s.done));if(e)return {date:w.date,sets:e.sets.filter(s=>s.done),location:w.location};} return null;
}
export function duplicateWorkout(w:Workout,date=localDate()):Workout {return {...newWorkout(date),name:w.name,location:w.location,exercises:w.exercises.map(e=>({...e,id:uid(),notes:'',legacy:undefined,sets:e.sets.map(()=>e.kind==='cardio'?{...blankSet(),minutes:null,distance:null}:blankSet())}))}}
type Legacy = {id?:unknown;date?:unknown;session?:unknown;exercise?:unknown;sets?:unknown;reps?:unknown;weight?:unknown;notes?:unknown;rpe?:unknown};
export function importLegacy(state:State,data:unknown):State {
 if(!Array.isArray(data))throw Error('Legacy backup must be an array.');
 const next=structuredClone(state);const bySession=new Map<string,Workout>();
 const imported=new Set(next.importedLegacyIds);
 data.forEach((value,i)=>{
  if(!value||typeof value!=='object')throw Error('Invalid legacy record.');
  const r=value as Legacy;
  if(typeof r.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||typeof r.exercise!=='string'||!r.exercise.trim()||!Number.isInteger(r.sets)||Number(r.sets)<1||Number(r.sets)>300||!Number.isInteger(r.reps)||Number(r.reps)<0||!Number.isFinite(r.weight)||Number(r.weight)<0)throw Error('Invalid legacy workout values.');
  const sourceId=String(r.id??JSON.stringify([i,r.date,r.session,r.exercise,r.sets,r.reps,r.weight,r.notes]));
  if(imported.has(sourceId))return; imported.add(sourceId);
  const name=typeof r.session==='string'&&r.session.trim()?r.session:'Workout';
  const key=JSON.stringify([r.date,name]);
  let w=bySession.get(key);if(!w){w={...newWorkout(r.date),name};bySession.set(key,w);}
  const ex=[...library,...next.customExercises].find(e=>e.name.toLowerCase()===String(r.exercise).trim().toLowerCase());
  let exercise=ex;
  if(!exercise){exercise={id:uid(),name:r.exercise.trim(),groups:[],kind:'strength',custom:true};next.customExercises.push(exercise);}
  const notes=String(r.notes??'');const variable=notes.match(/Individual reps:\s*([\d, ]+)/i)?.[1].split(',').map(s=>Number(s.trim()));
  // Legacy cardio records held repetitions, not duration: retain as strength-format historical entries.
  const log:ExerciseLog={id:uid(),exerciseId:exercise.id,name:exercise.name,kind:'strength',notes,legacy:value,sets:Array.from({length:Number(r.sets)},(_,j)=>({...blankSet(Number(r.weight)),reps:Number(r.reps)||variable?.[j]||null,done:true}))};
  w.exercises.push(log);
 });
 next.workouts.push(...bySession.values());next.importedLegacyIds=[...imported];return next;
}
export function isState(x:unknown):x is State {
 if(!x||typeof x!=='object')return false;
 const s=x as State;const string=(v:unknown)=>typeof v==='string';const float=(v:unknown)=>v===null||typeof v==='number'&&Number.isFinite(v)&&v>=0;
 const exercise=(e:ExerciseLog)=>e&&(e.target===undefined||string(e.target))&&string(e.id)&&string(e.exerciseId)&&string(e.name)&&string(e.notes)&&['strength','cardio'].includes(e.kind)&&Array.isArray(e.sets)&&e.sets.every(t=>t&&string(t.id)&&float(t.weight)&&float(t.reps)&&typeof t.done==='boolean'&&(t.minutes===undefined||float(t.minutes))&&(t.distance===undefined||float(t.distance)));
 const workout=(w:Workout)=>w&&(w.sessionId===undefined||string(w.sessionId))&&string(w.id)&&string(w.date)&&/^\d{4}-\d{2}-\d{2}$/.test(w.date)&&string(w.name)&&string(w.location)&&string(w.notes)&&Array.isArray(w.exercises)&&w.exercises.every(exercise);
 return s.version===1&&string(s.userId)&&Array.isArray(s.customExercises)&&s.customExercises.every(e=>e&&string(e.id)&&string(e.name)&&['strength','cardio'].includes(e.kind)&&Array.isArray(e.groups)&&e.groups.every(g=>groups.includes(g)))&&Array.isArray(s.workouts)&&s.workouts.every(workout)&&(s.draft===null||workout(s.draft))&&Array.isArray(s.importedLegacyIds)&&s.importedLegacyIds.every(string)&& (s.programmes===undefined || (Array.isArray(s.programmes) && s.programmes.every(p=>validProgramme(p,[...library,...s.customExercises])) && new Set(s.programmes.map(p=>p.id)).size===s.programmes.length));
}

export type Prescription = {exerciseId:string; sets:number; target:string};
export type Session = {id:string; name:string; day:number; items:Prescription[]};
export type Programme = {sequential?:boolean; id:string; name:string; archived:boolean; sessions:Session[]};
export const weekdays = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
export function validProgramme(p:Programme, exercises:Exercise[]) {
 const named=(v:string)=>typeof v==='string' && !!v.trim();
 return !!p && (p.sequential===undefined||typeof p.sequential==="boolean") && named(p.id) && named(p.name) && typeof p.archived==='boolean' &&
  Array.isArray(p.sessions) && p.sessions.length>0 &&
  p.sessions.every(s=>s && named(s.id) && named(s.name) && Number.isInteger(s.day) &&
   s.day>=0 && s.day<7 && Array.isArray(s.items) && s.items.length>0 &&
   s.items.every(i=>{
    if(!i || !Number.isInteger(i.sets) || i.sets<1 || i.sets>50 || typeof i.target!=='string') return false;
    const exercise=exercises.find(e=>e.id===i.exerciseId);
    if(!exercise || !/^[1-9]\d{0,3}(-[1-9]\d{0,3})?$/.test(i.target)) return false;
    const [low,high]=i.target.split('-').map(Number);
    return high===undefined || high>=low;
   })) && (!p.sequential || new Set(p.sessions.map(s=>s.day)).size===p.sessions.length) && new Set(p.sessions.map(s=>s.id)).size===p.sessions.length;
}
export function plannedWorkout(p:Programme,s:Session,all:Exercise[]):Workout {
 return {...newWorkout(),sessionId:s.id,name:p.name+' · '+s.name,
  exercises:s.items.map(i=>{
   const e=all.find(e=>e.id===i.exerciseId)!;
   return {...newExercise(e),target:i.target,sets:Array.from({length:i.sets},()=>blankSet())};
  })};
}
