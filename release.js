// @ts-check

import {Buffer} from 'node:buffer';
import {existsSync,openSync,readSync,statSync} from 'node:fs';
import {exit} from 'node:process';

import pkg from './package.json' with { type: "json" };

const release_worktree='./00_wt_release-main';

const checkFileExists=function(file=''){
  if(existsSync(file)) return true;
  errorExit(`The requested file "${file}" is not available`); 
}

const isBinary=function(file=''){
  const myFd=openSync(file,'r');
  let sampleLength=128;
  if(statSync(file).size<sampleLength) sampleLength=statSync(file).size;
  let myBuffer=Buffer.alloc(sampleLength);
  readSync(myFd,myBuffer,0,sampleLength,0);

  const mySample=myBuffer.toString();
  // console.log('###', file, statSync(file).size);
  // console.log('DUGGA',JSON.stringify(mySample));
  // console.log('EUGGA',JSON.stringify(mySample.replace(/[\u0000-\u0009,\u000B-\u000C,\u000E-\u0019]/g,'')));
  // console.log('FUGGA',JSON.stringify(mySample)===JSON.stringify(mySample.replace(/[\u0000-\u0009,\u000B-\u000C,\u000E-\u0019]/g,''))?'text':'bin');

  if(JSON.stringify(mySample)!==JSON.stringify(mySample.replace(/[\u0000-\u0009,\u000B-\u000C,\u000E-\u0019]/g,''))) return true;
  return false; 


  // exit();
  return;
  // .replace(/\n/g,'');

  const mySample2=mySample.replace(/[\u0000-\u0019]/g,'');
  console.log('ZUGGA',mySample===mySample2?'same':'different');
  console.log('EUGGA','---------------------------------');
  console.log('YUGGA',`"${mySample2}"`);
  console.log('FUGGA','---------------------------------');
  console.log('XUGGA',`"${mySample}"`);
  console.log('GUGGA','---------------------------------');


  console.log('AUGGA',`"${mySample}"`);
  let myChars='';
  for(let i=0;i<sampleLength;i++) {
    myChars+=mySample.charAt(i);
  }
  console.log('BUGGA',`"${myChars}"`);

  // console.log('BUGGA2',`"${myChars.replace(/[\u0000-\u0019]/g,'')}"`);

  console.log('CUGGA',mySample===myChars?'same':'different');


  exit();
}

const isDir=function(file=''){
  if(statSync(file).isDirectory()) return true;
  return false;
}

const checkPkgVersionDiffers=async function(){
  checkFileExists(release_worktree+'/package.json');
  if(pkg.version!==(await import(release_worktree+'/package.json',{with:{type: 'json'}})).default.version) return true;
  errorExit(`The defined version "${pkg.version}" is the same as the already released one`); 
}

const checkPkgVersionNpmValid=function(){
  if(pkg.version.replace(/[0-9]/g,'')==='..') return true;
  errorExit(`The defined version "${pkg.version}" is not suitable for a release`); 
}

const errorExit=function(msg='(unknown)'){
  print('');
  print('>');
  print(`>     Error:`);
  print(`>     ${msg}`);
  print('>');
  print('>');
  print('');
  exit()
}

const print=function(content='',indent=4){
  console.log(`${' '.repeat(indent)}${content}`) ;
}

const printHeader=function(){
  print(`#   Releasing > ${pkg.name} < to worktree ${release_worktree}`);
  print(`#   Version: > ${pkg.version} <`);
  print(`#`);
  print(`#   - ! Nothing will be pushed`);
  print(`#   - Defined files will be versioned`);
  print(`#   - Changed defined files are copied to worktree ${release_worktree}`);
  print(`#     to be reviewed and pushed there`);
  print(`#`);
}

printHeader();
checkPkgVersionNpmValid();
await checkPkgVersionDiffers();

// const myFile='/home/hh-skladby/Downloads/comdirect_1028682833_20260317-0915.csv';
const myFile='./README.md';

checkFileExists(myFile);

print(`"${myFile}" is a ${isDir(myFile)?'dir':'file'}`);

// isBinary(myFile);
// isBinary('./README.md');
// isBinary('/home/hh-skladby/Downloads/comdirect_1028682833_20260317-0915.csv');
// isBinary('./xz');
// isBinary('./testo.md');
// isBinary('./markdown-assets/endspacer.png');

[
  './README.md',
  '/home/hh-skladby/Downloads/comdirect_1028682833_20260317-0915.csv',
  '/home/hh-skladby/Downloads/QPUUE7169.MOV',
  '/home/hh-skladby/Downloads/armo-immo-lastschriftmandat-online-bestaetigung.pdf',
  './testo.md','./markdown-assets/endspacer.png'
]
.forEach(value=>{
  console.log(value,'is a',isBinary(value)?'binary':'text','file');
})


exit();


console.log(
  `
    Versioning defined files
  `
)

console.log(
  `
    Copy changed defined files
  `
)

console.log('to come ...');
