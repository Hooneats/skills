import {copyFileSync} from 'node:fs';copyFileSync('node_modules/gsap/dist/gsap.min.js','motion/gsap.min.js')
import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import {execFileSync} from 'node:child_process'
import {writeFileSync,mkdirSync} from 'node:fs'
const ids=[0,1,2,4]
if(process.argv[2]!==undefined && !ids.map(String).includes(process.argv[2]))throw Error('장면 번호 0, 1, 2, 4 중 선택')
mkdirSync('assets',{recursive:true})
await build({entryPoints:['scene.js'],bundle:true,outfile:'motion/bundle.js'})
execFileSync('npx',['hyperframes','lint','motion'],{stdio:'inherit'})
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
let p=await b.newPage()
p.on('pageerror',console.error)
await p.goto(new URL('motion/index.html',import.meta.url).href)
try {
for(const j of ids){
if(process.argv[2]!==undefined && j!==Number(process.argv[2]))continue
const fps=15, duration=8, start=j*4+Math.min(j,3)*4
let frames=[]
for(let i=0;i<duration*fps;i++){
let data=await p.evaluate(t=>{window.__timelines.main.seek(t,false);return document.querySelector('canvas').toDataURL()},start+i/fps)
frames.push(Buffer.from(data.split(',')[1],'base64'))
}
writeFileSync('assets/'+j+'.png',frames[j===0||j===2?105:j===1?94:96])
execFileSync('ffmpeg',['-loglevel','error','-y','-framerate',String(fps),'-f','image2pipe','-i','pipe:0','-filter_complex','split[a][b];[a]palettegen[p];[b][p]paletteuse=dither=bayer:bayer_scale=4','-loop','0','assets/'+j+'.gif'], {input:Buffer.concat(frames),stdio:['pipe','inherit','inherit']})
console.log(j)}
} finally { await b.close() }
