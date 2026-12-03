(() => {
  'use strict';
  const papers = window.PAPERS || [];
  const publications = window.PUBLICATIONS || {};
  const institutions = window.INSTITUTIONS || {};
  const institutionKey = window.institutionKey || (name => name);
  const institutionAliases = window.institutionAliases || (name => [name]);
  const stars = window.REPO_STARS || {};
  const workTasks = window.WORK_TASKS || {};
  const paperById = new Map(papers.map(p => [p.id, p]));
  const films = (window.FILMS || []).map(f => ({...f, id:f.id || f.paperId, kind:f.kind || 'video'}));
  const filmById = new Map(films.map(f => [f.id,f]));
  const mediaByWork = new Map();
  for (const f of films) {
    if (!mediaByWork.has(f.paperId)) mediaByWork.set(f.paperId,[]);
    mediaByWork.get(f.paperId).push(f);
  }
  const byId = id => document.getElementById(id);
  const dialog = byId('detail');
  const content = byId('detail-content');
  const input = byId('search');
  const list = byId('paper-list');
  const grid = byId('film-grid');
  let opener, visibleHash = '', closeDestination = '';
  let paperPage = 1, filmPage = 1, mediaTimer;
  let activeCard = null;

  function el(tag, cls, value) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value !== undefined) node.textContent = value;
    return node;
  }
  function icon(name) {
    const ns='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(ns,'svg'), use=document.createElementNS(ns,'use');
    svg.setAttribute('class','icon'); svg.setAttribute('aria-hidden','true');
    use.setAttribute('href','#s-'+name); svg.append(use); return svg;
  }
  function external(label,url) {
    const a=el('a','link-button',label);
    a.href=url; a.target='_blank'; a.rel='noopener noreferrer'; return a;
  }
  function linkTo(type,id,cls,text) {
    const a=el('a',cls,text);
    if (type === 'paper') {
      a.href='article.html?paper='+encodeURIComponent(id);
    } else {
      a.href='#film/'+encodeURIComponent(id);
      a.dataset.detail='film';
    }
    return a;
  }
  function unique(values) {return [...new Set(values.filter(Boolean))];}
  function setOptions(id,values,label) {
    const select=byId(id);
    const labels=unique(values);
    select.replaceChildren(...['',...labels].map(value=>{
      const option=el('option','',value || label); option.value=value; return option;
    }));
  }
  function matchSelect(id,value) {
    const choice=byId(id).value;
    return !choice || (Array.isArray(value) ? value.includes(choice) : value===choice);
  }
  function norm(value) {
    return String(value || '').normalize('NFKC').toLowerCase().replace(/[\s_–—-]+/g,'');
  }
  function duration(seconds) {
    return Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');
  }
  function still(film) {return film.still || film.poster || (film.kind==='image' ? film.src : '');}
  function imageFor(film,cls,priority=false) {
    const image=el('img',cls);
    image.alt=''; image.decoding='async'; image.loading=priority?'eager':'lazy';
    image.referrerPolicy='no-referrer';
    if(priority) image.fetchPriority='high';
    const paths=unique([still(film),film.poster,film.kind==='image' && film.src]);
    let index=0;
    image.addEventListener('error',()=>{
      if(++index<paths.length) image.src=paths[index]; else image.hidden=true;
    });
    if(paths.length) image.src=paths[0]; else image.hidden=true;
    return image;
  }

  async function coverPaintings() {
    const gallery=document.querySelector('.cover-paintings');
    const paintings=Array.from(gallery.children);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let current=paintings[0], next=null, loading=false;
    try {
      await current.decode();
    } catch { /* The inline preview still provides the original opening. */ }
    gallery.classList.add('is-ready');

    async function prepareNext() {
      if(loading || next || reduced.matches)return;
      loading=true;
      while(paintings.length>1 && !next) {
        const index=(paintings.indexOf(current)+1)%paintings.length;
        const image=paintings[index];
        try {
          if(!image.hasAttribute('src'))image.src=image.dataset.src;
          await image.decode();
          next=image;
        } catch {
          paintings.splice(index,1);
        }
      }
      loading=false;
    }
    gallery.addEventListener('animationiteration',event=>{
      if(event.target===gallery && event.animationName==='cover-drift' && next) {
        next.classList.add('is-entering');
      }
    });
    gallery.addEventListener('animationend',event=>{
      if(event.animationName!=='cover-dissolve' || event.target!==next)return;
      current.classList.remove('is-current');
      next.classList.replace('is-entering','is-current');
      current=next;
      next=null;
      prepareNext();
    });
    reduced.addEventListener('change',()=>{
      if(reduced.matches)next?.classList.remove('is-entering');
      else prepareNext();
    });
    prepareNext();
  }

  function exhibition() {
    const view=byId('planet-view'), canvas=byId('planet'), ctx=canvas.getContext('2d');
    const link=byId('globe-open'), tip=byId('planet-tip'), stage=byId('exhibit');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)'), tau=2*Math.PI;
    const tileShape={inset:.043,corner:.088};
    const motionSheets=window.PLANET_ATLAS?.motion || [];
    const motionIds=new Set(motionSheets.flatMap(sheet=>sheet.films));
    const framePaths=f=>motionIds.size ? [still(f)].filter(Boolean) : unique([...(f.tileStills || []),still(f)]);
    const samples=mediaOrder().filter(f=>(!motionIds.size || motionIds.has(f.id)) && framePaths(f).length),textures=new Map();
    const sources=unique(samples.flatMap(framePaths));
    const motionTextures=new Map();
    const reels=motionSheets.map(sheet=>{
      const video=document.createElement('video');
      video.muted=true;video.defaultMuted=true;video.loop=true;video.playsInline=true;video.preload='none';
      const surface=document.createElement('canvas');
      surface.width=sheet.width*sheet.columns;
      surface.height=sheet.height*Math.ceil(sheet.films.length/sheet.columns);
      const reel={video,surface,ctx:null,src:sheet.src,frame:-1,fps:sheet.fps,revision:0,
        hasFrameCallback:typeof video.requestVideoFrameCallback==='function'};
      if(reel.hasFrameCallback){
        function decoded(){reel.revision++;video.requestVideoFrameCallback(decoded);}
        video.requestVideoFrameCallback(decoded);
      }
      sheet.films.forEach((id,i)=>motionTextures.set(id,{
        reel,image:surface,x:i%sheet.columns*sheet.width,y:Math.floor(i/sheet.columns)*sheet.height,
        width:sheet.width,height:sheet.height
      }));
      return reel;
    });
    let tiles=[], rows=[], visible=[], yaw=.42, pitch=.13, renderer=null, pendingSwaps=0;
    let side=0, radius=0, center=0, hovered=null, selected=null, pointer=null;
    let paused=reduced.matches, inside=false, onScreen=true, frame=0, previous=0, hoverPoint=null, epoch=0, revolution=0;
    let yawVelocity=0, pitchVelocity=0;
    const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
    const wrap=n=>((n%1)+1)%1;
    const stats=byId('archive-stats');
    for(const [n,label] of [[papers.length,'项研究'],[films.length,'份真机素材']]){
      const part=el('span');part.append(el('b','',n),document.createTextNode(label));stats.append(part);
    }
    if(!ctx || !samples.length){byId('planet-loading').textContent='前往「真机演示」查阅全部素材';return;}

    // Each reusable texture is an authentic still. Corners and gutters remain visible as
    // the two triangles of its spherical quadrilateral move toward the horizon.
    function makeTexture(img){
      const w=200,h=170, tile=document.createElement('canvas');tile.width=w;tile.height=h;
      const c=tile.getContext('2d'),g=1.5,r=5;
      c.fillStyle='#39424a';c.fillRect(0,0,w,h);
      c.beginPath();c.roundRect(g,g,w-2*g,h-2*g,r);c.clip();
      const ratio=(w-2*g)/(h-2*g), iw=img.naturalWidth,ih=img.naturalHeight;
      const sw=Math.min(iw,ih*ratio),sh=sw/ratio;
      c.drawImage(img,(iw-sw)/2,(ih-sh)/2,sw,sh,g,g,w-2*g,h-2*g);
      c.strokeStyle='#ede0c538';c.lineWidth=1.5;c.stroke();
      return {image:tile,x:0,y:0,width:w,height:h};
    }
    function vertex(lat,lon){const c=Math.cos(lat);return {x:c*Math.sin(lon),y:Math.sin(lat),z:c*Math.cos(lon)};}
    function appearance(group,turn,round){
      const film=group[(turn+round)%group.length];
      const frames=framePaths(film).filter(src=>textures.has(src));
      return {film,texture:frames[(Math.floor(turn/group.length)+round)%frames.length],epoch:round};
    }
    function layout(){
      const ready=samples.filter(f=>framePaths(f).some(src=>textures.has(src)));if(!ready.length)return;
      const works=new Map();
      for(const f of ready){
        if(!works.has(f.paperId))works.set(f.paperId,[]);
        works.get(f.paperId).push(f);
      }
      const workIds=[...works.keys()],uses=new Map();
      rows=[];tiles=[];
      const bands=Math.max(13,Math.ceil(Math.sqrt(workIds.length)));
      let deck=[],seed=19;
      function nextTile(excluded){
        // Deal every study once per round, independent of its media count.
        if(!deck.length){
          deck=workIds.slice();
          for(let j=deck.length-1;j>0;j--){
            seed=(seed*16807)%2147483647;
            const k=seed%(j+1);[deck[j],deck[k]]=[deck[k],deck[j]];
          }
        }
        const candidate=deck.findIndex(id=>!excluded.includes(id)), id=deck.splice(Math.max(candidate,0),1)[0];
        const group=works.get(id),turn=uses.get(id) || 0;
        uses.set(id,turn+1);
        return {group,turn,...appearance(group,turn,epoch)};
      }
      for(let row=0;row<bands;row++){
        const north=Math.PI*(.5-row/bands),south=Math.PI*(.5-(row+1)/bands),lat=(north+south)/2;
        const cols=Math.max(3,Math.round(2.05*bands*Math.cos(lat))), phase=row%2*.5;
        const ring={cols,phase,items:[]};rows.push(ring);
        for(let col=0;col<cols;col++){
          const left=tau*((col+phase)/cols-.5),right=left+tau/cols,lon=(left+right)/2;
          const excluded=[ring.items[col-1]?.film.paperId];
          if(col===cols-1)excluded.push(ring.items[0]?.film.paperId);
          if(row){
            const prior=rows[row-1],above=Math.floor(wrap((left+right)/2/tau+.5-prior.phase/prior.cols)*prior.cols);
            excluded.push(prior.items[above]?.film.paperId);
          }
          const gapLat=(north-south)*tileShape.inset,gapLon=(right-left)*tileShape.inset;
          const corners=[vertex(north-gapLat,left+gapLon),vertex(north-gapLat,right-gapLon),
            vertex(south+gapLat,right-gapLon),vertex(south+gapLat,left+gapLon)];
          const t={...nextTile(excluded),index:tiles.length,lat,lon,north,south,left,right,center:vertex(lat,lon),corners};
          ring.items.push(t);tiles.push(t);
        }
      }
      byId('planet-loading').hidden=true;
      renderer?.setMesh(tiles);
      draw();
      if(!selected || !filmById.has(selected.id))choose(centerTile()?.film || ready[0]);
      start();
    }
    function project(v,sy,cy,sp,cp){
      const x=cy*v.x+sy*v.z,z=cy*v.z-sy*v.x;
      return {x:center+radius*x,y:center-radius*(cp*v.y-sp*z),z:sp*v.y+cp*z};
    }
    function triangle(texture,a,b,c,far){
      const area=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
      if(Math.abs(area)<.025)return;
      ctx.save();ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.closePath();ctx.clip();
      if(!far) ctx.transform(b.x-a.x,b.y-a.y,c.x-a.x,c.y-a.y,a.x,a.y);
      else ctx.transform(a.x-b.x,a.y-b.y,a.x-c.x,a.y-c.y,b.x+c.x-a.x,b.y+c.y-a.y);
      ctx.drawImage(texture.image,texture.x,texture.y,texture.width,texture.height,0,0,1,1);ctx.restore();
    }
    function tilePath(points){
      const round=tileShape.corner/(1-2*tileShape.inset);
      ctx.beginPath();
      for(let i=0;i<4;i++){
        const a=points[i], prev=points[(i+3)%4], next=points[(i+1)%4];
        const x=a.x+(prev.x-a.x)*round,y=a.y+(prev.y-a.y)*round;
        if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);
        ctx.quadraticCurveTo(a.x,a.y,a.x+(next.x-a.x)*round,a.y+(next.y-a.y)*round);
      }
      ctx.closePath();
    }
    function draw(){
      if(!side || !tiles.length)return;
      const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
      if(pendingSwaps){
        for(const t of tiles){
          if(t.epoch===epoch || Math.cos(yaw+t.lon)>-.99 || project(t.center,sy,cy,sp,cp).z>=-.18)continue;
          Object.assign(t,appearance(t.group,t.turn,epoch));
          renderer?.updateTile(t,t.index);pendingSwaps--;
        }
      }
      if(renderer){
        renderer.draw(sy,cy,sp,cp,hovered?.index ?? -1);
        if(!view.classList.contains('planet-ready'))view.classList.add('planet-ready');
        return;
      }
      for(const reel of reels){
        const frame=reel.hasFrameCallback?reel.revision:Math.floor(reel.video.currentTime*reel.fps);
        if(reel.video.readyState>=2 && reel.video.videoWidth===reel.surface.width &&
            reel.video.videoHeight===reel.surface.height && frame!==reel.frame) {
          reel.ctx ||= reel.surface.getContext('2d');
          reel.ctx.drawImage(reel.video,0,0);
          reel.frame=frame;
        }
      }
      ctx.clearRect(0,0,side,side);
      visible=[];
      for(const t of tiles){
        const mid=project(t.center,sy,cy,sp,cp);
        visible.push({t,z:mid.z,p:t.corners.map(v=>project(v,sy,cy,sp,cp))});
      }
      visible.sort((a,b)=>a.z-b.z);
      for(const {t,p,z} of visible){
        const motion=motionTextures.get(t.film.id);
        const tex=motion && motion.reel.frame>=0 ? motion : textures.get(t.texture);
        ctx.save();tilePath(p);ctx.clip();
        if(z<0)ctx.globalAlpha=.24+.20*(1+z);
        triangle(tex,p[0],p[1],p[3],false);triangle(tex,p[2],p[3],p[1],true);
        ctx.restore();
      }
      if(hovered){
        const hull=visible.find(v=>v.t===hovered);
        if(hull){tilePath(hull.p);ctx.strokeStyle='#ffdf83';ctx.lineWidth=1.3;ctx.stroke();}
      }
      if(!view.classList.contains('planet-ready'))view.classList.add('planet-ready');
    }
    function at(x,y,allowGap=false){
      if(!rows.length || !radius)return null;
      const vx=(x-center)/radius,vy=(center-y)/radius,rr=vx*vx+vy*vy;if(rr>=1)return null;
      const vz=Math.sqrt(1-rr),sp=Math.sin(pitch),cp=Math.cos(pitch);
      const lat=Math.asin(clamp(vy*cp+vz*sp,-1,1)),lon=Math.atan2(vx,vz*cp-vy*sp)-yaw;
      const band=(.5-lat/Math.PI)*rows.length;
      const rowIndex=clamp(Math.floor(band),0,rows.length-1),row=rows[rowIndex];
      const pos=wrap(lon/tau+.5-row.phase/row.cols)*row.cols,col=Math.min(Math.floor(pos),row.cols-1);
      if(!allowGap){
        const limit=.5-tileShape.inset-tileShape.corner;
        const dx=Math.max(0,Math.abs(pos-col-.5)-limit),dy=Math.max(0,Math.abs(band-rowIndex-.5)-limit);
        if(dx*dx+dy*dy>tileShape.corner*tileShape.corner)return null;
      }
      return row.items[col];
    }
    function centerTile(){return at(center,center,true);}
    function choose(f){
      if(!f || selected?.id===f.id)return;selected=f;
      link.href='#film/'+encodeURIComponent(f.id);link.dataset.detail='film';
      byId('selection-name').textContent=paperById.get(f.paperId)?.name || f.paperId;
      byId('selection-task').textContent=f.title;
      link.setAttribute('aria-label','打开 '+byId('selection-name').textContent+'，'+f.title);
    }
    function hoverAt(x,y){
      const tile=at(x,y);hovered=tile;view.classList.toggle('has-hit',Boolean(tile));
      if(!tile){tip.hidden=true;return;}
      choose(tile.film);tip.hidden=false;
      if(tip.dataset.film!==tile.film.id || tipLayout.side!==side){
        tip.dataset.film=tile.film.id;
        tip.replaceChildren(el('strong','',paperById.get(tile.film.paperId)?.name || tile.film.paperId),el('span','',tile.film.title));
        tipLayout={width:tip.offsetWidth,height:tip.offsetHeight,side};
      }
      tip.style.left=clamp(x+13,4,side-tipLayout.width-4)+'px';tip.style.top=clamp(y-tipLayout.height-12,4,side-tipLayout.height-4)+'px';
    }
    let tipLayout={side:0,width:0,height:0};
    function blocked(){return paused || !onScreen || document.hidden || dialog.open;}
    function reflect(){
      stage.classList.toggle('is-paused',Boolean(blocked()));
      document.documentElement.classList.toggle('sky-paused',paused);
      const toggle=byId('motion-toggle');toggle.replaceChildren(icon(paused?'play':'pause'));toggle.title=paused?'开启动效':'暂停动效';
      toggle.setAttribute('aria-label',paused?'开启星球与星空背景动画':'暂停星球与星空背景动画');
    }
    function tick(now){
      frame=0;if(!onScreen || document.hidden || dialog.open)return;
      if(!paused && !pointer){
        const dt=Math.min(Math.max(0,now-previous)/1000,.1), step=dt*tau/70;
        const decay=Math.exp(-dt/.16), travel=.16*(1-decay);
        yaw+=step+yawVelocity*travel;
        pitch=clamp(pitch+pitchVelocity*travel,-1.3,1.3);
        yawVelocity*=decay;pitchVelocity*=decay;revolution+=step;
        if(revolution>=tau){epoch++;revolution-=tau;pendingSwaps=tiles.length;}
      }
      previous=now;
      if(!pointer && inside && hoverPoint)hoverAt(hoverPoint.x,hoverPoint.y);
      else if(!pointer || pointer.drag)choose(centerTile()?.film);
      draw();
      if(!paused)requestDraw();
    }
    function requestDraw(){
      if(!frame && tiles.length && onScreen && !document.hidden && !dialog.open)frame=requestAnimationFrame(tick);
    }
    function start(){
      reflect();
      const active=!blocked() && tiles.length>0;
      for(const {video,src} of reels) {
        if(!active){if(!video.paused)video.pause();continue;}
        if(!video.hasAttribute('src'))video.src=src;
        if(video.paused && !video.error)video.play().catch(()=>{});
      }
      if(active){
        if(!frame)previous=performance.now();
        requestDraw();
      } else if(frame){cancelAnimationFrame(frame);frame=0;}
      if(!active){yawVelocity=0;pitchVelocity=0;}
    }
    function point(e){const box=view.getBoundingClientRect();return {x:e.clientX-box.left,y:e.clientY-box.top};}
    function clearHover(){hovered=null;hoverPoint=null;tip.hidden=true;view.classList.remove('has-hit');}
    function recenter(f){
      yawVelocity=0;pitchVelocity=0;
      let candidates=tiles.filter(t=>t.film.id===f.id);
      if(!candidates.length){
        const tile=tiles.find(t=>t.film.paperId===f.paperId);
        if(!tile)return;
        const size=tile.group.length;
        tile.turn=(tile.group.indexOf(f)-epoch%size+size)%size;
        if(tile.epoch!==epoch)pendingSwaps--;
        Object.assign(tile,appearance(tile.group,tile.turn,epoch));
        renderer?.updateTile(tile,tile.index);
        candidates=[tile];
      }
      const closest=candidates.reduce((a,b)=>Math.abs(a.lat)<Math.abs(b.lat)?a:b);
      yaw=-closest.lon;pitch=closest.lat;clearHover();draw();choose(f);start();
    }
    function step(dir){
      const ready=samples.filter(f=>framePaths(f).some(src=>textures.has(src)));if(!ready.length)return;
      const i=ready.findIndex(f=>f.id===selected?.id);recenter(ready[(i+dir+ready.length)%ready.length]);
    }
    view.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')inside=true;});
    view.addEventListener('pointerleave',()=>{inside=false;if(!pointer){clearHover();requestDraw();}});
    view.addEventListener('pointerdown',e=>{
      if(e.button!==0)return;
      const p=point(e);pointer={id:e.pointerId,...p,yaw,pitch,time:e.timeStamp,drag:false};
      yawVelocity=0;pitchVelocity=0;
      view.setPointerCapture(e.pointerId);clearHover();start();
    });
    view.addEventListener('pointermove',e=>{
      const p=point(e);
      if(!pointer){if(e.pointerType!=='touch'){hoverPoint=p;requestDraw();}return;}
      if(e.pointerId!==pointer.id)return;
      const dx=p.x-pointer.x,dy=p.y-pointer.y;if(Math.hypot(dx,dy)>5)pointer.drag=true;
      if(pointer.drag){
        const nextYaw=pointer.yaw+dx/radius*1.18,nextPitch=clamp(pointer.pitch+dy/radius*1.07,-1.3,1.3);
        const dt=Math.max(.004,(e.timeStamp-pointer.time)/1000);
        const weight=1-Math.exp(-dt/.04);
        yawVelocity+=(clamp((nextYaw-yaw)/dt,-3,3)-yawVelocity)*weight;
        pitchVelocity+=(clamp((nextPitch-pitch)/dt,-2,2)-pitchVelocity)*weight;
        yaw=nextYaw;pitch=nextPitch;pointer.time=e.timeStamp;
        view.classList.add('dragging');requestDraw();
      }
    });
    view.addEventListener('pointerup',e=>{
      if(!pointer || e.pointerId!==pointer.id)return;
      const moved=pointer.drag,p=point(e),carry=Math.exp(-(e.timeStamp-pointer.time)/60);
      yawVelocity*=carry;pitchVelocity*=carry;pointer=null;view.classList.remove('dragging');view.releasePointerCapture(e.pointerId);
      if(!moved){const tile=at(p.x,p.y);if(tile){choose(tile.film);link.click();}}
      if(e.pointerType==='touch'){inside=false;clearHover();}
      start();
    });
    view.addEventListener('pointercancel',()=>{pointer=null;inside=false;yawVelocity=0;pitchVelocity=0;clearHover();view.classList.remove('dragging');draw();start();});
    view.addEventListener('focus',start);view.addEventListener('blur',start);
    view.addEventListener('keydown',e=>{
      const rotations={ArrowLeft:[-.24,0],ArrowRight:[.24,0],ArrowUp:[0,.20],ArrowDown:[0,-.20]};
      if(rotations[e.key]){e.preventDefault();clearHover();yaw+=rotations[e.key][0];pitch=clamp(pitch+rotations[e.key][1],-1.3,1.3);draw();choose(centerTile()?.film);}
      else if(e.key==='Enter'){e.preventDefault();choose(centerTile()?.film);if(selected)link.click();}
      else if(e.key===' '){e.preventDefault();byId('motion-toggle').click();}
    });
    byId('prev-scene').addEventListener('click',()=>step(-1));
    byId('next-scene').addEventListener('click',()=>step(1));
    byId('motion-toggle').addEventListener('click',()=>{paused=!paused;start();});
    reduced.addEventListener('change',e=>{paused=e.matches;start();});
    document.addEventListener('visibilitychange',start);dialog.addEventListener('close',start);
    new MutationObserver(start).observe(dialog,{attributes:true,attributeFilter:['open']});
    new IntersectionObserver(entries=>{onScreen=entries[0].isIntersecting;start();}).observe(stage);
    new ResizeObserver(()=>{
      side=view.clientWidth;center=side/2;radius=side*.48;
      const scale=Math.min(window.devicePixelRatio||1,1.5);
      canvas.width=Math.round(side*scale);canvas.height=Math.round(side*scale);ctx.setTransform(scale,0,0,scale,0,0);
      if(renderer){renderer.canvas.width=canvas.width;renderer.canvas.height=canvas.height;}
      draw();
    }).observe(view);
    async function loadImage(src){
      const img=new Image();img.decoding='async';img.referrerPolicy='no-referrer';
      img.src=src;await img.decode();return img;
    }
    async function prepareGlobe(){
      const atlas=window.PLANET_ATLAS;
      if(atlas){
        try {
          const image=await loadImage(atlas.src);
          const {width,height,columns,frames}=atlas;
          if(image.naturalWidth===columns*width && image.naturalHeight===Math.ceil(frames.length/columns)*height){
            frames.forEach((src,i)=>textures.set(src,{image,x:i%columns*width,y:Math.floor(i/columns)*height,width,height}));
            const fallback=()=>{
              if(!renderer)return;
              renderer.canvas.replaceWith(canvas);
              renderer=null;requestDraw();
            };
            try {
              renderer=window.createPlanetRenderer?.(atlas,reels,tileShape,fallback);
              if(renderer){
                renderer.setPoster(image);
                renderer.canvas.width=canvas.width;renderer.canvas.height=canvas.height;
                renderer.canvas.id='planet';renderer.canvas.setAttribute('aria-hidden','true');
                canvas.replaceWith(renderer.canvas);
              }
            } catch {fallback();}
          }
        } catch { /* Individual stills also support offline or missing atlas files. */ }
      }
      await Promise.allSettled(sources.filter(src=>!textures.has(src)).map(async src=>{
        textures.set(src,makeTexture(await loadImage(src)));
      }));
      if(textures.size)layout();
      else byId('planet-loading').textContent='可前往真机演示查阅素材。';
    }
    prepareGlobe();
    reflect();
  }

  const presentationLabels=new Map([
    ['口头报告','Oral'], ['Oral','Oral'],
    ['最佳会议论文奖','Best Conference Paper'], ['杰出论文奖','Outstanding Paper'],
    ['Spotlight','Spotlight'], ['Spotlight Poster','Spotlight Poster'], ['MOMA 工作坊 Spotlight','MOMA 工作坊 Spotlight']
  ]);
  function publicationHonors(pub) {
    return unique([pub.award,presentationLabels.get(pub.format)]);
  }
  const searchText=new Map(papers.map(p=>{
    const pub=publications[p.id] || {};
    const record=window.ROBOT_USE_RECORDS?.[p.id];
    return [p.id,norm([p.id,p.name,p.title,p.year,p.category,p.methodFamily,p.methodTopic,p.methodFocus,...(institutions[p.id]?.names || []).flatMap(institutionAliases),p.platform,p.summary,p.method,p.compute,p.tasks,p.result,p.record,p.hardwareNote,p.realmanNote,
      ...(p.crossTags||[]), p.ruaRole, ...(record?.aliases||[]), record?.arxiv,record?.doi,record?.interface,record?.update,record?.models,record?.teacher,record?.data,record?.protocol,
      p.paper,p.project,p.code,...(record?.links||[]).map(pair=>pair[1]),
      ...(p.sources||[]),...(p.brands||[]),...(workTasks[p.id]||[]),pub.status,pub.venue,pub.year,pub.format,...publicationHonors(pub),...(mediaByWork.get(p.id)||[]).flatMap(f=>[f.title,...(f.tasks||[])])].join(' '))];
  }));
  function catalogueQuery() {
    const query=new URLSearchParams();
    for(const key of paperFilters){
      const value=byId(key).value;
      if(key==='topic' && value.startsWith('legacy:'))query.set('category',value.slice(7));
      else if(value)query.set(key,value);
    }
    if(input.value.trim()) query.set('q',input.value.trim());
    if(byId('with-media').checked) query.set('has-media','1');
    if(paperPage>1) query.set('page',String(paperPage));
    return query;
  }
  const featuredPaperIds=new Set(['supermimic','pi05','openvla','dreamzero','fast-wam','cosmos-policy','groot-2','pear']);
  function paperRow(p) {
    const a=linkTo('paper',p.id,'paper-item'); a.setAttribute('aria-label','阅读 '+p.name);
    const context=catalogueQuery().toString();
    if(context)a.href+='&from='+encodeURIComponent(context);
    const name=el('div','paper-name'), h=el('h3'), pub=publications[p.id] || {};
    h.append(el('span',featuredPaperIds.has(p.id)?'iridescent':'',p.name),el('span','paper-year',p.year));
    name.append(el('span','paper-category',[p.methodFamily?.split(' · ')[0],p.methodTopic].filter(Boolean).join(' / ')),h,el('p','paper-summary',p.summary));
    const meta=el('div','paper-meta');
    const publicationLabel=[pub.venue,pub.year].filter(Boolean).join(' ') || pub.status;
    if(publicationLabel){
      const chip=el('span','pub-chip',publicationLabel);
      const honors=publicationHonors(pub);
      if(honors.length){
        chip.append(' · ',el('span','iridescent',honors.join(' · ')));
        chip.id='publication-'+p.id;
        a.setAttribute('aria-describedby',chip.id);
      }
      meta.append(chip);
    }
    const names=institutions[p.id]?.names || [];
    if(names.length){
      const credit=el('span','institution-credit',names.slice(0,2).join(' · ')+(names.length>2?' 等':''));
      credit.title=names.join('、');meta.append(credit);
    } else meta.append(el('span','institution-credit','作者机构待核实'));
    if(stars[p.id]){
      const {count,repo,date,note}=stars[p.id];
      const badge=el('span','repo-count','★ '+count.toLocaleString('en-US')+' · '+repo.split('/').pop());
      badge.title=[date,note].join(' · ');meta.append(badge);
    }
    if(p.platform) meta.append(el('span','',p.platform));
    const sign=el('span','open-sign');sign.append(icon('arrow'));a.append(name,meta,sign);return a;
  }
  function paginate(target,current,total,go) {
    target.replaceChildren();target.hidden=total<2;
    if(total<2) return;
    const numbers=Array.from({length:total},(_,i)=>i+1).filter(n=>total<=7 || n===1 || n===total || Math.abs(n-current)<=2);
    for(const [i,n] of numbers.entries()){
      if(i>0 && numbers[i-1]+1!==n){const dots=el('span','page-dots','…');dots.setAttribute('aria-hidden','true');target.append(dots);}
      const button=el('button','page',n);button.type='button';button.setAttribute('aria-label','第 '+n+' 页');
      if(n===current) button.setAttribute('aria-current','page');
      button.addEventListener('click',()=>go(n));target.append(button);
    }
  }
  function empty(target,text,action) {
    const box=el('div','empty'), reset=el('button','inline-link','清除筛选');reset.type='button';reset.addEventListener('click',action);
    box.append(el('p','',text),reset);target.append(box);
  }
  const paperFilters=['family','topic','tag','institution','brand','work-task','pub-status','venue','source'];
  const familyNotes={
    [window.LANGUAGE_FAMILY]:'从图像、视频或指令推断场景状态、空间关系、任务计划或失败原因。',
    [window.ROBOT_USE_FAMILY]:'智能体在执行回路中决定下一步位姿、写控制程序、调用工具或调度技能。',
    'VLA · 视觉语言动作模型':'视觉和语言观测进入策略模型，输出机器人可执行的动作。',
    'WAM · 世界动作模型':'研究未来状态预测与动作生成如何在同一个动作模型中配合。',
    '世界模型与预测规划':'利用学习到的动力学或预测画面做规划、生成经验或训练控制器。',
    '机器人策略与控制':'研究如何求解运动轨迹、学习可复用的控制策略，以及在机器人之间迁移。',
    '机器人数据与工具':'查阅机器人数据、操作接口、开发工具以及用来比较方法的评测协议。',
    '视频生成与推理加速':'面向通用视频编码或扩散模型的计算复用与加速方法。'
  };
  const institutionGroups = [
    ['科技公司', [
      'NVIDIA','Google DeepMind','字节跳动','阿里巴巴达摩院','微软研究院','Robbyant（蚂蚁灵波）',
      '小米机器人','Meta FAIR','Amazon','华为云','商汤科技（SenseTime）','Google Research',
      '阿里巴巴','蚂蚁集团','Amazon Robotics','小鹏汽车'
    ]],
    ['具身智能企业', [
      '自变量机器人（X Square Robot）','Physical Intelligence','智元机器人','星海图（Galaxea AI）',
      '银河通用','Figure','Skild AI','千寻智能','星动纪元','逐际动力（LimX Dynamics）',
      '优必选科技（UBTECH）','1X','Boston Dynamics','Generalist AI','智平方','睿尔曼智能科技'
    ]],
    ['高校', [
      '清华大学','北京大学','加州大学伯克利分校','斯坦福大学','麻省理工学院','卡内基梅隆大学',
      '上海交通大学','浙江大学','中国科学技术大学','哈尔滨工业大学','香港中文大学','香港科技大学',
      '苏黎世联邦理工学院','新加坡国立大学'
    ]]
  ];
  const institutionShortcuts = new Map([
    ['NVIDIA','NVIDIA'], ['Google DeepMind','DeepMind'],
    ['自变量机器人（X Square Robot）','自变量'], ['智元机器人','智元'],
    ['清华大学','清华'], ['加州大学伯克利分校','UC Berkeley']
  ]);
  function setInstitutions(requested='') {
    const source=byId('source').value;
    const scope=source ? papers.filter(p=>p.sources?.includes(source)) : papers;
    const available=new Set(scope.flatMap(p=>(institutions[p.id]?.names || []).map(institutionKey)));
    const select=byId('institution');
    select.replaceChildren(new Option('全部研究机构',''));
    function appendGroup(label,names) {
      const group=el('optgroup');
      group.label=label;
      for(const name of names) if(available.delete(name)) group.append(new Option(name,name));
      if(group.childElementCount) select.append(group);
    }
    const shortcuts=byId('institution-shortcuts');
    shortcuts.replaceChildren();
    for(const [name,label] of institutionShortcuts) {
      if(!available.has(name)) continue;
      const button=el('button','',label);
      button.type='button';
      button.value=name;
      button.title=name;
      button.setAttribute('aria-label',name);
      shortcuts.append(button);
    }
    for(const [label,names] of institutionGroups) appendGroup(label,names);
    appendGroup('其他机构 · 按名称',Array.from(available).sort((a,b)=>a.localeCompare(b,'zh-CN')));
    select.value=institutionKey(requested);
    if(select.selectedIndex<0) select.selectedIndex=0;
  }
  function setTopics(requested='',legacyCategory=''){
    const family=byId('family').value;
    const select=byId('topic');
    const scope=family ? papers.filter(p=>p.methodFamily===family) : papers;
    const topics=family===window.ROBOT_USE_FAMILY ? window.ROBOT_USE_TOPICS.slice() : family ? unique(scope.map(p=>p.methodTopic)) : [];
    // Keep the exact selection on bookmarked links to a former direction.
    if(requested && !topics.includes(requested) && scope.some(p=>p.methodFocus===requested || p.methodTopic===requested)){
      topics.push(requested);
    }
    setOptions('topic',topics,'全部细分方向');
    if(topics.includes(requested)) select.value=requested;
    else if(legacyCategory && scope.some(p=>p.category===legacyCategory)){
      select.add(new Option(legacyCategory,'legacy:'+legacyCategory));
      select.value='legacy:'+legacyCategory;
    }
    select.closest('label').hidden=select.options.length===1;
  }
  const filmFilters=['film-task','film-kind','film-work','film-brand'];
  function showFilterCounts(select, counts) {
    for (const option of select.options) {
      if (!option.value) continue;
      const n=counts.get(option.value) || 0;
      const label=option.value.replace(/^legacy:/,'')+'（'+n+'）';
      if(option.textContent!==label)option.textContent=label;
      option.disabled=n===0 && !option.selected;
    }
  }
  function resetPapers() {
    for(const id of paperFilters) byId(id).value='';
    setTopics();
    setInstitutions();
    byId('with-media').checked=false;input.value='';paperPage=1;updatePapers(true);
  }
  function resetFilms() {
    for(const id of filmFilters) byId(id).value='';
    byId('film-company').checked=false;
    filmPage=1;updateFilms(true);
  }
  function updatePapers(syncUrl=false) {
    const family=byId('family').value,topic=byId('topic').value;
    const note=byId('family-note');
    note.textContent=familyNotes[family] || '';note.hidden=!note.textContent;
    byId('rua-guide-link').hidden=family!==window.ROBOT_USE_FAMILY;
    byId('language-tag-link').hidden=family!==window.LANGUAGE_FAMILY;
    for(const button of byId('institution-shortcuts').children) {
      button.setAttribute('aria-pressed',String(button.value===byId('institution').value));
    }
    const tokens=input.value.trim().split(/\s+/).filter(Boolean).map(norm);
    const candidates=papers.filter(p=>{
      const pub=publications[p.id] || {};
      return matchSelect('institution',(institutions[p.id]?.names || []).map(institutionKey)) && matchSelect('brand',p.brands || []) && matchSelect('work-task',workTasks[p.id] || [])
        && matchSelect('source',p.sources || []) && matchSelect('pub-status',pub.status) && matchSelect('venue',pub.venue)
        && (!byId('with-media').checked || mediaByWork.has(p.id)) && tokens.every(t=>searchText.get(p.id).includes(t));
    });
    const families=new Map(),topics=new Map(),tags=new Map(),matches=[];
    const selectedTag=byId('tag').value;
    for(const p of candidates){
      const inFamily=!family || p.methodFamily===family;
      const directions=new Set([p.methodTopic,p.methodFocus,'legacy:'+p.category]);
      const inTopic=!topic || directions.has(topic);
      const paperTags=p.crossTags || [];
      if(inFamily && inTopic)for(const tag of paperTags)tags.set(tag,(tags.get(tag)||0)+1);
      if(selectedTag && !paperTags.includes(selectedTag))continue;
      families.set(p.methodFamily,(families.get(p.methodFamily)||0)+1);
      if(!inFamily)continue;
      for(const key of directions)topics.set(key,(topics.get(key)||0)+1);
      if(inTopic)matches.push(p);
    }
    showFilterCounts(byId('family'),families);
    showFilterCounts(byId('topic'),topics);
    showFilterCounts(byId('tag'),tags);
    const companyView=byId('source').value==='企业模型';
    const companyLink=byId('company-index-link');
    companyLink.textContent=companyView?'全部研究':'企业模型索引';
    companyLink.href=companyView?'index.html#papers':'?source=企业模型#papers';
    if(companyView) {
      const opening=['wall-oss-1','galbot-alv','galaxea-g07','roborsi','pi07','skild-s1'];
      const rank=p=>{const i=opening.indexOf(p.id);return i<0?opening.length:i;};
      matches.sort((a,b)=>rank(a)-rank(b) || b.year-a.year);
    }
    const size=7,total=Math.ceil(matches.length/size);paperPage=Math.min(paperPage,total || 1);
    const start=(paperPage-1)*size,end=Math.min(start+size,matches.length);
    byId('result-count').textContent='共 '+matches.length+' 项研究'+(total>1?' · 显示 '+(start+1)+'–'+end:'');
    list.replaceChildren(...matches.slice(start,end).map(paperRow));
    if(!matches.length) empty(list,'没有符合条件的研究。',resetPapers);
    paginate(byId('pages'),paperPage,total,n=>{paperPage=n;updatePapers(true);list.querySelector('a')?.focus({preventScroll:true});byId('result-count').scrollIntoView();});
    if(syncUrl)rememberCatalogue();
  }
  function releaseVideo(video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  function filmPlaybackSource(film) {
    if(film.kind==='external' && window.cardFilmSource)return window.cardFilmSource(film);
    return {kind:film.kind,url:film.src};
  }
  function setCardControl(button, film, playing) {
    const graphic=icon(playing?'pause':'play');
    if(!playing)graphic.classList.add('video-icon');
    button.replaceChildren(graphic);
    button.setAttribute('aria-label',(playing?'暂停':'在卡片内播放')+' · '+film.title);
  }
  function stopCard() {
    if(!activeCard)return;
    const {film,button,player,card,notice,timer,seek}=activeCard;
    activeCard=null;
    clearTimeout(timer);
    player.remove();
    if(player instanceof HTMLVideoElement)releaseVideo(player);
    notice.remove();
    seek?.remove();
    card.classList.remove('has-card-player','has-embed');
    setCardControl(button,film,false);
  }
  function playCard(film,source,card,poster,cover,button) {
    if(activeCard?.card===card) {
      const current=activeCard.player;
      if(current instanceof HTMLVideoElement && !current.paused){current.pause();return;}
      if(current instanceof HTMLVideoElement && !current.error){startVideo(activeCard);return;}
    }
    stopCard();
    const embed=source.kind==='embed';
    const player=el(embed?'iframe':'video','card-player');
    const notice=el('div','card-playback-note');
    notice.setAttribute('role','status');notice.hidden=true;poster.append(notice);
    const state={film,player,card,button,notice,timer:0};
    activeCard=state;
    card.classList.add('has-card-player');
    if(embed){
      card.classList.add('has-embed');
      notice.className='embed-actions';notice.hidden=false;
      const original=external('打开作者播放器 ↗',film.src);original.className='inline-source-link';
      const close=el('button','','收起播放');close.type='button';
      close.addEventListener('click',()=>{stopCard();button.focus({preventScroll:true});});
      notice.append(original,close);
      poster.after(notice);
      player.title=film.title;player.allow='autoplay; fullscreen; picture-in-picture';
      player.allowFullscreen=true;player.referrerPolicy='strict-origin-when-cross-origin';
      player.src=source.url;poster.append(player);
      close.focus({preventScroll:true});
    }else{
      player.playsInline=true;player.setAttribute('aria-hidden','true');
      if(still(film))player.poster=still(film);
      cover.prepend(player);
      const seek=el('input','card-seek');seek.type='range';seek.min='0';seek.step='any';seek.value='0';seek.hidden=true;
      seek.setAttribute('aria-label','调整播放进度 · '+film.title);
      seek.addEventListener('input',()=>{player.currentTime=Number(seek.value);});
      player.addEventListener('durationchange',()=>{
        seek.hidden=!Number.isFinite(player.duration) || player.duration<=0;
        if(!seek.hidden)seek.max=String(player.duration);
      });
      player.addEventListener('timeupdate',()=>{
        seek.value=String(player.currentTime);
        if(!seek.hidden)seek.setAttribute('aria-valuetext',duration(player.currentTime)+' / '+duration(player.duration));
      });
      state.seek=seek;poster.append(seek);
      player.addEventListener('play',()=>{if(activeCard===state)setCardControl(button,film,true);});
      player.addEventListener('playing',()=>{clearTimeout(state.timer);notice.hidden=true;});
      player.addEventListener('pause',()=>{clearTimeout(state.timer);if(activeCard===state)setCardControl(button,film,false);});
      player.addEventListener('ended',()=>{if(activeCard===state)stopCard();});
      player.addEventListener('error',()=>cardPlaybackNotice(state));
      player.src=source.url;
      startVideo(state);
    }
  }
  function cardPlaybackNotice(state, slow=false) {
    if(activeCard!==state)return;
    clearTimeout(state.timer);
    const {film,notice}=state;
    const message=slow?'视频仍在载入。':film.codec==='HEVC'?'此视频需要支持 HEVC 的播放器。':'视频暂时无法在此播放。';
    const original=external('打开作者原片 ↗',film.src);original.className='inline-source-link';
    notice.replaceChildren(document.createTextNode(message+' '),original);
    notice.hidden=false;
    if(!slow)setCardControl(state.button,film,false);
  }
  function startVideo(state) {
    state.notice.hidden=true;
    clearTimeout(state.timer);
    state.timer=setTimeout(()=>{if(state.player.readyState<2)cardPlaybackNotice(state,true);},9000);
    state.player.play().catch(error=>{if(error.name!=='AbortError')cardPlaybackNotice(state);});
  }
  function mediaCard(film) {
    const p=paperById.get(film.paperId), image=film.kind==='image';
    const card=el('article','film-card'),poster=el('div','film-poster');
    const cover=linkTo('film',film.id,'film-cover-link');
    cover.setAttribute('aria-label','查看演示详情 · '+film.title);cover.tabIndex=-1;
    cover.append(imageFor(film),el('span','film-tag',image?'实拍图像':'真机视频'));
    if(film.duration && !image)cover.append(el('span','film-duration',duration(film.duration)));
    poster.append(cover);
    if(image){
      const glyph=el('span','film-play');glyph.append(icon('image'));cover.append(glyph);
    }else{
      const source=filmPlaybackSource(film);
      if(source.kind==='external'){
        const watch=external('',source.url);watch.className='film-play';watch.append(icon('arrow'));
        watch.setAttribute('aria-label','打开作者回放 · '+film.title);poster.append(watch);
      }else{
        const button=el('button','film-play');button.type='button';
        setCardControl(button,film,false);
        button.addEventListener('click',()=>playCard(film,source,card,poster,cover,button));poster.append(button);
      }
    }
    const caption=linkTo('film',film.id,'film-caption');
    caption.append(el('span','film-by',[p?.name || film.paperId,film.platform].filter(Boolean).join(' · ')),el('h3','',film.title));
    card.append(poster,caption);return card;
  }
  function mediaOrder() {
    // Alternate studies so the collection opens across different labs and platforms.
    const lead=['wall-oss-1','groot-2','pi07','galaxea-g07','roborsi','helix-02','pear','openvla'];
    const ids=unique([...lead,...mediaByWork.keys()]);
    const groups=ids.map(id=>mediaByWork.get(id)).filter(Boolean),out=[];
    for(let level=0;groups.some(items=>items.length>level);level++){
      for(const items of groups) if(items[level])out.push(items[level]);
    }
    return out;
  }
  const orderedFilms=mediaOrder();
  function updateFilms(syncUrl=false) {
    const company=byId('film-company').checked;
    const matches=orderedFilms.filter(f=>matchSelect('film-task',f.tasks || []) && matchSelect('film-work',f.paperId) && matchSelect('film-kind',f.kind==='external'?'video':f.kind)
      && matchSelect('film-brand',f.brands || []) && (!company || paperById.get(f.paperId)?.sources?.includes('企业模型')));
    if(syncUrl && location.protocol!=='file:') {
      const url=new URL(location.href);
      for(const id of filmFilters) {
        const value=byId(id).value;
        if(value)url.searchParams.set(id,value);else url.searchParams.delete(id);
      }
      if(company)url.searchParams.set('film-source','企业模型');else url.searchParams.delete('film-source');
      url.hash='films';history.replaceState(history.state,'',url);
    }
    const size=8,total=Math.ceil(matches.length/size);filmPage=Math.min(filmPage,total || 1);
    const start=(filmPage-1)*size,end=Math.min(start+size,matches.length);
    byId('film-count').textContent=matches.length+' 份素材 · '+new Set(matches.map(f=>f.paperId)).size+' 项研究'+(total>1?' · 显示 '+(start+1)+'–'+end:'');
    stopCard();
    grid.replaceChildren(...matches.slice(start,end).map(mediaCard));
    if(!matches.length) empty(grid,'没有符合条件的影像。',resetFilms);
    paginate(byId('film-pages'),filmPage,total,n=>{filmPage=n;updateFilms();grid.querySelector('.film-caption')?.focus({preventScroll:true});byId('film-count').scrollIntoView();});
  }

  function heading(title){const h=el('h2','',title);h.id='detail-name';return h;}
  function linkGroup(items) {
    const group=el('div','links');
    for(const [label,url] of items) if(url) group.append(external(label,url));
    return group;
  }
  function mediaLinks(items,title) {
    const section=el('div','related'),links=el('div','related-media');section.append(el('h3','',title));
    for(const f of items){const a=linkTo('film',f.id,'');a.append(icon(f.kind==='image'?'image':'film'),document.createTextNode(f.title));links.append(a);}
    section.append(links);return section;
  }
  function filmDetail(f) {
    const p=paperById.get(f.paperId), isImage=f.kind==='image';
    const source=filmPlaybackSource(f);
    byId('detail-type').textContent=isImage?'真机实拍图像':'真机实验影片';
    const player=el('div','player'), notice=el('p','player-error');
    notice.hidden=true;notice.setAttribute('role','status');
    if(isImage){
      const picture=el('img','full-image');picture.alt=f.title;picture.referrerPolicy='no-referrer';
      // Present the local print immediately and upgrade only after the original has loaded.
      picture.src=f.still || f.src;
      if(f.still && f.src!==f.still){
        const original=new Image();original.referrerPolicy='no-referrer';
        original.onload=()=>{if(picture.isConnected)picture.src=f.src;};
        original.src=f.src;
      }
      picture.addEventListener('error',()=>{
        if(f.still && picture.getAttribute('src')!==f.still){picture.src=f.still;return;}
        notice.textContent='图像暂时无法载入。';notice.append(external('查看原图',f.src));notice.hidden=false;
      });
      player.append(picture,notice);
    } else if(source.kind!=='video'){
      const watch=external('',f.src);
      watch.className='official-player';
      watch.append(imageFor(f,'full-image',true),el('span','','观看官方视频 ↗'));
      player.append(watch);
    } else {
      const video=el('video');video.controls=true;video.playsInline=true;video.preload='metadata';video.setAttribute('aria-label',f.title);
      const frame=el('img','full-image fallback-still');frame.alt=f.title+' · 作者实拍';frame.hidden=true;
      if(still(f)){video.poster=still(f);frame.src=still(f);}
      const hevc=String(f.codec || '').toUpperCase()==='HEVC';
      const unsupported=hevc && !video.canPlayType('video/mp4; codecs="hvc1"');
      const inform=message=>{notice.replaceChildren(document.createTextNode(message+' '),external('打开作者原片',f.src));notice.hidden=false;};
      const codecMessage='此片为 HEVC 格式，可在支持该格式的播放器中观看。';
      if(unsupported)inform(codecMessage);
      video.addEventListener('loadedmetadata',()=>{if(!video.isConnected)return;clearTimeout(mediaTimer);if(!unsupported)notice.hidden=true;});
      video.addEventListener('error',()=>{
        if(!video.isConnected)return;
        clearTimeout(mediaTimer);
        if(still(f)){video.hidden=true;frame.hidden=false;}
        inform(hevc?codecMessage:'当前无法播放作者原片。');
      });
      mediaTimer=setTimeout(()=>{
        if(video.isConnected && video.readyState===0)inform(hevc?codecMessage:'作者视频尚未载入。');
      },10000);
      video.src=source.url;player.append(video,frame,notice);
    }
    const links=linkGroup([['作者来源',f.source],[isImage?'打开原图':'打开原视频',f.src===f.source?'':f.src]]);
    if(p)links.append(linkTo('paper',p.id,'link-button','查看研究笔记'));
    content.append(el('p','detail-kicker',[p?.name || f.paperId,f.platform,f.speed].filter(Boolean).join(' · ')),heading(f.title),player,el('p','detail-summary',f.description),links);
    if(f.tasks?.length)content.append(el('p','detail-sources','任务类型 · '+f.tasks.join(' / ')));
    const related=(mediaByWork.get(f.paperId)||[]).filter(x=>x.id!==f.id);
    if(related.length)content.append(mediaLinks(related,'这项研究的更多素材'));
  }
  function stopMedia() {
    clearTimeout(mediaTimer);
    const video = content.querySelector('video');
    if (video) releaseVideo(video);
  }

  function resolveDialog() {
    const legacyPaper = /^#paper\/([\w-]+)$/.exec(location.hash);
    if (legacyPaper && paperById.has(legacyPaper[1])) {
      location.replace('article.html?paper='+encodeURIComponent(legacyPaper[1]));
      return;
    }
    if (closeDestination) {
      if (/^#film\//.test(location.hash)) {
        history.replaceState(null, '', closeDestination);
        document.querySelector(closeDestination).scrollIntoView();
      }
      closeDestination = '';
    }
    const hash = location.hash;
    if (hash === visibleHash && dialog.open) return;
    const match = /^#film\/([\w-]+)$/.exec(hash);
    const item = match && filmById.get(match[1]);
    stopMedia();
    if (!item) {
      if (dialog.open) {
        dialog.close();
        opener?.focus({preventScroll:true});
      }
      content.replaceChildren();
      visibleHash = '';
      return;
    }
    const resumeTime=activeCard?.film.id===item.id && activeCard.player instanceof HTMLVideoElement ? activeCard.player.currentTime : 0;
    stopCard();
    visibleHash = hash;
    content.replaceChildren();
    filmDetail(item);
    if(resumeTime>0){
      const video=content.querySelector('video');
      video?.addEventListener('loadedmetadata',()=>{video.currentTime=resumeTime;},{once:true});
    }
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    byId('close-detail').focus({preventScroll:true});
  }

  function closeDetail() {
    if (!dialog.open) return;
    const section = '#films';
    const depth = history.state?.fieldnotesDepth || 0;
    if (depth) {
      closeDestination = section;
      history.go(-depth);
    } else {
      history.replaceState(null,'',section);
      resolveDialog();
      document.querySelector(section).scrollIntoView();
    }
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-detail]');
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!dialog.open) opener = link;
    const depth = (history.state?.fieldnotesDepth || 0) + 1;
    history.pushState({fieldnotesDepth:depth},'',link.hash);
    resolveDialog();
    const video = content.querySelector('video');
    if (video) video.play().catch(() => { /* Playback remains available in native controls. */ });
  });
  byId('close-detail').addEventListener('click', closeDetail);
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeDetail(); });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDetail();
  });
  window.addEventListener('hashchange', resolveDialog);
  window.addEventListener('pagehide', stopCard);
  window.addEventListener('popstate', resolveDialog);
  setOptions('family',window.METHOD_FAMILIES,'全部方法大类');
  setOptions('tag',unique(papers.flatMap(p=>p.crossTags || [])),'全部交叉标签');
  setOptions('brand',unique(papers.flatMap(p=>p.brands || [])).sort(),'全部品牌');
  setOptions('source',['企业模型',...papers.flatMap(p=>p.sources || [])],'全部专题');
  setOptions('work-task',papers.flatMap(p=>workTasks[p.id] || []),'全部真机任务');
  setOptions('pub-status',papers.map(p=>publications[p.id]?.status),'全部状态');
  setOptions('venue',unique(papers.map(p=>publications[p.id]?.venue)).sort(),'全部发表渠道');
  setOptions('film-task',films.flatMap(f=>f.tasks || []),'全部任务');
  setOptions('film-kind',films.map(f=>f.kind==='external'?'video':f.kind),'视频与图片');
  for(const o of byId('film-kind').options) if(o.value)o.textContent=o.value==='image'?'实拍图片':'真机视频';
  setOptions('film-work',films.map(f=>f.paperId),'全部研究');
  for(const o of byId('film-work').options) if(o.value)o.textContent=paperById.get(o.value)?.name || o.value;
  setOptions('film-brand',unique(films.flatMap(f=>f.brands || [])).sort(),'全部品牌');
  const query=new URLSearchParams(location.search);
  const oldFamily=query.get('family');
  const oldTopic=query.get('topic');
  if(oldFamily==='LLM/VLM · 推理与智能体' || oldFamily==='LLM/VLM'){
    const routes={
      '语义约束与空间规划':['机器人策略与控制','几何约束与运动规划'],
      '几何约束与价值场':['机器人策略与控制','几何约束与运动规划'],
      '移动操作与任务解释':['机器人数据与工具','系统接口与策略开发'],
      '执行诊断与自主采集':[window.LANGUAGE_FAMILY,'任务推理与执行评估'],
      '语言规划与多智能体协作':[window.LANGUAGE_FAMILY,'任务推理与执行评估']
    };
    const dest=routes[oldTopic];
    query.set('family',dest?.[0] || window.LANGUAGE_FAMILY);
    if(dest)query.set('topic',dest[1]);else query.delete('topic');
  }
  if(oldFamily==='机器人数据与工具' && oldTopic==='开发工具'){
    query.set('topic','开发平台与工具链');
  }
  if((query.get('family')!==oldFamily || query.get('topic')!==oldTopic) && location.protocol!=='file:'){
    const url=new URL(location.href);url.search=query.toString();history.replaceState(history.state,'',url);
  }
  byId('film-company').checked=query.get('film-source')==='企业模型';
  if(query.get('source')) byId('source').value=query.get('source');
  setInstitutions();
  for(const id of [...paperFilters,...filmFilters]){
    if(id==='topic'){
      setTopics(query.get('topic'),query.get('category'));
      continue;
    }
    const value=id==='institution' ? institutionKey(query.get(id) || '') : query.get(id);
    if(value && [...byId(id).options].some(o=>o.value===value))byId(id).value=value;
  }
  input.value=query.get('q') || '';
  byId('with-media').checked=query.get('has-media')==='1';
  const requestedPage=Number(query.get('page'));
  if(Number.isSafeInteger(requestedPage) && requestedPage>0) paperPage=requestedPage;
  function rememberCatalogue(){
    const current=new URL(location.href);
    for(const key of [...paperFilters,'category','q','page','has-media']) current.searchParams.delete(key);
    for(const [key,value] of catalogueQuery()) current.searchParams.set(key,value);
    current.hash='papers';
    if(location.protocol!=='file:' || current.search===location.search)history.replaceState(history.state,'',current);
  }
  list.addEventListener('click',event=>{if(event.target.closest('.paper-item'))rememberCatalogue();});
  const compact=matchMedia('(max-width:740px)');
  byId('filter-panel').open=!compact.matches;
  compact.addEventListener('change',e=>{byId('filter-panel').open=!e.matches;});
  byId('institution-shortcuts').addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button) return;
    const select=byId('institution');
    select.value=select.value===button.value ? '' : button.value;
    select.dispatchEvent(new Event('change',{bubbles:true}));
  });
  for(const id of [...paperFilters,'with-media']) byId(id).addEventListener('change',()=>{
    if(id==='source')setInstitutions(byId('institution').value);
    if(id==='family')setTopics();
    if(id==='topic')setTopics(byId('topic').value);
    paperPage=1;updatePapers(true);
  });
  for(const id of [...filmFilters,'film-company']) byId(id).addEventListener('change',()=>{filmPage=1;updateFilms(true);});
  input.addEventListener('input',()=>{paperPage=1;updatePapers(true);});
  byId('clear-filters').addEventListener('click',resetPapers);
  byId('clear-media').addEventListener('click',resetFilms);
  exhibition();coverPaintings();updatePapers();updateFilms();resolveDialog();
})();
