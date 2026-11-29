import {execFile} from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';
import {readMarkdownTree,stripMarkdownTree} from './markdown-tree.mjs';
import {readMarkdownTags,stripMarkdownTags} from './markdown-tags.mjs';

const run=promisify(execFile);
const maxTextBytes=2*1024*1024;
const markdown=/\.md$/i;
const binary=/\.(png|jpe?g|webp|gif|ico|bmp|wav|mp3|ogg|mp4|webm|zip|7z|pck|exe|dll|ttf|woff2?|pdf|blend|glb)$/i;
const fold=value=>value.normalize('NFKC').toLowerCase().replace(/(?<!\.)\bmd\b|마크다운/g,'markdown');

async function readText(root,file){
 const target=path.join(root,file);
 try{
  const stat=await fs.lstat(target);
  if(!stat.isFile())return null;
  if(binary.test(file)||stat.size>maxTextBytes)return '';
  const resolved=await fs.realpath(target);
  if(!resolved.startsWith(root+path.sep))return '';
  const bytes=await fs.readFile(resolved);
  if(bytes.includes(0))return '';
  return new TextDecoder('utf-8',{fatal:true}).decode(bytes);
 }catch(error){
  if(error.code==='ENOENT')return null;
  if(error.code==='EACCES'||error instanceof TypeError)return '';
  throw error;
 }
}

export async function searchProject(root,mode,query){
 if(!['docs','files'].includes(mode)||typeof query!=='string'||query.trim().length>160)throw new RangeError('검색 범위 또는 검색어가 올바르지 않습니다.');
 root=await fs.realpath(root);
 const input=query.trim();
 const phrase=fold(mode==='docs'?input.replace(/^#(?=[\p{L}\p{N}])/u,''):input);
 const terms=[...new Set((phrase.match(/[\p{L}\p{N}_]+/gu)||[])
  .filter(term=>mode!=='docs'||!['돼','되나요','되나','할까'].includes(term))
  .map(term=>mode==='docs'&&/^만들/.test(term)?'생성':term))];
 if(!phrase)return [];
 const {stdout}=await run('git',['ls-files','-c','-o','--exclude-standard','-z'],{cwd:root,maxBuffer:16*1024*1024});
 const files=[...new Set(stdout.split('\0').filter(Boolean))].filter(file=>mode==='files'||markdown.test(file));
 const parents=new Map();
 const hits=[];
 function score(value){
  const normalized=fold(value);
  if(normalized.includes(phrase))return 3;
  const matches=terms.filter(term=>normalized.includes(term)).length;
  if(matches&&matches===terms.length)return 2;
  return mode==='docs'&&matches>=2&&matches>terms.length/2?1:0;
 }
 for(let offset=0;offset<files.length;offset+=48){
  await Promise.all(files.slice(offset,offset+48).map(async file=>{
   const source=await readText(root,file);
   if(source===null)return;
   const isDoc=mode==='docs';
   const lines=(isDoc?stripMarkdownTree(stripMarkdownTags(source)):source).split(/\r?\n/);
   const matchingTags=isDoc?readMarkdownTags(source).filter(tag=>score(tag)||score(tag.replace(/[-_]/g,' '))):[];
   const tree=isDoc&&readMarkdownTree(source);
   if(tree?.parent?.endsWith('.md'))parents.set(file,tree.parent);
   const title=isDoc?(source.match(/^#{1,6}\s+(.+)$/m)?.[1]||path.basename(file)):path.basename(file);
   const titleScore=isDoc?score(title):0;
   const nameScore=score(path.basename(file));
   const pathScore=score(file);
   let best=Math.max(nameScore?nameScore+3:0,pathScore,titleScore?titleScore+3:0);
   let match=-1;
   let matchScore=0;
   let section=-1;
   let heading=-1;
   for(let index=0;index<lines.length;index++){
    if(isDoc&&/^#{1,6}\s+/.test(lines[index]))heading=index;
    const rank=score(lines[index].slice(0,2000));
    if(!rank)continue;
    const weighted=rank+(heading===index?2:0);
    if(weighted<=matchScore)continue;
    matchScore=weighted;
    match=index;
    section=heading;
   }
   best=Math.max(best,matchScore,matchingTags.length?5:0);
   if(!best)return;
   if(isDoc&&matchScore&&terms.includes('markdown')&&fold(title).includes('markdown'))best+=2;
   const start=match<0?0:Math.max(section,match-3,0);
   hits.push({file,title,rank:best,matchingTags,line:match+1||null,section:section>=0?lines[section].replace(/^#+\s+/,'').slice(0,160):null,
    snippet:match>=0?lines[match].trim().slice(0,240):'',
    preview:source?lines.slice(start,match>=0?match+9:start+12).map(line=>line.slice(0,500)).join('\n'):'',
    previewLine:start+1});
  }));
 }
 return hits.sort((a,b)=>b.rank-a.rank||a.file.localeCompare(b.file)).slice(0,24).map(({rank,...hit})=>{
  const route=[hit.file];
  while(parents.has(route[0])&&!route.includes(parents.get(route[0])))route.unshift(parents.get(route[0]));
  return {...hit,route:route[0]==='AGENTS.md'?route:[]};
 });
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [mode,...words]=process.argv.slice(2);
 const includePreview=words.at(-1)==='--preview';
 if(includePreview)words.pop();
 if(!words.length){
  console.error('node tools/project-search.mjs <docs|files> "<검색어>" [--preview]');
  process.exitCode=1;
 }else{
  try{
   const root=fileURLToPath(new URL('../',import.meta.url));
   const hits=await searchProject(root,mode,words.join(' '));
   const output=hits.map(({file,line,title,snippet,matchingTags,route,preview,previewLine})=>{
    const summary={file,line,title,snippet,...(matchingTags.length?{matchingTags}:{}),...(route.length?{route}:{})};
    return includePreview?{...summary,preview,previewLine}:summary;
   });
   console.log(JSON.stringify(output,null,2));
  }catch(error){
   console.error(error.message);
   process.exitCode=1;
  }
 }
}
