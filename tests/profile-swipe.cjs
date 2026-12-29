// Install playwright-core and run "node tests/profile-swipe.cjs" with Chrome available.
// Use browser-generated touch events so implicit pointer capture is exercised.
const {chromium} = require("playwright-core")
const path = require("node:path")
const {pathToFileURL} = require("node:url")
const assert = require("node:assert/strict")
;(async () => {
 const browser = await chromium.launch({channel:'chrome',headless:true})
 try {
 const errors=[]
 const src=process.argv[2]||path.join(__dirname, '..', 'index.html')
 const page=await browser.newPage({viewport:{width:Number(process.argv[3])||390,height:830},isMobile:true,hasTouch:true})
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(pathToFileURL(path.resolve(src)).href)
 const frame=src.includes('Mobile')?page.frames()[1]:page.mainFrame()
 const cdp=await page.context().newCDPSession(page)
 const touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x===undefined?[]:[{x,y}]})
 for(const id of ['founder-list','teacher-list']){
  const stack=frame.locator('#'+id)
  const card=stack.locator('.shuffle-photo')
  await card.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
  await page.waitForTimeout(160)
  const box=await card.boundingBox()
  const x=Math.round(box.x+box.width/2),y=Math.round(box.y+box.height/2)
  const active=()=>stack.locator('article').evaluateAll(nodes=>nodes.findIndex(n=>!n.inert))
  const swipe=async(dx,dy=0,cancel=false)=>{
    await touch('touchStart',x,y)
    for(let i=1;i<=6;i++){await touch('touchMove',x+dx*i/6,y+dy*i/6)}
    await touch(cancel?'touchCancel':'touchEnd')
    await page.waitForTimeout(680)
  }
  const start=await active()
  await swipe(-100,5)
  assert.notEqual(await active(),start)
  await swipe(90,-4)
  assert.equal(await active(),start)
  await page.touchscreen.tap(x,y)
  await page.waitForTimeout(940)
  assert.notEqual(await active(),start)
  await swipe(38)
  assert.equal(await active(),start)
  await swipe(-92,0,true)
  assert.equal(await active(),start)
  const before=await frame.evaluate(()=>scrollY)
  await swipe(8,-110)
  assert.equal(await active(),start)
  assert.ok((await frame.evaluate(()=>scrollY))>before+25)
  await card.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
  await page.waitForTimeout(300)
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x-110,y+5,{steps:9});await page.mouse.up()
  await page.waitForTimeout(1000)
  assert.notEqual(await active(),start)
  console.log(id,'both directions, tap, short swipe, cancellation, vertical scroll, mouse OK')
 }
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
