import * as T from 'three'

// 图鉴、三视图和剧情共用一条材质管线，避免换镜头后五官或头发变色。
export function ramp() {
  const tex = new T.DataTexture(new Uint8Array([83, 112, 202, 229, 255]), 5, 1, T.RedFormat)
  tex.minFilter = tex.magFilter = T.NearestFilter
  tex.needsUpdate = true
  return tex
}
const layers = { FaceHighlight: 2, FaceEyeline: 3, FaceEyelash: 4, FaceBrow: 5, FaceBlush: 1 }
function paint(material, kind) {
  const fragment = {
    skin: `
      float shade = smoothstep(-0.33,-0.21,dot(normal,normalize(vec3(0.32,0.77,0.58))));
      outgoingLight = diffuseColor.rgb*mix(vec3(.82,.65,.65),vec3(1.,.985,.995),shade);
      outgoingLight *= 0.92 + 0.08 * smoothstep(-.5,.12,normal.y);`,
    hair: `
      float nv = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float key = dot(normal, normalize(vec3(0.45,0.63,0.67)));
      float band = smoothstep(-.22,-.155,key);
      vec3 dye=diffuseColor.rgb * mix(vec3(.52,.5,.69),vec3(1.04,.99,1.02),band);
      float rim = smoothstep(.61,.94,1.-nv)*smoothstep(-.5,.6,normal.y);
      outgoingLight=mix(outgoingLight,dye,.56) + (.043+.14*diffuseColor.rgb)*rim;`,
    cloth: `
      float nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float rim = smoothstep(.66,.94,1.-nv)*smoothstep(-.31,.5,normal.y);
      float key = smoothstep(-.16,-.085,dot(normal,normalize(vec3(.45,.65,.73))));
      vec3 fabric=diffuseColor.rgb * mix(vec3(.57,.54,.65),vec3(1.03,1.,1.02),key);
      outgoingLight=mix(outgoingLight,fabric,.41)+(.022+.065*diffuseColor.rgb)*rim;`,
    metal: `
      float ndh = max(0.,dot(normal, normalize(normalize(vViewPosition)+vec3(.5,.75,.4))));
      float glint = smoothstep(.955,.974,ndh);
      float rim = smoothstep(.64,.92,1.-max(0.,dot(normal,normalize(vViewPosition))));
      outgoingLight+=vec3(1.,.93,.75) * (.18*glint+.046*rim);`,
  }[kind]
  if (!fragment) return
  material.customProgramCacheKey = () => 'sky-' + kind
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      fragment + '\n#include <opaque_fragment>'
    )
  }
}
function inkFor(thickness) {
  const mat = new T.MeshBasicMaterial({ color: 0x292239, side: T.BackSide })
  mat.customProgramCacheKey = () => 'sky-ink-' + thickness
  mat.onBeforeCompile = (shader) => {
    const key = '#include <begin_vertex>'
    shader.vertexShader = shader.vertexShader.replace(
      key,
      key + '\ntransformed+=normal*' + thickness.toFixed(6) + ';'
    )
  }
  return mat
}
export function dress(root, gradient) {
  const discard = new Set(),
    inks = new Map(),
    faces = [],
    outlines = [],
    rice = [],
    shackles = []
  let atelier = false
  root.traverse((o) => {
    if (o.isMesh && /^FaceSkin/.test(o.material?.name)) atelier = true
  })
  root.traverse((o) => {
    if (!o.isMesh) return
    if (/^Rice/.test(o.name)) rice.push(o)
    if (/^Shackle/.test(o.name)) shackles.push(o)
    const old = o.material
    discard.add(old)
    const name = old.name.replace(/\.\d+$/, '')
    const skin = atelier && /^(FaceSkin|SkinNeck|SkinHands)/.test(name)
    const flat =
      !skin &&
      (!!o.morphTargetDictionary || /face|iris|brow|express|glow|rice/i.test(o.name + '_' + name))
    const layer = layers[name] || 0
    const hair = /Hair/i.test(name)
    const basic = {
      name: old.name,
      color: old.color,
      map: old.map,
      vertexColors: !!o.geometry.getAttribute('color'),
      side: name === 'FaceSkin' ? T.FrontSide : T.DoubleSide,
      opacity: old.opacity,
      alphaTest: name === 'FaceIris' ? Math.max(0.45, old.alphaTest) : old.alphaTest,
      transparent: !!layer || !!old.transparent,
      depthWrite: !(layer || old.transparent),
      depthTest: true,
    }
    if (old.map) old.map.anisotropy = 4
    const mat = flat
      ? new T.MeshBasicMaterial(basic)
      : new T.MeshToonMaterial({ ...basic, gradientMap: gradient, emissive: old.emissive || 0 })
    if (layer) {
      o.renderOrder = layer
      mat.forceSinglePass = true
    }
    if (atelier && !flat)
      paint(mat, skin ? 'skin' : hair ? 'hair' : /Metal|Heirloom/.test(name) ? 'metal' : 'cloth')
    if (/^Rice/.test(o.name)) {
      const level = { value: 1 }
      mat.userData.riceLevel = level
      mat.customProgramCacheKey = () => 'rice-level'
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uRice = level
        // 先在绑定空间拟合盆内壁的半径，最后由同一只道具骨做蒙皮。
        const cap = `
          vec3 basin = vec3(.249,.994,.292);
          vec3 q=transformed-basin;
          float h = mix(.0105,q.y,uRice);
          float wall = .071 + min(1.50*(h-.010),.061+.383*(h-.052));
          float r = length(q.xz);
          float scale = min(mix(.76,1.,uRice),min(.149,wall)/max(.0001,r));
          q.xz *= scale*smoothstep(0.,.08,uRice);
          q.y=h;
          transformed=basin+q;
        `
        shader.vertexShader =
          'uniform float uRice;\n' +
          shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + cap)
      }
    }
    o.material = mat
    o.castShadow = !basic.transparent
    o.frustumCulled = false
    if (o.morphTargetDictionary) faces.push(o)
    if (o.isSkinnedMesh && !flat && !basic.transparent && !o.morphTargetDictionary) {
      const width = atelier
        ? hair
          ? 0.00065
          : skin
            ? 0.0009
            : /Metal/.test(name)
              ? 0.0011
              : 0.00145
        : 0.0018
      outlines.push({ body: o, width })
    }
  })
  discard.forEach((m) => m.dispose())
  for (const { body, width } of outlines) {
    if (!inks.has(width)) inks.set(width, inkFor(width))
    const outline = new T.SkinnedMesh(body.geometry, inks.get(width))
    outline.name = body.name + 'Outline'
    if (/^Shackle/.test(body.name)) shackles.push(outline)
    outline.position.copy(body.position)
    outline.quaternion.copy(body.quaternion)
    outline.scale.copy(body.scale)
    outline.bindMode = body.bindMode
    outline.bind(body.skeleton, body.bindMatrix)
    outline.frustumCulled = false
    outline.renderOrder = -1
    body.parent.add(outline)
  }
  return { faces, rice, shackles, atelier }
}
