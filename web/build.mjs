import {build} from 'esbuild';import fs from 'fs';
// 步骤文字与零件名以 text.json / parts.json 为准，改完重新构建即可
const J=f=>JSON.parse(fs.readFileSync('src/'+f)),D=J('data.json'),T=J('text.json'),N=J('parts.json');for(const s of D.steps)Object.assign(s,T[s.id]);for(const k in D.parts)D.parts[k].n=N[k].slice(0,2);fs.writeFileSync('src/data.json',JSON.stringify(D));
const r=await build({entryPoints:['src/app.js'],bundle:true,minify:true,write:false,format:'iife',target:'es2022',loader:{'.json':'json'},legalComments:'none',charset:'utf8'});
const js=r.outputFiles[0].text.replace(/<\/script/g,'<\\/script'),css=(await build({entryPoints:['src/style.css'],minify:true,write:false})).outputFiles[0].text;
const out=process.argv[2];const h=fs.readFileSync('src/index.html','utf8').replace('/*CSS*/',()=>css).replace('/*JS*/',()=>'/* three.js r'+JSON.parse(fs.readFileSync('node_modules/three/package.json')).version+' MIT License, Copyright 2010-2025 three.js authors */\n'+js);fs.writeFileSync(out,h);console.log(out,(h.length/1e6).toFixed(2)+' MB');
