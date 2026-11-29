import {readMarkdownTags,stripMarkdownTags,withMarkdownTags} from './markdown-tags.mjs';

const treeBlock=/(?:^|\r?\n)<!-- 문서 관계도\r?\n[\s\S]*?\r?\n-->(?=\r?\n|$)/;

const visibleTreeBlock=/(?:^|\r?\n)## 문서 관계\r?\n\r?\n((?:- (?:상위 문서|문서 역할(?: \d+)?|하위 문서 \d+): [^\r\n]+(?:\r?\n|$))+)(?=\r?\n|$)/;

export function readMarkdownTreeBlock(source) {
 return source.match(visibleTreeBlock)?.[0]||source.match(treeBlock)?.[0];
}

function linkPath(value) {
 const target=value?.match(/^\[[^\]]+\]\(https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/main\/([^)]+)\)$/)?.[1];
 const relative=value?.startsWith('[')&&value.includes('](./')&&value.endsWith(')')?value.slice(value.lastIndexOf('](./')+4,-1):undefined;
 return target||relative?decodeURIComponent(target||relative):value;
}

export function stripMarkdownTree(source) {
 return source.replace(visibleTreeBlock,'').replace(treeBlock,'');
}

export function readMarkdownTree(source) {
 const block=readMarkdownTreeBlock(source)?.replace(/^[-] /gm,'');
 if(!block)return null;
 const parent=linkPath(block.match(/^상위 문서: ([^\r\n]+)$/m)?.[1]);
 const role=block.match(/^문서 역할: ([^\r\n]+)$/m)?.[1];
 const rolesByNumber=new Map(Array.from(block.matchAll(/^문서 역할 (\d+): ([^\r\n]+)$/gm),([,number,description])=>[number,description]));
 const childEntries=Array.from(block.matchAll(/^하위 문서(?: (\d+))?: ([^\r\n]+)$/gm),([,number,child])=>[linkPath(child),rolesByNumber.get(number)]);
 return {parent,role,children:childEntries.map(([child])=>child),childRoles:new Map(childEntries)};
}

export function retainMarkdownTree(source,previous) {
 const metadata=readMarkdownTreeBlock(previous)?.trim();
 const tags=readMarkdownTags(source);
 const existingTags=tags.length?tags:readMarkdownTags(previous);
 if(!metadata)return existingTags.length?withMarkdownTags(source,existingTags):source;
 const body=stripMarkdownTree(stripMarkdownTags(source)).trimEnd()+'\n\n'+metadata.replaceAll('\r\n','\n');
 return withMarkdownTags(body,existingTags);
}

export function withMarkdownParent(source,parent) {
 const body=stripMarkdownTree(stripMarkdownTags(source)).trimEnd()+'\n\n<!-- 문서 관계도\n상위 문서: '+parent+'\n-->';
 return withMarkdownTags(body,readMarkdownTags(source));
}
