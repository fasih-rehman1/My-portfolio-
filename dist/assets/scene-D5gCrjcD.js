import{W as Z,S as N,P as j,B as $,a as F,C as k,b as ee,N as te,c as ae,G as ne,H as oe,D as O,O as q,I as ie,d as re,M as se,e as ce,L as le,E as de,f as ue,g as he}from"./three-DrOvoR2Y.js";function fe(){const T=document.getElementById("scene");if(!T)return null;let r;try{r=new Z({canvas:T,antialias:!1,alpha:!0,powerPreference:"high-performance"})}catch{return T.remove(),null}const i=window.matchMedia("(max-width: 760px)").matches,y=window.matchMedia("(prefers-reduced-motion: reduce)").matches,E=Math.min(window.devicePixelRatio||1,i?1.25:2);r.setPixelRatio(E),r.setSize(window.innerWidth,window.innerHeight,!1);const I=new N,m=new j(i?62:45,window.innerWidth/window.innerHeight,.1,100);m.position.set(0,2.2,i?15:13);const f=i?3200:1e4,x=new Float32Array(f*3),M=new Float32Array(f*3),W=new Float32Array(f),L=new Float32Array(f),S=()=>{let e=0,t=0;for(;e===0;)e=Math.random();for(;t===0;)t=Math.random();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)},U=(e,t)=>1.15*Math.sin(e*.55)*Math.cos(t*.62)+.12*e;for(let e=0;e<f;e++){const t=e*3;x[t]=S()*6.5,x[t+1]=S()*3.4,x[t+2]=S()*5;const o=(Math.random()-.5)*14,w=(Math.random()-.5)*9,g=S()*.06;M[t]=o,M[t+1]=U(o,w)+g,M[t+2]=w,W[e]=Math.random(),L[e]=Math.random()<.045?1:0}const p=new $;p.setAttribute("position",new F(x,3)),p.setAttribute("aTarget",new F(M,3)),p.setAttribute("aRand",new F(W,1)),p.setAttribute("aSignal",new F(L,1));const l={uTime:{value:0},uProgress:{value:0},uIntro:{value:0},uFade:{value:1},uSize:{value:(i?46:52)*E},uTeal:{value:new k("#1F4E46")},uAmber:{value:new k("#A8782E")}},X=new ee({uniforms:l,transparent:!0,depthWrite:!1,blending:te,vertexShader:`
      uniform float uTime;
      uniform float uProgress;
      uniform float uIntro;
      uniform float uFade;
      uniform float uSize;
      attribute vec3 aTarget;
      attribute float aRand;
      attribute float aSignal;
      varying float vSignal;
      varying float vAlpha;

      void main() {
        // Each point converges with its own slight delay
        float p = smoothstep(aRand * 0.45, aRand * 0.45 + 0.55, uProgress);

        // Noise drifts; the model breathes gently
        vec3 noisy = position;
        noisy.x += sin(uTime * 0.25 + aRand * 40.0) * 0.35;
        noisy.y += cos(uTime * 0.3 + aRand * 25.0) * 0.35;

        vec3 fitted = aTarget;
        fitted.y += sin(uTime * 0.6 + aTarget.x * 0.6) * 0.08;

        vec3 pos = mix(noisy, fitted, p);
        pos *= mix(0.2, 1.0, uIntro);

        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;

        float size = uSize * (aSignal > 0.5 ? 2.2 : 1.0) * (0.6 + aRand * 0.6);
        gl_PointSize = size / -mv.z;

        vSignal = aSignal;
        vAlpha = uIntro * uFade * mix(0.32, 0.6, p);
      }
    `,fragmentShader:`
      uniform vec3 uTeal;
      uniform vec3 uAmber;
      varying float vSignal;
      varying float vAlpha;

      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float soft = smoothstep(0.5, 0.25, d);
        vec3 col = mix(uTeal, uAmber, vSignal);
        gl_FragColor = vec4(col, soft * vAlpha);
        #include <colorspace_fragment>
      }
    `}),Y=new ae(p,X),d=new ne;d.add(Y),d.rotation.set(.35,-.5,0),d.position.x=i?0:-1.5,d.position.y=i?1.6:.6,I.add(d);const u=new N,h=new j(40,window.innerWidth/window.innerHeight,.1,100);h.position.set(0,0,12),u.add(new oe(16774886,2767414,1.6));const R=new O(16777215,2.4);R.position.set(4,6,8),u.add(R);const G=new O(13214826,1.4);G.position.set(-6,-3,2),u.add(G);const H=[{color:2051654,edge:8370347},{color:11040814,edge:15848092},{color:14273459,edge:9069351}],B=[()=>new q(1,0),()=>new ie(1,0),()=>{const e=new q(1,0);return e.scale(.62,1.35,.62),e},()=>new re(1,0),()=>{const e=new he(.9,2.2,6,1);return e.translate(0,.2,0),e}],V=(i?[[1,.25,0,.42],[-1,-.2,1,.34],[1,-.75,2,.38],[-1,.75,3,.3]]:[[1,.3,0,.55],[-1,-.15,1,.45],[1,-.7,2,.38],[-1,.7,3,.5],[1,1.1,4,.34],[-1,-1.1,0,.36],[1,-1.5,2,.48]]).map(([e,t,o,w],g)=>{const A=H[g%H.length],s=B[o%B.length](),c=new se({color:A.color,flatShading:!0,metalness:.35,roughness:.28,transparent:!0,opacity:0}),a=new ce(s,c),v=new le(new de(s),new ue({color:A.edge,transparent:!0,opacity:0}));return a.add(v),a.scale.setScalar(w),a.rotation.set(Math.random()*3,Math.random()*3,0),a.userData={side:e,y:t,size:w,speed:.15+Math.random()*.25,spin:(Math.random()-.5)*.6,phase:Math.random()*6.28,parallax:.6+Math.random()*.8},u.add(a),a});let b=0,D=!0,_=0;window.addEventListener("scroll",()=>{_=window.scrollY},{passive:!0});function J(e){const t=2*h.position.z*Math.tan(h.fov*Math.PI/360),o=t*h.aspect,w=window.innerWidth/o,g=Math.max(0,(window.innerWidth-1240)/2),A=o/2-(i?.2:Math.max(.5,Math.min(g/w/2,1.6))),s=t*1.6;V.forEach(c=>{const a=c.userData;let v=a.y*t*.5+_/window.innerHeight*t*.35*a.parallax;v=((v+s/2)%s+s)%s-s/2,c.position.set(a.side*A+Math.sin(e*a.speed+a.phase)*.25,v+Math.sin(e*.6+a.phase)*.15,0),c.rotation.y+=y?0:.004+a.spin*.006,c.rotation.x+=y?0:.002,c.material.opacity=b*.92,c.children[0].material.opacity=b*.7}),u.rotation.y=n.x*.05,u.rotation.x=n.y*.03}const n={x:0,y:0,tx:0,ty:0};window.addEventListener("pointermove",e=>{n.tx=(e.clientX/window.innerWidth-.5)*2,n.ty=(e.clientY/window.innerHeight-.5)*2},{passive:!0});let P=0;function K(){const e=window.innerWidth,t=window.innerHeight;r.setSize(e,t,!1),m.aspect=e/t,m.updateProjectionMatrix(),h.aspect=e/t,h.updateProjectionMatrix()}window.addEventListener("resize",K);let z=!0;document.addEventListener("visibilitychange",()=>{z=!document.hidden,z&&C()});const Q=performance.now();function C(){if(!z)return;const e=(performance.now()-Q)/1e3;l.uTime.value=y?0:e,n.x+=(n.tx-n.x)*.05,n.y+=(n.ty-n.y)*.05,d.rotation.y=-.5+P*.9+n.x*.18+(y?0:e*.02),d.rotation.x=.35+P*.2+n.y*.08,m.position.y=2.2-P*.8,m.lookAt(0,.4,0);const t=l.uFade.value>.01,o=!i&&b>.01;(t||o||D)&&(r.autoClear=!1,r.clear(),t&&r.render(I,m),o&&(J(e),r.render(u,h))),D=t||o,requestAnimationFrame(C)}return C(),{uniforms:l,setScroll(e){P=e},setProgress(e){l.uProgress.value=e},setIntro(e){l.uIntro.value=e},setPointsFade(e){l.uFade.value=e},setCrystals(e){b=e}}}export{fe as initScene};
