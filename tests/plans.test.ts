import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyState,isState,library,plannedWorkout,validProgramme} from '../src/model.ts';

const session={id:'a',name:'Run',day:2,items:[{exerciseId:'running',sets:2,target:'10-15'}]};
const plan={id:'p',name:'Intervals',archived:false,sessions:[session]};
test('older backups and multiple active programmes remain readable',()=>{
 const state=emptyState();
 assert.ok(isState(state));
 const programmes=[plan,{...plan,id:'q',sessions:[{...session,id:'b'}]}];
 assert.ok(isState(JSON.parse(JSON.stringify({...state,programmes}))));
 assert.equal(isState({...state,programmes:[plan,plan]}),false);
});
test('reject invalid prescriptions and missing exercises',()=>{
 for(const patch of [{sets:0},{sets:51},{target:'10-5'},{target:'0'},{exerciseId:'unknown'}]){
  assert.equal(validProgramme({...plan,sessions:[{...session,items:[{...session.items[0],...patch}]}]},library),false);
 }
});
test('each planned workout has independent empty sets and a cardio target',()=>{
 const draft=plannedWorkout(plan,session,library);
 assert.equal(draft.exercises[0].target,'10-15');
 draft.exercises[0].sets[0].minutes=12;
 const next=plannedWorkout(plan,session,library);
 assert.notEqual(next.id,draft.id);
 assert.equal(next.exercises[0].sets.length,2);
 assert.ok(next.exercises[0].sets.every(s=>!s.done && s.minutes==null));
});
