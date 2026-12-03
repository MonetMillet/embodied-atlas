// One mesh carries both the poster coordinates and the current film coordinates for each tile.
window.createPlanetRenderer = function (atlas, reels, shape, useFallback) {
  if (!atlas || !reels.length) return null;
  const canvas=document.createElement('canvas');
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true,powerPreference:'low-power'});
  if (!gl || gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS)<reels.length+1) return null;
  const derivatives=gl.getExtension('OES_standard_derivatives');
  const divisions=3, stride=divisions+1, verticesPerTile=stride*stride;
  const precision=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT).precision?'highp':'mediump';
  const vertexSource=`
    precision ${precision} float;
    attribute vec3 position;
    attribute vec2 localUV;
    attribute float tileIndex;
    attribute vec4 atlasUV;
    attribute float sheet;
    uniform vec4 rotation;
    uniform float hover;
    varying vec4 uv;
    varying vec2 tileUV;
    varying float layer;
    varying float highlighted;
    varying float depth;
    void main() {
      float x=rotation.y*position.x+rotation.x*position.z;
      float z=rotation.y*position.z-rotation.x*position.x;
      float y=rotation.w*position.y-rotation.z*z;
      depth=rotation.z*position.y+rotation.w*z;
      gl_Position=vec4(.96*x,.96*y,-.9*depth,1.);
      uv=atlasUV; tileUV=localUV; layer=sheet;
      highlighted=abs(tileIndex-hover)<.25 ? 1. : 0.;
    }`;
  const fragmentSource=`
    ${derivatives?'#extension GL_OES_standard_derivatives : enable':''}
    precision ${precision} float;
    uniform sampler2D poster;
    ${reels.map((_,i)=>'uniform sampler2D movie'+i+'; uniform bool ready'+i+';').join('\n')}
    varying vec4 uv;
    varying vec2 tileUV;
    varying float layer;
    varying float highlighted;
    varying float depth;
    void main() {
      vec2 q=abs(tileUV-.5)-vec2(.5-${shape.inset}-${shape.corner});
      float d=length(max(q,0.))+min(max(q.x,q.y),0.)-${shape.corner};
      float aa=${derivatives?'clamp(.65*fwidth(d),.002,.045)':'.009'};
      if(d>=aa) discard;
      float alpha=1.-smoothstep(-aa,aa,d);
      vec4 color;
      ${reels.map((_,i)=>'if (abs(layer-'+i+'.)<.25 && ready'+i+') color=texture2D(movie'+i+',uv.zw); else ').join('')}
      color=texture2D(poster,uv.xy);
      if(gl_FrontFacing){
        color.rgb*=mix(.79,1.,smoothstep(0.,.8,depth));
        if(highlighted>.5) color.rgb=mix(color.rgb,vec3(1.,.86,.49),.9*smoothstep(-.033,-.013,d));
      } else {
        color.rgb=mix(vec3(.14,.20,.28),color.rgb,.65);
        alpha*=mix(.24,.44,smoothstep(-1.,0.,depth));
      }
      gl_FragColor=vec4(color.rgb*alpha,alpha);
    }`;
  const program=gl.createProgram();
  for (const [type,source] of [[gl.VERTEX_SHADER,vertexSource],[gl.FRAGMENT_SHADER,fragmentSource]]) {
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const uniform=name=>gl.getUniformLocation(program,name);
  const rotation=uniform('rotation'), hover=uniform('hover');
  const geometry=gl.createBuffer(), mappings=gl.createBuffer(), indices=gl.createBuffer();
  function attribute(buffer,name,size,stride,offset) {
    const index=gl.getAttribLocation(program,name);
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index,size,gl.FLOAT,false,stride*4,offset*4);
  }
  attribute(geometry,'position',3,6,0);
  attribute(geometry,'localUV',2,6,3);
  attribute(geometry,'tileIndex',1,6,5);
  attribute(mappings,'atlasUV',4,5,0);
  attribute(mappings,'sheet',1,5,4);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.frontFace(gl.CW);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  function texture(unit,name) {
    gl.activeTexture(gl.TEXTURE0+unit);
    const handle=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,handle);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.uniform1i(uniform(name),unit);
    return handle;
  }
  const poster=texture(0,'poster');
  const posterIndex=new Map(atlas.frames.map((key,i)=>[key,i]));
  const movieIndex=new Map();
  const sheets=atlas.motion.map((sheet,i)=>{
    sheet.films.forEach((key,cell)=>movieIndex.set(key,{i,cell}));
    const handle=texture(i+1,'movie'+i);
    const width=sheet.columns*sheet.width, height=Math.ceil(sheet.films.length/sheet.columns)*sheet.height;
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,width,height,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    return {handle,width,height,ready:uniform('ready'+i),revision:-1,failed:false};
  });
  let count=0, mappingData;
  function setTile(tile,index) {
    const still=posterIndex.get(tile.texture), movie=movieIndex.get(tile.film.id);
    const sheet=movie && atlas.motion[movie.i], cell=movie?.cell || 0;
    const rows=Math.ceil(atlas.frames.length/atlas.columns);
    for(let j=0;j<=divisions;j++) for(let k=0;k<=divisions;k++) {
      const u=k/divisions,v=j/divisions, offset=(index*verticesPerTile+j*stride+k)*5;
      // Half-texel insets keep neighbouring atlas cells out of the sample at tile edges.
      mappingData[offset]=(still%atlas.columns+(.5+u*(atlas.width-1))/atlas.width)/atlas.columns;
      mappingData[offset+1]=(Math.floor(still/atlas.columns)+(.5+v*(atlas.height-1))/atlas.height)/rows;
      mappingData[offset+2]=sheet?(cell%sheet.columns*sheet.width+.5+u*(sheet.width-1))/sheets[movie.i].width:0;
      mappingData[offset+3]=sheet?(Math.floor(cell/sheet.columns)*sheet.height+.5+v*(sheet.height-1))/sheets[movie.i].height:0;
      mappingData[offset+4]=movie?movie.i:-1;
    }
  }
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();useFallback();});
  return {
    canvas,
    setPoster(image) {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D,poster);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    },
    setMesh(tiles) {
      const positions=[],elements=[];
      mappingData=new Float32Array(tiles.length*verticesPerTile*5);
      tiles.forEach((tile,i)=>{
        const {north,south,left,right}=tile;
        for(let j=0;j<=divisions;j++) for(let k=0;k<=divisions;k++){
          const u=k/divisions,v=j/divisions;
          const lat=north+(south-north)*v,lon=left+(right-left)*u, cos=Math.cos(lat);
          positions.push(cos*Math.sin(lon),Math.sin(lat),cos*Math.cos(lon),u,v,i);
          if(j<divisions && k<divisions){
            const a=i*verticesPerTile+j*stride+k;
            elements.push(a,a+1,a+stride,a+1,a+stride+1,a+stride);
          }
        }
        setTile(tile,i);
      });
      gl.bindBuffer(gl.ARRAY_BUFFER,geometry);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(positions),gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER,mappings);
      gl.bufferData(gl.ARRAY_BUFFER,mappingData,gl.DYNAMIC_DRAW);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(elements),gl.STATIC_DRAW);
      count=elements.length;
    },
    updateTile(tile,index) {
      setTile(tile,index);
      const first=index*verticesPerTile*5;
      gl.bindBuffer(gl.ARRAY_BUFFER,mappings);
      gl.bufferSubData(gl.ARRAY_BUFFER,first*4,mappingData.subarray(first,first+verticesPerTile*5));
    },
    draw(sy,cy,sp,cp,hoverIndex) {
      sheets.forEach((sheet,i)=>{
        const reel=reels[i], video=reel.video;
        if(sheet.failed || video.readyState<2 || video.videoWidth!==sheet.width || video.videoHeight!==sheet.height) return;
        const revision=reel.hasFrameCallback ? reel.revision : Math.floor(video.currentTime*reel.fps);
        if(sheet.revision===revision)return;
        gl.activeTexture(gl.TEXTURE0+i+1);
        gl.bindTexture(gl.TEXTURE_2D,sheet.handle);
        try {
          gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,video);
          sheet.revision=revision;
          gl.uniform1i(sheet.ready,1);
        } catch {sheet.failed=true;gl.uniform1i(sheet.ready,0);}
      });
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform4f(rotation,sy,cy,sp,cp);
      gl.uniform1f(hover,hoverIndex);
      // Glimpses of the inner shell show through the gaps between the foreground tiles.
      gl.cullFace(gl.FRONT);
      gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
      gl.cullFace(gl.BACK);
      gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
    }
  };
};
