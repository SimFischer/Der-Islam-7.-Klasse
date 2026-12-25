/* Oberflächen und Licht von Hof und Gebetsraum.
   Im Gebetsraum scheint die Sonne durch die drei Fenster rechts. Für jeden Punkt wird
   geprüft, durch welches Stück des Gitters das Licht kommt. */
import * as T from "./vendor/three/three.module.min.js";
import { bild, holz, platten, putz, ziegel } from "./kirchenstoffe.js";

export const SONNE = new T.Vector3(1, .62, .3).normalize();        // dorthin schaut man im Gebetsraum zur Sonne
export const LAMPEN = { value: 0 };                                // 0 bis 1: so hell ist der Leuchter
const PUNKT = `
varying vec3 vWelt; varying vec3 vNormW; uniform sampler2D fensterBild; uniform vec3 sonneI; uniform float lampen;
float ecke(float d){ return 1.-.34*exp(-max(d,0.)*2.1); }
vec3 durchsGitter(vec3 p){ if(p.x>6.99) return vec3(0.); vec3 q=p+sonneI*((7.-p.x)/sonneI.x); float v=(q.y-1.65)/2.1; if(v<0.||v>1.) return vec3(0.);
  float n=floor((-q.z-1.)/4.); if(n<0.||n>2.) return vec3(0.); float u=(q.z+3.+4.*n)/1.4+.5; if(u<.01||u>.99) return vec3(0.);
  return textureLod(fensterBild,vec2(u,v),clamp((7.-p.x)*.5,0.,3.6)).rgb*2.; }`;

/* "meter": so viele Meter ist eine Wiederholung des Musters breit und hoch */
export function materialien(m) {
  const gemeinsam = { fensterBild: { value: m.fenster }, sonneI: { value: SONNE }, lampen: LAMPEN };
  function stoff(map, meter, { relief, beule = 0, glanz = 0, metall = 0, ...mehr } = {}) {
    const g = { map, vertexColors: true, ...mehr };
    if (beule) { g.bumpMap = relief || map; g.bumpScale = beule; }
    const s = metall ? new T.MeshStandardMaterial({ ...g, metalness: .62, roughness: metall }) : glanz ? new T.MeshPhongMaterial({ ...g, shininess: glanz, specular: "#5a5348" }) : new T.MeshLambertMaterial(g);
    if (meter) s.userData.meter = meter;
    s.onBeforeCompile = p => {
      Object.assign(p.uniforms, gemeinsam);
      p.vertexShader = p.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWelt; varying vec3 vNormW;").replace("#include <project_vertex>", "#include <project_vertex>\nvWelt=(modelMatrix*vec4(transformed,1.)).xyz; vNormW=mat3(modelMatrix)*normal;");
      p.fragmentShader = p.fragmentShader.replace("#include <common>", "#include <common>" + PUNKT)
        .replace("#include <color_fragment>", `#include <color_fragment>
bool imRaum=vWelt.z<-.355&&abs(vWelt.x)<7.3&&vWelt.y<6.5; vec3 nW=normalize(vNormW);
{ vec3 a=abs(nW); float o; if(imRaum){ o=mix(1.,ecke(7.-abs(vWelt.x)),1.-a.x)*mix(1.,ecke(min(-.36-vWelt.z,14.+vWelt.z)),1.-a.z)*mix(1.,ecke(vWelt.y)*ecke(vWelt.y<5.?5.-vWelt.y:3.),1.-a.y); if(vWelt.z<-14.02) o*=.8; } else o=mix(1.,1.-.24*exp(-max(vWelt.y,0.)*2.2),1.-a.y);
  if(nW.y<-.4) o*=imRaum?.86:.68; diffuseColor.rgb*=o; }`)
        .replace("#include <lights_fragment_begin>", T.ShaderChunk.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );", "getDirectionalLightInfo( directionalLight, directLight ); if(imRaum) directLight.color*=durchsGitter(vWelt);")
          + "\nif(imRaum){ vec3 zl=vec3(0.,3.4,-7.)-vWelt; float e=dot(zl,zl); irradiance+=vec3(1.,.66,.34)*lampen*2.1*(.35+.65*max(dot(nW,normalize(zl)),0.))/(1.+.16*e); }");
    };
    s.customProgramCacheKey = () => "moschee" + (map ? 1 : 0) + (beule ? 1 : 0);
    return s;
  }
  const leuchtend = (map, mehr = {}) => new T.MeshBasicMaterial({ map, vertexColors: true, ...mehr });
  const durch = { transparent: true, depthWrite: false };
  const holzR = bild(holz(true), { farbe: false }), putzR = bild(putz(true), { farbe: false }), plattenR = bild(platten(true), { farbe: false }), ziegelR = bild(ziegel(true), { farbe: false });
  return {
    farbe: stoff(null, null),
    lack: stoff(null, null, { glanz: 60 }),
    messing: stoff(null, null, { metall: .3 }),
    marmor: stoff(m.marmor, [1.4, 1.4], { beule: .5, glanz: 24 }),
    putz: stoff(m.putz, [3, 3], { relief: putzR, beule: .8 }),
    stuck: stoff(m.stuck, [.9, .9], { beule: 4 }),
    boden: stoff(m.stein, [3.4, 3.4], { relief: plattenR, beule: 3.2 }),
    holz: stoff(m.holz, [1.3, .62], { relief: holzR, beule: 1.2, glanz: 18 }),
    kachel: stoff(m.kachel, [.8, .8], { beule: 2.2, glanz: 70 }),
    fries: stoff(m.kachel, [.6, .6], { beule: 2, glanz: 70 }),
    sockel: stoff(m.sockel, [.8, .8], { beule: 2, glanz: 80 }),
    teppich: stoff(m.teppich, [1.4, 2.4], { beule: 1.4 }),
    backstein: stoff(m.backstein, [1.2, 1.2], { relief: ziegelR, beule: 2 }),
    ziegel: stoff(m.ziegel, [1.2, 1.2], { beule: 4 }),
    tuer: stoff(m.tuer, null, { beule: 5, glanz: 20 }), schnitzerei: stoff(m.schnitzerei, null, { beule: 5, glanz: 20 }), namenskachel: stoff(m.namenskachel, null, { beule: 1.6, glanz: 70 }), karte: stoff(m.karte, null),
    kuppel: stoff(m.kuppel, null, { beule: 1.5, glanz: 30 }),
    gebetsteppich: stoff(m.gebetsteppich, null, { beule: 1 }),
    hell: leuchtend(null, { toneMapped: false }),
    fenster: leuchtend(m.fenster, { toneMapped: false }),
    saum: leuchtend(m.saum, durch),
    fleck: leuchtend(m.fleck, durch),
    linie: new T.LineBasicMaterial({ color: "#5a3219", transparent: true, opacity: .55 })
  };
}
