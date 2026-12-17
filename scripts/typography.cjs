'use strict';
const fs = require('node:fs');
const Typograf = require('./vendor/typograf.cjs');
const NB = '\u00a0';
const RULES = [
  'common/punctuation/quote',
  'common/space/delRepeatSpace',
  'common/space/delBeforePunctuation',
  'ru/dash/main',
  'common/nbsp/afterShortWordByList',
  'ru/nbsp/initials',
  'ru/nbsp/afterNumberSign'
];
const literalPattern = /\d+(?:[.,]\d+)?[ \u00a0]*[-+*/=][ \u00a0]*\d+(?:[.,]\d+)?|(?:[a-z][a-z0-9+.-]*:\/\/|www\.|mailto:)[^\s<>«»"“”]+|[\w.+-]+@[\w.-]+\.[a-z]{2,}|[\p{L}]+(?:[-_/.:][\p{L}\d]+)+|[A-Za-z][A-Za-z0-9_.:/'+-]*|[\d]+(?:[.,:/-][\d]+)+|[+−-]?\d+(?:[ \u00a0\u202f]\d{3})*(?:[.,]\d+)?%?/giu;
const numberSyntax = /^([+−-]?)(\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:([.,])(\d+))?$/u;
const units = new Set(['','%','₽','$','€','руб.','млн','млн руб.','млрд','млрд руб.','тыс.','тыс. руб.','чел.','дн.','день','дня','дней','час','часа','часов','ч','мин','с','м','км','кг','г','м²','м³','°C','п. п.','FTE']);
function escaped(s) { return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }
function matchTokens(s, re) { return [...s.matchAll(new RegExp(re.source,re.flags))].map(m=>m[0]); }
function protectSet(s, protectedStrings) {
  const all = [...matchTokens(s,literalPattern), ...protectedStrings.filter(x=>s.includes(x))];
  return [...new Set(all)].sort((a,b)=>b.length-a.length);
}
function count(s,x){return s.split(x).length-1;}
function proseOnce(text, protect=[]) {
  // Operate on single visible Russian-language text runs only.
  if (!/[А-Яа-яЁё№]/u.test(text) || /[\r\n`]|<\/?[A-Za-z][^>]*>|&(?:#\d+|#x[0-9a-f]+|[a-z]+);/iu.test(text)) return text;
  const t = new Typograf({locale:['ru']});
  t.disableRule('*');
  for(const rule of RULES) t.enableRule(rule);
  const tokens = protectSet(text,protect);
  for(const token of tokens) if(token) t.addSafeTag(new RegExp(escaped(token),'g'));
  let result = t.execute(text).replace(/№[\u202f ]*(?=\d)/gu,'№'+NB);
  // Refuse any change to letter/digit sequence, technical tokens, or math signs.
  const alnum = s=>s.replace(/[^\p{L}\p{N}]/gu,'');
  const math = s=>matchTokens(s,/[≤≥=<>±×÷%+−]/gu).join('');
  if(alnum(result)!==alnum(text) || math(result)!==math(text) ||
     tokens.some(x=>count(result,x)!==count(text,x))) return text;
  return result;
}
function prose(text, protect=[]) {
  const first=proseOnce(text,protect);
  // Stable result or leave the source untouched for manual review.
  return proseOnce(first,protect)===first?first:text;
}
function quantity(text, unit='', prefix='') {
  // Numeric field is explicitly identified by caller, never inferred from prose.
  if(!units.has(unit) || !['','≥','≤','>','<','≈','~'].includes(prefix)) throw Error('Unsupported unit or prefix: use literal or review manually');
  const suffix=unit?NB+unit.replace(/ /g,NB):'';
  const head=prefix?prefix+NB:'';
  // Accept our own canonical display string with the same explicit metadata.
  if(suffix && text.endsWith(suffix)) text=text.slice(0,-suffix.length);
  if(head && text.startsWith(head)) text=text.slice(head.length);
  let m=numberSyntax.exec(text);
  if(!m) throw Error('Ambiguous quantity: use literal or review manually');
  const [,sign,integer,separator,fraction]=m;
  const digits=integer.replace(/[ \u00a0\u202f]/gu,'');
  if(digits.length>1 && digits.startsWith('0')) throw Error('Leading zero: use literal');
  const grouped=digits.replace(/\B(?=(\d{3})+(?!\d))/g,NB);
  const value=(sign==='-'?'−':sign)+grouped+(separator?','+fraction:'');
  return (prefix?prefix+NB:'')+value+(unit?NB+unit.replace(/ /g,NB):'');
}
function range(text){
  // Positive integer intervals only: never interpret subtraction, signed ranges or dates.
  const m=/^(\d+)[ ]*[-–—][ ]*(\d+)$/u.exec(text);
  if(!m || m[1].length>1&&m[1].startsWith('0') || m[2].length>1&&m[2].startsWith('0')) throw Error('Ambiguous range: use literal or review manually');
  return m[1]+'–'+m[2];
}
function normalize(item){
  if(!item || typeof item.text!=='string') throw Error('Each item requires a text string');
  const p=item.protect??[];
  if(!Array.isArray(p)||p.some(x=>typeof x!=='string'||!x)) throw Error('protect must contain nonempty strings');
  if(item.kind==='literal') return item.text;
  if(item.kind==='ru-text') return prose(item.text,p);
  if(item.kind==='quantity') return quantity(item.text,item.unit??'',item.prefix??'');
  if(item.kind==='range') return range(item.text);
  throw Error('Unknown kind. Use ru-text, quantity, range, literal.');
}
module.exports={normalize,prose,quantity,range,RULES};
if(require.main===module){
  try {
    if(process.argv.length!==3) throw Error('Usage: node scripts/typography.cjs input.json (or - for stdin)');
    const data=JSON.parse(fs.readFileSync(process.argv[2]==='-'?0:process.argv[2],'utf8'));
    if(!Array.isArray(data)) throw Error('Input must be a JSON array');
    const out=data.map(item=>({...item,output:normalize(item)}));
    process.stdout.write(JSON.stringify(out,null,2)+'\n');
  } catch(e){console.error(e.message);process.exitCode=1;}
}
