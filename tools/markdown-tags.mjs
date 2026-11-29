const tagPattern=/#([\p{L}\p{N}][\p{L}\p{N}_-]*)/gu;
const footerPattern=/(?:^|\r?\n)((?:#[\p{L}\p{N}][\p{L}\p{N}_-]*[ \t]*)+)\s*$/u;

export function readMarkdownTags(source){
 const footer=source.match(footerPattern)?.[1]||'';
 return Array.from(footer.matchAll(tagPattern),match=>match[1]);
}

export function stripMarkdownTags(source){
 return source.replace(footerPattern,'');
}

export function withMarkdownTags(source,tags){
 const body=stripMarkdownTags(source).trimEnd();
 return body+(tags.length?'\n\n'+tags.map(tag=>'#'+tag).join(' '):'')+'\n';
}
