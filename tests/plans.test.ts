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

import {fromTemplate,templates,schedule} from '../src/schedule.ts';
test('each split is editable independently and valid for backup',()=>{
 for(const name of templates){
  const p=fromTemplate(name);
  assert.ok(isState({...emptyState(),programmes:[p]}));
  assert.notEqual(p.sessions[0].id,fromTemplate(name).sessions[0].id);
  p.sessions[1].day=p.sessions[0].day;
  assert.equal(validProgramme(p,library),false);
 }
});
test('missed days carry forward, completions advance and wrap without changing fixed days',()=>{
 const p=fromTemplate('Push / pull / legs');
 const date=(day:number)=>new Date(2026,0,day,12);
 const [push,pull,legs]=p.sessions;
 const logged=(i:number,d:number)=>({...plannedWorkout(p,p.sessions[i],library),date:'2026-01-'+String(d).padStart(2,'0')});
 const logs=[logged(0,5)];
 assert.equal(schedule(p,[],date(7))[0].session,push);
 assert.equal(schedule(p,logs,date(5))[0].when,'Next · Wednesday');
 assert.equal(schedule(p,logs,date(9))[0].session,pull);
 assert.equal(schedule(p,logs,date(9))[0].when,'Today');
 assert.equal(schedule({...p,sequential:false},logs,date(9))[0].session,legs);
 assert.equal(schedule(p,[logged(2,12),...logs],date(14))[0].session,push);
 assert.deepEqual(schedule({...p,archived:true},logs,date(9)),[]);
});
