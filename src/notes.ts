import {library,blankSet,uid,type ExerciseLog,type Exercise} from './model.ts';
export function parseNotes(text:string,custom:Exercise[]=[]):ExerciseLog[]{
 const result:ExerciseLog[]=[];let current:ExerciseLog|undefined;let weight:number|null=null;
 for(const raw of text.split(/\r?\n/)){
  const line=raw.trim();if(!line)continue;
  if(current&&/^\d{1,3}(?:\s*[,;/]\s*\d{1,3})*(?:\s*reps?)?$/i.test(line)){
   const nums=line.match(/\d+/g)!.map(Number);
   if(/superset/i.test(current.name)&&nums.length>1){current.notes+=(current.notes?'\n':'')+'Superset pair: '+nums.join(' / ')+' reps';nums.splice(1);}
   current.sets.push(...nums.map(reps=>({...blankSet(weight),reps})));continue;
  }
  if(current&&/^(?:note|felt|pain|rpe|tempo|rest)\b/i.test(line)){current.notes+=(current.notes?'\n':'')+line;continue;}
  if(current&&/^(?:\d+(?:\.\d+)?\s*kg|bar\s*(?:plus|with|\+)|weight\b)/i.test(line)){
   const plates=line.match(/^bar\s*(?:plus|with|\+)\s*(\d+(?:\.\d+)?)\s*(?:s|kg)?$/i);
   const kg=line.match(/^(\d+(?:\.\d+)?)\s*kg$/i);
   weight=plates?20+2*Number(plates[1]):kg?Number(kg[1]):null;
   current.notes+=(current.notes?'\n':'')+(plates?'Assumed 20 kg bar plus '+plates[1]+' kg per side; verify.':line+(weight===null?' (weight not recognised)':''));
   continue;
  }
  const normalized=/goraille|gorilla|toe rows/i.test(line)?'Cross-body kettlebell toe rows':/single.?leg.*reverse|reverse lung/i.test(line)?'Single-leg reverse lunge':/squat.*calf|calf.*squat/i.test(line)?'Squat and calf raise superset':line;
  const ex=[...library,...custom].find(e=>e.name.toLowerCase()===normalized.toLowerCase());
  current={id:uid(),exerciseId:ex?.id??'imported:'+normalized.toLowerCase(),name:ex?.name??normalized,kind:'strength',sets:[],notes:''};result.push(current);weight=null;
 }
 return result.map(e=>({...e,sets:e.sets.length?e.sets:[blankSet()]}));
}
