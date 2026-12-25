// node Comedy.cjs > frames.rgb or pipe stdout to FFmpeg. Use --proof for keyframes.
const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
const scenes=[
[2,'office','alert 555 270 306','C-7 340 247 150'],
[3,'C-office','C-director 586 245 420','C-13 404 250 145','T23 373 250 268'],
[3,'C-staff','C-panic 595 250 416','C-1 262 236 105','C-2 368 257 254'],
[3,'office','C-storm 522 264 402','T24 280 248 102','T25 320 260 211','T26 200 240 312'],
[2,'C-night','C-sleep 590 265 406','C-8 390 246 245'],
[3,'C-dream','C-storm 410 268 359','certificate 132 94 687','certificate 110 425 327','C-9 393 254 181'],
[2,'C-dream','C-hero 455 270 346','C-10 348 248 150'],
[2,'C-staff','C-rescue 615 256 388','C-10 346 245 165','T1 240 252 290'],
[4,'office','grades 180 156 500','exam 180 361 500','folder 295 249 613','T28 395 248 120','T29 410 248 236','T30 325 248 347'],
[4,'lounge','happy 600 274 413','T31 417 248 110','T32 425 248 210','T11 402 248 312'],
[3,'C-cafe','C-chair 450 270 388','T33 322 247 144','T34 365 247 266'],
[3,'C-staff','C-fun 580 267 401','C-11 360 242 133','C-12 315 245 261'],
[3,'stage','C-ask 549 270 713','C-5 372 245 220','gift 196 251 410'],
[3,'stage','C-wow 549 270 698','T35 386 247 125','T14 298 245 208','T15 193 245 462'],
[1.5,'stage','C-lens 562 264 427','C-3 310 248 181'],
[1.5,'stage','C-hero 320 270 511','C-4 351 250 160','T35 390 248 364'],
[4,'stage','T35 360 248 106','T14 278 248 187','T15 185 248 413','T16 271 248 525','T36 364 248 632','gift 155 265 721'],
[5,'stage','phone 458 259 559','T38 386 250 130','T37 398 250 224','T17 176 246 337','T18 211 246 405','T19 381 246 531'],
[5,'C-cafe','C-wink 607 268 392','T33 272 243 105','T34 335 244 212','C-6 329 250 323','C-hero 126 88 729']]
;(async()=>{let imgs={},proof=process.argv.includes('--proof'),w=720,h=1280,c=createCanvas(w,h),x=c.getContext('2d'); x.scale(w/540,w/540)
for(let [k,[d,b,...a]] of scenes.entries()){
let get=async s=>imgs[s]??=await loadImage(s+'.png'),bg=await get(b)
let layers=await Promise.all(a.map(async s=>{let [n,...v]=s.split(' ');return [await get(n),n,...v.map(Number)]}))
for(let j=proof?Math.floor(d*17):0;j<d*24;j++){
let t=j/24,z=t/d
x.drawImage(bg,-10*z,-18*z,540+20*z,960+36*z)
for(let [i,[im,n,l,u,v]] of layers.entries()){
let p=Math.max(0,Math.min(1,(t-i*.074)/.34)),q=1-p,r=l*im.height/im.width
let fly=n==='certificate',hero=n==='C-hero',type=/^(T|C-\d)/.test(n)
x.save();x.globalAlpha=i===0?1:p
x.translate(u+(fly?120*z:hero?12*Math.sin(t*4):0),v+r/2+(hero?12*Math.sin(t*6):fly?-120*z:0)+(i?65*q*q:0))
if(fly)x.rotate(t*3); if(n==='C-storm')x.rotate(.13*Math.sin(5*t))
let m=type?1+q*q*(1.7-2.7*q):1+.05*z
if(hero&&k===6)m*=1-.9*q
x.scale(m,m);x.drawImage(im,-l/2,-r/2,l,r);x.restore()
}
if(proof){fs.writeFileSync('frame'+String(k).padStart(2,'0')+'.jpg',c.toBuffer('image/jpeg',90));break}
if(!process.stdout.write(c.data()))await new Promise(r=>process.stdout.once('drain',r))
}
}})()
