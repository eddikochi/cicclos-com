import{Dt as e}from"./three.module.C-paOOQ9.js";var t=`vec3 m289(vec3 x){return x-floor(x*(1./289.))*289.;} vec4 m289(vec4 x){return x-floor(x*(1./289.))*289.;}
      vec4 perm(vec4 x){return m289(((x*34.)+1.)*x);} vec4 tis(vec4 r){return 1.79284291400159-.85373472095314*r;}
      float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
       vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;
       vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
       i=m289(i);vec4 p=perm(perm(perm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
       float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
       vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
       vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
       vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
       vec4 nm=tis(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=nm.x;p1*=nm.y;p2*=nm.z;p3*=nm.w;
       vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
       return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;function n(){return new e({uniforms:{uT:{value:0},uFrente:{value:-9},uEsc:{value:1},uReal:{value:-9},uMapa:{value:null},uTemMapa:{value:0},uAceso:{value:0},uApaga:{value:0}},vertexShader:t+`uniform float uT, uFrente, uEsc, uReal; varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vVivo; varying float vBorda; varying float vReal; varying float vBordaR; varying vec2 vUv;
        void main(){
          vec4 w = modelMatrix * vec4(position, 1.0); vec3 n = normalize(mat3(modelMatrix) * normal);
          // vivo abaixo da frente, cristal acima; na faixa da frente, os tentáculos
          float vivo = 1.0 - smoothstep(uFrente - 0.05, uFrente + 0.05, w.y), borda = 1.0 - smoothstep(0.0, 0.14, abs(w.y - uFrente));
          float pulso = snoise(w.xyz * 3.2 + vec3(0.0, -uT * 0.6, uT * 0.2));
          float espinho = pow(max(snoise(w.xyz * 11.0 + vec3(0.0, uT * 1.4, 0.0)), 0.0), 2.0);
          float real = 1.0 - smoothstep(uReal - 0.04, uReal + 0.04, w.y), bordaR = 1.0 - smoothstep(0.0, 0.12, abs(w.y - uReal));
          w.xyz += n * ((vivo * (0.012 + pulso * 0.012) + borda * espinho * 0.07) * (1.0 - real) + bordaR * espinho * 0.05) / uEsc;
          vP = w.xyz; vN = n; vV = normalize(cameraPosition - w.xyz); vVivo = vivo; vBorda = borda; vReal = real; vBordaR = bordaR; vUv = uv;
          gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:t+`uniform float uT, uTemMapa, uAceso, uApaga; uniform sampler2D uMapa; varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vVivo; varying float vBorda; varying float vReal; varying float vBordaR; varying vec2 vUv;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
        void main(){
          vec3 N = normalize(vN); float fr = pow(max(1.0 - abs(dot(N, vV)), 0.0), 2.4);
          float luz = max(dot(N, normalize(vec3(-0.5, 0.7, 0.6))), 0.0);
          // cristal: frente escura e fosca, borda acesa, grão de pedra
          vec3 cri = vec3(0.16, 0.17, 0.19) + vec3(0.55, 0.58, 0.64) * luz * 0.6 + vec3(0.9, 0.93, 1.0) * fr * 1.3 + (h(floor(vP * 260.0)) - 0.5) * 0.04;
          // matéria viva: veios em crista que escorrem, brilho molhado, iridescência de película fina na borda
          vec3 q = vP * 5.0 + vec3(0.0, uT * 0.35, 0.0);
          float veio = pow(max(1.0 - abs(snoise(q + snoise(q * 0.6 + uT * 0.1))), 0.0), 7.0);
          float veio2 = pow(max(1.0 - abs(snoise(q * 2.3 - vec3(0.0, uT * 0.5, 0.0))), 0.0), 10.0);
          vec3 R = reflect(-vV, N); float brilho = pow(max(dot(R, normalize(vec3(-0.4, 0.8, 0.5))), 0.0), 40.0);
          vec3 iris = 0.5 + 0.5 * cos(6.2831 * (fr * 1.3 + veio * 0.4 + vec3(0.0, 0.33, 0.67)) + uT * 0.4);
          vec3 viva = vec3(0.012, 0.013, 0.018) + mix(vec3(0.75, 0.8, 0.9), iris, 0.55) * fr * 0.9 + vec3(0.6, 0.72, 0.85) * (veio * 0.35 + veio2 * 0.25) + vec3(1.0) * brilho * 0.9;
          vec3 c = mix(cri, viva, vVivo) + vec3(0.92, 0.96, 1.0) * vBorda * vBorda * (0.22 + 0.15 * sin(uT * 9.0 + vP.x * 30.0));   // a borda acende sem estourar (nas mãos virava um clarão)
          c += vec3(0.75, 0.82, 0.95) * fr * uAceso * 0.6;                                         // mouse em cima: a matéria acende
          // a pessoa real: a textura com uma luz suave de estúdio e a borda prateada, para não destoar do resto
          vec3 tex = uTemMapa > 0.5 ? texture2D(uMapa, vUv).rgb : vec3(0.6);
          vec3 real = tex * (0.55 + 0.6 * luz) + vec3(0.8, 0.85, 0.95) * fr * 0.35;
          c = mix(c, real, vReal) + vec3(0.92, 0.96, 1.0) * vBordaR * vBordaR * 0.35;
          c *= 1.0 - uApaga * 0.8;                                                                    // o outro sai de foco no zoom
          gl_FragColor = vec4(c, 1.0);
        }`})}export{n,t};