// Run with Node from the project directory. No dependencies.
'use strict'
const fs=require('node:fs')
const path=require('node:path')
const root=path.resolve(__dirname,'..')
const read=file=>fs.readFileSync(path.join(root,file),'utf8')
function data(file){
  const mime={'.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml'}[path.extname(file)]
  if(!mime)throw new Error(file)
  return 'data:'+mime+';base64,'+fs.readFileSync(path.join(root,file)).toString('base64')
}
function css(file){
  return read(file).replace(/url\(["']?(\.\.?\/[^)"']+)["']?\)/g,(_,url)=>'url("'+data(path.posix.join(path.posix.dirname(file),url))+'")')
}
const styles=css('assets/fonts/fonts.css')+'\n'+css('assets/css/styles.css')
const content=read('assets/js/content.js').replace(/assets\/img\/[\w-]+\.webp/g,data)
const app=read('assets/js/app.js').replace(/    if \(location.protocol === 'file:'[^\n]+\n([\s\S]*?return)\n    }\n    fetch[\s\S]*?\n  }\)/, '$1\n  })')
let html=read('index.html')
  .replace('assets/img/favicon.svg',data('assets/img/favicon.svg'))
  .replace('assets/img/hello.webp',data('assets/img/hello.webp'))
  .replace(/<link rel="stylesheet"[^>]*>/g,'')
  .replace('</head>',()=>'<style>'+styles+'\ndialog{color:var(--ink);border:0;background:var(--bg);width:min(920px,96vw);max-height:90dvh;padding:0 0 12px;border-radius:20px}dialog::backdrop{background:#17243799}dialog form{position:sticky;top:0;background:var(--bg);padding:8px 14px;display:flex;justify-content:end}dialog button{background:var(--ink);color:white;cursor:pointer;border:0;width:44px;height:44px;font-size:24px;border-radius:50%}dialog .legal h1{margin-top:8px}</style></head>')
  .replace(/<script src="assets\/js\/content.js[^>]*><\/script>/,()=>'<script>'+content+'</script>')
  .replace(/<script src="assets\/js\/app.js[^>]*><\/script>/,()=>'<script>'+app+'</script>')
let dialogs=''
for(const id of ['offer','privacy']){
 const legal=read(id+'.html').match(/<main class="wrap legal">([\s\S]*?)<\/main>/)[1]
 dialogs+='<dialog id="'+id+'" lang="uk" aria-labelledby="'+id+'-title"><form method="dialog"><button aria-label="Закрити">×</button></form><article class="wrap legal">'+legal.replace('<h1>','<h1 id="'+id+'-title">')+'</article></dialog>'
 html=html.replace('href="'+id+'.html"','href="#'+id+'" data-legal="'+id+'"')
}
html=html.replace('</body>',()=>dialogs+`<script>
document.querySelectorAll('[data-legal]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault()
  const dialog=document.getElementById(a.dataset.legal)
  dialog.showModal()
  dialog.scrollTop=0
}))
</script></body>`)
fs.writeFileSync(path.join(root,'WeSpeak.html'),html)
