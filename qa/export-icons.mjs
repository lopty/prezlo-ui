import fs from 'node:fs';
import vm from 'node:vm';
const src=fs.readFileSync('app.js','utf8');
const preamble=src.slice(0,src.indexOf('function icon'));
const symbols=vm.runInNewContext(preamble+'\nObject.entries(icons).map(([id,paths])=>"<symbol id=\\""+id+"\\" viewBox=\\"0 0 24 24\\">"+paths+"</symbol>").join("")');
fs.writeFileSync('assets/icons.svg','<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+symbols+'</svg>');
console.log('Exported custom SVG icon sprite.');
