import { defineConfig } from 'vite';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
export default defineConfig({root:'web',publicDir:'../public',base:'./',build:{outDir:'../dist',emptyOutDir:true},plugins:[{name:'offline-shell',closeBundle(){
 const files=readdirSync('dist/assets').map(s=>'./assets/'+s);
 const assets=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',...files];
 const hash=createHash('sha256'); for(const p of assets)if(p!=='./')hash.update(readFileSync('dist/'+p.slice(2))); hash.update(readFileSync('public/sw.js')); const id=hash.digest('hex').slice(0,12);
 const sw=readFileSync('public/sw.js','utf8').replace('__BUILD_ID__',id).replace('__SHELL_ASSETS__',JSON.stringify(assets));
 writeFileSync('dist/sw.js',sw);
 }}]});
