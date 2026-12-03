import{E as e,Kt as t,Mt as n,Rt as r,d as i,f as a,i as o,jt as s,mt as c,u as l,vt as u,yt as d,zt as f}from"./three.module.BiQ6ncGj.js";import{i as p,n as m,r as h,t as g}from"./OutputPass.Dncg2rVm.js";function _(_){let v=matchMedia(`(max-width: 860px), (pointer: coarse)`).matches,y=new o({canvas:_,antialias:!1,powerPreference:`high-performance`});y.setPixelRatio(Math.min(devicePixelRatio||1,v?1.3:1.6)),y.setClearColor(394759,1);let b=new s,x=new c(50,1,.1,300),S={value:0},C={value:0},w={value:y.getPixelRatio()},T=new e;T.rotation.x=-1.12,b.add(T);let E=v?26e3:7e4,D=new Float32Array(E),O=new Float32Array(E),k=new Float32Array(E*3),A=new Float32Array(E);for(let e=0;e<E;e++){D[e]=e%2,O[e]=Math.random(),A[e]=Math.random();let t=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5;k.set([t(),t(),t()],e*3)}let j=new i;j.setAttribute(`position`,new l(new Float32Array(E*3),3)),j.setAttribute(`aArm`,new l(D,1)),j.setAttribute(`aT`,new l(O,1)),j.setAttribute(`aOff`,new l(k,3)),j.setAttribute(`aS`,new l(A,1));let M=new u(j,new n({uniforms:{uT:S,uPx:w},transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float aArm, aT, aS; attribute vec3 aOff; uniform float uT, uPx; varying float vA;
      void main(){
        float t = fract(aT - uT * (0.008 + aS * 0.01));                 // escorre para dentro
        float r = 0.35 + 19.0 * pow(t, 1.35);
        float largura = 0.12 + r * 0.075;
        float ang = aArm * 3.14159 + log(r) * 2.4 + uT * 0.04 + aOff.x * largura / max(r, 0.5);
        vec3 p = vec3(cos(ang) * r, sin(ang) * r, 0.0);
        p.xy += aOff.xy * largura * 0.6;
        // ondas que correm na areia, mais altas perto do centro
        p.z = aOff.z * (0.12 + 1.2 * exp(-r * 0.35)) + sin(r * 1.6 - uT * 1.4) * 0.18 * exp(-r * 0.06);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (0.8 + aS * 2.2) * uPx * (26.0 / -mv.z);
        float nucleo = exp(-r * 0.22);
        vA = (0.12 + 0.75 * nucleo) * smoothstep(0.0, 0.08, t) * smoothstep(1.0, 0.85, t) * (0.5 + 0.5 * aS);
        vA *= 1.0 - smoothstep(0.6, 1.4, abs(aOff.x));                 // grãos muito soltos, mais apagados
      }`,fragmentShader:`varying float vA;
      void main(){ vec2 c = gl_PointCoord - 0.5; float d = dot(c, c); if (d > 0.25) discard;
        gl_FragColor = vec4(vec3(0.86, 0.9, 1.0) * vA * (1.0 - d * 4.0), 1.0); }`}));M.frustumCulled=!1,T.add(M);let N=[3.2,6.2,9.4,12.8,16.6],P=v?1400:3200,F=new Float32Array(N.length*P*3),I=new Float32Array(N.length*P),L=new Float32Array(N.length*P);N.forEach((e,t)=>{for(let e=0;e<P;e++){let n=t*P+e;F.set([e/P,Math.random()-.5,Math.random()],n*3),I[n]=t,L[n]=Math.random()}});let R=new i;R.setAttribute(`position`,new l(F,3)),R.setAttribute(`aAnel`,new l(I,1)),R.setAttribute(`aS`,new l(L,1));let z=new u(R,new n({uniforms:{uT:S,uPasso:C,uPx:w,uR:{value:N}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float aAnel, aS; uniform float uT, uPasso, uPx; uniform float uR[5]; varying float vA;
      void main(){
        float s = position.x, e = position.y, k = aAnel;
        float R = uR[int(k)];
        float sentido = mod(k, 2.0) < 0.5 ? 1.0 : -1.0;               // anéis vizinhos giram em sentidos opostos
        float fenda = 0.5;
        float ang = sentido * uT * (0.12 - k * 0.015) + k * 1.3 + fenda * 0.5 + s * (6.2831 - fenda);
        float vivo = 1.0 - smoothstep(0.0, 0.9, abs(k - uPasso));        // o anel do ciclo atual acende
        float r = R * (1.0 + e * (0.015 + 0.02 * vivo) + 0.012 * sin(ang * 3.0 + uT * 1.5 + k));
        vec4 mv = modelViewMatrix * vec4(cos(ang) * r, sin(ang) * r, e * 0.08 + 0.15 * sin(ang * 2.0 - uT), 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (1.2 + aS * 1.8 + vivo * 2.2) * uPx * (26.0 / -mv.z);
        vA = (0.12 + 2.2 * vivo) * sin(3.14159 * s) * (0.4 + 0.6 * aS) * smoothstep(0.0, 0.04, s) * smoothstep(1.0, 0.96, s);
      }`,fragmentShader:`varying float vA;
      void main(){ vec2 c = gl_PointCoord - 0.5; float d = dot(c, c); if (d > 0.25) discard;
        gl_FragColor = vec4(vec3(0.92, 0.95, 1.0) * vA * (1.0 - d * 4.0), 1.0); }`}));z.frustumCulled=!1,T.add(z);let B=document.createElement(`canvas`);B.width=B.height=128;{let e=B.getContext(`2d`),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.2,`rgba(255,255,255,.35)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)}let V=new r(new f({map:new a(B),blending:2,depthWrite:!1,opacity:.7}));V.scale.setScalar(5),T.add(V);let H=v?1200:3e3,U=new Float32Array(H*3);for(let e=0;e<H;e++)U.set([(Math.random()-.5)*160,(Math.random()-.5)*90,-20-Math.random()*80],e*3);let W=new i;W.setAttribute(`position`,new l(U,3)),b.add(new u(W,new d({color:13620962,size:.14,transparent:!0,opacity:.4,depthWrite:!1,blending:2})));let G=null;v||(G=new p(y),G.addPass(new h(b,x)),G.addPass(new m(new t(1,1),.42,.5,.28)),G.addPass(new g));function K(){let e=_.clientWidth,t=_.clientHeight;e&&(y.setSize(e,t,!1),G?.setSize(e,t),x.aspect=e/t,x.updateProjectionMatrix())}K(),addEventListener(`resize`,K);let q={d:46,alvoD:46,x:0,y:0},J=0;function Y(e,t,n,r,i=0){S.value=e,J+=(t-J)*.04,C.value=J,q.alvoD=46-t*6.5,q.d+=(q.alvoD-q.d)*.035,q.x+=(n*6-q.x)*.04,q.y+=(-r*4-q.y)*.04;let a=x.aspect>1?4.5:0,o=i*i*(3-2*i),s=q.d*(1-o)+.6*o;x.position.set((q.x+a)*(1-o),(q.y+s*.32)*(1-o)+.5*o,s),x.lookAt(a*(1-o),-t*.6*(1-o),0),x.fov=50+o*40,x.updateProjectionMatrix(),G&&(G.passes[1].strength=.42+o*1.1),T.rotation.z=e*.015+J*.5,V.material.opacity=(.35+.15*Math.sin(e*1.7))*(1-o*.85),G?G.render():y.render(b,x)}function X(){q.d=190,J=0}return{render:Y,tamanho:K,expulsa:X}}export{_ as t};