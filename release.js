// @ts-check

const pkg=require('./package.json');
const { existsSync, statSync }=require('node:fs');
const process=require('node:process');
const release_worktree='./00_wt_release-main';

const checkFileExists=function(file=''){
  if(existsSync(file)) return true;
  errorExit(`The requested file "${file}" is not available`); 
}

const checkIsDir=function(file=''){
  if(statSync(file).isDirectory()) return true;
  return false;
}

const checkPkgVersionDiffers=function(){
  const pkg_release=require(`./${release_worktree}/package.json`);
  if(pkg.version===pkg_release.version) return true;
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
  process.exit()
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
// checkPkgVersionDiffers();

const myFile='./xz';

checkFileExists(myFile);

print(checkIsDir(myFile)?'dir':'file');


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
