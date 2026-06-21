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

const isBinaryFile=function(file=''){
  const myFd=openSync(file,'r');
  let sampleLength=128;
  if(statSync(file).size<sampleLength) sampleLength=statSync(file).size;
  let myBuffer=Buffer.alloc(sampleLength);
  readSync(myFd,myBuffer,0,sampleLength,0);
  const mySample=myBuffer.toString();
  if(JSON.stringify(mySample)!==JSON.stringify(mySample.replace(/[\u0000-\u0009,\u000B-\u000C,\u000E-\u0019]/g,''))) return true;
  return false;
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

const doCopying=function(){
  print('Copying changed defined files ...',1);
}

const doVersioning=function(){
  print('Versioning defined files ...',1);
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

const print=function(content='',linefeed=0,indent=4){
  console.log(`${'\n'.repeat(linefeed)}${' '.repeat(indent)}${content}`) ;
}

const printFooter=function(){
  print('',3);
}

const printHeader=function(){
  print(`#   Transfering > ${pkg.name} < to worktree ${release_worktree}`);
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

print(`"${myFile}" is a ${isBinaryFile(myFile)?'binary':'text'} file`);

doVersioning();

doCopying();

print('to come ...',3);

printFooter();
