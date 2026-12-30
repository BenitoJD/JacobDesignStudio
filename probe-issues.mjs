import { chromium } from '@playwright/test'
const BASE='https://jacobdesignstudio.com'
const b=await chromium.launch()
for (const [w,h] of [[768,1024],[390,844]]) {
  const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:w<768,hasTouch:w<768}); const page=await ctx.newPage()
  await page.goto(BASE+'/',{waitUntil:'load',timeout:45000}); await page.waitForTimeout(500)
  const details=page.locator('#offers article').first().getByRole('link',{name:/View package details/i})
  console.log(w,'details count',await details.count())
  await details.click()
  await page.waitForURL(/\/offers/, {timeout:15000}).catch(()=>console.log(w,'no url'))
  await page.waitForTimeout(1200)
  console.log(w,'url',page.url())
  const info=await page.evaluate(()=>{
    const t=document.getElementById('package-essential-interiors'); const inc=document.getElementById('inclusions')
    const header=document.querySelector('header'); const hr=header?.getBoundingClientRect()
    const hcs=header?getComputedStyle(header):null
    return {hash:location.hash, scrollY:Math.round(scrollY), targetTop:t?Math.round(t.getBoundingClientRect().top):null, targetScrollMargin:t?getComputedStyle(t).scrollMarginTop:null, headerRect:hr?{top:Math.round(hr.top),bottom:Math.round(hr.bottom),h:Math.round(hr.height),pos:hcs.position}:null, incSummaries:document.querySelectorAll('#inclusions summary').length, incDetails:document.querySelectorAll('#inclusions details').length, incButtons:document.querySelectorAll('#inclusions button').length, sections:document.querySelectorAll('section').length}
  })
  console.log(w, JSON.stringify(info))
  await ctx.close()
}
// modal at 280
{
  const ctx=await b.newContext({viewport:{width:280,height:653},isMobile:true,hasTouch:true}); const page=await ctx.newPage()
  await page.goto(BASE+'/products/kitchen/l-shape-kitchen/l-shape-modular-kitchen',{waitUntil:'load',timeout:45000}); await page.waitForTimeout(200)
  await page.getByRole('button',{name:/Get a Quote for This Design/i}).first().scrollIntoViewIfNeeded(); await page.getByRole('button',{name:/Get a Quote for This Design/i}).first().click(); await page.waitForTimeout(400)
  const d=await page.evaluate(()=>{
    const dlg=document.querySelector('[role="dialog"]'); if(!dlg) return {none:true}
    const r=dlg.getBoundingClientRect(); const cs=getComputedStyle(dlg); let p=dlg.parentElement, chain=[]
    while(p&&p!==document.body){ const s=getComputedStyle(p); chain.push({tag:p.tagName,ovY:s.overflowY,maxH:s.maxHeight,pos:s.position,cls:(p.className||'').slice(0,50)}); p=p.parentElement }
    const buttons=[...dlg.querySelectorAll('button')].map(b=>{const br=b.getBoundingClientRect(); return {label:(b.textContent||b.getAttribute('aria-label')||'').trim().slice(0,20),y:Math.round(br.y),bottom:Math.round(br.bottom)}})
    return {rect:{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height),bottom:Math.round(r.bottom)},cs:{overflowY:cs.overflowY,maxH:cs.maxHeight,position:cs.position},scrollH:dlg.scrollHeight,clientH:dlg.clientHeight,chain:chain.slice(0,4),buttons}
  })
  console.log('modal280', JSON.stringify(d))
  await ctx.close()
}
await b.close()
