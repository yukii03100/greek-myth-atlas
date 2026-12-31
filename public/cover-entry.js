const cover = document.querySelector('.cover');
const title = cover.querySelector('h1');
const titleLink = cover.querySelector('.title-link');
const enter = cover.querySelector('.enter');
const characters = document.querySelector('#characters-preview');
const canvas = document.querySelector('#particles');
const duration = 750;
const pause = 1000;
const revealDuration = 550;
let requested = false;

function prepareCharacters(){
  return new Promise(resolve=>{
    let observer;
    let decoding = false;
    const timeout = setTimeout(()=>finish(false),12000);
    function finish(ready){
      clearTimeout(timeout);
      observer?.disconnect();
      characters.removeEventListener('load',inspect);
      resolve(ready);
    }
    function inspect(){
      const gallery = characters.contentDocument?.querySelector('#characters .character-showcase');
      const portrait = gallery?.querySelector('.preview-figure img');
      if(!portrait){
        const app = characters.contentDocument?.querySelector('#app');
        if(app){
          observer?.disconnect();
          observer = new MutationObserver(inspect);
          observer.observe(app,{childList:true,subtree:true});
        }
        return;
      }
      if(decoding)return;
      decoding = true;
      observer?.disconnect();
      portrait.decode().then(
        ()=>requestAnimationFrame(()=>requestAnimationFrame(()=>finish(true))),
        ()=>finish(false)
      );
    }
    characters.addEventListener('load',inspect);
    inspect();
  });
}
const ready = prepareCharacters();

function dissolve(){
  const bounds=title.getBoundingClientRect();
  const width=Math.ceil(bounds.width);
  const height=Math.ceil(bounds.height);
  const source=document.createElement('canvas');
  source.width=width;
  source.height=height;
  const mask=source.getContext('2d');
  const ctx=canvas.getContext('2d');
  if(!mask||!ctx||!width||!height)return;
  const style=getComputedStyle(title);
  mask.font=[style.fontWeight,style.fontSize,style.fontFamily].join(' ');
  mask.letterSpacing=style.letterSpacing;
  mask.textAlign='center';
  mask.textBaseline='middle';
  mask.fillText('MYTHS',width/2,height/2);
  const {data}=mask.getImageData(0,0,width,height);
  const step=Math.max(2,Math.round(width/165));
  const points=[];
  for(let y=0;y<height;y+=step)for(let x=0;x<width;x+=step){
    if(data[(y*width+x)*4+3]<130)continue;
    points.push({x:bounds.left+x,y:bounds.top+y,
      dx:(x/width-.33)*innerWidth*.33+(Math.random()-.5)*105,
      dy:(Math.random()-.72)*180,
      delay:(1-x/width)*.22+Math.random()*.17});
  }
  const ratio=Math.min(devicePixelRatio,2);
  canvas.width=innerWidth*ratio;
  canvas.height=innerHeight*ratio;
  ctx.scale(ratio,ratio);
  ctx.fillStyle='#111';
  canvas.hidden=false;
  const start=performance.now();
  function frame(now){
    const time=Math.min(1,(now-start)/duration);
    ctx.clearRect(0,0,innerWidth,innerHeight);
    for(const point of points){
      const progress=Math.max(0,(time-point.delay)/(1-point.delay));
      const size=step*(1-progress*.85);
      ctx.globalAlpha=1-progress;
      ctx.fillRect(point.x+point.dx*progress,point.y+point.dy*progress,size,size);
    }
    if(time<1) requestAnimationFrame(frame);
    else canvas.hidden=true;
  }
  requestAnimationFrame(frame);
}

function showCharacters(){
  cover.hidden = true;
  characters.inert = false;
  characters.removeAttribute('aria-hidden');
  characters.focus();
}

async function enterAtlas(){
  if(requested)return;
  requested = true;
  if(!await ready){
    location.assign(enter.href);
    return;
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    showCharacters();
    return;
  }
  dissolve();
  cover.classList.add('is-entering');
  setTimeout(()=>{
    cover.classList.add('is-revealing');
    setTimeout(showCharacters,revealDuration);
  },duration+pause);
}

for(const link of [titleLink,enter])link.addEventListener('click',event=>{
  if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  enterAtlas();
});
document.addEventListener('keydown',event=>{
  if(event.key==='Enter'&&event.target===document.body){
    event.preventDefault();
    enterAtlas();
  }
});
