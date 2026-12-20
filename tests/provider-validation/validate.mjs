import {build} from 'esbuild';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile, mkdir, writeFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {resolve, extname, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';

const here=dirname(fileURLToPath(import.meta.url));
const root=resolve(here,'../..');
const out=resolve(process.env.ANDS_RENDER_DIR || resolve(here,'renders'));
await mkdir(out,{recursive:true});
await build({entryPoints:[resolve(here,'carbon.jsx')],bundle:true,outfile:resolve(here,'.build/carbon.js'),loader:{'.woff2':'file','.woff':'file'},logLevel:'warning'});
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2'};
const server=createServer(async(req,res)=>{
  const path=resolve(here,'.'+new URL(req.url,'http://localhost').pathname);
  if (!path.startsWith(here+'/')) {res.writeHead(403).end();return}
  try {const data=await readFile(path);res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'}).end(data)}
  catch {res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port;
const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:existsSync(chrome)?{executablePath:chrome}:{})});
const results=[];
const brandFile=resolve(root,'templates/brand-profile.example.json');
function dispatch(provider,...topics){
  return JSON.parse(execFileSync('python3',[resolve(root,'scripts/resolve_provider.py'),'--provider',provider,'--brand',brandFile,...topics.flatMap(t=>['--topic',t])],{encoding:'utf8'}));
}
function check(rule,description,actual,expected,pass){
  results.push({rule,description,actual,expected,pass});
  if(!pass) console.error('FAIL',rule,description,actual,expected);
}
function rgb(s){return s.match(/[\d.]+/g).slice(0,3).map(Number)}
function luminance(channels){return channels.map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((sum,x,i)=>sum+x*[.2126,.7152,.0722][i],0)}
function contrast(f,b){const a=luminance(rgb(f)),z=luminance(rgb(b));return (Math.max(a,z)+.05)/(Math.min(a,z)+.05)}
function darker(hex,factor){return '#'+hex.slice(1).match(/../g).map(x=>Math.round(parseInt(x,16)*factor).toString(16).padStart(2,'0')).join('')}
async function open(file,width,height){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
  // Carbon stylesheet refers to IBM's CDN. Resolve its fonts to the same licensed local package for reproducibility.
  await page.route('https://1.www.s81c.com/common/carbon/plex/fonts/**',async route=>{
    const rel=new URL(route.request().url()).pathname.split('/common/carbon/plex/fonts/')[1];
    const local=resolve(here,'node_modules/@ibm/plex',rel);
    if(existsSync(local)) await route.fulfill({path:local,contentType:'font/woff2'});
    else await route.abort();
  });
  await page.goto(url+'/'+file,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
  return page;
}
async function measure(page,selector){
  return page.locator(selector).first().evaluate(el=>{
    const s=getComputedStyle(el),r=el.getBoundingClientRect();return {color:s.color,background:s.backgroundColor,font:s.fontFamily,weight:s.fontWeight,size:s.fontSize,leading:s.lineHeight,tracking:s.letterSpacing,radius:s.borderRadius,width:r.width,height:r.height,focus:s.outlineStyle,overflow:document.documentElement.scrollWidth>innerWidth};
  });
}
async function platformFonts(page,selector){
  const session = await page.context().newCDPSession(page);
  try {
    await session.send('DOM.enable');
    await session.send('CSS.enable');
    const {root} = await session.send('DOM.getDocument');
    const {nodeId} = await session.send('DOM.querySelector',{nodeId:root.nodeId,selector});
    return (await session.send('CSS.getPlatformFontsForNode',{nodeId})).fonts.map(f=>({family:f.familyName,custom:f.isCustomFont,glyphs:f.glyphCount}));
  } finally { await session.detach(); }
}
async function injectBrand(page,selected){
  const values=Object.fromEntries(selected.brand.effective_overrides.map(item=>[item.role,item.resolved_value]));
  const color=values['action.primary']||values['brand.field'];
  if(selected.provider==='carbon'){
    await page.locator('.app-theme').evaluate((el,[color,hover,active])=>{
      el.style.setProperty('--cds-button-primary',color);el.style.setProperty('--cds-button-primary-hover',hover);el.style.setProperty('--cds-button-primary-active',active);
    },[color,darker(color,.84),darker(color,.66)]);
  }else{
    const fonts=values['font.latin'].map(x=>x.includes(' ')?'"'+x+'"':x).join(', ');
    await page.evaluate(([color,hover,active,fonts])=>{
      const s=document.documentElement.style;s.setProperty('--brand-field',color);s.setProperty('--brand-hover',hover);s.setProperty('--brand-active',active);s.setProperty('--font-latin',fonts);
    },[color,darker(color,.84),darker(color,.66),fonts]);
  }
  const zh = selected.brand.profile.typography['zh-Hans'].map(x=>x.includes(' ')?'\"'+x+'\"':x).join(', ');
  await page.evaluate(zh=>document.documentElement.style.setProperty('--font-zh',zh),zh);
  await page.evaluate(async()=>{await document.fonts.ready});
  await page.waitForTimeout(300);
}
async function screenshot(page,name){await page.screenshot({path:resolve(out,name+'.png'),fullPage:true,animations:'disabled'})}
const geist=dispatch('geist','typography','color','layout','interaction');
const carbon=dispatch('carbon','typography','color','layout','components');
const idl=dispatch('ibm-design-language','typography','color','layout','imagery','print');
try{
  const page=await open('geist.html',1280,900);
  const h=await measure(page,'h1'),button=await measure(page,'#primary');
  check('G-TYPE','Desktop heading 48 style',[h.size,h.leading,h.weight,h.tracking],['48px','56px','600','-2.88px'],h.size==='48px'&&h.leading==='56px'&&h.weight==='600'&&h.tracking==='-2.88px');
  check('G-INTERACTION','Desktop action hit target',button.height,'>=24px',button.height>=24);
  check('G-COLOR','Primary contrast',contrast(button.color,button.background),'>=4.5',contrast(button.color,button.background)>=4.5);
  check('G-LAYOUT','Resting raised media radius',(await measure(page,'.signal')).radius,'12px',(await measure(page,'.signal')).radius==='12px');
  const gf=await platformFonts(page,'h1');
  check('G-TYPE','Actual default Geist font',gf,'custom Geist family',gf.some(x=>x.custom&&/geist/i.test(x.family)));
  await screenshot(page,'geist-default');
  await injectBrand(page,geist);
  const branded=await measure(page,'#primary');
  check('G-COLOR','Independent brand action',branded.background,'rgb(0, 90, 81)',branded.background==='rgb(0, 90, 81)'&&contrast(branded.color,branded.background)>=4.5);
  check('G-TYPE','Brand font is active',(await measure(page,'h1')).font,'IBM Plex Sans',(await measure(page,'h1')).font.startsWith('"IBM Plex Sans"')|| (await measure(page,'h1')).font.startsWith('IBM Plex Sans'));
  const gbf=await platformFonts(page,'h1');
  check('G-TYPE','Actual brand Plex Latin font',gbf,'custom IBM Plex',gbf.some(x=>x.custom&&/plex/i.test(x.family)));
  await screenshot(page,'geist-brand');
  await page.setViewportSize({width:390,height:844});
  const m=await measure(page,'h1'),mb=await measure(page,'#primary');
  check('G-LAYOUT','Mobile reflow',m.overflow,false,!m.overflow);
  check('G-TYPE','Mobile heading',[m.size,m.leading],['32px','40px'],m.size==='32px'&&m.leading==='40px');
  check('G-INTERACTION','Mobile action',mb.height,'>=44px',mb.height>=44);
  check('G-TYPE','Brand Chinese font stack',(await measure(page,'[lang=zh-Hans]')).font,'Noto Sans SC Variable',(await measure(page,'[lang=zh-Hans]')).font.includes('Noto Sans SC Variable'));
  const gzh=await platformFonts(page,'[lang=zh-Hans]');
  check('G-TYPE','Actual open Chinese font glyphs',gzh,'custom Noto SC',gzh.some(x=>x.custom&&/noto/i.test(x.family)));
  await page.locator('#primary').focus();
  check('G-INTERACTION','Focus visible',(await measure(page,'#primary')).focus,'solid',(await measure(page,'#primary')).focus==='solid');
  await screenshot(page,'geist-brand-mobile');
  await page.locator('#primary').evaluate(el=>{el.style.background='#eeeeee';el.style.height='20px';el.style.minHeight='20px'});
  const bad=await measure(page,'#primary');
  check('G-COLOR','Injected low-contrast fault detected',contrast(bad.color,bad.background),'<4.5',contrast(bad.color,bad.background)<4.5);
  check('G-INTERACTION','Injected small-target fault detected',bad.height,'<44px',bad.height<44);
  await page.close();

  const cp=await open('carbon.html',1280,900);
  await cp.getByRole('heading',{name:'Work orders'}).waitFor();
  const cb=await measure(cp,'#primary');
  check('C-COLOR','Official default primary',cb.background,'rgb(15, 98, 254)',cb.background==='rgb(15, 98, 254)');
  check('C-COMPONENTS','Actual Carbon button and table class',await cp.locator('.cds--btn--primary,.cds--data-table').count(),2,await cp.locator('.cds--btn--primary,.cds--data-table').count()>=2);
  check('C-LAYOUT','Spacing scale in summary',(await cp.locator('.summary>div').first().evaluate(e=>getComputedStyle(e).padding)), '24px',await cp.locator('.summary>div').first().evaluate(e=>getComputedStyle(e).padding)==='24px');
  await screenshot(cp,'carbon-default');
  await injectBrand(cp,carbon);
  const cbb=await measure(cp,'#primary');

  check('C-COLOR','Theme primary brand override',cbb.background,'rgb(0, 90, 81)',cbb.background==='rgb(0, 90, 81)'&&contrast(cbb.color,cbb.background)>=4.5);
  await cp.locator('#primary').hover();await cp.waitForTimeout(250);
  const hover=await measure(cp,'#primary');
  check('C-COLOR','Theme hover distinct and readable',hover.background,'changed; >=4.5 contrast',hover.background!==cbb.background&&contrast(hover.color,hover.background)>=4.5);
  await cp.mouse.move(0,0);await cp.waitForTimeout(250);
  check('C-TYPE','Brand Chinese font stack',(await measure(cp,'[lang=zh-Hans]')).font,'Noto Sans SC Variable',(await measure(cp,'[lang=zh-Hans]')).font.includes('Noto Sans SC Variable'));
  const czh=await platformFonts(cp,'[lang=zh-Hans]');
  check('C-TYPE','Actual open Chinese font glyphs',czh,'custom Noto SC',czh.some(x=>x.custom&&/noto/i.test(x.family)));
  const clf=await platformFonts(cp,'h1');
  check('C-TYPE','Actual official Plex font',clf,'custom IBM Plex',clf.some(x=>x.custom&&/plex/i.test(x.family)));
  await screenshot(cp,'carbon-brand');
  await cp.getByRole('button',{name:'Asset'}).click();
  check('C-COMPONENTS','Official table sort',await cp.locator('th').filter({hasText:'Asset'}).getAttribute('aria-sort'),'ascending',await cp.locator('th').filter({hasText:'Asset'}).getAttribute('aria-sort')==='ascending');
  const search=cp.getByRole('searchbox');
  await search.fill('East station');
  check('C-COMPONENTS','Filter reduces rows',await cp.locator('tbody tr').count(),1,await cp.locator('tbody tr').count()===1);
  await search.fill('');
  await cp.locator('#primary').click();await cp.getByRole('dialog').waitFor();
  check('C-ACCESS','Modal has accessible name',await cp.getByRole('dialog').getAttribute('aria-label')||await cp.getByRole('dialog').getAttribute('aria-labelledby'),'present',await cp.getByRole('dialog').getAttribute('aria-label')!==null||await cp.getByRole('dialog').getAttribute('aria-labelledby')!==null);
  await cp.getByRole('button',{name:'Cancel'}).click();
  check('C-COMPONENTS','Cancel preserves data',await cp.locator('tbody tr').count(),5,await cp.locator('tbody tr').count()===5);
  await cp.locator('#primary').click();await cp.getByRole('button',{name:'Create',exact:true}).click();
  await cp.getByText('MW-105',{exact:true}).waitFor();
  check('C-COMPONENTS','Create updates records',await cp.locator('tbody tr').count(),6,await cp.locator('tbody tr').count()===6);
  await cp.setViewportSize({width:390,height:844});
  check('C-LAYOUT','Mobile page no global overflow',(await measure(cp,'h1')).overflow,false,!(await measure(cp,'h1')).overflow);
  await cp.getByText('Scroll horizontally to view all columns.').waitFor();
  const scrollable=await cp.locator('.table-scroll').evaluate(el=>{el.scrollLeft=el.scrollWidth;const moved=el.scrollLeft>0;el.scrollLeft=0;return moved});
  check('C-LAYOUT','Mobile contained table can scroll to remaining columns',scrollable,true,scrollable);
  check('C-LAYOUT','Mobile search fits',(await measure(cp,'input[type=search]')).width,'>=180px',(await measure(cp,'input[type=search]')).width>=180);
  await cp.evaluate(()=>window.scrollTo(0,0));
  await screenshot(cp,'carbon-brand-mobile');
  await cp.mouse.move(0,0);
  await cp.locator('.app-theme').evaluate(el=>el.style.setProperty('--cds-button-primary','#eee'));
  await cp.waitForTimeout(300);
  const cf=await measure(cp,'#primary');
  check('C-COLOR','Injected theme contrast defect detected',contrast(cf.color,cf.background),'<4.5',contrast(cf.color,cf.background)<4.5);
  await cp.close();

  const ip=await open('idl.html',900,1200);
  const dimensions=await ip.locator('.sheet').evaluate(el=>{const s=getComputedStyle(el);return {cols:s.gridTemplateColumns.split(' ').map(parseFloat),gutter:parseFloat(s.columnGap),pad:parseFloat(s.paddingLeft),height:el.getBoundingClientRect().height,content:el.scrollHeight,client:el.clientHeight}});
  const mm=96/25.4;
  check('I-GRID','A4 live area equal divisions',dimensions.cols,'4 x 41.5mm',dimensions.cols.length===4&&dimensions.cols.every(x=>Math.abs(x-41.5*mm)<.25));
  check('I-GRID','Base-unit gutter and margins',[dimensions.gutter,dimensions.pad],'4mm / 16mm',Math.abs(dimensions.gutter-4*mm)<.25&&Math.abs(dimensions.pad-16*mm)<.25);
  check('I-COMPOSITION','Sheet content fits',dimensions.content,dimensions.client,dimensions.content<=dimensions.client);
  const ih=await measure(ip,'h1');
  check('I-TYPE','42/50 point headline',[ih.size,ih.leading],['56px','66.6667px'],Math.abs(parseFloat(ih.size)-56)<.01&&Math.abs(parseFloat(ih.leading)-66.6667)<.01);
  const field=await measure(ip,'.field');
  check('I-COLOR','Default IBM blue field',field.background,'rgb(15, 98, 254)',field.background==='rgb(15, 98, 254)');
  await ip.pdf({path:resolve(out,'idl-default.pdf'),printBackground:true,preferCSSPageSize:true});
  await injectBrand(ip,idl);
  const ib=await measure(ip,'.field');
  check('I-COLOR','Brand field has adequate white text contrast',contrast(ib.color,ib.background),'>=4.5',ib.background==='rgb(0, 90, 81)'&&contrast(ib.color,ib.background)>=4.5);
  check('I-TYPE','Brand Chinese font stack',(await measure(ip,'[lang=zh-Hans]')).font,'Noto Sans SC Variable',(await measure(ip,'[lang=zh-Hans]')).font.includes('Noto Sans SC Variable'));
  const izh=await platformFonts(ip,'[lang=zh-Hans]');
  check('I-TYPE','Actual open Chinese font glyphs',izh,'custom Noto SC',izh.some(x=>x.custom&&/noto/i.test(x.family)));
  await ip.pdf({path:resolve(out,'idl-brand.pdf'),printBackground:true,preferCSSPageSize:true});
  await ip.locator('.sheet').evaluate(el=>el.style.gridTemplateColumns='1fr 2fr 1fr 1fr');
  const badGrid=await ip.locator('.sheet').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').map(parseFloat));
  check('I-GRID','Injected unequal columns detected',badGrid,'not equal',Math.max(...badGrid)-Math.min(...badGrid)>1);
  await ip.close();

  for(const choice of [geist,carbon,idl])check('ROUTING','Only selected provider routes, same external brand',{provider:choice.provider,brand:choice.brand.profile.id,topics:Object.keys(choice.topics),gaps:choice.gaps},'no unintended provider or gaps',choice.brand.profile.id==='meridian-example'&&choice.gaps.length===0&&Object.values(choice.topics).every(p=>p.includes(dirname(choice.manifest))));
}finally{
  await writeFile(resolve(out,'checks.json'),JSON.stringify(results,null,2)+'\n');
  await browser.close();server.close();
}
console.log(results.filter(r=>r.pass).length+'/'+results.length,'checks passed');
assert(results.every(r=>r.pass),'Validation contains failures');
