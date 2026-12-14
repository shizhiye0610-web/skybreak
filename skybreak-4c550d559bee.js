(()=>{function Of(){let i=()=>{};return{read:i,save:i,paint:i,flush:i,ready:i,init:i,blocked:!1,signedIn:!1}}var as=[["\u9707\u8361\u8109\u51B2","Shockwave"],["\u7FE1\u7FE0\u98CE\u66B4","Jade Vortex"],["\u7D2B\u7535\u8FDE\u9501","Arc Chain"],["\u65E5\u5195\u88C1\u51B3","Solar Lance"]],Ts=["#79ebff","#64ffc4","#e6aeff","#ffda74"],Bf=[["\u77AC\u95F4\u51B2\u51FB\u5168\u573A\uFF0C\u9002\u5408\u5728\u654C\u7FA4\u96C6\u7ED3\u65F6\u91CA\u653E\u3002","Hit all enemies at once. Wait for a packed formation."],["\u98CE\u66B4\u8DDF\u968F\u6218\u673A 4 \u79D2\u3002\u9760\u8FD1\u654C\u7FA4\u6E05\u5F39\u3001\u9020\u6210\u4F24\u5BB3\u5E76\u5438\u53D6\u8865\u7ED9\u3002","Fly close for 4s to damage enemies, erase incoming shots and pull in drops."],["2 \u79D2\u5185\u91CA\u653E 5 \u8F6E\u95EA\u7535\uFF0C\u6BCF\u8F6E\u6700\u591A\u8FDE\u9501 5 \u67B6\u654C\u673A\u3002","Fire 5 lightning chains in 2s, each striking up to 5 targets."],["\u5DE6\u53F3\u79FB\u52A8\u5149\u67F1\uFF0C\u8D2F\u7A7F\u524D\u65B9\u654C\u673A 3 \u79D2\u3002\u5B50\u5F39\u4F24\u5BB3\u63D0\u5347 30%\uFF0C\u6301\u7EED 5 \u79D2\u3002","Steer the piercing beam for 3s. Shots deal 30% more damage for 5s."]];var kf=`
 else if(k<12.5){
   // Turbulent three-arm spiral. 18 / 22 is its gameplay boundary.
   float radius=r*(22./18.);
   float phase=atan(uv.y,uv.x+.00001)-u*3.18;
   float curl=phase+radius*2.65;
   vec2 wind=vec2(cos(curl),sin(curl))*radius;
   vec4 n=texture2D(tex,wind*.37+u*.13);
   float f=texture2D(tex,wind*.74-u*.22).a-.5;
   float wave=fract(curl*.477465+(n.a-.5)*.183+f*.066);
   float front=abs(wave-.51);
   float line=exp(-front*75.)+.46*exp(-abs(front-.067)*92.);
   float body=smoothstep(.27,.67,radius)*(1.-smoothstep(.87,1.,radius));
   float density=exp(-front*11.)*(.3+n.g+.29*f);
   float d=abs(radius-1.);
   float crest=exp(-d*143.);
   float veil=exp(-d*23.)*(.41+n.r+.45*sin(phase*6.+u));
   col=col*(.053*body+body*(.79*density+.43*line)+.27*veil+.42*crest)
     +vec3(1.66,2.82,2.5)*(line*body*.45+crest*.64);
   a*=1.-smoothstep(1.08,1.21,radius);
 }else if(k<13.5){
   // Plasma flows upwards. The pale core stays narrow, the two edge
   // filaments remain at +/- 5.5 world units throughout the discharge.
   float width=x*(9./5.5),height=(1.-uv.y)*.5*opt.z;
   float v=height-u*63.;
   vec4 plume=texture2D(tex,vec2(uv.x*.66+u*.08,v*.023));
   float hot=abs(uv.x+.012*sin(v*1.12)+.042*(plume.a-.5));
   float flux=sin(v*.63+width*1.35);
   float radial=abs(width-1.);
   float rays=pow(.5+.5*sin(28.*width+plume.r*2.1+u*5.7),6.);
   float veil=(.026+.145*plume.g+.038*rays)*(1.-smoothstep(.87,1.,width));
   float edge=exp(-radial*48.)*(.56+.31*flux)+exp(-radial*11.)*.15;
   float body=exp(-hot*9.)*(1.72+.33*flux);
   float core=1.-smoothstep(.01,.086+.044*plume.a,hot);
   col=col*(veil+edge+body)+vec3(4.,3.47,2.81)*core;
   a*=smoothstep(0.,4.6,height+2.4-5.*width);
 }else if(k<14.5){
   // Signed distance to the finite segment, with rounded joins.
   float d=length(vec2(x,max(0.,y*opt.z-opt.z+1.)));
   col=col*(.75*exp(-d*5.1)+.066*exp(-d*d*4.))
     +vec3(3.2,2.78,4.6)*(1.-smoothstep(.012,.105,d));
   a*=1.-smoothstep(.68,1.,d);
 }else{
   // Frost ripples run just behind the main pressure wave.
   float d=.88-r;
   float ridges=exp(-abs(d-.048)*132.)+.48*exp(-abs(d-.116)*94.);
   float wake=smoothstep(-.018,.02,d)*exp(-max(0.,d)*11.);
   float rim=exp(-abs(d)*152.);
   col=col*(rim+.39*wake+.43*ridges)+vec3(2.,3.2,4.)*rim;
 }
`,zf=Math.PI*2,fo=[.045,1.25,2.8],po=[.012,1.76,.77],Es=[1.03,.091,3.25],ls=[2.38,1.12,.042],Hf=[fo,po,Es,ls],Fa=[3.55,3.12,2.88],jc=[1.53,2.93,2.89],mi=i=>Math.min(1,Math.max(0,i));function en(i){return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>0)/4294967296}function mo(i,e,t,n,s,r){i(0,e,t,s,s,0,n,r*.68),i(5,e,t,s*.058,s*1.74,Math.PI*.5,n,r),i(5,e,t,s*.078,s*.68,0,Fa,r*.8),i(0,e,t,s*.29,s*.29,0,Fa,r)}function _0(i,e){let{x:t,y:n,age:s}=e,r=1+145*(1-Math.exp(-2.16*s)),o=1-mi(s/e.duration);i(15,t,n,r*2/.88,r*2/.88,0,fo,o),i(0,t,n,56,56,0,fo,o*o*.73),mo(i,t,n,fo,30,mi(1-s*2.5));for(let a=1;a<=34;a++){let c=en(a),l=a*2.4,u=r*(.63+.35*c);i(8,t+u*Math.cos(l),n+u*Math.sin(l),.15+.25*c,2+u*.093,l-1.571,jc,o*o)}}function M0(i,e,t){let{x:n,y:s}=e,r=t.age,o=.47+.53*Math.min(1,(t.duration-r)*5,r*8);i(12,n,s,44,44,0,po,o,r);let a=mi(1-3.45*r);a>0&&mo(i,n,s,po,32,a);for(let c=1;c<=40;c++){let l=en(c),u=(l+r*(.56+.25*en(c*72)))%1,h=c*2.4+r*3.18+u*1.73,f=18-u*11.2;i(8,n+Math.cos(h)*f,s+Math.sin(h)*f,.18+.21*l,.65+2.45*l,h+.22,l>.6?jc:po,o*mi((1-u)*3)*mi(u*14))}}function b0(i,e,t){let n=e.x,s=e.y-5.62,r=t.age,o=s+6,a=.45+.55*Math.min(1,(t.duration-r)*5,r*9);i(13,n,s-o*.5,18,o,0,ls,a,r,o);let c=mi(1-r*2.6);mo(i,n,s-.58,ls,15+11*c,a),i(3,n,s-.58,10.4,4.66,0,ls,.73*a,0,.038),i(3,n,s-.58,14.6,6.92,0,ls,.41*a,0,.021);for(let l=1;l<=32;l++){let u=en(l),h=(u+r*(.84+.75*en(l*19)))%1,f=(l%2?1:-1)*(1+4.5*en(l*54));i(8,n+f*mi(h*15),s-h*o,.13+.26*u,2+u*5,Math.PI,u>.74?Fa:ls,a*.93)}for(let l=0;l<9;l++){let u=en(l+373),h=3.42+2.59*u,f=(r*1.87+en(l+1))%1;i(8,n+Math.cos(h)*f*11,s+Math.sin(h)*f*11,.28,1.3,h-1.571,ls,(1-f)*a)}}function ur(i,e,t,n,s,r,o,a,c,l){let u=n-e,h=s-t,f=Math.hypot(u,h);if(f<.2)return;let d=-h/f,v=u/f,g=Math.min(3.8,f*(l?.255:.106))*(l?.92:a),m=en(r*71)*2-1,p=e,b=t;for(let M=1;M<=c;M++){let _=M/c,R=r+M*1631,I=mi(Math.min(_,1-_)*5)*g*(m*.61+(en(R)-.5)*.78+.4*Math.sin(m*9+_*12)),E=e+u*_+d*I,A=t+h*_+v*I,S=E-p,L=A-b,W=a*(3.25+.88*en(R*5)),U=Math.hypot(S,L)+W;if(i(14,(p+E)*.5,(b+A)*.5,W,U,-Math.atan2(S,L),Es,o*(l?1-_*.75:1),0,U/W),!l&&(M===Math.ceil(c*.29)||M===Math.ceil(c*.63))){let O=en(R*7)>.5?1:-1,z=Math.min(8,f*.29);ur(i,E,A,E+z*(u/f*.68+d*O),A+z*(h/f*.68+v*O),R*37,o*.81,.5,5,!0)}p=E,b=A}}function S0(i,e,t){let n=t.arcs,s=t.age,r=(.68+.16*Math.sin(s*38))*mi((t.duration-s)*9),o=s%.4/.4;mo(i,e.x,e.y-4.92,Es,11+5*o,r);let a=Math.floor(s*19)*487,c=r*(n.length?.56:1);for(let l=-1;l<=1;l+=2){let u=e.x+l*6.6,h=e.y+.52,f=u+l*(2.63+en(a+l)*2.84),d=h-5.8-2.4*en(a+l*37),v=c*(.55+.45*(1-o));i(0,u,h,9,9,0,Es,v),ur(i,u,h,f,d,a+l*172,v,.59,8,!0),ur(i,f,d,e.x,e.y-4.92,a+l*41,v*.76,.49,9,!0),n.length||(ur(i,u,h,u-l*.51,h+6.46,a+l*53,v*.84,.53,7,!0),ur(i,e.x,e.y-4.92,e.x+l*(3.65+en(a+l)*5),e.y-9.82-en(a+l*5)*5,a+l*381,c*.84,.57,10,!0))}for(let l of n){let{x:u,y:h,x2:f,y2:d,seed:v,age:g}=l,m=mi(1-g/.28),p=Math.min(41,Math.max(6,Math.ceil(Math.hypot(f-u,d-h)/1.43)));ur(i,u,h,f,d,v+Math.floor(g*21)*169,m*m,1,p,!1),mo(i,f,d,Es,13,m*m),m>.6&&i(3,f,d,13*(1-m)+3,13*(1-m)+3,0,Es,m*.67,0,.042)}}function Oa(i,e,t){let n=i.ult;!n||e!==n.id<2||(n.id===0?_0(t,n):n.id===1?M0(t,i.player,n):n.id===2?S0(t,i.player,n):b0(t,i.player,n))}var Qc=new Map([[fo,"#37d9ff"],[po,"#2cffab"],[Es,"#be59ff"],[ls,"#ffca36"],[jc,"#bafffa"],[Fa,"#fffde9"]]),w0=new Map(Array.from(Qc.keys(),(i,e)=>[i,e]));function A0(i,e){let t=document.createElement("canvas").getContext("2d"),n=i===12||i===15?512:i===13?192:96,s=i===13?256:n;t.canvas.width=n,t.canvas.height=s;let r=Qc.get(e),o=c=>t.createRadialGradient(0,0,0,0,0,c),a=(c,l)=>{for(let u=0;u<l.length;u+=2)c.addColorStop(l[u],l[u+1]);t.fillStyle=c,t.fillRect(-n*.5,-s*.5,n,s)};if(t.translate(n*.5,s*.5),i===12){a(o(256),[0,"#34f8a500",.29,"#34f8a500",.55,"#07d18730",.76,"#00f89a40",.809,"#46ffbdbb",.818,"#eaffe0",.826,"#46ffbd7e",.93,"#1fff9800"]),t.globalCompositeOperation="lighter",t.scale(n/44,n/44);for(let c=0;c<3;c++){t.rotate(zf/3);for(let l=0;l<15;l++){let u=en(l+63*c);t.beginPath();for(let f=0;f<=48;f++){let d=f/48*12+5.8,v=(18-d)*.149+(u-.5)*.29+.015*Math.sin(f*.62+l*26);t.lineTo(Math.cos(v)*d,Math.sin(v)*d)}let h=o(18);t.strokeStyle=h,h.addColorStop(.27,"#0bfff400"),h.addColorStop(.62,"#39ffcd"),h.addColorStop(1,"#5effe000"),t.lineWidth=l<5?.84+.72*u:.065+.14*u,t.globalAlpha=l<5?.21:.67,t.stroke()}}}else if(i===13){a(t.createLinearGradient(-n*.5,0,n*.5,0),[0,"#ffba1c00",.174,"#ffbf2530",.194,"#ffe89bfa",.215,"#ffbf2552",.32,"#ffd35144",.412,"#ffd35184",.467,"#ffec90",.48,"#ffffed",.52,"#ffffed",.533,"#ffec90",.588,"#ffd35184",.68,"#ffd35144",.785,"#ffbf2552",.806,"#ffe89bfa",.826,"#ffbf2530",1,"#ffba1c00"]),t.globalCompositeOperation="destination-in";let c=t.createLinearGradient(0,s*.49,0,s*.426);c.addColorStop(0,"#0000"),c.addColorStop(1,"#000"),t.fillStyle=c,t.fillRect(-n*.5,-s*.5,n,s)}else if(i===14){a(t.createLinearGradient(-n*.5,0,n*.5,0),[0,"#8518ff00",.35,"#a024ff56",.436,"#c466ffaf",.48,"#faeeff",.52,"#faeeff",.564,"#c466ffaf",.65,"#a024ff56",1,"#8518ff00"]),t.globalCompositeOperation="destination-in";let c=t.createLinearGradient(0,-48,0,48);c.addColorStop(0,"#0002"),c.addColorStop(.27,"#000"),c.addColorStop(.73,"#000"),c.addColorStop(1,"#0002"),t.fillStyle=c,t.fillRect(-48,-48,96,96)}else i===15?a(o(n*.5),[0,"#1cb5ff00",.64,"#1cb5ff11",.75,"#1cb5ff32",.78,"#15beffa0",.8,"#3ecaff4d",.85,"#37dfff94",.88,"#ebffff",.91,"#22caff30",1,"#22caff00"]):a(o(n*.5),[0,i===8?"#ffffff":r,.17,r+"c9",.53,r+"48",1,r+"00"]);return t.canvas}function Vf(i){let e=new Map;function t(n,s,r,o,a,c,l,u,h){if(!(u<=0)){if(i.save(),i.translate(s,r),i.rotate(n===12?h*3.18:c),i.globalAlpha=Math.min(1,u),n===3)i.beginPath(),i.ellipse(0,0,o*.41,a*.41,0,0,zf),i.strokeStyle=Qc.get(l),i.lineWidth=.22,i.stroke();else{let f=n*8+w0.get(l),d=e.get(f);d||(d=A0(n,l),e.set(f,d)),n===14&&(a=(a-o)*1.41+.18),i.drawImage(d,-o*.5,-a*.5,o,a)}i.restore()}}return(n,s)=>{n.ult&&(i.save(),i.globalCompositeOperation="lighter",Oa(n,s,t),i.restore())}}var Cs=[{w:2.02,h:5.45,bolt:[.05,1.43,3.13],seek:[.065,1.52,1.76],edge:"#00c5ff",veil:"#8df8ff",core:"#e3fcff"},{w:2.58,h:6.18,bolt:[.014,2.32,.58],seek:[.02,2.62,.92],edge:"#12eb92",veil:"#43fff5",core:"#ddfff2"},{w:2.79,h:6.26,bolt:[1.12,.129,3.36],seek:[1.72,.22,3.7],edge:"#aa4fff",veil:"#ed9bff",core:"#faf2ff"},{w:2.56,h:6.41,bolt:[2.76,1.71,.067],seek:[3.18,2.16,.103],edge:"#ffce34",veil:"#fff395",core:"#fffbea"},{w:3.11,h:7.68,bolt:[3.22,2.22,.103],seek:[3.61,2.44,.146],edge:"#fcdb48",veil:"#fff5a3",core:"#fffef9"}];function fr(i,e,t){return i===3&&(e.charged??t.overdrive>0)?4:i}function Ba(i,e,t){return Math.min(8,Math.max(2.2,2.8+(e-i.x)*i.dx+(t-i.y)*i.dy))}function Gf(i,e){let t=document.createElement("canvas");t.width=64,t.height=128;let n=t.getContext("2d"),s=Cs[i];n.translate(32,0),n.save(),n.translate(0,51),n.scale(.52,1);let r=n.createRadialGradient(0,0,0,0,0,60);r.addColorStop(0,s.edge+"dc"),r.addColorStop(.44,s.edge+"69"),r.addColorStop(1,s.edge+"00"),n.fillStyle=r,n.fillRect(-61,-61,122,122),n.restore();let o=n.createLinearGradient(0,7,0,126);o.addColorStop(0,s.veil),o.addColorStop(.53,s.edge),o.addColorStop(1,s.edge+"00");let a=(c,l,u)=>{n.beginPath(),n.moveTo(u[0],u[1]);for(let h=2;h<u.length-1;h+=2)n.lineTo(u[h],u[h+1]);n.strokeStyle=l,n.lineWidth=c,n.stroke()};a(8,o,[0,11,0,119]);for(let c of[-1,1])i===1&&a(4,o,[c,18,8*c,54,17*c,99,17*c,126]),i===2&&a(3,o,[0,7,13*c,41,7*c,48,17*c,68,8*c,72,13*c,98,0,124]),i>=3&&(a(i===4?4:3,o,[0,9,12*c,48,0,111]),i===4&&a(3,s.veil,[14*c,51,21*c,64,17*c,89])),e&&a(3.2,s.veil,[c,12,19*c,46,18*c,56]);return n.fillStyle=s.core,n.beginPath(),n.moveTo(0,5),n.lineTo(i===3||i===4?4.4:3.8,39),n.lineTo(0,i===1?66:90),n.lineTo(-4,39),n.closePath(),n.fill(),t}var Wf={scout:[-.13,-2.19,-.13,-2.19,-.034,-2.193,-.058,-1.971,.019,-1.922,-.106,-1.959,-.106,-1.959,-.008,-1.96,.025,-1.572,-.116,-2.106,-.091,-2.408,.076,-1.423,-.205,-1.62,-.207,-.567,-.286,-.234,-.286,-.122,-.286,-.009,-.286,.104,-.286,.216,-.286,.329,-.286,.441,-.286,.554,-.286,.667,-.286,.779,-.285,.892,-.285,1.005,-.285,1.117,-.285,1.23,-.285,1.342,-.285,1.455,.105,1.298,.105,1.41,.105,1.521],heavy:[-.437,-2.545,-.437,-2.545,-.468,-2.701,-.47,-2.706,-.47,-2.706,-.457,-2.69,-.196,-2.019,-.164,-2.181,-.503,-2.27,-.406,-2.695,-.226,-3.15,-.218,-3.15,-.423,-2.658,-.477,-2.27,-.494,-2.122,-.494,-2.086,-.494,-2.049,-.494,-2.012,-.162,-2.36,-.282,-2.66,-.36,-2.66,-.36,-2.66,-.36,-2.66,-.187,-2.66,-.494,-1.756,-.494,-1.719,-.241,-2.126,-.307,-2.22,-.307,-2.22,-.307,-2.22,-.307,-2.22,-.248,-2.22,-.23,-1.559],ace:[-.027,-4.49,-.024,-4.06,-.052,-3.571,.155,-3.486,.015,-3.73,.342,-2.679,.001,-1.636,0,-2.23,.004,-1.727,-.016,-1.041,-.274,.076,-.274,.04,-.274,.005,-.274,-.031,-.274,-.067,-.274,-.102,-.274,-.138,-.274,-.173,-.274,-.209,-.044,-.504,-.044,-1.903,-.044,-1.536,-.044,-1.169,-.153,-.91,-.152,-.893,-.274,-.371,-.274,-.367,.345,-3.022,.345,-2.678,.345,-2.334,.345,-1.99,.345,-1.646,.345,-1.302],boss:[-.69,-1.73,-.229,-2.315,-.272,-2.385,-.309,-2.406,-.353,-1.997,-.495,-2.117,-.549,-2.145,-.526,-2.145,-.39,-2.103,-.145,-2.233,-.212,-2.406,-.155,-2.579,-.152,-2.343,-.128,-2.098,-.128,-1.915,-.128,-1.732,-.128,-1.491,-.202,-1.457,-.205,-1.583,-.185,-1.583,-.182,-1.544,-.178,-2.211,-.2,-2.73,-.179,-2.117,-.182,-1.466,.172,-1.41,.172,-1.249,.172,-1.039,.172,-.829,.172,-.619,-.329,.052,.153,-.091,.072,.428]};var Yn=(i,e,t)=>Math.min(t,Math.max(e,i)),Wt=Math.random,Xf=Math.PI*2,$f={scout:1,heavy:.51,ace:.69,boss:.14},T0={scout:85,ace:92,heavy:104,boss:122},th=2*Math.tan(35*Math.PI/360);function qf(i,e,t){let n=i.type==="boss",s=i.kick;i.px=i.x+(s?.x||0),i.py=i.y+(s?.y||0),i.depth=T0[i.type]+i.id%3*3-i.y*.1,i.rx=.804+.12*Math.sin(e*2+i.id)+(s?.pitch||0),i.ry=Math.PI+Yn(i.vx*.012,-.59,.59)*(n?.21:1)+(s?.twist||0)*.5,i.rz=Yn(i.vx*.011,-.49,.49)*(n?.25:1)+(s?.twist||0),t&&(i.rz=-Yn(i.vx*.009,-.48,.48)-(s?.twist||0))}function ka(i,e){let t=e.depth*th*.01;i.position.set(t*e.px,t*(50-e.py),-e.depth),i.scale.setScalar(t*e.width*.1),i.rotation.set(e.rx,e.ry,e.rz,"XYZ")}function Yf(i,e,t,n){let s=Wf[e.type],r=Math.min(31.999,Math.abs(t)),o=Math.floor(r)*2,a=r-o*.5,c=-.15*t,l=s[o]+(s[o+2]-s[o])*a,u=s[o+1]+(s[o+3]-s[o+1])*a,h=e.width*.1,f=Math.cos(e.rz),d=Math.sin(e.rz);if(n){let A=(-.694*l-.72*u)*.9;i.x=e.px+(-f*c-A*d)*h,i.y=e.py+(-d*c+A*f)*h;return}let v=Math.cos(e.rx),g=Math.sin(e.rx),m=Math.cos(e.ry),p=Math.sin(e.ry),b=c*f-l*d,M=c*d+l*f,_=-p*b+m*u,R=(m*b+p*u)*h,T=(v*M-g*_)*h,I=(g*M+v*_)*h,E=1-th*.01*I;i.x=(e.px+R)/E,i.y=50-(50-e.py+T)/E,i.depth=e.depth*E}function Zf(i,e,t){let n=e.target;if(i.blue){i.x=n.px+e.side*n.width*.49,i.y=n.py+n.width*.31*Math.sqrt(1-e.side*e.side*.91);return}if(i.index===null){let s=1/0;for(let r=-32;r<=32;r++){Yf(i,n,r,t);let o=i.x-e.x,a=i.y-e.y,c=Math.abs(o*e.dy-a*e.dx)+Math.abs(o*e.dx+a*e.dy)*.21;c<s&&(i.index=r,s=c)}}Yf(i,n,i.index,t)}function E0(i){let e=i.target,t=e.kick??={x:0,y:0,pitch:0,twist:0,vx:0,vy:0,va:0,vb:0},n=$f[e.type],s=n*(i.heavy?1.67:1);t.vx=Yn(t.vx+(i.dx*23-i.side*5)*s,-23*n,23*n),t.vy=Yn(t.vy+Math.min(-.36,i.dy)*s*33,-61*n,24*n),t.va=Yn(t.va+s*4.5,-8*n,8*n),t.vb=Yn(t.vb+(i.side*11-i.dx*3.2)*s,-14*n,14*n)}function C0(i,e,t){let n=Math.exp(-18*e),s=n*Math.cos(27*e),r=n*Math.sin(27*e)/27,o=s+18*r,a=s-18*r,c=-(18*18+27*27)*r,l=i.x,u=i.y,h=i.pitch,f=i.twist;i.x=l*o+i.vx*r,i.vx=l*c+i.vx*a,i.y=u*o+i.vy*r,i.vy=u*c+i.vy*a,i.pitch=h*o+i.va*r,i.va=h*c+i.va*a,i.twist=f*o+i.vb*r,i.vb=f*c+i.vb*a,i.x=Yn(i.x,-.62*t,.62*t),i.y=Yn(i.y,-1.33*t,.85*t),i.pitch=Yn(i.pitch,-.16*t,.16*t),i.twist=Yn(i.twist,-.245*t,.245*t)}function eh(i){let e=Array.from({length:i},()=>({live:!1})),t=0;return{items:e,next(){let n=e[t++%i];return n.live=!0,n.age=0,n},clear(){t=0;for(let n of e)n.live=!1,n.hit=null}}}function za(i,e=!1){let t=eh(i?18:36),n=eh(i?98:242),s=eh(i?16:36),r=new Float32Array(16);function o(){t.clear(),n.clear(),s.clear(),r.fill(0)}function a(f){let d=t.next();d.blue=f.type==="deflect",d.hit=f,d.index=null,d.pending=!0,d.life=d.blue?.155:f.lethal?.145:f.heavy?.29:.224,d.size=(d.blue?.89:f.lethal?1.23:f.heavy?1.18:f.kind==="boss"?1.02:.88)*(f.kind==="scout"&&!d.blue?.8:1)*(.91+Wt()*.16),d.slant=(Wt()-.5)*.56,d.blue||(E0(f),f.lethal||(f.target.wound=f.side))}function c(f){let d=f.hit,v=d.target,g=d.side,m=(f.blue?3:d.lethal||d.heavy?11:7)*(i?1:1.48),p=Math.atan2(-d.dy,-d.dx)-g*.83;for(let b=0;b<m;b++){let M=n.next(),_=!f.blue&&(b===2&&(d.lethal||Wt()<.6)||b>=5&&b%3===0),R=p+(f.blue?(Wt()-.5)*.49:(b%2?1:-1)*(.18+Wt()*1.91)),T=(_?9+Wt()*19:26+Wt()*58)*Math.sqrt(f.size);M.x=f.x,M.y=f.y,M.vx=Math.cos(R)*T+.31*v.vx,M.vy=Math.sin(R)*T+.26*v.vy;let I=.004+Wt()*.013;M.x+=M.vx*I,M.y+=M.vy*I,M.angle=Wt()*Xf,M.spin=(Wt()-.5)*53,M.shard=_,M.blue=f.blue,M.life=(_?.28+Wt()*.33:.089+Wt()*.19)*(f.blue?.78:1),M.width=(_?(.19+Wt()*.3)*(d.lethal?1.58:1):.105+Wt()*.21)*f.size}}function l(f,d,v,g,m,p){let b=s.next();b.x=f,b.y=d,b.vx=v,b.vy=g,b.size=m,b.life=p,b.angle=Wt()*Xf}function u(f,d){if(!d)return;for(let g of d.enemies){if(g.kick&&C0(g.kick,f,$f[g.type]),g.hp/g.maxHp>.32||g.type==="scout"||(g.smokeDelay=(g.smokeDelay||0)-f,g.smokeDelay>0))continue;g.smokeDelay=(i?.088:.061)+Wt()*.026;let m=Math.sign(g.wound||1),p=g.type==="boss";l(g.x+m*g.width*(p?.24:.19),g.y-g.width*.103,g.vx*.24+m*4,-13+Wt()*4,p?5:3,.47)}for(let g of t.items)!g.live||g.pending||(g.age+=f,g.age>g.life&&(g.live=!1,g.hit=null));let v=Math.exp(-5.4*f);for(let g of n.items)if(g.live){if(g.age+=f,g.age>g.life){g.live=!1;continue}g.x+=g.vx*f,g.y+=g.vy*f,g.angle+=g.spin*f,g.vx*=v,g.vy=g.vy*v+f*(g.shard?45:25)}for(let g of s.items)if(g.live){if(g.age+=f,g.age>g.life){g.live=!1;continue}g.x+=g.vx*f,g.y+=g.vy*f,g.angle+=f*1.3}}function h(f,d){if(r.fill(0),!f)return;for(let g of f.enemies)qf(g,d,e);let v=0;for(let g of t.items){if(!g.live)continue;let m=g.hit,p=m.target;if(g.pending?(p.hp<=0&&qf(p,d,e),Zf(g,m,e),c(g),g.pending=!1,!g.blue&&!m.lethal&&(!i||m.heavy||Wt()<.6)&&l(g.x,g.y,p.vx*.5+(Wt()-.5)*7,p.vy*.26-4,2.5*g.size,.215)):p.hp>0&&Zf(g,m,e),!e&&!g.blue&&p.hp>0&&g.age<.088){let b=(1-g.age/.088)**2*g.size*(m.kind==="scout"?.53:1),M=0;if(v<4)M=v++*4;else{for(let R=4;R<16;R+=4)r[R+3]<r[M+3]&&(M=R);if(b<=r[M+3])continue}let _=g.depth*th*.01;r[M]=g.x*_,r[M+1]=(50-g.y)*_,r[M+2]=-g.depth+_,r[M+3]=b}}}return{event:a,reset:o,advance:u,prepare:h,lights:r,spots:t.items,chips:n.items,haze:s.items}}function Ha(i,e){i.uniforms.strike={value:e},i.fragmentShader=`uniform vec4 strike[4];
`+i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
   vec3 reflectedFlash=vec3(0.);
   for(int j=0;j<4;j++){
     vec3 ray=strike[j].xyz+vViewPosition;
     float d=dot(ray,ray)+.19;
     float face=max(0.,dot(normal,ray)*inversesqrt(d));
     float lighting=strike[j].w*(.18+1.73*face)*max(0.,1./d-.038);
     reflectedFlash+=lighting*vec3(3.4,1.13,.28);
   }
   totalEmissiveRadiance+=reflectedFlash;
`)}var Ze=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&Math.min(window.screen.width,innerWidth)<1100,Kf=Ze&&((navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4);var Jf="skybreak.lang",Va="zh";try{let i=localStorage.getItem(Jf);(i==="en"||i==='"en"')&&(Va="en")}catch{}function Di(){return Va==="en"}function Y(i,e){return Di()?e:i}var R0=new Map(Object.entries({\u7834\u6653\u7A81\u88AD:"Dawn Raid",\u6218\u5F79:"Campaign","\u7A7F\u8D8A\u4E09\u6BB5\u6D77\u57DF\uFF0C\u51FB\u8D25\u8680\u65E5\u6BCD\u8230\u3002":"Cross three sectors and defeat the mothership Eclipse.",\u7834\u4E91\u7A81\u5165:"Cloudbreak",\u5CE1\u6E7E\u5C01\u9501:"Blockade",\u9006\u5149\u8FFD\u51FB:"Sun Chase",\u6BCD\u8230\u51B3\u6218:"Showdown",\u8680\u65E5\u6BCD\u8230:"Eclipse",\u6781\u5149\u62A4\u822A:"Aurora Escort",\u62A4\u822A:"Escort","\u5B88\u4F4F\u84DD\u8272\u9632\u7EBF 72 \u79D2\u3002\u5DE6\u53F3\u5BF9\u51C6\u7EA2\u6807\u673A\u6216\u7528\u5927\u62DB\u62E6\u622A\u3002\u6BCF\u6F0F\u8FC7\u4E00\u67B6\u635F\u5931\u4E00\u683C\u62A4\u822A\u503C\u3002":"Hold the blue line for 72s. Line up with red targets or use your ultimate. Each breach costs 1 convoy point.",\u51B0\u6D77\u8D77\u822A:"Ice Sea",\u98CE\u773C\u7A7F\u8D8A:"Storm Eye",\u6781\u5149\u6E2F\u53E3:"Aurora Bay",\u7194\u6D77\u593A\u6676:"Ember Run",\u6536\u96C6:"Collect","\u5728 78 \u79D2\u5185\u6536\u96C6 8 \u679A\u7D2B\u6676\u3002\u51FB\u7834\u6807\u6709\u83F1\u5F62\u7684\u654C\u673A\u53EF\u83B7\u5F97\u7D2B\u6676\uFF0C\u96C6\u9F50\u540E\u8FCE\u6218\u711A\u661F\u6BCD\u8230\u3002":"Collect 8 crystals in 78s to face the mothership Starfall. Enemies marked with a diamond drop crystals.",\u706B\u5C71\u7FA4\u5C9B:"Lava Isles",\u7194\u6F6E\u56DE\u65CB:"Lava Tide",\u6676\u6838\u5012\u8BA1\u65F6:"Countdown",\u711A\u661F\u964D\u4E34:"Starfall",\u711A\u661F\u6BCD\u8230:"Starfall",\u65E0\u5C3D\u7A81\u56F4:"Endless Flight",\u751F\u5B58:"Survival","\u6BCF 20 \u79D2\u8FCE\u6765\u65B0\u4E00\u6CE2\u654C\u673A\u3002\u6BCF\u5B88\u4F4F\u4E00\u6CE2\u90FD\u4F1A\u83B7\u5F97\u751F\u5B58\u5956\u52B1\uFF0C\u96BE\u5EA6\u968F\u6CE2\u6B21\u4E0A\u5347\u3002":"Survive a new wave every 20s. Earn a bonus for each wave as the enemies get stronger.",\u7D2B\u6676\u4E0D\u8DB3:"Not enough crystals",\u6218\u673A\u5760\u6BC1:"Aircraft down",\u62A4\u822A\u5931\u8D25:"Convoy lost",\u6B63\u5728\u51C6\u5907\u98DE\u884C:"Preparing for flight",\u6B63\u5728\u88C5\u8F7D\u673A\u5E93:"Loading hangar",\u6B63\u5728\u51C6\u5907\u517C\u5BB9\u6A21\u5F0F:"Loading lite mode",\u6B63\u5728\u542F\u52A8\u5F15\u64CE:"Starting engines",\u6B63\u5728\u51C6\u5907\u573A\u666F:"Loading scenery",\u6B63\u5728\u51C6\u5907\u7F16\u961F:"Forming squadron",\u51C6\u5907\u5C31\u7EEA:"Ready for takeoff","\u52A0\u8F7D\u4E2D\u65AD\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002":"Loading failed. Check your connection and try again.",\u91CD\u65B0\u8F7D\u5165:"Reload",\u56FE\u50CF\u52A0\u8F7D\u8D85\u65F6:"Image request timed out",\u65E0\u6CD5\u8BFB\u53D6\u56FE\u50CF:"Could not load image"}));function Ct(i){if(!Di()||typeof i!="string")return i;let e=R0.get(i);return e!==void 0?e:i.replace(/^第\s*(\d+)\s*波$/,"Wave $1")}function jf(){if(typeof document>"u")return;document.documentElement.lang=Y("zh-CN","en");let i=document.getElementById("loadingText"),e=document.getElementById("retry");i&&["\u6B63\u5728\u51C6\u5907\u98DE\u884C","Preparing for flight"].includes(i.textContent)&&(i.textContent=Ct("\u6B63\u5728\u51C6\u5907\u98DE\u884C")),e&&(e.textContent=Ct("\u91CD\u65B0\u8F7D\u5165"))}function Qf(i){Va=i==="en"?"en":"zh";try{localStorage.setItem(Jf,Va)}catch{}jf()}jf();/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var An=Uint8Array,dr=Uint16Array,I0=Int32Array,ed=new An([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),td=new An([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),P0=new An([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),nd=function(i,e){for(var t=new dr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new I0(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},id=nd(ed,2),sd=id.b,L0=id.r;sd[28]=258,L0[258]=28;var rd=nd(td,0),D0=rd.b,ZM=rd.r,rh=new dr(32768);for(xt=0;xt<32768;++xt)Ni=(xt&43690)>>1|(xt&21845)<<1,Ni=(Ni&52428)>>2|(Ni&13107)<<2,Ni=(Ni&61680)>>4|(Ni&3855)<<4,rh[xt]=((Ni&65280)>>8|(Ni&255)<<8)>>1;var Ni,xt,go=function(i,e,t){for(var n=i.length,s=0,r=new dr(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new dr(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new dr(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],u=e-i[s],h=o[i[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[rh[h]>>c]=l}else for(a=new dr(n),s=0;s<n;++s)i[s]&&(a[s]=rh[o[i[s]-1]++]>>15-i[s]);return a},vo=new An(288);for(xt=0;xt<144;++xt)vo[xt]=8;var xt;for(xt=144;xt<256;++xt)vo[xt]=9;var xt;for(xt=256;xt<280;++xt)vo[xt]=7;var xt;for(xt=280;xt<288;++xt)vo[xt]=8;var xt,od=new An(32);for(xt=0;xt<32;++xt)od[xt]=5;var xt;var N0=go(vo,9,1);var U0=go(od,5,1),nh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Zn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},ih=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},F0=function(i){return(i+7)/8|0},ah=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new An(i.subarray(e,t))};var O0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],pn=function(i,e,t){var n=new Error(e||O0[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,pn),!t)throw n;return n},ad=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new An(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new An(s*3));var l=function(_e){var ye=t.length;if(_e>ye){var Ee=new An(Math.max(ye*2,_e));Ee.set(t),t=Ee}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,v=e.d,g=e.m,m=e.n,p=s*8;do{if(!d){u=Zn(i,h,1);var b=Zn(i,h+1,3);if(h+=3,b)if(b==1)d=N0,v=U0,g=9,m=5;else if(b==2){var T=Zn(i,h,31)+257,I=Zn(i,h+10,15)+4,E=T+Zn(i,h+5,31)+1;h+=14;for(var A=new An(E),S=new An(19),L=0;L<I;++L)S[P0[L]]=Zn(i,h+L*3,7);h+=I*3;for(var W=nh(S),U=(1<<W)-1,O=go(S,W,1),L=0;L<E;){var z=O[Zn(i,h,U)];h+=z&15;var M=z>>4;if(M<16)A[L++]=M;else{var F=0,J=0;for(M==16?(J=3+Zn(i,h,3),h+=2,F=A[L-1]):M==17?(J=3+Zn(i,h,7),h+=3):M==18&&(J=11+Zn(i,h,127),h+=7);J--;)A[L++]=F}}var q=A.subarray(0,T),ee=A.subarray(T);g=nh(q),m=nh(ee),d=go(q,g,1),v=go(ee,m,1)}else pn(1);else{var M=F0(h)+4,_=i[M-4]|i[M-3]<<8,R=M+_;if(R>s){c&&pn(0);break}a&&l(f+_),t.set(i.subarray(M,R),f),e.b=f+=_,e.p=h=R*8,e.f=u;continue}if(h>p){c&&pn(0);break}}a&&l(f+131072);for(var K=(1<<g)-1,Me=(1<<m)-1,ve=h;;ve=h){var F=d[ih(i,h)&K],Ce=F>>4;if(h+=F&15,h>p){c&&pn(0);break}if(F||pn(2),Ce<256)t[f++]=Ce;else if(Ce==256){ve=h,d=null;break}else{var ne=Ce-254;if(Ce>264){var L=Ce-257,ie=ed[L];ne=Zn(i,h,(1<<ie)-1)+sd[L],h+=ie}var ue=v[ih(i,h)&Me],he=ue>>4;ue||pn(3),h+=ue&15;var ee=D0[he];if(he>3){var ie=td[he];ee+=ih(i,h)&(1<<ie)-1,h+=ie}if(h>p){c&&pn(0);break}a&&l(f+131072);var be=f+ne;if(f<ee){var Ae=r-ee,ge=Math.min(ee,be);for(Ae+f<0&&pn(3);f<ge;++f)t[f]=n[Ae+f]}for(;f<be;++f)t[f]=t[f-ee]}}e.l=d,e.p=ve,e.b=f,e.f=u,d&&(u=1,e.m=g,e.d=v,e.n=m)}while(!u);return f!=t.length&&o?ah(t,0,f):t.subarray(0,f)};var B0=new An(0);var gi=function(i,e){return i[e]|i[e+1]<<8},$n=function(i,e){return(i[e]|i[e+1]<<8|i[e+2]<<16|i[e+3]<<24)>>>0},sh=function(i,e){return $n(i,e)+$n(i,e+4)*4294967296};var k0=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&pn(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&pn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function z0(i,e){return ad(i,{i:2},e&&e.out,e&&e.dictionary)}function yo(i,e){return ad(i.subarray(k0(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var oh=typeof TextDecoder<"u"&&new TextDecoder,H0=0;try{oh.decode(B0,{stream:!0}),H0=1}catch{}var V0=function(i){for(var e="",t=0;;){var n=i[t++],s=(n>127)+(n>223)+(n>239);if(t+s>i.length)return{s:e,r:ah(i,t-1)};s?s==3?(n=((n&15)<<18|(i[t++]&63)<<12|(i[t++]&63)<<6|i[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):s&1?e+=String.fromCharCode((n&31)<<6|i[t++]&63):e+=String.fromCharCode((n&15)<<12|(i[t++]&63)<<6|i[t++]&63):e+=String.fromCharCode(n)}};function G0(i,e){if(e){for(var t="",n=0;n<i.length;n+=16384)t+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return t}else{if(oh)return oh.decode(i);var s=V0(i),r=s.s,t=s.r;return t.length&&pn(8),r}}var W0=function(i,e){return e+30+gi(i,e+26)+gi(i,e+28)},X0=function(i,e,t){var n=gi(i,e+28),s=G0(i.subarray(e+46,e+46+n),!(gi(i,e+8)&2048)),r=e+46+n,o=$n(i,e+20),a=t&&o==4294967295?q0(i,r):[o,$n(i,e+24),$n(i,e+42)],c=a[0],l=a[1],u=a[2];return[gi(i,e+10),c,l,s,r+gi(i,e+30)+gi(i,e+32),u]},q0=function(i,e){for(;gi(i,e)!=1;e+=4+gi(i,e+2));return[sh(i,e+12),sh(i,e+4),sh(i,e+20)]};function ld(i,e){for(var t={},n=i.length-22;$n(i,n)!=101010256;--n)(!n||i.length-n>65558)&&pn(13);var s=gi(i,n+8);if(!s)return{};var r=$n(i,n+16),o=r==4294967295||s==65535;if(o){var a=$n(i,n-12);o=$n(i,a)==101075792,o&&(s=$n(i,a+32),r=$n(i,a+48))}for(var c=e&&e.filter,l=0;l<s;++l){var u=X0(i,r,o),h=u[0],f=u[1],d=u[2],v=u[3],g=u[4],m=u[5],p=W0(i,m);r=g,(!c||c({name:v,size:f,originalSize:d,compression:h}))&&(h?h==8?t[v]=z0(i.subarray(p,p+f),{out:new An(d)}):pn(14,"unknown compression type "+h):t[v]=ah(i,p,p+f))}return t}var cd=i=>document.getElementById(i);function Kn(i,e){cd("progress").style.width=Math.min(100,i)+"%",cd("loadingText").textContent=Ct(e)+"\u3000"+Math.floor(i)+"%"}async function Ga(i){try{return await hd(i)}catch(e){if(e.name!=="NetworkError")throw e;return await new Promise(t=>setTimeout(t,240)),hd(i)}}async function hd(i){let e=new Image;return await new Promise((t,n)=>{let s=setTimeout(()=>{e.src="",n(new Error(Ct("\u56FE\u50CF\u52A0\u8F7D\u8D85\u65F6")))},5e4);e.onload=()=>{clearTimeout(s),t()},e.onerror=()=>{clearTimeout(s),n(new DOMException(Ct("\u65E0\u6CD5\u8BFB\u53D6\u56FE\u50CF"),"NetworkError"))},e.src=i}),e}async function ud(){Kn(4,"\u6B63\u5728\u88C5\u8F7D\u673A\u5E93");let i=new AbortController,e,t=()=>{clearTimeout(e),e=setTimeout(()=>i.abort(),3e4)};t();try{let n=await fetch(Ze?"v7-713b9affa0df/falcon.bin":"v7-713b9affa0df/kestrel.bin",{signal:i.signal});if(!n.ok)throw Error("asset "+n.status);let s=Number(n.headers.get("content-length"))||(Ze?26e5:5615498),r;if(!n.body?.getReader)r=new Uint8Array(await n.arrayBuffer());else{let c=n.body.getReader(),l=[],u=0;for(;;){let{value:f,done:d}=await c.read();if(d)break;t(),l.push(f),u+=f.byteLength,Kn(4+Math.min(1,u/s)*79,"\u6B63\u5728\u88C5\u8F7D\u673A\u5E93")}r=new Uint8Array(u);let h=0;for(let f of l)r.set(f,h),h+=f.length}Kn(86,"\u6B63\u5728\u542F\u52A8\u5F15\u64CE"),await new Promise(c=>setTimeout(c,16));let o=ld(r),a={};for(let c of Object.keys(o)){let l=o[c];a[c]=l.byteOffset!==0||l.byteLength!==l.buffer.byteLength?l.slice().buffer:l.buffer}return a}finally{clearTimeout(e)}}var fd=[["#dfffff","#37cfff","#2c79ff00","#28b4ff"],["#e9ffff","#33e8fc","#147dff00","#2af0fe"],["#ffeeff","#ca83ff","#674aff00","#ba69ff"],["#fff9d9","#ffac27","#ff491200","#ff9d21"]];async function dd(){let i=document.getElementById("gl"),e=document.createElement("canvas");e.id=i.id,i.replaceWith(e);let t=e.getContext("2d",{alpha:!1}),n={},s=[],r=Vf(t),o=0,a=["main","player","scout","ace","heavy","boss","variants","sky"],c=0;async function l(){for(;c<a.length;){let U=a[c++];n[U]=await Ga(U==="sky"?"v7-713b9affa0df/dawn.jpg":"v7-713b9affa0df/lite/"+U+".png"),Kn(9+ ++o*(84/a.length),"\u6B63\u5728\u51C6\u5907\u517C\u5BB9\u6A21\u5F0F")}}await Promise.all(Array.from({length:4},l));let u,h,f,d=0;function v(U){d=Number.isInteger(U)&&U>=0&&U<=3?U:0}function g(U,O,z){u=U,h=O,f=Math.min(1.55,z),e.width=Math.round(U*f),e.height=Math.round(O*f),t.setTransform(f,0,0,f,0,0),t.imageSmoothingEnabled=!0}let m=Array.from({length:159},()=>({x:Math.random()-.5,y:Math.random(),v:Math.random()+.5})),p=za(!0,!0),b=[],M=U=>U[Math.floor(Math.random()*U.length)];function _(U){if(U.type==="hit"||U.type==="deflect")return p.event(U);if(!["hurt","lost","kill","won","pickup","phase"].includes(U.type))return;let O=U.type==="pickup",z=["won","lost"].includes(U.type);for(let F=0;F<(O?1:z?75:29);F++){let J=Math.random()*6.283,q=6+Math.random()*36;b.push({x:U.x,y:U.y,r:z?1.52:.81,vx:Math.sin(J)*q,vy:Math.cos(J)*q,u:0,len:O?.72:.57*(.52+Math.random()),pulse:O,color:M(["#fff","#f55c07","#ffc14c"])})}}function R(U,O){p.advance(U,O);for(let z of b)z.u+=U/z.len,z.pulse||(z.x+=z.vx*U,z.y+=z.vy*U,z.vy+=U*21);b=b.filter(z=>z.u<1)}function T(U,O,z,F,J,q){t.beginPath(),t.moveTo(U,O),t.lineTo(z,F),t.strokeStyle=J,t.lineWidth=q,t.stroke()}function I(U,O,z,F){t.beginPath(),t.arc(U,O,z,0,Math.PI*2),t.fillStyle=F,t.fill()}function E(U,O,z,F,J){t.beginPath(),t.arc(U,O,z,0,Math.PI*2),t.strokeStyle=F,t.lineWidth=J,t.stroke()}function A(U,O,z,F){let J=t.createRadialGradient(U,O,0,U,O,z);J.addColorStop(0,F),J.addColorStop(1,F+"00"),I(U,O,z,J)}function S(U,O=!1,z=0,F=0){let J=U.width*(O?1.125:1.06);if(t.save(),t.translate(O?U.x:U.px,O?U.y:U.py),t.rotate(O?z*.42:U.rz),O)for(let q of[-1,1]){let ee=q*J*(d?.098:.108),K=fd[d],Me=t.createLinearGradient(0,4,0,15);Me.addColorStop(0,K[0]),Me.addColorStop(.3,K[1]),Me.addColorStop(1,K[2]),t.beginPath(),t.moveTo(ee-.54,3.7),t.lineTo(ee+.54,3.7),t.lineTo(ee+.19,10),t.lineTo(ee,14.8),t.lineTo(ee-.19,10),t.closePath(),t.fillStyle=Me,t.fill(),A(ee,4.66,2.08,K[3]),A(ee,4.49,.94,K[0])}else A(0,-J*.17,J*.34,"#ff5020");O&&d?t.drawImage(n.variants,(d-1)*236,648,236,236,-J*.5,-J*.5,J,J):t.drawImage(n[O?"player":U.type],-J*.5,-J*.5,J,J),U.flash>0&&A(0,0,J*.45,"#ffd79d"),O&&U.invuln>0&&E(0,0,8,F?fd[F][1]:"#50fdff",.22),t.restore()}function L(U){t.save();for(let O of p.haze){if(!O.live)continue;let z=O.age/O.life;t.globalAlpha=.72*(1-z),A(O.x,O.y,(.52+z*.37)*O.size,"#211b1a")}for(let O of p.spots){if(!O.live)continue;let{x:z,y:F,blue:J,size:q}=O,ee=1-O.age/O.life,K=Math.max(0,1-O.age/.079);if(t.globalAlpha=ee,A(z,F,3*q,J?"#23ceff":"#ff6216"),I(z,F,(.23+K*.61)*q,J?"#a3faff":"#fff9d3"),J&&(t.beginPath(),t.arc(z,F-3.12,3.13,.8,2.36),t.strokeStyle="#68edff",t.lineWidth=.17,t.stroke()),K>0){let Me=q*K*4.36,ve=O.hit,Ce=Cs[fr(d,ve,U)],ne=Ba(ve,z,F)*K;t.globalAlpha=K*K,T(z,F,z-ve.dx*ne,F-ve.dy*ne,J?"#53edff":ve.heavy?Ce.veil:Ce.edge,q*.39),t.globalAlpha=K,T(z-Me,F-Me*O.slant,z+Me,F+Me*O.slant,"#fffad9",.18),T(z,F-1.86*K,z,F+1.86*K,J?"#77eeff":"#ffe893",.24)}}for(let O of p.chips)if(O.live)if(t.globalAlpha=Math.min(1,1.33*(1-O.age/O.life)),O.shard){let z=Math.cos(O.angle)*O.width,F=Math.sin(O.angle)*O.width;T(O.x-z,O.y-F,O.x+z,O.y+F,F>.8*O.width?"#f7d595":"#31292b",O.width)}else T(O.x-O.vx*.018,O.y-O.vy*.018,O.x,O.y,O.blue?"#42ddff":"#ff962b",O.width),T(O.x,O.y,O.x+O.vx*.008,O.y+O.vy*.008,"#fff6c2",O.width*.8);t.restore()}function W(U,O,z,F,J,q,ee,K,Me,ve,Ce,ne){let ie=n.sky,ue=Math.max(u/ie.width,h/ie.height)*1.105,he=ie.width*ue,be=ie.height*ue,Ae=h*(.7-.53*z);t.fillStyle="#0a2e48",t.fillRect(0,0,u,h),t.drawImage(ie,(u-he)*.5+Math.cos(U*.06)*u*.028,Ae-be*.78,he,be);let ge=t.createLinearGradient(0,Ae,0,h);ge.addColorStop(0,"#09213b00"),ge.addColorStop(.19,"#21496b"),ge.addColorStop(1,"#021424"),t.fillStyle=ge,t.fillRect(0,Ae,u,h);for(let _e of m){let ye=(_e.y+O*.005*_e.v)%1,Ee=Ae+(h-Ae)*ye*ye,k=u*.5+u*_e.x*(1+ye*.5);T(k,Ee,k+u*.052*ye*_e.v,Ee,"#8fcdee2d",.46+1.3*ye)}if(K){let _e=Math.min(1,Math.max(0,(K.time-20)/7),Math.max(0,(60-K.time)/9));t.fillStyle="rgba(0,13,35,"+_e*.57+")",t.fillRect(0,0,u,h);let ye=K.mode===3?(K.wave-1)%3:K.mode;if(ye){let Ee=t.createLinearGradient(0,0,0,h);Ee.addColorStop(0,ye===1?"#0b1a4dcc":"#a52a35a1"),Ee.addColorStop(.16,ye===1?"#12b39b91":"#d9672e8c"),Ee.addColorStop(1,ye===1?"#03153e75":"#38162791"),t.fillStyle=Ee,t.fillRect(0,0,u,h)}}if(z<1){let _e=u*(u/h>1.13?.676:.548),ye=h*(u/h>1.13?.514:.44),Ee=Math.min(u*(u/h>1.13?.69:1.056),h*1.14);if(t.save(),t.translate(_e,ye+Math.sin(U)*h*.013),t.globalAlpha=1-z,t.rotate(.036*Math.cos(U*.56)),d){let k=Ee*(d===3?.909:d===1?.939:1);t.drawImage(n.variants,(d-1)*648,0,648,648,-k*(d===1?.469:d===2?.478:.546),-k*.54,k,k)}else t.drawImage(n.main,-Ee*.5,-Ee*.5,Ee,Ee);t.restore()}if(t.save(),t.translate(u/2,0),t.scale(h/100,h/100),!K&&z>.1&&(t.globalAlpha=z,S({x:0,y:50+z*30,width:14+(1-z)*30},!0)),K){p.prepare(K,U),r(K,!0);for(let _e of K.warnings)T(_e.x,_e.y,_e.x2,_e.y2,"#ff322971",_e.width);for(let _e of K.enemies)S(_e);K.state!=="lost"&&S(K.player,!0,q,K.ult?.id);for(let _e of K.shots){let ye=fr(d,_e,K),Ee=Cs[ye],k=_e.type==="seeker",dt=ye*2+(k?1:0),Ne=k?Ee.w*1.36:Ee.w,Ge=k?Ee.h*1.28:Ee.h,Te=s[dt]??=Gf(ye,k);t.save(),t.translate(_e.x,_e.y),t.rotate(-Math.atan2(-_e.vx,-_e.vy)),t.drawImage(Te,-Ne*.5,-Ge*.5,Ne,Ge),t.restore()}r(K,!1),L(K);for(let _e of K.bullets)A(_e.x,_e.y,_e.r*3.7,"#ff3018"),I(_e.x,_e.y,_e.r*1.13,"#ff4310"),I(_e.x,_e.y,_e.r*.67,"#fff6ce");for(let _e of b)t.globalAlpha=1-_e.u,_e.pulse?E(_e.x,_e.y,4+17*_e.u,"#82fdff",.87):I(_e.x,_e.y,_e.r*(1-_e.u),_e.color);t.globalAlpha=1}t.restore(),(Me||ve)&&(t.globalAlpha=.22*(Me+ve),t.fillStyle=Me?"#fe1c00":"#8cffff",t.fillRect(0,0,u,h),t.globalAlpha=1)}return{lite:!0,draw:W,resize:g,setCraft:v,vfx:{event:_,advance:R,reset(){b=[],p.reset()}},ships:{reset(){}}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Nl="175";var Kd=0,Wh=1,Jd=2;var Xh=1,Ul=2,Si=3,ni=0,nn=1,Xt=2,Ji=0,Wi=1,ys=2,qh=3,Yh=4,jd=5,gs=100,Qd=101,ep=102,tp=103,np=104,ip=200,sp=201,rp=202,op=203,ml=204,gl=205,ap=206,lp=207,cp=208,hp=209,up=210,fp=211,dp=212,pp=213,mp=214,Fl=0,Ol=1,Bl=2,Ns=3,kl=4,zl=5,Hl=6,Vl=7,Zh=0,gp=1,vp=2,ji=0,yp=1,xp=2,_p=3,Mp=4,bp=5,Sp=6,wp=7,Dh="attached",Ap="detached",$h=300,Ws=301,Xs=302,Hr=303,Gl=304,ta=306,zn=1e3,kn=1001,Cr=1002,tn=1003,Wl=1004;var qs=1005;var Rt=1006,Vr=1007;var an=1008;var wi=1009,Kh=1010,Jh=1011,Gr=1012,Xl=1013,xs=1014,ln=1015,xn=1016,ql=1017,Yl=1018,Wr=1020,jh=35902,Qh=1021,eu=1022,dn=1023,tu=1024,nu=1025,Rr=1026,Xr=1027,qr=1028,Zl=1029,iu=1030,$l=1031;var Kl=1033,na=33776,ia=33777,sa=33778,ra=33779,Jl=35840,jl=35841,Ql=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,lc=37812,cc=37813,hc=37814,uc=37815,fc=37816,dc=37817,pc=37818,mc=37819,gc=37820,vc=37821,oa=36492,yc=36494,xc=36495,su=36283,_c=36284,Mc=36285,bc=36286;var Us=2300,Fs=2301,pl=2302,Nh=2400,Uh=2401,Fh=2402,Tp=2500;var ru=0,aa=1,Yr=2,Ep=3200,Cp=3201;var ou=0,Rp=1,ai="",Lt="srgb",Ot="srgb-linear",Ro="linear",Mt="srgb";var Ds=7680;var Oh=519,Ip=512,Pp=513,Lp=514,au=515,Dp=516,Np=517,Up=518,Fp=519,vl=35044,la=35048;var lu="300 es",yi=2e3,Io=2001;var Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pd=1234567,Eo=Math.PI/180,Os=180/Math.PI;function ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function cu(i,e){return(i%e+e)%e}function Z0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $0(i,e,t){return i!==e?(t-i)/(e-i):0}function Co(i,e,t){return(1-t)*i+t*e}function K0(i,e,t,n){return Co(i,e,1-Math.exp(-t*n))}function J0(i,e=1){return e-Math.abs(cu(i,e*2)-e)}function j0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function eg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tg(i,e){return i+Math.random()*(e-i)}function ng(i){return i*(.5-Math.random())}function ig(i){i!==void 0&&(pd=i);let e=pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sg(i){return i*Eo}function rg(i){return i*Os}function og(i){return(i&i-1)===0&&i!==0}function ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),v=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*v,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*v,a*l);break;case"ZYZ":i.set(c*v,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _n={DEG2RAD:Eo,RAD2DEG:Os,generateUUID:ti,clamp:ct,euclideanModulo:cu,mapLinear:Z0,inverseLerp:$0,lerp:Co,damp:K0,pingpong:J0,smoothstep:j0,smootherstep:Q0,randInt:eg,randFloat:tg,randFloatSpread:ng,seededRandom:ig,degToRad:sg,radToDeg:rg,isPowerOfTwo:og,ceilPowerOfTwo:ag,floorPowerOfTwo:lg,setQuaternionFromProperEuler:cg,normalize:_t,denormalize:ei},ot=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],v=n[8],g=s[0],m=s[3],p=s[6],b=s[1],M=s[4],_=s[7],R=s[2],T=s[5],I=s[8];return r[0]=o*g+a*b+c*R,r[3]=o*m+a*M+c*T,r[6]=o*p+a*_+c*I,r[1]=l*g+u*b+h*R,r[4]=l*m+u*M+h*T,r[7]=l*p+u*_+h*I,r[2]=f*g+d*b+v*R,r[5]=f*m+d*M+v*T,r[8]=f*p+d*_+v*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,v=t*h+n*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return e[0]=h*g,e[1]=(s*l-u*n)*g,e[2]=(a*n-s*o)*g,e[3]=f*g,e[4]=(u*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lh.makeScale(e,t)),this}rotate(e){return this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lh=new rt;function hu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Op(){let i=Ir("canvas");return i.style.display="block",i}var md={};function ca(i){i in md||(md[i]=!0,console.warn(i))}function Bp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function kp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function zp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var gd=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hg(){let i={enabled:!0,workingColorSpace:Ot,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Ro:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ot]:{primaries:e,whitePoint:n,transfer:Ro,toXYZ:gd,fromXYZ:vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:gd,fromXYZ:vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var ut=hg();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=Ir("canvas")),pr.width=e.width,pr.height=e.height;let s=pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ug=0,Pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ch(s[o].image)):r.push(ch(s[o]))}else r=ch(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fg=0,kt=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,s=kn,r=Rt,o=an,a=dn,c=wi,l=i.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=ti(),this.name="",this.source=new Pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zn:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zn:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=$h;kt.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],v=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(v+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(d+1)/2,R=(p+1)/2,T=(u+f)/4,I=(h+g)/4,E=(v+m)/4;return M>_&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=I/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=E/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=E/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-v)*(m-v)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-v)/b,this.y=(h-g)/b,this.z=(f-u)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends Xi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends xl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Po=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],v=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=g;return}if(h!==g||c!==f||l!==d||u!==v){let m=1-a,p=c*f+l*d+u*v+h*g,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let R=Math.sqrt(M),T=Math.atan2(R,p*b);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}let _=a*b;if(c=c*m+f*_,l=l*m+d*_,u=u*m+v*_,h=h*m+g*_,m===1-a){let R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],v=r[o+3];return e[t]=a*v+u*h+c*d-l*f,e[t+1]=c*v+u*f+l*h-a*d,e[t+2]=l*v+u*d+a*f-c*h,e[t+3]=u*v-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*v,this._y=l*d*h-f*u*v,this._z=l*u*v+f*d*h,this._w=l*u*h-f*d*v;break;case"YXZ":this._x=f*u*h+l*d*v,this._y=l*d*h-f*u*v,this._z=l*u*v-f*d*h,this._w=l*u*h+f*d*v;break;case"ZXY":this._x=f*u*h-l*d*v,this._y=l*d*h+f*u*v,this._z=l*u*v+f*d*h,this._w=l*u*h-f*d*v;break;case"ZYX":this._x=f*u*h-l*d*v,this._y=l*d*h+f*u*v,this._z=l*u*v-f*d*h,this._w=l*u*h+f*d*v;break;case"YZX":this._x=f*u*h+l*d*v,this._y=l*d*h+f*u*v,this._z=l*u*v-f*d*h,this._w=l*u*h-f*d*v;break;case"XZY":this._x=f*u*h-l*d*v,this._y=l*d*h-f*u*v,this._z=l*u*v+f*d*h,this._w=l*u*h+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hh.copy(this).projectOnVector(e),this.sub(hh)}reflect(e){return this.sub(hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hh=new Z,yd=new Hn,In=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xo),Xa.subVectors(this.max,xo),mr.subVectors(e.a,xo),gr.subVectors(e.b,xo),vr.subVectors(e.c,xo),cs.subVectors(gr,mr),hs.subVectors(vr,gr),Rs.subVectors(mr,vr);let t=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Rs.z,Rs.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Rs.z,0,-Rs.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Rs.y,Rs.x,0];return!uh(t,mr,gr,vr,Xa)||(t=[1,0,0,0,1,0,0,0,1],!uh(t,mr,gr,vr,Xa))?!1:(qa.crossVectors(cs,hs),t=[qa.x,qa.y,qa.z],uh(t,mr,gr,vr,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ui=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Jn=new Z,Wa=new In,mr=new Z,gr=new Z,vr=new Z,cs=new Z,hs=new Z,Rs=new Z,xo=new Z,Xa=new Z,qa=new Z,Is=new Z;function uh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),c=e.dot(Is),l=t.dot(Is),u=n.dot(Is);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var dg=new In,_o=new Z,fh=new Z,mn=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_o,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(fh)),this.expandByPoint(_o.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fi=new Z,dh=new Z,Ya=new Z,us=new Z,ph=new Z,Za=new Z,mh=new Z,Bs=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dh.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),us.copy(this.origin).sub(dh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ya),a=us.dot(this.direction),c=-us.dot(Ya),l=us.lengthSq(),u=Math.abs(1-o*o),h,f,d,v;if(u>0)if(h=o*c-a,f=o*a-c,v=r*u,h>=0)if(f>=-v)if(f<=v){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-v?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=v?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dh).addScaledVector(Ya,f),d}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){ph.subVectors(t,e),Za.subVectors(n,e),mh.crossVectors(ph,Za);let o=this.direction.dot(mh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;us.subVectors(this.origin,e);let c=a*this.direction.dot(Za.crossVectors(us,Za));if(c<0)return null;let l=a*this.direction.dot(ph.cross(us));if(l<0||c+l>o)return null;let u=-a*us.dot(mh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,v,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,v,g,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,v,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),o=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,v=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+v*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=v+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,v=l*u,g=l*h;t[0]=f+g*a,t[4]=v*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-v,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,v=l*u,g=l*h;t[0]=f-g*a,t[4]=-o*h,t[8]=v+d*a,t[1]=d+v*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,v=a*u,g=a*h;t[0]=c*u,t[4]=v*l-d,t[8]=f*l+g,t[1]=c*h,t[5]=g*l+f,t[9]=d*l-v,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,v=a*c,g=a*l;t[0]=c*u,t[4]=g-f*h,t[8]=v*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+v,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*c,d=o*l,v=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-v,t[2]=v*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pg,e,mg)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),fs.crossVectors(n,Tn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),fs.crossVectors(n,Tn)),fs.normalize(),$a.crossVectors(Tn,fs),s[0]=fs.x,s[4]=$a.x,s[8]=Tn.x,s[1]=fs.y,s[5]=$a.y,s[9]=Tn.y,s[2]=fs.z,s[6]=$a.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],v=n[2],g=n[6],m=n[10],p=n[14],b=n[3],M=n[7],_=n[11],R=n[15],T=s[0],I=s[4],E=s[8],A=s[12],S=s[1],L=s[5],W=s[9],U=s[13],O=s[2],z=s[6],F=s[10],J=s[14],q=s[3],ee=s[7],K=s[11],Me=s[15];return r[0]=o*T+a*S+c*O+l*q,r[4]=o*I+a*L+c*z+l*ee,r[8]=o*E+a*W+c*F+l*K,r[12]=o*A+a*U+c*J+l*Me,r[1]=u*T+h*S+f*O+d*q,r[5]=u*I+h*L+f*z+d*ee,r[9]=u*E+h*W+f*F+d*K,r[13]=u*A+h*U+f*J+d*Me,r[2]=v*T+g*S+m*O+p*q,r[6]=v*I+g*L+m*z+p*ee,r[10]=v*E+g*W+m*F+p*K,r[14]=v*A+g*U+m*J+p*Me,r[3]=b*T+M*S+_*O+R*q,r[7]=b*I+M*L+_*z+R*ee,r[11]=b*E+M*W+_*F+R*K,r[15]=b*A+M*U+_*J+R*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],v=e[3],g=e[7],m=e[11],p=e[15];return v*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+g*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],v=e[12],g=e[13],m=e[14],p=e[15],b=h*m*l-g*f*l+g*c*d-a*m*d-h*c*p+a*f*p,M=v*f*l-u*m*l-v*c*d+o*m*d+u*c*p-o*f*p,_=u*g*l-v*h*l+v*a*d-o*g*d-u*a*p+o*h*p,R=v*h*c-u*g*c-v*a*f+o*g*f+u*a*m-o*h*m,T=t*b+n*M+s*_+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return e[0]=b*I,e[1]=(g*f*r-h*m*r-g*s*d+n*m*d+h*s*p-n*f*p)*I,e[2]=(a*m*r-g*c*r+g*s*l-n*m*l-a*s*p+n*c*p)*I,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*I,e[4]=M*I,e[5]=(u*m*r-v*f*r+v*s*d-t*m*d-u*s*p+t*f*p)*I,e[6]=(v*c*r-o*m*r-v*s*l+t*m*l+o*s*p-t*c*p)*I,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*I,e[8]=_*I,e[9]=(v*h*r-u*g*r-v*n*d+t*g*d+u*n*p-t*h*p)*I,e[10]=(o*g*r-v*a*r+v*n*l-t*g*l-o*n*p+t*a*p)*I,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*I,e[12]=R*I,e[13]=(u*g*s-v*h*s+v*n*f-t*g*f-u*n*m+t*h*m)*I,e[14]=(v*a*s-o*g*s-v*n*c+t*g*c+o*n*m-t*a*m)*I,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,v=r*h,g=o*u,m=o*h,p=a*h,b=c*l,M=c*u,_=c*h,R=n.x,T=n.y,I=n.z;return s[0]=(1-(g+p))*R,s[1]=(d+_)*R,s[2]=(v-M)*R,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(v+M)*I,s[9]=(m-b)*I,s[10]=(1-(f+g))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=yr.set(s[0],s[1],s[2]).length(),o=yr.set(s[4],s[5],s[6]).length(),a=yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);let l=1/r,u=1/o,h=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=yi){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),d,v;if(a===yi)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Io)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=yi){let c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(o-r),f=(t+e)*l,d=(n+s)*u,v,g;if(a===yi)v=(o+r)*h,g=-2*h;else if(a===Io)v=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yr=new Z,jn=new st,pg=new Z(0,0,0),mg=new Z(1,1,1),fs=new Z,$a=new Z,Tn=new Z,xd=new st,_d=new Hn,ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gg=0,Md=new Z,xr=new Hn,Oi=new st,Ka=new Z,Mo=new Z,vg=new Z,yg=new Hn,bd=new Z(1,0,0),Sd=new Z(0,1,0),wd=new Z(0,0,1),Ad={type:"added"},xg={type:"removed"},_r={type:"childadded",child:null},gh={type:"childremoved",child:null},Et=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new ii,n=new Hn,s=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new rt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Mo,Ka,this.up):Oi.lookAt(Ka,Mo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Oi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ad),_r.child=e,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xg),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ad),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,e,vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Et.DEFAULT_UP=new Z(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new Z,Bi=new Z,vh=new Z,ki=new Z,Mr=new Z,br=new Z,Td=new Z,yh=new Z,xh=new Z,_h=new Z,Mh=new gt,bh=new gt,Sh=new gt,ms=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),Bi.subVectors(n,t),vh.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Bi),c=Qn.dot(vh),l=Bi.dot(Bi),u=Bi.dot(vh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,v=(o*u-a*c)*f;return r.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(o,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Mh.setScalar(0),bh.setScalar(0),Sh.setScalar(0),Mh.fromBufferAttribute(e,t),bh.fromBufferAttribute(e,n),Sh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mh,r.x),o.addScaledVector(bh,r.y),o.addScaledVector(Sh,r.z),o}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Bi.subVectors(e,t),Qn.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),Qn.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,n),br.subVectors(r,n),yh.subVectors(e,n);let c=Mr.dot(yh),l=br.dot(yh);if(c<=0&&l<=0)return t.copy(n);xh.subVectors(e,s);let u=Mr.dot(xh),h=br.dot(xh);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Mr,o);_h.subVectors(e,r);let d=Mr.dot(_h),v=br.dot(_h);if(v>=0&&d<=v)return t.copy(r);let g=d*l-c*v;if(g<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(n).addScaledVector(br,a);let m=u*v-d*h;if(m<=0&&h-u>=0&&d-v>=0)return Td.subVectors(r,s),a=(h-u)/(h-u+(d-v)),t.copy(s).addScaledVector(Td,a);let p=1/(m+g+f);return o=g*p,a=f*p,t.copy(n).addScaledVector(Mr,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function wh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=cu(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wh(o,r,e+1/3),this.g=wh(o,r,e),this.b=wh(o,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=Hp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ut.fromWorkingColorSpace(on.copy(this),e),Math.round(ct(on.r*255,0,255))*65536+Math.round(ct(on.g*255,0,255))*256+Math.round(ct(on.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Lt){ut.fromWorkingColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(Ja);let n=Co(ds.h,Ja.h,t),s=Co(ds.s,Ja.s,t),r=Co(ds.l,Ja.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ke;Ke.NAMES=Hp;var _g=0,gn=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Wi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ml&&(n.blendSrc=this.blendSrc),this.blendDst!==gl&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},si=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hi=Mg();function Mg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function bg(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ct(i,-65504,65504),Hi.floatView[0]=i;let e=Hi.uint32View[0],t=e>>23&511;return Hi.baseTable[t]+((e&8388607)>>Hi.shiftTable[t])}function Sg(i){let e=i>>10;return Hi.uint32View[0]=Hi.mantissaTable[Hi.offsetTable[e]+(i&1023)]+Hi.exponentTable[e],Hi.floatView[0]}var Lr=class{static toHalfFloat(e){return bg(e)}static fromHalfFloat(e){return Sg(e)}},Ht=new Z,ja=new ot,wg=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vl&&(e.usage=this.usage),e}};var Do=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var No=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ag=0,Bn=new st,Ah=new Et,Sr=new Z,En=new In,bo=new In,jt=new Z,Nt=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?No:Do)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(En.min,bo.min),En.expandByPoint(jt),jt.addVectors(En.max,bo.max),En.expandByPoint(jt)):(En.expandByPoint(bo.min),En.expandByPoint(bo.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)jt.fromBufferAttribute(a,l),c&&(Sr.fromBufferAttribute(e,l),jt.add(Sr)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new Z,c[E]=new Z;let l=new Z,u=new Z,h=new Z,f=new ot,d=new ot,v=new ot,g=new Z,m=new Z;function p(E,A,S){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,A),v.fromBufferAttribute(r,S),u.sub(l),h.sub(l),d.sub(f),v.sub(f);let L=1/(d.x*v.y-v.x*d.y);isFinite(L)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(L),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(L),a[E].add(g),a[A].add(g),a[S].add(g),c[E].add(m),c[A].add(m),c[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,A=b.length;E<A;++E){let S=b[E],L=S.start,W=S.count;for(let U=L,O=L+W;U<O;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new Z,_=new Z,R=new Z,T=new Z;function I(E){R.fromBufferAttribute(s,E),T.copy(R);let A=a[E];M.copy(A),M.sub(R.multiplyScalar(R.dot(A))).normalize(),_.crossVectors(T,A);let L=_.dot(c[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,L)}for(let E=0,A=b.length;E<A;++E){let S=b[E],L=S.start,W=S.count;for(let U=L,O=L+W;U<O;U+=3)I(e.getX(U+0)),I(e.getX(U+1)),I(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,c=new Z,l=new Z,u=new Z,h=new Z;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,v=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let p=0;p<u;p++)f[v++]=l[d++]}return new Dt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=new st,Ps=new Bs,Qa=new mn,Cd=new Z,el=new Z,tl=new Z,nl=new Z,Th=new Z,il=new Z,Rd=new Z,sl=new Z,pt=class extends Et{constructor(e=new Nt,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){il.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Th.fromBufferAttribute(h,e),o?il.addScaledVector(Th,u):il.addScaledVector(Th.sub(t),u))}t.add(il)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(Qa.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Qa,Cd)===null||Ps.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Ed.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){let m=f[v],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,R=M;_<R;_+=3){let T=a.getX(_),I=a.getX(_+1),E=a.getX(_+2);s=rl(this,p,e,n,l,u,h,T,I,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=v,p=g;m<p;m+=3){let b=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=rl(this,o,e,n,l,u,h,b,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){let m=f[v],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,R=M;_<R;_+=3){let T=_,I=_+1,E=_+2;s=rl(this,p,e,n,l,u,h,T,I,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=v,p=g;m<p;m+=3){let b=m,M=m+1,_=m+2;s=rl(this,o,e,n,l,u,h,b,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Tg(i,e,t,n,s,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ni,a),c===null)return null;sl.copy(a),sl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(sl);return l<t.near||l>t.far?null:{distance:l,point:sl.clone(),object:i}}function rl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,el),i.getVertexPosition(c,tl),i.getVertexPosition(l,nl);let u=Tg(i,e,t,n,el,tl,nl,Rd);if(u){let h=new Z;ms.getBarycoord(Rd,el,tl,nl,h),s&&(u.uv=ms.getInterpolatedAttribute(s,a,c,l,h,new ot)),r&&(u.uv1=ms.getInterpolatedAttribute(r,a,c,l,h,new ot)),o&&(u.normal=ms.getInterpolatedAttribute(o,a,c,l,h,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new Z,materialIndex:0};ms.getNormal(el,tl,nl,f.normal),u.face=f,u.barycoord=h}return u}var Dr=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(h,2));function v(g,m,p,b,M,_,R,T,I,E,A){let S=_/I,L=R/E,W=_/2,U=R/2,O=T/2,z=I+1,F=E+1,J=0,q=0,ee=new Z;for(let K=0;K<F;K++){let Me=K*L-U;for(let ve=0;ve<z;ve++){let Ce=ve*S-W;ee[g]=Ce*b,ee[m]=Me*M,ee[p]=O,l.push(ee.x,ee.y,ee.z),ee[g]=0,ee[m]=0,ee[p]=T>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(ve/I),h.push(1-K/E),J+=1}}for(let K=0;K<E;K++)for(let Me=0;Me<I;Me++){let ve=f+Me+z*K,Ce=f+Me+z*(K+1),ne=f+(Me+1)+z*(K+1),ie=f+(Me+1)+z*K;c.push(ve,Ce,ie),c.push(Ce,ne,ie),q+=6}a.addGroup(d,q,A),d+=q,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Ys(i[t]);for(let s in n)e[s]=n[s]}return e}function Eg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Vp={clone:Ys,merge:cn},Cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cg,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=Eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ks=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ps=new Z,Id=new ot,Pd=new ot,Ft=class extends ks{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Id,Pd),t.subVectors(Pd,Id)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wr=-90,Ar=1,Ml=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(wr,Ar,e,t);s.layers=this.layers,this.add(s);let r=new Ft(wr,Ar,e,t);r.layers=this.layers,this.add(r);let o=new Ft(wr,Ar,e,t);o.layers=this.layers,this.add(o);let a=new Ft(wr,Ar,e,t);a.layers=this.layers,this.add(a);let c=new Ft(wr,Ar,e,t);c.layers=this.layers,this.add(c);let l=new Ft(wr,Ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Io)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Uo=class extends kt{constructor(e=[],t=Ws,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bl=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Uo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Dr(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ji});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===an&&(t.minFilter=Rt),new Ml(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Cn=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,v=.005;l.inputState.pinching&&f>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Vn=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new Z,Fr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ld=new Z,Dd=new gt,Nd=new gt,Pg=new Z,Ud=new st,ol=new Z,Eh=new mn,Fd=new st,Ch=new Bs,Fo=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dh,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingSphere.expandByPoint(ol)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eh.copy(this.boundingSphere),Eh.applyMatrix4(s),e.ray.intersectsSphere(Eh)!==!1&&(Fd.copy(s).invert(),Ch.copy(e.ray).applyMatrix4(Fd),!(this.boundingBox!==null&&Ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ch)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Dd.fromBufferAttribute(s.attributes.skinIndex,e),Nd.fromBufferAttribute(s.attributes.skinWeight,e),Ld.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Nd.getComponent(r);if(o!==0){let a=Dd.getComponent(r);Ud.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Pg.copy(Ld).applyMatrix4(Ud),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gn=class extends kt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=tn,u=tn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Od=new st,Lg=new st,Oo=class i{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Lg;Od.multiplyMatrices(a,t[r]),Od.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Gn(t,e,e,dn,ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Or),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},xi=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new st,Bd=new st,al=[],kd=new In,Dg=new st,So=new pt,wo=new mn,zs=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),kd.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),wo.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),e.ray.intersectsSphere(wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Bd.multiplyMatrices(n,Tr),So.matrixWorld=Bd,So.raycast(e,al);for(let o=0,a=al.length;o<a;o++){let c=al[o];c.instanceId=r,c.object=this,t.push(c)}al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gn(new Float32Array(s*this.count),s,this.count,qr,ln));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rh=new Z,Ng=new Z,Ug=new rt,vi=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rh.subVectors(n,t).cross(Ng.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Rh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ug.getNormalMatrix(e),s=this.coplanarPoint(Rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new mn,ll=new Z,Br=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],v=s[9],g=s[10],m=s[11],p=s[12],b=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-d,_-p).normalize(),n[1].setComponents(c+r,f+l,m+d,_+p).normalize(),n[2].setComponents(c+o,f+u,m+v,_+b).normalize(),n[3].setComponents(c-o,f-u,m-v,_-b).normalize(),n[4].setComponents(c-a,f-h,m-g,_-M).normalize(),t===yi)n[5].setComponents(c+a,f+h,m+g,_+M).normalize();else if(t===Io)n[5].setComponents(a,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){return Ls.center.set(0,0,0),Ls.radius=.7071067811865476,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ll.x=s.normal.x>0?e.max.x:e.min.x,ll.y=s.normal.y>0?e.max.y:e.min.y,ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kr=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sl=new Z,wl=new Z,zd=new st,Ao=new Bs,cl=new mn,Ih=new Z,Hd=new Z,Hs=class extends Et{constructor(e=new Nt,t=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Sl.fromBufferAttribute(t,s-1),wl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sl.distanceTo(wl);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,e.ray.intersectsSphere(cl)===!1)return;zd.copy(s).invert(),Ao.copy(e.ray).applyMatrix4(zd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let g=d,m=v-1;g<m;g+=l){let p=u.getX(g),b=u.getX(g+1),M=hl(this,e,Ao,c,p,b,g);M&&t.push(M)}if(this.isLineLoop){let g=u.getX(v-1),m=u.getX(d),p=hl(this,e,Ao,c,g,m,v-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let g=d,m=v-1;g<m;g+=l){let p=hl(this,e,Ao,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=hl(this,e,Ao,c,v-1,d,v-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Sl.fromBufferAttribute(a,s),wl.fromBufferAttribute(a,r),t.distanceSqToSegment(Sl,wl,Ih,Hd)>n)return;Ih.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ih);if(!(l<e.near||l>e.far))return{distance:l,point:Hd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Vd=new Z,Gd=new Z,Bo=class extends Hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vd.fromBufferAttribute(t,s),Gd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vd.distanceTo(Gd);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ko=class extends Hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},zr=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wd=new st,Bh=new Bs,ul=new mn,fl=new Z,zo=class extends Et{constructor(e=new Nt,t=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,e.ray.intersectsSphere(ul)===!1)return;Wd.copy(s).invert(),Bh.copy(e.ray).applyMatrix4(Wd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let v=f,g=d;v<g;v++){let m=l.getX(v);fl.fromBufferAttribute(h,m),Xd(fl,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let v=f,g=d;v<g;v++)fl.fromBufferAttribute(h,v),Xd(fl,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xd(i,e,t,n,s,r,o){let a=Bh.distanceSqToPoint(i);if(a<t){let c=new Z;Bh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ho=class extends kt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vo=class extends kt{constructor(e,t,n=xs,s,r,o,a=tn,c=tn,l,u=Rr){if(u!==Rr&&u!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Go=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],v=0,g=[],m=n/2,p=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function b(){let _=new Z,R=new Z,T=0,I=(t-e)/n;for(let E=0;E<=r;E++){let A=[],S=E/r,L=S*(t-e)+e;for(let W=0;W<=s;W++){let U=W/s,O=U*c+a,z=Math.sin(O),F=Math.cos(O);R.x=L*z,R.y=-S*n+m,R.z=L*F,h.push(R.x,R.y,R.z),_.set(z,I,F).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-S),A.push(v++)}g.push(A)}for(let E=0;E<s;E++)for(let A=0;A<r;A++){let S=g[A][E],L=g[A+1][E],W=g[A+1][E+1],U=g[A][E+1];(e>0||A!==0)&&(u.push(S,L,U),T+=3),(t>0||A!==r-1)&&(u.push(L,W,U),T+=3)}l.addGroup(p,T,0),p+=T}function M(_){let R=v,T=new ot,I=new Z,E=0,A=_===!0?e:t,S=_===!0?1:-1;for(let W=1;W<=s;W++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),v++;let L=v;for(let W=0;W<=s;W++){let O=W/s*c+a,z=Math.cos(O),F=Math.sin(O);I.x=A*F,I.y=m*S,I.z=A*z,h.push(I.x,I.y,I.z),f.push(0,S,0),T.x=z*.5+.5,T.y=F*.5*S+.5,d.push(T.x,T.y),v++}for(let W=0;W<s;W++){let U=R+W,O=L+W;_===!0?u.push(O,O+1,U):u.push(O+1,O,U),E+=3}l.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fn=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],v=[],g=[],m=[];for(let p=0;p<u;p++){let b=p*f-o;for(let M=0;M<l;M++){let _=M*h-r;v.push(_,-b,0),g.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let M=b+l*p,_=b+l*(p+1),R=b+1+l*(p+1),T=b+1+l*p;d.push(M,_,T),d.push(_,R,T)}this.setIndex(d),this.setAttribute("position",new wt(v,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wo=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new Z,f=new Z,d=[],v=[],g=[],m=[];for(let p=0;p<=n;p++){let b=[],M=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){let T=R/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+M*a),v.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),m.push(T+_,1-M),b.push(l++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let M=u[p][b+1],_=u[p][b],R=u[p+1][b],T=u[p+1][b+1];(p!==0||o>0)&&d.push(M,_,T),(p!==n-1||c<Math.PI)&&d.push(_,R,T)}this.setIndex(d),this.setAttribute("position",new wt(v,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ri=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Al=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tl=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Og(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function qd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Gp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},El=class extends qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=e,a=2*t-n;break;case Fh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Uh:o=e,c=2*n-t;break;case Fh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(s-t),g=v*v,m=g*v,p=-f*m+2*f*g-f*v,b=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*v+1,M=(-1-d)*m+(1.5+d)*g+.5*v,_=d*m-d*g;for(let R=0;R!==a;++R)r[R]=p*o[u+R]+b*o[l+R]+M*o[c+R]+_*o[h+R];return r}},Cl=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Rl=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dl(t,this.TimeBufferType),this.values=dl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dl(e.times,Array),values:dl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new El(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case Fs:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Fg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let v=0;v!==n;++v){let g=t[h+v];if(g!==t[f+v]||g!==t[d+v]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Fs;var Yi=class extends yn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Us;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="color";var _i=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};_i.prototype.ValueTypeName="number";var Il=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Hn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Mi=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};Mi.prototype.ValueTypeName="quaternion";Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends yn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Us;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};bi.prototype.ValueTypeName="vector";var qo=class{constructor(e="",t=-1,n=[],s=Tp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ti(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(kg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Og(c);c=qd(c,1,u),l=qd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new _i(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,v,g){if(d.length!==0){let m=[],p=[];Gp(d,m,p,v),m.length!==0&&g.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},v;for(v=0;v<f.length;v++)if(f[v].morphTargets)for(let g=0;g<f[v].morphTargets.length;g++)d[f[v].morphTargets[g]]=-1;for(let g in d){let m=[],p=[];for(let b=0;b!==f[v].morphTargets.length;++b){let M=f[v];m.push(M.time),p.push(M.morphTarget===g?1:0)}s.push(new _i(".morphTargetInfluence["+g+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(bi,d+".position",f,"pos",s),n(Mi,d+".quaternion",f,"rot",s),n(bi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Bg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return bi;case"color":return Xo;case"quaternion":return Mi;case"bool":case"boolean":return Yi;case"string":return Zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function kg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Bg(i.type);if(i.times===void 0){let t=[],n=[];Gp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Pl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],v=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null}}},Wp=new Pl,oi=class{constructor(e){this.manager=e!==void 0?e:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},kh=class extends Error{constructor(e,t){super(e),this.response=t}},Vs=class extends oi{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Vi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:s});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=zi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,v=d!==0,g=0,m=new ReadableStream({start(p){b();function b(){h.read().then(({done:M,value:_})=>{if(M)p.close();else{g+=_.byteLength;let R=new ProgressEvent("progress",{lengthComputable:v,loaded:g,total:d});for(let T=0,I=u.length;T<I;T++){let E=u[T];E.onProgress&&E.onProgress(R)}p.enqueue(_),b()}},M=>{p.error(M)})}}});return new Response(m)}else throw new kh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(v=>d.decode(v))}}}).then(l=>{Vi.add(e,l);let u=zi[e];delete zi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=zi[e];if(u===void 0)throw this.manager.itemError(e),l;delete zi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ll=class extends oi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ir("img");function c(){u(),Vi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Yo=class extends oi{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new Gn,a=new Vs(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(u){if(s!==void 0)s(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:kn,o.wrapT=l.wrapT!==void 0?l.wrapT:kn,o.magFilter=l.magFilter!==void 0?l.magFilter:Rt,o.minFilter=l.minFilter!==void 0?l.minFilter:Rt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=an),l.mipmapCount===1&&(o.minFilter=Rt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}},Zo=class extends oi{constructor(e){super(e)}load(e,t,n,s){let r=new kt,o=new Ll(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Gs=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$o=class extends Gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ph=new st,Yd=new Z,Zd=new Z,Ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),Ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zh=class extends Ko{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Os*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Jo=class extends Gs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},$d=new st,To=new Z,Lh=new Z,Hh=class extends Ko{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),To.setFromMatrixPosition(e.matrixWorld),n.position.copy(To),Lh.copy(n.position),Lh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Lh),n.updateMatrixWorld(),s.makeTranslation(-To.x,-To.y,-To.z),$d.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d)}},jo=class extends Gs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$i=class extends ks{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vh=class extends Ko{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Vh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Qo=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ea=class extends oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Vi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Vi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Vi.add(e,c),r.manager.itemStart(e)}};var Dl=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var fu="\\[\\]\\.:\\/",zg=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",Hg="[^"+fu.replace("\\.","")+"]",Vg=/((?:WC+[\/:])*)/.source.replace("WC",du),Gg=/(WCOD+)?/.source.replace("WCOD",Hg),Wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),Xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),qg=new RegExp("^"+Vg+Gg+Wg+Xg+"$"),Yg=["material","materials","bones","map"],Gh=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zg,"")}static parseTrackName(e){let t=qg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Gh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sb=new Float32Array(1);function pu(i,e,t,n){let s=Zg(n);switch(t){case Qh:return i*e;case tu:return i*e;case nu:return i*e*2;case qr:return i*e/s.components*s.byteLength;case Zl:return i*e/s.components*s.byteLength;case iu:return i*e*2/s.components*s.byteLength;case $l:return i*e*2/s.components*s.byteLength;case eu:return i*e*3/s.components*s.byteLength;case dn:return i*e*4/s.components*s.byteLength;case Kl:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:case ec:return Math.max(i,16)*Math.max(e,8)/4;case Jl:case Ql:return Math.max(i,8)*Math.max(e,8)/2;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oa:case yc:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case su:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zg(i){switch(i){case wi:case Kh:return{byteLength:1,components:1};case Gr:case Jh:case xn:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case xs:case Xl:case ln:return{byteLength:4,components:1};case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $g(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<h.length;d++){let v=h[f],g=h[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,v=h.length;d<v;d++){let g=h[d];i.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_v=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Mv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Iv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Zv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$v=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ry=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ly=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,py=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,by=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ny=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Uy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ky=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,nx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ix=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,px=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_x=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ax=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ex=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:Kg,alphahash_pars_fragment:Jg,alphamap_fragment:jg,alphamap_pars_fragment:Qg,alphatest_fragment:ev,alphatest_pars_fragment:tv,aomap_fragment:nv,aomap_pars_fragment:iv,batching_pars_vertex:sv,batching_vertex:rv,begin_vertex:ov,beginnormal_vertex:av,bsdfs:lv,iridescence_fragment:cv,bumpmap_pars_fragment:hv,clipping_planes_fragment:uv,clipping_planes_pars_fragment:fv,clipping_planes_pars_vertex:dv,clipping_planes_vertex:pv,color_fragment:mv,color_pars_fragment:gv,color_pars_vertex:vv,color_vertex:yv,common:xv,cube_uv_reflection_fragment:_v,defaultnormal_vertex:Mv,displacementmap_pars_vertex:bv,displacementmap_vertex:Sv,emissivemap_fragment:wv,emissivemap_pars_fragment:Av,colorspace_fragment:Tv,colorspace_pars_fragment:Ev,envmap_fragment:Cv,envmap_common_pars_fragment:Rv,envmap_pars_fragment:Iv,envmap_pars_vertex:Pv,envmap_physical_pars_fragment:Vv,envmap_vertex:Lv,fog_vertex:Dv,fog_pars_vertex:Nv,fog_fragment:Uv,fog_pars_fragment:Fv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Bv,lights_lambert_fragment:kv,lights_lambert_pars_fragment:zv,lights_pars_begin:Hv,lights_toon_fragment:Gv,lights_toon_pars_fragment:Wv,lights_phong_fragment:Xv,lights_phong_pars_fragment:qv,lights_physical_fragment:Yv,lights_physical_pars_fragment:Zv,lights_fragment_begin:$v,lights_fragment_maps:Kv,lights_fragment_end:Jv,logdepthbuf_fragment:jv,logdepthbuf_pars_fragment:Qv,logdepthbuf_pars_vertex:ey,logdepthbuf_vertex:ty,map_fragment:ny,map_pars_fragment:iy,map_particle_fragment:sy,map_particle_pars_fragment:ry,metalnessmap_fragment:oy,metalnessmap_pars_fragment:ay,morphinstance_vertex:ly,morphcolor_vertex:cy,morphnormal_vertex:hy,morphtarget_pars_vertex:uy,morphtarget_vertex:fy,normal_fragment_begin:dy,normal_fragment_maps:py,normal_pars_fragment:my,normal_pars_vertex:gy,normal_vertex:vy,normalmap_pars_fragment:yy,clearcoat_normal_fragment_begin:xy,clearcoat_normal_fragment_maps:_y,clearcoat_pars_fragment:My,iridescence_pars_fragment:by,opaque_fragment:Sy,packing:wy,premultiplied_alpha_fragment:Ay,project_vertex:Ty,dithering_fragment:Ey,dithering_pars_fragment:Cy,roughnessmap_fragment:Ry,roughnessmap_pars_fragment:Iy,shadowmap_pars_fragment:Py,shadowmap_pars_vertex:Ly,shadowmap_vertex:Dy,shadowmask_pars_fragment:Ny,skinbase_vertex:Uy,skinning_pars_vertex:Fy,skinning_vertex:Oy,skinnormal_vertex:By,specularmap_fragment:ky,specularmap_pars_fragment:zy,tonemapping_fragment:Hy,tonemapping_pars_fragment:Vy,transmission_fragment:Gy,transmission_pars_fragment:Wy,uv_pars_fragment:Xy,uv_pars_vertex:qy,uv_vertex:Yy,worldpos_vertex:Zy,background_vert:$y,background_frag:Ky,backgroundCube_vert:Jy,backgroundCube_frag:jy,cube_vert:Qy,cube_frag:ex,depth_vert:tx,depth_frag:nx,distanceRGBA_vert:ix,distanceRGBA_frag:sx,equirect_vert:rx,equirect_frag:ox,linedashed_vert:ax,linedashed_frag:lx,meshbasic_vert:cx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:fx,meshmatcap_vert:dx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:vx,meshphong_frag:yx,meshphysical_vert:xx,meshphysical_frag:_x,meshtoon_vert:Mx,meshtoon_frag:bx,points_vert:Sx,points_frag:wx,shadow_vert:Ax,shadow_frag:Tx,sprite_vert:Ex,sprite_frag:Cx},Ie={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ai={basic:{uniforms:cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:cn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:cn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:cn([Ie.points,Ie.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:cn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:cn([Ie.common,Ie.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:cn([Ie.sprite,Ie.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:cn([Ie.common,Ie.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:cn([Ie.lights,Ie.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Ai.physical={uniforms:cn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Sc={r:0,b:0,g:0},Zs=new ii,Rx=new st;function Ix(i,e,t,n,s,r,o){let a=new Ke(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function v(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function g(M){let _=!1,R=v(M);R===null?p(a,c):R&&R.isColor&&(p(R,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){let R=v(_);R&&(R.isCubeTexture||R.mapping===ta)?(u===void 0&&(u=new pt(new Dr(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:Ys(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Zs.copy(_.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(Zs)),u.material.toneMapped=ut.getTransfer(R.colorSpace)!==Mt,(h!==R||f!==R.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=R,f=R.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new pt(new fn(2,2),new It({name:"BackgroundMaterial",uniforms:Ys(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ut.getTransfer(R.colorSpace)!==Mt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||f!==R.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=R,f=R.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(Sc,uu(i)),n.buffers.color.setClear(Sc.r,Sc.g,Sc.b,_,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:g,addToRenderList:m,dispose:b}}function Px(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,L,W,U,O){let z=!1,F=h(U,W,L);r!==F&&(r=F,l(r.object)),z=d(S,U,W,O),z&&v(S,U,W,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(S,L,W,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,L,W){let U=W.wireframe===!0,O=n[S.id];O===void 0&&(O={},n[S.id]=O);let z=O[L.id];z===void 0&&(z={},O[L.id]=z);let F=z[U];return F===void 0&&(F=f(c()),z[U]=F),F}function f(S){let L=[],W=[],U=[];for(let O=0;O<t;O++)L[O]=0,W[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:W,attributeDivisors:U,object:S,attributes:{},index:null}}function d(S,L,W,U){let O=r.attributes,z=L.attributes,F=0,J=W.getAttributes();for(let q in J)if(J[q].location>=0){let K=O[q],Me=z[q];if(Me===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Me=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Me=S.instanceColor)),K===void 0||K.attribute!==Me||Me&&K.data!==Me.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function v(S,L,W,U){let O={},z=L.attributes,F=0,J=W.getAttributes();for(let q in J)if(J[q].location>=0){let K=z[q];K===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(K=S.instanceColor));let Me={};Me.attribute=K,K&&K.data&&(Me.data=K.data),O[q]=Me,F++}r.attributes=O,r.attributesNum=F,r.index=U}function g(){let S=r.newAttributes;for(let L=0,W=S.length;L<W;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){let W=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;W[S]=1,U[S]===0&&(i.enableVertexAttribArray(S),U[S]=1),O[S]!==L&&(i.vertexAttribDivisor(S,L),O[S]=L)}function b(){let S=r.newAttributes,L=r.enabledAttributes;for(let W=0,U=L.length;W<U;W++)L[W]!==S[W]&&(i.disableVertexAttribArray(W),L[W]=0)}function M(S,L,W,U,O,z,F){F===!0?i.vertexAttribIPointer(S,L,W,O,z):i.vertexAttribPointer(S,L,W,U,O,z)}function _(S,L,W,U){g();let O=U.attributes,z=W.getAttributes(),F=L.defaultAttributeValues;for(let J in z){let q=z[J];if(q.location>=0){let ee=O[J];if(ee===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor)),ee!==void 0){let K=ee.normalized,Me=ee.itemSize,ve=e.get(ee);if(ve===void 0)continue;let Ce=ve.buffer,ne=ve.type,ie=ve.bytesPerElement,ue=ne===i.INT||ne===i.UNSIGNED_INT||ee.gpuType===Xl;if(ee.isInterleavedBufferAttribute){let he=ee.data,be=he.stride,Ae=ee.offset;if(he.isInstancedInterleavedBuffer){for(let ge=0;ge<q.locationSize;ge++)p(q.location+ge,he.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ge=0;ge<q.locationSize;ge++)m(q.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let ge=0;ge<q.locationSize;ge++)M(q.location+ge,Me/q.locationSize,ne,K,be*ie,(Ae+Me/q.locationSize*ge)*ie,ue)}else{if(ee.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)p(q.location+he,ee.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let he=0;he<q.locationSize;he++)m(q.location+he);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let he=0;he<q.locationSize;he++)M(q.location+he,Me/q.locationSize,ne,K,Me*ie,Me/q.locationSize*he*ie,ue)}}else if(F!==void 0){let K=F[J];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(q.location,K);break;case 3:i.vertexAttrib3fv(q.location,K);break;case 4:i.vertexAttrib4fv(q.location,K);break;default:i.vertexAttrib1fv(q.location,K)}}}}b()}function R(){E();for(let S in n){let L=n[S];for(let W in L){let U=L[W];for(let O in U)u(U[O].object),delete U[O];delete L[W]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let W in L){let U=L[W];for(let O in U)u(U[O].object),delete U[O];delete L[W]}delete n[S.id]}function I(S){for(let L in n){let W=n[L];if(W[S.id]===void 0)continue;let U=W[S.id];for(let O in U)u(U[O].object),delete U[O];delete W[S.id]}}function E(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function Lx(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let v=0;v<h;v++)d+=u[v];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)o(l[v],u[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let v=0;for(let g=0;g<h;g++)v+=u[g]*f[g];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==dn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let E=I===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==wi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ln&&!E)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=v>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:R,maxSamples:T}}function Nx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vi,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let v=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||v===null||v.length===0||r&&!m)r?u(null):l();else{let b=r?0:n,M=b*4,_=p.clippingState||null;c.value=_,_=u(v,f,M,d);for(let R=0;R!==M;++R)_[R]=t[R];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,v){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=c.value,v!==!0||m===null){let p=d+g*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==g;++M,_+=4)o.copy(h[M]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Ux(i){let e=new WeakMap;function t(o,a){return a===Hr?o.mapping=Ws:a===Gl&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hr||a===Gl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new bl(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var $r=4,Xp=[.125,.215,.35,.446,.526,.582],Js=20,mu=new $i,qp=new Ke,gu=null,vu=0,yu=0,xu=!1,Ks=(1+Math.sqrt(5))/2,Zr=1/Ks,Yp=[new Z(-Ks,Zr,0),new Z(Ks,Zr,0),new Z(-Zr,0,Ks),new Z(Zr,0,Ks),new Z(0,Ks,-Zr),new Z(0,Ks,Zr),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Fx=new Z,Tc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Fx}=r;gu=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),xu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gu,vu,yu),this._renderer.xr.enabled=xu,e.scissorTest=!1,wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gu=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),xu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:xn,format:dn,colorSpace:Ot,depthBuffer:!1},s=Zp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ox(r)),this._blurMaterial=Bx(r,e,t)}return s}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,mu)}_sceneToCubeUV(e,t,n,s,r){let c=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(qp),h.toneMapping=ji,h.autoClear=!1;let v=new si({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new pt(new Dr,v),m=!1,p=e.background;p?p.isColor&&(v.color.copy(p),e.background=null,m=!0):(v.color.copy(qp),m=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):M===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let _=this._cubeSize;wc(s,M*_,b>2?_:0,_,_),h.setRenderTarget(s),m&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ws||e.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$p());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;wc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,mu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yp[(s-r-1)%Yp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new pt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Js-1),g=r/v,m=isFinite(r)?1+Math.floor(u*g):Js;m>Js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Js}`);let p=[],b=0;for(let I=0;I<Js;++I){let E=I/g,A=Math.exp(-E*E/2);p.push(A),I===0?b+=A:I<m&&(b+=2*A)}for(let I=0;I<p.length;I++)p[I]=p[I]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=v,f.mipInt.value=M-n;let _=this._sizeLods[s],R=3*_*(s>M-$r?s-M+$r:0),T=4*(this._cubeSize-_);wc(t,R,T,3*_,2*_),c.setRenderTarget(t),c.render(h,mu)}};function Ox(i){let e=[],t=[],n=[],s=i,r=i-$r+1+Xp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-$r?c=Xp[o-i+$r-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,v=6,g=3,m=2,p=1,b=new Float32Array(g*v*d),M=new Float32Array(m*v*d),_=new Float32Array(p*v*d);for(let T=0;T<d;T++){let I=T%3*2/3-1,E=T>2?0:-1,A=[I,E,0,I+2/3,E,0,I+2/3,E+1,0,I,E,0,I+2/3,E+1,0,I,E+1,0];b.set(A,g*v*T),M.set(f,m*v*T);let S=[T,T,T,T,T,T];_.set(S,p*v*T)}let R=new Nt;R.setAttribute("position",new Dt(b,g)),R.setAttribute("uv",new Dt(M,m)),R.setAttribute("faceIndex",new Dt(_,p)),e.push(R),s>$r&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zp(i,e,t){let n=new Rn(i,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Bx(i,e,t){let n=new Float32Array(Js),s=new Z(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function $p(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Kp(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Ru(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function kx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Hr||c===Gl,u=c===Ws||c===Xs;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Tc(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Tc(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ca("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hx(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,v=h.attributes.position,g=0;if(d!==null){let b=d.array;g=d.version;for(let M=0,_=b.length;M<_;M+=3){let R=b[M+0],T=b[M+1],I=b[M+2];f.push(R,T,T,I,I,R)}}else if(v!==void 0){let b=v.array;g=v.version;for(let M=0,_=b.length/3-1;M<_;M+=3){let R=M+0,T=M+1,I=M+2;f.push(R,T,T,I,I,R)}}else return;let m=new(hu(f)?No:Do)(f,1);m.version=g;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Vx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,f*o,v),t.update(d,n,v))}function u(f,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,v);let m=0;for(let p=0;p<v;p++)m+=d[p];t.update(m,n,1)}function h(f,d,v,g){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,v);let p=0;for(let b=0;b<v;b++)p+=d[b]*g[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Wx(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let A=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let _=a.attributes.position.count*M,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*R*4*h),I=new Po(T,_,R,h);I.type=ln,I.needsUpdate=!0;let E=M*4;for(let S=0;S<h;S++){let L=m[S],W=p[S],U=b[S],O=_*R*4*S;for(let z=0;z<L.count;z++){let F=z*E;d===!0&&(s.fromBufferAttribute(L,z),T[O+F+0]=s.x,T[O+F+1]=s.y,T[O+F+2]=s.z,T[O+F+3]=0),v===!0&&(s.fromBufferAttribute(W,z),T[O+F+4]=s.x,T[O+F+5]=s.y,T[O+F+6]=s.z,T[O+F+7]=0),g===!0&&(s.fromBufferAttribute(U,z),T[O+F+8]=s.x,T[O+F+9]=s.y,T[O+F+10]=s.z,T[O+F+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:I,size:new ot(_,R)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let v=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Xx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var mm=new kt,Jp=new Vo(1,1),gm=new Po,vm=new _l,ym=new Uo,jp=[],Qp=[],em=new Float32Array(16),tm=new Float32Array(9),nm=new Float32Array(4);function Jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=jp[s];if(r===void 0&&(r=new Float32Array(s),jp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cc(i,e){let t=Qp[e];t===void 0&&(t=new Int32Array(e),Qp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;nm.set(n),i.uniformMatrix2fv(this.addr,!1,nm),Yt(t,n)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;tm.set(n),i.uniformMatrix3fv(this.addr,!1,tm),Yt(t,n)}}function jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;em.set(n),i.uniformMatrix4fv(this.addr,!1,em),Yt(t,n)}}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function t1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function i1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function a1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jp.compareFunction=au,r=Jp):r=mm,t.setTexture2D(e||r,s)}function l1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vm,s)}function c1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ym,s)}function h1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gm,s)}function u1(i){switch(i){case 5126:return qx;case 35664:return Yx;case 35665:return Zx;case 35666:return $x;case 35674:return Kx;case 35675:return Jx;case 35676:return jx;case 5124:case 35670:return Qx;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}function f1(i,e){i.uniform1fv(this.addr,e)}function d1(i,e){let t=Jr(e,this.size,2);i.uniform2fv(this.addr,t)}function p1(i,e){let t=Jr(e,this.size,3);i.uniform3fv(this.addr,t)}function m1(i,e){let t=Jr(e,this.size,4);i.uniform4fv(this.addr,t)}function g1(i,e){let t=Jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function v1(i,e){let t=Jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function y1(i,e){let t=Jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x1(i,e){i.uniform1iv(this.addr,e)}function _1(i,e){i.uniform2iv(this.addr,e)}function M1(i,e){i.uniform3iv(this.addr,e)}function b1(i,e){i.uniform4iv(this.addr,e)}function S1(i,e){i.uniform1uiv(this.addr,e)}function w1(i,e){i.uniform2uiv(this.addr,e)}function A1(i,e){i.uniform3uiv(this.addr,e)}function T1(i,e){i.uniform4uiv(this.addr,e)}function E1(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||mm,r[o])}function C1(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vm,r[o])}function R1(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ym,r[o])}function I1(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gm,r[o])}function P1(i){switch(i){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return v1;case 35676:return y1;case 5124:case 35670:return x1;case 35667:case 35671:return _1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return w1;case 36295:return A1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return I1}}var Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u1(t.type)}},bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P1(t.type)}},Su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},_u=/(\w+)(\])?(\[|\.)?/g;function im(i,e){i.seq.push(e),i.map[e.id]=e}function L1(i,e,t){let n=i.name,s=n.length;for(_u.lastIndex=0;;){let r=_u.exec(n),o=_u.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){im(t,l===void 0?new Mu(a,i,e):new bu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Su(a),im(t,h)),t=h}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);L1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function sm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var D1=37297,N1=0;function U1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rm=new rt;function F1(i){ut._getMatrix(rm,ut.workingColorSpace,i);let e=`mat3( ${rm.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Ro:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function om(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+U1(i.getShaderSource(e),o)}else return s}function O1(i,e){let t=F1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function B1(i,e){let t;switch(e){case yp:t="Linear";break;case xp:t="Reinhard";break;case _p:t="Cineon";break;case Mp:t="ACESFilmic";break;case Sp:t="AgX";break;case wp:t="Neutral";break;case bp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new Z;function k1(){ut.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function H1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ha(i){return i!==""}function am(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(i){return i.replace(G1,X1)}var W1=new Map;function X1(i,e){let t=at[e];if(t===void 0){let n=W1.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wu(t)}var q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(i){return i.replace(q1,Y1)}function Y1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Z1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ul?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function $1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ws:case Xs:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function K1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xs:e="ENVMAP_MODE_REFRACTION";break}return e}function J1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zh:e="ENVMAP_BLENDING_MULTIPLY";break;case gp:e="ENVMAP_BLENDING_MIX";break;case vp:e="ENVMAP_BLENDING_ADD";break}return e}function j1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Q1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Z1(t),l=$1(t),u=K1(t),h=J1(t),f=j1(t),d=z1(t),v=H1(r),g=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ha).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ha).join(`
`),p.length>0&&(p+=`
`)):(m=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),p=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?at.tonemapping_pars_fragment:"",t.toneMapping!==ji?B1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,O1("linearToOutputTexel",t.outputColorSpace),k1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),o=wu(o),o=am(o,t),o=lm(o,t),a=wu(a),a=am(a,t),a=lm(a,t),o=cm(o),a=cm(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+o,_=b+p+a,R=sm(s,s.VERTEX_SHADER,M),T=sm(s,s.FRAGMENT_SHADER,_);s.attachShader(g,R),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function I(L){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(R).trim(),O=s.getShaderInfoLog(T).trim(),z=!0,F=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,R,T);else{let J=om(s,R,"vertex"),q=om(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+J+`
`+q)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(U===""||O==="")&&(F=!1);F&&(L.diagnostics={runnable:z,programLog:W,vertexShader:{log:U,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(R),s.deleteShader(T),E=new Kr(s,g),A=V1(s,g)}let E;this.getUniforms=function(){return E===void 0&&I(this),E};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,D1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=T,this}var e_=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tu(e),t.set(e,n)),n}},Tu=class{constructor(e){this.id=e_++,this.code=e,this.usedTimes=0}};function t_(i,e,t,n,s,r,o){let a=new Lo,c=new Au,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,S,L,W,U){let O=W.fog,z=U.geometry,F=A.isMeshStandardMaterial?W.environment:null,J=(A.isMeshStandardMaterial?t:e).get(A.envMap||F),q=J&&J.mapping===ta?J.image.height:null,ee=v[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let K=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Me=K!==void 0?K.length:0,ve=0;z.morphAttributes.position!==void 0&&(ve=1),z.morphAttributes.normal!==void 0&&(ve=2),z.morphAttributes.color!==void 0&&(ve=3);let Ce,ne,ie,ue;if(ee){let vt=Ai[ee];Ce=vt.vertexShader,ne=vt.fragmentShader}else Ce=A.vertexShader,ne=A.fragmentShader,c.update(A),ie=c.getVertexShaderID(A),ue=c.getFragmentShaderID(A);let he=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ae=U.isInstancedMesh===!0,ge=U.isBatchedMesh===!0,_e=!!A.map,ye=!!A.matcap,Ee=!!J,k=!!A.aoMap,dt=!!A.lightMap,Ne=!!A.bumpMap,Ge=!!A.normalMap,Te=!!A.displacementMap,Qe=!!A.emissiveMap,Q=!!A.metalnessMap,C=!!A.roughnessMap,w=A.anisotropy>0,G=A.clearcoat>0,se=A.dispersion>0,le=A.iridescence>0,ce=A.sheen>0,ze=A.transmission>0,Re=w&&!!A.anisotropyMap,Le=G&&!!A.clearcoatMap,lt=G&&!!A.clearcoatNormalMap,Se=G&&!!A.clearcoatRoughnessMap,Be=le&&!!A.iridescenceMap,We=le&&!!A.iridescenceThicknessMap,Xe=ce&&!!A.sheenColorMap,Oe=ce&&!!A.sheenRoughnessMap,et=!!A.specularMap,$e=!!A.specularColorMap,tt=!!A.specularIntensityMap,$=ze&&!!A.transmissionMap,re=ze&&!!A.thicknessMap,ae=!!A.gradientMap,pe=!!A.alphaMap,De=A.alphaTest>0,Pe=!!A.alphaHash,nt=!!A.extensions,Pt=ji;A.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Pt=i.toneMapping);let Kt={shaderID:ee,shaderType:A.type,shaderName:A.name,vertexShader:Ce,fragmentShader:ne,defines:A.defines,customVertexShaderID:ie,customFragmentShaderID:ue,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:ge,batchingColor:ge&&U._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&U.instanceColor!==null,instancingMorph:Ae&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ot,alphaToCoverage:!!A.alphaToCoverage,map:_e,matcap:ye,envMap:Ee,envMapMode:Ee&&J.mapping,envMapCubeUVHeight:q,aoMap:k,lightMap:dt,bumpMap:Ne,normalMap:Ge,displacementMap:f&&Te,emissiveMap:Qe,normalMapObjectSpace:Ge&&A.normalMapType===Rp,normalMapTangentSpace:Ge&&A.normalMapType===ou,metalnessMap:Q,roughnessMap:C,anisotropy:w,anisotropyMap:Re,clearcoat:G,clearcoatMap:Le,clearcoatNormalMap:lt,clearcoatRoughnessMap:Se,dispersion:se,iridescence:le,iridescenceMap:Be,iridescenceThicknessMap:We,sheen:ce,sheenColorMap:Xe,sheenRoughnessMap:Oe,specularMap:et,specularColorMap:$e,specularIntensityMap:tt,transmission:ze,transmissionMap:$,thicknessMap:re,gradientMap:ae,opaque:A.transparent===!1&&A.blending===Wi&&A.alphaToCoverage===!1,alphaMap:pe,alphaTest:De,alphaHash:Pe,combine:A.combine,mapUv:_e&&g(A.map.channel),aoMapUv:k&&g(A.aoMap.channel),lightMapUv:dt&&g(A.lightMap.channel),bumpMapUv:Ne&&g(A.bumpMap.channel),normalMapUv:Ge&&g(A.normalMap.channel),displacementMapUv:Te&&g(A.displacementMap.channel),emissiveMapUv:Qe&&g(A.emissiveMap.channel),metalnessMapUv:Q&&g(A.metalnessMap.channel),roughnessMapUv:C&&g(A.roughnessMap.channel),anisotropyMapUv:Re&&g(A.anisotropyMap.channel),clearcoatMapUv:Le&&g(A.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&g(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&g(A.iridescenceMap.channel),iridescenceThicknessMapUv:We&&g(A.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&g(A.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&g(A.sheenRoughnessMap.channel),specularMapUv:et&&g(A.specularMap.channel),specularColorMapUv:$e&&g(A.specularColorMap.channel),specularIntensityMapUv:tt&&g(A.specularIntensityMap.channel),transmissionMapUv:$&&g(A.transmissionMap.channel),thicknessMapUv:re&&g(A.thicknessMap.channel),alphaMapUv:pe&&g(A.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ge||w),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(_e||pe),fog:!!O,useFog:A.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:be,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:ve,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:_e&&A.map.isVideoTexture===!0&&ut.getTransfer(A.map.colorSpace)===Mt,decodeVideoTextureEmissive:Qe&&A.emissiveMap.isVideoTexture===!0&&ut.getTransfer(A.emissiveMap.colorSpace)===Mt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Xt,flipSided:A.side===nn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:nt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&A.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function p(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let L in A.defines)S.push(L),S.push(A.defines[L]);return A.isRawShaderMaterial===!1&&(b(S,A),M(S,A),S.push(i.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function b(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function M(A,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),A.push(a.mask)}function _(A){let S=v[A.type],L;if(S){let W=Ai[S];L=Vp.clone(W.uniforms)}else L=A.uniforms;return L}function R(A,S){let L;for(let W=0,U=u.length;W<U;W++){let O=u[W];if(O.cacheKey===S){L=O,++L.usedTimes;break}}return L===void 0&&(L=new Q1(i,S,A,r),u.push(L)),L}function T(A){if(--A.usedTimes===0){let S=u.indexOf(A);u[S]=u[u.length-1],u.pop(),A.destroy()}}function I(A){c.remove(A)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:T,releaseShaderCache:I,programs:u,dispose:E}}function n_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function um(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,v,g,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function a(h,f,d,v,g,m){let p=o(h,f,d,v,g,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,v,g,m){let p=o(h,f,d,v,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||i_),n.length>1&&n.sort(f||um),s.length>1&&s.sort(f||um)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function s_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new fm,i.set(n,[o])):s>=r.length?(o=new fm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function r_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new Ke};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function o_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var a_=0;function l_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c_(i){let e=new r_,t=o_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Z);let s=new Z,r=new st,o=new st;function a(l){let u=0,h=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,v=0,g=0,m=0,p=0,b=0,M=0,_=0,R=0,T=0,I=0;l.sort(l_);for(let A=0,S=l.length;A<S;A++){let L=l[A],W=L.color,U=L.intensity,O=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=W.r*U,h+=W.g*U,f+=W.b*U;else if(L.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(L.sh.coefficients[F],U);I++}else if(L.isDirectionalLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,q=t.get(L);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=L.shadow.matrix,b++}n.directional[d]=F,d++}else if(L.isSpotLight){let F=e.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(W).multiplyScalar(U),F.distance=O,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,n.spot[g]=F;let J=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,J.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[g]=J.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.spotShadow[g]=q,n.spotShadowMap[g]=z,_++}g++}else if(L.isRectAreaLight){let F=e.get(L);F.color.copy(W).multiplyScalar(U),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=F,m++}else if(L.isPointLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let J=L.shadow,q=t.get(L);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,n.pointShadow[v]=q,n.pointShadowMap[v]=z,n.pointShadowMatrix[v]=L.shadow.matrix,M++}n.point[v]=F,v++}else if(L.isHemisphereLight){let F=e.get(L);F.skyColor.copy(L.color).multiplyScalar(U),F.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==v||E.spotLength!==g||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==M||E.numSpotShadows!==_||E.numSpotMaps!==R||E.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=I,E.directionalLength=d,E.pointLength=v,E.spotLength=g,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=M,E.numSpotShadows=_,E.numSpotMaps=R,E.numLightProbes=I,n.version=a_++)}function c(l,u){let h=0,f=0,d=0,v=0,g=0,m=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let M=l[p];if(M.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(M.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let _=n.rectArea[v];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function dm(i){let e=new c_(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function h_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new dm(i),e.set(s,[a])):r>=o.length?(a=new dm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function d_(i,e,t){let n=new Br,s=new ot,r=new ot,o=new gt,a=new Al({depthPacking:Cp}),c=new Tl,l={},u=t.maxTextureSize,h={[ni]:nn,[nn]:ni,[Xt]:Xt},f=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:u_,fragmentShader:f_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new Nt;v.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pt(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let p=this.type;this.render=function(T,I,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let A=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Ji),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let U=p!==Si&&this.type===Si,O=p===Si&&this.type!==Si;for(let z=0,F=T.length;z<F;z++){let J=T[z],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ee=q.getFrameExtents();if(s.multiply(ee),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,q.mapSize.y=r.y)),q.map===null||U===!0||O===!0){let Me=this.type!==Si?{minFilter:tn,magFilter:tn}:{};q.map!==null&&q.map.dispose(),q.map=new Rn(s.x,s.y,Me),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let K=q.getViewportCount();for(let Me=0;Me<K;Me++){let ve=q.getViewport(Me);o.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),W.viewport(o),q.updateMatrices(J,Me),n=q.getFrustum(),_(I,E,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===Si&&b(q,E),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,S,L)};function b(T,I){let E=e.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(I,null,E,f,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(I,null,E,d,g,null)}function M(T,I,E,A){let S=null,L=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=E.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let W=S.uuid,U=I.uuid,O=l[W];O===void 0&&(O={},l[W]=O);let z=O[U];z===void 0&&(z=S.clone(),O[U]=z,I.addEventListener("dispose",R)),S=z}if(S.visible=I.visible,S.wireframe=I.wireframe,A===Si?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:h[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let W=i.properties.get(S);W.light=E}return S}function _(T,I,E,A,S){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Si)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let U=e.update(T),O=T.material;if(Array.isArray(O)){let z=U.groups;for(let F=0,J=z.length;F<J;F++){let q=z[F],ee=O[q.materialIndex];if(ee&&ee.visible){let K=M(T,ee,A,S);T.onBeforeShadow(i,T,I,E,U,K,q),i.renderBufferDirect(E,null,U,K,T,q),T.onAfterShadow(i,T,I,E,U,K,q)}}}else if(O.visible){let z=M(T,O,A,S);T.onBeforeShadow(i,T,I,E,U,z,null),i.renderBufferDirect(E,null,U,z,T,null),T.onAfterShadow(i,T,I,E,U,z,null)}}let W=T.children;for(let U=0,O=W.length;U<O;U++)_(W[U],I,E,A,S)}function R(T){T.target.removeEventListener("dispose",R);for(let E in l){let A=l[E],S=T.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var p_={[Fl]:Ol,[Bl]:Hl,[kl]:Vl,[Ns]:zl,[Ol]:Fl,[Hl]:Bl,[Vl]:kl,[zl]:Ns};function m_(i,e){function t(){let $=!1,re=new gt,ae=null,pe=new gt(0,0,0,0);return{setMask:function(De){ae!==De&&!$&&(i.colorMask(De,De,De,De),ae=De)},setLocked:function(De){$=De},setClear:function(De,Pe,nt,Pt,Kt){Kt===!0&&(De*=Pt,Pe*=Pt,nt*=Pt),re.set(De,Pe,nt,Pt),pe.equals(re)===!1&&(i.clearColor(De,Pe,nt,Pt),pe.copy(re))},reset:function(){$=!1,ae=null,pe.set(-1,0,0,0)}}}function n(){let $=!1,re=!1,ae=null,pe=null,De=null;return{setReversed:function(Pe){if(re!==Pe){let nt=e.get("EXT_clip_control");Pe?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),re=Pe;let Pt=De;De=null,this.setClear(Pt)}},getReversed:function(){return re},setTest:function(Pe){Pe?he(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(Pe){ae!==Pe&&!$&&(i.depthMask(Pe),ae=Pe)},setFunc:function(Pe){if(re&&(Pe=p_[Pe]),pe!==Pe){switch(Pe){case Fl:i.depthFunc(i.NEVER);break;case Ol:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case kl:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case Hl:i.depthFunc(i.GREATER);break;case Vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Pe}},setLocked:function(Pe){$=Pe},setClear:function(Pe){De!==Pe&&(re&&(Pe=1-Pe),i.clearDepth(Pe),De=Pe)},reset:function(){$=!1,ae=null,pe=null,De=null,re=!1}}}function s(){let $=!1,re=null,ae=null,pe=null,De=null,Pe=null,nt=null,Pt=null,Kt=null;return{setTest:function(vt){$||(vt?he(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(vt){re!==vt&&!$&&(i.stencilMask(vt),re=vt)},setFunc:function(vt,wn,qn){(ae!==vt||pe!==wn||De!==qn)&&(i.stencilFunc(vt,wn,qn),ae=vt,pe=wn,De=qn)},setOp:function(vt,wn,qn){(Pe!==vt||nt!==wn||Pt!==qn)&&(i.stencilOp(vt,wn,qn),Pe=vt,nt=wn,Pt=qn)},setLocked:function(vt){$=vt},setClear:function(vt){Kt!==vt&&(i.clearStencil(vt),Kt=vt)},reset:function(){$=!1,re=null,ae=null,pe=null,De=null,Pe=null,nt=null,Pt=null,Kt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],v=null,g=!1,m=null,p=null,b=null,M=null,_=null,R=null,T=null,I=new Ke(0,0,0),E=0,A=!1,S=null,L=null,W=null,U=null,O=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,J=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=J>=2);let ee=null,K={},Me=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Ce=new gt().fromArray(Me),ne=new gt().fromArray(ve);function ie($,re,ae,pe){let De=new Uint8Array(4),Pe=i.createTexture();i.bindTexture($,Pe),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<ae;nt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(re+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Pe}let ue={};ue[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(Ns),Ne(!1),Ge(Wh),he(i.CULL_FACE),k(Ji);function he($){u[$]!==!0&&(i.enable($),u[$]=!0)}function be($){u[$]!==!1&&(i.disable($),u[$]=!1)}function Ae($,re){return h[$]!==re?(i.bindFramebuffer($,re),h[$]=re,$===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=re),$===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=re),!0):!1}function ge($,re){let ae=d,pe=!1;if($){ae=f.get(re),ae===void 0&&(ae=[],f.set(re,ae));let De=$.textures;if(ae.length!==De.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,nt=De.length;Pe<nt;Pe++)ae[Pe]=i.COLOR_ATTACHMENT0+Pe;ae.length=De.length,pe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,pe=!0);pe&&i.drawBuffers(ae)}function _e($){return v!==$?(i.useProgram($),v=$,!0):!1}let ye={[gs]:i.FUNC_ADD,[Qd]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};ye[tp]=i.MIN,ye[np]=i.MAX;let Ee={[ip]:i.ZERO,[sp]:i.ONE,[rp]:i.SRC_COLOR,[ml]:i.SRC_ALPHA,[up]:i.SRC_ALPHA_SATURATE,[cp]:i.DST_COLOR,[ap]:i.DST_ALPHA,[op]:i.ONE_MINUS_SRC_COLOR,[gl]:i.ONE_MINUS_SRC_ALPHA,[hp]:i.ONE_MINUS_DST_COLOR,[lp]:i.ONE_MINUS_DST_ALPHA,[fp]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[pp]:i.CONSTANT_ALPHA,[mp]:i.ONE_MINUS_CONSTANT_ALPHA};function k($,re,ae,pe,De,Pe,nt,Pt,Kt,vt){if($===Ji){g===!0&&(be(i.BLEND),g=!1);return}if(g===!1&&(he(i.BLEND),g=!0),$!==jd){if($!==m||vt!==A){if((p!==gs||_!==gs)&&(i.blendEquation(i.FUNC_ADD),p=gs,_=gs),vt)switch($){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFunc(i.ONE,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}b=null,M=null,R=null,T=null,I.set(0,0,0),E=0,m=$,A=vt}return}De=De||re,Pe=Pe||ae,nt=nt||pe,(re!==p||De!==_)&&(i.blendEquationSeparate(ye[re],ye[De]),p=re,_=De),(ae!==b||pe!==M||Pe!==R||nt!==T)&&(i.blendFuncSeparate(Ee[ae],Ee[pe],Ee[Pe],Ee[nt]),b=ae,M=pe,R=Pe,T=nt),(Pt.equals(I)===!1||Kt!==E)&&(i.blendColor(Pt.r,Pt.g,Pt.b,Kt),I.copy(Pt),E=Kt),m=$,A=!1}function dt($,re){$.side===Xt?be(i.CULL_FACE):he(i.CULL_FACE);let ae=$.side===nn;re&&(ae=!ae),Ne(ae),$.blending===Wi&&$.transparent===!1?k(Ji):k($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let pe=$.stencilWrite;a.setTest(pe),pe&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Qe($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne($){S!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),S=$)}function Ge($){$!==Kd?(he(i.CULL_FACE),$!==L&&($===Wh?i.cullFace(i.BACK):$===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),L=$}function Te($){$!==W&&(F&&i.lineWidth($),W=$)}function Qe($,re,ae){$?(he(i.POLYGON_OFFSET_FILL),(U!==re||O!==ae)&&(i.polygonOffset(re,ae),U=re,O=ae)):be(i.POLYGON_OFFSET_FILL)}function Q($){$?he(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function C($){$===void 0&&($=i.TEXTURE0+z-1),ee!==$&&(i.activeTexture($),ee=$)}function w($,re,ae){ae===void 0&&(ee===null?ae=i.TEXTURE0+z-1:ae=ee);let pe=K[ae];pe===void 0&&(pe={type:void 0,texture:void 0},K[ae]=pe),(pe.type!==$||pe.texture!==re)&&(ee!==ae&&(i.activeTexture(ae),ee=ae),i.bindTexture($,re||ue[$]),pe.type=$,pe.texture=re)}function G(){let $=K[ee];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function le(){try{i.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ce(){try{i.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ze(){try{i.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function lt(){try{i.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Se(){try{i.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Be(){try{i.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function We(){try{i.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Xe($){Ce.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),Ce.copy($))}function Oe($){ne.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),ne.copy($))}function et($,re){let ae=l.get(re);ae===void 0&&(ae=new WeakMap,l.set(re,ae));let pe=ae.get($);pe===void 0&&(pe=i.getUniformBlockIndex(re,$.name),ae.set($,pe))}function $e($,re){let pe=l.get(re).get($);c.get(re)!==pe&&(i.uniformBlockBinding(re,pe,$.__bindingPointIndex),c.set(re,pe))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,K={},h={},f=new WeakMap,d=[],v=null,g=!1,m=null,p=null,b=null,M=null,_=null,R=null,T=null,I=new Ke(0,0,0),E=0,A=!1,S=null,L=null,W=null,U=null,O=null,Ce.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:be,bindFramebuffer:Ae,drawBuffers:ge,useProgram:_e,setBlending:k,setMaterial:dt,setFlipSided:Ne,setCullFace:Ge,setLineWidth:Te,setPolygonOffset:Qe,setScissorTest:Q,activeTexture:C,bindTexture:w,unbindTexture:G,compressedTexImage2D:se,compressedTexImage3D:le,texImage2D:Be,texImage3D:We,updateUBOMapping:et,uniformBlockBinding:$e,texStorage2D:lt,texStorage3D:Se,texSubImage2D:ce,texSubImage3D:ze,compressedTexSubImage2D:Re,compressedTexSubImage3D:Le,scissor:Xe,viewport:Oe,reset:tt}}function g_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,w){return d?new OffscreenCanvas(C,w):Ir("canvas")}function g(C,w,G){let se=1,le=Q(C);if((le.width>G||le.height>G)&&(se=G/Math.max(le.width,le.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(se*le.width),ze=Math.floor(se*le.height);h===void 0&&(h=v(ce,ze));let Re=w?v(ce,ze):h;return Re.width=ce,Re.height=ze,Re.getContext("2d").drawImage(C,0,0,ce,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ce+"x"+ze+")."),Re}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,w,G,se,le=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ce=w;if(w===i.RED&&(G===i.FLOAT&&(ce=i.R32F),G===i.HALF_FLOAT&&(ce=i.R16F),G===i.UNSIGNED_BYTE&&(ce=i.R8)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ce=i.R8UI),G===i.UNSIGNED_SHORT&&(ce=i.R16UI),G===i.UNSIGNED_INT&&(ce=i.R32UI),G===i.BYTE&&(ce=i.R8I),G===i.SHORT&&(ce=i.R16I),G===i.INT&&(ce=i.R32I)),w===i.RG&&(G===i.FLOAT&&(ce=i.RG32F),G===i.HALF_FLOAT&&(ce=i.RG16F),G===i.UNSIGNED_BYTE&&(ce=i.RG8)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ce=i.RG8UI),G===i.UNSIGNED_SHORT&&(ce=i.RG16UI),G===i.UNSIGNED_INT&&(ce=i.RG32UI),G===i.BYTE&&(ce=i.RG8I),G===i.SHORT&&(ce=i.RG16I),G===i.INT&&(ce=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),G===i.UNSIGNED_INT&&(ce=i.RGB32UI),G===i.BYTE&&(ce=i.RGB8I),G===i.SHORT&&(ce=i.RGB16I),G===i.INT&&(ce=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),G===i.UNSIGNED_INT&&(ce=i.RGBA32UI),G===i.BYTE&&(ce=i.RGBA8I),G===i.SHORT&&(ce=i.RGBA16I),G===i.INT&&(ce=i.RGBA32I)),w===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),w===i.RGBA){let ze=le?Ro:ut.getTransfer(se);G===i.FLOAT&&(ce=i.RGBA32F),G===i.HALF_FLOAT&&(ce=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ce=ze===Mt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function _(C,w){let G;return C?w===null||w===xs||w===Wr?G=i.DEPTH24_STENCIL8:w===ln?G=i.DEPTH32F_STENCIL8:w===Gr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===xs||w===Wr?G=i.DEPTH_COMPONENT24:w===ln?G=i.DEPTH_COMPONENT32F:w===Gr&&(G=i.DEPTH_COMPONENT16),G}function R(C,w){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==tn&&C.minFilter!==Rt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function T(C){let w=C.target;w.removeEventListener("dispose",T),E(w),w.isVideoTexture&&u.delete(w)}function I(C){let w=C.target;w.removeEventListener("dispose",I),S(w)}function E(C){let w=n.get(C);if(w.__webglInit===void 0)return;let G=C.source,se=f.get(G);if(se){let le=se[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&A(C),Object.keys(se).length===0&&f.delete(G)}n.remove(C)}function A(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let G=C.source,se=f.get(G);delete se[w.__cacheKey],o.memory.textures--}function S(C){let w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let le=0;le<w.__webglFramebuffer[se].length;le++)i.deleteFramebuffer(w.__webglFramebuffer[se][le]);else i.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)i.deleteFramebuffer(w.__webglFramebuffer[se]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=C.textures;for(let se=0,le=G.length;se<le;se++){let ce=n.get(G[se]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(G[se])}n.remove(C)}let L=0;function W(){L=0}function U(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function O(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function z(C,w){let G=n.get(C);if(C.isVideoTexture&&Te(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let se=C.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(G,C,w);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function F(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){ne(G,C,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function J(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){ne(G,C,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function q(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){ie(G,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let ee={[zn]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Cr]:i.MIRRORED_REPEAT},K={[tn]:i.NEAREST,[Wl]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[Vr]:i.LINEAR_MIPMAP_NEAREST,[an]:i.LINEAR_MIPMAP_LINEAR},Me={[Ip]:i.NEVER,[Fp]:i.ALWAYS,[Pp]:i.LESS,[au]:i.LEQUAL,[Lp]:i.EQUAL,[Up]:i.GEQUAL,[Dp]:i.GREATER,[Np]:i.NOTEQUAL};function ve(C,w){if(w.type===ln&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Rt||w.magFilter===Vr||w.magFilter===qs||w.magFilter===an||w.minFilter===Rt||w.minFilter===Vr||w.minFilter===qs||w.minFilter===an)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ee[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ee[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ee[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,K[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,K[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Me[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===tn||w.minFilter!==qs&&w.minFilter!==an||w.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ce(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",T));let se=w.source,le=f.get(se);le===void 0&&(le={},f.set(se,le));let ce=O(w);if(ce!==C.__cacheKey){le[ce]===void 0&&(le[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),le[ce].usedTimes++;let ze=le[C.__cacheKey];ze!==void 0&&(le[C.__cacheKey].usedTimes--,ze.usedTimes===0&&A(w)),C.__cacheKey=ce,C.__webglTexture=le[ce].texture}return G}function ne(C,w,G){let se=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=i.TEXTURE_3D);let le=Ce(C,w),ce=w.source;t.bindTexture(se,C.__webglTexture,i.TEXTURE0+G);let ze=n.get(ce);if(ce.version!==ze.__version||le===!0){t.activeTexture(i.TEXTURE0+G);let Re=ut.getPrimaries(ut.workingColorSpace),Le=w.colorSpace===ai?null:ut.getPrimaries(w.colorSpace),lt=w.colorSpace===ai||Re===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Se=g(w.image,!1,s.maxTextureSize);Se=Qe(w,Se);let Be=r.convert(w.format,w.colorSpace),We=r.convert(w.type),Xe=M(w.internalFormat,Be,We,w.colorSpace,w.isVideoTexture);ve(se,w);let Oe,et=w.mipmaps,$e=w.isVideoTexture!==!0,tt=ze.__version===void 0||le===!0,$=ce.dataReady,re=R(w,Se);if(w.isDepthTexture)Xe=_(w.format===Xr,w.type),tt&&($e?t.texStorage2D(i.TEXTURE_2D,1,Xe,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,Xe,Se.width,Se.height,0,Be,We,null));else if(w.isDataTexture)if(et.length>0){$e&&tt&&t.texStorage2D(i.TEXTURE_2D,re,Xe,et[0].width,et[0].height);for(let ae=0,pe=et.length;ae<pe;ae++)Oe=et[ae],$e?$&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Oe.width,Oe.height,Be,We,Oe.data):t.texImage2D(i.TEXTURE_2D,ae,Xe,Oe.width,Oe.height,0,Be,We,Oe.data);w.generateMipmaps=!1}else $e?(tt&&t.texStorage2D(i.TEXTURE_2D,re,Xe,Se.width,Se.height),$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se.width,Se.height,Be,We,Se.data)):t.texImage2D(i.TEXTURE_2D,0,Xe,Se.width,Se.height,0,Be,We,Se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$e&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,Xe,et[0].width,et[0].height,Se.depth);for(let ae=0,pe=et.length;ae<pe;ae++)if(Oe=et[ae],w.format!==dn)if(Be!==null)if($e){if($)if(w.layerUpdates.size>0){let De=pu(Oe.width,Oe.height,w.format,w.type);for(let Pe of w.layerUpdates){let nt=Oe.data.subarray(Pe*De/Oe.data.BYTES_PER_ELEMENT,(Pe+1)*De/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Pe,Oe.width,Oe.height,1,Be,nt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Oe.width,Oe.height,Se.depth,Be,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Xe,Oe.width,Oe.height,Se.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?$&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Oe.width,Oe.height,Se.depth,Be,We,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Xe,Oe.width,Oe.height,Se.depth,0,Be,We,Oe.data)}else{$e&&tt&&t.texStorage2D(i.TEXTURE_2D,re,Xe,et[0].width,et[0].height);for(let ae=0,pe=et.length;ae<pe;ae++)Oe=et[ae],w.format!==dn?Be!==null?$e?$&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Oe.width,Oe.height,Be,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Xe,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?$&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Oe.width,Oe.height,Be,We,Oe.data):t.texImage2D(i.TEXTURE_2D,ae,Xe,Oe.width,Oe.height,0,Be,We,Oe.data)}else if(w.isDataArrayTexture)if($e){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,Xe,Se.width,Se.height,Se.depth),$)if(w.layerUpdates.size>0){let ae=pu(Se.width,Se.height,w.format,w.type);for(let pe of w.layerUpdates){let De=Se.data.subarray(pe*ae/Se.data.BYTES_PER_ELEMENT,(pe+1)*ae/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,Se.width,Se.height,1,Be,We,De)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Be,We,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,Se.width,Se.height,Se.depth,0,Be,We,Se.data);else if(w.isData3DTexture)$e?(tt&&t.texStorage3D(i.TEXTURE_3D,re,Xe,Se.width,Se.height,Se.depth),$&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Be,We,Se.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,Se.width,Se.height,Se.depth,0,Be,We,Se.data);else if(w.isFramebufferTexture){if(tt)if($e)t.texStorage2D(i.TEXTURE_2D,re,Xe,Se.width,Se.height);else{let ae=Se.width,pe=Se.height;for(let De=0;De<re;De++)t.texImage2D(i.TEXTURE_2D,De,Xe,ae,pe,0,Be,We,null),ae>>=1,pe>>=1}}else if(et.length>0){if($e&&tt){let ae=Q(et[0]);t.texStorage2D(i.TEXTURE_2D,re,Xe,ae.width,ae.height)}for(let ae=0,pe=et.length;ae<pe;ae++)Oe=et[ae],$e?$&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Be,We,Oe):t.texImage2D(i.TEXTURE_2D,ae,Xe,Be,We,Oe);w.generateMipmaps=!1}else if($e){if(tt){let ae=Q(Se);t.texStorage2D(i.TEXTURE_2D,re,Xe,ae.width,ae.height)}$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,We,Se)}else t.texImage2D(i.TEXTURE_2D,0,Xe,Be,We,Se);m(w)&&p(se),ze.__version=ce.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ie(C,w,G){if(w.image.length!==6)return;let se=Ce(C,w),le=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let ce=n.get(le);if(le.version!==ce.__version||se===!0){t.activeTexture(i.TEXTURE0+G);let ze=ut.getPrimaries(ut.workingColorSpace),Re=w.colorSpace===ai?null:ut.getPrimaries(w.colorSpace),Le=w.colorSpace===ai||ze===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let lt=w.isCompressedTexture||w.image[0].isCompressedTexture,Se=w.image[0]&&w.image[0].isDataTexture,Be=[];for(let pe=0;pe<6;pe++)!lt&&!Se?Be[pe]=g(w.image[pe],!0,s.maxCubemapSize):Be[pe]=Se?w.image[pe].image:w.image[pe],Be[pe]=Qe(w,Be[pe]);let We=Be[0],Xe=r.convert(w.format,w.colorSpace),Oe=r.convert(w.type),et=M(w.internalFormat,Xe,Oe,w.colorSpace),$e=w.isVideoTexture!==!0,tt=ce.__version===void 0||se===!0,$=le.dataReady,re=R(w,We);ve(i.TEXTURE_CUBE_MAP,w);let ae;if(lt){$e&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,et,We.width,We.height);for(let pe=0;pe<6;pe++){ae=Be[pe].mipmaps;for(let De=0;De<ae.length;De++){let Pe=ae[De];w.format!==dn?Xe!==null?$e?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,0,0,Pe.width,Pe.height,Xe,Pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,et,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,0,0,Pe.width,Pe.height,Xe,Oe,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,et,Pe.width,Pe.height,0,Xe,Oe,Pe.data)}}}else{if(ae=w.mipmaps,$e&&tt){ae.length>0&&re++;let pe=Q(Be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,et,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Se){$e?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Be[pe].width,Be[pe].height,Xe,Oe,Be[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,et,Be[pe].width,Be[pe].height,0,Xe,Oe,Be[pe].data);for(let De=0;De<ae.length;De++){let nt=ae[De].image[pe].image;$e?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,0,0,nt.width,nt.height,Xe,Oe,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,et,nt.width,nt.height,0,Xe,Oe,nt.data)}}else{$e?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Xe,Oe,Be[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,et,Xe,Oe,Be[pe]);for(let De=0;De<ae.length;De++){let Pe=ae[De];$e?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,0,0,Xe,Oe,Pe.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,et,Xe,Oe,Pe.image[pe])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),ce.__version=le.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ue(C,w,G,se,le,ce){let ze=r.convert(G.format,G.colorSpace),Re=r.convert(G.type),Le=M(G.internalFormat,ze,Re,G.colorSpace),lt=n.get(w),Se=n.get(G);if(Se.__renderTarget=w,!lt.__hasExternalTextures){let Be=Math.max(1,w.width>>ce),We=Math.max(1,w.height>>ce);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ce,Le,Be,We,w.depth,0,ze,Re,null):t.texImage2D(le,ce,Le,Be,We,0,ze,Re,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Ge(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,le,Se.__webglTexture,0,Ne(w)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,le,Se.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(C,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let se=w.depthTexture,le=se&&se.isDepthTexture?se.type:null,ce=_(w.stencilBuffer,le),ze=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=Ne(w);Ge(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,ce,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,ce,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ce,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,C)}else{let se=w.textures;for(let le=0;le<se.length;le++){let ce=se[le],ze=r.convert(ce.format,ce.colorSpace),Re=r.convert(ce.type),Le=M(ce.internalFormat,ze,Re,ce.colorSpace),lt=Ne(w);G&&Ge(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Le,w.width,w.height):Ge(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Le,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Le,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(w.depthTexture);se.__renderTarget=w,(!se.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);let le=se.__webglTexture,ce=Ne(w);if(w.depthTexture.format===Rr)Ge(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(w.depthTexture.format===Xr)Ge(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ae(C){let w=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){let le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",le)};se.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=se}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");be(w.__webglFramebuffer,C)}else if(G){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=i.createRenderbuffer(),he(w.__webglDepthbuffer[se],C,!1);else{let le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ce)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),he(w.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(C,w,G){let se=n.get(C);w!==void 0&&ue(se.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ae(C)}function _e(C){let w=C.texture,G=n.get(C),se=n.get(w);C.addEventListener("dispose",I);let le=C.textures,ce=C.isWebGLCubeRenderTarget===!0,ze=le.length>1;if(ze||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=w.version,o.memory.textures++),ce){G.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[Re]=[];for(let Le=0;Le<w.mipmaps.length;Le++)G.__webglFramebuffer[Re][Le]=i.createFramebuffer()}else G.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let Re=0;Re<w.mipmaps.length;Re++)G.__webglFramebuffer[Re]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ze)for(let Re=0,Le=le.length;Re<Le;Re++){let lt=n.get(le[Re]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Ge(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Re=0;Re<le.length;Re++){let Le=le[Re];G.__webglColorRenderbuffer[Re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Re]);let lt=r.convert(Le.format,Le.colorSpace),Se=r.convert(Le.type),Be=M(Le.internalFormat,lt,Se,Le.colorSpace,C.isXRRenderTarget===!0),We=Ne(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Be,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,G.__webglColorRenderbuffer[Re])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),he(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),ve(i.TEXTURE_CUBE_MAP,w);for(let Re=0;Re<6;Re++)if(w.mipmaps&&w.mipmaps.length>0)for(let Le=0;Le<w.mipmaps.length;Le++)ue(G.__webglFramebuffer[Re][Le],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Le);else ue(G.__webglFramebuffer[Re],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let Re=0,Le=le.length;Re<Le;Re++){let lt=le[Re],Se=n.get(lt);t.bindTexture(i.TEXTURE_2D,Se.__webglTexture),ve(i.TEXTURE_2D,lt),ue(G.__webglFramebuffer,C,lt,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,0),m(lt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Re=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Re=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,se.__webglTexture),ve(Re,w),w.mipmaps&&w.mipmaps.length>0)for(let Le=0;Le<w.mipmaps.length;Le++)ue(G.__webglFramebuffer[Le],C,w,i.COLOR_ATTACHMENT0,Re,Le);else ue(G.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,Re,0);m(w)&&p(Re),t.unbindTexture()}C.depthBuffer&&Ae(C)}function ye(C){let w=C.textures;for(let G=0,se=w.length;G<se;G++){let le=w[G];if(m(le)){let ce=b(C),ze=n.get(le).__webglTexture;t.bindTexture(ce,ze),p(ce),t.unbindTexture()}}}let Ee=[],k=[];function dt(C){if(C.samples>0){if(Ge(C)===!1){let w=C.textures,G=C.width,se=C.height,le=i.COLOR_BUFFER_BIT,ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=n.get(C),Re=w.length>1;if(Re)for(let Le=0;Le<w.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Le=0;Le<w.length;Le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),Re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ze.__webglColorRenderbuffer[Le]);let lt=n.get(w[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,G,se,0,0,G,se,le,i.NEAREST),c===!0&&(Ee.length=0,k.length=0,Ee.push(i.COLOR_ATTACHMENT0+Le),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ee.push(ce),k.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Re)for(let Le=0;Le<w.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,ze.__webglColorRenderbuffer[Le]);let lt=n.get(w[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,lt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ne(C){return Math.min(s.maxSamples,C.samples)}function Ge(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Te(C){let w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Qe(C,w){let G=C.colorSpace,se=C.format,le=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Ot&&G!==ai&&(ut.getTransfer(G)===Mt?(se!==dn||le!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Q(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=W,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=J,this.setTextureCube=q,this.rebindTextures=ge,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Ge}function v_(i,e){function t(n,s=ai){let r,o=ut.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.BYTE;if(n===Jh)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Qh)return i.ALPHA;if(n===eu)return i.RGB;if(n===dn)return i.RGBA;if(n===tu)return i.LUMINANCE;if(n===nu)return i.LUMINANCE_ALPHA;if(n===Rr)return i.DEPTH_COMPONENT;if(n===Xr)return i.DEPTH_STENCIL;if(n===qr)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===iu)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jl||n===jl||n===Ql||n===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===nc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oa||n===yc||n===xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oa)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===su||n===_c||n===Mc||n===bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new It({vertexShader:y_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends Xi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,v=null,g=new Eu,m=t.getContextAttributes(),p=null,b=null,M=[],_=[],R=new ot,T=null,I=new Ft;I.viewport=new gt;let E=new Ft;E.viewport=new gt;let A=[I,E],S=new Dl,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ie=M[ne];return ie===void 0&&(ie=new Nr,M[ne]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(ne){let ie=M[ne];return ie===void 0&&(ie=new Nr,M[ne]=ie),ie.getGripSpace()},this.getHand=function(ne){let ie=M[ne];return ie===void 0&&(ie=new Nr,M[ne]=ie),ie.getHandSpace()};function U(ne){let ie=_.indexOf(ne.inputSource);if(ie===-1)return;let ue=M[ie];ue!==void 0&&(ue.update(ne.inputSource,ne.frame,l||o),ue.dispatchEvent({type:ne.type,data:ne.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let ne=0;ne<M.length;ne++){let ie=_[ne];ie!==null&&(_[ne]=null,M[ne].disconnect(ie))}L=null,W=null,g.reset(),e.setRenderTarget(p),d=null,f=null,h=null,s=null,b=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,he=null,be=null;m.depth&&(be=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?Xr:Rr,he=m.stencil?Wr:xs);let Ae={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Ae),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Rn(f.textureWidth,f.textureHeight,{format:dn,type:wi,depthTexture:new Vo(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Rn(d.framebufferWidth,d.framebufferHeight,{format:dn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(ne){for(let ie=0;ie<ne.removed.length;ie++){let ue=ne.removed[ie],he=_.indexOf(ue);he>=0&&(_[he]=null,M[he].disconnect(ue))}for(let ie=0;ie<ne.added.length;ie++){let ue=ne.added[ie],he=_.indexOf(ue);if(he===-1){for(let Ae=0;Ae<M.length;Ae++)if(Ae>=_.length){_.push(ue),he=Ae;break}else if(_[Ae]===null){_[Ae]=ue,he=Ae;break}if(he===-1)break}let be=M[he];be&&be.connect(ue)}}let F=new Z,J=new Z;function q(ne,ie,ue){F.setFromMatrixPosition(ie.matrixWorld),J.setFromMatrixPosition(ue.matrixWorld);let he=F.distanceTo(J),be=ie.projectionMatrix.elements,Ae=ue.projectionMatrix.elements,ge=be[14]/(be[10]-1),_e=be[14]/(be[10]+1),ye=(be[9]+1)/be[5],Ee=(be[9]-1)/be[5],k=(be[8]-1)/be[0],dt=(Ae[8]+1)/Ae[0],Ne=ge*k,Ge=ge*dt,Te=he/(-k+dt),Qe=Te*-k;if(ie.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Qe),ne.translateZ(Te),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),be[10]===-1)ne.projectionMatrix.copy(ie.projectionMatrix),ne.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Q=ge+Te,C=_e+Te,w=Ne-Qe,G=Ge+(he-Qe),se=ye*_e/C*Q,le=Ee*_e/C*Q;ne.projectionMatrix.makePerspective(w,G,se,le,Q,C),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function ee(ne,ie){ie===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ie.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let ie=ne.near,ue=ne.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(ue=g.depthFar)),S.near=E.near=I.near=ie,S.far=E.far=I.far=ue,(L!==S.near||W!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,W=S.far),I.layers.mask=ne.layers.mask|2,E.layers.mask=ne.layers.mask|4,S.layers.mask=I.layers.mask|E.layers.mask;let he=ne.parent,be=S.cameras;ee(S,he);for(let Ae=0;Ae<be.length;Ae++)ee(be[Ae],he);be.length===2?q(S,I,E):S.projectionMatrix.copy(I.projectionMatrix),K(ne,S,he)};function K(ne,ie,ue){ue===null?ne.matrix.copy(ie.matrixWorld):(ne.matrix.copy(ue.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ie.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ie.projectionMatrix),ne.projectionMatrixInverse.copy(ie.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Os*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ne){c=ne,f!==null&&(f.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let Me=null;function ve(ne,ie){if(u=ie.getViewerPose(l||o),v=ie,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let he=!1;ue.length!==S.cameras.length&&(S.cameras.length=0,he=!0);for(let ge=0;ge<ue.length;ge++){let _e=ue[ge],ye=null;if(d!==null)ye=d.getViewport(_e);else{let k=h.getViewSubImage(f,_e);ye=k.viewport,ge===0&&(e.setRenderTargetTextures(b,k.colorTexture,k.depthStencilTexture),e.setRenderTarget(b))}let Ee=A[ge];Ee===void 0&&(Ee=new Ft,Ee.layers.enable(ge),Ee.viewport=new gt,A[ge]=Ee),Ee.matrix.fromArray(_e.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(_e.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(ye.x,ye.y,ye.width,ye.height),ge===0&&(S.matrix.copy(Ee.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),he===!0&&S.cameras.push(Ee)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let ge=h.getDepthInformation(ue[0]);ge&&ge.isValid&&ge.texture&&g.init(e,ge,s.renderState)}}for(let ue=0;ue<M.length;ue++){let he=_[ue],be=M[ue];he!==null&&be!==void 0&&be.update(he,ie,l||o)}Me&&Me(ne,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),v=null}let Ce=new pm;Ce.setAnimationLoop(ve),this.setAnimationLoop=function(ne){Me=ne},this.dispose=function(){}}},$s=new ii,__=new st;function M_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),M=b.envMap,_=b.envMapRotation;M&&(m.envMap.value=M,$s.copy(_),$s.x*=-1,$s.y*=-1,$s.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler($s)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let _=M.program;n.uniformBlockBinding(b,_)}function l(b,M){let _=s[b.id];_===void 0&&(v(b),_=u(b),s[b.id]=_,b.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(b,R);let T=e.render.frame;r[b.id]!==T&&(f(b),r[b.id]=T)}function u(b){let M=h();b.__bindingPointIndex=M;let _=i.createBuffer(),R=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=s[b.id],_=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,I=_.length;T<I;T++){let E=Array.isArray(_[T])?_[T]:[_[T]];for(let A=0,S=E.length;A<S;A++){let L=E[A];if(d(L,T,A,R)===!0){let W=L.__offset,U=Array.isArray(L.value)?L.value:[L.value],O=0;for(let z=0;z<U.length;z++){let F=U[z],J=g(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,W+O,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,O),O+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,M,_,R){let T=b.value,I=M+"_"+_;if(R[I]===void 0)return typeof T=="number"||typeof T=="boolean"?R[I]=T:R[I]=T.clone(),!0;{let E=R[I];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return R[I]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function v(b){let M=b.uniforms,_=0,R=16;for(let I=0,E=M.length;I<E;I++){let A=Array.isArray(M[I])?M[I]:[M[I]];for(let S=0,L=A.length;S<L;S++){let W=A[S],U=Array.isArray(W.value)?W.value:[W.value];for(let O=0,z=U.length;O<z;O++){let F=U[O],J=g(F),q=_%R,ee=q%J.boundary,K=q+ee;_+=ee,K!==0&&R-K<J.storage&&(_+=R-K),W.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=_,_+=J.storage}}}let T=_%R;return T>0&&(_+=R-T),b.__size=_,b.__cache={},this}function g(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ec=class{constructor(e={}){let{canvas:t=Op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1;this._outputColorSpace=Lt;let T=0,I=0,E=null,A=-1,S=null,L=new gt,W=new gt,U=null,O=new Ke(0),z=0,F=t.width,J=t.height,q=1,ee=null,K=null,Me=new gt(0,0,F,J),ve=new gt(0,0,F,J),Ce=!1,ne=new Br,ie=!1,ue=!1,he=new st,be=new st,Ae=new Z,ge=new gt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ee(){return E===null?q:1}let k=n;function dt(x,D){return t.getContext(x,D)}try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nl}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),k===null){let D="webgl2";if(k=dt(D,x),k===null)throw dt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Ne,Ge,Te,Qe,Q,C,w,G,se,le,ce,ze,Re,Le,lt,Se,Be,We,Xe,Oe,et,$e,tt,$;function re(){Ne=new zx(k),Ne.init(),$e=new v_(k,Ne),Ge=new Dx(k,Ne,e,$e),Te=new m_(k,Ne),Ge.reverseDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),Qe=new Gx(k),Q=new n_,C=new g_(k,Ne,Te,Q,Ge,$e,Qe),w=new Ux(_),G=new kx(_),se=new $g(k),tt=new Px(k,se),le=new Hx(k,se,Qe,tt),ce=new Xx(k,le,se,Qe),Xe=new Wx(k,Ge,C),Se=new Nx(Q),ze=new t_(_,w,G,Ne,Ge,tt,Se),Re=new M_(_,Q),Le=new s_,lt=new h_(Ne),We=new Ix(_,w,G,Te,ce,d,c),Be=new d_(_,ce,Ge),$=new b_(k,Qe,Ge,Te),Oe=new Lx(k,Ne,Qe),et=new Vx(k,Ne,Qe),Qe.programs=ze.programs,_.capabilities=Ge,_.extensions=Ne,_.properties=Q,_.renderLists=Le,_.shadowMap=Be,_.state=Te,_.info=Qe}re();let ae=new Cu(_,k);this.xr=ae,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let x=Ne.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Ne.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(x){x!==void 0&&(q=x,this.setSize(F,J,!1))},this.getSize=function(x){return x.set(F,J)},this.setSize=function(x,D,N=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=x,J=D,t.width=Math.floor(x*q),t.height=Math.floor(D*q),N===!0&&(t.style.width=x+"px",t.style.height=D+"px"),this.setViewport(0,0,x,D)},this.getDrawingBufferSize=function(x){return x.set(F*q,J*q).floor()},this.setDrawingBufferSize=function(x,D,N){F=x,J=D,q=N,t.width=Math.floor(x*N),t.height=Math.floor(D*N),this.setViewport(0,0,x,D)},this.getCurrentViewport=function(x){return x.copy(L)},this.getViewport=function(x){return x.copy(Me)},this.setViewport=function(x,D,N,V){x.isVector4?Me.set(x.x,x.y,x.z,x.w):Me.set(x,D,N,V),Te.viewport(L.copy(Me).multiplyScalar(q).round())},this.getScissor=function(x){return x.copy(ve)},this.setScissor=function(x,D,N,V){x.isVector4?ve.set(x.x,x.y,x.z,x.w):ve.set(x,D,N,V),Te.scissor(W.copy(ve).multiplyScalar(q).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(x){Te.setScissorTest(Ce=x)},this.setOpaqueSort=function(x){ee=x},this.setTransparentSort=function(x){K=x},this.getClearColor=function(x){return x.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(x=!0,D=!0,N=!0){let V=0;if(x){let B=!1;if(E!==null){let X=E.texture.format;B=X===Kl||X===$l||X===Zl}if(B){let X=E.texture.type,j=X===wi||X===xs||X===Gr||X===Wr||X===ql||X===Yl,te=We.getClearColor(),oe=We.getClearAlpha(),de=te.r,fe=te.g,me=te.b;j?(v[0]=de,v[1]=fe,v[2]=me,v[3]=oe,k.clearBufferuiv(k.COLOR,0,v)):(g[0]=de,g[1]=fe,g[2]=me,g[3]=oe,k.clearBufferiv(k.COLOR,0,g))}else V|=k.COLOR_BUFFER_BIT}D&&(V|=k.DEPTH_BUFFER_BIT),N&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),We.dispose(),Le.dispose(),lt.dispose(),Q.dispose(),w.dispose(),G.dispose(),ce.dispose(),tt.dispose(),$.dispose(),ze.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",La),ae.removeEventListener("sessionend",Da),Pi.stop()};function pe(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let x=Qe.autoReset,D=Be.enabled,N=Be.autoUpdate,V=Be.needsUpdate,B=Be.type;re(),Qe.autoReset=x,Be.enabled=D,Be.autoUpdate=N,Be.needsUpdate=V,Be.type=B}function Pe(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function nt(x){let D=x.target;D.removeEventListener("dispose",nt),Pt(D)}function Pt(x){Kt(x),Q.remove(x)}function Kt(x){let D=Q.get(x).programs;D!==void 0&&(D.forEach(function(N){ze.releaseProgram(N)}),x.isShaderMaterial&&ze.releaseShaderCache(x))}this.renderBufferDirect=function(x,D,N,V,B,X){D===null&&(D=_e);let j=B.isMesh&&B.matrixWorld.determinant()<0,te=Kc(x,D,N,V,B);Te.setMaterial(V,j);let oe=N.index,de=1;if(V.wireframe===!0){if(oe=le.getWireframeAttribute(N),oe===void 0)return;de=2}let fe=N.drawRange,me=N.attributes.position,xe=fe.start*de,we=(fe.start+fe.count)*de;X!==null&&(xe=Math.max(xe,X.start*de),we=Math.min(we,(X.start+X.count)*de)),oe!==null?(xe=Math.max(xe,0),we=Math.min(we,oe.count)):me!=null&&(xe=Math.max(xe,0),we=Math.min(we,me.count));let He=we-xe;if(He<0||He===1/0)return;tt.setup(B,V,te,N,oe);let Je,Ye=Oe;if(oe!==null&&(Je=se.get(oe),Ye=et,Ye.setIndex(Je)),B.isMesh)V.wireframe===!0?(Te.setLineWidth(V.wireframeLinewidth*Ee()),Ye.setMode(k.LINES)):Ye.setMode(k.TRIANGLES);else if(B.isLine){let ke=V.linewidth;ke===void 0&&(ke=1),Te.setLineWidth(ke*Ee()),B.isLineSegments?Ye.setMode(k.LINES):B.isLineLoop?Ye.setMode(k.LINE_LOOP):Ye.setMode(k.LINE_STRIP)}else B.isPoints?Ye.setMode(k.POINTS):B.isSprite&&Ye.setMode(k.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ca("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ye.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))Ye.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ke=B._multiDrawStarts,it=B._multiDrawCounts,Ve=B._multiDrawCount,yt=oe?se.get(oe).bytesPerElement:1,Vt=Q.get(V).currentProgram.getUniforms();for(let mt=0;mt<Ve;mt++)Vt.setValue(k,"_gl_DrawID",mt),Ye.render(ke[mt]/yt,it[mt])}else if(B.isInstancedMesh)Ye.renderInstances(xe,He,B.count);else if(N.isInstancedBufferGeometry){let ke=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,it=Math.min(N.instanceCount,ke);Ye.renderInstances(xe,He,it)}else Ye.render(xe,He)};function vt(x,D,N){x.transparent===!0&&x.side===Xt&&x.forceSinglePass===!1?(x.side=nn,x.needsUpdate=!0,hr(x,D,N),x.side=ni,x.needsUpdate=!0,hr(x,D,N),x.side=Xt):hr(x,D,N)}this.compile=function(x,D,N=null){N===null&&(N=x),p=lt.get(N),p.init(D),M.push(p),N.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),x!==N&&x.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let V=new Set;return x.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let X=B.material;if(X)if(Array.isArray(X))for(let j=0;j<X.length;j++){let te=X[j];vt(te,N,B),V.add(te)}else vt(X,N,B),V.add(X)}),p=M.pop(),V},this.compileAsync=function(x,D,N=null){let V=this.compile(x,D,N);return new Promise(B=>{function X(){if(V.forEach(function(j){Q.get(j).currentProgram.isReady()&&V.delete(j)}),V.size===0){B(x);return}setTimeout(X,10)}Ne.get("KHR_parallel_shader_compile")!==null?X():setTimeout(X,10)})};let wn=null;function qn(x){wn&&wn(x)}function La(){Pi.stop()}function Da(){Pi.start()}let Pi=new pm;Pi.setAnimationLoop(qn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(x){wn=x,ae.setAnimationLoop(x),x===null?Pi.stop():Pi.start()},ae.addEventListener("sessionstart",La),ae.addEventListener("sessionend",Da),this.render=function(x,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),x.isScene===!0&&x.onBeforeRender(_,x,D,E),p=lt.get(x,M.length),p.init(D),M.push(p),be.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),ne.setFromProjectionMatrix(be),ue=this.localClippingEnabled,ie=Se.init(this.clippingPlanes,ue),m=Le.get(x,b.length),m.init(),b.push(m),ae.enabled===!0&&ae.isPresenting===!0){let X=_.xr.getDepthSensingMesh();X!==null&&lo(X,D,-1/0,_.sortObjects)}lo(x,D,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ee,K),ye=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ye&&We.addToRenderList(m,x),this.info.render.frame++,ie===!0&&Se.beginShadows();let N=p.state.shadowsArray;Be.render(N,x,D),ie===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,B=m.transmissive;if(p.setupLights(),D.isArrayCamera){let X=D.cameras;if(B.length>0)for(let j=0,te=X.length;j<te;j++){let oe=X[j];Na(V,B,x,oe)}ye&&We.render(x);for(let j=0,te=X.length;j<te;j++){let oe=X[j];co(m,x,oe,oe.viewport)}}else B.length>0&&Na(V,B,x,D),ye&&We.render(x),co(m,x,D);E!==null&&I===0&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),x.isScene===!0&&x.onAfterRender(_,x,D),tt.resetDefaultState(),A=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],ie===!0&&Se.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function lo(x,D,N,V){if(x.visible===!1)return;if(x.layers.test(D.layers)){if(x.isGroup)N=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(D);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||ne.intersectsSprite(x)){V&&ge.setFromMatrixPosition(x.matrixWorld).applyMatrix4(be);let j=ce.update(x),te=x.material;te.visible&&m.push(x,j,te,N,ge.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||ne.intersectsObject(x))){let j=ce.update(x),te=x.material;if(V&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ge.copy(x.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),ge.copy(j.boundingSphere.center)),ge.applyMatrix4(x.matrixWorld).applyMatrix4(be)),Array.isArray(te)){let oe=j.groups;for(let de=0,fe=oe.length;de<fe;de++){let me=oe[de],xe=te[me.materialIndex];xe&&xe.visible&&m.push(x,j,xe,N,ge.z,me)}}else te.visible&&m.push(x,j,te,N,ge.z,null)}}let X=x.children;for(let j=0,te=X.length;j<te;j++)lo(X[j],D,N,V)}function co(x,D,N,V){let B=x.opaque,X=x.transmissive,j=x.transparent;p.setupLightsView(N),ie===!0&&Se.setGlobalState(_.clippingPlanes,N),V&&Te.viewport(L.copy(V)),B.length>0&&cr(B,D,N),X.length>0&&cr(X,D,N),j.length>0&&cr(j,D,N),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Na(x,D,N,V){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Rn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?xn:wi,minFilter:an,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let X=p.state.transmissionRenderTarget[V.id],j=V.viewport||L;X.setSize(j.z*_.transmissionResolutionScale,j.w*_.transmissionResolutionScale);let te=_.getRenderTarget();_.setRenderTarget(X),_.getClearColor(O),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),ye&&We.render(N);let oe=_.toneMapping;_.toneMapping=ji;let de=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ie===!0&&Se.setGlobalState(_.clippingPlanes,V),cr(x,N,V),C.updateMultisampleRenderTarget(X),C.updateRenderTargetMipmap(X),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let me=0,xe=D.length;me<xe;me++){let we=D[me],He=we.object,Je=we.geometry,Ye=we.material,ke=we.group;if(Ye.side===Xt&&He.layers.test(V.layers)){let it=Ye.side;Ye.side=nn,Ye.needsUpdate=!0,Ua(He,N,V,Je,Ye,ke),Ye.side=it,Ye.needsUpdate=!0,fe=!0}}fe===!0&&(C.updateMultisampleRenderTarget(X),C.updateRenderTargetMipmap(X))}_.setRenderTarget(te),_.setClearColor(O,z),de!==void 0&&(V.viewport=de),_.toneMapping=oe}function cr(x,D,N){let V=D.isScene===!0?D.overrideMaterial:null;for(let B=0,X=x.length;B<X;B++){let j=x[B],te=j.object,oe=j.geometry,de=j.group,fe=j.material;fe.allowOverride===!0&&V!==null&&(fe=V),te.layers.test(N.layers)&&Ua(te,D,N,oe,fe,de)}}function Ua(x,D,N,V,B,X){x.onBeforeRender(_,D,N,V,B,X),x.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),B.onBeforeRender(_,D,N,V,x,X),B.transparent===!0&&B.side===Xt&&B.forceSinglePass===!1?(B.side=nn,B.needsUpdate=!0,_.renderBufferDirect(N,D,V,B,x,X),B.side=ni,B.needsUpdate=!0,_.renderBufferDirect(N,D,V,B,x,X),B.side=Xt):_.renderBufferDirect(N,D,V,B,x,X),x.onAfterRender(_,D,N,V,B,X)}function hr(x,D,N){D.isScene!==!0&&(D=_e);let V=Q.get(x),B=p.state.lights,X=p.state.shadowsArray,j=B.state.version,te=ze.getParameters(x,B.state,X,D,N),oe=ze.getProgramCacheKey(te),de=V.programs;V.environment=x.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(x.isMeshStandardMaterial?G:w).get(x.envMap||V.environment),V.envMapRotation=V.environment!==null&&x.envMap===null?D.environmentRotation:x.envMapRotation,de===void 0&&(x.addEventListener("dispose",nt),de=new Map,V.programs=de);let fe=de.get(oe);if(fe!==void 0){if(V.currentProgram===fe&&V.lightsStateVersion===j)return uo(x,te),fe}else te.uniforms=ze.getUniforms(x),x.onBeforeCompile(te,_),fe=ze.acquireProgram(te,oe),de.set(oe,fe),V.uniforms=te.uniforms;let me=V.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(me.clippingPlanes=Se.uniform),uo(x,te),V.needsLights=os(x),V.lightsStateVersion=j,V.needsLights&&(me.ambientLightColor.value=B.state.ambient,me.lightProbe.value=B.state.probe,me.directionalLights.value=B.state.directional,me.directionalLightShadows.value=B.state.directionalShadow,me.spotLights.value=B.state.spot,me.spotLightShadows.value=B.state.spotShadow,me.rectAreaLights.value=B.state.rectArea,me.ltc_1.value=B.state.rectAreaLTC1,me.ltc_2.value=B.state.rectAreaLTC2,me.pointLights.value=B.state.point,me.pointLightShadows.value=B.state.pointShadow,me.hemisphereLights.value=B.state.hemi,me.directionalShadowMap.value=B.state.directionalShadowMap,me.directionalShadowMatrix.value=B.state.directionalShadowMatrix,me.spotShadowMap.value=B.state.spotShadowMap,me.spotLightMatrix.value=B.state.spotLightMatrix,me.spotLightMap.value=B.state.spotLightMap,me.pointShadowMap.value=B.state.pointShadowMap,me.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=fe,V.uniformsList=null,fe}function ho(x){if(x.uniformsList===null){let D=x.currentProgram.getUniforms();x.uniformsList=Kr.seqWithValue(D.seq,x.uniforms)}return x.uniformsList}function uo(x,D){let N=Q.get(x);N.outputColorSpace=D.outputColorSpace,N.batching=D.batching,N.batchingColor=D.batchingColor,N.instancing=D.instancing,N.instancingColor=D.instancingColor,N.instancingMorph=D.instancingMorph,N.skinning=D.skinning,N.morphTargets=D.morphTargets,N.morphNormals=D.morphNormals,N.morphColors=D.morphColors,N.morphTargetsCount=D.morphTargetsCount,N.numClippingPlanes=D.numClippingPlanes,N.numIntersection=D.numClipIntersection,N.vertexAlphas=D.vertexAlphas,N.vertexTangents=D.vertexTangents,N.toneMapping=D.toneMapping}function Kc(x,D,N,V,B){D.isScene!==!0&&(D=_e),C.resetTextureUnits();let X=D.fog,j=V.isMeshStandardMaterial?D.environment:null,te=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ot,oe=(V.isMeshStandardMaterial?G:w).get(V.envMap||j),de=V.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,fe=!!N.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),me=!!N.morphAttributes.position,xe=!!N.morphAttributes.normal,we=!!N.morphAttributes.color,He=ji;V.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(He=_.toneMapping);let Je=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ye=Je!==void 0?Je.length:0,ke=Q.get(V),it=p.state.lights;if(ie===!0&&(ue===!0||x!==S)){let Tt=x===S&&V.id===A;Se.setState(V,x,Tt)}let Ve=!1;V.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==it.state.version||ke.outputColorSpace!==te||B.isBatchedMesh&&ke.batching===!1||!B.isBatchedMesh&&ke.batching===!0||B.isBatchedMesh&&ke.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ke.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ke.instancing===!1||!B.isInstancedMesh&&ke.instancing===!0||B.isSkinnedMesh&&ke.skinning===!1||!B.isSkinnedMesh&&ke.skinning===!0||B.isInstancedMesh&&ke.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ke.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ke.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ke.instancingMorph===!1&&B.morphTexture!==null||ke.envMap!==oe||V.fog===!0&&ke.fog!==X||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Se.numPlanes||ke.numIntersection!==Se.numIntersection)||ke.vertexAlphas!==de||ke.vertexTangents!==fe||ke.morphTargets!==me||ke.morphNormals!==xe||ke.morphColors!==we||ke.toneMapping!==He||ke.morphTargetsCount!==Ye)&&(Ve=!0):(Ve=!0,ke.__version=V.version);let yt=ke.currentProgram;Ve===!0&&(yt=hr(V,D,B));let Vt=!1,mt=!1,ft=!1,je=yt.getUniforms(),Ut=ke.uniforms;if(Te.useProgram(yt.program)&&(Vt=!0,mt=!0,ft=!0),V.id!==A&&(A=V.id,mt=!0),Vt||S!==x){Te.buffers.depth.getReversed()?(he.copy(x.projectionMatrix),kp(he),zp(he),je.setValue(k,"projectionMatrix",he)):je.setValue(k,"projectionMatrix",x.projectionMatrix),je.setValue(k,"viewMatrix",x.matrixWorldInverse);let Gt=je.map.cameraPosition;Gt!==void 0&&Gt.setValue(k,Ae.setFromMatrixPosition(x.matrixWorld)),Ge.logarithmicDepthBuffer&&je.setValue(k,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&je.setValue(k,"isOrthographic",x.isOrthographicCamera===!0),S!==x&&(S=x,mt=!0,ft=!0)}if(B.isSkinnedMesh){je.setOptional(k,B,"bindMatrix"),je.setOptional(k,B,"bindMatrixInverse");let Tt=B.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),je.setValue(k,"boneTexture",Tt.boneTexture,C))}B.isBatchedMesh&&(je.setOptional(k,B,"batchingTexture"),je.setValue(k,"batchingTexture",B._matricesTexture,C),je.setOptional(k,B,"batchingIdTexture"),je.setValue(k,"batchingIdTexture",B._indirectTexture,C),je.setOptional(k,B,"batchingColorTexture"),B._colorsTexture!==null&&je.setValue(k,"batchingColorTexture",B._colorsTexture,C));let Jt=N.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&Xe.update(B,N,yt),(mt||ke.receiveShadow!==B.receiveShadow)&&(ke.receiveShadow=B.receiveShadow,je.setValue(k,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ut.envMap.value=oe,Ut.flipEnvMap.value=oe.isCubeTexture&&oe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(Ut.envMapIntensity.value=D.environmentIntensity),mt&&(je.setValue(k,"toneMappingExposure",_.toneMappingExposure),ke.needsLights&&Li(Ut,ft),X&&V.fog===!0&&Re.refreshFogUniforms(Ut,X),Re.refreshMaterialUniforms(Ut,V,q,J,p.state.transmissionRenderTarget[x.id]),Kr.upload(k,ho(ke),Ut,C)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Kr.upload(k,ho(ke),Ut,C),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&je.setValue(k,"center",B.center),je.setValue(k,"modelViewMatrix",B.modelViewMatrix),je.setValue(k,"normalMatrix",B.normalMatrix),je.setValue(k,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Tt=V.uniformsGroups;for(let Gt=0,Jc=Tt.length;Gt<Jc;Gt++){let As=Tt[Gt];$.update(As,yt),$.bind(As,yt)}}return yt}function Li(x,D){x.ambientLightColor.needsUpdate=D,x.lightProbe.needsUpdate=D,x.directionalLights.needsUpdate=D,x.directionalLightShadows.needsUpdate=D,x.pointLights.needsUpdate=D,x.pointLightShadows.needsUpdate=D,x.spotLights.needsUpdate=D,x.spotLightShadows.needsUpdate=D,x.rectAreaLights.needsUpdate=D,x.hemisphereLights.needsUpdate=D}function os(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(x,D,N){let V=Q.get(x);V.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Q.get(x.texture).__webglTexture=D,Q.get(x.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:N,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,D){let N=Q.get(x);N.__webglFramebuffer=D,N.__useDefaultFramebuffer=D===void 0};let y=k.createFramebuffer();this.setRenderTarget=function(x,D=0,N=0){E=x,T=D,I=N;let V=!0,B=null,X=!1,j=!1;if(x){let oe=Q.get(x);if(oe.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(k.FRAMEBUFFER,null),V=!1;else if(oe.__webglFramebuffer===void 0)C.setupRenderTarget(x);else if(oe.__hasExternalTextures)C.rebindTextures(x,Q.get(x.texture).__webglTexture,Q.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let me=x.depthTexture;if(oe.__boundDepthTexture!==me){if(me!==null&&Q.has(me)&&(x.width!==me.image.width||x.height!==me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(x)}}let de=x.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(j=!0);let fe=Q.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(fe[D])?B=fe[D][N]:B=fe[D],X=!0):x.samples>0&&C.useMultisampledRTT(x)===!1?B=Q.get(x).__webglMultisampledFramebuffer:Array.isArray(fe)?B=fe[N]:B=fe,L.copy(x.viewport),W.copy(x.scissor),U=x.scissorTest}else L.copy(Me).multiplyScalar(q).floor(),W.copy(ve).multiplyScalar(q).floor(),U=Ce;if(N!==0&&(B=y),Te.bindFramebuffer(k.FRAMEBUFFER,B)&&V&&Te.drawBuffers(x,B),Te.viewport(L),Te.scissor(W),Te.setScissorTest(U),X){let oe=Q.get(x.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+D,oe.__webglTexture,N)}else if(j){let oe=Q.get(x.texture),de=D;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,oe.__webglTexture,N,de)}else if(x!==null&&N!==0){let oe=Q.get(x.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,oe.__webglTexture,N)}A=-1},this.readRenderTargetPixels=function(x,D,N,V,B,X,j){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=Q.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&j!==void 0&&(te=te[j]),te){Te.bindFramebuffer(k.FRAMEBUFFER,te);try{let oe=x.texture,de=oe.format,fe=oe.type;if(!Ge.textureFormatReadable(de)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=x.width-V&&N>=0&&N<=x.height-B&&k.readPixels(D,N,V,B,$e.convert(de),$e.convert(fe),X)}finally{let oe=E!==null?Q.get(E).__webglFramebuffer:null;Te.bindFramebuffer(k.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(x,D,N,V,B,X,j){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=Q.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&j!==void 0&&(te=te[j]),te)if(D>=0&&D<=x.width-V&&N>=0&&N<=x.height-B){Te.bindFramebuffer(k.FRAMEBUFFER,te);let oe=x.texture,de=oe.format,fe=oe.type;if(!Ge.textureFormatReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,me),k.bufferData(k.PIXEL_PACK_BUFFER,X.byteLength,k.STREAM_READ),k.readPixels(D,N,V,B,$e.convert(de),$e.convert(fe),0);let xe=E!==null?Q.get(E).__webglFramebuffer:null;Te.bindFramebuffer(k.FRAMEBUFFER,xe);let we=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Bp(k,we,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,me),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,X),k.deleteBuffer(me),k.deleteSync(we),X}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,D=null,N=0){let V=Math.pow(2,-N),B=Math.floor(x.image.width*V),X=Math.floor(x.image.height*V),j=D!==null?D.x:0,te=D!==null?D.y:0;C.setTexture2D(x,0),k.copyTexSubImage2D(k.TEXTURE_2D,N,0,0,j,te,B,X),Te.unbindTexture()};let P=k.createFramebuffer(),H=k.createFramebuffer();this.copyTextureToTexture=function(x,D,N=null,V=null,B=0,X=null){X===null&&(B!==0?(ca("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),X=B,B=0):X=0);let j,te,oe,de,fe,me,xe,we,He,Je=x.isCompressedTexture?x.mipmaps[X]:x.image;if(N!==null)j=N.max.x-N.min.x,te=N.max.y-N.min.y,oe=N.isBox3?N.max.z-N.min.z:1,de=N.min.x,fe=N.min.y,me=N.isBox3?N.min.z:0;else{let Jt=Math.pow(2,-B);j=Math.floor(Je.width*Jt),te=Math.floor(Je.height*Jt),x.isDataArrayTexture?oe=Je.depth:x.isData3DTexture?oe=Math.floor(Je.depth*Jt):oe=1,de=0,fe=0,me=0}V!==null?(xe=V.x,we=V.y,He=V.z):(xe=0,we=0,He=0);let Ye=$e.convert(D.format),ke=$e.convert(D.type),it;D.isData3DTexture?(C.setTexture3D(D,0),it=k.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(C.setTexture2DArray(D,0),it=k.TEXTURE_2D_ARRAY):(C.setTexture2D(D,0),it=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,D.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,D.unpackAlignment);let Ve=k.getParameter(k.UNPACK_ROW_LENGTH),yt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Vt=k.getParameter(k.UNPACK_SKIP_PIXELS),mt=k.getParameter(k.UNPACK_SKIP_ROWS),ft=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Je.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Je.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,de),k.pixelStorei(k.UNPACK_SKIP_ROWS,fe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,me);let je=x.isDataArrayTexture||x.isData3DTexture,Ut=D.isDataArrayTexture||D.isData3DTexture;if(x.isDepthTexture){let Jt=Q.get(x),Tt=Q.get(D),Gt=Q.get(Jt.__renderTarget),Jc=Q.get(Tt.__renderTarget);Te.bindFramebuffer(k.READ_FRAMEBUFFER,Gt.__webglFramebuffer),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,Jc.__webglFramebuffer);for(let As=0;As<oe;As++)je&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Q.get(x).__webglTexture,B,me+As),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Q.get(D).__webglTexture,X,He+As)),k.blitFramebuffer(de,fe,j,te,xe,we,j,te,k.DEPTH_BUFFER_BIT,k.NEAREST);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(B!==0||x.isRenderTargetTexture||Q.has(x)){let Jt=Q.get(x),Tt=Q.get(D);Te.bindFramebuffer(k.READ_FRAMEBUFFER,P),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let Gt=0;Gt<oe;Gt++)je?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.__webglTexture,B,me+Gt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Jt.__webglTexture,B),Ut?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tt.__webglTexture,X,He+Gt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Tt.__webglTexture,X),B!==0?k.blitFramebuffer(de,fe,j,te,xe,we,j,te,k.COLOR_BUFFER_BIT,k.NEAREST):Ut?k.copyTexSubImage3D(it,X,xe,we,He+Gt,de,fe,j,te):k.copyTexSubImage2D(it,X,xe,we,de,fe,j,te);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ut?x.isDataTexture||x.isData3DTexture?k.texSubImage3D(it,X,xe,we,He,j,te,oe,Ye,ke,Je.data):D.isCompressedArrayTexture?k.compressedTexSubImage3D(it,X,xe,we,He,j,te,oe,Ye,Je.data):k.texSubImage3D(it,X,xe,we,He,j,te,oe,Ye,ke,Je):x.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,X,xe,we,j,te,Ye,ke,Je.data):x.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,X,xe,we,Je.width,Je.height,Ye,Je.data):k.texSubImage2D(k.TEXTURE_2D,X,xe,we,j,te,Ye,ke,Je);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ve),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,yt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),k.pixelStorei(k.UNPACK_SKIP_ROWS,mt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ft),X===0&&D.generateMipmaps&&k.generateMipmap(it),Te.unbindTexture()},this.copyTextureToTexture3D=function(x,D,N=null,V=null,B=0){return ca('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,D,N,V,B)},this.initRenderTarget=function(x){Q.get(x).__webglFramebuffer===void 0&&C.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?C.setTextureCube(x,0):x.isData3DTexture?C.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?C.setTexture2DArray(x,0):C.setTexture2D(x,0),Te.unbindTexture()},this.resetState=function(){T=0,I=0,E=null,Te.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function Iu(i){return()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296}var S_=Iu(125079786),Rc=Float32Array.from({length:256*256},()=>S_()*2-1),Pn=i=>Math.max(0,Math.min(1,i));function Zt(i,e,t=255){let n=Math.floor(i),s=Math.floor(e);i-=n,e-=s,i=i*i*(3-2*i),e=e*e*(3-2*e);let r=(s&t)<<8,o=(s+1&t)<<8,a=n&t,c=n+1&t,l=Rc[r+a],u=Rc[o+a];return(1-e)*(l+(Rc[r+c]-l)*i)+e*(u+(Rc[o+c]-u)*i)}function w_(){let e=new Uint8Array(1048576),t=new Float32Array(512*512);for(let s=0;s<512;s++)for(let r=0;r<512;r++){let o=s*512+r,a=r/512,c=s/512,l=Zt(a*8+5,c*8,7),u=Zt(a*16,c*16+3,15),h=Zt(a*32,c*32+11,31),f=Zt(a*64,c*64+67,63),d=Zt(a*128,c*128+51,127),v=Zt(a*256,c*256),g=u*.5+h*.35+f*.24+d*.18+v*.12;e[o*4]=255*Pn(l*.5+.5),e[o*4+1]=255*Pn(.5+l*.32+g*.45);let m=Zt(a*16+g*.48,c*16+l*.9,15);t[o]=Math.abs(m)*.7+Math.abs(u)*.48+Math.abs(h)*.26+Math.abs(f)*.16+Math.abs(d)*.09+v*.055+.72*Math.min(1,Math.abs(m)*13)*.32}for(let s=0;s<512;s++)for(let r=0;r<512;r++){let o=s*512+r;e[o*4+2]=255*Pn(.5+1.35*(t[s*512+(r-1&511)]-t[s*512+(r+1&511)])),e[o*4+3]=255*Pn(.5+1.35*(t[(s-1&511)*512+r]-t[(s+1&511)*512+r]))}let n=new Gn(e,512,512);return n.wrapS=n.wrapT=zn,n.generateMipmaps=!0,n.minFilter=an,n.magFilter=Rt,n.anisotropy=2,n.needsUpdate=!0,n}var Pu=`
uniform sampler2D terrainTex;
uniform vec3 haze, sun;
uniform float distanceRun, day;
varying vec3 p,w;
varying float fade;
vec3 air(vec3 radiance, float dist) {
  vec3 dir=normalize(w-cameraPosition);
  float angle=dot(sun,dir);
  float glare=pow(max(0.,angle),9.);
  float a=1.-exp(-pow(max(0.,dist-46.)*.00155,1.38));
  float seaSmoke=exp(-max(0.,w.y)*.038)*smoothstep(95.,470.,dist);
  vec3 fog=mix(haze*vec3(.26,.325,.42), vec3(.46,.24,.114),glare*.78);
  fog*=.67+.35*max(0.,dir.y+.6);
  vec3 aerial=mix(radiance,fog, min(.93,a+seaSmoke*.096));
  aerial=mix(aerial, mix(haze*vec3(.37,.47,.64),vec3(.59,.347,.17),glare),smoothstep(604.,935.,dist)*.66);
  return (aerial+vec3(.62,.38,.165)*glare*min(1.,dist/680.)*.065)*day;
}`,xm=`
varying vec3 N;
varying vec3 occ;
`,A_=xm+`
attribute vec3 ambient;
varying vec3 p,w;
varying float fade;
void main(){
  N=normal;
  occ=ambient;
  p=position;
  w=(modelMatrix*vec4(position,1.)).xyz;
  float horizon=1.-smoothstep(722.,946.,length(w.xz-cameraPosition.xz));
  w.y=position.y*horizon-4.*(1.-horizon);
  fade=smoothstep(.0,.36,horizon);
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,T_=Pu+xm+`
void main(){
  vec3 nor=normalize(N);
  float dist=length(w-cameraPosition);
  vec3 eye=(cameraPosition-w)/dist;
  vec3 edges=normalize(cross(dFdx(p),dFdy(p)));
  // Receding ridges are cut across three axes to avoid UV stretching.
  vec3 blend=nor*nor; blend*=blend; blend/=dot(blend,vec3(1.));
  vec3 m=p*.039;
  m+=.017*texture2D(terrainTex,vec2(m.x-m.z,m.y+m.z*.36)*.37).rbg;
  m.y+=.28*m.x-.115*m.z;
  vec4 x=texture2D(terrainTex,m.zy*vec2(1.3,.49));
  vec4 y=texture2D(terrainTex,m.xz);
  vec4 z=texture2D(terrainTex,m.xy*vec2(1.35,.44));
  vec4 rock=blend.x*x+blend.y*y+blend.z*z;
  vec3 bump=vec3(x.b-.5,x.a-.5,0.)*blend.x;
  bump=bump.zyx+vec3(y.b-.5,0.,y.a-.5)*blend.y+vec3(z.ba-.5,0.)*blend.z;
  vec2 uv=vec2(p.x+p.z*.85,p.y+p.x*.24-p.z*.17);
  vec4 stria=texture2D(terrainTex,uv*vec2(.019,.153)+.062*rock.g+rock.r*.037+uv.yx*.008);
  vec4 grit=texture2D(terrainTex,vec2(p.x-p.z,m.y*19.+p.z*.6)*.097);
  vec4 lichen=texture2D(terrainTex,vec2(p.x-.41*p.y,p.z+.28*p.y)*.006);
  float splinter=rock.g*.63+grit.g*.28+stria.g*.44+lichen.g*.46;
  float ledge=smoothstep(.56,.95,nor.y+(rock.g-.5)*.41+(lichen.g-.5)*.45);
  float grass=ledge*smoothstep(.24,.5,lichen.g+grit.g*.16)*smoothstep(1.,5.,p.y);
  float snow=smoothstep(73.,112.,p.y+(lichen.g-.5)*65.+(rock.r-.5)*38.)*smoothstep(.42,.83,nor.y+(stria.g-.5)*.44);
  float wet=1.-smoothstep(.4,3.,p.y+rock.g*1.2);
  vec3 granite=mix(vec3(.054,.054,.052),vec3(.205,.203,.184), smoothstep(.49,1.31,splinter));
  granite+=vec3(.057,.044,.03)*smoothstep(.48,.94,lichen.r);
  granite*=.48+stria.r*.27+.52*grit.g;
  granite*=.76+.38*smoothstep(.28,.69,rock.r*.45+stria.g*.55);
  vec4 vein=texture2D(terrainTex,vec2(.12*m.y+.9*m.x-.45*m.z,1.3*m.y+.32*m.z+.011*rock.g));
  granite*=.65+.47*smoothstep(.28,.66,vein.g);
  granite+=vec3(.05,.043,.035)*smoothstep(.6,.81,vein.g+.09*grit.b);
  vec3 alpine=mix(vec3(.027,.046,.022),vec3(.14,.15,.058),smoothstep(.38,1.,lichen.g*.69+grit.g*.32+rock.g*.26));
  vec3 base=mix(granite,alpine,grass);
  float undergrowth=smoothstep(.16,.93,occ.z+rock.g*.38+grit.g*.24-.31);
  base=mix(base,alpine*.55,undergrowth);
  base*=.52+1.61*pow(rock.g,2.);
  float fissure=(.54*grit.g+.36*stria.r+.35*rock.g);
  base*=.79+.43*smoothstep(.37,.74,fissure);
  base=mix(base,vec3(.49,.56,.62),snow)*(1.-.72*wet);
  bump+=vec3(grit.ba-.5,stria.a-.5)*.51+vec3(vein.ba-.5,vein.g-.5)*.54;
  vec3 n=normalize(mix(nor,edges,.48)+bump*(1.04-.68*snow));
  float crown=step(1.5,occ.x);
  float ao=clamp(occ.x-crown*2.,.04,1.);
  float sunVisible=smoothstep(-.07,.10,sun.y-occ.y+(rock.g-.5)*.16);
  float NoL=dot(n,sun);
  float key=max(0.,NoL)*sunVisible*(.74+.35*ao)*(1.-.51*undergrowth);
  float skyLight=(.34+.66*max(0.,n.y));
  vec3 light=vec3(.238,.347,.55)*skyLight*ao;
  light+=vec3(2.5,1.36,.63)*key;
  light+=vec3(.14,.078,.042)*sunVisible*max(0.,nor.y);
  vec3 H=normalize(sun+eye);
  float rim=pow(clamp(dot(H,n),0.,1.),32.)*(.11+wet*.32);
  vec3 col=base*light+vec3(1.6,1.,.53)*rim*sunVisible;
  col*=.57+.43*ao;
  // Warm glancing light bleeds onto a thin scattering layer at the ridge.
  float glint=pow(1.-clamp(dot(nor,eye),0.,1.),3.)*smoothstep(-.64,.4,dot(nor,sun));
  col+=vec3(.123,.076,.036)*glint*sunVisible*(.59+rock.g);
  vec3 needles=vec3(.027,.046,.029)*(.28+ao*.9)+vec3(.155,.112,.049)*sunVisible*ao*ao;
  col=mix(col,needles*ao,crown);
  col=air(col,dist);
  gl_FragColor=vec4(col,fade);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,E_=`
varying vec3 p,w;
varying float fade;
varying float blocked;
attribute float shadow;
void main(){
 p=position;
 blocked=shadow;
 w=(modelMatrix*vec4(position.x,.16,position.z,1.)).xyz;
 fade=1.-smoothstep(330.,615.,length(w-cameraPosition));
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,C_=Pu+`
varying float blocked;
void main(){
 float d=max(0.,-p.y);
 float t=distanceRun*.034;
 vec2 uv=p.xz;
 vec4 layers=texture2D(terrainTex,uv*.019+t*vec2(.009,.012));
 vec4 micro=texture2D(terrainTex,uv*.075-t*vec2(.01,.015)+layers.r*.018);
 vec4 wave=texture2D(terrainTex,uv*.055+t*vec2(.014,-.008)+layers.rg*.075);
 float reach=1.-smoothstep(0.,10.,d);
 float breaking=.5+.5*cos(t*2.5+d*1.7+layers.r*4.);
 float lace=layers.g*.56+wave.g*.69+micro.g*.56+breaking*.21;
 float splash=smoothstep(.38,.76,micro.g*.71+wave.g*.48);
 float white=smoothstep(.89,1.26,lace+.48*reach-.083*d)*(.18+.64*micro.r+.22*splash);
 float shade=smoothstep(.11,.54,blocked);
 vec3 teal=mix(vec3(.021,.21,.207),vec3(.003,.019,.031),shade);
 vec3 surf=mix(vec3(.8,.91,.91),vec3(.26,.42,.5),shade);
 vec3 col=mix(teal,surf,white);
 float a=max(white,.36*reach*reach) * fade;
 if(p.y< -60.){
   float dim=clamp(blocked*(.89+layers.g*.22),0.,1.);
   col=vec3(.008,.031,.055);
   a=fade*dim*(.795+.135*wave.r);
   shade=.95;
 }
 gl_FragColor=vec4(mix(air(col,length(w-cameraPosition)),col,shade*.67),a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,R_=`
varying vec3 p,w;
varying float fade;
varying vec2 q;
void main(){
 p=position;
 w=(modelMatrix*vec4(position,1.)).xyz;
 q=uv*2.-1.;
 fade=smoothstep(36.,165.,length(w-cameraPosition))*(1.-smoothstep(332.,597.,length(w-cameraPosition)));
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,I_=Pu+`
varying vec2 q;
void main(){
 vec2 uv=vec2(p.x+p.z*.9,p.y);
 float t=distanceRun*.03;
 vec4 large=texture2D(terrainTex,uv*vec2(.0022,.005)+.006*t);
 vec4 small=texture2D(terrainTex,uv*vec2(.008,.017)+large.r*.054+t*vec2(.009,.004));
 float opacity=smoothstep(.3,.94,large.g*.74+small.g*.57);
 opacity*=pow(max(0.,1.-dot(q,q)),1.78)*fade;
 vec3 c=mix(vec3(.15,.21,.29),vec3(.75,.52,.29),pow(max(0.,dot(normalize(w-cameraPosition),sun)),6.));
 gl_FragColor=vec4(air(c,length(w-cameraPosition)),opacity*.34);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function P_(i,e,t,n,s,r){let o=Iu(i),a=s+1,c=r+1,l=a*c,u=new Float32Array(l),h=new Float32Array(l*3),f=e*2/s,d=t*2/r,v=o()*230,g=o()*230,m=o()*.68-.34,p=.06+o()*.18,b=.45+o()*.25,M=e>200,_=i>>>29,R=_===2||_===4,T=_===0||_===3,I=_===1||_===7;for(let ve=0;ve<c;ve++)for(let Ce=0;Ce<a;Ce++){let ne=Ce*2/s-1,ie=ve*2/r-1,ue=Ce+ve*a,he=v+ne,be=g+ie,Ae=ne+m*ie+Zt(he*3.5,be*3.3)*.12+Zt(he*7,be*7)*.064+Zt(he*18,be*24)*.026,ge=ie+Zt(be*2.6,he*3.7)*.129+Zt(be*11,he*7)*.047,_e=Math.sqrt(Ae*Ae*1.2+ge*ge*.79),ye=1-_e*1.37;R&&(ye=1-Math.sqrt(Ae*Ae*2.13+ge*ge*1.53)),T&&(ye=1-Math.sqrt(Ae*Ae*1.49+ge*ge*1.47)-.38*Math.max(0,1-_e*2.27)),I&&(ye=Math.max(ye*.74,.86-Math.sqrt((Ae-.17)**2*2.81+(ge-.24)**2*3.92)));let Ee=.34,k=2,dt=1,Ne=0;for(let w=0;w<6;w++){let G=1-Math.abs(Zt((he-be*.28)*k,(be+he*.28)*k*1.07)),se=dt*G*G;dt=Pn(se*2.15),Ne+=(se-.53)*Ee,Ee*=.505,k*=2.114}ye+=Ne*b+.115*Zt(he*2.5,be*3.45)+.038*Zt(he*15,be*21)+.025*Zt(he*31,be*32),ye=Math.min(ye,(1-Math.max(Math.abs(ne),Math.abs(ie)))*1.56-.17);let Ge=Math.max(0,ye);R&&(Ge=Math.min(1,Ge*1.23)*.76),M&&I&&(Ge*=1.18),T&&(Ge*=1+.14*Math.sin(.88+be*7.4));let Te=p*Pn((Ge-.045)*5),Qe=ye<0?Math.max(-42,ye*e*.71):0,Q=Zt(Ae*34+g,ge*36+v)*1.32+Zt(Ae*18,ge*22)*1.19,C=(Te+(1-p)*Ge)*(1+Ne*.3)*n+Qe+Q;u[ue]=C,h[ue*3]=ne*e,h[ue*3+1]=C,h[ue*3+2]=ie*t}let E=new Float32Array(l*2),A=new Float32Array(l),S=[],L=[],W=.45*d/f,U=[1,-1,a,-a,a-1,a+1,1-a,-1-a],O=[f,f,d,d,...new Array(4).fill(Math.hypot(f,d))];for(let ve=0;ve<c;ve++)for(let Ce=0;Ce<a;Ce++){let ne=Ce+ve*a,ie=u[ne],ue=Math.max(0,ie),he=-1;for(let Ae=1;Ae<=ve;Ae+=1+(Ae>>4)){let ge=Ce+W*Ae,_e=ge|0;if(_e>=s)break;let ye=(ve-Ae)*a+_e,Ee=u[ye]+(u[ye+1]-u[ye])*(ge-_e);he=Math.max(he,(Ee-ue)/(d*Ae*1.07))}if(E[ne*2+1]=Math.min(1,he),A[ne]=Pn((he-.15)*2.7)*Pn((r-ve)*.113)*Pn(Ce*.13)*Pn((s-Ce)*.13),ie<-7)continue;let be=0;for(let Ae=0;Ae<8;Ae++){let ge=0;for(let _e=1;_e<30;_e*=2){let ye=ne+U[Ae]*_e;if(ye<0||ye>=l||Math.abs(Ce-ye%a)>_e)break;ge=Math.max(ge,(u[ye]-ie)/(_e*O[Ae]))}be+=ge/Math.sqrt(1+ge*ge)}E[ne*2]=1-be*.136}for(let ve=0;ve<r;ve++)for(let Ce=0;Ce<s;Ce++){let ne=Ce+ve*a,ie=ne+a,ue=ne+1,he=ie+1,be=Math.min(u[ne],u[ie],u[ue],u[he]),Ae=Math.max(u[ne],u[ie],u[ue],u[he]);Ae>-.25&&(Math.abs(u[ne]-u[he])<Math.abs(u[ie]-u[ue])?S.push(ne,ie,he,ne,he,ue):S.push(ne,ie,ue,ie,he,ue)),be<.5&&Ae>-13&&L.push(ne,ie,ue,ie,he,ue)}let z=new Nt,F=new Nt,J=Array.from(h),q=[];for(let ve=0;ve<l;ve++)q.push(E[2*ve],E[2*ve+1],0);let ee=Array.from(h),K=Array.from(A),Me=S.length;if(!M){let ne=new Float32Array(166).fill(-1e4),ie=new Float32Array(166).fill(1e4),ue=[],he=.91192151,be=.41036468;for(let ge=0;ge<l;ge++){let _e=u[ge];if(_e<0)continue;let ye=h[3*ge],Ee=h[3*ge+2],k=Math.round((ye*he+Ee*be)/2.65)+166/2,dt=Ee*he-ye*be;ne[k]=Math.max(ne[k],dt+Math.min(318,_e*4.8)),ie[k]=Math.min(ie[k],dt)}let Ae=-1;for(let ge=2;ge<164;ge++){let _e=(ge-83)*2.65,ye=Math.max(ne[ge-1],ne[ge],ne[ge+1]),Ee=Math.min(ie[ge-1],ie[ge],ie[ge+1]);if(Ee>ye){Ae=-1;continue}let k=0;for(let Te=-5;Te<=5;Te++){let Qe=ge+Te;Qe>=0&&Qe<166&&(k+=Pn((ne[Qe]-ie[Qe])/92)*(6-Math.abs(Te)))}let dt=Pn((ye-Ee)/110)*Pn((k-4)/29),Ne=Math.min(64,(ye-Ee)*.47),Ge=ee.length/3;for(let[Te,Qe]of[[Ee,0],[Ee+Ne*.28,1],[ye-Ne,.87],[ye-Ne*.27,.47],[ye+Ne*.3,0]])ee.push(_e*he-Te*be,-82,_e*be+Te*he),K.push(Qe*dt);if(Ae>=0)for(let Te=0;Te<4;Te++)ue.push(Ae+Te,Ae+Te+1,Ge+Te,Ge+Te,Ae+Te+1,Ge+Te+1);Ae=Ge}if(L.unshift(...ue),!Ze)for(let ge=1;ge<r-1;ge++)for(let _e=1;_e<s-1;_e++){let ye=_e+ge*a,Ee=h[3*ye],k=u[ye],dt=h[3*ye+2],Ne=E[2*ye+1],Ge=E[2*ye];if(k>3.2&&k<48&&Math.abs(u[ye+1]-k)<f*.89&&Math.abs(u[ye+a]-k)<d*.67&&Zt(Ee*.08+v,dt*.07+g)>-.17){let Te=Math.abs(k-u[ye+a+1])<Math.abs(u[ye+a]-u[ye+1]);q[ye*3+2]=.93,q[(ye+1)*3+2]=Math.max(q[(ye+1)*3+2],.67),q[(ye+a)*3+2]=Math.max(q[(ye+a)*3+2],.71),q[(ye+a+1)*3+2]=Math.max(q[(ye+a+1)*3+2],.61);for(let Qe=0;Qe<5;Qe++){let Q=o(),C=o(),w=Ee+Q*f,G=dt+C*d,se=k,le=u[ye+1],ce=u[ye+a],ze=u[ye+a+1],Re=Te?Q>C?se*(1-Q)+le*(Q-C)+ze*C:se*(1-C)+ce*(C-Q)+ze*Q:Q+C<1?se*(1-Q-C)+le*Q+ce*C:le*(1-C)+ce*(1-Q)+ze*(Q+C-1),Le=.52+o()*1.22,lt=Le*(.132+.11*o()),Se=J.length/3;J.push(w-lt,Re-.52,G,w+lt,Re-.52,G,w,Re+Le,G),q.push(2.05,Ne,0,2.18,Ne,0,2+(Ge+.18)*(.47+.68*o()),Ne,0),S.push(Se,Se+1,Se+2)}}if(k<.6&&k>-9.4&&o()<.115)for(let Te=0;Te<3;Te++){let Qe=Ee+(o()-.5)*5,Q=dt+(o()-.5)*5,C=(.26+o()*1.76)*(Te===0?1.46:.6),w=J.length/3,G=o()*2,se=C*(.27+o()*.72);J.push(Qe+C*.2,se,Q),q.push(.5,Ne,0);for(let le=0;le<5;le++){let ce=le*1.256637+G;J.push(Qe+C*Math.cos(ce),-.19,Q+C*.84*Math.sin(ce)),q.push(.25,Ne,0),S.push(w,w+1+(le+1)%5,w+1+le)}}}}return z.setAttribute("position",new wt(J,3)),z.setAttribute("ambient",new wt(q,3)),z.userData.groundCount=Me,z.setIndex(S),z.computeVertexNormals(),z.computeBoundingSphere(),F.setAttribute("position",new wt(ee,3)),F.setAttribute("shadow",new wt(K,1)),F.setIndex(L),F.computeBoundingSphere(),{geo:z,foamGeo:F}}function _m(i){let e={terrainTex:{value:w_()},distanceRun:{value:0},day:{value:1},sun:{value:new Z(.38,.22,-1).normalize()},haze:{value:new Ke(.32,.425,.55)}},t=new It({vertexShader:A_,fragmentShader:T_,uniforms:e,transparent:!0,depthWrite:!0}),n=new It({vertexShader:E_,fragmentShader:C_,uniforms:e,transparent:!0,depthWrite:!1}),s=new It({vertexShader:R_,fragmentShader:I_,uniforms:e,transparent:!0,depthWrite:!1}),r=2470,o=[],a=Iu(134142);function c(u,h,f,d,v,g){let m=a()*4294967296|0,{geo:p,foamGeo:b}=P_(m,f,d,v,Ze?g?25:41:g?62:90,Ze?g?27:48:g?67:109),M=new pt(p,t);M.name="Fjord "+o.length,M.position.x=u,M.renderOrder=-8,i.add(M);let _=new pt(b,n);_.position.x=u,_.renderOrder=-7,i.add(_);let R=new pt(new fn(f*2.55,Math.min(67,v*.54),1,1),s);R.rotation.y=-Math.sign(u)*.49,R.position.set(u*.82,v*(.15+a()*.26),0),R.renderOrder=-6,i.add(R),o.push({cliff:M,fringe:_,cloud:R,rx:f,rz:d,z:h})}for(let u of[-1,1]){for(let h=0;h<9;h++){let f=h*r/9+(u<0?137:209)+a()*79-38,d=77+a()*62,v=84+a()*96,g=24+a()*71;c(u*(63+d+a()*26),f,d,v,g,!1)}for(let h=0;h<6;h++){let f=h*r/6+a()*170,d=213+a()*91,v=199+a()*148,g=68+a()*110;c(u*(163+d+a()*113),f,d,v,g,!0)}}let l=(u,h=0,f,d=1)=>{e.distanceRun.value=u,e.day.value=d,f&&e.sun.value.copy(f);for(let{cliff:v,fringe:g,cloud:m,rx:p,rz:b,z:M}of o){let _=u-M,R=_-Math.floor((_+r-450)/r)*r,T=Math.max(0,Math.abs(v.position.x-h)-p),I=Math.max(0,-R-b);v.visible=T*T+I*I<(Ze?762:946)**2&&R-b<18;let E=v.geometry;E.setDrawRange(0,Ze||I>466?E.userData.groundCount:E.index.count),g.visible=v.visible&&R+b>=(Ze?-390:-917)&&p<200,m.visible=v.visible&&R+b>=(Ze?-312:-558)&&p<200&&p>94,v.position.z=g.position.z=R,m.position.z=R+b*.42}};return l.fog=e.haze.value,l(0),l}function ua(i,e){e=Math.round(Math.sqrt(i.byteLength/4));let t=new Gn(new Uint8Array(i),e,e);return t.generateMipmaps=!0,t.minFilter=an,t.magFilter=Rt,t.wrapS=t.wrapT=zn,t.anisotropy=Ze?1:4,t.needsUpdate=!0,t}function Mm(i,e){let t=new Vn,n=new Ft(50,1,.5,5400),s=new Z(.45,.17,-1).normalize(),r={zone:{value:0},storm:{value:0},dusk:{value:0},sky:{value:i},waves:{value:ua(e,768)},clock:{value:0},dist:{value:0},sun:{value:s},day:{value:1},flight:{value:0}},o=`
 varying vec3 w;
 void main(){
 vec4 P=modelMatrix*vec4(position,1.);w=P.xyz;
 gl_Position=projectionMatrix*viewMatrix*P;
 }`,a=(Ze?`#define FAST
`:"")+`
 varying vec3 w;
 uniform sampler2D sky,waves;
 uniform vec3 sun;
 uniform float clock,dist,day,flight,storm,dusk,zone;
 vec3 biome(vec3 color,vec3 d,float glint){
   if(zone<.5)return color;
   float l=dot(color,vec3(.24,.58,.18));
   float x=d.x*5.7+.27*clock;
   float v=abs(d.y);
   if(zone<1.5){
     float lat=.19+.065*sin(x+.4*sin(2.5*x))+.1*cos(.8*x);
     float w=abs(v-lat+glint*.29);
     vec3 curtain=mix(vec3(.045,.6,.51),vec3(.24,.07,.45),smoothstep(.12,.34,v));
     vec3 result=vec3(.049,.21,.38)*l+vec3(.009,.064,.152)*min(1.,color.b*2.);
     result+=curtain*(.3+.13*sin(8.*x+v*6.)+.21*cos(1.7*x))*exp(-w*13.)*(1.-smoothstep(.12,.43,v));
     return result+vec3(.08,.94,.7)*glint*.41;
   }
   float rim=exp(-v*9.);
   vec3 rock=vec3(.57,.26,.31)*l+vec3(.011,.004,.026)+color*vec3(.22,.1,.085);
   return rock+vec3(1.,.24,.045)*(rim*.28+glint*.75);
 }
 vec3 skyAt(vec3 d){
     vec2 uv=vec2(atan(d.x,-d.z)*.485,asin(clamp(d.y,-1.,1.))*1.16);
     vec3 col=texture2D(sky,uv+vec2(.5,.215)).rgb;
     col=mix(col,vec3(.51,.73,1.)*dot(col,vec3(.3,.42,.18)),storm);
     col*=mix(vec3(1.),vec3(1.21,.71,.62),dusk);
     return col*(.81+.7*pow(max(col.r,col.g),4.));
 }`,c=new pt(new Wo(3250,40,24),new It({uniforms:r,side:nn,depthWrite:!1,vertexShader:o,fragmentShader:a+`
     void main(){
       vec3 d=normalize(w-cameraPosition);
       #ifdef FAST
       // Overlap ocean at peak camera height to avoid a subpixel gap.
       if(d.y<-.058)discard;
       #endif
       float radius=length(d-sun);
       vec3 col=skyAt(d);
       vec3 farFog=mix(vec3(.20,.275,.37),vec3(.72,.46,.26),pow(max(0.,dot(d,sun)),8.));
       col=mix(col,col*.49+.51*farFog,1.-smoothstep(-.028,.003,d.y));
       col+=(1.-storm)*vec3(1.,.62,.22)*(.047/(.023+radius)*exp(-radius*10.)+3.*exp(-radius*radius*1900.));
       col=biome(col,d,0.);
       gl_FragColor=vec4(col*day*(1.-.23*flight),1.);
     }`}));c.renderOrder=-20,t.add(c);let l=new pt(new fn(4200,4200,1,1),new It({uniforms:r,vertexShader:o,fragmentShader:a+`
    void main(){
      vec3 d=w-cameraPosition;
      float range=length(d);
      vec3 V=-d/range;
      vec2 u=w.xz-vec2(0.,dist);
      float t=clock;
      vec4 a=texture2D(waves,u*.0056+vec2(.003,.016)*t)-.5;
      vec2 q=u+1.4*a.xy;
      vec4 b=texture2D(waves,q*.018+vec2(-.013,.023)*t)-.5;
      vec4 c=texture2D(waves,mat2(.87,.49,-.49,.87)*q*.047+vec2(.028,-.04)*t)-.5;
      vec4 f=texture2D(waves,u*.00088+vec2(.001,.002)*t)-.5;
      float cloud=smoothstep(-.26,.23,f.a+.43*f.z+.27*a.a);
      vec2 N=(a.xy*.45+b.xy*.4+c.xy*.33+f.xy*.126);
      N*=.84+.5*f.a;
      vec3 n=normalize(vec3(N.x,1.,N.y));
      vec3 refl=reflect(-V,n);
      float fres=.021+.979*pow(1.-clamp(dot(n,V),0.,1.),4.42);
      float altitude=clamp(refl.y,0.,1.);
      vec3 skyCol=mix(vec3(.51,.6,.72),vec3(.064,.179,.38),smoothstep(-.12,.66,altitude));
      float gleam=max(0.,dot(refl,sun));
      float warmth=pow(gleam,14.);
      vec3 gold=mix(vec3(1.,.54,.21),vec3(.16,.26,.46),storm);
      skyCol=skyCol*(.6+.51*cloud)+gold*warmth*.85;
      vec3 water=vec3(.006,.044,.074)+vec3(.009,.053,.065)*clamp(.52+a.z+.6*b.z+.51*a.y+.75*f.a,0.,1.);
      vec3 col=mix(water,skyCol,fres);
      float m=1.-smoothstep(220.,1030.,range);
      #ifdef FAST
      float g2=gleam*gleam;
      float g4=g2*g2;float g8=g4*g4;float g16=g8*g8;float g32=g16*g16;float g64=g32*g32;
      float glitter=(.24+cloud*.76)*(.047*g16+2.1*g64*g64+11.*pow(g64,15.))*m;
      #else
      float glitter=(.24+cloud*.76)*(.047*pow(gleam,22.)+2.1*pow(gleam,173.)+15.*pow(gleam,1150.));
      #endif
      col+=gold*glitter*m;
      float cap=a.z+b.z*.81+c.z*.6+.62*f.a+(.33-a.y)*.28;
      float foam=smoothstep(.52,.8,cap)*smoothstep(-.09,.25,c.w+b.w+a.w);
      col=mix(col,vec3(.56,.7,.75),foam*.82);
      col*=.68+.45*cloud;
      col*=1.-flight*.42;
      float haze=1.-exp(-.00157*max(0.,range-90.));
      vec3 fog=mix(vec3(.20,.275,.37),vec3(.72,.46,.26),pow(max(0.,dot(-V,sun)),8.));
      col=mix(col,fog,haze*.58);
      if(range>350.){
        float band=smoothstep(350.,1730.,range);
        col=mix(col,skyAt(-V)*.49+fog*.51,band);
        col+=gold*.024*pow(gleam,32.)*m;
      }
      col*=mix(vec3(1.),vec3(.71,.88,1.26),storm*(1.-smoothstep(370.,1610.,range)));
      col*=mix(vec3(1.),vec3(1.27,.83,.83),dusk*(1.-smoothstep(370.,1610.,range)));
      col=biome(col,-V,max(0.,N.x*.15+N.y*.064));
      gl_FragColor=vec4(col*day*(1.-.23*flight),1.);
    }`}));l.rotation.x=-Math.PI*.5,l.renderOrder=-10,t.add(l);let u=_m(t);u.fog.setRGB(.31,.356,.398);let h=new Z;function f(d,v,g,m,p,b,M,_,R,T,I,E){return r.zone.value=E,E===1?u.fog.setRGB(.075,.255,.345):E===2?u.fog.setRGB(.485,.185,.145):u.fog.setRGB(.31,.356,.398),r.storm.value=R,r.dusk.value=T,r.clock.value=g,r.dist.value=m,r.day.value=_,r.flight.value=p,n.aspect=v,n.position.set(b,78+12*p-38*R+Math.sin(I*.127)*13*p+2*Math.sin(g*.39),0),n.rotation.order="YXZ",n.rotation.set(-.072-.254*p+.085*R-.056*T+.009*Math.sin(g*.32),.026*Math.sin(g*.18)-b*.002+Math.sin(I*.15)*.054,M),n.updateProjectionMatrix(),u(m,b,s,_*(E===1?.52:E===2?.69:1)),d.render(t,n),h.copy(s).multiplyScalar(2200).add(n.position).project(n),h}return{scene:t,cam:n,draw:f}}var L_=`
attribute vec4 xywh,col,param; varying vec2 st;varying vec4 tint; varying vec3 opt;uniform float ratio;
void main(){
 st=uv*2.-1.;
 tint=col; opt=param.yzw;
 float c=cos(param.x),s=sin(param.x);
 vec2 p=st*xywh.zw*.5;
 vec2 q=vec2(c*p.x-s*p.y,s*p.x+c*p.y)+xywh.xy;
 gl_Position=vec4(q.x*.02/ratio,1.-q.y*.02,0.,1.);
}`,D_=`
uniform sampler2D tex;varying vec2 st; varying vec4 tint;varying vec3 opt;
void main(){
 vec2 uv=st;
 float r=length(uv),x=abs(uv.x),y=abs(uv.y);
 float a=tint.w;
 vec3 col=tint.rgb;
 float k=opt.x,u=opt.y;
 if(k<.5){
   a*=max(0.,1.-r)*exp(-r*r*4.);
 }else if(k<1.5){
   // One oriented quad, four silhouettes. The tip is at uv.y = -1.
   float seeker=step(1.,opt.z);
   float t=uv.y*.5+.5,tail=1.-t;
   float fade=smoothstep(.0,.15,t)*(1.-smoothstep(.38,1.,t));
   float edge=0.,line=0.;
   vec3 rim=col,hot=vec3(3.1,3.6,4.);
   if(u<.5){
     float d=x/max(.02,1.-uv.y*.64);
     float m=(1.-smoothstep(.55,1.,y))*(1.-uv.y*.42);
     a*=m*(exp(-d*4.6)+.77*(1.-smoothstep(.035,.163,d)))*(1.-x*x);
     col=mix(col,hot,(1.-smoothstep(.04,.123,d))*.84);
   }else{
     float blade=smoothstep(.0,.24,t)*(1.-smoothstep(.24,.78,t));
     if(u<1.5){
       // Forked emerald ribbons.
       float fork=.04+.58*smoothstep(.13,.86,t);
       edge=(1.-smoothstep(.015,.139,abs(x-fork)))*smoothstep(.11,.41,t);
       line=(1.-smoothstep(.036,.158,x))*(1.-smoothstep(.24,.59,t));
       rim=vec3(.023,2.11,1.61);hot=vec3(1.8,3.42,2.75);
     }else if(u<2.5){
       // A low-cost zigzag corona. Phase advances with projectile age.
       float v=fract(opt.z)+uv.x*.29;
       float path=abs(fract(v+2.29*t)-.5)+.45*abs(fract(5.64*t-v)-.5);
       float wire=(.16+.58*path)*smoothstep(.02,.31,t);
       edge=(1.-smoothstep(.01,.115,abs(x-wire)))*.94;
       line=(1.-smoothstep(.019,.15,x))*(.74+.26*blade);
       rim=vec3(2.12,.27,3.67);hot=vec3(3.25,2.21,4.);
     }else{
       // A long platinum point inside a narrow golden kite.
       float charge=step(3.5,u);
       float distance=abs(x-.384*blade);
       edge=(1.-smoothstep(.012,.125,distance))*smoothstep(.11,.35,t);
       line=1.-smoothstep(.01,.055+.127*blade,x);
       float wing=abs(x-(.46+.24*smoothstep(.34,.52,t)));
       edge+=charge*(1.-smoothstep(.012,.103,wing))*smoothstep(.32,.48,t)*(1.-smoothstep(.5,.74,t));
       rim=vec3(3.25,1.82,.056);hot=vec3(3.62,3.34,2.21+charge*.86);
     }
     col=fade*(col*(.61*exp(-x*4.8)+.26*blade*exp(-x*2.1))+line*hot+edge*rim);
   }
   // Seekers carry the same colours, with a distinct swept collar.
   float crest=abs(x-.576*smoothstep(.074,.37,t));
   col+=tint.rgb*seeker*(1.-smoothstep(.01,.13,crest))*smoothstep(.08,.26,t)*(1.-smoothstep(.32,.48,t));
 }else if(k<2.5){
   // Volumetric fire that rolls into cooler soot
   vec2 q=uv*(.111+.028*u)+vec2(opt.z,u*.151);
   vec4 n=texture2D(tex,q);
   vec4 n2=texture2D(tex,2.6*q+n.aa*.083-u*.2);
   float billow=(n.a-.5)*.51+(n.g-.5)*.38+(n2.r-.5)*.26;
   float d=r+.88*billow;
   float nu=smoothstep(.24,.82,n.r*.54+n2.a*.37+n2.g*.2);
   float heat=clamp(1.09-d*.67-u*1.36+nu*.47,0.,1.);
   vec3 hot=vec3(4.5,.48,.043)*pow(heat,3.)+vec3(3.7,3.45,1.91)*pow(heat,8.);
   vec3 cold=mix(vec3(.012,.014,.017),vec3(.244,.223,.2),nu*(.4+.38*uv.x-.25*uv.y));
   col=hot+cold;
   a*=(1.-smoothstep(.5,.92,d))*(1.-smoothstep(.68,1.,r))*(1.-smoothstep(.38,1.,u));
 }else if(k<3.5){
   float d=abs(r-.82)/max(.012,opt.z);
   a*=exp(-d*d*2.)+.32*exp(-d*.24);
 }else if(k<4.5){
   // Distinct threat silhouette, bright centre, red outer shell
   float core=1.-smoothstep(.142,.255,r);
   col=mix(col,vec3(4.,2.61,.96),core);
   a*=(1.-smoothstep(.272,.36,r))+.65*exp(-r*5.1);
 }else if(k<5.5){
   a*=pow(max(0.,1.-x),3.)*max(0.,1.-y*y);
 }else if(k<6.5){
   a*=smoothstep(-1.,-.81,uv.y)*(1.-smoothstep(.41,1.,uv.y))*(.14+.67*smoothstep(.91,.99,x));
 }else if(k<7.5){
   float c=texture2D(tex,vec2(uv.x*.15,uv.y*.12+opt.z)).a;
   a*=pow(max(0.,1.-x),1.6)*(1.-y*y)*c;
 }else if(k<8.5){
   // Tapered sparks with a white leading edge, then a copper tail.
   float along=uv.y*.5+.5;
   float d=abs(uv.x)/(.23+.77*along);
   a*=exp(-3.*d*d)*smoothstep(0.,.88,along)*(1.-smoothstep(.77,1.,along));
   col+=vec3(2.4,2.1,1.7)*smoothstep(.50,.88,along)*(1.-u);
 }else if(k<9.5){
   // A dark, irregular spinning sliver with a glint on the sheared face.
   float d=max(abs(uv.x+uv.y*.26)*.95,abs(uv.y-.25*uv.x));
   a*=(1.-smoothstep(.67,1.,d))*(1.-smoothstep(.75,1.,x));
   col=mix(col,vec3(1.61,1.1,.58),u*(.24+.76*smoothstep(.01,.51,uv.x)));
 }else if(k<10.5){
   vec2 d=uv+vec2(.1*u,-.18*u);
   vec4 t=texture2D(tex,d*.13+opt.z);
   float shade=texture2D(tex,d*.31+t.ag*.06).r;
   float noise=(shade-.5)*.29+(t.a-.5)*.48;
   a*=(1.-smoothstep(.18,.94,r+noise))*(1.-smoothstep(.66,1.,r));
   col+=vec3(.256,.215,.189)*max(.0,noise+.38*uv.x-.15*uv.y);
 }else if(k<11.5){
   // An arc only on the contacted portion of a shield.
   float band=abs(r-.86);
   a*=exp(-band*32.)*smoothstep(.03,.89,uv.y)*(1.-smoothstep(.9,1.,r));
 }
 ${kf}
 if(k>2.5&&k<4.5)a*=1.-smoothstep(.87,1.,r);
 gl_FragColor=vec4(col,clamp(a,0.,1.));
}`;function fa(i,e,t,n){let s=new fn(2,2),r=new Qo;r.index=s.index;for(let v of["position","uv"])r.setAttribute(v,s.getAttribute(v));let o=2200,a=["xywh","col","param"].map(v=>{let g=new xi(new Float32Array(o*4),4).setUsage(la);return r.setAttribute(v,g),g}),c={tex:{value:e},ratio:{value:1.6}},l=new It({uniforms:c,side:Xt,depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:L_,fragmentShader:D_,blending:t?Wi:ys});l.forceSinglePass=!0;let u=new pt(r,l);u.frustumCulled=!1,u.renderOrder=n,i.add(u);let h=0;function f(v,g,m,p,b,M,_,R,T=0,I=0){h>=o||R<=0||(a[0].setXYZW(h,g,m,p,b),a[1].setXYZW(h,_[0],_[1],_[2],R),a[2].setXYZW(h,M,v,T,I),h++)}function d(v){c.ratio.value=v,r.instanceCount=h,u.visible=h!==0;for(let g of a)g.clearUpdateRanges(),g.addUpdateRange(0,h*4),g.needsUpdate=!0;h=0}return{add:f,flush:d}}var js=[.05,1.43,3.13];var Ic=[2.6,.036,.004],jr=[3,.58,.036],bm=[2.89,.216,.012],Sm=[.065,1.52,1.76],N_=[2.8,.026,.085],Lu=[1,1,1],Nu=[.003,.005,.009],U_=[js,[.047,2.12,2.5],[1.04,.19,2.93],[3.17,.78,.064]],Ln=Math.random,wm=2*Math.PI;function Em(i){let e=new Vn,t=new ks,n=ua(i,512),s=new Vn,r=fa(s,n,!0,1),o=fa(s,n,!1,2),a=fa(e,n,!0,1),c=fa(e,n,!1,2),l=fa(e,n,!0,3),u=c.add,h=a.add,f=js,d=0;function v(S){d=Number.isInteger(S)&&S>=0&&S<=3?S:0,f=U_[d]}let g=za(Ze),m=[],p=[],b=[],M=0,_=Array.from({length:459},()=>({x:(Ln()-.5)*240,y:Ln(),w:.035+Ln()*.14,v:.31+Ln()*.7}));function R(){g.reset(),m=[],p=[],b=[],M=0}function T(S){let{x:L,y:W,type:U,kind:O}=S;if(U==="hit"||U==="deflect")return g.event(S);let z=O==="boss"&&U==="kill"||U==="lost";if(U==="kill"||U==="hurt"||U==="lost"||U==="phase"){let F=z?3.24:O==="heavy"||U==="phase"?1.35:1;for(let J=0;J<(Ze?z?8:3:z?18:6);J++){let q=Ln()*wm,ee=Ln()*6.5*F;m.push({x:L,y:W,vx:Math.sin(q)*ee,vy:Math.cos(q)*ee,a:q,s:(6+Ln()*7)*F,u:-(z?.79:.18)*Ln(),len:.61+Ln()*.38})}for(let J=0;J<(Ze?z?44:16:z?123:36);J++){let q=Ln()*wm,ee=(12+Ln()*33)*Math.sqrt(F);p.push({x:L,y:W,vx:Math.cos(q)*ee,vy:Math.sin(q)*ee,u:0,len:(Ln()*.64+.21)*Math.sqrt(F),w:.044+Ln()*.23})}m.push({x:L,y:W,s:F,u:0,len:.51,flash:!0,rupture:U==="kill"&&!z})}else U==="pickup"&&m.push({x:L,y:W,s:19,u:0,len:.35,pulse:!0})}function I(S,L){if(!L)return;g.advance(S,L);let W=Ze?230:850;p.length>W&&p.splice(0,p.length-W);for(let z of m)z.u+=S/z.len;let U=Math.exp(-S*2.85),O=Math.exp(-S*2.74);for(let z of p)z.u+=S/z.len,z.x+=z.vx*S,z.y+=z.vy*S,z.vy+=S*22,z.vx*=U,z.vy*=O;m=m.filter(z=>z.u<1),p=p.filter(z=>z.u<1);for(let z of b)z.y+=S*61,z.u+=S;for(;b.length&&b[0].u>.385;)b.shift();M+=S,M>(Ze?.026:.012)&&(M=0,b.push({x:L.player.x,y:L.player.y+3.13,u:0}))}function E(S,L,W,U,O,z,F,J=0){let q=0;for(let ee of _){if(++q>(Ze?46+J*132:98+J*361))break;let K=(ee.y+F*.017*ee.v)%1,Me=ee.x*(.3+.9*K),ve=3+K*108,Ce=-Math.atan2(ee.x*.84,111);Math.abs(Me)>L*54||o.add(5,Me,ve,ee.w*(1+K),(.6+(6+4*J)*ee.v)*(.4+K),Ce+.132*J,Lu,(.055+J*.189)*K*(.32+.68*U))}if(z){Oa(z,!0,o.add);for(let ee of z.enemies){let K=ee.width,Me=ee.type==="boss";r.add(0,ee.px-K*.23,ee.py+K*.52,K*1.39,K*.52,0,Nu,Me?.48:.39);for(let ve of[-1,1]){let Ce=ee.px+ve*K*(Me?.264:ee.type==="scout"?.086:.106)+ee.vx*.012,ne=ee.py-K*.188;o.add(7,Ce-ee.vx*.024,ne-K*.125,K*.093,K*.61,-ee.vx*.006,bm,.93,W,.12*W),o.add(0,Ce,ne,K*.21,K*.24,0,Ic,.49)}}for(let ee=1;ee<b.length;ee++){let K=b[ee],Me=b[ee-1],ve=K.x-Me.x,Ce=K.y-Me.y;for(let ne of[-1,1]){let ie=1-K.u/.4;o.add(5,(K.x+Me.x)*.5+ne*(1.66+4.2*K.u),(K.y+Me.y)*.5,1.81+4.4*K.u,Math.hypot(ve,Ce)+1.72,-Math.atan2(ve,Ce),f,ie*ie*.18),o.add(5,(K.x+Me.x)*.5+ne*(6.47+1.8*K.u),(K.y+Me.y)*.5-1.17,.32+3.6*K.u,Math.hypot(ve,Ce)+1.54,-Math.atan2(ve,Ce),Lu,ie*.12)}}for(let ee of z.warnings){let K=ee.x2-ee.x,Me=ee.y2-ee.y;o.add(6,ee.x+K*.5,ee.y+Me*.5,ee.width,Math.hypot(K,Me),-Math.atan2(K,Me),Ic,.6+.3*Math.sin(W*26))}}r.flush(L),o.flush(L),S.render(s,t)}function A(S,L,W,U,O){if(!U)return;let z=U.player;for(let F of U.enemies)F.flash>0&&u(0,F.x,F.y,F.width*1.11,F.width*.69,0,[1.33,.67,.27],F.flash*5.6),F.type==="boss"&&(u(0,F.x,F.y+.8,15,14,0,Ic,.25+.11*Math.sin(W*6)),u(5,F.x,F.y+.8,.52,28,Math.PI/2,jr,.4));for(let F of U.drops){let J=F.type==="core"?[1.39,.23,2.08]:F.type==="repair"?[.021,1.3,.37]:F.type==="power"?jr:js;u(0,F.x,F.y,11,11,0,J,.55),u(7,F.x,F.y-3,3,9,0,J,.52,0,W*.4)}for(let F of m){let J=F.u,q=F.s;if(!(J<0))if(F.pulse){let ee=3+q*Math.sqrt(J);u(3,F.x,F.y,ee*1.98,ee*1.98,0,Sm,.9*(1-J),0,.038),u(0,F.x,F.y,ee*2,ee*2,0,js,.34*(1-J))}else if(F.flash){let ee=q*(9+9*J);u(0,F.x,F.y,ee*2,ee*2,0,jr,(F.rupture?.63:.88)*(1-J)**2),u(5,F.x,F.y,ee*.138,ee*3,Math.PI*.5,jr,(F.rupture?.42:.7)*(1-J)),u(3,F.x,F.y,ee*1.36,ee*.73,.08,jr,(F.rupture?.19:.43)*(1-J),0,.031)}else{let ee=q*(.41+Math.sqrt(J));h(2,F.x+F.vx*J,F.y+F.vy*J+J*6,ee,ee,F.a,Lu,.94,J,F.a)}}for(let F of p){let J=1-F.u;u(5,F.x,F.y,F.w*2.48,.14+Math.hypot(F.vx,F.vy)*.055,-Math.atan2(F.vx,F.vy),jr,1.5*J)}if(z.invuln>0){let F=U.ult?Hf[U.ult.id]:Sm;u(3,z.x,z.y,18.65,18.65,0,F,Math.min(1,z.invuln*3)*(.56+.29*Math.sin(24*W)),0,.018),u(0,z.x,z.y,19,19,0,F,.16)}for(let F of U.shots){let J=F.type==="seeker",q=-Math.atan2(-F.vx,-F.vy),ee=fr(d,F,U),K=Cs[ee],Me=J?K.seek:K.bolt,ve=J?K.w*1.36:K.w,Ce=J?K.h*1.28:K.h,ne=ee===2?(F.age*2.3+F.id*.33)%1:0;u(1,F.x,F.y,ve,Ce,q,Me,1,ee,(J?1:0)+ne),u(0,F.x,F.y,ve*(ee?1.57:2.1),Ce*1.22,q,Me,ee?.155:.22)}Oa(U,!1,u),k_(g,h,u,d,U);for(let F of U.bullets){let J=-Math.atan2(F.vx,F.vy),q=F.r,ee=F.type==="plasma"?N_:F.type==="orb"?Ic:bm;u(0,F.x,F.y,q*7,q*7,0,ee,.45),u(5,F.x-F.vx*.05,F.y-F.vy*.05,q*2.61,q*5.71,J,ee,.58);let K=q*(F.type==="dart"?9.27:6.4);l.add(0,F.x,F.y,q*7,K*1.16,J,Nu,.84),l.add(4,F.x,F.y,q*5.85,K,J,ee,1)}a.flush(L),c.flush(L),l.flush(L),S.render(e,t)}return{setCraft:v,reset:R,event:T,advance:I,behind:E,draw:A,prepare:g.prepare,lights:g.lights}}var Am=[5.8,3.43,1.52],Tm=[3.5,.82,.09],Du=[1.78,.18,.018],F_=[.027,.039,.054],O_=[.028,.024,.026],B_=[1.32,3.81,5.8];function k_(i,e,t,n,s){for(let r of i.haze){if(!r.live)continue;let o=r.age/r.life,a=r.size*(.46+o);e(10,r.x,r.y,a,a*1.1,r.angle,O_,.68*(1-o),o,r.angle*.18),r.life>.35&&o<.41&&t(0,r.x,r.y,2.7,3.4,0,Du,.74-o*1.72)}for(let r of i.spots){if(!r.live)continue;let{x:o,y:a,size:c,hit:l}=r,u=r.age/r.life,h=1-u,f=Math.max(0,1-r.age/(l.heavy?.099:.069)),d=f*f,v=r.blue?js:Tm,g=r.blue?B_:Am,m=-Math.atan2(l.dx,l.dy);if(r.blue){let p=(7+u*4)*c;t(11,o-l.side*p*.21,a-p*.38,p,p,-l.side*.54,v,h*.91)}else if(!l.lethal){let p=(1.08+u*.79)*c;e(10,o,a,p,p*.88,r.slant,Nu,.98*h,u,r.slant),t(0,o,a,c*1.36*h,c*1.48*h,0,Du,h*1.95)}if(t(0,o,a,6.2*c,5.4*c,0,v,d*.34+.22*h*h),f>0){t(0,o,a,(1.32+1.51*f)*c,(1.27+1.16*f)*c,0,g,1.18*f),t(5,o,a,(.22+.43*f)*c,(2.1+4.6*f)*c,Math.PI*.5+r.slant,g,.69*d),t(5,o,a,(.19+.54*f)*c,(1.6+3*f)*c,m+r.slant,v,.95*d);let p=Ba(l,o,a)*f,b=fr(n,l,s),M=Cs[b],_=r.blue?js:l.heavy?M.seek:M.bolt;t(8,o-l.dx*p*.5,a-l.dy*p*.5,(b===4?.83:.62)*c,p,m,_,d*.92,.38)}}for(let r of i.chips){if(!r.live)continue;let o=r.age/r.life,a=1-o;if(r.shard){let c=r.width*(.38+Math.abs(Math.cos(r.angle))*.78),l=Math.max(0,Math.sin(r.angle))**10;e(9,r.x,r.y,c,r.width*2.18,r.angle,F_,Math.min(1,a*2.4),l),l>.18&&t(0,r.x,r.y,c*2,c*2,0,Am,.46*l*a)}else{let l=.27+Math.hypot(r.vx,r.vy)*(.019+.031*a),u=r.blue?js:o<.48?Tm:Du,h=r.width*(.65+.71*a);t(8,r.x,r.y,h,l,-Math.atan2(r.vx,r.vy),u,Math.min(1,a*1.56),o)}}}var z_=[null,{Porcelain:2381743,Silver:11851759,Aluminum:9089494,Gunmetal:2176355,Carbon:1516352,Vermilion:6548991,Glass:931407,Gold:8637183,Ion:3602174,Core:12451838,Beacon:10158079},{Porcelain:12982062,Silver:5001314,Aluminum:10197410,Gunmetal:5579830,Carbon:1841964,Vermilion:16757842,Glass:3089463,Gold:16759165,Ion:9931519,Core:14864383,Beacon:16736908},{Porcelain:2107185,Silver:14063415,Aluminum:16763769,Gunmetal:3487304,Carbon:1578529,Vermilion:16760653,Glass:4796964,Gold:16299851,Heat:9004345,Ion:16750635,Core:16770999,Beacon:16764e3}],Uu=[[[.09,.55,2.74],[.48,.17,1.11],[.55,2,2.88],[.033,.38,1]],[[.042,1.7,2.8],[.05,.39,1.81],[1.4,3.4,3.7],[.01,.83,1.05]],[[.96,.26,2.88],[.38,.09,1.38],[2,.94,3.94],[.35,.1,1.11]],[[3.68,1.05,.084],[2.15,.185,.011],[4.5,2.7,.85],[1.54,.42,.039]]];function H_(i,e){let t=i.geometry,n=t.getAttribute("airframe");i.userData.restNormal||(i.userData.restNormal=t.getAttribute("normal").array.slice(),t.setAttribute("position",n.clone()));let s=t.getAttribute("position"),r=t.getAttribute("normal"),o=n.array,a=i.userData.restNormal;if(!e)s.array.set(o),r.array.set(a);else for(let c=0;c<o.length;c+=3){let l=o[c],u=o[c+1],h=o[c+2],f=l<0?-1:1,d=Math.max(0,Math.abs(l)-2.18),v=d>0?1:0,g=e===1?.033:e===2?-.048:.083,m=e===1?.693:e===2?-.317:-.97,p=Math.max(0,Math.min(1,(4.13-h)/1.33)),b=e===1?.103:e===2?-.108:.066,M=Math.min(0,h+2.9),_=1+(M<0?b:0)-(p>0&&p<1?d*m/1.33:0);s.array[c]=l+d*f*g,s.array[c+1]=u,s.array[c+2]=h+d*m*p+M*b;let R=a[c+2]/_,T=a[c+1],I=(a[c]-R*m*f*v*p)/(1+g*v),E=Math.hypot(I,T,R)||1;r.array[c]=I/E,r.array[c+1]=T/E,r.array[c+2]=R/E}s.needsUpdate=r.needsUpdate=!0,t.computeBoundingSphere()}function V_(i,e){let t=[],n=[],s=new Ke,r=1581874,o=4805478,a=12108751,c=527897,l=e.Porcelain,u=e.Vermilion,h=e.Silver;for(let v of[-1,1]){let g=function(M,_,R,T){Array.isArray(T)?s.fromArray(T):s.setHex(T);for(let[I,E,A]of[M,_,R])t.push(I*v,E,A),n.push(s.r,s.g,s.b,1)},m=function(M,_,R,T){for(let I=2;I<M.length;I++)g(M[0],M[I-1],M[I],R),g(_[0],_[I],_[I-1],r);for(let I=0;I<M.length;I++){let E=(I+1)%M.length;g(M[E],M[I],_[I],T),g(M[E],_[I],_[E],T)}},p=function(M,_,R,T,I=r,E=0){let A=M.map(([S,L])=>[S,_+E*S,L]);m(A,A.map(([S,L,W])=>[S,L-R,W]),T,I)},b=function(M,_,R,T,I=r,E=0){let A=M.map(([S,L])=>[_+E*S,S,L]);m(A,A.map(([S,L,W])=>[S-R,L,W]),T,I)};if(i===1&&(p([[.42,-3.25],[.73,-3.16],[2.68,-1.7],[2.75,-1.46],[.55,-1.9]],.105,.115,r,o,.052),p([[.57,-3.14],[.76,-3.08],[2.5,-1.76],[2.51,-1.61],[.59,-2.01]],.126,.027,h,o,.052),p([[1.35,-2.59],[2.02,-2.1],[1.84,-1.76],[1.22,-1.883]],.135,.011,l,o,.052),p([[2.25,-1.962],[2.47,-1.81],[2.36,-1.643],[2.132,-1.695]],.137,.012,u,o,.052),b([[.05,2.85],[1.22,4.46],[1.18,4.89],[.03,4.13]],4.98,.119,r,a,.29),b([[.42,3.18],[1.174,4.47],[1.139,4.772],[.42,4.18]],4.988,.132,l,o,.29),b([[.863,3.98],[1.169,4.48],[1.139,4.78],[.864,4.59]],4.996,.148,u,o,.29),b([[.486,3.59],[.75,4.023],[.75,4.107],[.486,3.75]],5.016,.18,[.21,3.4,4.3],o,.29),b([[.46,3.32],[.774,3.873],[.774,4.04],[.46,3.536]],5.006,.166,h,o,.29)),i===2){let M=[[-1.66,.045,.076,.087],[-.88,.095,.275,.26],[-.34,.103,.423,.422],[.53,.13,.421,.437],[1.49,.095,.411,.397],[2.15,.067,.293,.284],[2.49,.053,.275,.253]],_=([T,I,E,A])=>[[-.48,1],[.48,1],[1,.48],[1,-.48],[.48,-1],[-.48,-1],[-1,-.48],[-1,.48]].map(([S,L])=>[3.274+S*E,I+L*A,T]),R;for(let T=0;T<M.length;T++){let I=_(M[T]);for(let E=0;E<I.length;E++){let A=(E+1)%8;if(R){let S=T===6?o:T===5?h:T===2?u:E===0?l:E===7||E===1?9904439:r;g(R[E],I[E],I[A],S),g(R[E],I[A],R[A],S)}(T===0||T===M.length-1)&&g([3.274,M[T][1],M[T][0]],I[E],I[A],c)}R=I}for(let[T,I,E,A]of[[2.495,.248,.224,a],[2.5,.216,.191,r],[2.513,.186,.176,o],[2.518,.146,.149,c],[2.523,.112,.105,[2.17,1.46,5.71]]]){let S=_([T,.053,I,E]);for(let L=0;L<8;L++)g([3.274,.053,T],S[L],S[(L+1)%8],A)}for(let T=0;T<3;T++){let I=1.682+T*.16;p([[3.19,I],[3.36,I],[3.36,I+.053],[3.19,I+.053]],.475-T*.037,.053,o,r)}p([[3.119,.014],[3.439,.014],[3.408,.46],[3.156,.46]],.578,.055,10362925,o),p([[3.202,.056],[3.346,.056],[3.272,.267]],.584,.009,u,o),p([[3.14,.605],[3.42,.605],[3.42,1.381],[3.14,1.381]],.571,.105,c);for(let T=0;T<6;T++){let I=.653+T*.128;p([[3.154,I],[3.394,I],[3.394,I+.048],[3.154,I+.048]],.59,.053,a,o)}p([[3.672,.66],[4.98,1.153],[4.98,1.691],[3.623,1.884]],.207,.271,r,o),p([[3.736,.743],[4.874,1.196],[4.852,1.642],[3.699,1.798]],.222,.025,l,o),p([[4.169,.912],[4.447,1.019],[4.423,1.709],[4.139,1.741]],.23,.01,u),b([[.112,.44],[.718,1.848],[.705,2.14],[.05,1.736]],4.66,.082,r,o,.24),b([[.21,.775],[.674,1.866],[.674,2.047],[.16,1.71]],4.667,.095,l,o,.24)}if(i===3){p([[1.72,1.501],[2.77,1.378],[4.913,2.537],[5.39,3.633],[1.954,2.859]],.018,.205,u,r,.097),p([[1.78,1.525],[2.74,1.463],[4.853,2.589],[5.231,3.497],[2.013,2.81]],.046,.041,r,o,.097),p([[2.55,1.631],[2.841,1.632],[4.173,2.357],[4.328,3.187],[2.363,2.735]],.074,.04,l,o,.097),p([[4.217,2.394],[4.776,2.677],[5.08,3.395],[4.392,3.227]],.092,.044,h,o,.097);for(let R=0;R<3;R++){let T=3.417+R*.163;p([[T,2.5+.033*R],[T+.077,2.546+.03*R],[T+.29,2.945+.042*R],[T+.21,2.937+.042*R]],.091,.029,u,r,.097)}b([[.32,1.721],[1.26,3.803],[1.22,4.327],[.285,3.16]],3.13,.095,h,r,.49),b([[.39,1.946],[1.219,3.826],[1.188,4.21],[.4,3.215]],3.147,.128,l,r,.49),b([[.611,2.56],[1.052,3.576],[1.052,3.712],[.611,2.911]],3.156,.146,u,r,.49);for(let R=0;R<4;R++){let T=2.884+R*.111,I=4.514+R*.054;p([[I,T],[I+.21,T+.082],[I+.241,T+.127],[I+.018,T+.049]],.114,.028,r,o,.097)}b([[.721,2.867],[1.035,3.602],[1.035,3.657],[.721,2.961]],3.166,.164,[3.17,1.738,.07],o,.49),p([[.464,-2.945],[2.57,-2.752],[2.21,-2.451],[.54,-1.664]],.103,.118,h,o,.019),p([[.54,-2.88],[2.313,-2.702],[2.126,-2.472],[.58,-1.799]],.124,.032,l,r,.019),p([[1.58,-2.769],[1.901,-2.729],[1.822,-2.35],[1.477,-2.2]],.134,.012,u,r,.019)}}let f=new Nt;f.setAttribute("position",new wt(t,3)),f.setAttribute("airframe",f.getAttribute("position")),f.setAttribute("color",new wt(n,4)),f.computeVertexNormals();let d=new pt(f,new ri({side:Xt,vertexColors:!0,metalness:.54,roughness:.31}));return d.receiveShadow=d.castShadow=!0,d}function Cm(i,e,t,n){let s=[],r=[];e.traverse(a=>{if(!a.isMesh)return;let c=a.material;a.geometry.setAttribute("airframe",a.geometry.getAttribute("position")),s.push({mesh:a,colour:c.color.clone(),emission:c.emissive.clone(),metal:c.metalness,rough:c.roughness})});let o=0;return function(c){if(o===c)return;r[o]&&(r[o].visible=!1);let l=z_[c];for(let{mesh:u,colour:h,emission:f,metal:d,rough:v}of s){let g=u.material,m=l?.[g.name];H_(u,c),g.color.copy(h),g.emissive.copy(f),g.metalness=d,g.roughness=v,m!==void 0&&(g.color.setHex(m),g.emissiveIntensity>1&&g.emissive.setHex(m)),g.name==="Vermilion"&&c===3&&(g.metalness=.72,g.roughness=.214)}c&&(r[c]||(r[c]=V_(c,l),n(r[c]),i.add(r[c])),r[c].visible=!0),t(c),o=c}}function Rm(i,e,t){let n=new Map,s=new Et,r=new ri({vertexColors:!0,metalness:.61,roughness:.39});r.onBeforeCompile=c=>{c.vertexShader=`attribute vec3 lamp; varying vec3 vLamp;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLamp=lamp;`),c.fragmentShader=`varying vec3 vLamp;
`+c.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vLamp;`),Ha(c,t)};for(let c of["scout","ace","heavy","boss"]){let l=i.getObjectByName(c),u=[];l.traverse(T=>{T.isMesh&&u.push(T)});let h=u.reduce((T,I)=>T+I.geometry.attributes.position.count,0),f=u.reduce((T,I)=>T+I.geometry.index.count,0),d=new Float32Array(h*3),v=new Float32Array(h*3),g=new Float32Array(h*3),m=new Float32Array(h*3),p=h>65535?new Uint32Array(f):new Uint16Array(f),b=0,M=0;for(let T of u){let{position:I,normal:E,color:A}=T.geometry.attributes,S=T.material,L=S.color.toArray(),W=S.emissive.toArray();for(let U=0;U<I.count;U++)for(let O=0;O<3;O++){let z=3*(b+U)+O;d[z]=I.getComponent(U,O),v[z]=E.getComponent(U,O),g[z]=L[O]*(A?A.getComponent(U,O):1),m[z]=W[O]*S.emissiveIntensity}for(let U of T.geometry.index.array)p[M++]=U+b;b+=I.count}let _=new Nt;for(let[T,I]of Object.entries({position:d,normal:v,color:g,lamp:m}))_.setAttribute(T,new Dt(I,3));_.setIndex(new Dt(p,1));let R=new zs(_,r,c==="boss"?1:48);R.frustumCulled=!1,R.instanceMatrix.setUsage(la),R.count=0,R.visible=!1,e.add(R),n.set(c,R)}function o(){for(let c of n.values())c.count=0,c.visible=!1}function a(c,l,u){if(o(),!!c){for(let h of c.enemies){if(h.y+h.width*.55<0||h.y-h.width*.55>100)continue;let f=n.get(h.type);ka(s,h),s.updateMatrix(),f.setMatrixAt(f.count++,s.matrix)}for(let h of n.values())h.count&&(h.visible=!0,h.instanceMatrix.clearUpdateRanges(),h.instanceMatrix.addUpdateRange(0,h.count*16),h.instanceMatrix.needsUpdate=!0)}}return{render:a,reset:o}}function Fu(i,e){if(e===ru)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Yr||e===aa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Yr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Pc=class extends oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new sf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ki.extractUrlBase(e);o=Ki.resolveURL(l,this.path)}else o=Ki.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Vs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Nm){try{o[ht.KHR_BINARY_GLTF]=new rf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ff(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ht.KHR_MATERIALS_UNLIT:o[h]=new Hu;break;case ht.KHR_DRACO_MESH_COMPRESSION:o[h]=new of(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:o[h]=new af;break;case ht.KHR_MESH_QUANTIZATION:o[h]=new lf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function G_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zu=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ke(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Ot);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new vs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new jo(u),l.distance=h;break;case"spot":l=new Jo(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),es(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Hu=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return si}extendParams(e,t,n){let s=[];e.color=new Ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ot),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(s)}},Vu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ot(a,a)}return Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Xu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ot)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Lt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ke().setRGB(a[0],a[1],a[2],Ot),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ke().setRGB(a[0],a[1],a[2],Ot),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Lt)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ef=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},tf=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},nf=class{constructor(e){this.name=ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},sf=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Wn.TRIANGLES&&l.mode!==Wn.TRIANGLE_STRIP&&l.mode!==Wn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let v of h){let g=new st,m=new Z,p=new Hn,b=new Z(1,1,1),M=new zs(v.geometry,v.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&b.fromBufferAttribute(c.SCALE,_),M.setMatrixAt(_,g.compose(m,p,b));for(let _ in c)if(_==="_COLOR_0"){let R=c[_];M.instanceColor=new xi(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&v.geometry.setAttribute(_,c[_]);Et.prototype.copy.call(M,v),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Nm="glTF",da=12,Im={JSON:1313821514,BIN:5130562},rf=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,da),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Nm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-da,r=new DataView(e,da),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Im.JSON){let l=new Uint8Array(e,da+o,a);this.content=n.decode(l)}else if(c===Im.BIN){let l=da+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},of=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=hf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=hf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Qr[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let v in d.attributes){let g=d.attributes[v],m=c[v];m!==void 0&&(g.normalized=m)}h(d)},a,l,Ot,f)})})}},af=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},lf=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},Lc=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,v=e*l,g=v-l,m=-2*d+3*f,p=d-f,b=1-m,M=p-f+h;for(let _=0;_!==a;_++){let R=o[g+_+a],T=o[g+_+c]*u,I=o[v+_+a],E=o[v+_]*u;r[_]=b*R+M*T+m*I+p*E}return r}},W_=new Hn,cf=class extends Lc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return W_.fromArray(r).normalize().toArray(r),r}},Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pm={9728:tn,9729:Rt,9984:Wl,9985:Vr,9986:qs,9987:an},Lm={33071:kn,33648:Cr,10497:zn},Ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},X_={CUBICSPLINE:void 0,LINEAR:Fs,STEP:Us},Bu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function q_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ri({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),i.DefaultMaterial}function Qs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function es(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Y_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Z_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $_(i){let e,t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ku(t.attributes):e=i.indices+":"+ku(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ku(i.targets[n]);return e}function ku(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function uf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function K_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var J_=new st,ff=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new G_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Zo(this.options.manager):this.textureLoader=new ea(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Qs(r,a,s),es(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ki.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ou[s.type],a=Qr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Dt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Ou[s.type],l=Qr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,v=s.normalized===!0,g,m;if(d&&d!==h){let p=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(b);M||(g=new l(a,p*d,s.count*d/u),M=new Ur(g,d/u),t.cache.add(b,M)),m=new Fr(M,c,f%d/u,v)}else a===null?g=new l(s.count*c):g=new l(a,f,s.count*c),m=new Dt(g,c,v);if(s.sparse!==void 0){let p=Ou.SCALAR,b=Qr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,R=new b(o[1],M,s.sparse.count*p),T=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,E=R.length;I<E;I++){let A=R[I];if(m.setX(A,T[I*c]),c>=2&&m.setY(A,T[I*c+1]),c>=3&&m.setZ(A,T[I*c+2]),c>=4&&m.setW(A,T[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=v}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Pm[f.magFilter]||Rt,u.minFilter=Pm[f.minFilter]||an,u.wrapS=Lm[f.wrapS]||zn,u.wrapT=Lm[f.wrapT]||zn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==tn&&u.minFilter!==Rt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let v=f;t.isImageBitmapLoader===!0&&(v=function(g){let m=new kt(g);m.needsUpdate=!0,f(m)}),t.load(Ki.resolveURL(h,r.path),v,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),es(h,o),h.userData.mimeType=o.mimeType||K_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new zr,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new kr,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ri}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ht.KHR_MATERIALS_UNLIT]){let h=s[ht.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ke(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Ot),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Lt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Xt);let u=r.alphaMode||Bu.OPAQUE;if(u===Bu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Bu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==si&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ot(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==si&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==si){let h=r.emissiveFactor;a.emissive=new Ke().setRGB(h[0],h[1],h[2],Ot)}return r.emissiveTexture!==void 0&&o!==si&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),es(h,r),t.associations.set(h,{materials:e}),r.extensions&&Qs(s,h,r),h})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Dm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=$_(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Dm(new Nt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?q_(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,v=u.length;d<v;d++){let g=u[d],m=o[d],p,b=l[d];if(m.mode===Wn.TRIANGLES||m.mode===Wn.TRIANGLE_STRIP||m.mode===Wn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Fo(g,b):new pt(g,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Wn.TRIANGLE_STRIP?p.geometry=Fu(p.geometry,aa):m.mode===Wn.TRIANGLE_FAN&&(p.geometry=Fu(p.geometry,Yr));else if(m.mode===Wn.LINES)p=new Bo(g,b);else if(m.mode===Wn.LINE_STRIP)p=new Hs(g,b);else if(m.mode===Wn.LINE_LOOP)p=new ko(g,b);else if(m.mode===Wn.POINTS)p=new zo(g,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Z_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),es(p,r),m.extensions&&Qs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,v=h.length;d<v;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Qs(s,h[0],r),h[0];let f=new Cn;r.extensions&&Qs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,v=h.length;d<v;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(_n.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new $i(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),es(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new st;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Oo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],v=s.samplers[d.sampler],g=d.target,m=g.node,p=s.parameters!==void 0?s.parameters[v.input]:v.input,b=s.parameters!==void 0?s.parameters[v.output]:v.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(v),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],v=h[2],g=h[3],m=h[4],p=[];for(let b=0,M=f.length;b<M;b++){let _=f[b],R=d[b],T=v[b],I=g[b],E=m[b];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let A=n._createAnimationTracks(_,R,T,I,E);if(A)for(let S=0;S<A.length;S++)p.push(A[S])}return new qo(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,J_)});for(let d=0,v=h.length;d<v;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Or:l.length>1?u=new Cn:l.length===1?u=l[0]:u=new Et,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),es(u,r),r.extensions&&Qs(n,u,r),r.matrix!==void 0){let h=new st;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Cn;n.name&&(r.name=s.createUniqueName(n.name)),es(r,n),n.extensions&&Qs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof gn||f instanceof kt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];_s[r.path]===_s.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(_s[r.path]){case _s.weights:l=_i;break;case _s.rotation:l=Mi;break;case _s.translation:case _s.scale:l=bi;break;default:switch(n.itemSize){case 1:l=_i;break;case 2:case 3:default:l=bi;break}break}let u=s.interpolation!==void 0?X_[s.interpolation]:Fs,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let v=new l(c[f]+"."+_s[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=uf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Mi?cf:Lc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function j_(i,e,t){let n=e.attributes,s=new In;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new Z(c[0],c[1],c[2]),new Z(l[0],l[1],l[2])),a.normalized){let u=uf(Qr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new Z,c=new Z;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,v=f.max;if(d!==void 0&&v!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(v[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(v[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(v[2]))),f.normalized){let g=uf(Qr[f.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new mn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Dm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=hf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ut.workingColorSpace!==Ot&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),es(i,e),j_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Y_(i,e.targets,t):i})}var Dc=class extends Yo{constructor(e){super(e),this.type=xn}parse(e){let A=Math.pow(2.7182818,2.2);function S(y,P){let H=0;for(let D=0;D<65536;++D)(D==0||y[D>>3]&1<<(D&7))&&(P[H++]=D);let x=H-1;for(;H<65536;)P[H++]=0;return x}function L(y){for(let P=0;P<16384;P++)y[P]={},y[P].len=0,y[P].lit=0,y[P].p=null}let W={l:0,c:0,lc:0};function U(y,P,H,x,D){for(;H<y;)P=P<<8|Oe(x,D),H+=8;H-=y,W.l=P>>H&(1<<y)-1,W.c=P,W.lc=H}let O=new Array(59);function z(y){for(let H=0;H<=58;++H)O[H]=0;for(let H=0;H<65537;++H)O[y[H]]+=1;let P=0;for(let H=58;H>0;--H){let x=P+O[H]>>1;O[H]=P,P=x}for(let H=0;H<65537;++H){let x=y[H];x>0&&(y[H]=x|O[x]++<<6)}}function F(y,P,H,x,D,N){let V=P,B=0,X=0;for(;x<=D;x++){if(V.value-P.value>H)return!1;U(6,B,X,y,V);let j=W.l;if(B=W.c,X=W.lc,N[x]=j,j==63){if(V.value-P.value>H)throw new Error("Something wrong with hufUnpackEncTable");U(8,B,X,y,V);let te=W.l+6;if(B=W.c,X=W.lc,x+te>D+1)throw new Error("Something wrong with hufUnpackEncTable");for(;te--;)N[x++]=0;x--}else if(j>=59){let te=j-59+2;if(x+te>D+1)throw new Error("Something wrong with hufUnpackEncTable");for(;te--;)N[x++]=0;x--}}z(N)}function J(y){return y&63}function q(y){return y>>6}function ee(y,P,H,x){for(;P<=H;P++){let D=q(y[P]),N=J(y[P]);if(D>>N)throw new Error("Invalid table entry");if(N>14){let V=x[D>>N-14];if(V.len)throw new Error("Invalid table entry");if(V.lit++,V.p){let B=V.p;V.p=new Array(V.lit);for(let X=0;X<V.lit-1;++X)V.p[X]=B[X]}else V.p=new Array(1);V.p[V.lit-1]=P}else if(N){let V=0;for(let B=1<<14-N;B>0;B--){let X=x[(D<<14-N)+V];if(X.len||X.p)throw new Error("Invalid table entry");X.len=N,X.lit=P,V++}}}return!0}let K={c:0,lc:0};function Me(y,P,H,x){y=y<<8|Oe(H,x),P+=8,K.c=y,K.lc=P}let ve={c:0,lc:0};function Ce(y,P,H,x,D,N,V,B,X){if(y==P){x<8&&(Me(H,x,D,N),H=K.c,x=K.lc),x-=8;let j=H>>x;if(j=new Uint8Array([j])[0],B.value+j>X)return!1;let te=V[B.value-1];for(;j-- >0;)V[B.value++]=te}else if(B.value<X)V[B.value++]=y;else return!1;ve.c=H,ve.lc=x}function ne(y){return y&65535}function ie(y){let P=ne(y);return P>32767?P-65536:P}let ue={a:0,b:0};function he(y,P){let H=ie(y),D=ie(P),N=H+(D&1)+(D>>1),V=N,B=N-D;ue.a=V,ue.b=B}function be(y,P){let H=ne(y),x=ne(P),D=H-(x>>1)&65535,N=x+D-32768&65535;ue.a=N,ue.b=D}function Ae(y,P,H,x,D,N,V){let B=V<16384,X=H>D?D:H,j=1,te,oe;for(;j<=X;)j<<=1;for(j>>=1,te=j,j>>=1;j>=1;){oe=0;let de=oe+N*(D-te),fe=N*j,me=N*te,xe=x*j,we=x*te,He,Je,Ye,ke;for(;oe<=de;oe+=me){let it=oe,Ve=oe+x*(H-te);for(;it<=Ve;it+=we){let yt=it+xe,Vt=it+fe,mt=Vt+xe;B?(he(y[it+P],y[Vt+P]),He=ue.a,Ye=ue.b,he(y[yt+P],y[mt+P]),Je=ue.a,ke=ue.b,he(He,Je),y[it+P]=ue.a,y[yt+P]=ue.b,he(Ye,ke),y[Vt+P]=ue.a,y[mt+P]=ue.b):(be(y[it+P],y[Vt+P]),He=ue.a,Ye=ue.b,be(y[yt+P],y[mt+P]),Je=ue.a,ke=ue.b,be(He,Je),y[it+P]=ue.a,y[yt+P]=ue.b,be(Ye,ke),y[Vt+P]=ue.a,y[mt+P]=ue.b)}if(H&j){let yt=it+fe;B?he(y[it+P],y[yt+P]):be(y[it+P],y[yt+P]),He=ue.a,y[yt+P]=ue.b,y[it+P]=He}}if(D&j){let it=oe,Ve=oe+x*(H-te);for(;it<=Ve;it+=we){let yt=it+xe;B?he(y[it+P],y[yt+P]):be(y[it+P],y[yt+P]),He=ue.a,y[yt+P]=ue.b,y[it+P]=He}}te=j,j>>=1}return oe}function ge(y,P,H,x,D,N,V,B,X){let j=0,te=0,oe=V,de=Math.trunc(x.value+(D+7)/8);for(;x.value<de;)for(Me(j,te,H,x),j=K.c,te=K.lc;te>=14;){let me=j>>te-14&16383,xe=P[me];if(xe.len)te-=xe.len,Ce(xe.lit,N,j,te,H,x,B,X,oe),j=ve.c,te=ve.lc;else{if(!xe.p)throw new Error("hufDecode issues");let we;for(we=0;we<xe.lit;we++){let He=J(y[xe.p[we]]);for(;te<He&&x.value<de;)Me(j,te,H,x),j=K.c,te=K.lc;if(te>=He&&q(y[xe.p[we]])==(j>>te-He&(1<<He)-1)){te-=He,Ce(xe.p[we],N,j,te,H,x,B,X,oe),j=ve.c,te=ve.lc;break}}if(we==xe.lit)throw new Error("hufDecode issues")}}let fe=8-D&7;for(j>>=fe,te-=fe;te>0;){let me=P[j<<14-te&16383];if(me.len)te-=me.len,Ce(me.lit,N,j,te,H,x,B,X,oe),j=ve.c,te=ve.lc;else throw new Error("hufDecode issues")}return!0}function _e(y,P,H,x,D,N){let V={value:0},B=H.value,X=Xe(P,H),j=Xe(P,H);H.value+=4;let te=Xe(P,H);if(H.value+=4,X<0||X>=65537||j<0||j>=65537)throw new Error("Something wrong with HUF_ENCSIZE");let oe=new Array(65537),de=new Array(16384);L(de);let fe=x-(H.value-B);if(F(y,H,fe,X,j,oe),te>8*(x-(H.value-B)))throw new Error("Something wrong with hufUncompress");ee(oe,X,j,de),ge(oe,de,y,H,te,j,N,D,V)}function ye(y,P,H){for(let x=0;x<H;++x)P[x]=y[P[x]]}function Ee(y){for(let P=1;P<y.length;P++){let H=y[P-1]+y[P]-128;y[P]=H}}function k(y,P){let H=0,x=Math.floor((y.length+1)/2),D=0,N=y.length-1;for(;!(D>N||(P[D++]=y[H++],D>N));)P[D++]=y[x++]}function dt(y){let P=y.byteLength,H=new Array,x=0,D=new DataView(y);for(;P>0;){let N=D.getInt8(x++);if(N<0){let V=-N;P-=V+1;for(let B=0;B<V;B++)H.push(D.getUint8(x++))}else{let V=N;P-=2;let B=D.getUint8(x++);for(let X=0;X<V+1;X++)H.push(B)}}return H}function Ne(y,P,H,x,D,N){let V=new DataView(N.buffer),B=H[y.idx[0]].width,X=H[y.idx[0]].height,j=3,te=Math.floor(B/8),oe=Math.ceil(B/8),de=Math.ceil(X/8),fe=B-(oe-1)*8,me=X-(de-1)*8,xe={value:0},we=new Array(j),He=new Array(j),Je=new Array(j),Ye=new Array(j),ke=new Array(j);for(let Ve=0;Ve<j;++Ve)ke[Ve]=P[y.idx[Ve]],we[Ve]=Ve<1?0:we[Ve-1]+oe*de,He[Ve]=new Float32Array(64),Je[Ve]=new Uint16Array(64),Ye[Ve]=new Uint16Array(oe*64);for(let Ve=0;Ve<de;++Ve){let yt=8;Ve==de-1&&(yt=me);let Vt=8;for(let ft=0;ft<oe;++ft){ft==oe-1&&(Vt=fe);for(let je=0;je<j;++je)Je[je].fill(0),Je[je][0]=D[we[je]++],Ge(xe,x,Je[je]),Te(Je[je],He[je]),Qe(He[je]);j==3&&Q(He);for(let je=0;je<j;++je)C(He[je],Ye[je],ft*64)}let mt=0;for(let ft=0;ft<j;++ft){let je=H[y.idx[ft]].type;for(let Ut=8*Ve;Ut<8*Ve+yt;++Ut){mt=ke[ft][Ut];for(let Jt=0;Jt<te;++Jt){let Tt=Jt*64+(Ut&7)*8;V.setUint16(mt+0*2*je,Ye[ft][Tt+0],!0),V.setUint16(mt+1*2*je,Ye[ft][Tt+1],!0),V.setUint16(mt+2*2*je,Ye[ft][Tt+2],!0),V.setUint16(mt+3*2*je,Ye[ft][Tt+3],!0),V.setUint16(mt+4*2*je,Ye[ft][Tt+4],!0),V.setUint16(mt+5*2*je,Ye[ft][Tt+5],!0),V.setUint16(mt+6*2*je,Ye[ft][Tt+6],!0),V.setUint16(mt+7*2*je,Ye[ft][Tt+7],!0),mt+=8*2*je}}if(te!=oe)for(let Ut=8*Ve;Ut<8*Ve+yt;++Ut){let Jt=ke[ft][Ut]+8*te*2*je,Tt=te*64+(Ut&7)*8;for(let Gt=0;Gt<Vt;++Gt)V.setUint16(Jt+Gt*2*je,Ye[ft][Tt+Gt],!0)}}}let it=new Uint16Array(B);V=new DataView(N.buffer);for(let Ve=0;Ve<j;++Ve){H[y.idx[Ve]].decoded=!0;let yt=H[y.idx[Ve]].type;if(H[Ve].type==2)for(let Vt=0;Vt<X;++Vt){let mt=ke[Ve][Vt];for(let ft=0;ft<B;++ft)it[ft]=V.getUint16(mt+ft*2*yt,!0);for(let ft=0;ft<B;++ft)V.setFloat32(mt+ft*2*yt,re(it[ft]),!0)}}}function Ge(y,P,H){let x,D=1;for(;D<64;)x=P[y.value],x==65280?D=64:x>>8==255?D+=x&255:(H[D]=x,D++),y.value++}function Te(y,P){P[0]=re(y[0]),P[1]=re(y[1]),P[2]=re(y[5]),P[3]=re(y[6]),P[4]=re(y[14]),P[5]=re(y[15]),P[6]=re(y[27]),P[7]=re(y[28]),P[8]=re(y[2]),P[9]=re(y[4]),P[10]=re(y[7]),P[11]=re(y[13]),P[12]=re(y[16]),P[13]=re(y[26]),P[14]=re(y[29]),P[15]=re(y[42]),P[16]=re(y[3]),P[17]=re(y[8]),P[18]=re(y[12]),P[19]=re(y[17]),P[20]=re(y[25]),P[21]=re(y[30]),P[22]=re(y[41]),P[23]=re(y[43]),P[24]=re(y[9]),P[25]=re(y[11]),P[26]=re(y[18]),P[27]=re(y[24]),P[28]=re(y[31]),P[29]=re(y[40]),P[30]=re(y[44]),P[31]=re(y[53]),P[32]=re(y[10]),P[33]=re(y[19]),P[34]=re(y[23]),P[35]=re(y[32]),P[36]=re(y[39]),P[37]=re(y[45]),P[38]=re(y[52]),P[39]=re(y[54]),P[40]=re(y[20]),P[41]=re(y[22]),P[42]=re(y[33]),P[43]=re(y[38]),P[44]=re(y[46]),P[45]=re(y[51]),P[46]=re(y[55]),P[47]=re(y[60]),P[48]=re(y[21]),P[49]=re(y[34]),P[50]=re(y[37]),P[51]=re(y[47]),P[52]=re(y[50]),P[53]=re(y[56]),P[54]=re(y[59]),P[55]=re(y[61]),P[56]=re(y[35]),P[57]=re(y[36]),P[58]=re(y[48]),P[59]=re(y[49]),P[60]=re(y[57]),P[61]=re(y[58]),P[62]=re(y[62]),P[63]=re(y[63])}function Qe(y){let P=.5*Math.cos(.7853975),H=.5*Math.cos(3.14159/16),x=.5*Math.cos(3.14159/8),D=.5*Math.cos(3*3.14159/16),N=.5*Math.cos(5*3.14159/16),V=.5*Math.cos(3*3.14159/8),B=.5*Math.cos(7*3.14159/16),X=new Array(4),j=new Array(4),te=new Array(4),oe=new Array(4);for(let de=0;de<8;++de){let fe=de*8;X[0]=x*y[fe+2],X[1]=V*y[fe+2],X[2]=x*y[fe+6],X[3]=V*y[fe+6],j[0]=H*y[fe+1]+D*y[fe+3]+N*y[fe+5]+B*y[fe+7],j[1]=D*y[fe+1]-B*y[fe+3]-H*y[fe+5]-N*y[fe+7],j[2]=N*y[fe+1]-H*y[fe+3]+B*y[fe+5]+D*y[fe+7],j[3]=B*y[fe+1]-N*y[fe+3]+D*y[fe+5]-H*y[fe+7],te[0]=P*(y[fe+0]+y[fe+4]),te[3]=P*(y[fe+0]-y[fe+4]),te[1]=X[0]+X[3],te[2]=X[1]-X[2],oe[0]=te[0]+te[1],oe[1]=te[3]+te[2],oe[2]=te[3]-te[2],oe[3]=te[0]-te[1],y[fe+0]=oe[0]+j[0],y[fe+1]=oe[1]+j[1],y[fe+2]=oe[2]+j[2],y[fe+3]=oe[3]+j[3],y[fe+4]=oe[3]-j[3],y[fe+5]=oe[2]-j[2],y[fe+6]=oe[1]-j[1],y[fe+7]=oe[0]-j[0]}for(let de=0;de<8;++de)X[0]=x*y[16+de],X[1]=V*y[16+de],X[2]=x*y[48+de],X[3]=V*y[48+de],j[0]=H*y[8+de]+D*y[24+de]+N*y[40+de]+B*y[56+de],j[1]=D*y[8+de]-B*y[24+de]-H*y[40+de]-N*y[56+de],j[2]=N*y[8+de]-H*y[24+de]+B*y[40+de]+D*y[56+de],j[3]=B*y[8+de]-N*y[24+de]+D*y[40+de]-H*y[56+de],te[0]=P*(y[de]+y[32+de]),te[3]=P*(y[de]-y[32+de]),te[1]=X[0]+X[3],te[2]=X[1]-X[2],oe[0]=te[0]+te[1],oe[1]=te[3]+te[2],oe[2]=te[3]-te[2],oe[3]=te[0]-te[1],y[0+de]=oe[0]+j[0],y[8+de]=oe[1]+j[1],y[16+de]=oe[2]+j[2],y[24+de]=oe[3]+j[3],y[32+de]=oe[3]-j[3],y[40+de]=oe[2]-j[2],y[48+de]=oe[1]-j[1],y[56+de]=oe[0]-j[0]}function Q(y){for(let P=0;P<64;++P){let H=y[0][P],x=y[1][P],D=y[2][P];y[0][P]=H+1.5747*D,y[1][P]=H-.1873*x-.4682*D,y[2][P]=H+1.8556*x}}function C(y,P,H){for(let x=0;x<64;++x)P[H+x]=Lr.toHalfFloat(w(y[x]))}function w(y){return y<=1?Math.sign(y)*Math.pow(Math.abs(y),2.2):Math.sign(y)*Math.pow(A,Math.abs(y)-1)}function G(y){return new DataView(y.array.buffer,y.offset.value,y.size)}function se(y){let P=y.viewer.buffer.slice(y.offset.value,y.offset.value+y.size),H=new Uint8Array(dt(P)),x=new Uint8Array(H.length);return Ee(H),k(H,x),new DataView(x.buffer)}function le(y){let P=y.array.slice(y.offset.value,y.offset.value+y.size),H=yo(P),x=new Uint8Array(H.length);return Ee(H),k(H,x),new DataView(x.buffer)}function ce(y){let P=y.viewer,H={value:y.offset.value},x=new Uint16Array(y.columns*y.lines*(y.inputChannels.length*y.type)),D=new Uint8Array(8192),N=0,V=new Array(y.inputChannels.length);for(let me=0,xe=y.inputChannels.length;me<xe;me++)V[me]={},V[me].start=N,V[me].end=V[me].start,V[me].nx=y.columns,V[me].ny=y.lines,V[me].size=y.type,N+=V[me].nx*V[me].ny*V[me].size;let B=ae(P,H),X=ae(P,H);if(X>=8192)throw new Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(B<=X)for(let me=0;me<X-B+1;me++)D[me+B]=et(P,H);let j=new Uint16Array(65536),te=S(D,j),oe=Xe(P,H);_e(y.array,P,H,oe,x,N);for(let me=0;me<y.inputChannels.length;++me){let xe=V[me];for(let we=0;we<V[me].size;++we)Ae(x,xe.start+we,xe.nx,xe.size,xe.ny,xe.nx*xe.size,te)}ye(j,x,N);let de=0,fe=new Uint8Array(x.buffer.byteLength);for(let me=0;me<y.lines;me++)for(let xe=0;xe<y.inputChannels.length;xe++){let we=V[xe],He=we.nx*we.size,Je=new Uint8Array(x.buffer,we.end*2,He*2);fe.set(Je,de),de+=He*2,we.end+=He}return new DataView(fe.buffer)}function ze(y){let P=y.array.slice(y.offset.value,y.offset.value+y.size),H=yo(P),x=y.inputChannels.length*y.lines*y.columns*y.totalBytes,D=new ArrayBuffer(x),N=new DataView(D),V=0,B=0,X=new Array(4);for(let j=0;j<y.lines;j++)for(let te=0;te<y.inputChannels.length;te++){let oe=0;switch(y.inputChannels[te].pixelType){case 1:X[0]=V,X[1]=X[0]+y.columns,V=X[1]+y.columns;for(let fe=0;fe<y.columns;++fe){let me=H[X[0]++]<<8|H[X[1]++];oe+=me,N.setUint16(B,oe,!0),B+=2}break;case 2:X[0]=V,X[1]=X[0]+y.columns,X[2]=X[1]+y.columns,V=X[2]+y.columns;for(let fe=0;fe<y.columns;++fe){let me=H[X[0]++]<<24|H[X[1]++]<<16|H[X[2]++]<<8;oe+=me,N.setUint32(B,oe,!0),B+=4}break}}return N}function Re(y){let P=y.viewer,H={value:y.offset.value},x=new Uint8Array(y.columns*y.lines*(y.inputChannels.length*y.type*2)),D={version:$e(P,H),unknownUncompressedSize:$e(P,H),unknownCompressedSize:$e(P,H),acCompressedSize:$e(P,H),dcCompressedSize:$e(P,H),rleCompressedSize:$e(P,H),rleUncompressedSize:$e(P,H),rleRawSize:$e(P,H),totalAcUncompressedCount:$e(P,H),totalDcUncompressedCount:$e(P,H),acCompression:$e(P,H)};if(D.version<2)throw new Error("EXRLoader.parse: "+Li.compression+" version "+D.version+" is unsupported");let N=new Array,V=ae(P,H)-2;for(;V>0;){let xe=Le(P.buffer,H),we=et(P,H),He=we>>2&3,Je=(we>>4)-1,Ye=new Int8Array([Je])[0],ke=et(P,H);N.push({name:xe,index:Ye,type:ke,compression:He}),V-=xe.length+3}let B=Li.channels,X=new Array(y.inputChannels.length);for(let xe=0;xe<y.inputChannels.length;++xe){let we=X[xe]={},He=B[xe];we.name=He.name,we.compression=0,we.decoded=!1,we.type=He.pixelType,we.pLinear=He.pLinear,we.width=y.columns,we.height=y.lines}let j={idx:new Array(3)};for(let xe=0;xe<y.inputChannels.length;++xe){let we=X[xe];for(let He=0;He<N.length;++He){let Je=N[He];we.name==Je.name&&(we.compression=Je.compression,Je.index>=0&&(j.idx[Je.index]=xe),we.offset=xe)}}let te,oe,de;if(D.acCompressedSize>0)switch(D.acCompression){case 0:te=new Uint16Array(D.totalAcUncompressedCount),_e(y.array,P,H,D.acCompressedSize,te,D.totalAcUncompressedCount);break;case 1:let xe=y.array.slice(H.value,H.value+D.totalAcUncompressedCount),we=yo(xe);te=new Uint16Array(we.buffer),H.value+=D.totalAcUncompressedCount;break}if(D.dcCompressedSize>0){let xe={array:y.array,offset:H,size:D.dcCompressedSize};oe=new Uint16Array(le(xe).buffer),H.value+=D.dcCompressedSize}if(D.rleRawSize>0){let xe=y.array.slice(H.value,H.value+D.rleCompressedSize),we=yo(xe);de=dt(we.buffer),H.value+=D.rleCompressedSize}let fe=0,me=new Array(X.length);for(let xe=0;xe<me.length;++xe)me[xe]=new Array;for(let xe=0;xe<y.lines;++xe)for(let we=0;we<X.length;++we)me[we].push(fe),fe+=X[we].width*y.type*2;Ne(j,me,X,te,oe,x);for(let xe=0;xe<X.length;++xe){let we=X[xe];if(!we.decoded)switch(we.compression){case 2:let He=0,Je=0;for(let Ye=0;Ye<y.lines;++Ye){let ke=me[xe][He];for(let it=0;it<we.width;++it){for(let Ve=0;Ve<2*we.type;++Ve)x[ke++]=de[Je+Ve*we.width*we.height];Je++}He++}break;case 1:default:throw new Error("EXRLoader.parse: unsupported channel compression")}}return new DataView(x.buffer)}function Le(y,P){let H=new Uint8Array(y),x=0;for(;H[P.value+x]!=0;)x+=1;let D=new TextDecoder().decode(H.slice(P.value,P.value+x));return P.value=P.value+x+1,D}function lt(y,P,H){let x=new TextDecoder().decode(new Uint8Array(y).slice(P.value,P.value+H));return P.value=P.value+H,x}function Se(y,P){let H=We(y,P),x=Xe(y,P);return[H,x]}function Be(y,P){let H=Xe(y,P),x=Xe(y,P);return[H,x]}function We(y,P){let H=y.getInt32(P.value,!0);return P.value=P.value+4,H}function Xe(y,P){let H=y.getUint32(P.value,!0);return P.value=P.value+4,H}function Oe(y,P){let H=y[P.value];return P.value=P.value+1,H}function et(y,P){let H=y.getUint8(P.value);return P.value=P.value+1,H}let $e=function(y,P){let H;return"getBigInt64"in DataView.prototype?H=Number(y.getBigInt64(P.value,!0)):H=y.getUint32(P.value+4,!0)+Number(y.getUint32(P.value,!0)<<32),P.value+=8,H};function tt(y,P){let H=y.getFloat32(P.value,!0);return P.value+=4,H}function $(y,P){return Lr.toHalfFloat(tt(y,P))}function re(y){let P=(y&31744)>>10,H=y&1023;return(y>>15?-1:1)*(P?P===31?H?NaN:1/0:Math.pow(2,P-15)*(1+H/1024):6103515625e-14*(H/1024))}function ae(y,P){let H=y.getUint16(P.value,!0);return P.value+=2,H}function pe(y,P){return re(ae(y,P))}function De(y,P,H,x){let D=H.value,N=[];for(;H.value<D+x-1;){let V=Le(P,H),B=We(y,H),X=et(y,H);H.value+=3;let j=We(y,H),te=We(y,H);N.push({name:V,pixelType:B,pLinear:X,xSampling:j,ySampling:te})}return H.value+=1,N}function Pe(y,P){let H=tt(y,P),x=tt(y,P),D=tt(y,P),N=tt(y,P),V=tt(y,P),B=tt(y,P),X=tt(y,P),j=tt(y,P);return{redX:H,redY:x,greenX:D,greenY:N,blueX:V,blueY:B,whiteX:X,whiteY:j}}function nt(y,P){let H=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],x=et(y,P);return H[x]}function Pt(y,P){let H=We(y,P),x=We(y,P),D=We(y,P),N=We(y,P);return{xMin:H,yMin:x,xMax:D,yMax:N}}function Kt(y,P){let H=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],x=et(y,P);return H[x]}function vt(y,P){let H=["ENVMAP_LATLONG","ENVMAP_CUBE"],x=et(y,P);return H[x]}function wn(y,P){let H=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],x=["ROUND_DOWN","ROUND_UP"],D=Xe(y,P),N=Xe(y,P),V=et(y,P);return{xSize:D,ySize:N,levelMode:H[V&15],roundingMode:x[V>>4]}}function qn(y,P){let H=tt(y,P),x=tt(y,P);return[H,x]}function La(y,P){let H=tt(y,P),x=tt(y,P),D=tt(y,P);return[H,x,D]}function Da(y,P,H,x,D){if(x==="string"||x==="stringvector"||x==="iccProfile")return lt(P,H,D);if(x==="chlist")return De(y,P,H,D);if(x==="chromaticities")return Pe(y,H);if(x==="compression")return nt(y,H);if(x==="box2i")return Pt(y,H);if(x==="envmap")return vt(y,H);if(x==="tiledesc")return wn(y,H);if(x==="lineOrder")return Kt(y,H);if(x==="float")return tt(y,H);if(x==="v2f")return qn(y,H);if(x==="v3f")return La(y,H);if(x==="int")return We(y,H);if(x==="rational")return Se(y,H);if(x==="timecode")return Be(y,H);if(x==="preview")return H.value+=D,"skipped";H.value+=D}function Pi(y,P){let H=Math.log2(y);return P=="ROUND_DOWN"?Math.floor(H):Math.ceil(H)}function lo(y,P,H){let x=0;switch(y.levelMode){case"ONE_LEVEL":x=1;break;case"MIPMAP_LEVELS":x=Pi(Math.max(P,H),y.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return x}function co(y,P,H,x){let D=new Array(y);for(let N=0;N<y;N++){let V=1<<N,B=P/V|0;x=="ROUND_UP"&&B*V<P&&(B+=1);let X=Math.max(B,1);D[N]=(X+H-1)/H|0}return D}function Na(){let y=this,P=y.offset,H={value:0};for(let x=0;x<y.tileCount;x++){let D=We(y.viewer,P),N=We(y.viewer,P);P.value+=8,y.size=Xe(y.viewer,P);let V=D*y.blockWidth,B=N*y.blockHeight;y.columns=V+y.blockWidth>y.width?y.width-V:y.blockWidth,y.lines=B+y.blockHeight>y.height?y.height-B:y.blockHeight;let X=y.columns*y.totalBytes,te=y.size<y.lines*X?y.uncompress(y):G(y);P.value+=y.size;for(let oe=0;oe<y.lines;oe++){let de=oe*y.columns*y.totalBytes;for(let fe=0;fe<y.inputChannels.length;fe++){let me=Li.channels[fe].name,xe=y.channelByteOffsets[me]*y.columns,we=y.decodeChannels[me];if(we===void 0)continue;H.value=de+xe;let He=(y.height-(1+B+oe))*y.outLineWidth;for(let Je=0;Je<y.columns;Je++){let Ye=He+(Je+V)*y.outputChannels+we;y.byteArray[Ye]=y.getter(te,H)}}}}}function cr(){let y=this,P=y.offset,H={value:0};for(let x=0;x<y.height/y.blockHeight;x++){let D=We(y.viewer,P)-Li.dataWindow.yMin;y.size=Xe(y.viewer,P),y.lines=D+y.blockHeight>y.height?y.height-D:y.blockHeight;let N=y.columns*y.totalBytes,B=y.size<y.lines*N?y.uncompress(y):G(y);P.value+=y.size;for(let X=0;X<y.blockHeight;X++){let j=x*y.blockHeight,te=X+y.scanOrder(j);if(te>=y.height)continue;let oe=X*N,de=(y.height-1-te)*y.outLineWidth;for(let fe=0;fe<y.inputChannels.length;fe++){let me=Li.channels[fe].name,xe=y.channelByteOffsets[me]*y.columns,we=y.decodeChannels[me];if(we!==void 0){H.value=oe+xe;for(let He=0;He<y.columns;He++){let Je=de+He*y.outputChannels+we;y.byteArray[Je]=y.getter(B,H)}}}}}}function Ua(y,P,H){let x={};if(y.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");x.version=y.getUint8(4);let D=y.getUint8(5);x.spec={singleTile:!!(D&2),longName:!!(D&4),deepFormat:!!(D&8),multiPart:!!(D&16)},H.value=8;let N=!0;for(;N;){let V=Le(P,H);if(V==="")N=!1;else{let B=Le(P,H),X=Xe(y,H),j=Da(y,P,H,B,X);j===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${B}'.`):x[V]=j}}if((D&-7)!=0)throw console.error("THREE.EXRHeader:",x),new Error("THREE.EXRLoader: Provided file is currently unsupported.");return x}function hr(y,P,H,x,D){let N={size:0,viewer:P,array:H,offset:x,width:y.dataWindow.xMax-y.dataWindow.xMin+1,height:y.dataWindow.yMax-y.dataWindow.yMin+1,inputChannels:y.channels,channelByteOffsets:{},scanOrder:null,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:Ot};switch(y.compression){case"NO_COMPRESSION":N.blockHeight=1,N.uncompress=G;break;case"RLE_COMPRESSION":N.blockHeight=1,N.uncompress=se;break;case"ZIPS_COMPRESSION":N.blockHeight=1,N.uncompress=le;break;case"ZIP_COMPRESSION":N.blockHeight=16,N.uncompress=le;break;case"PIZ_COMPRESSION":N.blockHeight=32,N.uncompress=ce;break;case"PXR24_COMPRESSION":N.blockHeight=16,N.uncompress=ze;break;case"DWAA_COMPRESSION":N.blockHeight=32,N.uncompress=Re;break;case"DWAB_COMPRESSION":N.blockHeight=256,N.uncompress=Re;break;default:throw new Error("EXRLoader.parse: "+y.compression+" is unsupported")}let V={};for(let te of y.channels)switch(te.name){case"Y":case"R":case"G":case"B":case"A":V[te.name]=!0,N.type=te.pixelType}let B=!1;if(V.R&&V.G&&V.B)B=!V.A,N.outputChannels=4,N.decodeChannels={R:0,G:1,B:2,A:3};else if(V.Y)N.outputChannels=1,N.decodeChannels={Y:0};else throw new Error("EXRLoader.parse: file contains unsupported data channels.");if(N.type==1)switch(D){case ln:N.getter=pe;break;case xn:N.getter=ae;break}else if(N.type==2)switch(D){case ln:N.getter=tt;break;case xn:N.getter=$}else throw new Error("EXRLoader.parse: unsupported pixelType "+N.type+" for "+y.compression+".");N.columns=N.width;let X=N.width*N.height*N.outputChannels;switch(D){case ln:N.byteArray=new Float32Array(X),B&&N.byteArray.fill(1,0,X);break;case xn:N.byteArray=new Uint16Array(X),B&&N.byteArray.fill(15360,0,X);break;default:console.error("THREE.EXRLoader: unsupported type: ",D);break}let j=0;for(let te of y.channels)N.decodeChannels[te.name]!==void 0&&(N.channelByteOffsets[te.name]=j),j+=te.pixelType*2;if(N.totalBytes=j,N.outLineWidth=N.width*N.outputChannels,y.lineOrder==="INCREASING_Y"?N.scanOrder=te=>te:N.scanOrder=te=>N.height-1-te,N.outputChannels==4?(N.format=dn,N.colorSpace=Ot):(N.format=qr,N.colorSpace=ai),y.spec.singleTile){N.blockHeight=y.tiles.ySize,N.blockWidth=y.tiles.xSize;let te=lo(y.tiles,N.width,N.height),oe=co(te,N.width,y.tiles.xSize,y.tiles.roundingMode),de=co(te,N.height,y.tiles.ySize,y.tiles.roundingMode);N.tileCount=oe[0]*de[0];for(let fe=0;fe<te;fe++)for(let me=0;me<de[fe];me++)for(let xe=0;xe<oe[fe];xe++)$e(P,x);N.decode=Na.bind(N)}else{N.blockWidth=N.width;let te=Math.ceil(N.height/N.blockHeight);for(let oe=0;oe<te;oe++)$e(P,x);N.decode=cr.bind(N)}return N}let ho={value:0},uo=new DataView(e),Kc=new Uint8Array(e),Li=Ua(uo,e,ho),os=hr(Li,uo,Kc,ho,this.type);return os.decode(),{header:Li,width:os.width,height:os.height,data:os.byteArray,format:os.format,colorSpace:os.colorSpace,type:this.type}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){o.colorSpace=a.colorSpace,o.minFilter=Rt,o.magFilter=Rt,o.generateMipmaps=!1,o.flipY=!1,t&&t(o,a)}return super.load(e,r,n,s)}};function Um(i=2048){let e=document.createElement("canvas");e.width=e.height=i;let t=new Ho(e);t.anisotropy=8,t.colorSpace=Lt;function n(s){let r=["07","12","21","33"][s],o=["KESTREL","GOSHAWK","FALCON","AUREUS"][s],a=e.getContext("2d");a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,i,i),a.translate(i/2,i/2),a.scale(i/12,i/12);function c(d,v,g,m,p="#0b1828",b=800){a.save(),a.translate(v,g),a.scale(.001,.001),a.textAlign="center",a.textBaseline="middle",a.fillStyle=p,a.font=b+" "+Math.round(m*1e3)+'px "Arial Black",Arial',a.fillText(d,0,0),a.restore()}let l=["#102030","#e2fbff","#fff1d6","#ffc765"][s],u="#f3f2df",h="#ff8c2b";function f(d,v,g,m,p,b=!0){a.lineWidth=.009,a.strokeStyle=p,a.fillStyle=p,b?a.strokeRect(d-g/2,v-m/2,g,m):a.fillRect(d-g/2,v-m/2,g,m)}for(let d of[-1,1]){c(r,d*2.924,1.456,.312,l),c("VF \u2013 "+o,d*2.928,1.651,.046,l),f(d*2.962,1.7,.308,.012,l,!1);for(let v=0;v<5;v++)f(d*(3.89+.032*v),1.557,v===3?.023:.007,.14,l,!1);c("VANGUARD",d*1.32,.409,.087,l),f(d*1.32,.474,.627,.015,l,!1),c("NO STEP",d*1.333,.296,.046,l),c("INTAKE",d*1.129,-1.574,.057,l),c("VF "+r,d*1.327,2.607,.092,u),f(d*1.327,2.703,.36,.013,h,!1),c("X-290",d*3.279,2.332,.081,u),f(d*4.357,1.748,.268,.146,u),c(r,d*4.357,1.748,.136,u);for(let[v,g,m]of[[1.666,-.62,l],[1.778,.288,l],[1.288,-1.834,l],[1.979,2.246,l],[3.269,.166,l],[3.866,.669,u],[4.92,1.601,u],[1.231,3.155,l],[.467,-3.112,l]])a.beginPath(),a.moveTo(v*d-.044,g+.033),a.lineTo(v*d+.044,g+.033),a.lineTo(v*d,g-.048),a.closePath(),a.lineWidth=.011,a.strokeStyle=m,a.stroke(),f(v*d,g+.081,.142,.012,m,!1),f(v*d,g+.112,.102,.012,m,!1)}c(o.split("").join(" "),0,-3.841,.067,l),t.needsUpdate=!0}return n(0),{tex:t,mark:n}}var Q_=`
 varying vec3 vLocal,vN;
 uniform sampler2D patina;
 uniform sampler2D labels;
 float hash(vec2 p){return fract(sin(dot(p,vec2(38.624,67.81)))*1863.92);}
`,eM=`
 vec3 ax=abs(vN);
 vec2 p=ax.y>ax.x && ax.y>ax.z?vLocal.xz:(ax.x>ax.z?vLocal.zy:vLocal.xy);
 vec4 coarse=texture2D(patina,p*.37);
 vec4 fine=texture2D(patina,p*.933);
 vec4 stain=texture2D(patina,p*vec2(1.63,.083));
 float age=coarse.r*.4+stain.g*.36+fine.b*.24;
 vec2 tile=p*vec2(2.62,1.44)+vec2(.835,.297);
 tile.x+=step(.5,fract(tile.y*.5))*.45;
 vec2 idx=floor(tile);
 float tint=hash(idx);
 vec2 dd=abs(fract(tile)-.5);
 vec2 fw=fwidth(tile);
 float ix=smoothstep(.5-.58*fw.x-.009,.5,dd.x);
 float jx=smoothstep(.5-.52*fw.y-.005,.5,dd.y);
 float panel=max(ix,jx)*(1.-smoothstep(.038,.108,max(fw.x,fw.y)));
 float marking=smoothstep(.717,.858,fine.r*.43+stain.a*.36+coarse.g*.21);
 float soot=smoothstep(.5,.83,age*.5+stain.a*.5);
 float base=(1.+(age-.5)*.98+(tint-.5)*.116-.27*panel-.33*soot);
 diffuseColor.rgb*=base;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.124,.104),marking*.72);
`;function df(i,e,t=null,n=null){i.traverse(s=>{if(!s.isMesh)return;s.castShadow=s.receiveShadow=!0;let r=s.material;r.emissiveIntensity>1||r.name==="Glass"||r.userData.processed||(r.userData.processed=!0,r.customProgramCacheKey=()=>t?"fighter":"choir",r.onBeforeCompile=o=>{o.uniforms.patina={value:e},o.uniforms.labels={value:t||e},o.vertexShader=(t?"attribute vec3 airframe;":"")+`varying vec3 vLocal,vN;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLocal=`+(t?"airframe":"position")+";vN=normal;"),o.fragmentShader=Q_+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+eM+(t?`
 vec4 label=texture2D(labels,vLocal.xz*vec2(1.,-1.)/12.+.5); diffuseColor.rgb=mix(diffuseColor.rgb,label.rgb,label.a*smoothstep(.51,.81,vN.y)*.86);`:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor+.09*panel+(age-.5)*.67+(coarse.a-.5)*.3,.16,.79);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(normal+vec3(fine.y-.5,fine.z-.5,stain.y-.5)*.044);`),n?Ha(o,n):t&&(o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=max(vColor.rgb-1.,vec3(0.));`))})})}var Fm=`
 varying vec2 tc;varying vec3 pos,eye;
 void main(){pos=position;tc=uv;vec4 a=modelViewMatrix*vec4(pos,1.);eye=normalMatrix*normal;gl_Position=projectionMatrix*a;}`;function tM(i,e){let t=Uu[0].map(c=>({value:new Z(...c)})),n={hot:t[0],cold:t[1],shock:t[2],halo:t[3],noiseField:{value:e},clock:{value:0},throttle:{value:0}},s=new It({uniforms:n,vertexShader:Fm,transparent:!0,depthWrite:!1,blending:ys,side:Xt,fragmentShader:`uniform sampler2D noiseField;uniform vec3 hot,cold,shock;uniform float clock,throttle; varying vec2 tc;varying vec3 pos,eye;
    void main(){
      float t=clamp(1.-tc.y,0.,1.);
      float cloud=texture2D(noiseField,vec2(tc.x*1.13,t*.35-clock*1.231)).a;
      float glow=smoothstep(.28,.97,abs(eye.z)+.14);
      float flicker=1.+.14*sin(clock*98.+t*12.);
      float a=pow(1.-t,2.22)*(.44+.55*cloud)*flicker*(.13+.95*glow);
      float diamond=pow(.5+.5*cos(t*24.-1.),3.);
      vec3 color=mix(hot,cold,t);
      color+=shock*diamond*exp(-3.*t);
      gl_FragColor=vec4(color,a*(.8+throttle*.62));
    }`}),r=new It({uniforms:n,vertexShader:Fm,fragmentShader:`
 uniform vec3 halo;varying vec2 tc;void main(){vec2 d=tc-.5; float a=max(0.,1.-length(d)*2.);
 gl_FragColor=vec4(halo*(1.4+2.*a),a*a*a);
 }`,blending:ys,transparent:!0,depthWrite:!1,side:Xt}),o=[];for(let c of[1,-1]){let l=new pt(new Go(.46,.018,1,32,1,!0),s);l.rotation.x=-Math.PI/2,l.position.x=1.22*c,l.renderOrder=6,i.add(l),o.push(l);let u=new pt(new fn(3.1,3.1),r);u.position.set(c*1.22,0,3.956),i.add(u)}let a=0;return(c,l,u)=>{u!==a&&(t.forEach((h,f)=>h.value.fromArray(Uu[u][f])),a=u),n.clock.value=c,n.throttle.value=l;for(let h of o)h.scale.y=3.99+Math.sin(c*74)*.13+l*2.4,h.position.z=3.802+h.scale.y*.5}}async function Om(i,e,t){let n=new Pc,[s,r]=await Promise.all([n.parseAsync(i["kestrel.glb"],""),i["fleet.glb"]?n.parseAsync(i["fleet.glb"],""):null]),o=new Dc().parse(i["sky.exr"]),a=new Gn(o.data,o.width,o.height,o.format,o.type);a.mapping=Hr,a.colorSpace=Ot,a.needsUpdate=!0;let c=new Vn,l=new Ft(35,1,.1,200),u=s.scene.getObjectByName("Kestrel"),h=ua(i["wear.dat"],512),{tex:f,mark:d}=Um(Ze?1024:2048);df(u,h,f),r&&!Ze&&df(r.scene,h,null,t);let v=new Cn;v.add(u),c.add(v);let g=tM(v,h),m=Cm(v,u,d,U=>df(U,h,f)),p=0;function b(U){p=Number.isInteger(U)&&U>=0&&U<=3?U:0,m(p)}let M=new vs(16765843,3.47);M.castShadow=!0;let _=matchMedia("(pointer:coarse)").matches?1024:2048;M.shadow.mapSize.set(_,_),Object.assign(M.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.1,far:54}),M.shadow.normalBias=.009,M.shadow.bias=-13e-5;let R=new vs(11392767,1.47);R.position.set(-7,6,2);let T=new $o(13954047,4878473,.65);c.add(M,M.target,R,T),c.environment=a,c.environmentIntensity=1.24;let I=2*Math.tan(Math.PI*l.fov/360),E=new Map,A={},S=Ze?Rm(r.scene,c,t):null;function L(){for(let U of E.values())c.remove(U);E.clear(),S?.reset()}function W(U,O,z,F,J,q,ee,K,Me,ve=0,Ce=0,ne=0,ie=0){l.aspect=U,l.updateProjectionMatrix();let ue=K?K.player:{x:0,y:80},he=U>1.13,be=U<.95,Ae=be?Math.min(U*.996,.74):Math.min(1.021,U*.65),ge=_n.lerp(Ae,.14,z)+ve*(Math.min(.81,U*.826)-Ae),_e=_n.lerp(.913,.979,_n.smoothstep(U,.56,.93)),ye=(p===3?.843:p===1?be?.825:.856:p===2?.961:1)*_n.lerp(_e,1,ve),Ee=10.36/I/ge/_n.lerp(ye,1,z),k=p===1?.048:p===3?-.022:0,dt=(he?.169*U:be?.04*U:0)+U*(k+(be?p===3?.023:p===0?-.017:p===1?-.009:0:0)),Ne=he?-.018:be?.068:.074;v.position.set(Ee*I*((1-z)*(1-ve)*(dt+F*.013)+z*ue.x*.01),Ee*I*((1-z)*((1-ve)*Ne+Math.sin(O*.69)*.009+J*.01)+z*(.5-ue.y*.01)),-Ee);let Ge=-(.874+.104*Math.sin(O*.225)+.16*F),Te=.53+.086*Math.sin(.3*O)+J*.14;if(v.rotation.set(_n.lerp(Te+.15*ve,.86+ee,z),_n.lerp(Ge+Ce,-q*.36,z),_n.lerp((.158+.095*Math.cos(.235*O))*(1-ve),-.74*q,z),"XYZ"),v.visible=!(K&&K.state==="lost"),M.target.position.copy(v.position),M.position.copy(v.position).add(new Z(10,13,-16)),M.intensity=3.47*(1-.82*ne+.14*ie),R.intensity=1.47*(1-.27*ne-.23*ie),c.environmentIntensity=1.24*(1-.54*ne-.16*ie),M.castShadow=!Ze&&z<.989,g(O,.22+.64*z+Me,p),S){S.render(K,O,I),e.render(c,l);return}let Qe=new Set;if(K&&r)for(let Q of K.enemies){let C=Q.id;Qe.add(C);let w=E.get(C);if(!w){let G=r.scene.getObjectByName(Q.type);w=A[Q.type]?.pop()||G.clone(),w.userData.kind=Q.type,w.traverse(se=>{se.isMesh&&(se.castShadow=se.receiveShadow=!1)}),c.add(w),E.set(C,w)}ka(w,Q)}for(let[Q,C]of E)Qe.has(Q)||((A[C.userData.kind]??=[]).push(C),c.remove(C),E.delete(Q));e.render(c,l)}return{draw:W,reset:L,cam:l,scene:c,player:v,setCraft:b}}var nM="varying vec2 tc;void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}",iM=`
varying vec2 tc;
uniform vec2 dx;
uniform float high;
uniform sampler2D base;
void main(){
 vec2 d=dx*.74;
 vec3 col=(texture2D(base,tc+d).rgb+texture2D(base,tc-d).rgb+
 texture2D(base,tc+d*vec2(1.,-1.)).rgb+texture2D(base,tc-d*vec2(1.,-1.)).rgb)*.25;
 float peak=max(col.r,max(col.g,col.b));
 col*=mix(1.,smoothstep(.43,1.86,peak),high);
 gl_FragColor=vec4(min(col,vec3(10.)),1.);
}`,sM=`
varying vec2 tc;
uniform sampler2D base,l1,l2,l3,l4,l5;
uniform float time,ratio,hurt,blast,flight,high,storm,dusk;
uniform vec2 dx,sunUV;
vec3 tone(vec3 v){
 v=max(v,vec3(0.));
 vec3 h=v*(2.51*v+.03)/(v*(2.43*v+.59)+.14);
 return min(vec3(1.),pow(h,vec3(1./2.2)));
}
vec3 grade(vec3 col){
 vec3 c=col;
 c.r*=1.015; c.b*=1.038;
 float lum=dot(c,vec3(.22,.69,.09));
 c=mix(vec3(lum),c,1.095);
 return c;
}
float halo(vec2 v, float f, float r){
 vec2 p=(tc-.5)+v*f;
 p.x*=ratio;
 return max(0.,1.-smoothstep(r*.65,r,length(p)))*.55+pow(max(0.,1.-length(p)/r),1.7);
}
void main(){
 vec2 a=tc-.5;
 float rad=dot(a,a);
 vec2 uv=tc;
 vec2 stepUV=a*rad*.0023;
 vec3 col=texture2D(base,uv).rgb;
 #ifdef QUICK
 vec3 blur=texture2D(l1,uv).rgb*.24+texture2D(l2,uv).rgb*.38+texture2D(l3,uv).rgb*.47;
 col+=blur*.32;
 vec2 s=tc-sunUV;s.x*=ratio;
 col+=vec3(1.,.53,.26)*exp(-length(s)*7.)*(1.-flight)*.15;
 #else
 vec3 near=(texture2D(base,uv+vec2(dx.x,0)).rgb+texture2D(base,uv-vec2(dx.x,0)).rgb+texture2D(base,uv+vec2(0,dx.y)).rgb+texture2D(base,uv-vec2(0,dx.y)).rgb)*.25;
 col=col*.64+.36*vec3(texture2D(base,uv+stepUV).r,col.g,texture2D(base,uv-stepUV).b);
 col+=clamp((col-near)*.19,-.19,.19);
 vec3 blur=texture2D(l1,uv).rgb*.16+texture2D(l2,uv).rgb*.22+texture2D(l3,uv).rgb*.28+texture2D(l4,uv).rgb*.23+texture2D(l5,uv).rgb*.37;
 col+=blur*.311;
 // streaks and internal reflections
 vec2 v=sunUV-.5;
 float power=(1.-smoothstep(.9,1.16,sunUV.y))*(1.-flight*.9);
 vec2 s=tc-sunUV;s.x*=ratio;
 col+=power*(vec3(1.,.55,.23)*exp(-length(s)*6.9)*.134+vec3(.33,.32,.185)*exp(-abs(s.y)*270.)*exp(-abs(s.x)*4.1)*.12);
 col+=power*(vec3(.08,.39,.48)*halo(v,1.16,.066)*.028+vec3(.77,.31,.12)*halo(v,1.54,.165)*.014+vec3(.015,.38,.57)*halo(v,.57,.021)*.042+vec3(.65,.35,.2)*halo(v,-.695,.024)*.056);
 #endif
 float vign=clamp(1.084-rad*(1.18-.17*flight),0.,1.);
 col=grade(col)*vign;
 if(storm>.0){
    float gr=dot(col,vec3(.21,.72,.07));
    col=mix(col,mix(col,vec3(gr)*vec3(.65,.9,1.3),.42),storm*.9*(1.-smoothstep(.25,.78,gr)));
 }
 col*=mix(vec3(1.),vec3(1.055,.948,.923),dusk);
 col+=hurt*vec3(.9,.025,.009)*smoothstep(.05,.49,rad);
 col+=blast*vec3(.23,.57,.72)*(.16+rad*2.);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy+fract(time*.6534)*174.,vec2(.06711,.005836))));
 vec3 rgb=tone(col*.96);
 rgb=rgb*vec3(.997,.994,.984)+vec3(.002,.006,.013)+(grain-.5)*.019;
 gl_FragColor=vec4(rgb,1.);
}`;function Bm(i){let e=new Vn,t=new $i(-1,1,1,-1,0,2),n=new Rn(1,1,{type:xn,samples:4}),s=Array.from({length:Ze?3:5},()=>new Rn(1,1,{type:xn,depthBuffer:!1})),r={storm:{value:0},dusk:{value:0},dx:{value:new ot},base:{value:n.texture},high:{value:0},ratio:{value:1},time:{value:0},sunUV:{value:new ot},hurt:{value:0},blast:{value:0},flight:{value:0}};s.forEach((f,d)=>r["l"+(d+1)]={value:f.texture});let o=f=>new It({uniforms:r,vertexShader:nM,fragmentShader:f,depthTest:!1,depthWrite:!1}),a=o(iM),c=o((Ze?`#define QUICK
`:"")+sM),l=new pt(new fn(2,2),a);l.frustumCulled=!1,e.add(l);function u(f,d,v){n.samples!==v&&(n.dispose(),n.samples=v),n.setSize(f,d),s.forEach((g,m)=>g.setSize(Math.max(1,f>>m+(Ze?2:1)),Math.max(1,d>>m+(Ze?2:1))))}function h(f,d,v,g,m,p,b){r.storm.value=p,r.dusk.value=b,l.material=a;let M=n;for(let _=0;_<s.length;_++)r.base.value=M.texture,r.high.value=_===0?1:0,r.dx.value.set(1/M.width,1/M.height),a.uniformsNeedUpdate=!0,i.setRenderTarget(s[_]),i.render(e,t),M=s[_];r.base.value=n.texture,r.time.value=f,r.ratio.value=n.width/n.height,r.hurt.value=v,r.blast.value=g,r.flight.value=m,r.dx.value.set(1/n.width,1/n.height),r.sunUV.value.set(.5+.5*d.x,.5+.5*d.y),l.material=c,i.setRenderTarget(null),i.render(e,t)}return{rt:n,resize:u,submit:h}}async function km(){let i=document.getElementById("gl"),e=i.getContext("webgl2",{powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1});if(!e||!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")))throw Error("WebGL2");let t=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES)||[],[n,s]=await Promise.all([Ga("v7-713b9affa0df/dawn.jpg"),ud()]);Kn(93,"\u6B63\u5728\u51C6\u5907\u573A\u666F");let r=new Ec({canvas:i,context:e,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1});r.autoClear=!1,r.shadowMap.enabled=!Ze,r.shadowMap.type=Ul,r.info.autoReset=!1;let o=Bm(r),a=Em(s["wear.dat"]),c=await Om(s,r,a.lights);await n.decode?.();let l=new kt(n);l.colorSpace=Lt,l.needsUpdate=!0;let u=Mm(l,s["sea.dat"]),h=1;function f(g,m,p,b){h=g/m;let M=Math.round(g*p),_=Math.round(m*p);r.setSize(M,_,!1),o.resize(M,_,t.includes(b)?b:0)}function d(g,m,p,b,M,_,R,T,I=0,E=0,A=0,S=0){r.info.reset(),r.setRenderTarget(o.rt),r.clear();let L=T?T.player.x*.079:b*1.2,W=T?T.time:0;function U(ee,K){return _n.smoothstep(W,ee,K)}let O=T?.mode===3?[0,1,2][(T.wave-1)%3]:T?.mode||0,z=O===1?.27+.22*Math.sin(W*.16):O===2?.08:U(20,32)*(1-U(49,60)),F=O===1?0:O===2?.81:U(58,80),J=1-.56*z-.21*F,q=u.draw(r,h,g,m,p,L,(1-p)*(-.029+.022*Math.sin(g*.35))-.047*_,J,z,F,W,O);r.clearDepth(),a.prepare(T,g),a.behind(r,h,g,p,_,T,m,z),c.draw(h,g,p,b,M,_,R,T,E,A,S,z,F),a.draw(r,h,g,T,_),o.submit(g,q,I,E,p,z,F)}function v(g){c.setCraft(g),a.setCraft(g)}return{r,ships:c,level:u,resize:f,draw:d,vfx:a,setCraft:v}}var sn=(i,e,t)=>Math.min(t,Math.max(e,i)),pa=(i,e,t)=>i+(e-i)*t,pf=i=>i*i*(3-2*i),rM={scout:9,heavy:16,ace:12,boss:46},oM={scout:120,heavy:420,ace:900,boss:12e3},Nc=[{hp:0,level:1,damage:100,shield:0},{hp:1,level:2,damage:108,shield:0},{hp:2,level:2,damage:118,shield:1},{hp:3,level:3,damage:125,shield:1}];function ga(i){let e=r=>Number.isInteger(i?.[r])?sn(i[r],0,3):0,t=e("pulse"),n=e("wing"),s=e("energy");return{pulseDamage:36+12*t,bossDamage:61+20*t,invuln:1.5+.25*t,wingSeconds:13+3*n,wingLimit:24+6*n,repair:2+e("repair"),energy:30+15*s,startEnergy:70+5*s}}var Mn=[{title:"\u7834\u6653\u7A81\u88AD",kind:"\u6218\u5F79",code:"DAWN",info:"\u7A7F\u8D8A\u4E09\u6BB5\u6D77\u57DF\uFF0C\u51FB\u8D25\u8680\u65E5\u6BCD\u8230\u3002",stages:["\u7834\u4E91\u7A81\u5165","\u5CE1\u6E7E\u5C01\u9501","\u9006\u5149\u8FFD\u51FB","\u6BCD\u8230\u51B3\u6218"],ends:[27,56,85],boss:"\u8680\u65E5\u6BCD\u8230"},{title:"\u6781\u5149\u62A4\u822A",kind:"\u62A4\u822A",code:"AURORA",info:"\u5B88\u4F4F\u84DD\u8272\u9632\u7EBF 72 \u79D2\u3002\u5DE6\u53F3\u5BF9\u51C6\u7EA2\u6807\u673A\u6216\u7528\u5927\u62DB\u62E6\u622A\u3002\u6BCF\u6F0F\u8FC7\u4E00\u67B6\u635F\u5931\u4E00\u683C\u62A4\u822A\u503C\u3002",stages:["\u51B0\u6D77\u8D77\u822A","\u98CE\u773C\u7A7F\u8D8A","\u6781\u5149\u6E2F\u53E3"],ends:[24,48,72]},{title:"\u7194\u6D77\u593A\u6676",kind:"\u6536\u96C6",code:"EMBER",info:"\u5728 78 \u79D2\u5185\u6536\u96C6 8 \u679A\u7D2B\u6676\u3002\u51FB\u7834\u6807\u6709\u83F1\u5F62\u7684\u654C\u673A\u53EF\u83B7\u5F97\u7D2B\u6676\uFF0C\u96C6\u9F50\u540E\u8FCE\u6218\u711A\u661F\u6BCD\u8230\u3002",stages:["\u706B\u5C71\u7FA4\u5C9B","\u7194\u6F6E\u56DE\u65CB","\u6676\u6838\u5012\u8BA1\u65F6","\u711A\u661F\u964D\u4E34"],ends:[26,52,78],boss:"\u711A\u661F\u6BCD\u8230"},{title:"\u65E0\u5C3D\u7A81\u56F4",kind:"\u751F\u5B58",code:"INFINITY",info:"\u6BCF 20 \u79D2\u8FCE\u6765\u65B0\u4E00\u6CE2\u654C\u673A\u3002\u6BCF\u5B88\u4F4F\u4E00\u6CE2\u90FD\u4F1A\u83B7\u5F97\u751F\u5B58\u5956\u52B1\uFF0C\u96BE\u5EA6\u968F\u6CE2\u6B21\u4E0A\u5347\u3002",stages:["\u65E0\u5C3D\u7A81\u56F4"],ends:[]}],aM=["power","shield","wing","energy","repair"];function zm(i,e=0){let t=[],n=i===3,s=n?20:i===1?24:26;for(let r=0;r<(n?1:3);r++){let l=function(h,f,d,v,g="",m=0,p=c){t.push([a+h,f,d,v,p,g,m])},u=function(h,f,d,v,g="braid"){for(let m=0;m<f;m++){let p=2*m/(f-1)-1;l(h+.32*m,"scout",p*.76*d,g,m===Math.floor(f/2)?v:"",m,d)}},o=n?e:r,a=o*s,c=o%2?-1:1;if(i===1){u(.15,4,c,r?"shield":"power"),u(6.3,4,-c,"wing","line"),l(9.5,r===2?"ace":"heavy",-.52*c,"guard",r===1?"repair":"power"),u(14.1,5,-c,"energy","crosswind");for(let h=0;h<4+r;h++){let f=2.3+h*(r===2?3.25:4.2);l(f,"scout",c*[.05,-.81,.81,-.53,.7,-.74][h],"breach",h===2?"shield":"",h)}r!==2&&u(19.1,3,c,"repair","line")}else if(i===2){for(let h=0;h<4;h++)u(.1+h*5.9,4+(r===2?1:0),h%2?c:-c,"core",h%2?"crosswind":"braid"),l(2.13+h*5.9,"scout",.55*Math.sin(h*4.6+r),"line","core",1,-c);l(4.9,"heavy",-.34*c,"guard","power"),l(12.3,r>0?"ace":"heavy",.43*c,"guard",r===2?"repair":"wing"),l(19.4,"scout",-.2*c,"line",r===1?"repair":"shield"),r>0&&l(18.7,"heavy",.63*c,"guard","energy")}else{let h=["braid","vee","crosswind","line"];for(let f=0;f<4;f++){let d=o*4+f;u(.2+f*4.9,4+Math.min(3,Math.floor(o/2)),f%2?1:-1,aM[d%5],h[(d+o)%4])}l(3.7,o%2?"ace":"heavy",.48*c,"guard",o%2?"wing":"power"),l(11.9,o<2?"heavy":"ace",-.48*c,"guard",o%2?"energy":"shield"),o>=2&&l(13,"heavy",.53*c,"guard","repair"),o>=5&&l(6.6,"ace",-.51*c,"guard","energy")}}return i===2&&t.push([78.8,"boss",0,"boss",1,"",0]),t.sort((r,o)=>r[0]-o[0])}function lM(){let i=[];function e(n,s,r,o=1,a="",c=.72){for(let l=0;l<r;l++){let u=2*l/(r-1)-1,h,f;s==="hook"?(h=l*.43,f=o*c):s==="cross"?(h=l*.31,f=o*(.92-.12*l)):(h=s==="vee"?Math.abs(u)*1.2:l*.23,f=o*u*c),i.push([n+h,"scout",f,s,o,l===Math.floor(r/2)?a:"",l])}}function t(n,s,r="",o="heavy"){i.push([n,o,s,"guard",Math.sign(s)||1,r,0])}return e(.15,"vee",5,1,"power",.68),e(3.7,"hook",5,-1,"energy"),e(6.7,"hook",5,1,""),t(9.8,0,"power"),e(11.3,"line",4,1,"",.81),e(14.6,"cross",5,-1,"repair"),t(18.3,.59,"energy","ace"),e(19,"hook",4,-1),e(22,"vee",5,1,"power"),t(27.15,-.5,"power"),t(27.9,.5,"energy"),e(29,"vee",5,-1,"",.6),e(32,"cross",5,1,"repair"),e(33.4,"cross",5,-1),e(36.7,"line",6,-1,"power"),t(39,.12,"energy","ace"),e(40.5,"hook",5,-1),e(42.8,"hook",5,1,"repair"),t(46.2,.58,"power"),t(46.2,-.58,"energy"),e(47.6,"vee",5,1),e(50.5,"line",6,1,"energy"),e(56.15,"vee",5,-1,"repair"),t(56.9,0,"power","ace"),e(59.6,"cross",5,-1),e(60,"cross",5,1,"energy"),t(63.9,.61,"repair"),t(64.4,-.61,"power"),e(65.4,"hook",5,-1),e(67.4,"hook",5,1,"energy"),e(70.5,"line",6,-1,"repair"),t(72.6,-.56,"energy","ace"),t(74.4,.56,"power","ace"),e(75.1,"vee",5,1),e(78.1,"line",5,1,"repair"),i.push([86,"boss",0,"boss",1,"",0]),i.sort((n,s)=>n[0]-s[0])}var ma=class{constructor(e,t=!1,n=0,s={}){this.mode=n,this.plan=Mn[n];let r=s?.daily;this.daily=n===3&&Number.isInteger(r)&&r>=0&&r<=3?r:null,this.hpScale=this.daily===0?1.2:this.daily===2?1.5:1,this.speedScale=this.daily===1||this.daily===3?1.15:1,this.integrity=this.maxIntegrity=t?4:6,this.cores=0,this.required=8,this.reason="",this.convoy=0,this.alarm=0,this.wave=1,this.duration=this.daily!==null?60:this.plan.ends[this.plan.ends.length-1]||20,this._extent=e,this.hard=t,this.time=0,this.sector=1,this.state="playing",this.score=0,this.combo=0,this.mult=1,this.kills=0,this.bestCombo=0,this.pickups=0,this.pulses=0,this.raiders=0,this.heavies=0,this.runCoins=0,this.grazes=0,this.overdrive=0,this.ult=null,this._lastGrazeTip=-1,this.craft=Number.isInteger(s?.craft)&&Nc[s.craft]?s.craft:0,this.items=ga(s?.upgrades);let o=Nc[this.craft],a=(t?5:8)+o.hp;this.damageScale=o.damage/100,this.player={x:0,y:80,vx:0,vy:0,width:14,r:1.3,hp:a,maxHp:a,invuln:0,energy:this.daily===1?100:this.items.startEnergy,level:this.daily===2?5:o.level,shield:o.shield,wing:this.daily===0?30:0},this.boss=null,this.enemies=[],this.shots=[],this.bullets=[],this.drops=[],this.warnings=[],this._next=1,this._script=n?zm(n):lM(),this._cursor=0,this._cool=.15,this._volley=0,this._lastKill=-10,this.events=[{type:"sector",sector:1,x:0,y:50,title:this.stage}]}get escortRange(){return Math.min(13,Math.max(5.3,this.maxX*.32))}get stage(){return this.mode===3?"\u7B2C "+this.wave+" \u6CE2":this.plan.stages[this.sector-1]}get progress(){if(this.daily!==null)return sn(this.time/this.duration,0,1);if(this.mode===3)return this.time%20/20;let e=this.plan.ends[this.sector-1],t=this.plan.ends[this.sector-2]||0;return e?sn((this.time-t)/(e-t),0,1):1}_lose(e){this.state==="playing"&&(this.reason=e,this.state="lost",this._event("lost",this.player))}_transition(){if(this.mode===3){if(this.daily!==null&&this.time>=this.duration-1e-8){this.time=this.duration,this.wave=this.sector=3,this.score+=1500,this.state="won",this.bullets.length=this.warnings.length=0,this._event("won",this.player);return}if(this.daily!==null&&Math.abs(this.time-this.wave*20)<1e-8&&(this.time=this.wave*20),this.time<this.wave*20)return;this.score+=Math.min(5e3,this.wave*500),this._script=zm(3,this.wave++),this._cursor=0,this.sector=Math.min(3,this.wave),!this.hard&&this.wave%3===0&&this.wave<=6&&(this.player.hp=Math.min(this.player.maxHp,this.player.hp+1))}else{if(this.sector>=4||this.time<this.plan.ends[this.sector-1])return;if(this.sector===3&&this.mode===1){this.state="won",this.score+=this.integrity*2e3+this.player.hp*500,this.bullets.length=0,this._event("won",this.player);return}if(this.sector===3&&this.mode===2&&this.cores<this.required){this._lose("\u7D2B\u6676\u4E0D\u8DB3");return}this.sector++,!this.hard&&this.player.hp<this.player.maxHp&&(this.player.hp=Math.min(this.player.hp+2,this.player.maxHp),this._event("pickup",this.player,{kind:"repair"}))}this._event("sector",{x:0,y:50},{sector:this.sector,title:this.stage,wave:this.mode===3?this.wave:0})}get maxX(){return this._extent}set maxX(e){if(!(e>0)||e===this._extent)return;let t=e/this._extent;if(this._extent=e,this.ult){this.ult.x*=t;for(let n of this.ult.arcs)n.x*=t,n.x2*=t}this.player.x=sn(this.player.x*t,6-e,e-6),this.player.vx=0;for(let n of[this.enemies,this.shots,this.bullets,this.drops,this.warnings])for(let s of n)s.x*=t,s.x2!=null&&(s.x2*=t),n===this.enemies&&(this._place(s),s.vx=0)}_event(e,{x:t,y:n},s){this.events.push({type:e,x:t,y:n,...s})}_reward(e){this.player.energy=Math.min(100,this.player.energy+e)}_spawn([,e,t,n,s,r,o]){let a=this.mode===3?Math.min(3,Math.floor((this.wave-1)/2)):this.sector-1,c=Math.ceil({scout:4+a*.8,heavy:36+a*10,ace:68+a*19,boss:this.mode===2?1320:1180}[e]*(this.hard?1.15:1))*this.hpScale,l={id:this._next++,type:e,lane:t,path:n,side:s,gift:r,slot:o,width:rM[e],raider:n==="breach",tier:a,vx:0,vy:0,hp:c,maxHp:c,flash:0,age:0,shot:0,delay:1.46+.19*(o%3),phase:1,drift:0};e==="boss"&&(this.boss=l,l.delay=3.05),this._place(l),this.enemies.push(l)}_place(e){let t=e.age,n=e.side,s=this.maxX;if(e.type==="boss"){e.width=Math.min(46,s*1.67);let r=e.drift,o=Math.max(1,s-e.width*.52)*.73;e.x=o*(.72*Math.sin(.64*r)+.28*Math.sin(1.34*r)),e.y=pa(-20,23,pf(Math.min(1,t/3)))+2.4*Math.sin(.85*r)}else if(e.path==="guard"){let r=e.type==="ace",o=Math.max(0,t-1.9),a=Math.max(0,t-(r?8.7:7.4)),c=pa(-11,r?22:19,pf(Math.min(t/1.9,1)));if(e.y=c+Math.sin(1.6*o)*2.8+15*a*a,r){let l=pf(Math.min(o/2.1,1));e.x=pa(e.lane,n*.69*Math.cos(o*1.07),l)*(s-4)}else e.x=e.lane*(s-5)+Math.sin(o*1.3)*n*(s-3)*.15}else{let r=t*(1+e.tier*.06+(this.hard?.07:0)),o=e.lane;if(e.y=-6+r*14.8+2.1*Math.max(0,r-3.4)**2,e.path==="breach"){let a=Math.sin(t*2.1+n*.9)*.09;e.y=-6+t*(15+e.tier*1.5),o=e.lane*.86+a}else e.path==="braid"?(o=e.lane*Math.cos(.86*r)+.2*Math.sin(r*1.53)*n,e.y=-7+14*r+3.2*Math.sin(r*1.38)):e.path==="crosswind"?(o=n*.78*Math.cos(r*.75+e.slot*.57),e.y=-7+13*r+1.56*r*r*.42):e.path==="hook"?(o=n*(.8*Math.cos(.96*r)-.02),e.y=-6+r*13.5+4*Math.sin(1.55*r)+3*Math.max(0,r-3.2)**2):e.path==="cross"?(o=e.lane-n*.3*r,e.y=-6+17*r):e.path==="line"?o+=n*.13*Math.sin(1.8*r+.32*e.slot):o=o*(.87+.25*Math.cos(2*r))+n*.14*Math.sin(1.15*r);e.x=(s-3)*o}}_shot(e,t,n,s,r,o){let a=this.damageScale*(this.overdrive>0?1.3:1);this.shots.push({id:this._next++,x:e,y:t,vx:n,vy:s,r:r==="bolt"?.68:1.1,type:r,damage:o*a,charged:this.overdrive>0,age:0})}_target(e,t,n){let s,r=1/0;for(let o of this.enemies){if(o.hp<=0||o.y<-2||o.y>t+.4)continue;let a=Math.max(0,Math.abs(e-o.x)-o.width*.3);if(a>n)continue;let c=(t-o.y)*.42+a;c<r&&(r=c,s=o)}return s}_fire(){let e=this.player;this._volley++;let t=this._target(e.x,e.y,Math.max(9,this.maxX*.24)),n=0;if(t){let s=Math.max(1,e.y-t.y-3),r=s/(156+t.vy);n=sn(Math.atan2(t.x+t.vx*r*.78-e.x,s),-.3,.3)}for(let s of[-1,1]){if(this._shot(e.x+s*1.62,e.y-3.5,Math.sin(n)*156,-Math.cos(n)*156,"bolt",1),e.level>=2){let r=n+s*(e.level>=4?.094:.135);this._shot(e.x+s*3.7,e.y-1,Math.sin(r)*148,-Math.cos(r)*148,"bolt",e.level>=4?.73:.5)}e.level>=3&&this._volley%(e.level>=5?4:6)===0&&this._shot(e.x+s*5,e.y,s*39,-70,"seeker",e.level===5?3:2.4)}if(e.wing>0)for(let s of[-1,1])this._shot(e.x+s*7.2,e.y+1.5,-s*15,-139,"seeker",1.65);this._event("fire",e,{craft:this.craft,pan:sn(e.x/this.maxX,-1,1),charged:this.overdrive>0,level:e.level}),this._cool+=e.level>=4?.127:.146}_bullet(e,t,n,s,r="orb"){let o=s*(this.hard?1.14:1)*(this.mode===3?1+Math.min(.38,.026*(this.wave-1)):1)*this.speedScale;this.bullets.push({id:this._next++,x:e,y:t,vx:o*Math.sin(n),vy:o*Math.cos(n),r:r==="plasma"?1.52:r==="dart"?.78:1.03,type:r,grazed:!1})}_fan(e,t,n,s,r,o,a){if(!(Math.hypot(this.player.x-e,this.player.y-t)<15))for(let c=0;c<n;c++)this._bullet(e,t,r+(c-(n-1)*.5)*s,o,a)}_attack(e){let t=this.player,n=e.tier,s=e.shot++,r=Math.atan2(t.x-e.x,Math.max(10,t.y-e.y));if(e.type==="scout"){if(e.delay+=this.hard?1.82:2.22,e.y>t.y-13||e.y>55||s>1)return;let o=(n>0||this.hard)&&(e.slot+s)%3===0;this._fan(e.x,e.y+2,o?3:1,.27,r*.81,22+n*3,"dart")}else if(e.type==="heavy"){if(e.delay+=this.hard?1.25:1.55,e.age>7.4)return;this._fan(e.x,e.y+3,5+n*2,.245,r*.63,21+n*2,"orb"),s%2&&this._fan(e.x,e.y+3,1,0,r,34,"plasma")}else if(e.type==="ace"){if(e.delay+=this.hard?.79:.99,e.age>8.7)return;s%3!==1?this._fan(e.x,e.y+2,3+n*2,.175,r,31+n*1.6,"dart"):this._fan(e.x,e.y+2,9,.3,e.side*.06,22,"orb")}else{let o=e.phase,a=o===1?5:o===2?6:7,c=s%a,l=e.x,u=e.y+5;if(this.mode===2&&c%2===1){for(let h=0;h<9+o*2;h++){let f=(h/(9+2*o)-.5)*2.67+Math.sin(s*.96)*.24;this._bullet(l,u,f,18+o*1.6,h%3===1?"plasma":"orb")}o===3&&this._fan(l,u,3,.18,r,33,"dart"),e.delay+=o===3?.87:1.02;return}if(c===0){let h=sn(t.x,-this.maxX*.6,this.maxX*.6),f=o===1?3:5,d=Math.min(22,this.maxX*.4),v=this.hard?.86:1.1,g=sn(h,-this.maxX+d*(f-1)/2,this.maxX-d*(f-1)/2);for(let m=0;m<f;m++){let p=m-(f-1)/2;this.warnings.push({id:this._next++,x:l+p*8*e.width/46,y:u,x2:g+p*d,y2:104,width:5.5,left:v,duration:v})}this._event("warn",e),e.delay+=v+1.06;return}if(c===a-1){this._fan(l,u,13+o*2,.192,0,19+o,"orb"),e.delay+=1.52;return}if(o===1)this._fan(l,u,7,.25,r*.85,26,"dart"),c===2&&this._fan(l,u,3,.49,r*.87,23,"plasma");else if(o===2){for(let h of[-1,1])this._fan(l+h*14*e.width/46,u,5,.32,-h*(c-1)*.18,23+c,"orb");c%2&&this._fan(l,u,3,.23,r,35,"dart")}else{let h=(c-3)*.21;if(this._fan(l,u,11,.275,h,23,"orb"),this._fan(l,u,3,.44,r,34,"dart"),c%2===0)for(let f of[-1,1])this._fan(l+f*13*e.width/46,u,3,.48,-.12*f,24,"plasma")}e.delay+=[0,.99,.84,.72][o]*(this.hard?.88:1)}}_drop(e,t,n){n==="repair"&&this.player.hp>=this.player.maxHp&&(n=this.player.level<5?"power":"energy"),n==="power"&&this.player.level===5&&(n="energy");let s=null;n==="core"&&(this.emitted=(this.emitted||0)+1,s=(this.emitted%2?1:-1)*(this.maxX-5)*(.59+.32*Math.abs(Math.cos(this.emitted*1.6)))),this.drops.push({id:this._next++,x:sn(e,4-this.maxX,this.maxX-4),y:t,type:n,age:0,dest:s})}_damage(e,t,n){if(e.hp<=0||this.state!=="playing")return;let s=n&&e.raider&&Math.abs(this.player.x-e.x)>this.escortRange;if(s||(e.hp=Math.max(0,e.hp-t)),n){let r=(n.vx||0)-e.vx,o=(n.vy??-156)-e.vy,a=Math.hypot(r,o)||1,c=sn((n.x-e.x)/(.48*e.width),-1,1);if(this._event(s?"deflect":"hit",n,{kind:e.type,target:e,side:c,dx:r/a,dy:o/a,heavy:n.type==="seeker",charged:!!n.charged,craft:this.craft,lethal:e.hp===0,pan:sn(n.x/this.maxX,-1,1)}),s)return}if(e.flash=n?0:.055,e.hp>0){e===this.boss&&e.hp/e.maxHp<1-e.phase/3&&(e.phase++,e.shot=0,e.delay=1.45,this.bullets.length=this.warnings.length=0,this._drop(e.x,e.y+7,e.phase===2?"power":"repair"),this._event("phase",e,{phase:e.phase}));return}this.kills++,e.raider&&this.raiders++,(e.type==="heavy"||e.type==="ace"||e.type==="boss")&&this.heavies++,this.craft===2&&this.kills%18===0&&this.player.hp<this.player.maxHp&&(this.player.hp++,this._event("regenerate",this.player)),this.combo++,this._lastKill=this.time,this.mult=Math.min(5,1+Math.floor(this.combo/5)),this.bestCombo=Math.max(this.bestCombo,this.combo),this.score+=oM[e.type]*this.mult,this._reward(e.type==="scout"?3:7),this._event("kill",e,{kind:e.type,pan:sn(e.x/this.maxX,-1,1)*.73}),e.gift?this._drop(e.x,e.y,e.gift):this.mode===0&&this.kills%21===0&&this._drop(e.x,e.y,this.kills%42===0?"wing":"shield"),e===this.boss&&(this.state="won",this.score+=this.player.hp*1e3,this.boss=null,this.warnings.length=this.bullets.length=0,this._event("won",e))}_hurt(){let e=this.player;if(!(e.invuln>0||this.state!=="playing")){if(e.shield){e.shield=0,e.invuln=1.25,this._event("block",e);return}e.invuln=this.boss?this.hard?1.1:1.49:this.mode===3?Math.max(.84,(this.hard?1.55:2.12)-.15*(this.wave-1)):this.hard?1.6:2.35,e.hp--,this.combo=0,this.mult=1,this._reward(16),this._event("hurt",e),e.hp<=0&&this._lose("\u6218\u673A\u5760\u6BC1")}}_collect(e){let t=this.player,n=this.items,s=t.hp,r=t.wing,o=t.energy,a=e.type;this.pickups++,e.type==="core"?(this.cores++,this.score+=550,this._reward(8)):e.type==="wing"?t.wing=Math.max(t.wing,Math.min(n.wingLimit,t.wing+n.wingSeconds)):e.type==="shield"?(t.shield&&this._reward(25),t.shield=1):e.type==="power"&&t.level<5?t.level++:e.type==="repair"&&t.hp<t.maxHp?t.hp=Math.min(t.hp+n.repair,t.maxHp):(this._reward(e.type==="energy"?n.energy:30),a="energy"),this.score+=this.daily===3?1200:200;let c=a==="wing"?Math.ceil(t.wing)-Math.ceil(r):a==="repair"?t.hp-s:a==="energy"?Math.floor(t.energy)-Math.floor(o):0;this._event("pickup",e,{kind:a,amount:c})}_cast(){let e=this.player,t=this.craft;this.ult={id:t,x:e.x,y:e.y,age:0,duration:[1,4,2,3][t],round:0,arcs:[]},this.pulses++,e.energy=0,e.invuln=Math.max(this.items.invuln,e.invuln),this.warnings.length=this.bullets.length=0,t===3&&(this.overdrive=5),this._event("special",e,{craft:t,pan:sn(e.x/this.maxX,-1,1)});for(let n of this.enemies)n.delay=Math.max(n.delay,.45)}_ultStrike(e,t){let n=e===this.boss?this.items.bossDamage:this.items.pulseDamage;this._damage(e,n*t)}_chain(e){let t=this.player,n=[],s=t.x,r=t.y-4;for(let o=0;o<5;o++){let a=null,c=1/0;for(let h of this.enemies){if(h.hp<=0||h.y<-2||h.y>102||Math.abs(h.x)>this.maxX+h.width*.38||n.includes(h))continue;let f=(s-h.x)**2+(r-h.y)**2;f<c&&(c=f,a=h)}if(!a||this.state!=="playing")break;n.push(a);let l=a.x,u=Math.max(0,a.y);e.arcs.push({x:s,y:r,x2:l,y2:u,age:0,seed:a.id*31+e.round*37+o}),this._ultStrike(a,.28),s=l,r=u}this._event("arc",t,{count:n.length,round:e.round,pan:sn(s/this.maxX,-1,1)})}_advanceUlt(e){let t=this.ult,n=this.player;if(!t)return;if(t.age+=e,t.id===2){let o=0;for(let a of t.arcs)a.age+=e,a.age<.28&&(t.arcs[o++]=a);t.arcs.length=o}let s=t.id===2?.4:.2,r=[1,20,5,15][t.id];for(;t.round<r&&t.age+1e-8>=t.round*s&&this.state==="playing";){if(t.round++,t.id===2){this._chain(t);continue}let o=0;for(let a of this.enemies)a.hp<=0||a.y<-2||a.y>103||this.state!=="playing"||t.id===1&&Math.hypot(n.x-a.x,n.y-a.y)>18+.325*a.width||t.id===3&&(a.y>=n.y||Math.abs(n.x-a.x)>5.5+.44*a.width)||(this._ultStrike(a,t.id===0?1:t.id===1?.1:.14),o++);(t.id===1||t.id===3)&&this._event("sustain",n,{craft:t.id,round:t.round,contacts:o,pan:sn(n.x/this.maxX,-1,1)})}t.age>=t.duration-1e-8&&(this.ult=null)}step(e,t){if(this.state!=="playing"||e<=0)return;let n=this.player;if(this.time+=e,this.overdrive=this.overdrive>e+1e-9?this.overdrive-e:0,n.invuln=Math.max(0,n.invuln-e),this._reward(e*(this.daily===1?5.1:1.1)),this.time-this._lastKill>4&&(this.combo=0,this.mult=1),n.wing=Math.max(0,n.wing-e),this.alarm=Math.max(0,this.alarm-e),this.convoy=.45*(this.maxX-10)*Math.sin(this.time*.51),this._transition(),this.state!=="playing")return;for(;this._cursor<this._script.length&&this._script[this._cursor][0]<=this.time;)this._spawn(this._script[this._cursor++]);let s=sn(t.x,6-this.maxX,this.maxX-6)-n.x,r=sn(t.y,this.boss?38:15,90)-n.y,o=Math.min(1,e*23,e*145/Math.max(.001,Math.hypot(s,r)));n.vx=s*o/e,n.vy=r*o/e,n.x+=s*o,n.y+=r*o,t.special&&n.energy>=100&&!this.ult?(this._cast(),this._advanceUlt(0)):this._advanceUlt(e);let a=this.ult?.id===1;this._cool-=e,this._cool<=0&&this.state==="playing"&&this._fire();for(let l of this.enemies){if(l.hp<=0)continue;l.flash=Math.max(0,l.flash-e);let u=l.x,h=l.y;if(l.age+=e,l===this.boss&&l.age>3&&this.warnings.length===0&&(l.drift+=e),this._place(l),l.vx=(l.x-u)/e,l.vy=(l.y-h)/e,l.raider&&l.y>=88){if(l.hp=0,this.integrity--,this.alarm=.72,this._event("breach",l),!this.integrity){this._lose("\u62A4\u822A\u5931\u8D25");return}continue}if(l.delay-=e,l.delay<=0&&this._attack(l),((l.x-n.x)/(l.width*.43+n.r))**2+((l.y-n.y)/(l.width*.23+n.r))**2<1&&(this._hurt(),!n.hp))return}let c=0;for(let l of this.warnings){if(l.left-=e,l.left>0){this.warnings[c++]=l;continue}let u=Math.atan2(l.x2-l.x,l.y2-l.y);for(let h=0;h<4;h++)this._bullet(l.x,l.y,u,56-6*h,h===0?"plasma":"dart")}this.warnings.length=c,c=0;for(let l of this.shots){if(l.age+=e,l.type==="seeker"){let h=this._target(l.x,l.y,Math.max(27,this.maxX*.61));if(h){let f=h.x-l.x,d=h.y-l.y,v=118/Math.max(.1,Math.hypot(f,d)),g=1-Math.exp(-11*e);l.vx=pa(l.vx,f*v,g),l.vy=pa(l.vy,d*v,g)}}l.x+=l.vx*e,l.y+=l.vy*e;let u=!1;for(let h of this.enemies)if(!(h.hp<=0||h.y<5.5||h===this.boss&&h.age<2.65)&&((h.x-l.x)/(h.width*.465+l.r))**2+((h.y-l.y)/(h.width*.245+l.r))**2<=1){this._damage(h,l.damage,l),u=!0;break}!u&&l.age<2.4&&l.y>-5&&l.y<108&&Math.abs(l.x)<this.maxX+5&&(this.shots[c++]=l)}this.shots.length=c,c=0;for(let l of this.enemies)l.hp>0&&l.y<114&&Math.abs(l.x)<this.maxX+l.width&&(this.enemies[c++]=l);if(this.enemies.length=c,this.state==="playing"){c=0;for(let l of this.bullets){if(l.x+=l.vx*e,l.y+=l.vy*e,l.y>105||l.y<-5||Math.abs(l.x)>this.maxX+4)continue;let u=(n.x-l.x)**2+(n.y-l.y)**2;if(!(a&&u<=18*18)){if(u<(l.r+n.r)**2){if(this._hurt(),!n.hp){this.bullets.length=c;return}continue}!l.grazed&&u<(l.r+n.r+1.7)**2&&!n.invuln&&(l.grazed=!0,this.grazes++,this.craft===1&&n.energy<100&&this.time-this._lastGrazeTip>1&&(this._lastGrazeTip=this.time,this._event("grazeBoost",n)),this._reward(this.craft===1?3:1.5),this.score+=25),this.bullets[c++]=l}}this.bullets.length=c,c=0;for(let l of this.drops){l.age+=e,l.y+=e*13.2;let u=n.x-l.x,h=n.y-l.y,f=Math.hypot(u,h);if(a&&f<=36){if(f<6){this._collect(l);continue}let v=Math.min(f,e*88)/f;l.x+=u*v,l.y+=h*v,l.type==="core"&&(l.dest=l.x),this.drops[c++]=l;continue}if(l.type==="core"){if(l.age<1.3&&(l.x+=(l.dest-l.x)*(1-Math.exp(-3.6*e))),f<4.9){this._collect(l);continue}f<7.5&&(l.x+=u/f*30*e,l.y+=h/f*10*e),l.y<106&&(this.drops[c++]=l);continue}if(f<6){this._collect(l);continue}let d=f<(this.hard?14:18)?53:l.type==="core"?5:l.type==="power"?7:l.type==="repair"?this.hard?1:8:3;l.x+=u/f*d*e,l.y+=h/f*Math.min(10,d)*e,l.y<106&&(this.drops[c++]=l)}this.drops.length=c}}};var Uc="skybreak.career.v1",mf=[40,60,80,100,120,160,320];function _a(i){let e=i.lastStamp===i.day,t=e?(i.visits-1)%7:i.visits%7;return{index:t,signed:e,payout:mf[t],round:Math.floor((i.visits-(e?1:0))/7)+1}}function Ma(i){return Math.floor(Date.parse(i+"T00:00:00Z")/864e5)%4}var er=[0,360,1350,3200],va=[80,220,480],Fc=["pulse","wing","repair","energy"],Gm=["kills","heavies","pickups","pulses","raiders","cores","grazes","seconds","score","wins","elite","dawn","escort","crystal"],Wm=["combo","wave"],cM=[...Gm,...Wm],ya=i=>Number.isSafeInteger(i)&&i>0?i:0,hM=(i,e)=>Math.min(e,ya(i)),xa=i=>Object.fromEntries(cM.map(e=>[e,ya(i?.[e])]));function gf(i=new Date){return[i.getFullYear(),("0"+(i.getMonth()+1)).slice(-2),("0"+i.getDate()).slice(-2)].join("-")}var Bt=(i,e,t,n,s,r,o=-1)=>({id:i,key:e,n:t,value:n,cn:s,en:r,mission:o}),uM=[[Bt("supply","pickups",3,65,"\u62FE\u53D6 3 \u4E2A\u9053\u5177\u6216\u7D2B\u6676","Collect 3 drops or crystals"),Bt("power","pulses",2,65,"\u91CA\u653E 2 \u6B21\u5927\u62DB","Use your ultimate twice"),Bt("air","seconds",45,65,"\u7D2F\u8BA1\u98DE\u884C 45 \u79D2","Fly for 45 seconds")],[Bt("ace","heavies",2,90,"\u51FB\u6BC1 2 \u67B6\u91CD\u578B\u673A\u6216\u738B\u724C","Down 2 heavy ships or aces"),Bt("style","combo",8,90,"\u8FBE\u6210 8 \u8FDE\u51FB","Reach an 8-hit combo"),Bt("bounty","score",6e3,90,"\u7D2F\u8BA1\u83B7\u5F97 6,000 \u5206","Score 6,000 points"),Bt("dodge","grazes",8,90,"\u5B8C\u6210 8 \u6B21\u64E6\u5F39","Graze 8 shots")],[Bt("base","dawn",42,120,"\u7834\u6653\u7A81\u88AD\u4E2D\u98DE\u884C 42 \u79D2","Fly 42s in Dawn Raid",0),Bt("defend","raiders",3,120,"\u6781\u5149\u62A4\u822A\u4E2D\u51FB\u6BC1 3 \u67B6\u7EA2\u6807\u673A","Intercept 3 raiders in Aurora Escort",1),Bt("gem","cores",4,120,"\u7194\u6D77\u593A\u6676\u4E2D\u6536\u96C6 4 \u679A\u7D2B\u6676","Collect 4 crystals in Ember Run",2),Bt("survive","wave",3,120,"\u65E0\u5C3D\u7A81\u56F4\u62B5\u8FBE\u7B2C 3 \u6CE2","Reach Wave 3 in Endless Flight",3)]],Xm=[Bt("first","kills",5,100,"\u521D\u6B21\u51FA\u51FB \xB7 \u7D2F\u8BA1\u51FB\u6BC1 5 \u67B6","First sortie \xB7 Down 5 enemies"),Bt("armada","kills",100,150,"\u7A7A\u57DF\u730E\u624B \xB7 \u7D2F\u8BA1\u51FB\u6BC1 100 \u67B6","Hunter \xB7 Down 100 enemies"),Bt("combo","combo",20,120,"\u4E58\u80DC\u8FFD\u51FB \xB7 \u8FBE\u6210 20 \u8FDE\u51FB","Momentum \xB7 Chain 20 hits"),Bt("campaign","wins",1,200,"\u9996\u573A\u80DC\u5229 \xB7 \u901A\u5173\u4EFB\u4E00\u4EFB\u52A1","First victory \xB7 Clear any mission"),Bt("escort","escort",1,220,"\u5B88\u671B\u8005 \xB7 \u5B8C\u6210\u6781\u5149\u62A4\u822A","Guardian \xB7 Win Aurora Escort",1),Bt("crystal","crystal",1,250,"\u9010\u7130\u8005 \xB7 \u5B8C\u6210\u7194\u6D77\u593A\u6676","Firewalker \xB7 Win Ember Run",2),Bt("wave","wave",6,240,"\u6311\u6218\u6781\u9650 \xB7 \u62B5\u8FBE\u65E0\u5C3D\u7B2C 6 \u6CE2","Endurance \xB7 Reach Wave 6",3),Bt("elite","elite",1,320,"\u738B\u724C\u98DE\u884C\u5458 \xB7 \u7CBE\u82F1\u96BE\u5EA6\u901A\u5173","Ace pilot \xB7 Win on Elite"),Bt("expert","kills",600,380,"\u957F\u7A7A\u4F20\u5947 \xB7 \u7D2F\u8BA1\u51FB\u6BC1 600 \u67B6","Legend \xB7 Down 600 enemies"),Bt("veteran","heavies",100,500,"\u5236\u7A7A\u6743 \xB7 \u51FB\u6BC1 100 \u67B6\u91CD\u578B\u673A\u6216\u738B\u724C","Dominance \xB7 Defeat 100 heavy ships or aces")];function fM(i){let e=Math.floor(Date.parse(i+"T00:00:00Z")/864e5);return[Bt("sortie","kills",10,50,"\u7D2F\u8BA1\u51FB\u6BC1 10 \u67B6\u654C\u673A","Down 10 enemies"),...uM.map((t,n)=>t[(e+n+t.length*3e4)%t.length])]}function Hm(i,e,t){return i.map(n=>({...n,count:Math.min(n.n,e[n.key]),done:e[n.key]>=n.n,paid:t.includes(n.id)}))}function Ms(i){let e=Hm(fM(i.day),i.today,i.paid),t=e.filter(c=>c.done).length,n={id:"full",count:t,n:e.length,value:125,paid:i.paid.includes("full"),done:t===e.length,cn:"\u4ECA\u65E5\u5168\u52E4",en:"Daily sweep"},s=Hm(Xm,i.total,i.medals),r=c=>c.reduce((l,u)=>l+(u.done&&!u.paid?u.value:0),0),o=r([...e,n]),a=r(s);return{today:e,bonus:n,career:s,dailyGold:o,medalGold:a,ready:o+a}}function qm(i){let e=i.kills*3+i.heavies*10+i.raiders*8+i.cores*8,t=(i.mode===3?i.wave-1:i.sector-1)*40,n=i.state==="won"?150:0,s=i.hard?Math.floor((e+t+n)*.4):0;return{combat:e,stages:t,victory:n,elite:s,total:e+t+n+s}}function vf(i){let e=i.kills*3+i.heavies*10+i.raiders*8+i.cores*8+((i.mode===3?i.wave:i.sector)-1)*40+(i.state==="won"?150:0);return e+(i.hard?Math.floor(e*.4):0)}function dM(i){let e=i.state==="won";return{...xa(i),seconds:Math.floor(i.time),wins:+e,elite:+(e&&i.hard),dawn:i.mode===0?Math.floor(i.time):0,escort:+(e&&i.mode===1),crystal:+(e&&i.mode===2),combo:i.bestCombo,wave:i.mode===3&&i.daily==null?i.wave:0}}function Vm(i,e){let t=[0,1,2,3].filter(s=>s===0||Array.isArray(i?.owned)&&i.owned.includes(s)),n=typeof i?.day=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(i.day)&&Number.isFinite(Date.parse(i.day));return{visits:ya(i?.visits),lastStamp:typeof i?.lastStamp=="string"?i.lastStamp:"",best:ya(i?.best),dailyWin:!!i?.dailyWin,coins:ya(i?.coins),owned:t,craft:t.includes(i?.craft)?i.craft:0,upgrades:Object.fromEntries(Fc.map(s=>[s,hM(i?.upgrades?.[s],3)])),total:xa(i?.total),today:xa(i?.today),day:n?i.day:e,medals:Xm.filter(s=>Array.isArray(i?.medals)&&i.medals.includes(s.id)).map(s=>s.id),paid:Array.isArray(i?.paid)?i.paid.filter(s=>typeof s=="string").slice(0,8):[]}}function Ym(i=()=>window.localStorage,e=()=>new Date){let t,n=!1,s=0;function r(){if(!n)try{i().setItem(Uc,JSON.stringify(t))}catch{n=!0}}function o(){let d=gf(e());if(!n){let v;try{v=i().getItem(Uc)}catch{n=!0}if(!n){let g;try{g=v&&JSON.parse(v)}catch{}t=Vm(g,d)}}if(t||(t=Vm(null,d)),t.day<d){let v=Ms(t).dailyGold;t.coins+=v,s+=v,t.day=d,t.today=xa(),t.paid=[],t.best=0,t.dailyWin=!1,r()}return t}function a(){o();let{signed:d,payout:v}=_a(t);return d?0:(t.coins+=v,t.visits++,t.lastStamp=t.day,r(),v)}function c(){o();let{today:d,bonus:v,career:g,ready:m}=Ms(t);if(!m)return 0;for(let p of[...d,v])p.done&&!p.paid&&t.paid.push(p.id);for(let p of g)p.done&&!p.paid&&t.medals.push(p.id);return t.coins+=m,r(),m}function l(d){if(o(),!Number.isInteger(d)||d<0||d>=er.length)return!1;if(!t.owned.includes(d)){if(t.coins<er[d])return!1;t.coins-=er[d],t.owned.push(d)}return t.craft=d,r(),!0}function u(d,v){if(o(),!Fc.includes(d))return!1;let g=t.upgrades[d];return g!==v||g>=va.length||t.coins<va[g]?!1:(t.coins-=va[g],t.upgrades[d]++,r(),!0)}function h(){return o(),{day:t.day,started:t.day,best:t.best,bonus:0,base:xa(),coins:0,last:0,dayCombo:0,dayWave:0}}function f(d,v){if(!d||!v)return 0;o();let g=dM(v),m=Math.max(0,vf(v)-d.coins);v.daily!=null&&d.started===t.day&&(t.best=Math.max(t.best,v.score),!t.dailyWin&&v.state==="won"&&(t.dailyWin=!0,d.bonus=180,t.coins+=d.bonus)),d.day!==t.day&&(d.day=t.day,d.dayCombo=d.base.combo,d.dayWave=d.base.wave);for(let p of Gm){let b=Math.max(0,g[p]-d.base[p]);t.total[p]+=b,t.today[p]+=b}for(let p of Wm)t.total[p]=Math.max(t.total[p],g[p]);return(g.combo>d.dayCombo||v.combo>0&&g.kills>d.base.kills)&&(t.today.combo=Math.max(t.today.combo,g.combo>d.dayCombo?g.combo:v.combo)),g.wave>d.dayWave&&(t.today.wave=Math.max(t.today.wave,g.wave)),t.coins+=m,d.coins+=m,d.last=v.time,d.base=g,r(),m}return o(),{refresh:o,collect:c,checkIn:a,begin:h,equip:l,upgrade:u,checkpoint:f,reload(){return t=null,s=0,n=!1,o()},get state(){return t},get temporary(){return n},rollover(){let d=s;return s=0,d}}}var Dn=i=>document.getElementById(i),li=i=>'<span class="money"><i class="coin"></i>'+i.toLocaleString("en-US")+"</span>",Zm=["#bcecff","#6ad8ff","#ff826d","#ffca73"],Oc=[["\u6E38\u96BC","Kestrel"],["\u82CD\u9E70","Goshawk"],["\u8D64\u96BC","Falcon"],["\u66DC\u91D1","Aureus"]],bs=i=>Y(...Oc[i]),tr=i=>["VF-07","VF-12","VF-21","VF-33"][i],pM=i=>tr(i)+"\u3000"+Oc[i][1].toUpperCase(),mM=[["\u53CC\u5F15\u64CE\u622A\u51FB\u673A \xB7 \u8F7B\u5DE7\u7075\u6D3B\uFF0C\u9002\u5408\u521D\u6B21\u51FA\u51FB\u3002","Nimble twin-engine interceptor."],["\u75BE\u98CE \xB7 \u64E6\u8FC7\u654C\u5F39\u65F6\u83B7\u5F97\u53CC\u500D\u80FD\u91CF\u3002","Slipstream \xB7 2\xD7 energy from grazes."],["\u81EA\u4FEE\u590D \xB7 \u6BCF\u51FB\u6BC1 18 \u67B6\u654C\u673A\uFF0C\u88C5\u7532 +1\u3002","Self-repair \xB7 +1 armor every 18 kills."],["\u8FC7\u8F7D \xB7 \u5927\u62DB\u540E 5 \u79D2\uFF0C\u5B50\u5F39\u4F24\u5BB3 +30%\u3002","Overdrive \xB7 Ult boosts shots 30% for 5s."]],gM=[["\u77AC\u95F4\u91CA\u653E\u51B2\u51FB\u6CE2\uFF0C\u547D\u4E2D\u5168\u573A\u6240\u6709\u654C\u673A\u3002","Hit every enemy on screen in a single blast."],["\u98CE\u66B4\u968F\u884C 4 \u79D2\uFF0C\u6301\u7EED\u4F24\u5BB3\u8FD1\u654C\u3001\u6E05\u9664\u654C\u5F39\u5E76\u5438\u53D6\u9644\u8FD1\u8865\u7ED9\u3002","For 4s, hit foes, clear shots and pull in drops around you."],["2 \u79D2\u5185\u81EA\u52A8\u91CA\u653E 5 \u8F6E\u95EA\u7535\uFF0C\u6BCF\u8F6E\u6700\u591A\u8FDE\u9501 5 \u4E2A\u76EE\u6807\u3002","Fire 5 lightning chains in 2s. Each hits up to 5 targets."],["\u5DE6\u53F3\u79FB\u52A8\u6218\u673A\uFF0C\u7528\u91D1\u8272\u5149\u67F1\u626B\u7A7F\u524D\u65B9\u654C\u673A\uFF0C\u6301\u7EED 3 \u79D2\u3002","Steer a piercing beam left and right for 3s."]],Bc=[["\u53CC\u7FFC\u7F16\u961F","Twin Wing","\u5F00\u5C40\u53CC\u50DA\u673A\u652F\u63F4 30 \u79D2\uFF0C\u654C\u673A\u88C5\u7532\u589E\u52A0 20%\u3002","Start with 30s of wingmen. Enemy armor +20%."],["\u80FD\u91CF\u98CE\u66B4","Energy Storm","\u6EE1\u80FD\u91CF\u51FA\u51FB\uFF0C\u6BCF\u79D2\u989D\u5916\u56DE\u80FD 4 \u70B9\uFF0C\u654C\u65B9\u5F39\u901F\u63D0\u5347 15%\u3002","Full energy and +4 energy/s. Enemy shots are 15% faster."],["\u6781\u9650\u706B\u529B","Max Power","\u5F00\u5C40\u706B\u529B\u5347\u81F3 5 \u7EA7\uFF0C\u654C\u673A\u88C5\u7532\u589E\u52A0 50%\u3002","Start at firepower Lv. 5. Enemy armor +50%."],["\u8865\u7ED9\u7ADE\u901F","Supply Rush","\u6BCF\u6B21\u62FE\u53D6\u989D\u5916\u83B7\u5F97 1,000 \u5206\uFF0C\u654C\u65B9\u5F39\u901F\u63D0\u5347 15%\u3002","+1,000 points per pickup. Enemy shots are 15% faster."]],kc=i=>Y(Bc[i][0],Bc[i][1]),_f=i=>Y(Bc[i][2],Bc[i][3]),vM={vortex:"M3 12a9 9 0 0 1 14-7M7 19a9 9 0 0 0 14-7M11 2c-6 3-6 13 1 13a3 3 0 1 0 0-6c7 0 7 10 1 13M2 14c4 5 11 4 13-1M22 10c-4-5-11-4-13 1",chain:"M14 2 6 14h5l-1 8 8-12h-5zM5 5l-3 4h3l-2 4M21 11l-2 4h3l-3 4",lance:"M12 2 9.5 18l2.5 4 2.5-4zM7 8l-1 9 2 3M17 8l1 9-2 3M3 13l-1 3m19-3 1 3",pulse:"M12 2v6m0 8v6M2 12h6m8 0h6M6 6a8.5 8.5 0 0 0 0 12m12 0a8.5 8.5 0 0 0 0-12M10 12l2-2 2 2-2 2z",wing:"m12 3 3 9-3-2-3 2zM6 10l3 9-3-2-3 2zm12 0 3 9-3-2-3 2z",energy:"M14 2 5 13h6l-1 9 9-12h-6z",repair:"M12 2 3 6v6c0 5 6 9 9 10 3-1 9-5 9-10V6zM12 8v7m-3.5-3.5h7",tick:"m4 12 5 5L20 6",back:"m15 5-7 7 7 7",right:"m9 5 7 7-7 7",lock:"M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3",trophy:"M6 3h12v5c0 6-3 8-6 8S6 14 6 8zM6 6H2c0 5 2 6 5 6m11-6h4c0 5-2 6-5 6m-5 4v5m-5 0h10",calendar:"M4 5h16v16H4zm4-3v6m8-6v6M4 10h16m-11 5 2 2 4-4",star:"M12 2l3.1 6.7 7.1 1-5.1 5 .95 7.3L12 18.2 5.9 22l1-7.3-5.1-5 7.1-1z"},bn=i=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${vM[i]}"/></svg>`,$m={garage:["\u6218\u673A\u5E93","Hangar"],gear:["\u9053\u5177\u5347\u7EA7","Gear"],tasks:["\u6BCF\u65E5\u4EFB\u52A1","Daily"],sign:["\u7B7E\u5230","Check-in"]};function Mf(){return document.documentElement.dataset.pilot==="temporary"?Y("\u4EC5\u672C\u6B21\u6E38\u620F\u6709\u6548","Session only"):Y("\u6E38\u5BA2\u8FDB\u5EA6\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668","Guest progress stays in this browser")}var Km=i=>Y(...$m[i]);function yf(i){return i?'<i class="notice"></i>':""}function yM(i){return li(i.coins)}function xM(i,e,t){let n=Nc[e],s=i.owned.includes(e),r=e===i.craft,o=er[e]-i.coins,a=[[Y("\u521D\u59CB\u88C5\u7532","Armor"),(t?5:8)+n.hp],[Y("\u521D\u59CB\u706B\u529B","Firepower"),"LV."+n.level],[Y("\u5B50\u5F39\u4F24\u5BB3","Damage"),n.damage+"%"],[Y("\u521D\u59CB\u62A4\u76FE","Shield"),n.shield?"\xD71":"\u2014"]],c=Oc.map((u,h)=>{let f=h===i.craft?Y("\u51FA\u6218\u4E2D","Active"):i.owned.includes(h)?Y("\u5DF2\u89E3\u9501","Owned"):li(er[h]);return`<button id="craft${h}" class="airTile" style="--ink:${Zm[h]};--part:${h*100/3}%" data-id="${h}" aria-pressed="${h===e}">
   <i class="shipIcon"></i><span><strong>${bs(h)}</strong><small>${f}</small></span>
   ${i.owned.includes(h)?"":bn("lock")}</button>`}).join(""),l=r?bn("tick")+Y("\u5F53\u524D\u51FA\u6218","Equipped"):s?Y("\u8BBE\u4E3A\u51FA\u6218","Equip"):Y("\u89E3\u9501\u5E76\u51FA\u6218","Unlock & equip")+li(er[e]);return`<div class="bay" style="--ink:${Zm[e]}">
    <div class="airProfile">
     <div class="planeName">
      <div class="airTitle"><div class="eyebrow">${tr(e)}<i></i>${s?Y("\u5DF2\u5165\u5E93","IN FLEET"):Y("\u5F85\u89E3\u9501","LOCKED")}</div>
      <h2>${bs(e)}${Di()?"":"<small>"+Oc[e][1].toUpperCase()+"</small>"}</h2></div>
      <p class="trait">${Y(...mM[e])}</p>
     </div>
     <div class="specs">
      <div class="ability" style="--accent:${Ts[e]}">
       <i>${bn(["pulse","vortex","chain","lance"][e])}</i>
       <div><h3><small>${Y("\u5927\u62DB","ULTIMATE")}</small>${Y(...as[e])}</h3>
       <p>${Y(...gM[e])}</p></div>
      </div>
      <div class="numbers">${a.map(([u,h])=>`<div><small>${u}</small><b>${h}</b></div>`).join("")}</div>
     </div>
    </div>
    <div class="fleet">${c}</div>
    <div class="purchase">
     <button id="tryCraft" class="soft">${Y("\u8BD5\u98DE 25 \u79D2","Try \xB7 25s")}<small>${Y("\u6EE1\u80FD\u91CF\u51FA\u51FB","Full charge")}</small></button>
     <button id="equip" class="buy" ${r||!s&&o>0?"disabled":""}>${l}</button>
    </div>
    <div class="footnote">${!s&&o>0?`<button id="earn">${Y("\u8FD8\u5DEE "+o+" \u91D1\u5E01\uFF0C\u524D\u5F80\u4EFB\u52A1","Need "+o+" more coins \xB7 View tasks")} \u203A</button>`:Y("\u8BD5\u98DE\u4E0D\u5F71\u54CD\u6218\u7EE9\uFF0C\u4E0D\u8BA1\u5165\u4EFB\u52A1","Trials do not count toward scores or rewards.")}</div>
 </div>`}function xf(i,e){let t=ga({[i]:e});return{pulse:[Y("\u5927\u62DB\u5F3A\u5316","Ultimate"),Y("\u57FA\u7840\u4F24\u5BB3","Base damage"),t.pulseDamage,t.bossDamage,t.invuln],wing:[Y("\u53CC\u50DA\u673A","Wingmen"),Y("\u652F\u63F4\u65F6\u957F","Duration"),t.wingSeconds+"s",Y("W\u3000\u53E0\u52A0\u4E0A\u9650 "+t.wingLimit+" \u79D2","W\u3000Stack limit "+t.wingLimit+"s")],repair:[Y("\u88C5\u7532\u7EF4\u4FEE","Repair"),Y("\u4FEE\u590D\u88C5\u7532","Armor"),"+"+t.repair,Y("\uFF0B\u3000\u62FE\u53D6\u65F6\u7ACB\u5373\u6062\u590D\u88C5\u7532","\uFF0B\u3000Repair on pickup")],energy:[Y("\u80FD\u91CF\u8865\u7ED9","Energy"),Y("\u62FE\u53D6\u56DE\u80FD","Charge"),"+"+t.energy,Y("E\u3000\u521D\u59CB\u80FD\u91CF "+t.startEnergy+"%","E\u3000Start at "+t.startEnergy+"%")]}[i]}function _M(i){let e=Fc.map((t,n)=>{let s=i.upgrades[t],r=xf(t,s),o=xf(t,s+1),a=s===3,c=va[s],l=c-i.coins,u=(f,d="")=>r[f]+d+(a?"":" <em>\u2192 "+o[f]+d+"</em>"),h=t==="pulse"?Y("\u6BCD\u8230\u57FA\u7840\u4F24\u5BB3 ","Base vs. boss ")+u(3)+"<br>"+Y("\u65E0\u654C\u65F6\u95F4 ","Immune ")+u(4,"s"):r[3]+(!a&&t!=="repair"?"<br><em>"+Y("\u4E0B\u4E00\u7EA7\u3000","Next \xB7 ")+o[3].replace(/^[WE]　/,"")+"</em>":"");return`<article class="upgrade" style="--ink:${["#69e4ff","#9dbeff","#6df4bb","#ffba6f"][n]}">
    <header><div class="chip">${bn(t)}</div><div><h3>${r[0]}</h3><div class="ticks"><span>LV.${s+1}</span>${[0,1,2,3].map(f=>'<i class="'+(f<=s?"on":"")+'"></i>').join("")}</div></div></header>
    <div class="statChange">${r[1]} <b>${r[2]}</b> ${a?"":bn("right")+"<strong>"+o[2]+"</strong>"}</div>
    <p>${h}</p>
    <button class="levelUp" data-item="${t}" data-rank="${s}" id="up-${t}" ${a||l>0?"disabled":""}>
     ${a?bn("tick")+Y("\u5DF2\u6EE1\u7EA7","Max level"):(l>0?Y("\u8FD8\u5DEE "+l,"Need "+l+" more"):Y("\u5347\u7EA7","Upgrade"))+li(c)}</button>
   </article>`}).join("");return`<div class="ledger"><div class="sectionHead"><h2>${Km("gear")}</h2><span>${Y("\u5168\u673A\u578B\u901A\u7528 \xB7 \u6C38\u4E45\u751F\u6548","Permanent \xB7 All aircraft")}</span></div>
 <div class="equipment">${e}</div><footer>${Y("\u6EE1\u80FD\u91CF\u65F6\u91CA\u653E\u5927\u62DB\uFF0C\u6E05\u9664\u654C\u5F39\u5E76\u77ED\u6682\u65E0\u654C\u3002\u4F24\u5BB3\u500D\u7387\u548C\u653B\u51FB\u6BB5\u6570\u56E0\u673A\u578B\u800C\u5F02\u3002","At full energy, use your ultimate to clear shots and become briefly invincible. Damage and hit count vary by aircraft.")} <button id="earn">${Y("\u8D5A\u53D6\u91D1\u5E01","Earn coins")} \u203A</button></footer></div>`}function MM(i){let e=Ma(i.day);return`<button id="dailyLaunch" class="dailySortie">
 <div class="medal">${bn("trophy")}</div><div class="sortieCopy">
 <strong>${Y("\u6BCF\u65E5\u6311\u6218","Daily challenge")} \xB7 ${kc(e)}</strong>
 <p>${Y("\u5B58\u6D3B 60 \u79D2\u3002","Survive 60s. ")}${_f(e)}</p>
 <small>${i.dailyWin?Y("\u4ECA\u65E5\u9996\u80DC\u5DF2\u9886","First win claimed"):Y("\u4ECA\u65E5\u9996\u80DC\u989D\u5916 +180","First win today +180")}\u3000\xB7\u3000${Y("\u4ECA\u65E5\u6700\u9AD8 ","Best today ")}${i.best.toLocaleString("en-US")}</small>
 </div><b>${Y("\u6311\u6218","Fly")} ${bn("right")}</b></button>`}function bM(i,e){let{today:t,bonus:n,career:s,dailyGold:r,medalGold:o,ready:a}=Ms(i),c=l=>{let u=l.count/l.n*100;return`<div class="taskLine ${l.paid?"paid":l.done?"goal":""}">
      <div class="taskSymbol">${bn(l.done?"tick":l.mission>=0?"star":"trophy")}</div>
      <div class="taskTitle"><strong>${Y(l.cn,l.en)}</strong><div class="taskTrack"><i style="width:${u}%"></i></div></div>
      <small>${l.count} / ${l.n}</small><div class="prize">${l.paid?Y("\u5DF2\u9886\u53D6","Claimed"):li(l.value)}</div>
      ${l.mission>=0&&!l.done?`<button aria-label="${Y("\u524D\u5F80","Go to")} ${Ct(Mn[l.mission].title)}" data-mission="${l.mission}">${bn("right")}</button>`:""}
   </div>`};return`<div class="ledger jobs">
   <div class="sectionHead"><div class="worktabs">
   <button id="tabDaily" aria-pressed="${!e}">${Y("\u6BCF\u65E5\u4EFB\u52A1","Daily tasks")}${yf(r)}</button>
   <button id="tabCareer" aria-pressed="${e}">${Y("\u751F\u6DAF\u6210\u5C31","Career")}${yf(o)}</button></div>
   <span>${e?s.filter(l=>l.done).length+" / "+s.length:Y("\u96F6\u70B9\u5237\u65B0","Local midnight")}</span></div>
   ${e?"":MM(i)}
   <div class="taskrows">${(e?s:[...t,n]).map(c).join("")}</div>
   <div class="collectbar"><small>${Y("\u65E5\u5E38\u548C\u6210\u5C31\u53EF\u4E00\u8D77\u9886\u53D6","Daily & career rewards")}</small>
   <button id="claimAll" class="buy" ${a?"":"disabled"}>${a?Y("\u4E00\u952E\u9886\u53D6","Claim all")+li(a):Y("\u6682\u65E0\u53EF\u9886\u53D6","No rewards yet")}</button></div>
   <footer>${Y("\u6BCF\u65E5\u4EFB\u52A1\u8FC7\u671F\u524D\u5DF2\u5B8C\u6210\u7684\u5956\u52B1\uFF0C\u5C06\u5728\u4E0B\u6B21\u767B\u5F55\u81EA\u52A8\u5230\u8D26\u3002","Completed daily rewards are banked at the next reset.")}</footer>
 </div>`}function SM(i){let{index:e,signed:t,payout:n,round:s}=_a(i);return`<div class="ledger calendar">
   <div class="sectionHead"><h2>${Y("\u4E03\u65E5\u7B7E\u5230","7-day check-in")}</h2><span>${Y("\u7B2C "+s+" \u8F6E","Cycle "+s)}</span></div>
   <div class="stampBanner"><span class="eyebrow">VANGUARD\u3000/\u300007</span>
    <h2>${Y("\u7D2F\u8BA1\u7B7E\u5230 "+i.visits+" \u5929",i.visits+" check-ins")}</h2>
    <p>${Y("\u6BCF\u5929\u7B7E\u5230\u4E00\u6B21\uFF0C\u6F0F\u7B7E\u4E0D\u6E05\u96F6\u3002\u7B2C\u4E03\u5929\u540E\u5F00\u542F\u65B0\u4E00\u8F6E\u3002","Check in once per day. Keep your progress if you miss a day. A new cycle starts after day 7.")}</p>
   </div>
   <div class="week">${mf.map((r,o)=>`<div class="stamp ${o===e?"current":""} ${o<e||o===e&&t?"stamped":""}">
   <span>${Y("\u7B2C "+(o+1)+" \u5929","Day "+(o+1))}</span><div>${o===6?bn("trophy"):'<i class="coin"></i>'}</div><b>${r}</b>${o<e||o===e&&t?bn("tick"):""}</div>`).join("")}</div>
   <button class="buy" id="checkIn" ${t?"disabled":""}>${t?bn("tick")+Y("\u4ECA\u65E5\u5DF2\u7B7E\u5230","Checked in today"):Y("\u7B7E\u5230\u9886\u53D6","Check in")+li(n)}</button>
   <footer>${Y("\u6309\u8BBE\u5907\u5F53\u5730\u65E5\u671F\u5237\u65B0","Resets at local midnight")} \xB7 ${Mf()}</footer></div>`}function Jm(i,e){let t=Dn("hub"),n="garage",s=0,r=!1,o;function a(h){let f=Dn("feedback");clearTimeout(o),f.textContent=h,f.hidden=!1,o=setTimeout(()=>f.hidden=!0,2200)}function c(){let h=i.state,f=Ms(h),d=_a(h);Dn("wallet").textContent=h.coins.toLocaleString("en-US"),Dn("cash").title=Y("\u91D1\u5E01 \xB7 \u67E5\u770B\u4EFB\u52A1","Coins \xB7 View tasks"),Dn("tasks").querySelector("i").hidden=!f.ready,Dn("sign").querySelector("i").hidden=d.signed,Dn("inspect").querySelector("b span").textContent=pM(h.craft),Dn("inspect").querySelector(".small").textContent=Y(bs(h.craft)+"\u3000\uFF0F\u3000\u6218\u673A\u68C0\u89C6","Inspect aircraft")+"\u3000\u2197",Dn("craftLabel").textContent=bs(h.craft)+"\u3000/\u3000"+tr(h.craft);let v=i.rollover();v&&a(Y("\u6628\u65E5\u4EFB\u52A1\u5956\u52B1\u5DF2\u8865\u53D1 ","Daily rewards banked ")+"+"+v),Dn("localWarning").hidden=!i.temporary,document.documentElement.dataset.pilot=i.temporary?"temporary":"guest",document.querySelector(".brand .unit").textContent=i.temporary?Y("\u6682\u4E0D\u5B58\u6863","Session"):Y("\u672C\u673A\u5B58\u6863","Local save"),Dn("localWarning").textContent=Y("\u4EC5\u672C\u6B21\u6709\u6548\uFF0C\u6D4F\u89C8\u5668\u672A\u5F00\u653E\u5B58\u50A8","Saving unavailable \xB7 Session only")}function l(h=!1){let f=i.refresh(),d=Ms(f),v=h?t.querySelector(".hubView")?.scrollTop:0;c();let g=Object.keys($m).map(p=>`<button key="${p}" data-page="${p}" aria-pressed="${p===n}">${Km(p)}${yf(p==="tasks"&&d.ready||p==="sign"&&!_a(f).signed)}</button>`).join(""),m=n==="garage"?xM(f,s,e.hard()):n==="gear"?_M(f):n==="tasks"?bM(f,r):SM(f);t.className=n==="garage"?"hangarMode":"ledgerMode",t.innerHTML=`<header class="hubBar"><button id="hubClose" class="soft" aria-label="${Y("\u8FD4\u56DE\u4E3B\u83DC\u5355","Back to menu")}">${bn("back")}<span>${Y("\u8FD4\u56DE","Back")}</span></button>
     <nav>${g}</nav><div class="bank">${yM(f)}</div></header><div class="hubView">${m}</div>`,v&&(t.querySelector(".hubView").scrollTop=v),e.preview(n==="garage"?s:f.craft)}function u(h,f){clearTimeout(o),Dn("feedback").hidden=!0,n=h,r=!1,s=f??i.refresh().craft,t.style.getPropertyValue("--portraits")||t.style.setProperty("--portraits",'url("v7-713b9affa0df/lite/portraits.png")'),e.show(),l()}return t.addEventListener("click",h=>{let f=h.target.closest("button");if(!f||f.disabled)return;clearTimeout(o),Dn("feedback").hidden=!0;let d=f.dataset;if(f.id==="hubClose"){e.back();return}if(f.id==="tryCraft"){e.trial(s);return}if(f.id==="dailyLaunch"){e.daily(Ma(i.refresh().day));return}if(d.mission!=null){e.mission(+d.mission);return}if(d.page){u(d.page);return}if(f.id==="earn"){u("tasks");return}let v=!1;if(d.id!=null&&(s=Number(d.id)),(f.id==="tabDaily"||f.id==="tabCareer")&&(r=f.id==="tabCareer"),f.id==="equip"&&i.equip(s)&&(v=!0,a(bs(s)+Y(" \u5DF2\u8BBE\u4E3A\u51FA\u6218\u6218\u673A"," equipped"))),d.item&&i.upgrade(d.item,+d.rank)&&(v=!0,a(xf(d.item,0)[0]+Y(" \u5347\u81F3 "," upgraded to ")+"LV."+(i.state.upgrades[d.item]+1))),f.id==="checkIn"||f.id==="claimAll"){let g=f.id==="checkIn"?i.checkIn():i.collect();g&&(v=!0,a(Y("\u91D1\u5E01\u5230\u8D26 ","Coins earned ")+"+"+g))}e.sound(v),l(!!d.item||v)}),{open:u,badge:c,paint:l,notify:a}}function jm(i,e){let t=e.craft,n=(e.pan||0)*.65;if(e.type==="special")if(t===0){i("sine",211,32,1.18,.68,0,.005,n),i("noise",4800,175,.83,.57,.015,.009,n);for(let s of[-1,1])i("triangle",810+6*s,97,.72,.114,.014,.021,s*.72),i("noise",1860,306,.76,.18,.159,.07,s*.84)}else if(t===1){i("sine",119,393,.68,.29,0,.029,n),i("noise",356,6680,.52,.46,0,.146,-.57),i("noise",4550,640,.55,.38,.13,.065,.57);for(let s=0;s<3;s++)i("sine",440+s*110,660+s*165,.46,.119,.047*s,.017,(s-1)*.65)}else if(t===2)i("noise",7500,290,.44,.41,0,.002),i("triangle",180,940,.29,.21,0,.016),i("sine",450,61,.51,.42,.017,.009);else{i("sine",53,29,1.34,.6,.04,.08),i("noise",3200,500,.7,.5,.025,.021),i("triangle",71,293.66,.54,.23,0,.013);for(let s of[-1,1])i("sine",1150+s*75,440+s*4,.95,.123,.025,.024,s*.6)}else if(e.type==="arc"){let s=[659,784,988,1175,1318][e.round-1],r=e.count?1:.49;i("sawtooth",s*2.17,101,.139,.137*r,0,.002,n),i("noise",8400,570,.194,.472*r,.006,.003,n),i("sine",s,s*.98,.29,.147*r,.012,.003,n),e.count&&(i("noise",5400,1110,.128,.29,.062,.002,-n),i("sine",186,69,.282,.29,.035,.005))}else if(e.type==="sustain")if(t===1){let s=Math.sin(e.round*1.12);i("noise",627+370*s,2330+480*s,.45,.32,0,.114,s*.74),i("sine",235+13*s,192+13*s,.35,.119,0,.08,-s*.38),e.contacts&&i("noise",3514,622,.177,.27,0,.008,n),e.round===20&&i("sine",528,132,.57,.172,0,.014)}else{let s=e.round===15;i("triangle",146.83,s?45:146.83,s?.65:.45,.163,0,.046,n),i("sine",293.66,s?110:289,.4,.091,.013,.067,n),i("noise",e.contacts?5250:1850,400,.28,e.contacts?.31:.18,0,.026,n),s&&i("noise",1480,69,.71,.35,.092,.062)}}var nr=2*Math.PI,$t=Math.exp,ci=Math.sin;function bf(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/2147483648-1}function Sf(i,e){return i.createBuffer(1,Math.ceil(e*32e3),32e3)}function Ti(i,e,t,n,s=0,r=0){let o=nr*e/32e3,a=$t(-n/32e3),c=2*a*Math.cos(o),l=a*a,u=t*ci(r-o)/a,h=t*ci(r),f=Math.floor(s*32e3),d=Math.min(i.length-f,Math.ceil(7*32e3/n));for(let v=0;v<d;v++){i[f+v]+=h*Math.min(1,v/9);let g=c*h-l*u;u=h,h=g}}function wf(i,e,t,n){let s=0;for(let r=0;r<i.length;r++){let o=i[r]+(r>=401?i[r-401]*n:0)-(r>=853?i[r-853]*n*.55:0);s+=.006*(o-s);let a=(o-s)*t;i[r]=e*a/Math.sqrt(1+a*a)*Math.min(1,r/8,(i.length-1-r)/145)}}function wM(i,e,t){let n=e===0,s=e===2,r=e===3,o=Sf(i,n?.205:r?.355:s?.26:.195),a=o.getChannelData(0),c=bf(57873+t*2401+961*e),l=[.871,1.096,.993,1.164,.93][t],u=l*(r?336:s?374:552),h=r?76:s?109:153,f=0,d=0,v=0,g=0;for(let m=0;m<a.length;m++){let p=m/32e3,b=c();f+=.67*(b-f),d+=.17*(b-d),v+=.045*(b-v);let M=b-g;if(g=b,n){let _=nr*(1780*l*p-4380*p*p);a[m]=.26*(f-d)*$t(-122*p)+(.146*ci(_)+.092*ci(1.52*_))*$t(-29*p)}else{let _=.52*M*$t(-494*p)+1.06*(f-d)*$t(-123*p),R=(d-v)*1.82*$t(-(r?20:s?35:47)*p),T=(s?.68:.52)*ci(nr*h*l*p+10.4*(1-$t(-190*p)))*$t(-(s||r?33:56)*p),I=(.51+.4*ci(p*154))*$t(-55*p)*(f+.9*v);a[m]=_+R+I+T}}if(n)Ti(a,791*l,.16,69),Ti(a,3740*l,.073,34,.016);else{for(let[p,b,M]of[[1,.21,83],[1.531,.18,67],[2.468,.19,59],[3.231,.132,52],[5.111,.092,73],[6.622,.072,64]])Ti(a,u*p*(1+.082*c()),b*(.98+.28*c()),M*(1+.24*c()),.001+85e-5*c());(s||r)&&Ti(a,119*l,.22,20,.01);let m=r?8:s?4:2;for(let p=0;p<m;p++){let b=.013+p*.016+.009*c(),M=2350+1250*c(),_=(r?.155:.096)*(1-.45*p/m);Ti(a,M,_,84,b),Ti(a,M*1.81,_*.52,61,b+44e-5),Ti(a,M*.57,_*.66,48,b+.001)}if(t===2||r){let p=(.03+c()*.01)*32e3|0;for(let b=p;b<a.length;b++){let M=(b-p)/32e3;a[b]+=.096*ci(nr*M*(2911-9160*M))*$t(-31*M)*Math.min(1,M*570)}}}return wf(a,.94,1.42,n?.12:.164),o}function AM(i,e){let t=Sf(i,.147),n=t.getChannelData(0),s=bf(341+e),[r,o,a,c]=[[148,690,53,990],[198,1180,59,1670],[118,590,47,855],[102,870,43,1550],[94,1320,39,1960]][e],l=0,u=0;for(let h=0;h<n.length;h++){let f=h/32e3,d=s(),v=nr*r*f+nr*o*(1-$t(-136*f))/136;u+=(d-u)*.53,l+=(d-l)*.19,n[h]=(.34*ci(v)+.1*ci(v*1.992))*$t(-a*f)+(.83*u-.76*l)*$t(-118*f),e>0&&(n[h]+=.116*ci(v*(e===1?2.067:1.49))*$t(-61*f))}return Ti(n,c,.16,133),(e===3||e===4)&&Ti(n,343,.145,71,.008),wf(n,.91,1.37,.09),t}function Qm(i,e){let t=e===0,n=Sf(i,t?.55:1.12),s=n.getChannelData(0),r=bf(21958+e),o=0,a=0,c=0;for(let l=0;l<s.length;l++){let u=l/32e3,h=r();o+=.022*(h-o),a+=.122*(h-a),c+=.42*(h-c);let f=.45*ci(63*nr*u+9.6*(1-$t(-55*u)))*$t(-(t?18:11)*u),d=3.28*o*$t(-(t?10:6)*u)+1.49*(a-o)*$t(-(t?18:10)*u),v=.55*(c-a)*$t(-34*u);s[l]=f+d+v}for(let l=0;l<5;l++)Ti(s,764+r()*511,.085,60,.063+.042*l+r()*.02);return wf(s,.89,1.19,.21),n}function e0(i,e,t){let n=Array.from({length:4},(m,p)=>Array.from({length:p===0?2:5},(b,M)=>wM(i,p,M))),s=Array.from({length:5},(m,p)=>AM(i,p)),r=[Qm(i,0),Qm(i,1)],o=[-1,-1,-1,-1],a=Math.random,c=-1,l=-1,u=-1,h=0,f=0,d=-1;function v(m,p,b,M,_=0){let R=i.createBufferSource(),T=i.createGain();if(R.buffer=m,R.playbackRate.value=p,T.gain.value=b,R.connect(T),i.createStereoPanner&&Math.abs(M)>.045){let I=i.createStereoPanner();I.pan.value=Math.max(-.82,Math.min(.82,M)),T.connect(I),I.connect(e)}else T.connect(e);R.start(i.currentTime+_)}function g(m){if(m-u<.205)return;u=m;let p=t.gain;p.cancelScheduledValues(m),p.setTargetAtTime(.56,m,.006),p.setTargetAtTime(.93,m+.078,.085)}return function(p){let b=i.currentTime;if(p.type==="fire"){if(b-d<.054)return;d=b;let S=p.charged?4:p.craft||0;v(s[S],.95+.1*a(),.123+S*.009,(p.pan||0)*.48);return}if(p.type==="kill"){let S=p.kind==="scout";if(b-l<.045&&S)return;l=b,g(b),v(r[S?0:1],(.91+.24*a())*(p.kind==="ace"?.82:1),S?.44:.64,p.pan||0,.025);return}let M=p.type==="deflect"||p.type==="block",_=M?0:p.lethal?3:p.heavy||p.charged?2:1,R=b-c;if(R<.036&&_<=h)return;f=R<.165?Math.min(6,f+1):0,c=b,h=_;let T=a()*(n[_].length-1)|0;o[_]<0?T=Math.floor(a()*n[_].length):T>=o[_]&&T++,o[_]=T;let I=p.kind==="boss"?.8:p.kind==="heavy"?.905:p.kind==="ace"?1.025:1.065,E=(M?1:I)*(.963+.076*a())*(1-.035*(p.craft||0)+.078*Math.abs(p.side||0)),A=[.43,.385,.495,.585][_]*(1-.033*f)*(R<.036?.8:1);v(n[_][T],E,A,(p.pan||0)*.78),_>1&&g(b)}}function t0(){let i,e,t,n,s,r=!1,o=!1,a=0,c=0,l=!0,u,h=()=>i.currentTime;function f(){if(!l)return;if(i){i.state!=="running"&&i.resume().catch(()=>{});return}let b=window.AudioContext||window.webkitAudioContext;if(!b)return;try{i=new b}catch{return}let M=i.createDynamicsCompressor();M.threshold.value=-12,M.knee.value=14,M.ratio.value=7,M.attack.value=.003,M.release.value=.17,M.connect(i.destination),e=i.createGain(),e.gain.value=l?.64:0,e.connect(M),s=i.createGain(),s.connect(e),s.gain.value=.93,u=e0(i,e,s),t=i.createBuffer(1,i.sampleRate*3,i.sampleRate);let _=t.getChannelData(0);for(let I=0;I<_.length;I++)_[I]=Math.random()*2-1;let R=i.createBufferSource();R.buffer=t,R.loop=!0,n=i.createBiquadFilter(),n.type="lowpass",n.frequency.value=341;let T=i.createGain();T.gain.value=.125,R.connect(n),n.connect(T),T.connect(e),R.start()}function d(b,M,_,R,T,I=0,E=.006,A=0){if(!i||!l||i.state==="suspended")return;let S=h()+I,L=b==="noise"?i.createBufferSource():i.createOscillator(),W=L;b==="noise"?(L.buffer=t,L.loop=!0,W=i.createBiquadFilter(),W.type="lowpass",L.connect(W)):L.type=b,W.frequency.setValueAtTime(M,S),W.frequency.exponentialRampToValueAtTime(_,S+R);let U=i.createGain();U.gain.setValueAtTime(1e-4,S),U.gain.linearRampToValueAtTime(T,S+E),U.gain.exponentialRampToValueAtTime(1e-4,S+R),W.connect(U);let O=r?s:e;if(A&&i.createStereoPanner){let z=i.createStereoPanner();z.pan.value=Math.max(-1,Math.min(1,A)),U.connect(z),z.connect(O)}else U.connect(O);b==="noise"?L.start(S,Math.random()*2.7):L.start(S),L.stop(S+R+.02)}function v(b){if(!l||!i)return;let M=(b.x||0)/90;if(b.type==="fire"||b.type==="hit"||b.type==="deflect"||b.type==="block"||b.type==="kill"&&b.kind!=="boss")u(b);else if(["kill","hurt","lost","phase"].includes(b.type)){let _=b.kind==="boss"||b.type==="lost"||b.type==="phase",R=b.type==="kill"?.024:0,T=b.kind==="scout";d("sine",_?88:125,24,_?2:.6,T?.356:.53,R,.009,M),d("noise",_?4821:2910,65,_?2.3:1.02,T?.45:.59,R,.006,M),d("noise",685,89,_?3:1.19,T?.34:.43,R+.03,.033,M),b.type==="hurt"&&d("sawtooth",235,52,.49,.146)}else if(b.type==="special"||b.type==="sustain"||b.type==="arc")jm(d,b);else if(b.type==="start")d("noise",130,2200,1.19,.39,0,.35),d("sine",51,29,1.6,.53,.05,.08),d("triangle",230,1260,1.3,.137,.05,.14);else if(b.type==="pickup"||b.type==="won"||b.type==="ready")(b.type==="pickup"?[659,988,1318]:b.type==="ready"?[587,881]:[293,440,587,740,880,1175]).forEach((R,T)=>d("sine",R,R*1.006,.49,.145,T*(b.type==="won"?.118:.062),.011));else if(b.type==="warn")for(let _=0;_<3;_++)d("triangle",625,529,.18,.21,_*.17);else b.type==="click"&&d("sine",671,966,.13,.15)}function g(b,M=0){if(!i||!l||(n.frequency.setTargetAtTime(o?711:235,h(),.41),!o)||(c-=b,c>0))return;r=!0;let _=a++%64,R=_%16,T=[73.42,58.27,65.41,55][Math.floor(_/16)],I=M===4?.108:.127;if(c+=I,(R%4===0||R===11)&&(d("sine",132,34,.4,.33),d("noise",2107,420,.12,.077)),(R===4||R===12)&&(d("noise",4300,250,.23,.158),d("triangle",217,79,.25,.077)),(R%2===0||M===4)&&d("noise",11192,4501,.082,.026),R===0)for(let E of[1,1.5,2.003,3.01])d("triangle",T*E,T*E*1.001,16*I+.85,.049,0,.42,(E-2)*.5);if(R%2===0||R===7||R===11){d("triangle",T,T,.296,.133),d("sine",T*.5,T*.5,.361,.127);let E=[2,3,4,3,6,4,3,4][Math.floor(R/2)];d("triangle",T*E,T*E*1.011,.38,.043,0,.022,R%4?-.4:.4),d("sine",T*E*2,T*E*2,.48,.017,I*1.49,.027,R%4?.71:-.71)}r=!1}function m(b){l=b,i&&e.gain.setTargetAtTime(l?.64:0,h(),.038)}function p(b){o=b,b||(c=a=0)}return{boot:f,enable:m,fx:v,score:g,action:p,sleep(){i?.suspend().catch(()=>{})}}}var TM=i=>String(Math.floor(i)).padStart(7,"0"),eo=(i,e,t)=>Math.min(t,Math.max(e,i)),ts="#fff";var ir="#7dedff",n0="#c5d5e3",Af="#ffe4b9",EM=["","\u7834\u4E91\u7A81\u5165","\u5CE1\u6E7E\u5C01\u9501","\u9006\u5149\u8FFD\u51FB","\u6BCD\u8230\u51B3\u6218"],CM=[["\u53CC\u7FFC\u7F16\u961F","Twin Wing","\u5F00\u5C40\u50DA\u673A 30 \u79D2  \xB7  \u654C\u65B9\u88C5\u7532 +20%","Wingmen for 30s  \xB7  Enemy HP +20%"],["\u80FD\u91CF\u98CE\u66B4","Energy Storm","\u6EE1\u80FD\u91CF\u51FA\u51FB  \xB7  \u6BCF\u79D2\u989D\u5916\u56DE\u80FD 4  \xB7  \u654C\u5F39\u52A0\u901F 15%","Full energy  \xB7  +4/s  \xB7  Enemy shots +15% speed"],["\u6781\u9650\u706B\u529B","Max Power","\u5F00\u5C40\u706B\u529B LV.5  \xB7  \u654C\u65B9\u88C5\u7532 +50%","Start at Lv. 5  \xB7  Enemy HP +50%"],["\u8865\u7ED9\u7ADE\u901F","Supply Rush","\u6BCF\u4EF6\u8865\u7ED9 +1000 \u5206  \xB7  \u654C\u5F39\u52A0\u901F 15%","+1,000 per item  \xB7  Enemy shots +15% speed"]],i0=i=>String(Math.floor(i/60)).padStart(2,"0")+":"+String(i%60).padStart(2,"0"),s0={wing:["\u53CC\u50DA\u673A\u5C31\u4F4D","Wingmen ready"],core:["\u7D2B\u6676\u56DE\u6536","Crystal collected"],shield:["\u62A4\u76FE\u5C31\u7EEA","Shield ready"],power:["\u706B\u529B\u63D0\u5347","Firepower up"],energy:["\u80FD\u91CF\u8865\u7ED9","Energy boost"],repair:["\u88C5\u7532\u4FEE\u590D","Armor repaired"]};function RM({type:i,kind:e,amount:t,craft:n}){if(i==="block")return Y("\u62A4\u76FE\u62B5\u6321","Shield blocked hit");if(i==="breach")return Y("\u62A4\u822A\u503C \u22121","Convoy \u22121");if(i==="empty")return Y("\u80FD\u91CF\u4E0D\u8DB3","Low energy");if(i==="ready")return Y(...as[n||0])+Y("\u5C31\u7EEA"," ready");if(t>0){if(e==="wing")return Y("\u50DA\u673A +"+t+" \u79D2","Wingmen +"+t+"s");if(e==="energy")return Y("\u80FD\u91CF +","Energy +")+t+"%";if(e==="repair")return Y("\u88C5\u7532 +","Armor +")+t}return s0[e]?Y(...s0[e]):Y("\u62FE\u53D6\u9053\u5177","Item collected")}function r0(i){let e=i.getContext("2d"),t,n,s,r,o=1,a=[],c=[],l=0,u=0,h=0,f="",d={x:0,y:0};function v(E,A,S){t=E,n=A,o=S,s=eo(Math.min(t,n)/800,.8,1.56),i.width=t*S,i.height=n*S,e.setTransform(S,0,0,S,0,0),r=t/n<1.02||t<595;let L=getComputedStyle(document.getElementById("touchPause"));d.dy=Math.max(0,parseFloat(L.top)-Math.min(t,n)*.025),d.dx=Math.max(0,parseFloat(L.right)-Math.min(t,n)*.027),d.x=0}function g(){e.clearRect(0,0,t,n)}function m(E,A,S,L,W=ts,U="left",O=600,z=!1,F=1e4){e.font=O+" "+L+"px "+(z?'"DIN Alternate","Arial Narrow",sans-serif':'"PingFang SC","Microsoft YaHei",sans-serif'),e.textAlign=U,e.textBaseline="middle",e.fillStyle=W,e.fillText(E,A,S,F)}function p(E,A,S,L,W,U=1){e.beginPath(),e.strokeStyle=W,e.lineWidth=U,e.moveTo(E,A),e.lineTo(S,L),e.stroke()}function b(E,A,S,L,W=1,U=Math.PI*2,O=-Math.PI/2){e.beginPath(),e.strokeStyle=L,e.lineWidth=W,e.arc(E,A,S,O,O+U),e.stroke()}function M(E,A,S,L,W){e.fillStyle=W,e.fillRect(E,A,S,L)}function _(){g(),a=[],c=[],l=u=h=0}function R(E,A,S,L,W){E>l&&(u=.22),l=E,u=Math.max(0,u-W),e.save(),e.translate(A,S),e.shadowBlur=0,e.beginPath(),e.arc(0,0,7.5,0,Math.PI*2),e.fillStyle="#ef9e25",e.fill(),e.strokeStyle="#ffe7a2",e.lineWidth=1.2,e.stroke(),e.beginPath(),e.arc(0,-.75,5.65,0,Math.PI*2),e.fillStyle=u>.1?"#ffefab":"#ffd563",e.fill(),e.rotate(Math.PI/4),M(-2.65,-2.65,5.3,5.3,"#9d580c"),e.restore(),m(String(E),A+13,S,17,u>.1?"#fff3c1":"#ffd275","left",800,!0,Math.max(30,L-13))}function T(E){let A=E.type;(A==="regenerate"||A==="grazeBoost")&&(f=A,h=A==="regenerate"?1.8:1),(A==="sector"||A==="phase")&&(a=[{title:E.title||EM[E.sector],phase:E.phase,wave:E.wave,detail:A==="sector"?E.wave?"SURVIVAL":E.sector===4?"WARNING    /    BOSS":"S E C T O R     0 "+E.sector:"P H A S E    0 "+E.phase,red:A==="phase"||E.sector===4,t:0}]),(A==="block"||A==="breach"||A==="pickup"||A==="ready"||A==="empty"&&c.length<1)&&(A==="pickup"&&c.length>=4&&c.shift(),c.push({type:A,kind:E.kind,craft:E.craft,amount:E.amount,color:A==="ready"?Ts[E.craft]:A==="breach"?"#ff9764":E.kind==="power"?Af:ir,t:0}))}function I(E,A){g();let S=Di(),L=E.player,W=Q=>t*.5+Q*n*.01,U=Q=>Q*n*.01,O=W(L.x),z=U(L.y);e.save();let F=e.createLinearGradient(0,0,0,Math.min(.155*n,126*s));F.addColorStop(0,"#020b17d9"),F.addColorStop(.45,"#0315276b"),F.addColorStop(1,"#00000000"),M(0,0,t,n*.16,F);let J=document.getElementById("touchPulse");if(!d.x&&!J.hidden){let Q=J.getBoundingClientRect();d.x=Q.x+Q.width*.5,d.y=Q.y+Q.height*.5,d.width=Q.width}let q=Ze,ee=(r?15:29)+d.dx/s;e.translate(0,d.dy),e.scale(s,s);let K=t/s,Me=n/s;e.shadowColor="#001321d9",e.shadowBlur=Ze?2:5;let ve=r?Math.min(156,K*.355-ee-8):190,Ce=S?53:47;if(m(Y("\u5F97 \u5206","SCORE"),ee,26,12,n0,"left",650,!1,Ce-13),R(E.runCoins||0,ee+Ce,26,ve-Ce,A),m(TM(E.score),ee,51,31,ts,"left",800,!0,ve),E.combo>1&&(m(E.combo+"  HIT",ee,81,18,Af,"left",800,!0,65),m("\xD7"+E.mult,ee+71,81,17,"#ff9b60","left",800,!0)),h=Math.max(0,h-A),E.overdrive>0||h>0){let Q=E.overdrive>0?Y("\u4F24\u5BB3 +30%  ","DMG +30%  ")+Math.ceil(E.overdrive)+Y(" \u79D2","s"):f==="regenerate"?Y("\u88C5\u7532\u81EA\u4FEE +1","Armor regen +1"):Y("\u64E6\u5F39\u5145\u80FD \xD72","Graze energy \xD72");e.save(),e.globalAlpha=Math.min(1,(E.overdrive||h)*5),m(Q,ee,E.combo>1?104:81,14,E.overdrive>0?"#ffd675":ir,"left",700,!1,ve),e.restore()}let ne=r?K*.417:Math.min(438,K*.39),ie=CM[E.daily];if(ie){let Q=r?K*.57:K*.5,C=r?113:168,w=Math.max(0,Math.ceil(E.duration-E.time-1e-8)),G=w<=10?"#ff8b61":"#ffd681";m(Y("\u6BCF\u65E5\u6311\u6218   \xB7   \u7B2C "+E.wave+"/3 \u6CE2","DAILY   \xB7   WAVE "+E.wave+"/3"),Q,26,15,G,"center",750,!1,ne),m(i0(w),Q,53,27,w<=10?G:ts,"center",800,!0),M(Q-C*.5,74,C,3,"#ffffff45"),M(Q-C*.5,74,C*(1-E.progress),3,G)}else if(E.boss){let Q=E.boss,C=r?K*.43:Math.min(460,K*.37),w=r?K*.57:K*.5,G=Q.hp/Q.maxHp;m(Ct(E.plan.boss)+"   /   0"+Q.phase,w,28,14,ts,"center",600,!1,ne),M(w-C/2-1,45,C+2,9,"#130d15c4"),M(w-C/2,46,C*G,7,"#fa522c"),M(w-C/2,46,C*G,2,"#ffb890");for(let se=1;se<3;se++)M(w-C/2+C/3*se,45,2,9,"#230c10")}else{let Q=r?K*.57:K*.5,C=E.mode===3?Y("\u751F\u5B58   /   "+E.stage,"Survival   /   Wave "+E.wave):"0"+E.sector+"   /   "+Ct(E.stage);m(C,Q,30,15,ts,"center",650,!1,ne);let w=E.progress,G=Math.max(0,Math.ceil(E.duration-E.time)),se=Y(" \u79D2","s");E.mode===1&&m(Y("\u62A4\u822A ","Convoy ")+E.integrity+"/"+E.maxIntegrity+"   \xB7   "+G+se,Q,68,15,E.alarm>0?"#ff8866":ir,"center",750,!1,ne),E.mode===2&&m(Y("\u7D2B\u6676 ","Crystals ")+E.cores+"/"+E.required+"   \xB7   "+G+se,Q,68,15,E.cores>=E.required?"#8bffcb":"#efc4ff","center",750,!1,ne),E.mode===3&&m(Y("\u4E0B\u4E00\u6CE2  ","Next wave  ")+Math.ceil(20*(1-w))+se,Q,68,14,ir,"center",600,!1,ne);let le=r?98:165;M(Q-le/2,48,le,2,"#ffffff53"),M(Q-le/2,48,le*w,2,"#ff894d")}if(!r){let Q=K-ee-63;m(Y("\u706B\u529B","Power"),Q-74,30,12,n0,"right");for(let C=0;C<5;C++)M(Q-63+13*C,25,10,10,C<L.level?"#ff9359":"#ccdeee59");m(ie?ie[+S]:i0(Math.floor(E.time)),Q-1,55,ie?16:19,ts,"right",650,!ie)}e.translate(0,-d.dy/s);let ue=ee,he=d.x?d.y/s+8:Me-38,be=r?13:18;(L.shield||L.wing>0)&&m((L.shield?Y("\u62A4\u76FE  ","Shield  "):"")+(L.wing>0?Y("\u50DA\u673A ","Wingmen ")+Math.ceil(L.wing)+Y(" \u79D2","s"):""),ue,he-39,14,ir,"left",600,!1,176),e.shadowBlur=Ze?2:8,m(Y("\u88C5\u7532","Armor"),ue,he-15,13,ts,"left",600,!1,41),m(L.hp+" / "+L.maxHp,ue+(S?49:43),he-15,16,L.hp>2?ir:"#ff6a52","left",750,!0,51),r&&m("LV. "+L.level,ue+108,he-15,14,Af,"left",750,!0),e.save(),e.translate(ue,he-1),e.transform(1,0,-.24,1,0,0);for(let Q=0;Q<L.maxHp;Q++)M(Q*(be+3),0,be,7,Q<L.hp?L.hp>2?ir:"#ff7958":"#001423b0");e.restore();let Ae=E.ult,ge=L.energy>=100&&!Ae,_e=E.craft||0,ye=Ts[_e],Ee=Ae?Math.max(0,1-Ae.age/Ae.duration):L.energy*.01,k=d.x/s,dt=d.y/s;e.save(),e.translate(k,dt);let Ne=(d.width||120)/s,Ge=9;e.fillStyle="#041322e5",e.beginPath(),e.moveTo(-Ne/2+10,-23),e.lineTo(Ne/2,-23),e.lineTo(Ne/2,23),e.lineTo(-Ne/2,23),e.lineTo(-Ne/2,-13),e.closePath(),e.fill(),(ge||Ae)&&(e.fillStyle=ye+(Ae?"36":"26"),e.fill(),e.lineWidth=1.3,e.strokeStyle=ye+"a8",e.stroke());let Te=Ae?(Math.ceil((Ae.duration-Ae.age)*10)/10).toFixed(1)+"s":ge?q?Y("\u5C31\u7EEA","Ready"):"SPACE":Math.floor(L.energy)+"%",Qe=Ne*(ge&&(!q||S)?.35:.31);if(m(Y(...as[_e]),-Ne/2+Ge,-1,S?14:15,ye,"left",770,!1,Ne-Qe-Ge-3),m(Te,Ne/2-Ge,-1,ge?14:17,ts,"right",780,!ge||!q,Qe-Ge+1),e.shadowColor=ye,e.shadowBlur=ge?8+3*Math.sin(E.time*5):0,M(-Ne/2,20,Ne,3,"#ffffff21"),M(-Ne/2,20,Ne*Ee,3,ye),ge){let Q=E.time*.63%1,C=Ne*(Q-.5);e.globalAlpha=Math.sin(Math.PI*Q),M(C-4,19,8,4,"#ffffff")}if(e.restore(),e.restore(),e.save(),e.shadowColor="#031023",e.shadowBlur=Ze?2:5,E.mode===1){let Q=U(88),C=E.alarm>0?"#ff6e36":"#7aeeff";e.setLineDash([7,6]),p(0,Q,t,Q,C+"b0",1.4),e.setLineDash([]);let w=W(E.convoy),G=U(93),se=Math.min(22,n*.024);e.save(),e.translate(w,G),e.scale(se,se),e.beginPath();for(let[le,ce]of[[0,-1],[.25,-.52],[.33,-.12],[.96,.12],[1,.46],[.24,.37],[.16,.88],[-.16,.88],[-.24,.37],[-1,.46],[-.96,.12],[-.33,-.12],[-.25,-.52]])e.lineTo(le,ce);e.closePath(),e.fillStyle="#143556",e.strokeStyle=C,e.lineWidth=.074,e.fill(),e.stroke(),p(0,-.57,0,.49,"#ecfdff",.22);for(let le of[-1,1])M(.45*le-.073,.36,.146,.48+Math.sin(E.time*30)*.06,C);e.restore()}if(L.shield&&E.state!=="lost"&&b(O,z,.082*n,"#70e7f6bc",1.7),L.wing>0&&E.state!=="lost")for(let Q of[-1,1]){let C=O+n*.072*Q,w=z+.015*n,G=n*.023;e.save(),e.translate(C,w),p(0,.23*G,0,1.7*G,"#54eaff9e",G*.22),e.beginPath(),e.moveTo(0,-G),e.lineTo(G*.63,G*.57),e.lineTo(0,G*.31),e.lineTo(-G*.63,G*.57),e.closePath(),e.fillStyle="#b7eaff",e.strokeStyle="#164677",e.lineWidth=1.2,e.fill(),e.stroke(),p(0,-.33*G,0,.25*G,"#163d5f",G*.22),e.restore()}for(let Q of E.enemies){if(Q.raider||Q.gift==="core"){let se=W(Q.x),le=U(Q.y)-n*Q.width*.0033;if(Q.raider){let ce=Math.abs(E.player.x-Q.x)<=E.escortRange;for(let ze of[-1,1])p(se+ze*9,le-8,se,le-2,ce?"#72fafa":"#ff603d",3);ce||b(se,U(Q.y),Q.width*n*.0052,"#ff603dcb",1.4)}else e.save(),e.translate(se,le-3),e.rotate(Math.PI*.25),M(-4,-4,8,8,"#ecacff"),e.restore()}if(Q.type==="scout"||Q.type==="boss"||Q.hp===Q.maxHp)continue;let C=Q.width*n*.0064,w=W(Q.x)-C*.5,G=U(Q.y)-n*Q.width*.0037;M(w,G,C,3,"#091023a8"),M(w,G,C*Q.hp/Q.maxHp,2,"#ffa273")}for(let Q of E.drops){e.save(),e.translate(W(Q.x),U(Q.y));let C=eo(.0185*n,12,26),w={shield:"#78f6ff",wing:"#97bdff",core:"#ed9bff",power:"#ffac52",repair:"#7affb9",energy:"#66faff"}[Q.type];e.fillStyle="#051322d1",e.strokeStyle=w,e.lineWidth=1.8,e.beginPath();for(let G=0;G<6;G++)e.lineTo(C*Math.sin(G*Math.PI/3),-C*Math.cos(G*Math.PI/3));e.closePath(),e.fill(),e.stroke(),m({core:"\u25C6",wing:"W",shield:"S",power:"P",repair:"+",energy:"E"}[Q.type],0,.042*C,C*1.11,w,"center",800,!0),e.restore()}if(E.state!=="lost"){let Q=eo(n*.0069,3.2,9.5);b(O,z,Q,"#06151a",2.8),b(O,z,Q,"#bbffff",1.55),b(O,z,Q*.26,"#fff",Q*.44)}for(let Q of a){Q.t+=A,e.save();let C=ie&&!Q.wave,w=Q.t;e.globalAlpha=eo(Math.min(5*w,1.6*((C?2.8:2.13)-w)),0,1),e.translate(t*.5,n*.346),e.scale(s,s),e.shadowBlur=11;let G=ie?"#ffdc8d":Q.red?"#ffb393":"#bbf3ff",se=C?Y("\u6BCF\u65E5\u6311\u6218   /   \u575A\u6301 60 \u79D2","DAILY   /   SURVIVE 60s"):ie?ie[+S]:Q.detail;m(se,0,-24,14,G,"center",700,!ie);let le=ie?104:77;p(-le-46,10,-le,10,G,1.2),p(le,10,le+46,10,G,1.2);let ce=C?ie[+S]:Q.phase===2?Y("\u6BCD\u8230\u8FC7\u8F7D","Overload"):Q.phase===3?Y("\u6838\u5FC3\u66B4\u8D70","Core meltdown"):Q.wave&&S?"Wave "+Q.wave:Ct(Q.title);m(ce,0,10,30,ts,"center",750,!1,le*2-10),C&&m(ie[2+Number(S)],0,45,15,G,"center",650,!1,Math.min(K-30,400)),e.restore()}a=a.filter(Q=>Q.t<(ie&&!Q.wave?2.8:2.14));for(let[Q,C]of c.entries()){C.t+=A,e.globalAlpha=eo(2.5*(1.16-C.t),0,1);let w=Math.min(158*s,t-12),G=w*.5+5;m(RM(C),eo(O,G,t-G),z-n*.105-s*(C.t*28+Q*19),15*s,C.color,"center",700,!1,w)}c=c.filter(Q=>Q.t<1.16),e.restore()}return{draw:I,event:T,resize:v,clear:g,reset:_}}var Fe=i=>document.getElementById(i),wa=(i,e,t)=>Math.max(e,Math.min(i,t)),IM=i=>i*i*(3-2*i),di=Of(),Fn={read(i,e){let t=di.read(i,e);if(t!==void 0)return t;try{return JSON.parse(localStorage.getItem("skybreak."+i))??e}catch{return e}},save(i,e){if(!di.save(i,e))try{localStorage.setItem("skybreak."+i,JSON.stringify(e))}catch{}}},zt=t0(),rr=r0(Fe("flight")),PM=matchMedia("(prefers-reduced-motion: reduce)"),is=1,a0=0,Tf=Fn.read("mission",0),On=Number.isInteger(Tf)&&Mn[Tf]?Tf:0,Vc=(i=On)=>(i?"op"+i+".":"")+(fi?"elite":"regular");function Ia(i){On=i,Fn.save("mission",i),Fe("missionNo").textContent=Y("\u4EFB\u52A1 0","OP 0")+(i+1),Fe("picked").textContent=Ct(Mn[i].title)}function LM(){let i=["#ffaa72","#62e5e3","#e0a6ff","#a2baff"],e=Mn.map((t,n)=>'<button class="op" id="op'+n+'" style="--accent:'+i[n]+'" aria-pressed="'+(On===n)+'"><em>0'+(n+1)+"\u3000 /\u3000"+t.code+'</em><span class="band"><b>'+Ct(t.title)+"</b><i>"+Ct(t.kind)+'</i></span><span class="blurb">'+Ct(t.info)+"</span><small>"+Y("\u6700\u9AD8\u5206\u3000","Best \xB7 ")+String(Fn.read(Vc(n),0)).padStart(7,"0")+"</small></button>").join("");Ca("choose","OPERATIONS\u3000 /\u3000 "+(fi?"ELITE":"STANDARD"),Y("\u9009\u62E9\u4EFB\u52A1","Missions"),'<div class="operations">'+e+"</div>",Y("\u8FD4\u56DE\u4E3B\u83DC\u5355","Main menu"),pi,!1),Mn.forEach((t,n)=>Fe("op"+n).onclick=()=>{Ia(n),pi()})}Fe("pick").onclick=LM;Ia(On);var Nf=()=>50*Math.min(innerWidth/innerHeight,1.48),Nn=new Set,Sn={x:0,y:80,special:!1},o0=Fn.read("quality",Kf?0:1),Xn=[0,1,2].includes(o0)?o0:1,fi=!!Fn.read("hard",!1),Ci=!!Fn.read("sound",!0),Ri=!1,qe="load",bt,Ue=null,to=.3,Gc=6,Ef=0,Cf=0,Rf=0,l0=0,Ei=0,zc=0,oo=0,Sa=0,Aa=0,Ta=0,Un=0,no=0,sr=0,ss=null,ro=0,hi=null,Ss=0,ba=0,Hc=0,io=1,ui=!1,DM=["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"],At=(i,e)=>Fe(i).hidden=e;function Ea(i){fi=i,Fn.save("hard",fi);for(let e of["easy","hard"]){let t=e==="hard"===fi;Fe(e).classList.toggle("on",t),Fe(e).setAttribute("aria-pressed",t)}Fe("record").textContent=String(Fn.read(Vc(),0)).padStart(7,"0")}function c0(){Fe("speaker").setAttribute("href",Ci?"#sound":"#mute"),Fe("audio").setAttribute("aria-pressed",String(Ci)),zt.enable(Ci),Fn.save("sound",Ci)}function or(){Lf=!1,Nn.clear(),hi=null,Sn.special=!1,Ue&&(Sn.x=Ue.player.x,Sn.y=Ue.player.y)}function ao(i=!1){if(!bt||Ri)return;let e=innerWidth,t=innerHeight;if(!e||!t)return;let n=Ze?[41e4,8e5,162e4]:[181e4,417e4,84e5],s=Math.min(Xn===2?Math.max(1.5,devicePixelRatio):devicePixelRatio,Math.sqrt(n[Xn]/e/t))*io;try{bt.resize(e,t,s,(Ze?[0,0,0]:[0,4,4])[Xn])}catch(r){if(bt.lite)throw r;so(r);return}if(f0(),i!==!0&&rr.resize(e,t,Math.min(Ze?1.6:2,devicePixelRatio)),Ue){let r=Nf();r!==Ue.maxX&&(Ue.maxX=r)}i!==!0&&or()}function h0(){if(window.nativeSkybreak){window.webkit.messageHandlers.screen.postMessage(1);return}let i=document.documentElement;if(document.fullscreenElement||document.webkitFullscreenElement){let e=document.exitFullscreen||document.webkitExitFullscreen;e&&Promise.resolve(e.call(document)).catch(()=>{})}else{let e=i.requestFullscreen||i.webkitRequestFullscreen;e&&Promise.resolve(e.call(i)).catch(()=>{})}}var hn=Ym(),Ii=null,Qt=null,If=-1,ws=Jm(hn,{hard:()=>fi,preview:i=>{bt.setCraft(i),rs=!0},show:()=>{qe="hub",lr()},back:pi,trial:i=>Wc(i),daily:i=>Wc(null,i),mission:i=>{Ia(i),pi(),ws.notify(Y("\u5DF2\u9009\u62E9 ","Selected ")+Ct(Mn[i].title))},sound:i=>{Ci&&(zt.boot(),zt.fx({type:i?"pickup":"click"}))}});function qc(){hn.refresh(),ws.badge(),di.paint();let i=hn.state.craft;bt.setCraft(i),Fe("hang").querySelector("strong").textContent=bs(i)+"\u3000/\u3000"+tr(i)}function u0(){let i=(t,n,s)=>document.querySelector(t).textContent=Y(n,s),e=(t,n,s)=>{Fe(t).title=Y(n,s),Fe(t).setAttribute("aria-label",Y(n,s))};document.title=Y("\u7834\u6653\u7A7A\u57DF \xB7 SKYBREAK","SKYBREAK"),i("h1.word","\u7834\u6653\u7A7A\u57DF","SKYBREAK"),i(".eng b","SKYBREAK","DAWN PATROL"),i(".unit","\u672C\u673A\u5B58\u6863","Local save"),i("#language","EN","\u4E2D"),e("language","Switch to English","\u5207\u6362\u5230\u4E2D\u6587"),e("guide","\u98DE\u884C\u6307\u5357","Flight manual"),e("quality","\u5207\u6362\u753B\u8D28","Change graphics quality"),e("audio","\u5F00\u5173\u58F0\u97F3 M","Sound on/off \xB7 M"),e("full","\u5168\u5C4F F","Fullscreen \xB7 F"),e("touchPause","\u6682\u505C","Pause"),e("touchPulse","\u91CA\u653E\u5927\u62DB","Use ultimate"),e("pick","\u9009\u62E9\u4EFB\u52A1","Choose a mission"),i("#light","\u517C\u5BB9\u6A21\u5F0F","Lite"),i(".difficulty span","\u4EFB\u52A1\u96BE\u5EA6","Difficulty"),i("#easy","\u6807\u51C6","Standard"),i("#hard","\u7CBE\u82F1","Elite"),Fe("hard").title=Y("\u6218\u6597\u91D1\u5E01 +40%","40% more combat coins"),i("#start span","\u5F00\u59CB\u51FA\u51FB","Launch"),i("#garage span","\u6218\u673A\u5E93","Hangar"),i("#gear span","\u9053\u5177","Gear"),i("#tasks span","\u65E5\u5E38","Daily"),i("#sign span","\u7B7E\u5230","Check-in"),i("#hint","\u5355\u6307\u62D6\u52A8\u98DE\u884C\u3000\xB7\u3000\u53CC\u6307\u8F7B\u89E6\u91CA\u653E\u5927\u62DB","Drag to fly  \xB7  Two fingers for ultimate"),i("#bottom>div .small","\u6700\u9AD8\u5F97\u5206","High score"),i("#back","\u8FD4\u56DE\u4E3B\u83DC\u5355","Back to menu"),i("#hang .small","\u5DE6\u53F3\u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2\u3000 \xB7\u3000 \u53CC\u51FB\u590D\u4F4D","Drag to rotate \xB7 Double-tap to reset"),i("#secondary","\u8FD4\u56DE\u4E3B\u83DC\u5355","Main menu"),Ia(On),f0()}function f0(){Fe("qualityText").textContent=(Di()?Ze?["Low","Auto","HD"]:["Low","Auto","Ultra"]:Ze?["\u6D41\u7545","\u5747\u8861","\u9AD8\u6E05"]:["\u6D41\u7545","\u8D85\u6E05","\u6781\u81F4"])[Xn]}function ar(){!Ii||!Ue||hn.checkpoint(Ii,Ue)}function lr(){let i=qe==="menu",e=qe==="hang",t=qe==="play";for(let n of["menu","veil","guide","cash"])At(n,!i);At("hub",qe!=="hub"),At("hang",!e),At("top",!(i||e)),At("testFlight",!t||Qt===null),At("touchPause",!t),At("touchPulse",!t),document.body.classList.toggle("flight",t),["help","pause","result","choose"].includes(qe)||At("dialog",!0),["menu","hang","launch","help","hub"].includes(qe)&&rr.clear()}function pi(){let i=qe==="pause"&&Ii?Ue.runCoins:0;ar(),qe="menu",Ue=null,Sa=oo=0,hi=ss=null,ui=!1,ro=0,Ii=null,Qt=null,zt.action(!1),rr.reset(),bt.ships.reset(),bt.vfx.reset(),or(),Ei=0,is=1,Un=sr=no=Aa=Ta=0,Ea(fi),lr(),qc(),i&&ws.notify(Y("\u672C\u5C40\u91D1\u5E01\u5DF2\u4FDD\u5B58 +","Coins saved +")+i)}function Yc(){di.blocked||Wc()}function Wc(i=null,e=null){if(di.blocked||!bt||Ri||!["menu","result","hub"].includes(qe))return;ar(),Qt=i,If=-1;let t=hn.refresh(),n=Qt??t.craft;Ii=Qt===null?hn.begin():null,Ue=new ma(Nf(),i!==null||e!==null?!1:fi,e!==null?3:i!==null?0:On,{craft:n,upgrades:t.upgrades,daily:e}),bt.setCraft(n),Qt!==null&&(Ue.player.energy=100);let s=Y("\u91CA\u653E","Activate ")+Y(...as[n]);Fe("touchPulse").setAttribute("aria-label",s),Fe("touchPulse").title=s,qe="launch",Ei=0,zc=0,Sa=oo=0,Hc=ba=0,ui=!1,ro=0,is=1,Un=no=sr=Aa=Ta=0,At("feedback",!0),or(),rr.reset(),bt.ships.reset(),bt.vfx.reset(),zt.boot(),zt.action(!0),zt.fx({type:"start"}),lr(),Ss=performance.now()}function Ca(i,e,t,n,s,r,o=!0){qe=i,Fe("sheet").classList.toggle("selector",i==="choose"),Fe("sheet").classList.toggle("summary",i==="result"),At("nextMission",i!=="result"||Qt!==null||Ue?.daily!=null||Ue?.state!=="won"||On>=Mn.length-1),At("boost",i!=="pause"||!!bt.lite||!Ze),Fe("boost").textContent=Xn===0?Y("\u5207\u6362\u8F7B\u91CF\u6A21\u5F0F \xB7 \u4FDD\u7559\u672C\u5C40","Switch to Lite \xB7 Keep progress"):Y("\u5207\u6362\u6D41\u7545\u753B\u8D28","Switch to low graphics"),Fe("overline").textContent=e,Fe("headline").textContent=t,Fe("bodyText").innerHTML=n,Fe("primary").firstElementChild.textContent=s,Fe("primary").onclick=r,Fe("secondary").textContent=Y("\u8FD4\u56DE\u4E3B\u83DC\u5355","Main menu"),Fe("secondary").onclick=pi,At("secondary",!o),At("dialog",!1),lr(),Fe("sheet").scrollTop=0}var ns=(i,e)=>'<div class="row"><b>'+i+"</b><span>"+e+"</span></div>";function d0(i){return'<b style="color:'+Ts[i]+'">'+Y(...as[i])+"</b>\u3000"+Y(...Bf[i])}function p0(){return Ze?ns(Y("\u673A\u52A8","Move"),Y("\u5355\u6307\u62D6\u52A8\uFF0C\u62AC\u624B\u505C\u7559","Drag with one finger"))+ns(Y("\u5927\u62DB","Ultimate"),Y("\u53CC\u6307\u8F7B\u89E6\u6216\u70B9\u51FB\u53F3\u4E0B\u89D2\u6280\u80FD\u952E","Two fingers or bottom-right button"))+ns(Y("\u6682\u505C","Pause"),Y("\u70B9\u51FB\u53F3\u4E0A\u89D2\u6682\u505C\u952E","Top-right button")):ns(Y("\u673A\u52A8","Move"),Y("\u9F20\u6807\u79FB\u52A8 \xB7 \u89E6\u63A7\u62D6\u52A8 \xB7 \u65B9\u5411\u952E\u6216 WASD","Mouse, touch, arrows or WASD"))+ns(Y("\u7CBE\u7EC6\u79FB\u52A8","Fine control"),Y("\u6309\u4F4F Shift \u914D\u5408\u65B9\u5411\u952E","Hold Shift while moving"))+ns(Y("\u5927\u62DB","Ultimate"),Y("\u7A7A\u683C\u952E \xB7 \u53F3\u952E \xB7 \u53F3\u4E0B\u89D2\u6280\u80FD\u952E","Space, right-click or bottom-right button"))+ns(Y("\u6682\u505C","Pause"),Y("Esc \u6216 P\u3000\u3000\u9759\u97F3 M\u3000\u3000\u5168\u5C4F F","Esc / P \xB7 M sound \xB7 F fullscreen"))}Fe("boost").onclick=()=>{qe!=="pause"||bt.lite||(Xn!==0?(Xn=0,io=1,ao(),rs=!0,Fn.save("quality",0),Fe("boost").textContent=Y("\u5207\u6362\u8F7B\u91CF\u6A21\u5F0F \xB7 \u4FDD\u7559\u672C\u5C40","Switch to Lite \xB7 Keep progress")):(At("boost",!0),so()))};function NM(){let i=ga(hn.state.upgrades).wingSeconds,e=Y("\u81EA\u52A8\u5C04\u51FB\uFF0C\u79FB\u52A8\u673A\u8EAB\u5BF9\u51C6\u76EE\u6807\u3002\u8BA9\u4E2D\u592E\u7684<b>\u767D\u8272\u5706\u70B9</b>\u907F\u5F00\u6A59\u7EA2\u5F39\u5E55\u3002\u64E6\u5F39\u53EF\u79EF\u6512\u80FD\u91CF\uFF0C\u84C4\u6EE1\u540E\u91CA\u653E\u5927\u62DB\uFF0C\u6E05\u9664\u654C\u5F39\u5E76\u77ED\u6682\u514D\u4F24\u3002<br><br><b>P</b> \u63D0\u5347\u706B\u529B\uFF0C<b>\uFF0B</b> \u4FEE\u590D\u88C5\u7532\uFF0C<b>E</b> \u8865\u5145\u80FD\u91CF\u3002<b>S</b> \u62B5\u6321\u4E00\u6B21\u4F24\u5BB3\uFF0C<b>W</b> \u53EC\u5524\u53CC\u50DA\u673A "+i+" \u79D2\u3002","Fire is automatic. Steer the <b>white dot</b> clear of red shots. Graze them to charge your ultimate, then clear incoming shots and briefly become invulnerable.<br><br><b>P</b> firepower \xB7 <b>+</b> armor \xB7 <b>E</b> energy \xB7 <b>S</b> one-hit shield \xB7 <b>W</b> two wingmen for "+i+"s."),t=Y("\u51FB\u6BC1\u6BCF\u67B6 +3\uFF0C\u91CD\u578B\u3001\u738B\u724C\u548C\u6BCD\u8230\u989D\u5916 +10\uFF0C\u7EA2\u6807\u673A\u6216\u7D2B\u6676\u989D\u5916 +8\u3002\u63A8\u8FDB\u4E00\u5173\u6216\u4E00\u6CE2 +40\uFF0C\u901A\u5173 +150\u3002\u7CBE\u82F1\u96BE\u5EA6\u6218\u6597\u91D1\u5E01 +40%\u3002\u8BD5\u98DE\u4E0D\u8BA1\u5956\u52B1\u3002","Earn 3 coins per kill, 10 extra for heavy ships, aces or bosses, 8 extra per raider or crystal, 40 per sector or wave advanced and 150 per win. Elite adds 40%. Test flights give no rewards.");Ca("help","FLIGHT MANUAL\u3000 /\u3000 "+tr(hn.state.craft),Y("\u98DE\u884C\u6307\u5357","Flight manual"),p0()+'<p class="notes">'+d0(hn.state.craft)+"<br><br>"+e+"<br><br><b>"+Ct(Mn[On].title)+"</b>\u3000"+Ct(Mn[On].info)+"<br><br>"+t+"<br>"+Mf()+"</p>",Y("\u8FD4\u56DE\u4E3B\u83DC\u5355","Back to menu"),pi,!1)}function m0(){let i=Qt;pi(),ws.open("garage",i)}function Pa(){if(!["play","launch"].includes(qe)||ui)return;or(),zt.action(!1),zt.sleep(),ar();let i=Qt!==null?Y("\u6218\u673A\u8BD5\u98DE","Test flight"):Ue.daily!==null?kc(Ue.daily):Ct(Ue.plan.title),e=Qt!==null?Y("\u8BD5\u98DE\u6EE1\u80FD\u91CF\u8D77\u6B65\u3001\u5FEB\u901F\u56DE\u80FD\uFF0C\u4E0D\u8BA1\u91D1\u5E01\u548C\u6218\u7EE9\u3002","Test flights start fully charged and recharge faster. No coins or scores."):Ue.daily!==null?Y("\u5B58\u6D3B 60 \u79D2\u3002","Survive 60s. ")+_f(Ue.daily):Ct(Ue.plan.info);Ca("pause","PAUSED\u3000 /\u3000 "+i,Y("\u98DE\u884C\u6682\u505C","Paused"),p0()+'<p class="notes">'+d0(Ue.craft)+"<br><br>"+e+"</p>"+(Qt!==null?"":ns(Y("\u5DF2\u5B58\u5165\u91D1\u5E01","Coins saved"),li(Ue.runCoins))),Y("\u7EE7\u7EED\u98DE\u884C","Resume"),Pf),Qt!==null&&(Fe("secondary").onclick=m0,Fe("secondary").textContent=Y("\u7ED3\u675F\u8BD5\u98DE","End test flight"))}function Pf(){qe==="pause"&&(qe=Ei<1?"launch":"play",or(),zt.boot(),zt.action(!0),lr(),Ss=performance.now())}Fe("nextMission").onclick=()=>{qe!=="result"||Ue.state!=="won"||On>=Mn.length-1||Qt!==null||Ue.daily!==null||(Ia(On+1),Yc())};function UM(){if(ar(),zt.action(!1),or(),Qt!==null){Ca("result",tr(Qt)+"  /  "+bs(Qt),Y("\u8BD5\u98DE\u7ED3\u675F","Test complete"),ns(Y("\u51FB\u6BC1\u654C\u673A","Kills"),Ue.kills)+'<p class="notes">'+Y("\u672C\u6B21\u8BD5\u98DE\u4E0D\u8BA1\u5165\u6218\u7EE9\u3001\u4EFB\u52A1\u548C\u91D1\u5E01\u3002","Test flights do not count toward records, tasks or coins.")+"</p>",Y("\u8FD4\u56DE\u6218\u673A\u5E93","Back to hangar"),m0);return}let i=Ue.daily!==null,e=Ue.state==="won",t=Ue.score,n=i?Ii.best:Fn.read(Vc(),0);!i&&t>n&&Fn.save(Vc(),t),Fe("nextMission").textContent=Y("\u4E0B\u4E00\u4EFB\u52A1 \xB7 ","Next \xB7 ")+Ct(Mn[On+1]?.title||"");let s=(h,f)=>'<div class="row"><span>'+h+"</span><b>"+f+"</b></div>",r=i?kc(Ue.daily):Ct(Ue.plan.title)+" \xB7 "+(fi?Y("\u7CBE\u82F1","Elite"):Y("\u6807\u51C6","Standard")),o=e?i?Y("\u6311\u6218\u6210\u529F","Challenge clear"):On===1?Y("\u62A4\u822A\u6210\u529F","Convoy safe"):Y("\u7A7A\u57DF\u5DF2\u6E05\u9664","Sector clear"):Ue.mode===3?Y("\u751F\u5B58\u7ED3\u675F","Flight over"):Ct(Ue.reason||"\u6218\u673A\u5760\u6BC1"),a=qm(Ue),c=a.total+Ii.bonus,l=Ii.bonus?Y(" \xB7 \u542B\u9996\u80DC\u5956\u52B1 +180"," \xB7 First win +180"):Ue.hard?Y(" \xB7 \u542B\u7CBE\u82F1\u52A0\u6210"," \xB7 Elite included"):"",u=Ms(hn.state).ready;Ca("result",e?"MISSION COMPLETE":"FLIGHT REPORT",o,'<div id="data"><strong>'+String(t).padStart(7,"0")+'</strong>\u3000<span class="recordFlag">'+(t>n?Y("\u5237\u65B0\u7EAA\u5F55","New best"):Y("\u672C\u6B21\u5F97\u5206","Score"))+'</span><div class="payout"><span>'+Y("\u672C\u5C40\u91D1\u5E01","Coins earned")+l+"</span>"+li(c)+"</div>"+s(Y("\u4EFB\u52A1","Mission"),r)+(Ue.mode===1?s(Y("\u62A4\u822A\u503C","Convoy"),Ue.integrity+" / "+Ue.maxIntegrity):Ue.mode===2?s(Y("\u6536\u96C6\u7D2B\u6676","Crystals"),Ue.cores+" / "+Ue.required):Ue.mode===3?s(Y("\u5230\u8FBE\u6CE2\u6B21","Wave"),Ue.wave):"")+s(Y("\u51FB\u6BC1 / \u6700\u9AD8\u8FDE\u51FB","Kills / Best combo"),Ue.kills+" / "+Ue.bestCombo)+s(Y("\u98DE\u884C\u65F6\u95F4","Time"),Math.floor(Ue.time/60)+"\u2032 "+String(Math.floor(Ue.time)%60).padStart(2,"0")+"\u2033")+"</div>"+(u?'<button id="resultClaim">'+Y("\u9886\u53D6\u4EFB\u52A1\u5956\u52B1","Claim rewards")+"\u3000"+li(u)+"</button>":""),e?Y("\u518D\u6B21\u51FA\u51FB","Fly again"):Y("\u91CD\u65B0\u6311\u6218","Retry"),i?()=>Wc(null,Ma(hn.refresh().day)):Yc),u&&(Fe("resultClaim").onclick=()=>{let h=hn.collect();Fe("resultClaim").disabled=!0,Fe("resultClaim").textContent=Y("\u5DF2\u9886\u53D6 \xB7 \u4F59\u989D ","Claimed \xB7 Balance ")+hn.state.coins,h&&zt.fx({type:"pickup"})})}function Ra(){if(qe==="play"&&!ui){if(Ue.ult)return;Ue.player.energy>=100?Sn.special=!0:rr.event({type:"empty"})}}for(let i of["garage","tasks","gear","sign"])Fe(i).onclick=()=>ws.open(i);Fe("cash").onclick=()=>ws.open("tasks");Fe("language").onclick=()=>{Qf(Di()?"zh":"en"),u0(),qc(),rs=!0};function Zc(){qe==="menu"&&qc(),qe==="hub"&&ws.paint(!0)}window.addEventListener("pagehide",()=>{ar(),di.flush()});window.addEventListener("pageshow",Zc);window.addEventListener("storage",i=>{i.key===Uc&&!di.signedIn&&Zc()});setInterval(()=>{!document.hidden&&hn.state.day<gf()&&Zc()},1e4);Fe("easy").onclick=()=>Ea(!1);Fe("hard").onclick=()=>Ea(!0);Fe("start").onclick=Yc;Fe("guide").onclick=NM;Fe("inspect").onclick=()=>{qe="hang",lr()};Fe("back").onclick=Fe("secondary").onclick=pi;Fe("touchPause").onclick=Pa;Fe("touchPulse").onclick=i=>{i.detail===0&&Ra()};Fe("touchPulse").onpointerdown=i=>{i.preventDefault(),Ra()};Fe("quality").onclick=()=>{Xn=(Xn+(Ze?2:1))%3,io=1,ao(),Fn.save("quality",Xn)};Fe("audio").onclick=()=>{Ci=!Ci,c0(),Ci&&zt.boot()};Fe("full").onclick=h0;document.querySelectorAll("button").forEach(i=>i.addEventListener("click",()=>{i.blur(),Ci&&qe!=="pause"&&(zt.boot(),zt.fx({type:"click"}))}));!window.nativeSkybreak&&!document.fullscreenEnabled&&!document.webkitFullscreenEnabled&&At("full",!0);function g0(i){let e=innerWidth,t=innerHeight;Rf=wa(i.clientX*2/e-1,-1,1),l0=wa(i.clientY*2/t-1,-1,1),qe==="hang"&&ss?.id===i.pointerId?oo=ss.start+(i.clientX-ss.x)*6.1/e:qe==="play"&&(i.pointerType==="mouse"?(Sn.x=Rf*e/t*50,Sn.y=i.clientY/t*100):hi?.id===i.pointerId&&(Sn.x=hi.x+(i.clientX-hi.sx)*116/t,Sn.y=hi.y+(i.clientY-hi.sy)*116/t))}window.addEventListener("pointermove",i=>{i.target.closest?.("button")||g0(i)});window.addEventListener("pointerdown",i=>{if(!i.target.closest?.("button"))if(qe==="play"){if(i.button===2){Ra();return}if(i.pointerType!=="mouse"){i.cancelable&&i.preventDefault();try{document.body.setPointerCapture(i.pointerId)}catch{}if(hi){Ra();return}hi={id:i.pointerId,sx:i.clientX,sy:i.clientY,x:Ue.player.x,y:Ue.player.y}}else g0(i)}else qe==="hang"&&(ss={id:i.pointerId,x:i.clientX,start:oo})});function v0(i){ss?.id===i.pointerId&&(ss=null),hi?.id===i.pointerId&&(hi=null)}window.addEventListener("pointerup",v0);window.addEventListener("pointercancel",v0);window.addEventListener("dblclick",()=>{qe==="hang"&&(oo=0)});window.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("keydown",i=>{if(di.blocked||i.ctrlKey||i.altKey||i.metaKey||qe==="load"||Ri)return;let e=i.code;if(DM.includes(e)&&["play","launch"].includes(qe)){i.preventDefault(),Nn.add(e);return}if(!i.repeat){if(e==="KeyM"){Fe("audio").click();return}if(e==="KeyF"){h0();return}e==="Escape"||e==="KeyP"?qe==="pause"?Pf():qe==="play"||qe==="launch"?Pa():["help","hang","result","choose","hub"].includes(qe)&&pi():e==="Space"&&qe==="play"?(i.preventDefault(),Ra()):e==="Enter"&&!i.target.closest?.("button")&&(i.preventDefault(),qe==="menu"?Yc():qe==="result"?Fe("primary").click():qe==="pause"&&Pf())}});window.addEventListener("keyup",i=>Nn.delete(i.code));window.addEventListener("resize",ao);window.addEventListener("blur",()=>{ss=null,or(),(qe==="play"||qe==="launch")&&Pa()});document.addEventListener("visibilitychange",()=>{document.hidden?(Pa(),ar(),di.flush(),zt.sleep()):(Zc(),qe!=="pause"&&Ci&&qe!=="load"&&zt.boot()),Ss=performance.now()});function FM(i){let e=+(Nn.has("KeyD")||Nn.has("ArrowRight"))-+(Nn.has("KeyA")||Nn.has("ArrowLeft")),t=+(Nn.has("KeyS")||Nn.has("ArrowDown"))-+(Nn.has("KeyW")||Nn.has("ArrowUp")),n=Ue.player;if(e||t){let r=(Nn.has("ShiftLeft")||Nn.has("ShiftRight")?32:88)/Math.hypot(e,t);Sn.x=n.x+r*e/23,Sn.y=n.y+r*t/23}else Lf&&(Sn.x=n.x,Sn.y=n.y);Lf=!!(e||t);let s=n.energy>=100&&!Ue.ult;Ue.step(i,Sn),Sn.special=!1,Qt!==null&&(n.energy=Math.min(100,n.energy+14*i)),!s&&n.energy>=100&&!Ue.ult&&Ue.events.push({type:"ready",x:n.x,y:n.y,craft:Ue.craft});for(let r of Ue.events)zt.fx(r),bt.vfx.event(r),rr.event(r),(r.type==="breach"||r.type==="hurt")&&(no=1,Un=.55),r.type==="special"&&(sr=r.craft===0?.77:0,Un=[.41,.18,.29,.44][r.craft]),r.type==="phase"&&(sr=1,Un=.46),r.type==="hit"&&r.heavy&&is>.16&&(is=0,a0=r.pan),r.type==="kill"&&(Un=Math.max(Un,r.kind==="scout"?.104:.221)),(r.type==="lost"||r.type==="won")&&(ui=!0,Un=1,ro=r.type==="won"?1.72:1.45,At("touchPulse",!0),At("touchPause",!0));if(Ue.events.length=0,Ii)Ue.runCoins=vf(Ue),(ui||Ue.time-Ii.last>=5)&&ar();else if(Qt!==null){let r=Math.max(0,Math.ceil(25-Ue.time));r!==If&&(If=r,Fe("testFlight").textContent=Y("\u8BD5\u98DE ","TEST ")+r+"s"+(Ue.time<5&&!Ue.pulses?Y(Ze?"\u3000\u53F3\u4E0B\u89D2\u91CA\u653E\u5927\u62DB":"\u3000\u7A7A\u683C\u91CA\u653E\u5927\u62DB",Ze?" \xB7 Tap ultimate":" \xB7 Space for ultimate"):"")),!r&&!ui&&(ui=!0,ro=.34,At("touchPulse",!0),At("touchPause",!0))}Aa+=(wa(n.vx/121,-1,1)-Aa)*(1-Math.exp(-i*9)),Ta+=(wa(-n.vy/704,-.15,.15)-Ta)*(1-Math.exp(-i*7))}var Lf=!1;function Uf(i){if(!Ri){if(Ze&&!rs&&(qe==="menu"&&!ss&&i-Ss<31||(qe==="choose"||qe==="help"||qe==="hub")&&i-Ss<62)){$c=requestAnimationFrame(Uf);return}try{OM(i)}catch(e){bt.lite?Xc(e):so(e)}}}function OM(i){let e=wa((i-Ss)*.001,0,.067);if(Ss=i,!document.hidden&&qe!=="load"){let t=qe==="pause"||qe==="result",n=t?0:e;if(to+=n,Ef+=(Rf-Ef)*(1-Math.exp(-8*n)),Cf+=(l0-Cf)*(1-Math.exp(-8*n)),zc+=(+(qe==="hang")-zc)*(1-Math.exp(-6*n)),Sa+=(oo-Sa)*(1-Math.exp(-10*n)),qe==="launch"&&(Ei=Math.min(1,Ei+e/1.36),Ei>=1&&(qe="play",lr())),Gc+=(12+20*Ei+Math.sin(Ei*Math.PI)*36)*n,qe==="play"){if(ui)ro-=e,ro<=0&&UM();else{let s=e;for(;s>1e-6&&!ui;){let r=Math.min(s,.01);FM(r),s-=r}}bt.vfx.advance(e,Ue),zt.score(e,Ue.sector)}else t||zt.score(n);if(Un=Math.max(0,Un-2.6*n),no=Math.max(0,no-2.25*n),sr=Math.max(0,sr-1.51*n),is+=n,!t)if(!PM.matches&&(Un>0||is<.159)){let s=Un*.4,r=is<.159?.203*Math.sin(is*53)*Math.exp(-is*23):0,o=s*Math.sin(to*136)+r*a0,a=s*Math.cos(to*161)+r;Fe("gl").style.transform="scale("+(1.006+.005*Un)+") translate("+o+"%, "+a+"%)"}else Fe("gl").style.transform&&(Fe("gl").style.transform="");if(!t||rs){let s=Ue&&Ei>=1?Ue:null;bt.draw(to,Gc,IM(Ei),Ef,Cf,Aa,Ta,s,no,sr,zc,Sa),s&&rr.draw(s,n),rs=!1}if(qe==="play"&&!ui&&!bt.lite&&(Xn===1||Ze&&Xn===0)&&(Hc++,ba+=e,ba>=(Ze?1.55:3.5))){let s=Hc/ba;s<(Ze?46:35)&&io>.69&&(io=Math.max(.68,io*(s<30?.74:.87)),ao(!0)),Hc=ba=0}}Ri||($c=requestAnimationFrame(Uf))}var $c=0,rs=!0;window.addEventListener("resize",()=>{rs=!0});var y0;function Ff(){clearTimeout(y0),At("load",!1),At("retry",!0),Fe("load").classList.remove("done"),Fe("load").style.opacity=1,Fe("screen").inert=!0}function x0(){Kn(100,"\u51C6\u5907\u5C31\u7EEA"),Fe("load").classList.add("done"),Fe("load").style.opacity=0,Fe("screen").inert=!1,y0=setTimeout(()=>{At("load",!0),di.ready()},640),Ss=performance.now(),$c=requestAnimationFrame(Uf)}function Xc(i){console.error(i),Ff(),Fe("loadingText").textContent=Y("\u52A0\u8F7D\u4E2D\u65AD\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002","Loading interrupted. Check your connection and retry."),At("retry",!1),document.querySelector(".track").style.display="none"}var Df;async function so(i){if(Ri)return;if(bt?.lite){Xc(i);return}Ri=!0,cancelAnimationFrame($c),i&&console.warn("\u542F\u7528\u517C\u5BB9\u6A21\u5F0F",i.message);let e=qe==="load";e||Pa(),Ff(),Kn(3,"\u6B63\u5728\u51C6\u5907\u517C\u5BB9\u6A21\u5F0F");try{[bt]=await Promise.all([dd(),Df]),bt.setCraft(Ue?.craft??hn.state.craft),At("inspect",!0),At("quality",!0),At("boost",!0),At("light",!1),Ri=!1,e||qe==="hang"?pi():qe==="hub"&&ws.paint(!0),ao(),rs=!0,x0()}catch(t){Xc(t)}}async function BM(){if(u0(),Ff(),Df=di.init(hn,()=>{Ea(fi),qe==="menu"&&bt&&(qc(),rs=!0)}),Ea(fi),c0(),new URLSearchParams(location.search).get("lite")==="1")return so();try{if([bt]=await Promise.all([km(),Df]),Fe("gl").addEventListener("webglcontextlost",i=>{i.preventDefault(),bt.lite||so(new Error("\u56FE\u5F62\u8BBE\u5907\u4E2D\u65AD"))},{once:!0}),ao(),Ri)return;if(pi(),Ze){if(Kn(96,"\u6B63\u5728\u51C6\u5907\u7F16\u961F"),await new Promise(e=>setTimeout(e,18)),Ri||bt.lite)return;let i=new ma(Nf(),!1);for(let e of["scout","ace","heavy","boss"])i._spawn([0,e,0,"guard",1,"",0]),i.enemies[i.enemies.length-1].y=30;i._bullet(0,40,0,1),i._shot(0,65,0,-1,"bolt",1),bt.draw(to,Gc,1,0,0,0,0,i),bt.ships.reset(),bt.vfx.reset()}bt.draw(to,Gc,0,0,0,0,0,null),x0()}catch(i){await so(i)}}BM().catch(Xc);})();
