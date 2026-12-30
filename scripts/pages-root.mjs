import {readdirSync,readFileSync,writeFileSync,mkdirSync,rmSync,existsSync} from 'node:fs';
const rootFiles=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','sw.js'];
const assets=readdirSync('dist/assets').map(s=>'assets/'+s);
const expected=[...rootFiles,...assets];
const check=process.argv.includes('--check');
if(check){
 const actual=existsSync('assets')?readdirSync('assets').map(s=>'assets/'+s):[];
 if(actual.length!==assets.length||actual.some(s=>!assets.includes(s)))throw Error('Stale branch-published assets; run npm run prepare:pages.');
 for(const path of expected)if(!existsSync(path)||!readFileSync(path).equals(readFileSync('dist/'+path)))throw Error('Stale branch-published file: '+path+'; run npm run prepare:pages.');
 console.log('Branch-published Pages output matches production build.');
}else{
 rmSync('assets',{recursive:true,force:true});mkdirSync('assets',{recursive:true});
 for(const path of expected)writeFileSync(path,readFileSync('dist/'+path));
 writeFileSync('.nojekyll','');
 console.log('Updated branch-published Pages output.');
}
