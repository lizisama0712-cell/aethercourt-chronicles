import * as T from 'three'

// 将建筑和演员分层。距离由实景深度纹理还原，演员不参与背景采样，发梢边缘保持清楚。
export function createFocus() {
  const target = new T.WebGLRenderTarget(8, 8, {
    depthTexture: new T.DepthTexture(8, 8, T.UnsignedIntType),
  })
  const board = new T.Scene(),
    lens = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 5)
  lens.position.z = 2
  const uniforms = {
    backgroundMap: { value: target.texture },
    backgroundDepth: { value: target.depthTexture },
    pixel: { value: new T.Vector2() },
    focusDistance: { value: 3 },
    clip: { value: new T.Vector2(0.05, 100) },
    strength: { value: 2.4 },
  }
  const material = new T.ShaderMaterial({
    uniforms,
    depthWrite: false,
    depthTest: false,
    vertexShader: `varying vec2 p;
      void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
      varying vec2 p;
      uniform sampler2D backgroundMap,backgroundDepth;
      uniform vec2 pixel,clip;
      uniform float focusDistance,strength;
      void main(){
        float z=texture2D(backgroundDepth,p).x;
        float eye=clip.x*clip.y/(clip.y-z*(clip.y-clip.x));
        float b=smoothstep(.045,.64,abs(eye-focusDistance)/max(eye,.1));
        vec2 size=pixel*(.2+b*strength);
        vec4 base=texture2D(backgroundMap,p);
        // 两层相错采样，半径随焦距变化，轻微提亮窗边高光。
        vec4 sum=base*1.8;
        float weight=1.8;
        for(int i=0;i<14;i++){
          float fi=float(i);
          float a=fi*2.399963;
          vec2 angle=vec2(cos(a),sin(a))*sqrt((.5+fi)/14.);
          vec4 v=texture2D(backgroundMap,p+size*angle);
          float w=1.+.74*smoothstep(.35,.91,max(v.r,max(v.g,v.b)));
          sum+=v*w;
          weight+=w;
        }
        vec4 col=sum/weight;
        if(col.a>0.)col.rgb/=max(.001,col.a);
        float vignette=1.-.32*smoothstep(.27,.77,distance(p,vec2(.52,.51)));
        col.rgb=col.rgb*vignette+vec3(.004,.007,.016)*b;
        gl_FragColor=col;
        #include <colorspace_fragment>
        gl_FragColor.rgb*=gl_FragColor.a;
      }`,
  })
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), material)
  board.add(quad)
  const size = new T.Vector2()
  return {
    draw(renderer, room, scene, camera, d, aperture) {
      renderer.getDrawingBufferSize(size)
      const ratio = Math.min(0.91, 1200 / size.y)
      const w = Math.max(4, Math.round(size.x * ratio)),
        h = Math.max(4, Math.round(size.y * ratio))
      if (target.width !== w || target.height !== h) target.setSize(w, h)
      uniforms.pixel.value.set(1 / w, 1 / h)
      uniforms.focusDistance.value = d
      uniforms.strength.value = (aperture * h) / 900
      uniforms.clip.value.set(camera.near, camera.far)
      const auto = renderer.autoClear
      const old = renderer.getRenderTarget()
      try {
        renderer.setRenderTarget(target)
        renderer.render(room, camera)
        renderer.setRenderTarget(old)
        renderer.render(board, lens)
        renderer.autoClear = false
        renderer.clearDepth()
        renderer.render(scene, camera)
      } finally {
        renderer.setRenderTarget(old)
        renderer.autoClear = auto
      }
    },
    dispose() {
      target.dispose()
      quad.geometry.dispose()
      material.dispose()
    },
  }
}
