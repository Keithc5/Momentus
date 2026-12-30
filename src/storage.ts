import {emptyState,importLegacy,isState,type State} from './model.ts';
export const LEGACY_KEY='mypersonalpt-v1';
export const DB_NAME='momentus-local';
function openDb():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const r=indexedDB.open(DB_NAME,1);r.onupgradeneeded=()=>{r.result.createObjectStore('state')};r.onsuccess=()=>{const db=r.result;db.onversionchange=()=>db.close();resolve(db)};r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Close other Momentus tabs and retry.'))})}
export async function readState():Promise<State|null>{
 const db=await openDb();try{return await new Promise((resolve,reject)=>{const t=db.transaction('state','readonly');const r=t.objectStore('state').get('current');r.onsuccess=()=>{if(r.result===undefined)resolve(null);else if(isState(r.result))resolve(r.result);else reject(Error('Saved records are not a recognised version.'))};r.onerror=()=>reject(r.error);t.onabort=()=>reject(t.error);})}finally{db.close()}
}
export async function writeState(s:State):Promise<void>{if(!isState(s))throw Error('Invalid state.');const db=await openDb();try{await new Promise<void>((resolve,reject)=>{const t=db.transaction('state','readwrite');t.objectStore('state').put(s,'current');t.oncomplete=()=>resolve();t.onabort=()=>reject(t.error);t.onerror=()=>reject(t.error);})}finally{db.close()}}
export async function loadState(legacy:string|null):Promise<State>{const current=await readState();if(current)return current;let fresh=emptyState();if(legacy)fresh=importLegacy(fresh,JSON.parse(legacy));await writeState(fresh);return fresh;}
