'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {normalize,RULES}=require('../scripts/typography.cjs');
const {spawnSync}=require('node:child_process');
const path=require('node:path');
const NB='\u00a0';

const examples=[
 ['outer quotes',{kind:'ru-text',text:'Проект "Вектор"'},'Проект «Вектор»'],
 ['nested quotes',{kind:'ru-text',text:'«Проект "Вектор"»'},'«Проект „Вектор“»'],
 ['punctuation dash',{kind:'ru-text',text:'Цель - рост'},'Цель'+NB+'— рост'],
 ['compound hyphen',{kind:'ru-text',text:'Бизнес-процесс'},'Бизнес-процесс'],
 ['short connector',{kind:'ru-text',text:'В продукте'},'В'+NB+'продукте'],
 ['initials',{kind:'ru-text',text:'А. С. Пушкин'},'А.'+NB+'С.'+NB+'Пушкин'],
 ['preceding punctuation space',{kind:'ru-text',text:'Цель , результат'},'Цель, результат'],
 ['repeat whitespace',{kind:'ru-text',text:'Цель  проекта'},'Цель проекта'],
 ['decimal comma and precision',{kind:'quantity',text:'4.50'},'4,50'],
 ['large amount',{kind:'quantity',text:'10000000'},'10'+NB+'000'+NB+'000'],
 ['four digit quantity',{kind:'quantity',text:'1000',unit:'чел.'},'1'+NB+'000'+NB+'чел.'],
 ['number+unit',{kind:'quantity',text:'175',unit:'чел.'},'175'+NB+'чел.'],
 ['percent',{kind:'quantity',text:'98',unit:'%'},'98'+NB+'%'],
 ['negative percentage',{kind:'quantity',text:'-15',unit:'%'},'−15'+NB+'%'],
 ['positive percentage',{kind:'quantity',text:'+15',unit:'%'},'+15'+NB+'%'],
 ['interval',{kind:'range',text:'2026-2028'},'2026–2028'],
 ['number sign',{kind:'ru-text',text:'Документ №15496'},'Документ №'+NB+'15496'],
 ['number sign alone',{kind:'ru-text',text:'№12'},'№'+NB+'12'],
 ['compound unit',{kind:'quantity',text:'10.70',unit:'млрд руб.'},'10,70'+NB+'млрд'+NB+'руб.'],
 ['percentage points',{kind:'quantity',text:'2',unit:'п. п.'},'2'+NB+'п.'+NB+'п.'],
 ['quantity with comparator',{kind:'quantity',text:'98',prefix:'≥',unit:'%'},'≥'+NB+'98'+NB+'%'],
 ['zero',{kind:'quantity',text:'0.00',unit:'₽'},'0,00'+NB+'₽'],
 ['integer string exact beyond safe JS float',{kind:'quantity',text:'9007199254740993'},'9'+NB+'007'+NB+'199'+NB+'254'+NB+'740'+NB+'993'],
 ['grouped amount',{kind:'quantity',text:'10 000',unit:'₽'},'10'+NB+'000'+NB+'₽'],
 ['English literal',{kind:'literal',text:'The project "Vector" is 3.5%'},'The project "Vector" is 3.5%'],
 ['custom exact protected name',{kind:'ru-text',text:'Проект "Вектор" и РТМ',protect:['"Вектор"']},null],
 ['literal source file',{kind:'literal',text:'<h1>В  проекте</h1>'},'<h1>В  проекте</h1>'],
 ['raw markup skip',{kind:'ru-text',text:'<h1>В  проекте</h1>'},'<h1>В  проекте</h1>'],
 ['multiline skip',{kind:'ru-text',text:'В  продукте\nЦель'},'В  продукте\nЦель'],
 ['code skip',{kind:'ru-text',text:'Код `x = 3.5`'},'Код `x = 3.5`'],
 ['English-only skip',{kind:'ru-text',text:'OKR and "targets"'},'OKR and "targets"']
];
for(const [name,item,expected] of examples)test(name,()=>{
 const out=normalize(item);
 if(expected!==null) assert.equal(out,expected);
 else assert.ok(out.includes('"Вектор"'));
 assert.equal(normalize({...item,text:out}),out,'idempotence');
});
const protectedCases=[
 ['Квартал Q1\'27 и OKR','Q1\'27','OKR'],
 ['Метрики CLTV, T2M и CSI','CLTV','T2M','CSI'],
 ['Эпик EPIC-12345 и МПП-123','EPIC-12345','МПП-123'],
 ['Ссылка https://example.com/a?x=1&y=2','https://example.com/a?x=1&y=2'],
 ['Почта user.name+tag@example.com','user.name+tag@example.com'],
 ['Версия v2.1.0 и 1.2.3','v2.1.0','1.2.3'],
 ['Дата 17.12.2026 и 2026-12-17','17.12.2026','2026-12-17'],
 ['Код 000123 и номер 15496','000123','15496'],
 ['Формула 10 - 5 = 5','10 - 5 = 5'],
 ['Показатель 3.5, SLA ≥98%','3.5','≥98%'],
 ['Сумма 10,70 и 1 000 000','10,70','1 000 000'],
 ['Маркер A/B и R&D','A/B','R&D'],
 ['Термин RTM/Campaigner','RTM/Campaigner'],
 ['Период 2026-2028','2026-2028'],
 ['Время 13:30','13:30'],
 ['Путь /tmp/hello.txt','/tmp/hello.txt'],
 ['Стандарт ГОСТ-12345','ГОСТ-12345'],
 ['Диапазон -5...+10','-5...+10'],
 ['Процентные пункты 2 п. п.','2 п. п.'],
 ['Номер №15496','15496'],
 ['Данные 1,234','1,234'],
 ['Число 0.00','0.00'],
 ['Пункт № 001','001']
];
for(const [text,...tokens] of protectedCases)test('preserve '+text,()=>{
 const out=normalize({kind:'ru-text',text,protect:tokens});
 for(const t of tokens)assert.ok(out.includes(t),t+' missing');
 assert.equal(normalize({kind:'ru-text',text:out,protect:tokens}),out);
});
const reject=[
 {kind:'quantity',text:'2026-12-17'},
 {kind:'quantity',text:'00123'},
 {kind:'quantity',text:'12 34'},
 {kind:'quantity',text:'1,234.56'},
 {kind:'quantity',text:'1e6'},
 {kind:'quantity',text:'3.5.6'},
 {kind:'quantity',text:123},
 {kind:'quantity',text:'10',unit:'unknown'},
 {kind:'range',text:'-5--1'},
 {kind:'range',text:'17.12.2026'},
 {kind:'other',text:'anything'}
];
for(const item of reject)test('reject '+JSON.stringify(item),()=>assert.throws(()=>normalize(item)));
test('no broad rule wildcard',()=>assert.ok(RULES.every(x=>!x.includes('*'))));
test('CLI JSON and repeat run',()=>{
 const cli=path.resolve(__dirname,'../scripts/typography.cjs');
 const input=[{kind:'ru-text',text:'В  продукте "Вектор"'},{kind:'quantity',text:'10.70',unit:'млрд руб.'}];
 const run=data=>spawnSync(process.execPath,[cli,'-'],{input:JSON.stringify(data),encoding:'utf8'});
 const a=run(input);assert.equal(a.status,0,a.stderr);
 const outputs=JSON.parse(a.stdout);
 assert.equal(outputs[1].output,'10,70'+NB+'млрд'+NB+'руб.');
 assert.deepEqual(JSON.parse(run(outputs).stdout),outputs);
 const fail=run([{kind:'quantity',text:'abc'}]);assert.notEqual(fail.status,0);
});
for(const [text,...tokens] of protectedCases.slice(0,18))test('auto protect '+text,()=>{
 const out=normalize({kind:'ru-text',text});
 for(const t of tokens)assert.ok(out.includes(t),t+' missing');
 assert.equal(normalize({kind:'ru-text',text:out}),out);
});
test('numeric invariants across 200 exact decimal string values',()=>{
 for(let i=0;i<200;i++){
   const original=(i%2?'-':'')+String(1000+i*97)+'.'+String(i%10).padStart(2,'0');
   const item={kind:'quantity',text:original,unit:'%'};
   const out=normalize(item);
   assert.equal(out.replace(/[\u00a0%]/g,'').replace('−','-').replace(',','.'),original);
   assert.equal(normalize({...item,text:out}),out);
 }
});
