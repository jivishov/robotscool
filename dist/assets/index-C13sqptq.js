const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./blocks-B4rQy9KW.js","./blocks-DkPTTAR-.css","./workbench-CUFFKpOs.js","./arm-BrMFtqwX.js","./RoomEnvironment-CRAlj34W.js","./guided-C0Y6ma9H.js","./sim-Dkl2j1GS.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Kg="modulepreload",Jg=function(n,e){return new URL(n,e).href},qd={},Jo=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){let a=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");r=a(t.map(h=>{if(h=Jg(h,i),h in qd)return;qd[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!i)for(let v=o.length-1;v>=0;v--){const m=o[v];if(m.href===h&&(!d||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":Kg,d||(p.as="script"),p.crossOrigin="",p.href=h,c&&p.setAttribute("nonce",c),document.head.appendChild(p),d)return new Promise((v,m)=>{p.addEventListener("load",v),p.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})},jo={so101:{name:"SO-101",label:"SO-101",description:"Five joints and a hinged jaw. Watch the moving finger close against the fixed one."},openarm:{name:"Single OpenArm",label:"OpenArm 2.0",description:"Seven joints and a two-finger gripper. Both fingers move toward the center."},"dual-openarm":{name:"Bimanual OpenArm",label:"Twin OpenArm",description:"Coordinate two OpenArm 2.0 manipulators. Each hand has its own grip."},"dual-so101":{name:"Twin SO-101",label:"Twin SO-101",description:"Control a matched pair of compact arms, each with one moving finger."}};function ld(n,e){return n==="medical"||n==="suturing"||!!e.scene?.openarm}function fl(n,e){return e.scene?.openarm?["dual-openarm","openarm","so101"]:ld(n,e)?["dual-so101","dual-openarm","openarm","so101"]:n==="skills"?["openarm","so101"]:["so101","openarm"]}function Tp(n,e,t){return ld(n,e)&&(t==="so101"||t==="openarm")}const wE=.0388353,cd=[{name:"base",label:"Base turn",joint:"shoulder_pan",min:-110,max:110,home:0},{name:"shoulder",label:"Shoulder lift",joint:"shoulder_lift",min:-100,max:100,home:-66},{name:"elbow",label:"Elbow bend",joint:"elbow_flex",min:-96,max:96,home:63},{name:"wrist",label:"Wrist bend",joint:"wrist_flex",min:-95,max:95,home:32},{name:"roll",label:"Wrist roll",joint:"wrist_roll",min:-157,max:162,home:90},{name:"gripper",label:"Gripper",joint:"gripper",min:-10,max:100,home:54}];function jg(n,e){return Number.isFinite(n)&&Math.abs(n-e)<=2}const Qg=new Map([["move",2],["move_to",4],["anchor",1],["drive",[1,2]],["catch_shuttle",1],["draw",1],["finish",1],["transfer",2]]),Ap=new Set(["with","for","in","as","if","else","while","import","from","class","def","return","True","False","None","and","assert","async","await","break","continue","del","elif","except","finally","global","is","lambda","nonlocal","not","or","pass","raise","try","yield","parallel"]),Rp=/^[a-zA-Z][a-zA-Z0-9_]*$/;class Ya extends Error{constructor(e,t=1){super(e),this.line=t}}function Ct(n,e){throw new Ya(n,e)}function e0(n,e){const t=e+1;n.length>256&&Ct("Keep each line within 256 characters.",t),n.includes("	")&&Ct("Indent with spaces so the block is unambiguous.",t);let i="",r="";for(const s of n){if(s==="#"&&!i)break;r+=s,s===i?i="":!i&&(s==='"'||s==="'")&&(i=s)}return i&&Ct("Close the quoted string on this line.",t),{code:r.trim(),indent:r.length-r.trimStart().length,line:t}}function Sa(n,e,t){const i=n.trim();if(/^"[^"\\]*"$/.test(i)||/^'[^'\\]*'$/.test(i))return{literal:i.slice(1,-1)};if(/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(i)&&Number.isFinite(Number(i)))return{literal:Number(i)};if(Rp.test(i)&&!Ap.has(i)&&!t.has(i))return{variable:i};if(t.has("read")){const r=/^([a-zA-Z][a-zA-Z0-9_]*)\s*([+-])\s*(\d+(?:\.\d+)?)$/.exec(i);if(r)return{variable:Qo(r[1],e,t),offset:Number(r[2]+r[3])}}Ct("Use a quoted name, a number, or a variable defined earlier.",e)}function Cp(n,e,t){if(!n.trim())return[];const i=n.split(",");return i.at(-1).trim()||i.pop(),i.length>16&&Ct("Use at most 16 values in a list.",e),i.map(r=>Sa(r,e,t))}function Zd(n,e,t){return n.startsWith("[")&&n.endsWith("]")?{list:Cp(n.slice(1,-1),e,t)}:Sa(n,e,t)}function Qo(n,e,t){return(!Rp.test(n)||Ap.has(n)||t.has(n))&&Ct("Choose a simple variable name.",e),n}function t0(n,e,t){(typeof n!="string"||n.length>8192)&&Ct("Programs may contain up to 8,192 characters.",1);const i=n.split(/\r?\n/);i.length>160&&Ct("Programs may contain up to 160 lines.",161);const r=i.map(e0).filter(o=>o.code);r.length||Ct("Write a robot command to run a program.",1);let s=0;function a(o,l){l>4&&Ct("Use at most four nested blocks.",r[s].line);const c=[];for(;s<r.length&&r[s].indent>=o;){const{code:h,line:d,indent:u}=r[s++];u!==o&&Ct("Align this line with the other commands in the block.",d);const f=/^for\s+([a-zA-Z][a-zA-Z0-9_]*)\s+in\s+(.+):$/.exec(h);if(e.has("read")){const m=/^([a-zA-Z][a-zA-Z0-9_]*)\s*=\s*read\s*\((.*)\)$/.exec(h);if(m){c.push({kind:"read",name:Qo(m[1],d,e),values:[Sa(m[2],d,e)],line:d});continue}const g=/^if\s+(.+?)\s*(<=|>=|==|!=|>|<)\s*(.+)\s*:$/.exec(h);if(g){r[s]?.indent>o||Ct("Indent the commands under if.",d);const x=a(r[s].indent,l+1);let y=[];if(r[s]?.indent===o&&/^else\s*:$/.test(r[s].code)){const b=r[s++].line;r[s]?.indent>o||Ct("Indent the commands under else.",b),y=a(r[s].indent,l+1)}c.push({kind:"if",left:Sa(g[1],d,e),test:g[2],right:Sa(g[3],d,e),yes:x,no:y,line:d});continue}}if(f||/^with\s+parallel\(\s*\)\s*:$/.test(h)){const m=r[s]?.indent;m>o||Ct("Indent the commands that belong to this block.",d);const g=a(m,l+1);c.push(f?{kind:"for",name:Qo(f[1],d,e),values:Zd(f[2].trim(),d,e),body:g,line:d}:{kind:"parallel",body:g,line:d});continue}const p=/^([a-zA-Z_][a-zA-Z0-9_]*)\s*\((.*)\)$/.exec(h);if(p){e.has(p[1])||Ct(t,d);const m=Cp(p[2],d,e),g=[e.get(p[1])].flat();g.includes(m.length)||Ct(`${p[1]} needs ${g.join(" or ")} argument(s).`,d),c.push({kind:p[1],values:m,line:d});continue}const v=/^([a-zA-Z][a-zA-Z0-9_]*)\s*=\s*(.+)$/.exec(h);if(v){c.push({kind:"assign",name:Qo(v[1],d,e),value:Zd(v[2].trim(),d,e),line:d});continue}Ct("Use a lab command, assignment, for loop, or with parallel() block.",d)}return c}return a(0,0)}function Pp(n){return Lp(n,Qg,"Use a workcell command such as move, drive, catch_shuttle, draw, finish or transfer.")}function Lp(n,e,t){return[...kp(n,e,t)]}function*kp(n,e,t,i){const r=t0(n,e,t),s=new Map;let a=0,o=0;function l(d,u){if("literal"in d)return d.literal;if(d.list)return d.list.map(p=>l(p,u));s.has(d.variable)||Ct(`Define ${d.variable}, or quote it as a name.`,u);const f=s.get(d.variable);return d.offset===void 0?f:((!Number.isFinite(f)||!Number.isFinite(f+d.offset))&&Ct("Add a distance to a number from a sensor.",u),f+d.offset)}function c(d){return{kind:d.kind,args:d.values.map(u=>l(u,d.line)),line:d.line}}function*h(d){for(const u of d)if(++o>512&&Ct("This program exceeds the 512-step evaluation budget.",u.line),u.kind==="for"){const f=l(u.values,u.line);Array.isArray(f)||Ct("A for loop needs a list of values.",u.line);for(const p of f)s.set(u.name,p),yield*h(u.body)}else if(u.kind==="assign")s.set(u.name,l(u.value,u.line));else if(u.kind==="if"){const f=l(u.left,u.line),p=l(u.right,u.line);(!Number.isFinite(f)||!Number.isFinite(p))&&Ct("Compare two numbers. Save a sensor reading first.",u.line);const v={"<":f<p,">":f>p,"<=":f<=p,">=":f>=p,"==":f===p,"!=":f!==p}[u.test];i?.({line:u.line,left:f,test:u.test,right:p,pass:v}),yield*h(v?u.yes:u.no)}else if(++a>160)Ct("Use at most 160 robot actions per run.",u.line);else if(u.kind==="parallel"){(u.body.length!==2||u.body.some(p=>!["move","move_to"].includes(p.kind)))&&Ct("Inside parallel(), include one move for each arm.",u.line);const f=u.body.map(c);f[0].args[0]===f[1].args[0]&&Ct("A parallel move needs two different arms.",u.line),yield{kind:"parallel",moves:f,line:u.line}}else{const f=yield c(u);u.name&&s.set(u.name,f)}}yield*h(r),a||Ct("The program needs at least one robot action.",1)}const sn={source:3600,lines:64,lineWidth:150,tokens:45,loops:12,depth:2,work:1e3,commands:64},hd=new Map(cd.map(n=>[n.name,n])),n0=new Set("arm rover range and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield".split(" ")),Fl="[A-Za-z_][A-Za-z_0-9]*",Yd=new RegExp("^("+Fl+")\\s*=(?!=)\\s*(.*)$"),i0=new RegExp("^for\\s+("+Fl+")\\s+in\\s+range\\s*\\((.*)\\)\\s*:$"),r0=/^if\s+arm\.holding\s*\(\s*\)\s*:$/,s0=new RegExp("^arm\\.("+Fl+")\\s*\\((.*)\\)$"),a0=/^rover\.([A-Za-z_][A-Za-z_0-9]*)\s*\((.*)\)$/,o0=new RegExp("^("+Fl+")\\s*\\((.*)\\)$"),pl=new Map([["home",null],["open_gripper",null],["close_gripper",null],["turn",[-30,30]],["shoulder",[-25,35]],["elbow",[-30,45]],["wrist",[-35,35]],["wait",[1,3]]]);class l0 extends Error{constructor(e,t){super(t),this.name="LearnerError",this.line=e}}function $e(n,e){throw new l0(n,e)}function Qc(n,e){n0.has(n)&&$e(e,"Python already uses the name “"+n+"”. Try a name like angle.")}function ea(n,e){const t=n.match(/[A-Za-z_][A-Za-z_0-9]*|[0-9]+|[^\s]/g)||[];t.length>sn.tokens&&$e(e,"Break this calculation into two shorter lines."),t.length||$e(e,"Give this command a number or a variable between the parentheses.");let i=0;function r(){const l=t[i++];if(l==="+"||l==="-")return{kind:"unary",operator:l,child:r()};if(l==="("){const c=a();return t[i++]!==")"&&$e(e,"Close the calculation with a right parenthesis )."),c}if(l&&/^\d+$/.test(l))return/^0\d*[1-9]/.test(l)&&$e(e,"Write whole numbers without a zero in front, like 25."),{kind:"number",value:Number(l)};if(l&&/^[A-Za-z_]/.test(l))return Qc(l,e),{kind:"name",name:l};$e(e,"Use a whole number or a variable here. You can join them with +, −, or *.")}function s(){let l=r();for(;t[i]==="*";)i++,l={kind:"binary",operator:"*",left:l,right:r()};return l}function a(){let l=s();for(;t[i]==="+"||t[i]==="-";)l={kind:"binary",operator:t[i++],left:l,right:s()};return l}const o=a();return i!==t.length&&$e(e,"Try one whole number or a calculation such as angle - 10."),o}const c0=/^(left|right)\.([A-Za-z_][A-Za-z_0-9]*)\s*\((.*)\)$/,h0=/^with\s+together\s*\(\s*\)\s*:$/,Kd={left:["HOME","PICKUP","EXCHANGE"],right:["HOME","EXCHANGE","OUTPUT"]};function d0(n,e){const t=n.match(c0);t||$e(e,"Choose an arm and one move, like left.move(PICKUP).");const[,i,r,s]=t,a=s.trim();return r==="move"?(Kd[i].includes(a)||$e(e,"The "+i+" arm can move to "+Kd[i].join(", ")+". Use a station name in capitals."),{arm:i,action:r,target:a}):(["open","close"].includes(r)||$e(e,"Choose move, open or close for the "+i+" arm."),a&&$e(e,"The gripper needs empty parentheses. Try "+i+"."+r+"()."),{arm:i,action:r})}function u0(n,e,t){const i=t==="medical";if(t==="skills"&&!n.startsWith("for ")&&!Yd.test(n)){n.startsWith("arm.")&&$e(e,"Use the command name on its own in Python Skills. Try home() or shoulder(30)."),n.startsWith("while ")&&$e(e,"Use a counted loop with range() so the arm knows when to stop.");const s=n.match(o0);s||$e(e,"Use parentheses after the command name, like home() or shoulder(30).");const[,a,o]=s;return pl.has(a)||$e(e,"Check the spelling of “"+a+"” in the command guide."),pl.get(a)?{kind:"skill",action:a,expression:ea(o,e),line:e}:(o.trim()&&$e(e,"Use empty parentheses for this command. Try "+a+"()."),{kind:"skill",action:a,line:e})}if(h0.test(n))return i||$e(e,"Two-arm programs run in the Bayou Shift training lab."),{kind:"pair",body:[],line:e};if(/^(?:left|right)\./.test(n))return i||$e(e,"Choose Bayou Shift to control the left and right arms."),{kind:"lab",action:d0(n,e),line:e};if(i&&(/^(?:arm|rover)\./.test(n)||n.startsWith("if "))&&$e(e,"Choose left or right in this training lab. Try left.move(PICKUP)."),i&&n.startsWith("with ")&&$e(e,"Write with together(): then indent one action for each arm."),i&&/^(?:for\s+)?(?:left|right|together|HOME|PICKUP|EXCHANGE|OUTPUT)\s*(?:=|\s+in\s+)/.test(n)&&$e(e,"That name belongs to the training lab. Try a name like turns."),r0.test(n))return{kind:"guard",sensor:"holding",body:[],line:e};n.startsWith("if ")&&$e(e,"To test both jaw contacts, write if arm.holding(): and indent the moves below.");let r=n.match(s0);if(r){if(!hd.has(r[1])){const s=r[1].startsWith("grip")?" Try arm.gripper(65).":" Try arm.base(30) or arm.gripper(25).";$e(e,"The arm has no joint named “"+r[1]+"”."+s)}return{kind:"move",joint:r[1],expression:ea(r[2],e),line:e}}if(r=n.match(a0),r){const[,s,a]=r;return s==="park"?(a.trim()&&$e(e,"Park uses no number. Write rover.park()."),{kind:"rover",action:s,line:e}):(["turn","drive"].includes(s)||$e(e,"Choose rover.turn(degrees), rover.drive(cm), or rover.park()."),{kind:"rover",action:s,expression:ea(a,e),line:e})}if(n.startsWith("rover.")&&$e(e,"Write rover.drive(10), rover.turn(15), or rover.park()."),n.startsWith("for "))return r=n.match(i0),r||$e(e,"Write the loop header like for pulse in range(3): with a colon at the end."),Qc(r[1],e),{kind:"loop",name:r[1],expression:ea(r[2],e),body:[],line:e};if(r=n.match(Yd),r)return Qc(r[1],e),r[2]||$e(e,"Put a number or calculation after the equals sign."),{kind:"assign",name:r[1],expression:ea(r[2],e),line:e};n.startsWith("arm.")&&$e(e,"Use a joint name and parentheses, like arm.base(30)."),$e(e,"Use an arm move, a variable, a for loop with range(), or a grip check with if arm.holding():.")}function f0(n,e){(typeof n!="string"||n.length>sn.source)&&$e(1,"Keep your program under "+sn.source+" characters.");const t=n.replace(/\r\n?/g,`
`).split(`
`);t.length>sn.lines&&$e(sn.lines+1,"Keep your program to "+sn.lines+" lines. A loop can repeat moves.");const i=[];t.forEach((a,o)=>{const l=o+1;a.length>sn.lineWidth&&$e(l,"Use a shorter line. Each arm move can have a line of its own.");const c=a.split("#",1)[0].trimEnd();c.trim()&&(c.includes("	")&&$e(l,"Use spaces for the indent. Four spaces work well inside a loop."),i.push({line:l,indent:c.length-c.trimStart().length,text:c.trimStart()}))});let r=0;function s(a,o){const l=[];for(;r<i.length&&i[r].indent>=a;){const{text:c,line:h,indent:d}=i[r++];d!==a&&$e(h,"Line up this command with the others in the same block.");const u=u0(c,h,e);if(e==="skills"&&pl.has(u.name)&&$e(h,"“"+u.name+"” is a command. Give your variable its own name, like angle."),["loop","guard","pair"].includes(u.kind)&&(o>=sn.depth&&$e(h,"Use at most two blocks inside each other."),(!i[r]||i[r].indent<=a)&&$e(h,"Put an arm move on the next line with four spaces in front."),u.body=s(i[r].indent,o+1),u.kind==="pair"&&((u.body.length!==2||u.body.some(f=>f.kind!=="lab"))&&$e(h,"Indent exactly two actions under with together(): one for each arm."),u.body[0].action.arm===u.body[1].action.arm&&$e(u.body[1].line,"These actions use the same arm. Give one to the other arm or put them on separate beats.")),u.kind==="guard")){const f=u.body.find(p=>p.kind!=="move");f&&$e(f.line,"Put joint moves inside this grip check. Set variables and start loops above it.")}l.push(u)}return l}return s(0,0)}function p0(n,e){const t=new Map,i=[];let r=0,s=!1,a=0,o=0,l=0;function c(m){++r>sn.work&&$e(m,"This program does too much at once. Try a smaller loop.")}const h=new Map,d=new Map,u=new Map;function f(m,g,x){return m==="+"?g+x:m==="-"?g-x:g*x}function p(m,g){c(g);let x,y=u;if(m.kind==="number")x=m.value;else{if(m.kind==="name")return t.has(m.name)||$e(g,"Give “"+m.name+"” a value before using it, like "+m.name+" = 30."),t.get(m.name);if(m.kind==="unary"){const b=p(m.child,g);if(m.operator==="+")return b;x=-b.number,y=new Map([...b.changes].map(([T,S])=>[T,-S]))}else{const b=p(m.left,g),T=p(m.right,g);x=f(m.operator,b.number,T.number),y=new Map;for(const S of new Set([...b.changes.keys(),...T.changes.keys()])){const _=b.number+(b.changes.get(S)||0),w=T.number+(T.changes.get(S)||0),C=f(m.operator,_,w)-x;C&&y.set(S,C)}}}return(!Number.isSafeInteger(x)||Math.abs(x)>1e4)&&$e(g,"Use small whole numbers between -10000 and 10000."),{number:x,changes:y}}function v(m,g,x=null){for(const y of m){if(c(y.line),y.kind==="guard"){v(y.body,g,{id:r,line:y.line,sensor:y.sensor});continue}if(y.kind==="lab"||y.kind==="pair"){const S=y.kind==="lab"?[y.action]:y.body.map(_=>_.action);l+=S.length,l>sn.commands&&$e(y.line,"Keep this lab run to "+sn.commands+" arm actions."),i.push({index:i.length,line:y.line,actions:S});continue}if(y.kind==="rover"){s&&$e(y.line,"Drive, turn and park first. Put the arm commands after the rover commands.");const S=y.expression?p(y.expression,y.line).number:null;y.action==="drive"?(Math.abs(S)>100&&$e(y.line,"Drive between −100 and 100 centimeters on one line."),a+=Math.abs(S)):y.action==="turn"&&(Math.abs(S)>180&&$e(y.line,"Turn between −180° and 180° on one line."),o+=Math.abs(S)),(a>300||o>540)&&$e(y.line,"Shorten this trip to 300 cm of driving and 540° of turning per run."),i.length>=sn.commands&&$e(y.line,"Use up to "+sn.commands+" moves in one run."),i.push({index:i.length,line:y.line,rover:y.action,value:S});continue}const{number:b,changes:T}=y.expression?p(y.expression,y.line):{changes:u};if(y.kind==="assign"){const S=y.name+"#"+r;h.set(S,b),t.set(y.name,{number:b,changes:new Map(T).set(S,1)})}else if(y.kind==="loop"){(b<0||b>sn.loops)&&$e(y.line,"Choose a repeat count from 0 to "+sn.loops+".");for(let S=0;S<b;S++){const _="@"+y.line+"#"+r+"#"+S;d.set(_,y.line),t.set(y.name,{number:S,changes:new Map([[_,1]])}),v(y.body,[...g,{line:y.line,iteration:S,count:b}])}}else{if(s=!0,y.kind==="skill"){const A=pl.get(y.action);A&&(b<A[0]||b>A[1])&&(y.action==="wait"&&$e(y.line,"Wait for 1, 2 or 3 seconds."),$e(y.line,"Choose an angle from "+A[0]+"° to "+A[1]+"° for "+y.action+"()."))}else{const A=hd.get(y.joint);(b<A.min||b>A.max)&&$e(y.line,"The "+y.joint+" can move from "+A.min+"° to "+A.max+"°. Try a number in that range.")}i.length>=sn.commands&&$e(y.line,"Fit this run into "+sn.commands+" moves. Try fewer repeats.");const S=[...T.keys()],_=S.filter(A=>h.has(A)),w=[...new Set(S.filter(A=>d.has(A)).map(A=>d.get(A)))],C=y.kind==="skill"?{kind:y.action}:{joint:y.joint};y.expression&&(C.value=b),i.push({index:i.length,line:y.line,...C,variables:[...new Set(_.map(A=>A.split("#")[0]))],bindings:_.map(A=>({key:A,value:h.get(A)})),loops:[...g],loopIndexes:w,guard:x})}}}return v(n,[]),!i.length&&e==="skills"&&$e(1,"Add a command to run. Try home()."),i.length||$e(1,e==="medical"?"Add a lab move to try, like left.move(PICKUP).":"Add an arm move to try, like arm.base(30)."),{commands:i}}function Ip(n,e){return e==="suturing"?{commands:Pp(n)}:p0(f0(n,e),e)}function m0(n,e,t){if(!n.guard)return!0;const{guard:i}=n,r=e.at(-1);if(r?.id===i.id)return r.value;const s=t()===!0;return e.push({...i,value:s}),s}function g0(n,e){if(!hd.has(n)||!Number.isFinite(e))throw new TypeError("Unknown joint or angle.");return"arm."+n+"("+Math.round(e)+")"}const Np={turn:0,shoulder:0,elbow:0,wrist:0,gripper:15},EE={turn:0,shoulder:-20,elbow:25,wrist:-15,gripper:0};function TE(n){return Ip(n,"skills").commands}const Si=["home()","Return all joints to their home angles."],Ql=["open_gripper()","Spread the fingers to release a crate."],ec=["close_gripper()","Bring the fingers together to grip a crate."],tc=["wait(1)","Hold the current pose for one second. Try 1, 2 or 3."],nc=["turn(-20)","Face the intake at −20°. Center is 0° and storage is 20°."],v0=["bin_angle = 20","Save the storage angle under a name."],_0=["turn(bin_angle)","Turn to the angle stored in bin_angle."],x0=`turn(-20)
wait(1)
turn(0)
wait(1)
turn(20)
wait(1)`,Up=[{id:"skills-home",title:"Home pose",concept:"Function calls",brief:"Welcome to the toy factory! Your OpenArm robot is halfway through a move. Send it home before the first delivery arrives.",tutorial:"A function is a named action. The parentheses in home() tell Python to run it. This action needs nothing inside them.",objective:"Add Home under Start, then run the program.",goals:["Send the arm to its home pose."],hints:["Find Home in the block tray. Tap it to put it under Start.","Look at the Python. One Home block writes one line of code.","Run home() and watch the bent arm return to its starting pose."],blocks:["home"],starter:"",reference:[Si],success:"The arm is home. You ran your first Python function."},{id:"skills-shoulder",title:"Shoulder lift",concept:"Arguments",brief:"The packing line is warming up. Test the shoulder, the joint that raises the whole arm.",tutorial:"The number inside shoulder(15) is an argument. It tells the shoulder which angle to reach, in degrees.",objective:"Set the shoulder to 30° and leave it there.",goals:["Lift the shoulder to 30°."],hints:["Add a Shoulder block and watch which number appears in Python.","Tap the number in the block under Start to edit the angle.","Run shoulder(30). A Home block after the lift would lower it again."],blocks:["shoulder","home"],starter:"",reference:[["shoulder(15)","Set the shoulder angle between −25° and 35°."],Si],success:"The shoulder lifted to 30°. Changing one argument changed the pose."},{id:"skills-elbow",title:"Bend the elbow",concept:"Joint angles",brief:"Now test the hinge in the middle of the arm. Fold the forearm farther while the shoulder stays level.",tutorial:"Each joint has its own function. An angle is a target. Running elbow(15) twice still leaves the elbow at 15°.",objective:"Change the elbow target to 30° and keep the shoulder at 0°.",goals:["Bend the elbow to 30°.","Keep the shoulder at 0°."],hints:["Run the starter and find the joint that bends.","Edit the number in the Elbow block. Adding another copy would repeat the same target.","Try elbow(30) on its own."],blocks:["elbow","shoulder","home"],starter:"elbow(15)",blockStarter:[{kind:"elbow",value:15}],reference:[["elbow(15)","Set the elbow angle between −30° and 45°."],["shoulder(0)","Level the shoulder."],Si],success:"The elbow bent to 30° while the shoulder stayed level."},{id:"skills-gripper",title:"Gripper motion",concept:"Sequence",brief:"Check the two fingers before they handle any toys. Open them wide, then close them together.",tutorial:"Python reads one line at a time, from top to bottom. The order of the blocks sets the order of the actions.",objective:"Open the gripper and finish with it closed.",goals:["Open the gripper.","Close it after opening it."],hints:["The first block is in place. Run it to see the fingers spread.","Which action belongs below Open gripper?","Run open_gripper() and then close_gripper() on the next line."],blocks:["open_gripper","close_gripper","home"],starter:"open_gripper()",blockStarter:[{kind:"open_gripper"}],reference:[Ql,ec,Si],success:"The fingers opened, then closed. Your sequence sets the order."},{id:"skills-timed",title:"Timed moves",concept:"Pauses",brief:"The line inspector needs a second to check the raised arm. Give them time to look before the arm comes down.",tutorial:"wait(1) pauses the program for one second. The arm keeps its current pose until the next line runs.",objective:"Lift to 30°, pause there for one second, then go home.",goals:["Raise the shoulder to 30°.","Wait one second while raised.","Finish at home."],hints:["Run the two blocks. When should the inspector get a closer look?","Drag Wait into the gap between Shoulder and Home.","Look for shoulder(30), wait(1) and home() on three lines in that order."],blocks:["shoulder","wait","home"],starter:`shoulder(30)
home()`,blockStarter:[{kind:"shoulder",value:30},{kind:"home"}],reference:[["shoulder(30)","Raise the arm."],tc,Si],success:"The inspector got a full second to check the lift before the arm went home."},{id:"skills-wave",title:"Repeat a wave",concept:"Repetition",brief:"Give the factory crew three waves to signal that the station is ready. Each wave needs a wrist tilt in both directions.",tutorial:"Repeat makes a loop. In Python, range(3) makes the loop run three times. Indented lines belong to the loop.",objective:"Repeat two wrist targets, 15° then −15°, three times.",goals:["Repeat wrist angles of 15° then −15°.","Run exactly three full waves."],hints:["Watch the starter. Repeating the same angle leaves the wrist in one place.","Place a second Wrist block inside Repeat, just below the first.","Set the second angle to -15. Both wrist lines should have the same indent."],blocks:["repeat","wrist","home"],starter:`for i in range(3):
    wrist(15)`,blockStarter:[{kind:"repeat",value:3,body:[{kind:"wrist",value:15}]}],reference:[["for i in range(3):","Repeat the indented lines three times."],["    wrist(15)","Tilt the wrist between −35° and 35°."],["    wrist(-15)","A minus sign tilts it the other way."],Si],success:"Three waves from two wrist commands. The loop repeated both moves."},{id:"skills-inspect",title:"Inspect the line",concept:"Editing angles",brief:"Time to type in Python. The inspection program visits the intake twice and misses storage. Repair the last turn.",tutorial:"Edit the argument in turn() directly. A negative angle faces left, zero faces center and a positive angle faces right.",objective:"Pause at −20°, 0° and 20°, in that order.",goals:["Pause at the left intake.","Pause at the center.","Pause at storage on the right."],hints:["Run the program and watch where each wait happens.","Compare the first and last turn. A single sign changes the direction.","Change the last turn to turn(20). Keep wait(1) after it."],starter:`turn(-20)
wait(1)
turn(0)
wait(1)
turn(-20)
wait(1)`,reference:[nc,["turn(0)","Use a turn angle from −30° to 30°."],tc],success:"All three stations checked. One edit sent the final turn to the other side."},{id:"skills-place",title:"Pick and place",concept:"Variables",crates:1,brief:"The first crate of toys has arrived at the left intake. Give the storage angle a name and carry the crate across.",tutorial:"A variable gives a value a name. Python reads bin_angle = 20 as “save 20 in bin_angle”. Use that name inside turn().",objective:"Grip at −20°, turn to a saved 20° angle, release and go home.",goals:["Grip the crate at −20°.","Use a variable to deliver at 20°.","Return home after delivery."],hints:["Run the starter. The fingers should be holding the crate at the intake.","The first line saves the number you need. Put bin_angle between the parentheses of turn().","Add turn(bin_angle), open_gripper() and home() on separate lines."],starter:`bin_angle = 20
turn(-20)
close_gripper()
# Carry the crate to storage.`,reference:[v0,nc,ec,_0,Ql,Si],success:"One crate in storage. Python used the angle you saved to find the bin."},{id:"skills-relay",title:"Two-crate relay",concept:"Counted loops",crates:2,brief:"Two toy crates are waiting at the intake. Turn one delivery into a loop so the robot handles both.",tutorial:"With range(2), the loop counter i takes the values 0 and 1. Indent each repeated line by four spaces. After the loop, start at the left edge again.",objective:"Repeat the full delivery twice in one loop, then go home.",goals:["Deliver the first crate.","Use one loop for both trips.","Go home after the loop."],hints:["Run the starter. How many times does it travel from intake to storage?","Add the loop header from the guide. Indent the four lines from turn(-20) to open_gripper().","Leave home() at the left edge so it runs once after both trips."],starter:`turn(-20)
close_gripper()
turn(20)
open_gripper()
home()`,reference:[["for i in range(2):","Run the indented lines twice."],["    turn(-20)","Start each trip at the intake."],["    close_gripper()","Pick up the next crate."],["    turn(20)","Carry it to storage."],["    open_gripper()","Release the crate."],Si],success:"Both crates arrived. One loop handled two trips before the arm went home."},{id:"skills-factory",title:"Mini factory",concept:"Debugging",crates:1,brief:"The last crate holds a fragile toy. Two mistakes slipped into the delivery code. Check the whole line, then let the crate settle at storage before opening the fingers.",tutorial:"Debugging means finding and fixing mistakes. A program can run and still do the wrong thing. Check where the arm is and what it holds at each pause.",objective:"Inspect all three stops, deliver gently at 20° and finish home.",goals:["Inspect left, center and right.","Pick up at −20° and pause at 20° before release.","Deliver the crate and go home."],hints:["Watch the three inspection stops. Then follow the two turns in the delivery.","The first delivery turn finds the crate. Change the second turn to reach storage on the right.","After close_gripper(), use turn(20), wait(1), open_gripper() and home() in that order."],starter:x0+`

# Deliver the fragile toy.
turn(-20)
close_gripper()
turn(-20)
open_gripper()
wait(1)
home()`,reference:[nc,tc,ec,["turn(20)","Face storage with the crate."],Ql,Si],success:"Inspection complete. You fixed the destination and gave the fragile crate time to settle before release."}].map(({crates:n=0,...e},t)=>({...e,mode:"python",scene:{setting:"skills",chapter:t+1,crates:n}})),b0={id:"skills",title:"Python Skills",summary:"Start with blocks, read the Python they write and program an OpenArm to deliver toy crates.",intro:"It’s your first shift at the toy factory. Get the robot ready, inspect the line and carry crates from intake to storage. Start with blocks and switch to typing Python.",endingTitle:"Ready for the next shift",ending:"You started with home() and finished with a factory routine. You can now give the arm a target, repeat deliveries and fix mistakes in Python.",missions:Up};function Jd(n,e,t){return n.length===e*t&&n[0].loops.some(i=>i.count===e&&n.every((r,s)=>r.loops.some(a=>a.line===i.line&&a.iteration===Math.floor(s/t))))}function jd(n){const e=[-20,0,20];let t=0;for(const i of n)if(i.kind==="wait"&&i.pose.turn===e[t]&&t++,t===e.length)break;return t}function y0(n){const e=[];let t,i;for(const[r,s]of n.entries()){const a=n[r-1]?.cargo;s.kind==="turn"&&(t=s,i&&n[r-1].pose.turn!==s.pose.turn&&(i.destination=s)),s.kind==="close_gripper"&&s.cargo?.held&&!a?.held&&(i={intake:t,pickup:s,start:r},e.push(i)),i&&(s.kind==="open_gripper"&&s.cargo?.delivered>a?.delivered?(i.release=s,i=null):i.pause=s.kind==="wait"&&s.pose.turn===20&&s.cargo?.held)}return e}function M0(n,{trace:e,pose:t,cargo:i}){const r=e.at(-1)?.kind==="home"&&Object.entries(Np).every(([h,d])=>t[h]===d),s=(h,d)=>e.findIndex(u=>u.kind===h&&u.pose[h]===d);switch(n){case"skills-home":return[[r,"Finish with home() to reset every joint."]];case"skills-shoulder":return[[s("shoulder",30)>=0&&t.shoulder===30,"Set the shoulder to 30° and leave the arm raised."]];case"skills-elbow":return[[s("elbow",30)>=0&&t.elbow===30,"Change the elbow target to 30°."],[e.every(h=>h.pose.shoulder===0),"Use the elbow alone. Remove the shoulder move."]];case"skills-gripper":{const h=e.findIndex(d=>d.kind==="open_gripper"&&d.pose.gripper===30);return[[h>=0,"Start by opening the fingers wide."],[h>=0&&e.slice(h+1).some(d=>d.kind==="close_gripper")&&t.gripper===0,"Close the gripper on the line below open_gripper()."]]}case"skills-timed":{const h=s("shoulder",30),d=e.some((u,f)=>f>h&&u.kind==="wait"&&u.value===1&&u.pose.shoulder===30);return[[h>=0,"Raise the shoulder to 30° before the pause."],[d,"Wait for 1 second between the lift and the return home."],[r,"Go home at the end so the arm comes back down."]]}case"skills-wave":{const h=e.filter(u=>u.kind==="wrist");return[[h[0]?.pose.wrist===15&&h[1]?.pose.wrist===-15&&h[0].loops.some(u=>h[1].loops.some(f=>u.line===f.line&&u.iteration===f.iteration)),"Put Wrist 15 and Wrist -15 inside the same Repeat block."],[Jd(h,3,2)&&h.every((u,f)=>u.pose.wrist===(f%2?-15:15)),"Set Repeat to 3 with exactly two wrist moves inside."]]}case"skills-inspect":{const h=jd(e);return[[h>=1,"Use turn(-20) and pause at the left intake."],[h>=2,"After the left pause, turn to 0° and wait."],[h===3,"After the center pause, turn to positive 20° and wait."]]}}const a=i?y0(e):[],[o,l]=a,c=i&&!i.held&&!i.misplaced&&i.remaining===0;if(n==="skills-place")return[[o,"Face the intake at −20° before you call close_gripper()."],[o?.release&&o.destination?.bindings.some(h=>h.value===20),"Save 20 in a variable, turn using its name while holding the crate, then open the gripper."],[c&&i.delivered===1&&r,"After releasing the crate at storage, add home()."]];if(n==="skills-relay"){const h=l?.release&&Jd(a.flatMap(d=>[d.intake,d.pickup,d.destination,d.release]),2,4);return[[o?.release,"Close the fingers at −20°, then open them at 20°."],[h&&c&&i.delivered===2,"Use range(2) and indent both turns and both gripper commands."],[r&&!e.at(-1).loops.length,"Place home() at the left edge below the loop."]]}return[[jd(e.slice(0,o?.start))===3,"Pause at −20°, 0° and 20° before picking up the crate."],[o?.pause,"Grip at −20°. At storage, wait while the fingers still hold the toy."],[o?.release&&c&&i.delivered===1&&r,"Open at 20° and finish with home()."]]}function S0(n,{state:e}={}){const t=Up.find(c=>c.id===n);if(!t)throw new RangeError("Unknown skills mission: "+n);const i=e?.skills,r=i?.trace?.length?M0(n,i):[],s=t.goals.map((c,h)=>({label:c,met:!!r[h]?.[0]})),a=s.findIndex(c=>!c.met),o=i?.status==="complete"&&!i.cargo?.misplaced&&a===-1;let l=t.objective;return o?l=t.success:i?.status==="blocked"?l=i.error:i?.status==="stopped"?l="Stopped. Run from the start to check the whole routine.":i?.cargo?.misplaced?l="The crate missed storage. Keep the gripper closed until the arm faces 20°.":r[a]&&(l=r[a][1]),{passed:o,criteria:s,message:l}}const w0={bench:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',map:'<circle cx="5" cy="6" r="2.4"/><circle cx="19" cy="18" r="2.4"/><path d="M8 6h6a4 4 0 0 1 0 8h-3a2 2 0 0 0 0 4h5"/>',guide:'<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1Zm9 1v14"/>',flag:'<path d="M5 21V4c4-3 8 3 14 0v10c-6 3-10-3-14 0"/>',sliders:'<path d="M3 7h6m4 0h8M3 17h11m4 0h3"/><circle cx="11" cy="7" r="2.2"/><circle cx="16" cy="17" r="2.2"/>',code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-15-4 20"/>',orbit:'<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="11" ry="5" transform="rotate(-30 12 12)"/>',cube:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5v10m0-10L3 7"/>',focus:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/><circle cx="12" cy="12" r="3.2"/>',expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',minimize:'<path d="M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6"/>',top:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 13 4-4 4 4"/>',rover:'<path d="M3 15h18l-2-6h-7l-2 3H4ZM15 9V5l4-2"/><circle cx="6" cy="17" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',arm:'<path d="M2 20h10m-7-1 2-6 8-6 3 3m0 0 3-1m-3 1 1 3"/><circle cx="7" cy="13" r="2.3"/><circle cx="15" cy="7" r="2"/>',forward:'<path d="M12 20V4m-6 6 6-6 6 6"/>',reverse:'<path d="M12 4v16m-6-6 6 6 6-6"/>',steerLeft:'<path d="M18 20v-6a6 6 0 0 0-6-6H4m5-5L4 8l5 5"/>',steerRight:'<path d="M6 20v-6a6 6 0 0 1 6-6h8m-5-5 5 5-5 5"/>',park:'<path d="m8 2-6 6v8l6 6h8l6-6V8l-6-6Z"/><path d="M10 17V7h3a3 3 0 1 1 0 6h-3"/>',bulb:'<path d="M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9Zm1 4h4"/>',check:'<path d="m5 12 4 4L19 6"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',chevron:'<path d="m9 5 7 7-7 7"/>',reset:'<path d="M3 5v5h5M4 10a8 8 0 1 1 0 5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',run:'<path d="m7 4 13 8-13 8Z" fill="currentColor" stroke="none"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',save:'<path d="M4 4h13l3 3v13H4Z"/><path d="M8 4v6h8V4m-9 16v-6h10v6"/>',prompt:'<path d="m4 6 6 6-6 6m9 0h7"/>',minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14m-7-7v14"/>',undo:'<path d="M8 4 3 9l5 5m-4-5h9a7 7 0 0 1 0 14"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.5"/>',alert:'<path d="m12 3 10 17H2Z"/><path d="M12 9v5m0 3v.2"/>'};function je(n,e=18){return'<svg aria-hidden="true" focusable="false" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(w0[n]||"")+"</svg>"}const E0=`<div class="skill-dock" data-skill-dock hidden>
  <div class="skill-example" data-skill-example>
    <h3>${je("code",18)}<span data-code-label>Python</span></h3>
    <div class="skill-lines" data-generated-python aria-label="Python from your blocks"></div>
  </div>
  <div class="skill-tip">
    <h3>${je("bulb",17)}<span data-skill-topic></span></h3>
    <p data-skill-tutorial></p>
  </div>
</div>`,T0=`<div data-block-host hidden></div>
  <div data-block-notice role="status" hidden></div>
  <p data-draft-note hidden>Your Python edits are saved separately from your blocks.</p>`;function A0(n,e,t){const i=S=>n.querySelector(S),r=i("[data-block-host]"),s=i("[data-block-notice]"),a=i("[data-skill-dock]"),o=i("[data-skill-example]"),l=i("[data-generated-python]"),c=i("[data-skill-tutorial]"),h=matchMedia("(max-width: 680px)");let d,u,f=!1,p=!1,v,m,g=!1;function x(){h.matches?r.after(o):a.prepend(o)}h.addEventListener("change",x),x();async function y(S,_){const w=u;f=!0,g=!1,s.hidden=!1,s.textContent="Opening blocks…";try{const{mountBlocks:C}=await Jo(async()=>{const{mountBlocks:L}=await import("./blocks-B4rQy9KW.js");return{mountBlocks:L}},__vite__mapDeps([0,1]),import.meta.url);if(u!==w)return;let A=!0;d=C(r,(L,H,W="")=>{w===u&&e.onBlocks(L,H,W,A)}),d.configure(_,S.blocks),A=!1,p=m.busy,d.setDisabled(p),d.resize()}catch(C){if(u!==w)return;g=!0,console.error("Could not load the block editor.",C)}finally{u===w&&(f=!1,b())}}function b(){const S=g?"Blocks could not open. Choose Python to continue, or reload to retry.":f?"Opening blocks…":m.blockError;s.hidden=!S||m.mode!=="blocks",s.textContent=S||""}function T(S,_){const w=S.busy&&!m?.busy;m=S;const C=S.seriesId==="skills",A=C&&S.mode==="blocks";if(n.toggleAttribute("data-block-mode",A),a.hidden=!C,r.hidden=!A,o.hidden=!A,i(".editor-wrap").hidden=A,i("[data-mode=blocks]").hidden=!_.blocks,i("[data-draft-note]").hidden=!_.blocks||A||!S.hasDraft||S.blockSource===S.code,i("[data-mode=sliders]").hidden=C,C&&(i(".segmented").hidden=!_.blocks),u!==S.blockRevision&&(u=S.blockRevision,d?.dispose(),d=null,r.replaceChildren(),f=g=p=!1,v=null),b(),!C)return;w&&matchMedia("(max-width: 960px)").matches&&i(".stage").getBoundingClientRect().top<0&&i(".stage").scrollIntoView({block:"start",behavior:"instant"}),i("[data-skill-topic]").textContent=_.concept,c.textContent=_.tutorial;const L=S.skills?.cargo,H=i("[data-skill-readout]"),W=S.skills?.pose;if(L)H.textContent=L.misplaced?"Crate off target":L.held?"Holding crate":"Delivered  "+L.delivered+" / "+_.scene.crates;else if(W){const P=["turn","shoulder","elbow","gripper","shoulder","wrist","turn"][S.missionIndex],V=W[P];if(S.missionIndex===0){const Z=Object.entries(Np).every(([X,ge])=>W[X]===ge);H.textContent=Z?"Home pose":S.skills.trace.length?"Away from home":"Starting pose"}else P==="gripper"?H.textContent=V===0?"Gripper closed":V===30?"Gripper open":"Gripper half open":H.textContent=P[0].toUpperCase()+P.slice(1)+"  "+V+"°"}else H.textContent="";if(A){!d&&!f&&!g&&y(S,_),d&&!f&&p!==S.busy&&(p=S.busy,d.setDisabled(p));const P=S.blockSource||(S.missionIndex===0?"# Tap Home to see its Python":"# Add a block to see its Python"),V=P+"/"+S.activeLine;if(V!==v){v=V,l.innerHTML=t(P);const Z=l.children[S.activeLine-1];Z?(Z.dataset.current="true",l.scrollTop=Math.max(0,Z.offsetTop-l.offsetTop-l.clientHeight/2)):l.scrollTop=0}}}return{update:T,resize(){r.hidden||d?.resize()}}}const Pr="#ffbe48",Xn="#fff5d8",Dp="#16374f",Qd="#ff7653",ta="#239eaa",eu='<path d="M24 57q6-6 12 0t12 0 12 0 12 0M31 64q5-4 10 0t10 0 10 0" stroke="'+Xn+'" stroke-width="3"/>';function Ji(n,e,t){return{shape:n,color:e,art:t}}const R0={"reef-power":Ji("shield","#88deda",'<path d="M31 45h32l-3 10H34Z" fill="'+Pr+'"/><rect x="36" y="33" width="22" height="12" rx="3" fill="'+Xn+'"/><path d="M47 32V21m-6 5q-6-5 0-11m12 11q6-5 0-11"/><circle cx="47" cy="21" r="3" fill="'+Qd+'"/>'+eu),"reef-plume":Ji("seal","#81cbd7",'<g transform="rotate(22 47 44)"><path d="M36 25h20v33a10 10 0 0 1-20 0Z" fill="'+Xn+'"/><path d="M37 44q5-5 10 0t8 0v14a9 9 0 0 1-18 0Z" fill="'+Pr+'"/><rect x="32" y="20" width="28" height="9" rx="2" fill="'+ta+'"/><path d="M50 35h5m-6 18h6m-5 6h5"/><circle cx="42" cy="49" r="1" fill="'+Dp+'"/></g><path d="M29 28q-11 14-1 14t1-14Z" fill="'+Xn+'"/>'),"reef-net":Ji("octagon","#f9ae85",'<path d="M26 28h43l-7 26q-15 20-29 0Z" fill="'+Xn+'"/><path d="m28 36 33 20M34 27l31 19M51 28l15 9M31 47l20 15M67 37 36 56M60 28 30 46M44 28 29 37M63 48 43 62" stroke-width="1.8"/><path d="M23 26h49" stroke-width="5"/>'+[27,40,53,66].map(n=>'<circle cx="'+n+'" cy="26" r="4.8" fill="'+Pr+'"/>').join("")),"reef-light":Ji("pennant","#ffe192",'<circle cx="47" cy="31" r="9" fill="'+Qd+'"/><path d="M47 17v-2m0 31v-2M30 31h4m26 0h4m-27-9-3-3m23 21 3 3m-3-21 3-3M37 40l-3 3"/><path d="M23 53q11-13 24-1t24 0v9L47 73 23 61Z" fill="'+ta+'"/>'+eu),"reef-filter":Ji("orbit","#bbdfb3",'<path d="M25 28h45l-5 9-13 13v12l-11 5V50L28 37Z" fill="'+Xn+'"/><path d="M33 36h27M41 43h13" stroke="'+ta+'" stroke-width="4"/><rect x="22" y="23" width="50" height="8" rx="3" fill="'+Pr+'"/><path d="M62 49q-12 15 0 15t0-15Z" fill="'+ta+'"/>'),"reef-sort":Ji("seal","#86dcd1",'<path d="M24 45h21l-3 19H27Zm26 0h21l-3 19H53Z" fill="'+Xn+'"/><path d="M23 45h23v5H23Zm26 0h23v5H49Z" fill="'+Pr+'"/><path d="M47 22v8H34v10m13-10h13v10m-31-5 5 5 5-5m16 0 5 5 5-5"/><path d="M29 57h9m18 0h9m-4-4v8"/>'),"reef-sound":Ji("shield","#93c1e9",'<rect x="40" y="24" width="14" height="30" rx="7" fill="'+Xn+'"/><path d="M34 37a13 13 0 0 0 26 0M47 50v11m-9 1h18"/><path d="M40 37h14v6H40Z" fill="'+Pr+'"/><path d="M33 33q-4-6 1-11m26 0q5 5 1 11M27 37q-7-10 0-18m40 0q7 8 0 18" stroke="'+Xn+'" stroke-width="3"/>'),"reef-return":Ji("octagon","#ffab82",'<path d="m34 32 3-10h20l3 10" stroke-width="5"/><rect x="22" y="31" width="50" height="31" rx="5" fill="'+Pr+'"/><path d="M23 41h48"/><path d="M29 31h5v31h-5zm31 0h5v31h-5z" fill="'+Xn+'"/><circle cx="47" cy="47" r="12" fill="'+ta+'"/><path d="m41 47 5 5 8-10" stroke="'+Xn+'" stroke-width="3.5"/>')};function na(n,e,t){return'<g fill="#fff0b7" transform="translate('+n+" "+e+") scale("+t+')"><path d="M0 0q-11-11-24 0Q-11 12 0 0m-23 0-9-7v14Z"/><circle cx="-6" cy="-1" r="1.2" fill="'+Dp+'"/></g>'}function is(n,e,t,i){return'<g transform="translate('+n+" "+e+") scale("+t+')" fill="none" stroke="'+i+'" stroke-linecap="round"><path d="M0 0v-48m0 35q-22-2-24-26m24 17q28-6 24-31" stroke-width="8"/><path d="M0-35q-16-5-14-23m14 14q10-5 10-17m8 30q20-8 17-21m-55 26q-18-7-17-22m5 12-10-2" stroke-width="4"/></g>'}function C0(n=!1){return'<svg class="reef-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="380" height="150" fill="#148596"/><path d="M0 0h380v18q-83-14-182-2T0 15Z" fill="#49bdba"/><path d="M0 0h380v4q-91-4-176 3T0 4Z" fill="#a7efd7"/><path d="M105 0h24L37 122H0ZM152 0h63l-95 138H55ZM258 0h21l-77 120h-27Z" fill="#9ce7d8" opacity=".23"/><path d="M0 70q48-5 92 26Q240 126 283 84q42-25 97-20v86H0Z" fill="#106579"/>'+is(57,111,.85,"#284f74")+is(301,122,1.05,"#166476")+'<path d="M0 103q83-5 163 11t217-22v58H0Z" fill="#eab979"/><path d="M0 123q109-22 168-2t212-10v39H0Z" fill="#ffdda3"/>'+na(131,37,.8)+na(105,48,.61)+na(89,30,.55)+na(268,83,.58)+na(289,70,.7)+'<g fill="none" stroke="#a4eee0" stroke-width="1.6"><circle cx="235" cy="27" r="3"/><circle cx="244" cy="17" r="5"/><circle cx="241" cy="35" r="1.5"/><circle cx="141" cy="78" r="4"/></g><g stroke="#17374e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M198 42Q176 20 207 0" fill="none"/><path d="M164 56h-21l-6 4v17l6 4h21m-13-21v18" fill="#4b7683"/><path d="M154 62q7-23 36-23h29q21 0 23 20v6q-2 24-22 24h-46q-20-3-20-27Z" fill="#ffbd4e"/><rect x="172" y="32" width="27" height="12" rx="5" fill="#f48250"/><path d="M161 73h66m-65 8h58" stroke="#c96537" stroke-width="4"/><circle cx="216" cy="62" r="23" fill="#eaf3da"/><circle cx="216" cy="62" r="17" fill="#154e68"/><path d="M206 58q2-8 11-7" stroke="#9eeadd" stroke-width="4" fill="none"/><path d="M179 86v8l-22 12-10-5-8 5m30-6-4 11 5 5m48-29 4 10 16 6 11-5 7 7m-22-4 1 9-6 5" stroke-width="5" fill="none"/><circle cx="177" cy="62" r="5" fill="'+(n?"#8fff9f":"#ff6d3c")+'"/><path d="M170 122h58l-3 13h-52Z" fill="#417684"/><rect x="187" y="109" width="25" height="15" rx="3" fill="'+(n?"#98ed8c":"#ffe181")+'"/></g>'+(n?'<path d="m193 116 5 4 8-8" fill="none" stroke="#154356" stroke-width="3"/>':"")+is(51,145,1.52,"#fa734c")+is(91,158,.89,"#fc9a59")+is(339,155,1.45,"#8666ab")+is(291,159,.75,"#e24f47")+'<path d="M0 123q62-4 110 27H0Zm380-5q-60 3-119 32h119Z" fill="#214c61"/></svg>'}const rr="#5cb7aa",Ur="#ec916e",li="#fff6d8",P0="#253e48",bs='<path d="m-8-4 8-4 8 4-8 5Z" fill="#ffdf81"/><path d="m-8-4 8 5v9l-8-5Z" fill="#e4a845"/><path d="m0 1 8-5v9l-8 5Z" fill="#c8873e"/>';function ws(n){return`<path d="M-3 2h24l-2-6H0Z" fill="${li}"/><path d="m5-3 2-14-4-12 5-4 9 16-2 14Z" fill="${n}"/>
    <path d="m6-31 15-9 6 3-17 12Z" fill="${n}"/><path d="m21-40 7 3 6 5-3 3-6-5-4 1Z" fill="${li}"/>
    <path d="m31-33 5 2-1 4m-6-4 2 4 3 1" fill="none"/><circle cx="8" cy="-29" r="3.5" fill="${li}"/><circle cx="11" cy="-15" r="3" fill="${li}"/>`}const tu='<path d="M20 66h54" fill="none" stroke="#668b83" stroke-dasharray="2 4" stroke-width="2"/>',L0={"med-left":{shape:"pennant",color:"#b4dbba",art:`<g transform="translate(23 63)">${ws(rr)}</g><g transform="translate(65 52) scale(.73)">${bs}</g>${tu}`},"med-right":{shape:"shield",color:"#f2c3a7",art:`<g transform="translate(73 63) scale(-1 1)">${ws(Ur)}</g><path d="m20 51 7 4 9-4v7l-9 5-7-4Z" fill="${li}"/>${tu}`},"med-together":{shape:"orbit",color:"#a9d5c8",art:`<circle cx="47" cy="41" r="15" fill="${li}"/><path d="M47 31v10l7 4M42 20h10" fill="none" stroke-width="3"/><g transform="translate(18 65) scale(.53)">${ws(rr)}</g><g transform="translate(76 65) scale(-.53 .53)">${ws(Ur)}</g>`},"med-cradle":{shape:"octagon",color:"#c0d4b1",art:`<path d="m21 49 26-13 26 13-26 14Z" fill="${li}"/><path d="m21 49 26 14 26-14v7L47 71 21 57Z" fill="${rr}"/><g transform="translate(47 38) scale(1.3)">${bs}</g><path d="M26 33v9m-4-4 4 4 4-4m35-10v9m-4-4 4 4 4-4" fill="none"/>`},"med-relay":{shape:"seal",color:"#f0c78e",art:`<path d="m18 35 11 2 11 11-4 5-9-7-9 1Z" fill="${rr}"/><path d="m76 42-9-1-14 11 4 6 10-7 9 1Z" fill="${Ur}"/><g transform="translate(47 40)">${bs}</g><path d="M25 57q15 17 38 4l-6-2m6 2-1 6" fill="none"/>`},"med-clearance":{shape:"shield",color:"#accecb",art:`<path d="m20 58 13-22 7 4-11 24Z" fill="${rr}"/><path d="m74 58-13-22-7 4 11 24Z" fill="${Ur}"/><path d="M34 28h26m-21-5-5 5 5 5m16-10 5 5-5 5" fill="none"/><path d="m39 56 6 5 10-13" fill="none" stroke="${P0}" stroke-width="4"/>`},"med-dispatch":{shape:"octagon",color:"#b9d8b5",art:`<path d="m17 51 21-10 22 10-22 12Z" fill="${li}"/><path d="m17 51 21 12 22-12v7L38 70 17 59Z" fill="${rr}"/><g transform="translate(38 42)">${bs}</g><path d="M60 48V22l14 4-4 5 4 5-14-4" fill="${Ur}"/>`},"med-finale":{shape:"pennant",color:"#efca8a",art:`<path d="M26 30h40v28H26Z" fill="${li}"/><path d="m22 30 24-12 25 12Z" fill="${rr}"/><path d="M22 57h48v6H22Z" fill="${Ur}"/><path d="M29 64v4m34-4v4" fill="none"/><g transform="translate(46 44) scale(.76)">${bs}</g><path d="m17 32 2-5m52-9 3-4m0 8 5-1" fill="none"/>`}};function k0(n=!1){return`<svg class="medical-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="380" height="150" fill="#b4d9d2"/><path d="M0 75V57h14V39h16v21h11V45h11v-8h9v22h14v-9h13v12h11V30l8-7 10 8v23h8V38h18v20h18v-9h13v15h22V42h17v11h14V32h13v24h17v-9h15v14h28V41h12v11h20v-8h14v18h37v18Z" fill="#80b3ab"/>
    <path d="M0 75q51-21 100-10t98 6q76-23 182-4v26H0Z" fill="#67a395"/><path d="M0 86q70-19 144-8t139-5q42-8 97-3" fill="none" stroke="#d1dfbe" stroke-width="4"/>
    <path d="M0 0h380v7H0Zm51 0h6v80h-6Zm269 0h6v84h-6Z" fill="#568c84"/><path d="M0 93q186-22 380 0v57H0Z" fill="#315d60"/>
    <path d="m38 101 142-23 162 22-123 38Z" fill="#f2e7ce" stroke="#294d52" stroke-width="3"/><path d="m38 101 181 37 123-38v9l-123 37-181-37Z" fill="#a8c3ad" stroke="#294d52" stroke-width="2"/>
    <path d="m98 102 31 5m24 4 22 4m20-3 24-6m20-5 20-5" fill="none" stroke="#a9ae92" stroke-width="2.5" stroke-dasharray="4 3"/>
    <g stroke="#27484e" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">
      <g transform="translate(83 99) scale(1.28)">${ws(rr)}</g><g transform="translate(287 96) scale(-1.22 1.22)">${ws(Ur)}</g>
      <path d="m162 104 18-5 21 4-18 6Z" fill="${li}"/><g transform="translate(${n?"247 99":"183 101"}) scale(.68)">${bs}</g>
      <path d="m226 100 16-4 21 3-15 6Z" fill="none" stroke="#b99a69" stroke-width="1.5"/>
    </g></svg>`}const fn="#fff3d3",sr="#ef936b",ic="#c76651",Pi="#533a55",ia="#a1c5c5",Op=`<path d="M32 56l-6 8m36-8 6 8m-21-4v10" stroke-width="4"/>
  <path d="M32 51H20v-8m42 8h12v-8" stroke-width="3.5"/>
  <path d="M28 42v12c0 10 38 10 38 0V42Z" fill="#f5b859"/>
  <path d="M34 48v9m8-8v10m10-10v10m8-11v9" stroke="#ac6934" stroke-width="1.8"/>
  <ellipse cx="47" cy="42" rx="19" ry="7" fill="${fn}"/>
  <ellipse cx="47" cy="42" rx="10" ry="3.5" fill="${Pi}"/>
  <g fill="${sr}"><rect x="17" y="39" width="6" height="9" rx="2"/><rect x="71" y="39" width="6" height="9" rx="2"/></g>`,I0={"mars-carrier":{shape:"orbit",color:"#efa17f",art:`<circle cx="63" cy="24" r="5" fill="#ffdb8b"/>
      <path d="m18 58 12-10 10 6 11-12 22 13" fill="none" stroke="#a75f57" stroke-width="2"/>
      <path d="m43 34-9 31h25l-9-31Z" fill="${fn}"/><path d="m40 44 12 10-15 6 18 1" fill="none"/>
      <path d="M47 24v11" stroke-width="4"/><circle cx="47" cy="22" r="4" fill="${ia}"/>
      <path d="M38 18q-4 6 1 12m-7-17q-8 11 1 21m22-16q4 6-1 12" fill="none" stroke="${Pi}" stroke-width="3"/>`},"mars-horizon":{shape:"octagon",color:"#b7cbdc",art:`<path d="m17 51 15-10 11 8 13-7 17 7" fill="none" stroke="#798c9f"/>
      <path d="m28 29 11-3 12-7 7 4 10 1 4 26-44 7-5-21Z" fill="${fn}"/>
      <path d="m27 36 39-7 3 18-39 7Z" fill="${Pi}"/><circle cx="47" cy="40" r="10" fill="#ffd087"/>
      <circle cx="47" cy="40" r="6" fill="#7599b7"/><path d="m42 60 9-1 3 7-17 1Z" fill="${sr}"/>
      <path d="M20 63h12m25 0h17" fill="none" stroke-dasharray="2 3"/>`},"mars-seal":{shape:"shield",color:"#efc583",art:`<path d="m31 38 12-10 13 4 7 15-8 13-16 2-11-11Z" fill="${ic}"/>
      <path d="m34 47 9-6 9 9-6 6" fill="none" stroke="#f6bc94"/><path d="M20 24h54v8H24v21l-6-5Z" fill="${fn}"/>
      <path d="M56 30h12v13h-5v14l-6-3V41h-2Z" fill="${ia}"/>
      <path d="M28 25v4m8-4v5m8-5v4m8-4v5m8-5v4" fill="none" stroke-width="1.7"/>
      <path d="M32 65h26m-21-3-5 3 5 3m16-6 5 3-5 3" fill="none" stroke-width="2"/>`},"mars-fan":{shape:"seal",color:"#d9bdd1",art:`<path d="m17 53 11-14 11 7 10-22 10 14 10-4 8 17-28 14Z" fill="${sr}"/>
      <path d="m31 46 12 9m5-26 4 14 8 5" fill="none" stroke="#a46160" stroke-width="2"/>
      <path d="m47 64-19-15m19 15-2-25m2 25 18-18" fill="none" stroke="${fn}" stroke-width="3"/>
      <g fill="#654a68"><circle cx="28" cy="49" r="2.7"/><circle cx="45" cy="39" r="2.7"/><circle cx="65" cy="46" r="2.7"/></g>
      <circle cx="47" cy="64" r="4" fill="${fn}"/><circle cx="30" cy="24" r="4" fill="#ffda86"/>`},"mars-clearance":{shape:"pennant",color:"#e5ad8e",art:`<path d="m16 60 17-15 9 4 11-25 21 36Z" fill="${ic}"/>
      <path d="m53 24 7 31-9-7-9 1Z" fill="#f2b98f"/><path d="M22 43q18-32 43-17" fill="none" stroke="${fn}" stroke-width="4" stroke-dasharray="4 4"/>
      <path d="m62 20 7 9-11-1" fill="${fn}"/><path d="M25 64h42" stroke="${Pi}"/>
      <circle cx="23" cy="43" r="3.5" fill="${ia}"/>`},"mars-lift":{shape:"orbit",color:"#aad0c5",art:`<path d="M20 59q10-8 20-4l14-4 18 6" fill="none" stroke="#729b91"/>
      <path d="M32 27h23l4 8v19l-5 7H33l-6-7V35Z" fill="${fn}"/>
      <path d="M28 38h30v13H28Z" fill="${sr}"/><path d="M30 54h25m-19-30v-6h12v6" fill="none"/>
      <path d="M67 53V32m-6 7 6-7 6 7" fill="none" stroke="${Pi}" stroke-width="3.5"/>
      <path d="M22 65h46" stroke-dasharray="3 4" stroke-width="2"/>`},"mars-interlock":{shape:"octagon",color:"#cbb8db",art:`<path d="M21 22h11v12l-5 7 11 12-6 5-14-15 5-11Z" fill="${sr}"/>
      <path d="M71 22H60v12l5 7-11 12 6 5 14-15-5-11Z" fill="${sr}"/>
      <path d="m34 37 11-7 13 8v16l-13 7-11-8Z" fill="${fn}"/>
      <path d="m38 44 6 5 9-11" fill="none" stroke="#367762" stroke-width="3.7"/>
      <path d="M32 65h29" fill="none" stroke-dasharray="2 4"/>`},"mars-return":{shape:"shield",color:"#edb979",art:`<path d="m21 47 24-12 24 9-3 13-22 7-20-7Z" fill="${ia}"/>
      <path d="m24 47 20 7 23-9m-23 9v9" fill="none"/><path d="M53 37V25l9-3" fill="none" stroke-width="4"/>
      <rect x="54" y="18" width="13" height="9" rx="2" fill="${fn}"/><circle cx="63" cy="22" r="1.8" fill="${Pi}"/>
      <path d="m27 37 12-5 9 4-12 6Z" fill="${fn}"/><path d="m27 37 9 5 12-6v8l-12 5-9-4Z" fill="${sr}"/>
      <g fill="${Pi}" stroke="${fn}" stroke-width="2"><circle cx="27" cy="58" r="5"/><circle cx="41" cy="63" r="5"/><circle cx="59" cy="59" r="5"/></g>
      <path d="m20 28 11-4m-9 9 8-3" fill="none" stroke-width="2"/>`},"mars-openarm-sample":{shape:"seal",color:"#e7af95",art:`<ellipse cx="44" cy="66" rx="23" ry="4" fill="#bd7c70" stroke="none"/>
      <path d="M25 42v18c0 9 36 9 36 0V42Z" fill="${fn}"/>
      <path d="M25 46v8c0 8 36 8 36 0v-8" fill="${sr}"/>
      <ellipse cx="43" cy="42" rx="18" ry="6" fill="${Pi}" stroke="${fn}" stroke-width="3"/>
      <path d="m36 30 4-9 10-2 6 8-5 9-10-1Z" fill="${ic}"/>
      <path d="m40 23 4 4 7-2" stroke="#ffd094" stroke-width="1.8"/>
      <path d="m65 19-8 6 3 7 7-3 4 5-10 6-6-6" fill="${ia}"/>
      <path d="M24 49h-5v9h7" stroke-width="3.3"/><path d="M69 46v12m-5-5 5 5 5-5" stroke-width="2.6"/>`},"mars-openarm-sensor":{shape:"pennant",color:"#a5cecf",art:`<path d="M20 29h11l4-5 5 10 7-17 6 16 5-8 4 4h12" stroke="${Pi}" stroke-width="3.1"/>`+Op}};function N0(n=!1){return`<svg class="relay-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    <rect width="380" height="150" fill="#44314c"/>
    <path d="M-40 80Q96-20 400 28M-10 88Q160-10 407 40" fill="none" stroke="#aa8493" stroke-width=".9" opacity=".6"/>
    <g fill="#f4d7b2"><circle cx="40" cy="28" r="1.3"/><circle cx="137" cy="16" r="1.4"/><circle cx="194" cy="29" r="1.6"/><circle cx="335" cy="20" r="1.5"/><path d="m103 15 1.4 4 4 1.4-4 1.3-1.4 4-1.4-4-4-1.3 4-1.4Z"/></g>
    <circle cx="260" cy="60" r="33" fill="#ffd592"/><path d="M0 94 48 78l32 4 30-21 33 11 25-6 40 20 27-8 36 5 31-23 23 7 55-9v92H0Z" fill="#b57778"/>
    <path d="m0 100 36-12 44 5 31-24 11 8-15 13 40-11 31 15 48-4 30 10 36-13 40 3 48-17v77H0Z" fill="#d98d74"/>
    <path d="M0 128q79-41 151-18t144-5q41-14 85-7v52H0Z" fill="#efab7c"/>
    <path d="M0 140q66-33 123-20m29 13q34 10 57 6m68-21 24-6" stroke="#bc7c65" stroke-width="2" fill="none"/>
    <path d="M0 150q57-29 106-24t94 19" fill="#c77e65"/>
    ${n?`<g transform="translate(171 64)" stroke="#362d3e" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="47" cy="65" rx="28" ry="9" fill="#b77263" stroke="${fn}"/>
      ${Op}
      <circle cx="47" cy="42" r="2.5" fill="#a5ee99" stroke="none"/>
    </g>`:""}
    <g transform="translate(257 82)" stroke="#362d3e" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="m19 35-19 8m34-5-13 6" stroke="#9e6b61" opacity=".8"/>
      <path d="m14 22 25-11 26 8-24 13Z" fill="#fff0d0"/><path d="m14 22 27 10 24-13-4 13-20 10-25-9Z" fill="#82a5a2"/>
      <path d="m48 15-1-17 9-2" fill="none" stroke-width="4"/><rect x="48" y="-9" width="15" height="9" rx="2" fill="#f3dfb6"/><circle cx="58" cy="-5" r="2" fill="#48556a"/>
      <path d="m24 18-9-8 5-7 10 4" fill="none"/><path d="m13 8 10-6-2 8Z" fill="#e3c6b3"/>
      ${n?'<path d="m30 11 8-4 9 3v9l-9 5-8-4Z" fill="#e48c61"/>':""}
      <g fill="#42394a" stroke="#eadac2"><circle cx="21" cy="34" r="5"/><circle cx="38" cy="40" r="5"/><circle cx="56" cy="33" r="5"/></g>
    </g>
  </svg>`}const Bl="#2d3149",qr="#fff3d8",Fp="#dbe3de",Kn="#49366f",dd="#ed9269",ud="#64beb4",Bp="#e1a394",U0="#36535b",Ca=n=>`<path d="M0 4 11 2l8-9-4-5-10 9-7-1Z" fill="${n}"/><path d="m15-12 4-3 5 1 2-4 3 2-2 6-6 1-2 3Z" fill="${qr}"/><circle cx="9" cy="-1" r="2.1" fill="${Bl}" stroke="none"/>`,eh=`<rect x="21" y="19" width="51" height="50" rx="7" fill="${U0}"/><rect x="25" y="23" width="43" height="42" rx="4" fill="${Bp}"/><path d="M46 25q-1 11 0 19t0 19" stroke="#945d59" stroke-width="2"/>`,D0=[30,44,58].map(n=>[34,59].map(e=>`<ellipse cx="${e}" cy="${n}" rx="2.7" ry="2.2" fill="${Bl}" stroke="${qr}" stroke-width="1.1"/>`).join("")).join(""),O0={separate:"M34 30Q46 34 59 30 M34 44Q46 48 59 44 M34 58Q46 62 59 58",continuous:"M34 30Q46 34 59 30Q47 34 34 44Q46 48 59 44Q45 50 34 58Q46 62 59 58",crossed:"M34 30Q45 40 59 44M34 44Q48 39 59 30",shifted:"M34 44Q46 55 59 58M34 58Q46 52 59 44"};function oo(n){return eh+D0+`<path d="${O0[n]}" stroke="${Kn}" stroke-width="2.9" fill="none"/>`}const nu=`<g transform="translate(18 54)">${Ca(dd)}</g><g transform="translate(75 54) scale(-1 1)">${Ca(ud)}</g>`,iu=`<path d="M36 41c2 10 16 13 23 1-8 8-19 6-20-2Z" fill="${Fp}" stroke="${Bl}" stroke-width="1.2"/><path d="M37 41c-7-5-9 3-15 3" fill="none" stroke="${Kn}" stroke-width="1.7"/>`,zp=`<path d="m58 44 8-5m-8 5 8 5" stroke="${Kn}" stroke-width="3"/><circle cx="58" cy="44" r="3.5" fill="${qr}" stroke="${Kn}"/>`,Hp=`<path d="M34 32h24M34 56h24" stroke="${Kn}" stroke-width="1.8" stroke-dasharray="2 4"/>
  <path d="M34 32q-5 12 0 24M58 32v24" stroke="${Kn}" stroke-width="3.5"/>
  <g stroke="${Kn}" fill="${qr}" stroke-width="1.8"><circle cx="34" cy="32" r="2.8"/><circle cx="58" cy="32" r="2.8"/><circle cx="34" cy="56" r="2.8"/><circle cx="58" cy="56" r="2.8"/></g>`+zp,F0={orient:{shape:"shield",color:"#c2b7e2",art:nu+iu},parallel:{shape:"octagon",color:"#a9d8ca",art:`<g transform="translate(19 49)">${Ca(dd)}</g><g transform="translate(40 59)">${Ca(ud)}</g><path d="m23 31 12-10m-5 0h6l-1 6m18 5 10-9m-5 0h6l-1 6" fill="none"/>`},exchange:{shape:"pennant",color:"#efc28e",art:nu+iu+'<path d="M34 27q13-9 26 0m-5 1 6-1-2-5" fill="none"/>'},separate:{shape:"seal",color:"#a2d3d0",art:oo("separate")},continuous:{shape:"pennant",color:"#f3c58b",art:oo("continuous")},debug:{shape:"octagon",color:"#d3b9dc",art:oo("crossed")},challenge:{shape:"shield",color:"#f0ce83",art:oo("shifted")},"suturing-openarm-interrupted":{shape:"octagon",color:"#b7d5e3",art:eh+`<path d="M34 44h24" stroke="${Kn}" stroke-width="3.6"/>
      <circle cx="34" cy="44" r="2.8" fill="${qr}" stroke="${Kn}"/>
      <path d="M31 32h11m-4-4 4 4-4 4m24 20H51m4 4-4-4 4-4" stroke="${qr}"/>`+zp},"suturing-openarm-mattress":{shape:"seal",color:"#e7be95",art:eh+Hp}};function B0(n=!1){return`<svg class="suturing-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="380" height="150" fill="#514561"/>
    <path d="m0 47 380-29M0 83l380-29M0 119l380-29M52 150l328-25M60 0 33 150M141 0l-26 150M222 0l-26 150M303 0l-26 150" fill="none" stroke="#71657d" stroke-width="1.2"/>
    <g stroke="${Bl}" stroke-linejoin="round" stroke-linecap="round">
      <path d="m57 83 43-34 192 7 26 11-2 31-45 31-209-8-10-8Z" fill="#29404b" stroke-width="2.5"/>
      <path d="m56 82 39-30q4-4 13-4l197 7 12 9-44 39-209-9Z" fill="#819798" stroke-width="2"/>
      <path d="m68 82 39-28 86 3-25 31-4 21-94-5Zm112 8 27-32 93 3-39 31-1 21-82-3Z" fill="#ad6d65" stroke-width="1.8"/>
      <path d="m68 81 38-29q3-2 8-2l81 3-25 32-4 6-94-4Zm109 10 28-37 91 3q6 1 6 4l-39 32Z" fill="${Bp}" stroke-width="1.6"/>
      <path d="m170 85 25-32 8 1-25 34" fill="#754e50" stroke-width="1"/>
      ${n?`<g transform="matrix(1.65 .06 -.69 .92 143 26)" fill="none" stroke-width="2">${Hp}</g>`:`
      <path d="M182 56q16 6 32 0" fill="none" stroke="${Kn}" stroke-width="3"/>
      <g fill="#304d59" stroke="#f4cbb2" stroke-width="1.6"><ellipse cx="151" cy="88" rx="5" ry="2.5"/><ellipse cx="207" cy="90" rx="5" ry="2.5"/></g>
      <path d="M94 43c11 6 1 16 12 21 8 4 15-4 27-6" fill="none" stroke="${Kn}" stroke-width="4"/>
      <path d="M131 53c6 9 12 26 22 36 14 16 35 19 52 2 7-7 13-15 15-23-1 12-5 21-12 28-18 18-42 15-58-2-11-12-17-28-22-36Z" fill="${Fp}" stroke="#3d424c" stroke-width="1.8"/>
      <path d="M158 95c17 14 31 13 44 1" fill="none" stroke="#faf5db" stroke-width="1.6"/>
      <path d="M131 57l2 3" stroke="#53565b" stroke-width="1.9"/>`}
      <g stroke-width="2.5">
        <path d="m-8 1 20-9 44 16 30 4 13 15-7 14-23-6-29-12-24-4Z" fill="${dd}"/>
        <circle cx="78" cy="25" r="8" fill="#65565d"/><circle cx="78" cy="25" r="3" fill="#d4aa84" stroke-width="1.5"/>
        <path d="m90 25 13 4 23 18 10 6-2 4-12-6-24-16-10-2Zm-4 11 11 1 25 17 9 7 3-3-12-10-26-18-9-1Z" fill="${qr}"/>
      </g>
      <g transform="translate(280 19) rotate(165) scale(2.5)">${Ca(ud)}</g>
    </g>
  </svg>`}const ml="#1e3349",gn="#fff8df",hi="#45b9b1",mr="#f78f45",Pa="#ffcd5b",Br=`<path d="m-14-7 14-6 14 6-14 7Z" fill="${Pa}"/>
  <path d="M-14-7 0 0v14l-14-7Z" fill="${mr}"/><path d="M0 0 14-7V7L0 14Z" fill="#c9653b"/>
  <path d="m-9-10 14 7v6l4-2v-6l-14-7Z" fill="${gn}" stroke="none"/>`,el=`<path d="M-12-6v10l-5 5v11h4v-9l6-4V-6Zm24 0v10l5 5v11h-4v-9L7 7V-6Z" fill="#506070"/>
  <rect x="-12" y="-9" width="24" height="12" rx="3" fill="${gn}"/>
  <path d="M-5-3H5" stroke="${hi}" stroke-width="4"/>`;function rc(n){return`<path d="M20 65v-5l7-2V47L40 25l7-2 15 13-5 6-12-8-8 17v7l5 2v5Z" fill="${gn}"/>
    <path d="M56 40v6l-5 5m10-15 6 6v5" stroke-width="3"/>
    <path d="M25 59h13" stroke="${hi}" stroke-width="3"/>
    <circle cx="32" cy="50" r="6" fill="${n==="shoulder"?mr:ml}"/>
    <circle cx="44" cy="29" r="6" fill="${n==="elbow"?mr:ml}"/>
    <path d="M32 50h.1M44 29h.1" stroke="${gn}" stroke-width="3"/>`}const z0={"skills-home":{shape:"shield",color:"#ffce69",art:rc()+`<path d="M48 58l8-7 8 7v7H48Z" fill="${hi}"/><path d="M56 61v4" stroke="${gn}"/>`},"skills-shoulder":{shape:"octagon",color:"#a9ddd5",art:rc("shoulder")+'<path d="M18 47q-1-13 10-21m-8 1 8-1v8" stroke-width="3"/>'},"skills-elbow":{shape:"seal",color:"#afcfed",art:rc("elbow")+'<path d="M54 19q17 5 19 22l-5-5m5 5 3-7" stroke-width="3"/>'},"skills-gripper":{shape:"pennant",color:"#fac3a5",art:`<path d="M39 17h16v12H39Z" fill="${gn}"/><g transform="translate(47 32) scale(1.18)">${el}</g>
      <path d="M14 51h9l-4-4m4 4-4 4m61-4h-9l4-4m-4 4 4 4" stroke-width="2.5"/>
      <rect x="39" y="48" width="16" height="15" rx="2" fill="${Pa}"/>`},"skills-timed":{shape:"seal",color:"#9ddedb",art:`<path d="M43 28v-7h8v7m10 3 5-5" stroke-width="4"/><rect x="38" y="17" width="18" height="6" rx="2" fill="${mr}"/>
      <circle cx="47" cy="47" r="21" fill="${gn}"/><path d="M47 31a16 16 0 0 1 14 24l-14-8Z" fill="${Pa}" stroke="none"/>
      <path d="M47 34v13l11 6" stroke-width="3"/><circle cx="47" cy="47" r="2.6" fill="${ml}"/>
      <path d="M18 38h7m-9 9h6m-4 9h7"/>`},"skills-wave":{shape:"orbit",color:"#f9ce7d",art:`<path d="m33 65 3-16 11-6 9 6 4 16Z" fill="${gn}"/><g transform="translate(47 41) rotate(-165) scale(.93)">${el}</g>
      <circle cx="47" cy="48" r="5" fill="${hi}"/>
      <path d="M24 40q0-10 6-17m-9 2q-4 6-4 11m50 8q6-7 6-14m-2 19q6-4 7-10" stroke-width="3"/>`},"skills-inspect":{shape:"shield",color:"#aed4ea",art:`<path d="M19 54h54v8H19Z" fill="${hi}"/><path d="M25 58h.1M34 58h.1M43 58h.1M52 58h.1M61 58h.1" stroke-width="3.3"/>
      <path d="m50 45 14 10" stroke-width="7"/><circle cx="41" cy="36" r="16" fill="${gn}"/>
      <g transform="translate(41 36) scale(.68)">${Br}</g><path d="m60 24 4-5m0 10 6-1"/>`},"skills-place":{shape:"octagon",color:"#acdcd0",art:`<path d="M39 15h16v13H39Z" fill="${gn}"/><g transform="translate(47 31)">${el}</g>
      <g transform="translate(47 51) scale(.85)">${Br}</g><path d="M32 68h30M72 39v16l-5-5m5 5 5-5" stroke-width="3"/>`},"skills-relay":{shape:"seal",color:"#f3c4a2",art:`<g transform="translate(32 46) scale(.91)">${Br}</g><g transform="translate(62 46) scale(.91)">${Br}</g>
      <path d="M26 32q18-20 40-4l-8 1m8-1-3-7m5 38q-18 20-40 4l8-1m-8 1 3 7" stroke-width="3"/>`},"skills-factory":{shape:"pennant",color:"#ffce6d",art:`<path d="M25 52V21h10l2 31Z" fill="${gn}"/><path d="M26 29h9" stroke="${mr}" stroke-width="4"/>
      <path d="M20 58V43l18-11v10l16-10v10l17-10v26Z" fill="${hi}"/>
      <path d="M26 48h6m5 0h6m6 0h6m5 0h6" stroke="${gn}" stroke-width="4"/>
      <g transform="translate(47 61) scale(.8)">${Br}</g><path d="m49 22 5 4 9-9" stroke-width="3"/>`}};function H0(n=!1){return`<svg class="skills-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="380" height="150" fill="#599cac"/>
    <path d="M76 7h222v81H76Z" fill="#ffdfa0"/>
    <path d="M78 8h61L78 78Zm76 0h19l-68 79H86Zm69 0h44l-68 79h-44Z" fill="#ffedbf"/>
    <path d="M82 81V55h15V42h10v13h29V36h10v30h44V44l17 7V39l23 12V34l24 17h38v30Z" fill="#f0be7e"/>
    <path d="M76 0v90M128 0v90M182 0v90M239 0v90M298 0v90M71 41h224" stroke="#4e8893" stroke-width="5"/>
    <path d="M0 0h380v9H0Zm0 81h380v19H0Z" fill="#246178"/>
    <g fill="#255977">
      <path d="M78 0V91H0V0ZM302 0h78v91h-78Z"/>
      <g fill="#d29357"><path d="M2 18h30v21H2zm35 3h23v18H37zM8 55h28v25H8zm39 2h21v23H47zM320 18h26v21h-26zm33 3h27v18h-27zM310 50h30v30h-30zm37 10h29v20h-29z"/>
        <path d="M17 18v8m31-5v6M22 55v9m35-7v8m276-47v8m33-5v6m-41 23v10m37 0v8" fill="none" stroke="#ffe3a4" stroke-width="6"/></g>
      <path d="M0 39h78v6H0zm302 0h78v6h-78zM69 0h9v87h-9zm233 0h9v87h-9z" fill="#4697a8"/>
    </g>
    <path d="M0 91h380v59H0Z" fill="#efbd7e"/><path d="M0 126h380M0 105h380" stroke="#daa067" stroke-width="2"/>
    <path d="m91 96 215 1 45 43H36Z" fill="#25516b" stroke="#153e55" stroke-width="3"/>
    <path d="m78 106 239 1m-258 16h276M107 97l-37 42m65-42-20 42m45-42-10 42m45-42 3 42m37-42 9 42m27-42 23 42" stroke="#477d86" fill="none" stroke-width="1.5"/>
    <g stroke="${ml}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" fill="none">
      <ellipse cx="150" cy="115" rx="37" ry="6" fill="#163b50" stroke="none"/>
      <path d="M117 111v-5l8-4 2-18h22l3 18 8 4v6q-23 7-43-1Z" fill="${gn}"/>
      <path d="m124 102q12 4 27 0" stroke="${hi}" stroke-width="4"/>
      <path d="m125 84 6-18 23-34 14-5 50 13 14 9-2 14-11 3-10-13-42-8-15 25-5 17Z" fill="${gn}"/>
      <path d="M144 66l13-20m18-4 34 7" stroke="#b4c8bd" stroke-width="4"/>
      <path d="M184 36l-2 6m6-5-2 6" stroke="${mr}" stroke-width="3"/>
      <g fill="#334357"><circle cx="137" cy="81" r="13"/><circle cx="163" cy="36" r="11"/><circle cx="222" cy="54" r="9"/></g>
      <circle cx="137" cy="81" r="6" fill="${mr}"/><circle cx="163" cy="36" r="5" fill="${hi}"/>
      <circle cx="222" cy="54" r="3" fill="${gn}"/>
      <g transform="translate(224 73) scale(1.2)">${el}</g>
      <path d="M206 112l20-7 20 7-20 8Zm54 5 19-8 20 8-20 8Z" stroke="#e0ddad" stroke-dasharray="4 4" stroke-width="2"/>
      <g transform="translate(${n?"278 100":"224 93"}) scale(1.16)">${Br}</g>
      <g transform="translate(${n?"309 111":"85 105"})">${Br}</g>
      <path d="M17 92h22v23H17Z" fill="${hi}"/><path d="M14 92 28 76l14 16Z" fill="${mr}"/>
      <path d="m42 116 13-19 12 19Z" fill="${Pa}"/><circle cx="337" cy="98" r="12" fill="${hi}"/>
      <path d="M270 74V51h14v23Z" fill="${gn}"/><circle cx="277" cy="52" r="7" fill="${n?"#a3e99b":Pa}"/>
      <path d="M271 77h12" stroke-width="5"/>
    </g>
  </svg>`}const cr="#1e2c44",$n="#fff5d8",G0={orbit:"M26 8h43l16 18v35L66 80H28L9 61V26Z",shield:"M47 4 80 16Q85 18 85 23L83 52Q81 68 50 84Q47 86 44 84Q13 70 11 53L9 23Q9 18 14 16Z",seal:"M47 4C70 4 88 22 88 45S69 85 47 85 6 67 6 45 24 4 47 4Z",octagon:"M28 6H66L86 26V62L66 82H28L8 62V26Z",pennant:"M13 9H81Q85 9 85 13V60Q85 63 81 65L49 83Q47 85 44 83L13 65Q9 63 9 60V13Q9 9 13 9Z"},ru={...z0,...R0,...I0,...L0,...F0,"first-contact":{shape:"shield",color:"#ff945d",art:`<path d="M19 61q11-7 20-2 12-9 32-4" fill="none" opacity=".4"/>
      <path d="m43 51-8 15h22l-8-15" fill="#ffe39a"/><path d="M31 67h29v4H31z" fill="${cr}"/>
      <path d="M23 37q0 22 23 21 14 0 19-13L27 32q-4-1-4 5Z" fill="${$n}"/>
      <path d="M25 33 65 46q7-13-11-20Z" fill="#496b9d"/><path d="m45 38 9-12" fill="none"/>
      <circle cx="55" cy="24" r="3.4" fill="#ffe66c"/>
      <path d="M62 20q5 4 6 10m-2-16q8 5 10 13" fill="none" stroke="${$n}" stroke-width="3.3"/>
      <path d="m27 20 1.5 4 4 1.2-4 1.5-1.5 4-1.5-4-4-1.5 4-1.2Z" fill="${$n}" stroke="none"/>`},"speak-python":{shape:"octagon",color:"#cee78c",art:`<path d="m20 30 48-8 8 37-50 10Z" fill="#5f82c8"/>
      <path d="m20 25 48-8 8 37-50 10Z" fill="${$n}"/><path d="m25 31 39-7 5 25-39 7Z" fill="#354c6f"/>
      <path d="m32 36 7 3-5 6m10 1 11-2" fill="none" stroke="#c9f3af" stroke-width="3.2"/>
      <path d="m38 65 21-4 3 6-21 4Z" fill="#ffc474"/>
      <path d="m70 13 1-5m3 9 4-3" fill="none" stroke-width="2"/>`},"sweep-the-bench":{shape:"seal",color:"#8fc9d7",art:`<path d="M19 55a29 29 0 0 1 57 0l-29 9Z" fill="#fbefc8"/><path d="m47 63 4-35a26 26 0 0 1 18 12Z" fill="#a6c95a"/>
      <path d="m22 49 5 1m0-15 4 4m8-11 1 5m16-4-2 5m14 3-4 3" fill="none" stroke-width="2.1"/>
      <path d="m43 60 17-23 1 3-10 24Z" fill="#e36748"/><circle cx="47" cy="63" r="5" fill="#f6ba65"/>
      <path d="M24 23q18-11 38-3m-2-4 4 5-6 2" fill="none"/>`},"size-the-gap":{shape:"pennant",color:"#b9b4ee",art:`<g transform="rotate(-12 47 43)"><path d="M18 25h60v9H23v22l-6-5Z" fill="${$n}"/>
      <path d="M27 26v4m7-4v5m7-5v4m7-4v5m7-5v4m7-4v5m7-5v4" fill="none" stroke-width="1.6"/>
      <path d="M48 32h15v12h-6v15l-7-6V43h-2Z" fill="#fda268"/>
      <path d="M24 55h24m-20-3-4 3 4 3m16-6 4 3-4 3" fill="none" stroke-width="2.1"/></g>
      <path d="M37 68h20" stroke="${cr}" stroke-width="2" stroke-dasharray="2 4"/>`},"mirror-moves":{shape:"shield",color:"#8dd3b4",art:`<path d="M47 18v50" stroke="${cr}" stroke-dasharray="2 4"/>
      <path d="M20 54a27 27 0 0 1 20-25l2 29Z" fill="#718cc4"/><path d="m74 54-22 4 2-29a27 27 0 0 1 20 25Z" fill="#f98559"/>
      <path d="m42 58-13-18m23 18 13-18" fill="none" stroke="${$n}" stroke-width="3"/>
      <circle cx="42" cy="58" r="3.5" fill="${$n}"/><circle cx="52" cy="58" r="3.5" fill="${$n}"/>
      <path d="M25 25h12m-8-4-4 4 4 4m28-4h12m-4-4 4 4-4 4" fill="none" stroke-width="2.5"/>`},"signal-in-threes":{shape:"octagon",color:"#ffce67",art:`<rect x="20" y="28" width="54" height="32" rx="6" fill="#365e61"/>
      <path d="M24 46h5l4-11 5 17 5-10 5 4 5-12 5 17 4-9h7" fill="none" stroke="#d6ef79" stroke-width="2.8"/>
      <path d="M21 23q17-11 42-3m-4-5 6 5-7 3M71 65q-17 10-42 3m4 5-6-5 7-3" fill="none" stroke-width="2.5"/>
      <circle cx="26" cy="33" r="1.6" fill="#ffc785" stroke="none"/>`},"repair-the-route":{shape:"seal",color:"#f9a8a0",art:`<path d="M24 60v-9h11V35h15" fill="none" stroke="#975c64" stroke-dasharray="2 4"/>
      <path d="M62 20a13 13 0 0 0-15 17L28 56a6 6 0 0 0 8 9l20-20a13 13 0 0 0 16-16l-9 8-7-6Z" fill="#eeebce"/>
      <circle cx="33" cy="60" r="2" fill="#e19c84"/><path d="m25 24 3 6 6 1-5 4v6l-5-4-6 1 3-5-2-6Z" fill="#ffcf73" stroke-width="1.7"/>
      <path d="M53 64h16m-4-4 4 4-4 4" fill="none"/>`},"special-delivery":{shape:"pennant",color:"#f4c775",art:`<path d="m25 31 24-10 22 11-22 12Z" fill="${$n}"/>
      <path d="m25 31 24 13v25L25 55Z" fill="#f58a57"/><path d="m49 44 22-12v24L49 69Z" fill="#d7674b"/>
      <path d="m33 27 23 13 8-4-23-12Z" fill="#85b4be"/><path d="m56 40 8-4v9l-8 5Z" fill="#75a4ae"/>
      <path d="m30 45 11 6v7l-11-6Z" fill="${$n}" stroke-width="1.3"/>
      <path d="m14 51 6-2m-4 9 5-2m49-35 2-5m3 10 5-2" fill="none" stroke-width="2"/>`}};function lo(n){const{shape:e,color:t,art:i}=ru[n]||ru["first-contact"],r=G0[e];return`<svg class="mission-patch" viewBox="0 0 94 90" aria-hidden="true" focusable="false" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${r}" transform="translate(1.4 2)" fill="${cr}" opacity=".68"/>
    <path d="${r}" fill="${$n}" stroke="${cr}" stroke-width="2.5"/>
    <g transform="translate(47 45) scale(.9) translate(-47 -45)">
      <path d="${r}" fill="${t}" stroke="${cr}" stroke-width="1.4"/>
      <path d="${r}" transform="translate(47 45) scale(.93) translate(-47 -45)" stroke="${cr}" stroke-width="1.2" opacity=".65" stroke-dasharray="2 4"/>
    </g>
    <g stroke="${cr}" stroke-width="2.4">${i}</g>
  </svg>`}const gl=["left","right"],Rs={left:"Left",right:"Right",HOME:"Home",PICKUP:"Pickup",EXCHANGE:"Exchange",OUTPUT:"Output"},V0={left:["HOME","PICKUP","EXCHANGE"],right:["HOME","EXCHANGE","OUTPUT"]},W0=`<section class="medical-readouts" data-med-readouts aria-label="Measured arm and practice block positions" hidden>
  <div class="medical-arms">${gl.map(n=>`<div class="medical-gauge" data-arm-color="${n}">
    <span class="medical-gauge-icon">${je("arm",22)}</span><dl><dt>${Rs[n]} arm</dt>
    <dd><b data-med-waypoint="${n}">—</b><span data-med-grip="${n}">—</span></dd></dl></div>`).join("")}</div>
  <div class="medical-sensors"><dl><dt>Practice block</dt><dd data-med-sample>—</dd></dl>
  <dl><dt>Tip gap</dt><dd data-med-clearance>—</dd></dl>
  <span data-med-status role="status">Starting</span></div>
</section>`,X0=`<div class="medical-manual" data-med-manual hidden>
  <div class="medical-arm-choices" role="group" aria-label="Choose arm">${gl.map(n=>`<button type="button" data-med-arm="${n}" data-arm-color="${n}" aria-label="Use ${n} arm" aria-pressed="${n==="left"}">${je("arm",17)}${Rs[n]} arm</button>`).join("")}</div>
  <div class="medical-control-row"><span id="med-move-label">Move to</span><div role="group" aria-labelledby="med-move-label">${["HOME","PICKUP","EXCHANGE","OUTPUT"].map(n=>`<button type="button" data-med-target="${n}">${Rs[n]}</button>`).join("")}</div></div>
  <div class="medical-control-row"><span id="med-grip-label">Gripper</span><div role="group" aria-labelledby="med-grip-label"><button type="button" data-med-action="open">Open</button><button type="button" data-med-action="close">Close</button></div></div>
</div>`;function ra(n,e){n.textContent!==e&&(n.textContent=e)}function $0(n,e){const t=m=>n.querySelector(m),i=t("[data-med-manual]"),r=t("[data-med-readouts]"),s=Array.from(i.querySelectorAll("[data-med-arm]")),a=Array.from(i.querySelectorAll("[data-med-target]")),o=Array.from(i.querySelectorAll("[data-med-action]")),l=gl.map(m=>({side:m,pose:t('[data-med-waypoint="'+m+'"]'),grip:t('[data-med-grip="'+m+'"]')})),c=t("[data-med-sample]"),h=t("[data-med-clearance]"),d=t("[data-med-status]");let u="left",f,p;function v(m){u=m;for(const g of s)g.setAttribute("aria-pressed",String(g.dataset.medArm===m));for(const g of a){const x=g.dataset.medTarget;g.hidden=!V0[m].includes(x);const y=m==="left"&&p?"clamp":"arm";g.setAttribute("aria-label","Move "+m+" "+y+" to "+Rs[x])}for(const g of o)g.setAttribute("aria-label",(g.dataset.medAction==="open"?"Open ":"Close ")+m+" gripper")}return i.addEventListener("click",m=>{const g=m.target.closest("button");if(g){if(g.dataset.medArm){v(g.dataset.medArm);return}!f||g.hidden||(g.dataset.medTarget?e?.(u,"move",g.dataset.medTarget):g.dataset.medAction&&e?.(u,g.dataset.medAction))}}),{choose:v,show(m,g){m&&p!==n.hasAttribute("data-clamp")&&(p=n.hasAttribute("data-clamp"),v(u)),r.hidden=!m,i.hidden=!m||!g},update(m,g,x){const y=!!m?.arms&&g&&!x&&!m.impact;if(f!==y){f=y;for(const A of[...a,...o])A.setAttribute("aria-disabled",String(!f))}for(const{side:A,pose:L,grip:H}of l){const W=m?.arms?.[A],P=W?.waypoint||(W?m.impact?"STOPPED":"MOVING":"");ra(L,Rs[P]||(P==="STOPPED"?"Stopped":W?"Moving":"—")),L.dataset.value=P;const V=W?.joints?.gripper,Z=W?.grip?"Holding":Number.isFinite(V)?V>45?"Open":V<0?"Closed":"Partly open":"—";ra(H,Z),H.dataset.value=Z.toLowerCase()}const b=m?.sample,T=b?.heldBy?.toUpperCase()||b?.support||(b?"FREE":"");ra(c,{LEFT:"Held by left",RIGHT:"Held by right",PICKUP:"At pickup",EXCHANGE:"In cradle",OUTPUT:"At output",FREE:"Between pads"}[T]||"—"),c.dataset.value=T,ra(h,Number.isFinite(m?.clearance)?(m.clearance*100).toFixed(1)+" cm":"—");const _=!!m?.impact,w=gl.filter(A=>m?.arms?.[A]?.inExchange);let C="Clear";m?_?C="Safety stop":w.length===2?C="Both near cradle":w.length===1?C=Rs[w[0]]+" at cradle":x&&(C=m.overlapTicks>0?"Moving together":"In motion"):C="Starting",ra(d,C),d.dataset.stopped=String(_)}}}const Gp=32,Us=30,vl=18,th=Gp+1,La=3*Math.PI/4,nh=.19,su=La-.19,fd=-Math.acos(vl/Us),q0=-Math.PI-fd,ka=-(Math.PI+La)/2,Vp=q0-La,pd=-2.05,ih=fd,Z0=th+Math.sqrt(Us**2-vl**2);function co(n,e,t,i){return[n*Us*Math.cos(t+i),Z0+Us*Math.sin(t+i),e]}function Y0(n,e,t,i,r=0){return{grip:n,yaw:e===1?0:Math.PI,angle:t,index:i,roll:r}}function au({grip:n,yaw:e,angle:t,index:i,roll:r},s){const a=Us*(Math.cos(t+s)-Math.cos(t+i)),o=Us*(Math.sin(t+s)-Math.sin(t+i)),l=o*Math.sin(r);return[n[0]+a*Math.cos(e)+l*Math.sin(e),n[1]+o*Math.cos(r),n[2]-a*Math.sin(e)+l*Math.cos(e)]}function sc(n,e){return{side:n,z:e,driver:n===1?"right":"left",receiver:n===1?"left":"right",entry:[n*vl,th,e],exit:[-n*vl,th,e],start:co(n,e,fd,su),drive:co(n,e,ka,su),take:co(n,e,ka,nh),clear:co(n,e,Vp,nh)}}function K0(n){const e=[-n*79,35.5,28],t=Y0(e,n,ka,La/2,n*Math.PI/2);return{centre:e,rest:t,grip:au(t,nh),eye:au(t,La)}}const md=["left","right"],jn=(n,e,t="",i)=>({tip:n,gap:e,holding:t,angle:i}),xr=(n,e=!1)=>jn([n*(e?109:180),e?68:91,e?18:32],e?.35:.52),On=(n,e,t,i,r,s,a={})=>({arm:n,target:e,label:t,action:i,contact:r,release:s,...a}),tl={handle:[-135,60,-25],stone:[79,30,18],opening:[-49,83,-25],hinge:[-49,83,-72],tabRadius:106,tabHeight:6,drop:[-49,123,-25],floor:44};function ou(n){const[e,t,i]=tl.hinge,r=n*Math.PI/2,s=tl.tabRadius,a=tl.tabHeight;return[e,t+s*Math.cos(r)+a*Math.sin(r),i+s*Math.sin(r)-a*Math.cos(r)]}const{handle:Wp,stone:lu,opening:J0,drop:j0}=tl,cu=jn(Wp,.115,"Canister"),ac=n=>jn(n,.307,"Sample"),Q0={id:"sample",world:"mars",name:"Sample return",steps:[On("left",Wp,"Canister handle","Grip handle",{left:cu},{left:cu}),On("right",lu,"Basalt sample","Lift sample",{right:ac(lu)},{right:ac([79,141,18])}),On("right",J0,"Canister opening","Drop sample",{right:ac(j0)},{right:jn([46,152,-32],.48)},{height:141,travel:[-30,18]}),On("right",ou(0),"Lid tab","Seal canister",{right:jn(ou(0),.1,"Lid")},{left:xr(-1),right:xr(1)},{height:204,travel:[-84,-48]})]},Mn={grip:110,from:46,start:34,to:-65,offset:-60,height:60,carry:153};function rh(n,e,t){const i=r=>jn([t+r*Mn.grip,n,e],.115,"Sensor");return{left:i(-1),right:i(1)}}const sa=rh(Mn.height,Mn.from,Mn.start),ev={id:"sensor",world:"mars",name:"Seismic station",steps:[On("left",sa.left.tip,"Left handle","Grip handle",{left:sa.left},{left:sa.left}),On("right",sa.right.tip,"Right handle","Lift sensor",sa,rh(Mn.carry,Mn.from,Mn.start)),On("both",[Mn.offset,0,Mn.to],"Survey marker","Deploy sensor",rh(Mn.height,Mn.to,Mn.offset),{left:xr(-1),right:xr(1)},{height:Mn.carry,span:Mn.grip,travel:[-72,62]})]},ar=(n,e)=>jn(n,.042,"Needle",e),ho=n=>jn(n,.033,"Thread");function hu(n){const e=n?[sc(1,-28),sc(-1,28)]:[sc(1,0)],t=e.at(-1),i=jn([-46,38,e[0].z],.32,"Pad tab"),r=[On("left",i.tip,"Pad tab","Steady pad",{left:i},{left:i})];for(const o of e){const{driver:l,receiver:c,start:h,entry:d,drive:u,take:f,side:p,z:v}=o;r.push(On(l,d,"Entry mark","Pass needle",{[l]:ar(h,ih)},{[l]:ar(u,ka)},{kind:"pass",bite:o,offset:h[0]-d[0],height:h[1]+12}));const m=o===t?{[c]:ar([-p*63,94,v],Vp),[l]:ho(n?[31,53,-33]:[68,55,0])}:{left:ar([-61,79,v],pd),right:jn([64,68,v],.35)};r.push(On(c,f,"Needle tip","Pull through",{[c]:ar(f,ka)},m,{kind:"pull",bite:o}))}const s=K0(t.side);r.push(On(t.receiver,s.grip,"Needle rest","Park needle",{[t.receiver]:ar(s.grip,s.rest.angle)},{[t.receiver]:ho([s.eye[0],57,s.eye[2]])},{kind:"park",bite:t,height:96}));const a=n?28:11;return r.push(On("both",[a,Gp+3,0],"Knot position","Tighten knot",{left:ho([a-12,44,0]),right:ho([a+12,44,0])},{left:xr(-1,!0),right:xr(1,!0)},{kind:"tie",height:57,span:12})),{id:n?"mattress":"interrupted",world:"suturing",bites:e,knot:a,name:n?"Mattress stitch":"Interrupted stitch",steps:r}}const AE=[Q0,ev,hu(!1),hu(!0)];function RE(n){const e=n.world==="suturing";return{mission:n,step:0,active:"left",poses:{left:xr(-1,e),right:e?ar([97,75,15],pd):xr(1)}}}const Ka=n=>n.mission.steps[n.step];function Xp(n){const e=Ka(n);return!e||e.arm!==n.active?!1:md.every((t,i)=>{if(e.arm!=="both"&&e.arm!==t)return!0;const[r,,s]=n.poses[t].tip,a=e.target[0]+(e.offset||0)+(e.span||0)*(2*i-1);return Math.hypot(r-a,s-e.target[2])<1})}function tv(n,e,t){const i=Ka(n);if(!i)return n;const{active:r,poses:s}=n,a=n.mission.world==="suturing",o=r===i.arm;if(!o&&s[r].holding)return n;const l=(f,p,v)=>Math.min(v,Math.max(f,p)),[c,h]=o&&i.travel||[-72,85];if(t=l(t,c,h),r==="both")e=l(e,-64,64);else{const f=o&&i.target[0]<0&&r==="right"?-62:o&&i.kind==="pass"?18:a?16:40;e=r==="left"?l(e,-162,-f):l(e,f,162)}const d=o&&i.height||(a?64:114),u={...s};for(const[f,p]of md.entries()){if(r!=="both"&&r!==p)continue;const v=r==="both"?(2*f-1)*i.span:o&&i.offset||0,m=[e+v,d,t];if(o&&i.kind==="pull")u[p]=jn(m,.35);else if(o&&i.kind==="pass"){const g=Math.hypot(e-i.target[0],t-i.target[2]);u[p]=ar(m,ih+(pd-ih)*Math.min(1,g/76))}else u[p]={...s[p],tip:m}}return{...n,poses:u}}function gd(n,e){const t=Ka(n);return!t||t.arm==="both"||!md.includes(e)?n:{...n,active:e}}function nv(n){if(!Xp(n))return null;const e=Ka(n),t={...n.poses,...e.contact},i={...n.poses,...e.release},r=n.step+1,s=n.mission.steps[r]?.arm==="both"?"both":n.active;return{contact:t,next:{...n,step:r,active:s,poses:i}}}const du=`move("left", "handle")
grip("left")`,iv=`move("left", "tab")
grip("left")`,$p=iv+`
move("right", "B1")
drive("right", "A1")`,rv=$p+`
move("left", "catch")
draw("left")`,qp=[{id:"mars-openarm-sample",title:"Sample return",concept:"Shared handling",mode:"python",brief:"Pip has the core. Now use the OpenArm pair at Return Gate to pack the basalt. Hold the canister steady while you load it and close the lid.",objective:"Use Left as a brace while Right packs the sample.",goals:["Grip the handle with Left.","Lift the basalt with Right.","Drop it into the canister and seal the lid."],checkpoints:[1,2,4],hints:["Run the starter. Which arm can still move while the canister stays steady?",'Move Right to "basalt" and lift. Carry it to "opening" before you drop it. The lid has a separate tab.','After drop("right"), add move("right", "lid") and seal("right") on separate lines.'],starter:du+`
move("right", "basalt")
# Lift and carry to the opening.
# Drop the rock and seal the lid.`,scene:{setting:"mars",chapter:9,openarm:"sample"},reference:[['move("left", "handle")',"Line up Left with the canister handle."],['grip("left")',"Keep holding while Right works."],['move("right", "basalt")',"Bring Right above the rock."],['lift("right")',"Close the jaws and raise the rock."],['move("right", "opening")',"Carry the rock above the canister."],['drop("right")',"Open the jaws to let the rock fall."],['move("right", "lid")',"Aim at the tab on the lid."],['seal("right")',"Follow the hinge and release both grips."]],success:"Basalt packed. Left held the canister steady until Right swung the lid shut."},{id:"mars-openarm-sensor",title:"Seismic station",concept:"Paired motion",mode:"python",brief:"A seismometer listens for marsquakes. At Ember Station, carry it to the ring with both arms. Keep the two handles level until all three feet touch down.",objective:"Program a level lift, a paired move and a landing.",goals:["Grip the left handle.","Take the right handle and lift together.","Land on the marker before letting go."],checkpoints:[1,2,3],hints:["Watch the lift. What would happen if only one arm moved toward the marker?",'The sensor joins the arms. Use "both" as the arm name to move the pair.','After the lift, use move("both", "marker") followed by deploy("both").'],starter:du+`
move("right", "handle")
lift("right")
# Keep the load level. Fix this move.
move("right", "marker")
deploy("both")`,scene:{setting:"mars",chapter:10,openarm:"sensor"},reference:[['move("left", "handle")',"Line up Left with its handle."],['grip("left")',"Hold the first handle."],['move("right", "handle")',"Bring Right over the other handle."],['lift("right")',"Take the second handle. Both arms lift together."],['move("both", "marker")',"Keep the handles the same distance apart."],['deploy("both")',"Lower the instrument, then open both grippers."],["with parallel():","Try moving to the handles together. Indent one move per arm before the first grip."]],success:"The green light is on. You moved both handles together and landed the instrument on its three feet."}],uu=[['move("left", "tab")',"Line up on the practice pad tab."],['grip("left")',"Hold the pad steady."],['move("right", "B1")',"Bring the needle point to the right bank."],['drive("right", "A1")',"Follow the curved guide to the opposite bank."],['move("left", "catch")',"Release the tab and line up with the exposed point."],['draw("left")',"Catch the needle and pull the thread through in one OpenArm action."]];function fu(n){return[['move("'+n+'", "rest")',"Bring the needle to its magnetic rest."],['park("'+n+'")',"Secure the needle and separate the thread."],['move("both", "knot")',"Bring the two ends together."],['tighten("both")',"Pull the ends apart to seat the knot."]]}const Zp=[{id:"suturing-openarm-interrupted",title:"Interrupted stitch",concept:"Needle control",mode:"python",brief:"Try the OpenArm practice pad. Right starts with the needle. Left steadies the pad, then catches the point. Park the needle so both arms can pull on the thread.",objective:"Use one pass and one knot to close the middle of the silicone gap.",goals:["Steady the pad with Left.","Draw the thread from B1 to A1.","Park the needle and tighten one knot."],checkpoints:[1,3,5],rubrics:["coordination","construction","coordination"],targetPaths:[["B1","A1"]],hints:["Watch which side the point comes out on. A is on the left, B on the right.",'Move Left to "catch". On OpenArm, draw("left") catches the point and pulls the thread through.','Move Left to "rest" and use park("left"). Then move "both" to "knot" and call tighten("both").'],starter:$p+`
# Catch and draw with Left.
# Park the needle, then tighten the knot.`,scene:{setting:"suturing",openarm:"interrupted"},reference:[...uu,...fu("left")],success:"One pass, one knot. The edges meet at the stitch and stay apart farther along the practice pad."},{id:"suturing-openarm-mattress",title:"Mattress stitch",concept:"Reversing roles",mode:"python",brief:"Use one strand for two passes. Cross the back row from B1 to A1. Bring the needle back across the front row from A2 to B2, then draw both sides together.",objective:"Reverse the arm roles on the second pass before tying one knot.",goals:["Draw the first pass from B1 to A1.","Return from A2 to B2 with the same thread.","Park with Right and tighten one knot."],checkpoints:[3,5,7],rubrics:["construction","construction","coordination"],targetPaths:[["B1","A1","A2","B2"]],hints:["Watch the first draw. Which arm now holds the needle? That arm starts the return pass.",'Move Left to "A2" and drive toward "B2". Move Right to "catch" and use draw("right").','Keep the strand open until both passes are done. Move Right to "rest", call park("right"), then move both ends to "knot" and tighten.'],starter:rv+`

# Swap roles. Add the return pass.

move("right", "rest")
park("right")
move("both", "knot")
tighten("both")`,scene:{setting:"suturing",openarm:"mattress"},reference:[...uu,['move("left", "A2")',"Start the return pass at the front left mark."],['drive("left", "B2")',"Bring the point out at the front right mark."],['move("right", "catch")',"Line up Right with the point."],['draw("right")',"Pull the same thread through the second row."],...fu("right")],success:"Two passes share one strand. You swapped the arm roles and closed the span between the rows."}],pu={target:"handle",verb:"grip"},sv={target:"handle",verb:"lift"},mu={target:"tab",verb:"grip"},gu={target:"B1",verb:"drive",exit:"A1"},oc={target:"catch",verb:"draw"},vu={target:"rest",verb:"park"},_u={target:"knot",verb:"tighten"},zl={sample:[pu,{target:"basalt",verb:"lift"},{target:"opening",verb:"drop"},{target:"lid",verb:"seal"}],sensor:[pu,sv,{target:"marker",verb:"deploy"}],interrupted:[mu,gu,oc,vu,_u],mattress:[mu,gu,oc,{target:"A2",verb:"drive",exit:"B2"},oc,vu,_u]},av=new Map([["move",2],["grip",1],["lift",1],["drop",1],["seal",1],["deploy",1],["drive",[1,2]],["draw",1],["park",1],["tighten",1]]);function CE(n){return Lp(n,av,'Use an OpenArm command from the guide, such as grip("left").')}function vd(n){if(!n?.mission)return null;const e=Ka(n);if(!e)return null;const{arm:t,label:i}=e,{target:r,verb:s,exit:a}=zl[n.mission.id][n.step],o=Xp(gd(n,t))?s+'("'+t+'"'+(a?', "'+a+'"':"")+")":'move("'+t+'", "'+r+'")';return{arm:t,target:r,label:i,command:o}}function si(n,e){throw new Ya(e,n.line)}function uo(n,e){const[t,i]=e.args,r=vd(n),a=n.mission.world==="mars"&&n.step===0&&t==="right"?1:n.step,o=n.mission.steps[a],l=zl[n.mission.id][a];t!==o.arm&&(o.arm==="both"&&si(e,"The arms are working as a pair. Use "+r.command+"."),si(e,"Use the "+o.arm+" arm for the "+o.label.toLowerCase()+". Try "+r.command+".")),i!==l.target&&si(e,'Move to "'+l.target+'" for the '+o.label.toLowerCase()+".");const[c,,h]=o.target;return tv(gd(n,t),c,h)}function PE(n,e){const t=vd(n);if(t||si(e,"The task is complete. Remove the extra command and run again."),e.kind==="move")return{next:uo(n,e)};if(e.kind==="parallel"){const[o,l]=["left","right"].map(c=>e.moves.find(h=>h.args[0]===c));if((!o||!l)&&si(e,'Use one move for "left" and one for "right" inside parallel().'),t.arm==="both"){for(const c of e.moves)c.args[1]!==t.target&&si(c,'Both arms need to move to "'+t.target+'".');return{next:uo(n,{args:["both",t.target],line:e.line})}}return(n.mission.world!=="mars"||n.step!==0)&&si(e,"One arm is holding the work steady. Try "+t.command+"."),{next:uo(uo(n,l),o)}}const[i,r]=e.args,s=zl[n.mission.id][n.step];(i!==t.arm||e.kind!==s.verb)&&si(e,"Check the arm and the order of moves. Try "+t.command+"."),r!==void 0&&r!==s.exit&&si(e,"From "+t.target+', guide the needle to "'+s.exit+'" on the opposite bank.');const a=nv(gd(n,i));return a||si(e,"Line up with the "+t.label.toLowerCase()+" first. Try "+t.command+"."),a}const ov=[...qp,...Zp];function Yp(n,{state:e}={}){const t=ov.find(l=>l.id===n);if(!t)throw new RangeError("Unknown OpenArm mission: "+n);const i=e?.openarm?.mission?.id===t.scene.openarm?e.openarm:null,r=i?.step??0,s=t.goals.map((l,c)=>({label:l,met:r>=t.checkpoints[c],...t.rubrics?{domain:t.rubrics[c]}:{}})),a=i?.status==="complete"&&r===zl[t.scene.openarm].length&&s.every(l=>l.met);let o;if(a)o=t.success;else if(!i)o="Run your Python to try this mission.";else if(i.status==="blocked")o=i.error||"Check the last command and run again.";else if(i.status==="stopped")o="Stopped. Run from the beginning to check the whole program.";else{const l=vd(i);o=l?"Next, try "+l.command+".":"Wait for the arms to finish."}return{passed:a,criteria:s,message:o}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _d="187",LE={ROTATE:0,DOLLY:1,PAN:2},kE={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lv=0,xu=1,cv=2,nl=1,hv=2,va=3,Zr=0,Tn=1,Li=2,Cs=0,wa=1,bu=2,yu=3,Mu=4,dv=5,ys=100,uv=101,fv=102,pv=103,mv=104,gv=200,vv=201,_v=202,xv=203,Kp=204,Jp=205,bv=206,yv=207,Mv=208,Sv=209,wv=210,Ev=211,Tv=212,Av=213,Rv=214,sh=0,ah=1,oh=2,Ia=3,lh=4,ch=5,hh=6,dh=7,xd=0,Cv=1,Pv=2,Bi=0,jp=1,Qp=2,em=3,tm=4,nm=5,im=6,rm=7,Su="attached",Lv="detached",sm=300,Ds=301,Na=302,lc=303,cc=304,uh=1e3,Ii=1001,fh=1002,an=1003,kv=1004,fo=1005,wn=1006,hc=1007,dr=1008,Ln=1009,am=1010,om=1011,Ua=1012,bd=1013,mi=1014,Bn=1015,gi=1016,yd=1017,Md=1018,Os=1020,lm=35902,cm=35899,hm=1021,dm=1022,Zn=1023,br=1026,ur=1027,Sd=1028,wd=1029,Yr=1030,Ed=1031,Td=1033,il=33776,rl=33777,sl=33778,al=33779,ph=35840,mh=35841,gh=35842,vh=35843,_h=36196,xh=37492,bh=37496,yh=37488,Mh=37489,_l=37490,Sh=37491,wh=37808,Eh=37809,Th=37810,Ah=37811,Rh=37812,Ch=37813,Ph=37814,Lh=37815,kh=37816,Ih=37817,Nh=37818,Uh=37819,Dh=37820,Oh=37821,Fh=36492,Bh=36494,zh=36495,Hh=36283,Gh=36284,xl=36285,Vh=36286,bl=2300,Wh=2301,dc=2302,wu=2303,Eu=2400,Tu=2401,Au=2402,Iv=2500,IE=0,NE=1,UE=2,Nv=3200,yl=0,Uv=1,hr="",Nn="srgb",Ml="srgb-linear",Sl="linear",St="srgb",uc=7680,Dv=519,Ov=512,Fv=513,Bv=514,um=515,zv=516,Hv=517,fm=518,pm=519,mm=35044,Ru="300 es",Yn=2e3,Da=2001;function Gv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wv(){const n=Oa("canvas");return n.style.display="block",n}const Cu={};function wl(...n){const e="THREE."+n.shift();console.log(e,...n)}function gm(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=gm(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=gm(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ps(...n){const e=n.join(" ");e in Cu||(Cu[e]=!0,We(...n))}function Xv(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const $v={[sh]:sh,[oh]:hh,[lh]:lh,[Ia]:ch,[ah]:ah,[hh]:oh,[dh]:dh,[ch]:Ia};class Sr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pu=1234567;const Ea=Math.PI/180,Fs=180/Math.PI;function ei(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function Ad(n,e){return(n%e+e)%e}function qv(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Zv(n,e,t){return n!==e?(t-n)/(e-n):0}function Ta(n,e,t){return(1-t)*n+t*e}function Yv(n,e,t,i){return Ta(n,e,1-Math.exp(-t*i))}function Kv(n,e=1){return e-Math.abs(Ad(n,e*2)-e)}function Jv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function jv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Qv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function e_(n,e){return n+Math.random()*(e-n)}function t_(n){return n*(.5-Math.random())}function n_(n){n!==void 0&&(Pu=n);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function i_(n){return n*Ea}function r_(n){return n*Fs}function s_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function a_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function o_(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),d=s((e-i)/2),u=a((e-i)/2),f=s((i-e)/2),p=a((i-e)/2);switch(r){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Hl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rd(n,e){if(e.constructor===Float32Array)return n;const t=Hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Cd(n,e){if(e.constructor===Float32Array)return n;const t=Hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const DE={DEG2RAD:Ea,RAD2DEG:Fs,generateUUID:ei,clamp:ot,euclideanModulo:Ad,mapLinear:qv,inverseLerp:Zv,lerp:Ta,damp:Yv,pingpong:Kv,smoothstep:Jv,smootherstep:jv,randInt:Qv,randFloat:e_,randFloatSpread:t_,seededRandom:n_,degToRad:i_,radToDeg:r_,isPowerOfTwo:s_,ceilPowerOfTwo:a_,floorPowerOfTwo:vm,setQuaternionFromProperEuler:o_,normalize:Cd,denormalize:Rd};class Me{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[a+0],f=s[a+1],p=s[a+2],v=s[a+3];if(d!==v||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],u=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),u=l(i/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fc=new F,Lu=new wr;class st{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=r[0],m=r[3],g=r[6],x=r[1],y=r[4],b=r[7],T=r[2],S=r[5],_=r[8];return s[0]=a*v+o*x+l*T,s[3]=a*m+o*y+l*S,s[6]=a*g+o*b+l*_,s[1]=c*v+h*x+d*T,s[4]=c*m+h*y+d*S,s[7]=c*g+h*b+d*_,s[2]=u*v+f*x+p*T,s[5]=u*m+f*y+p*S,s[8]=u*g+f*b+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,p=t*d+i*u+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*a)*v,e[3]=u*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pc.makeScale(e,t)),this}rotate(e){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const pc=new st,ku=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l_(){const n={enabled:!0,workingColorSpace:Ml,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===St&&(r.r=zi(r.r),r.g=zi(r.g),r.b=zi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(r.r=Ls(r.r),r.g=Ls(r.g),r.b=Ls(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hr?Sl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ml]:{primaries:e,whitePoint:i,transfer:Sl,toXYZ:ku,fromXYZ:Iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:i,transfer:St,toXYZ:ku,fromXYZ:Iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}const mt=l_();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let rs;class c_{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rs===void 0&&(rs=Oa("canvas")),rs.width=e.width,rs.height=e.height;const r=rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Oa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=zi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let h_=0;class Pd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(mc(r[a].image)):s.push(mc(r[a]))}else s=mc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?c_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let d_=0;const gc=new F;class on extends Sr{constructor(e=on.DEFAULT_IMAGE,t=on.DEFAULT_MAPPING,i=Ii,r=Ii,s=wn,a=dr,o=Zn,l=Ln,c=on.DEFAULT_ANISOTROPY,h=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=ei(),this.name="",this.source=new Pd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uh:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case fh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uh:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case fh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=sm;on.DEFAULT_ANISOTROPY=1;class Pt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,b=(f+1)/2,T=(g+1)/2,S=(h+u)/4,_=(d+v)/4,w=(p+m)/4;return y>b&&y>T?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=S/i,s=_/i):b>T?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=S/r,s=w/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=_/s,r=w/s),this.set(i,r,s,t),this}let x=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class u_ extends Sr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new on({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Pd(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends u_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class _m extends on{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class f_ extends on{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class dt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,c,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,d,u,f,p,v,m)}set(e,t,i,r,s,a,o,l,c,h,d,u,f,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ss.setFromMatrixColumn(e,0).length(),s=1/ss.setFromMatrixColumn(e,1).length(),a=1/ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=a*h,f=a*d,p=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u+v*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,p=o*h,v=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-v*d}else if(e.order==="XZY"){const u=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(p_,e,m_)}lookAt(e,t,i){const r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ji.crossVectors(i,Rn),ji.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ji.crossVectors(i,Rn)),ji.normalize(),po.crossVectors(Rn,ji),r[0]=ji.x,r[4]=po.x,r[8]=Rn.x,r[1]=ji.y,r[5]=po.y,r[9]=Rn.y,r[2]=ji.z,r[6]=po.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],x=i[3],y=i[7],b=i[11],T=i[15],S=r[0],_=r[4],w=r[8],C=r[12],A=r[1],L=r[5],H=r[9],W=r[13],P=r[2],V=r[6],Z=r[10],X=r[14],ge=r[3],j=r[7],oe=r[11],me=r[15];return s[0]=a*S+o*A+l*P+c*ge,s[4]=a*_+o*L+l*V+c*j,s[8]=a*w+o*H+l*Z+c*oe,s[12]=a*C+o*W+l*X+c*me,s[1]=h*S+d*A+u*P+f*ge,s[5]=h*_+d*L+u*V+f*j,s[9]=h*w+d*H+u*Z+f*oe,s[13]=h*C+d*W+u*X+f*me,s[2]=p*S+v*A+m*P+g*ge,s[6]=p*_+v*L+m*V+g*j,s[10]=p*w+v*H+m*Z+g*oe,s[14]=p*C+v*W+m*X+g*me,s[3]=x*S+y*A+b*P+T*ge,s[7]=x*_+y*L+b*V+T*j,s[11]=x*w+y*H+b*Z+T*oe,s[15]=x*C+y*W+b*X+T*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],x=l*f-c*u,y=o*f-c*d,b=o*u-l*d,T=a*f-c*h,S=a*u-l*h,_=a*d-o*h;return t*(v*x-m*y+g*b)-i*(p*x-m*T+g*S)+r*(p*y-v*T+g*_)-s*(p*b-v*S+m*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],x=t*o-i*a,y=t*l-r*a,b=t*c-s*a,T=i*l-r*o,S=i*c-s*o,_=r*c-s*l,w=h*v-d*p,C=h*m-u*p,A=h*g-f*p,L=d*m-u*v,H=d*g-f*v,W=u*g-f*m,P=x*W-y*H+b*L+T*A-S*C+_*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/P;return e[0]=(o*W-l*H+c*L)*V,e[1]=(r*H-i*W-s*L)*V,e[2]=(v*_-m*S+g*T)*V,e[3]=(u*S-d*_-f*T)*V,e[4]=(l*A-a*W-c*C)*V,e[5]=(t*W-r*A+s*C)*V,e[6]=(m*b-p*_-g*y)*V,e[7]=(h*_-u*b+f*y)*V,e[8]=(a*H-o*A+c*w)*V,e[9]=(i*A-t*H-s*w)*V,e[10]=(p*S-v*b+g*x)*V,e[11]=(d*b-h*S-f*x)*V,e[12]=(o*C-a*L-l*w)*V,e[13]=(t*L-i*C+r*w)*V,e[14]=(v*y-p*T-m*x)*V,e[15]=(h*T-d*y+u*x)*V,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,p=s*d,v=a*h,m=a*d,g=o*d,x=l*c,y=l*h,b=l*d,T=i.x,S=i.y,_=i.z;return r[0]=(1-(v+g))*T,r[1]=(f+b)*T,r[2]=(p-y)*T,r[3]=0,r[4]=(f-b)*S,r[5]=(1-(u+g))*S,r[6]=(m+x)*S,r[7]=0,r[8]=(p+y)*_,r[9]=(m-x)*_,r[10]=(1-(u+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ss.set(r[0],r[1],r[2]).length();const o=ss.set(r[4],r[5],r[6]).length(),l=ss.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Gn.copy(this);const c=1/a,h=1/o,d=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Yn,l=!1){const c=this.elements,h=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r);let p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===Yn)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Da)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Yn,l=!1){const c=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),f=-(i+r)/(i-r);let p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===Yn)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===Da)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ss=new F,Gn=new dt,p_=new F(0,0,0),m_=new F(1,1,1),ji=new F,po=new F,Rn=new F,Nu=new dt,Uu=new wr;class Xi{constructor(e=0,t=0,i=0,r=Xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xi.DEFAULT_ORDER="XYZ";class xm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let g_=0;const Du=new F,as=new wr,wi=new dt,mo=new F,aa=new F,v_=new F,__=new wr,Ou=new F(1,0,0),Fu=new F(0,1,0),Bu=new F(0,0,1),zu={type:"added"},x_={type:"removed"},os={type:"childadded",child:null},vc={type:"childremoved",child:null};class zt extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new F,t=new Xi,i=new wr,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new st}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(Fu,e)}rotateZ(e){return this.rotateOnAxis(Bu,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(Fu,e)}translateZ(e){return this.translateOnAxis(Bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mo.copy(e):mo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(aa,mo,this.up):wi.lookAt(mo,aa,this.up),this.quaternion.setFromRotationMatrix(wi),r&&(wi.extractRotation(r.matrixWorld),as.setFromRotationMatrix(wi),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),os.child=e,this.dispatchEvent(os),os.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x_),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,v_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,__,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}zt.DEFAULT_UP=new F(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class go extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const b_={type:"move"};class _c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new go,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new go,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new go,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(b_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new go;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},vo={h:0,s:0,l:0};function xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class rt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=Ad(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=xc(a,s,e+1/3),this.g=xc(a,s,e),this.b=xc(a,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=Nn){function i(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){const i=bm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return mt.workingToColorSpace(un.copy(this),e),Math.round(ot(un.r*255,0,255))*65536+Math.round(ot(un.g*255,0,255))*256+Math.round(ot(un.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(un.copy(this),t);const i=un.r,r=un.g,s=un.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Nn){mt.workingToColorSpace(un.copy(this),e);const t=un.r,i=un.g,r=un.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(vo);const i=Ta(Qi.h,vo.h,t),r=Ta(Qi.s,vo.s,t),s=Ta(Qi.l,vo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new rt;rt.NAMES=bm;class ym{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(e),this.density=t}clone(){return new ym(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Mm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=i}clone(){return new Mm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class OE extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Vn=new F,Ei=new F,bc=new F,Ti=new F,ls=new F,cs=new F,Hu=new F,yc=new F,Mc=new F,Sc=new F,wc=new Pt,Ec=new Pt,Tc=new Pt;class qn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Vn.subVectors(e,t),r.cross(Vn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Vn.subVectors(r,t),Ei.subVectors(i,t),bc.subVectors(e,t);const a=Vn.dot(Vn),o=Vn.dot(Ei),l=Vn.dot(bc),c=Ei.dot(Ei),h=Ei.dot(bc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return wc.setScalar(0),Ec.setScalar(0),Tc.setScalar(0),wc.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,i),Tc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wc,s.x),a.addScaledVector(Ec,s.y),a.addScaledVector(Tc,s.z),a}static isFrontFacing(e,t,i,r){return Vn.subVectors(i,t),Ei.subVectors(e,t),Vn.cross(Ei).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Vn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return qn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;ls.subVectors(r,i),cs.subVectors(s,i),yc.subVectors(e,i);const l=ls.dot(yc),c=cs.dot(yc);if(l<=0&&c<=0)return t.copy(i);Mc.subVectors(e,r);const h=ls.dot(Mc),d=cs.dot(Mc);if(h>=0&&d<=h)return t.copy(r);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(ls,a);Sc.subVectors(e,s);const f=ls.dot(Sc),p=cs.dot(Sc);if(p>=0&&f<=p)return t.copy(s);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(cs,o);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Hu.subVectors(s,r),o=(d-h)/(d-h+(f-p)),t.copy(r).addScaledVector(Hu,o);const g=1/(m+v+u);return a=v*g,o=u*g,t.copy(i).addScaledVector(ls,a).addScaledVector(cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Er{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(s,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),xo.subVectors(this.max,oa),hs.subVectors(e.a,oa),ds.subVectors(e.b,oa),us.subVectors(e.c,oa),er.subVectors(ds,hs),tr.subVectors(us,ds),Lr.subVectors(hs,us);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Lr.z,Lr.y,er.z,0,-er.x,tr.z,0,-tr.x,Lr.z,0,-Lr.x,-er.y,er.x,0,-tr.y,tr.x,0,-Lr.y,Lr.x,0];return!Ac(t,hs,ds,us,xo)||(t=[1,0,0,0,1,0,0,0,1],!Ac(t,hs,ds,us,xo))?!1:(bo.crossVectors(er,tr),t=[bo.x,bo.y,bo.z],Ac(t,hs,ds,us,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ai=[new F,new F,new F,new F,new F,new F,new F,new F],Wn=new F,_o=new Er,hs=new F,ds=new F,us=new F,er=new F,tr=new F,Lr=new F,oa=new F,xo=new F,bo=new F,kr=new F;function Ac(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){kr.fromArray(n,s);const o=r.x*Math.abs(kr.x)+r.y*Math.abs(kr.y)+r.z*Math.abs(kr.z),l=e.dot(kr),c=t.dot(kr),h=i.dot(kr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Wt=new F,yo=new Me;let y_=0;class Hi extends Sr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mm,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Hl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cd(e,this.array)}}class Sm extends Hi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class wm extends Hi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends Hi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const M_=new Er,la=new F,Rc=new F;class qi{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):M_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);const t=la.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(la,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(Rc)),this.expandByPoint(la.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let S_=0;const In=new dt,Cc=new zt,fs=new F,Cn=new Er,ca=new Er,Qt=new F;class Kt extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gv(e)?wm:Sm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return Cc.lookAt(e),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Cn.min,ca.min),Cn.expandByPoint(Qt),Qt.addVectors(Cn.max,ca.max),Cn.expandByPoint(Qt)):(Cn.expandByPoint(ca.min),Cn.expandByPoint(ca.max))}Cn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Qt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qt.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(e,c),Qt.add(fs)),r=Math.max(r,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Hi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new F,l[C]=new F;const h=new F,d=new F,u=new F,f=new Me,p=new Me,v=new Me,m=new F,g=new F;function x(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,L),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,A),v.fromBufferAttribute(s,L),d.sub(h),u.sub(h),p.sub(f),v.sub(f);const H=1/(p.x*v.y-v.x*p.y);isFinite(H)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(H),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(H),o[C].add(m),o[A].add(m),o[L].add(m),l[C].add(g),l[A].add(g),l[L].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,A=y.length;C<A;++C){const L=y[C],H=L.start,W=L.count;for(let P=H,V=H+W;P<V;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const b=new F,T=new F,S=new F,_=new F;function w(C){S.fromBufferAttribute(r,C),_.copy(S);const A=o[C];b.copy(A),b.sub(S.multiplyScalar(S.dot(A))).normalize(),T.crossVectors(_,A);const H=T.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,H)}for(let C=0,A=i.count;C<A;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Hi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Hi(u,h,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class FE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mm,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Gu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Gu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Gu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ei()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const xn=new F;class Em{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Hl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){wl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Hi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Em(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rd(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cd(e,this.data.array)}}const Pc=new F,w_=new F,E_=new st;class or{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Pc.subVectors(i,t).cross(w_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Pc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||E_.getNormalMatrix(e),r=this.coplanarPoint(Pc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let T_=0;class Zi extends Sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=wa,this.side=Zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kp,this.blendDst=Jp,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uc,this.stencilZFail=uc,this.stencilZPass=uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new or().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ri=new F,Lc=new F,Mo=new F,So=new F;class Gl{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Lc.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),So.copy(this.origin).sub(Lc);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Mo),o=So.dot(this.direction),l=-So.dot(Mo),c=So.lengthSq(),h=Math.abs(1-a*a);let d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=s*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Lc).addScaledVector(Mo,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);const i=Ri.dot(this.direction),r=Ri.dot(Ri)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,x=i.y-a.y,y=i.z-a.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(h);let _,w,C,A,L,H,W,P,V,Z,X,ge;if(b>=T&&b>=S?(C=l,H=d,V=p,ge=g,l>=0?(_=c,w=h,A=u,L=f,W=v,P=m,Z=x,X=y):(_=h,w=c,A=f,L=u,W=m,P=v,Z=y,X=x)):T>=S?(C=c,H=u,V=v,ge=x,c>=0?(_=h,w=l,A=f,L=d,W=m,P=p,Z=y,X=g):(_=l,w=h,A=d,L=f,W=p,P=m,Z=g,X=y)):(C=h,H=f,V=m,ge=y,h>=0?(_=l,w=c,A=d,L=u,W=p,P=v,Z=g,X=x):(_=c,w=l,A=u,L=d,W=v,P=p,Z=x,X=g)),C===0)return null;const j=_/C,oe=w/C,me=1/C,De=A-j*H,Xe=L-oe*H,re=W-j*V,Re=P-oe*V,k=Z-j*ge,G=X-oe*ge,U=k*Re-G*re,z=De*G-Xe*k,ue=re*Xe-Re*De;if(r){if(U<0||z<0||ue<0)return null}else if((U<0||z<0||ue<0)&&(U>0||z>0||ue>0))return null;const ee=U+z+ue;if(ee===0)return null;const de=me*(U*H+z*V+ue*ge);return(ee>0?de<0:de>0)?null:this.at(de/ee,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class A_ extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vu=new dt,Ir=new Gl,wo=new qi,Wu=new F,Eo=new F,To=new F,Ao=new F,kc=new F,Ro=new F,Xu=new F,Co=new F;class vi extends zt{constructor(e=new Kt,t=new A_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Ro.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(kc.fromBufferAttribute(d,e),a?Ro.addScaledVector(kc,h):Ro.addScaledVector(kc.sub(t),h))}t.add(Ro)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(s),Ir.copy(e.ray).recast(e.near),!(wo.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(wo,Wu)===null||Ir.origin.distanceToSquared(Wu)>(e.far-e.near)**2))&&(Vu.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Vu),!(i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,T=y;b<T;b+=3){const S=o.getX(b),_=o.getX(b+1),w=o.getX(b+2);r=Po(this,g,e,i,c,h,d,S,_,w),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const x=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);r=Po(this,a,e,i,c,h,d,x,y,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,T=y;b<T;b+=3){const S=b,_=b+1,w=b+2;r=Po(this,g,e,i,c,h,d,S,_,w),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const x=m,y=m+1,b=m+2;r=Po(this,a,e,i,c,h,d,x,y,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function R_(n,e,t,i,r,s,a,o){let l;if(e.side===Tn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Zr,o),l===null)return null;Co.copy(o),Co.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Co);return c<t.near||c>t.far?null:{distance:c,point:Co.clone(),object:n}}function Po(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Eo),n.getVertexPosition(l,To),n.getVertexPosition(c,Ao);const h=R_(n,e,t,i,Eo,To,Ao,Xu);if(h){const d=new F;qn.getBarycoord(Xu,Eo,To,Ao,d),r&&(h.uv=qn.getInterpolatedAttribute(r,o,l,c,d,new Me)),s&&(h.uv1=qn.getInterpolatedAttribute(s,o,l,c,d,new Me)),a&&(h.normal=qn.getInterpolatedAttribute(a,o,l,c,d,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new F,materialIndex:0};qn.getNormal(Eo,To,Ao,u.normal),h.face=u,h.barycoord=d}return h}const ha=new Pt,$u=new Pt,qu=new Pt,C_=new Pt,Zu=new dt,Lo=new F,Ic=new qi,Yu=new dt,Nc=new Gl;class BE extends vi{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Su,this.bindMatrix=new dt,this.bindMatrixInverse=new dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Er),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Lo),this.boundingBox.expandByPoint(Lo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Lo),this.boundingSphere.expandByPoint(Lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ic.copy(this.boundingSphere),Ic.applyMatrix4(r),e.ray.intersectsSphere(Ic)!==!1&&(Yu.copy(r).invert(),Nc.copy(e.ray).applyMatrix4(Yu),!(this.boundingBox!==null&&Nc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Pt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lv?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;$u.fromBufferAttribute(r.attributes.skinIndex,e),qu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ha.copy(t),t.set(0,0,0,0)):(ha.set(t.x,t.y,t.z,1),t.set(0,0,0)),ha.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const a=qu.getComponent(s);if(a!==0){const o=$u.getComponent(s);Zu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(C_.copy(ha).applyMatrix4(Zu),a)}}return t.isVector4&&(t.w=ha.w),t.applyMatrix4(this.bindMatrixInverse)}}class P_ extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ld extends on{constructor(e=null,t=1,i=1,r,s,a,o,l,c=an,h=an,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ku=new dt,L_=new dt;class Tm{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new dt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:L_;Ku.multiplyMatrices(o,t[s]),Ku.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Tm(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Ld(t,e,e,Zn,Bn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let a=t[s];a===void 0&&(We("Skeleton: No bone found with UUID:",s),a=new P_),this.bones.push(a),this.boneInverses.push(new dt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const a=t[r];e.bones.push(a.uuid);const o=i[r];e.boneInverses.push(o.toArray())}return e}}class Ju extends Hi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ps=new dt,ju=new dt,ko=[],Qu=new Er,k_=new dt,da=new vi,ua=new qi;class zE extends vi{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ju(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,k_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ps),Qu.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(Qu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ps),ua.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(i),e.ray.intersectsSphere(ua)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ps),ju.multiplyMatrices(i,ps),da.matrixWorld=ju,da.raycast(e,ko);for(let a=0,o=ko.length;a<o;a++){const l=ko[a];l.instanceId=s,l.object=this,t.push(l)}ko.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ju(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ld(new Float32Array(r*this.count),r,this.count,Sd,Bn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Nr=new qi,I_=new Me(.5,.5),Io=new F;class Fa{constructor(e=new or,t=new or,i=new or,r=new or,s=new or,a=new or){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],v=s[9],m=s[10],g=s[11],x=s[12],y=s[13],b=s[14],T=s[15];if(r[0].setComponents(c-a,f-h,g-p,T-x).normalize(),r[1].setComponents(c+a,f+h,g+p,T+x).normalize(),r[2].setComponents(c+o,f+d,g+v,T+y).normalize(),r[3].setComponents(c-o,f-d,g-v,T-y).normalize(),i)r[4].setComponents(l,u,m,b).normalize(),r[5].setComponents(c-l,f-u,g-m,T-b).normalize();else if(r[4].setComponents(c-l,f-u,g-m,T-b).normalize(),t===Yn)r[5].setComponents(c+l,f+u,g+m,T+b).normalize();else if(t===Da)r[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);const t=I_.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Io.x=r.normal.x>0?e.max.x:e.min.x,Io.y=r.normal.y>0?e.max.y:e.min.y,Io.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ef=new dt;class kd{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];ef.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Fa),i[r].setFromProjectionMatrix(ef,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Fa),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new kd().copy(this)}}class N_ extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const El=new F,Tl=new F,tf=new dt,fa=new Gl,No=new qi,Uc=new F,nf=new F;class Am extends zt{constructor(e=new Kt,t=new N_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)El.fromBufferAttribute(t,r-1),Tl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=El.distanceTo(Tl);e.setAttribute("lineDistance",new ct(i,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(r),No.radius+=s,e.ray.intersectsSphere(No)===!1)return;tf.copy(r).invert(),fa.copy(e.ray).applyMatrix4(tf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){const g=h.getX(v),x=h.getX(v+1),y=Uo(this,e,fa,l,g,x,v);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(f),g=Uo(this,e,fa,l,v,m,p-1);g&&t.push(g)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){const g=Uo(this,e,fa,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=Uo(this,e,fa,l,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Uo(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(El.fromBufferAttribute(o,r),Tl.fromBufferAttribute(o,s),t.distanceSqToSegment(El,Tl,Uc,nf)>i)return;Uc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Uc);if(!(c<e.near||c>e.far))return{distance:c,point:nf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const rf=new F,sf=new F;class HE extends Am{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)rf.fromBufferAttribute(t,r),sf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+rf.distanceTo(sf);e.setAttribute("lineDistance",new ct(i,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class GE extends Am{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class U_ extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const af=new dt,Xh=new Gl,Do=new qi,Oo=new F;class VE extends zt{constructor(e=new Kt,t=new U_){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(r),Do.radius+=s,e.ray.intersectsSphere(Do)===!1)return;af.copy(r).invert(),Xh.copy(e.ray).applyMatrix4(af);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,v=f;p<v;p++){const m=c.getX(p);Oo.fromBufferAttribute(d,m),of(Oo,m,l,r,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,v=f;p<v;p++)Oo.fromBufferAttribute(d,p),of(Oo,p,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function of(n,e,t,i,r,s,a){const o=Xh.distanceSqToPoint(n);if(o<t){const l=new F;Xh.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Rm extends on{constructor(e=[],t=Ds,i,r,s,a,o,l,c,h){super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class WE extends on{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bs extends on{constructor(e,t,i=mi,r,s,a,o=an,l=an,c,h=br,d=1){if(h!==br&&h!==ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Cm extends Bs{constructor(e,t=mi,i=Ds,r,s,a=an,o=an,l,c=br){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Pm extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ja extends Kt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function p(v,m,g,x,y,b,T,S,_,w,C){const A=b/_,L=T/w,H=b/2,W=T/2,P=S/2,V=_+1,Z=w+1;let X=0,ge=0;const j=new F;for(let oe=0;oe<Z;oe++){const me=oe*L-W;for(let De=0;De<V;De++){const Xe=De*A-H;j[v]=Xe*x,j[m]=me*y,j[g]=P,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[g]=S>0?1:-1,h.push(j.x,j.y,j.z),d.push(De/_),d.push(1-oe/w),X+=1}}for(let oe=0;oe<w;oe++)for(let me=0;me<_;me++){const De=u+me+V*oe,Xe=u+me+V*(oe+1),re=u+(me+1)+V*(oe+1),Re=u+(me+1)+V*oe;l.push(De,Xe,Re),l.push(Xe,re,Re),ge+=6}o.addGroup(f,ge,C),f+=ge,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Lm extends Kt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new F,h=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=i+d/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class km extends Kt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],d=[],u=[],f=[];let p=0;const v=[],m=i/2;let g=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function x(){const b=new F,T=new F;let S=0;const _=(t-e)/i;for(let w=0;w<=s;w++){const C=[],A=w/s,L=A*(t-e)+e;for(let H=0;H<=r;H++){const W=H/r,P=W*l+o,V=Math.sin(P),Z=Math.cos(P);T.x=L*V,T.y=-A*i+m,T.z=L*Z,d.push(T.x,T.y,T.z),b.set(V,_,Z).normalize(),u.push(b.x,b.y,b.z),f.push(W,1-A),C.push(p++)}v.push(C)}for(let w=0;w<r;w++)for(let C=0;C<s;C++){const A=v[C][w],L=v[C+1][w],H=v[C+1][w+1],W=v[C][w+1];(e>0||C!==0)&&(h.push(A,L,W),S+=3),(t>0||C!==s-1)&&(h.push(L,H,W),S+=3)}c.addGroup(g,S,0),g+=S}function y(b){const T=p,S=new Me,_=new F;let w=0;const C=b===!0?e:t,A=b===!0?1:-1;for(let H=1;H<=r;H++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;const L=p;for(let H=0;H<=r;H++){const P=H/r*l+o,V=Math.cos(P),Z=Math.sin(P);_.x=C*Z,_.y=m*A,_.z=C*V,d.push(_.x,_.y,_.z),u.push(0,A,0),S.x=V*.5+.5,S.y=Z*.5*A+.5,f.push(S.x,S.y),p++}for(let H=0;H<r;H++){const W=T+H,P=L+H;b===!0?h.push(P,P+1,W):h.push(P+1,P,W),w+=3}c.addGroup(g,w,b===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new km(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Id extends Kt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(s.slice(),3)),this.setAttribute("uv",new ct(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new F,b=new F,T=new F;for(let S=0;S<t.length;S+=3)f(t[S+0],y),f(t[S+1],b),f(t[S+2],T),l(y,b,T,x)}function l(x,y,b,T){const S=T+1,_=[];for(let w=0;w<=S;w++){_[w]=[];const C=x.clone().lerp(b,w/S),A=y.clone().lerp(b,w/S),L=S-w;for(let H=0;H<=L;H++)H===0&&w===S?_[w][H]=C:_[w][H]=C.clone().lerp(A,H/L)}for(let w=0;w<S;w++)for(let C=0;C<2*(S-w)-1;C++){const A=Math.floor(C/2);C%2===0?(u(_[w][A+1]),u(_[w+1][A]),u(_[w][A])):(u(_[w][A+1]),u(_[w+1][A+1]),u(_[w+1][A]))}}function c(x){const y=new F;for(let b=0;b<s.length;b+=3)y.x=s[b+0],y.y=s[b+1],y.z=s[b+2],y.normalize().multiplyScalar(x),s[b+0]=y.x,s[b+1]=y.y,s[b+2]=y.z}function h(){const x=new F;for(let y=0;y<s.length;y+=3){x.x=s[y+0],x.y=s[y+1],x.z=s[y+2];const b=m(x)/2/Math.PI+.5,T=g(x)/Math.PI+.5;a.push(b,1-T)}p(),d()}function d(){for(let x=0;x<a.length;x+=6){const y=a[x+0],b=a[x+2],T=a[x+4],S=Math.max(y,b,T),_=Math.min(y,b,T);S>.9&&_<.1&&(y<.2&&(a[x+0]+=1),b<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function f(x,y){const b=x*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function p(){const x=new F,y=new F,b=new F,T=new F,S=new Me,_=new Me,w=new Me;for(let C=0,A=0;C<s.length;C+=9,A+=6){x.set(s[C+0],s[C+1],s[C+2]),y.set(s[C+3],s[C+4],s[C+5]),b.set(s[C+6],s[C+7],s[C+8]),S.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),T.copy(x).add(y).add(b).divideScalar(3);const L=m(T);v(S,A+0,x,L),v(_,A+2,y,L),v(w,A+4,b,L)}}function v(x,y,b,T){T<0&&x.x===1&&(a[y]=x.x-1),b.x===0&&b.z===0&&(a[y]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Id(e.vertices,e.indices,e.radius,e.detail)}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const h=i[r],u=i[r+1]-h,f=(a-h)/u;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Me:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new F,r=[],s=[],a=[],o=new F,l=new dt;for(let f=0;f<=e;f++){const p=f/e;r[f]=this.getTangentAt(p,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ot(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ot(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Nd extends bi{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class D_ extends Nd{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ud(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,r(a,o,u,f)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const lf=new F,cf=new F,Dc=new Ud,Oc=new Ud,Fc=new Ud;class O_ extends bi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(cf.subVectors(r[0],r[1]).add(r[0]),c=cf);const d=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(lf.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=lf),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Dc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,m),Oc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,m),Fc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Oc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Fc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Dc.calc(l),Oc.calc(l),Fc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function hf(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function F_(n,e){const t=1-n;return t*t*e}function B_(n,e){return 2*(1-n)*n*e}function z_(n,e){return n*n*e}function Aa(n,e,t,i){return F_(n,e)+B_(n,t)+z_(n,i)}function H_(n,e){const t=1-n;return t*t*t*e}function G_(n,e){const t=1-n;return 3*t*t*n*e}function V_(n,e){return 3*(1-n)*n*n*e}function W_(n,e){return n*n*n*e}function Ra(n,e,t,i,r){return H_(n,e)+G_(n,t)+V_(n,i)+W_(n,r)}class Im extends bi{constructor(e=new Me,t=new Me,i=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Me){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ra(e,r.x,s.x,a.x,o.x),Ra(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class X_ extends bi{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ra(e,r.x,s.x,a.x,o.x),Ra(e,r.y,s.y,a.y,o.y),Ra(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Nm extends bi{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $_ extends bi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Um extends bi{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Aa(e,r.x,s.x,a.x),Aa(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dm extends bi{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Aa(e,r.x,s.x,a.x),Aa(e,r.y,s.y,a.y),Aa(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Om extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(hf(o,l.x,c.x,h.x,d.x),hf(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Me().fromArray(r))}return this}}var Al=Object.freeze({__proto__:null,ArcCurve:D_,CatmullRomCurve3:O_,CubicBezierCurve:Im,CubicBezierCurve3:X_,EllipseCurve:Nd,LineCurve:Nm,LineCurve3:$_,QuadraticBezierCurve:Um,QuadraticBezierCurve3:Dm,SplineCurve:Om});class q_ extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Al[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class df extends q_{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Nm(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Um(this.currentPoint.clone(),new Me(e,t),new Me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new Im(this.currentPoint.clone(),new Me(e,t),new Me(i,r),new Me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Om(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){const c=new Nd(e,t,i,r,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Fm extends df{constructor(e){super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new df().fromJSON(r))}return this}}function Z_(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Bm(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=Q_(n,e,s,t)),n.length>80*t){o=n[0],l=n[1];let h=o,d=l;for(let u=t;u<r;u+=t){const f=n[u],p=n[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ba(s,a,t,o,l,c,0),a}function Bm(n,e,t,i,r){let s;if(r===hx(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=uf(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=uf(a/i|0,n[a],n[a+1],s);return s&&zs(s,s.next)&&(Ha(s),s=s.next),s}function Kr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(zs(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Ha(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ba(n,e,t,i,r,s,a){if(!n)return;!a&&s&&rx(n,i,r,s);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?K_(n,i,r,s):Y_(n)){e.push(l.i,n.i,c.i),Ha(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=J_(Kr(n),e),Ba(n,e,t,i,r,s,2)):a===2&&j_(n,e,t,i,r,s):Ba(Kr(n),e,t,i,r,s,1);break}}}function Y_(n){const e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(r,s,a),d=Math.min(o,l,c),u=Math.max(r,s,a),f=Math.max(o,l,c);let p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&_a(r,o,s,l,a,c,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function K_(n,e,t,i){const r=n.prev,s=n,a=n.next;if(Ot(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),v=Math.max(o,l,c),m=Math.max(h,d,u),g=$h(f,p,e,t,i),x=$h(v,m,e,t,i);let y=n.prevZ,b=n.nextZ;for(;y&&y.z>=g&&b&&b.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==r&&y!==a&&_a(o,h,l,d,c,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==r&&b!==a&&_a(o,h,l,d,c,u,b.x,b.y)&&Ot(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==r&&y!==a&&_a(o,h,l,d,c,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=x;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==r&&b!==a&&_a(o,h,l,d,c,u,b.x,b.y)&&Ot(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function J_(n,e){let t=n;do{const i=t.prev,r=t.next.next;!zs(i,r)&&Hm(i,t,t.next,r)&&za(i,r)&&za(r,i)&&(e.push(i.i,t.i,r.i),Ha(t),Ha(t.next),t=n=r),t=t.next}while(t!==n);return Kr(t)}function j_(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ox(a,o)){let l=Gm(a,o);a=Kr(a,a.next),l=Kr(l,l.next),Ba(a,e,t,i,r,s,0),Ba(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Q_(n,e,t,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=Bm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(ax(c))}r.sort(ex);for(let s=0;s<r.length;s++)t=tx(r[s],t);return t}function ex(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function tx(n,e){const t=nx(n,e);if(!t)return e;const i=Gm(t,n);return Kr(i,i.next),Kr(t,t.next)}function nx(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,a;if(zs(n,t))return t;do{if(zs(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&zm(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);za(t,n)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&ix(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function ix(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function rx(n,e,t,i){let r=n;do r.z===0&&(r.z=$h(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,sx(r)}function sx(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function $h(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ax(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function zm(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function _a(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&zm(n,e,t,i,r,s,a,o)}function ox(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!lx(n,e)&&(za(n,e)&&za(e,n)&&cx(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||zs(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function zs(n,e){return n.x===e.x&&n.y===e.y}function Hm(n,e,t,i){const r=Bo(Ot(n,e,t)),s=Bo(Ot(n,e,i)),a=Bo(Ot(t,i,n)),o=Bo(Ot(t,i,e));return!!(r!==s&&a!==o||r===0&&Fo(n,t,e)||s===0&&Fo(n,i,e)||a===0&&Fo(t,n,i)||o===0&&Fo(t,e,i))}function Fo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Bo(n){return n>0?1:n<0?-1:0}function lx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Hm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function za(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function cx(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Gm(n,e){const t=qh(n.i,n.x,n.y),i=qh(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function uf(n,e,t,i){const r=qh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ha(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hx(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class dx{static triangulate(e,t,i=2){return Z_(e,t,i)}}class Ni{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Ni.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];ff(e),pf(i,e);let a=e.length;t.forEach(ff);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,pf(i,t[l]);const o=dx.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function ff(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function pf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Vm extends Kt{constructor(e=new Fm([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new ct(r,3)),this.setAttribute("uv",new ct(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:ux;let y,b=!1,T,S,_,w;if(g){y=g.getSpacedPoints(h),b=!0,u=!1;const Y=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,Y),S=new F,_=new F,w=new F}u||(m=0,f=0,p=0,v=0);const C=o.extractPoints(c);let A=C.shape;const L=C.holes;if(!Ni.isClockWise(A)){A=A.reverse();for(let Y=0,pe=L.length;Y<pe;Y++){const he=L[Y];Ni.isClockWise(he)&&(L[Y]=he.reverse())}}function W(Y){const he=10000000000000001e-36;let Se=Y[0];for(let ve=1;ve<=Y.length;ve++){const ke=ve%Y.length,ye=Y[ke],Be=ye.x-Se.x,Ye=ye.y-Se.y,tt=Be*Be+Ye*Ye,O=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(Se.x),Math.abs(Se.y)),wt=he*O*O;if(tt<=wt){Y.splice(ke,1),ve--;continue}Se=ye}}W(A),L.forEach(W);const P=L.length,V=A;for(let Y=0;Y<P;Y++){const pe=L[Y];A=A.concat(pe)}function Z(Y,pe,he){return pe||nt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(pe,he)}const X=A.length;function ge(Y,pe,he){let Se,ve,ke;const ye=Y.x-pe.x,Be=Y.y-pe.y,Ye=he.x-Y.x,tt=he.y-Y.y,O=ye*ye+Be*Be,wt=ye*tt-Be*Ye;if(Math.abs(wt)>Number.EPSILON){const Qe=Math.sqrt(O),gt=Math.sqrt(Ye*Ye+tt*tt),Te=pe.x-Be/Qe,Lt=pe.y+ye/Qe,Ve=he.x-tt/gt,qe=he.y+Ye/gt,R=((Ve-Te)*tt-(qe-Lt)*Ye)/(ye*tt-Be*Ye);Se=Te+ye*R-Y.x,ve=Lt+Be*R-Y.y;const M=Se*Se+ve*ve;if(M<=2)return new Me(Se,ve);ke=Math.sqrt(M/2)}else{let Qe=!1;ye>Number.EPSILON?Ye>Number.EPSILON&&(Qe=!0):ye<-Number.EPSILON?Ye<-Number.EPSILON&&(Qe=!0):Math.sign(Be)===Math.sign(tt)&&(Qe=!0),Qe?(Se=-Be,ve=ye,ke=Math.sqrt(O)):(Se=ye,ve=Be,ke=Math.sqrt(O/2))}return new Me(Se/ke,ve/ke)}const j=[];for(let Y=0,pe=V.length,he=pe-1,Se=Y+1;Y<pe;Y++,he++,Se++)he===pe&&(he=0),Se===pe&&(Se=0),j[Y]=ge(V[Y],V[he],V[Se]);const oe=[];let me,De=j.concat();for(let Y=0,pe=P;Y<pe;Y++){const he=L[Y];me=[];for(let Se=0,ve=he.length,ke=ve-1,ye=Se+1;Se<ve;Se++,ke++,ye++)ke===ve&&(ke=0),ye===ve&&(ye=0),me[Se]=ge(he[Se],he[ke],he[ye]);oe.push(me),De=De.concat(me)}let Xe;if(m===0)Xe=Ni.triangulateShape(V,L);else{const Y=[],pe=[];for(let he=0;he<m;he++){const Se=he/m,ve=f*Math.cos(Se*Math.PI/2),ke=p*Math.sin(Se*Math.PI/2)+v;for(let ye=0,Be=V.length;ye<Be;ye++){const Ye=Z(V[ye],j[ye],ke);z(Ye.x,Ye.y,-ve),Se===0&&Y.push(Ye)}for(let ye=0,Be=P;ye<Be;ye++){const Ye=L[ye];me=oe[ye];const tt=[];for(let O=0,wt=Ye.length;O<wt;O++){const Qe=Z(Ye[O],me[O],ke);z(Qe.x,Qe.y,-ve),Se===0&&tt.push(Qe)}Se===0&&pe.push(tt)}}Xe=Ni.triangulateShape(Y,pe)}const re=Xe.length,Re=p+v;for(let Y=0;Y<X;Y++){const pe=u?Z(A[Y],De[Y],Re):A[Y];b?(_.copy(T.normals[0]).multiplyScalar(pe.x),S.copy(T.binormals[0]).multiplyScalar(pe.y),w.copy(y[0]).add(_).add(S),z(w.x,w.y,w.z)):z(pe.x,pe.y,0)}for(let Y=1;Y<=h;Y++)for(let pe=0;pe<X;pe++){const he=u?Z(A[pe],De[pe],Re):A[pe];b?(_.copy(T.normals[Y]).multiplyScalar(he.x),S.copy(T.binormals[Y]).multiplyScalar(he.y),w.copy(y[Y]).add(_).add(S),z(w.x,w.y,w.z)):z(he.x,he.y,d/h*Y)}for(let Y=m-1;Y>=0;Y--){const pe=Y/m,he=f*Math.cos(pe*Math.PI/2),Se=p*Math.sin(pe*Math.PI/2)+v;for(let ve=0,ke=V.length;ve<ke;ve++){const ye=Z(V[ve],j[ve],Se);z(ye.x,ye.y,d+he)}for(let ve=0,ke=L.length;ve<ke;ve++){const ye=L[ve];me=oe[ve];for(let Be=0,Ye=ye.length;Be<Ye;Be++){const tt=Z(ye[Be],me[Be],Se);b?z(tt.x,tt.y+y[h-1].y,y[h-1].x+he):z(tt.x,tt.y,d+he)}}}k(),G();function k(){const Y=r.length/3;if(u){let pe=0,he=X*pe;for(let Se=0;Se<re;Se++){const ve=Xe[Se];ue(ve[2]+he,ve[1]+he,ve[0]+he)}pe=h+m*2,he=X*pe;for(let Se=0;Se<re;Se++){const ve=Xe[Se];ue(ve[0]+he,ve[1]+he,ve[2]+he)}}else{for(let pe=0;pe<re;pe++){const he=Xe[pe];ue(he[2],he[1],he[0])}for(let pe=0;pe<re;pe++){const he=Xe[pe];ue(he[0]+X*h,he[1]+X*h,he[2]+X*h)}}i.addGroup(Y,r.length/3-Y,0)}function G(){const Y=r.length/3;let pe=0;U(V,pe),pe+=V.length;for(let he=0,Se=L.length;he<Se;he++){const ve=L[he];U(ve,pe),pe+=ve.length}i.addGroup(Y,r.length/3-Y,1)}function U(Y,pe){let he=Y.length;for(;--he>=0;){const Se=he;let ve=he-1;ve<0&&(ve=Y.length-1);for(let ke=0,ye=h+m*2;ke<ye;ke++){const Be=X*ke,Ye=X*(ke+1),tt=pe+Se+Be,O=pe+ve+Be,wt=pe+ve+Ye,Qe=pe+Se+Ye;ee(tt,O,wt,Qe)}}}function z(Y,pe,he){l.push(Y),l.push(pe),l.push(he)}function ue(Y,pe,he){de(Y),de(pe),de(he);const Se=r.length/3,ve=x.generateTopUV(i,r,Se-3,Se-2,Se-1);xe(ve[0]),xe(ve[1]),xe(ve[2])}function ee(Y,pe,he,Se){de(Y),de(pe),de(Se),de(pe),de(he),de(Se);const ve=r.length/3,ke=x.generateSideWallUV(i,r,ve-6,ve-3,ve-2,ve-1);xe(ke[0]),xe(ke[1]),xe(ke[3]),xe(ke[1]),xe(ke[2]),xe(ke[3])}function de(Y){r.push(l[Y*3+0]),r.push(l[Y*3+1]),r.push(l[Y*3+2])}function xe(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return fx(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Al[r.type]().fromJSON(r)),new Vm(i,e.options)}}const ux={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new Me(s,a),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[r*3],f=e[r*3+1],p=e[r*3+2],v=e[s*3],m=e[s*3+1],g=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-d),new Me(u,1-p),new Me(v,1-g)]:[new Me(o,1-l),new Me(h,1-d),new Me(f,1-p),new Me(m,1-g)]}};function fx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Wm extends Id{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wm(e.radius,e.detail)}}class Xm extends Kt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ot(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/t,d=new F,u=new Me,f=new F,p=new F,v=new F;let m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let x=0;x<=t;x++){const y=i+x*h*r,b=Math.sin(y),T=Math.cos(y);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*b,d.y=e[S].y,d.z=e[S].x*T,a.push(d.x,d.y,d.z),u.x=x/t,u.y=S/(e.length-1),o.push(u.x,u.y);const _=l[3*S+0]*b,w=l[3*S+1],C=l[3*S+0]*T;c.push(_,w,C)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){const b=y+x*e.length,T=b,S=b+e.length,_=b+e.length+1,w=b+1;s.push(T,S,w),s.push(_,w,S)}this.setIndex(s),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xm(e.points,e.segments,e.phiStart,e.phiLength)}}class Vl extends Kt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const x=g*u-a;for(let y=0;y<c;y++){const b=y*d-s;p.push(b,-x,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const y=x+c*g,b=x+c*(g+1),T=x+1+c*(g+1),S=x+1+c*g;f.push(y,b,S),f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.width,e.height,e.widthSegments,e.heightSegments)}}class $m extends Kt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/r,f=new F,p=new Me;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){const g=s+m/i*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<r;v++){const m=v*(i+1);for(let g=0;g<i;g++){const x=g+m,y=x,b=x+i+1,T=x+i+2,S=x+1;o.push(y,b,S),o.push(b,T,S)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $m(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class qm extends Kt{constructor(e=new Fm([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(s,3)),this.setAttribute("uv",new ct(a,2));function c(h){const d=r.length/3,u=h.extractPoints(t);let f=u.shape;const p=u.holes;Ni.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){const x=p[m];Ni.isClockWise(x)===!0&&(p[m]=x.reverse())}const v=Ni.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){const x=p[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){const x=f[m];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){const x=v[m],y=x[0]+d,b=x[1]+d,T=x[2]+d;i.push(y,b,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return px(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=t[e.shapes[r]];i.push(a)}return new qm(i,e.curveSegments)}}function px(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Zm extends Kt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new F,u=new F,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){const x=[],y=g/i,b=a+y*o,T=e*Math.cos(b),S=Math.sqrt(e*e-T*T);let _=0;g===0&&a===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const C=w/t,A=r+C*s;d.x=-S*Math.cos(A),d.y=T,d.z=S*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(C+_,1-y),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){const y=h[g][x+1],b=h[g][x],T=h[g+1][x],S=h[g+1][x+1];(g!==0||a>0)&&f.push(y,b,S),(g!==i-1||l<Math.PI)&&f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ym extends Kt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],h=[],d=[],u=new F,f=new F,p=new F;for(let v=0;v<=i;v++){const m=a+v/i*o;for(let g=0;g<=r;g++){const x=g/r*s;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/r),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=r;m++){const g=(r+1)*v+m-1,x=(r+1)*(v-1)+m-1,y=(r+1)*(v-1)+m,b=(r+1)*v+m;l.push(g,x,b),l.push(x,y,b)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ym(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Km extends Kt{constructor(e=new Dm(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,l=new F,c=new Me;let h=new F;const d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function v(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),x(),g()}function m(y){h=e.getPointAt(y/t,h);const b=a.normals[y],T=a.binormals[y];for(let S=0;S<=r;S++){const _=S/r*Math.PI*2,w=Math.sin(_),C=-Math.cos(_);l.x=C*b.x+w*T.x,l.y=C*b.y+w*T.y,l.z=C*b.z+w*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let b=1;b<=r;b++){const T=(r+1)*(y-1)+(b-1),S=(r+1)*y+(b-1),_=(r+1)*y+b,w=(r+1)*(y-1)+b;p.push(T,S,w),p.push(S,_,w)}}function x(){for(let y=0;y<=t;y++)for(let b=0;b<=r;b++)c.x=y/t,c.y=b/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Km(new Al[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class XE extends Zi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new rt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function Hs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(mf(r))r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(mf(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function bn(n){const e={};for(let t=0;t<n.length;t++){const i=Hs(n[t]);for(const r in i)e[r]=i[r]}return e}function mf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const gx={clone:Hs,merge:bn};var vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_x=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jr extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vx,this.fragmentShader=_x,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=mx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new st().fromArray(r.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class xx extends Jr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bx extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $E extends bx{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class qE extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=xd,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yx extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mx extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function lr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Sx(n){function e(r,s){return n[r]-n[s]}const t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function gf(n,e,t){const i=n.length,r=new n.constructor(i);for(let s=0,a=0;a!==i;++s){const o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=n[o+l]}return r}function wx(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=n[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=n[r++];while(s!==void 0)}class ja{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Ex extends ja{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(e,t,i){const r=this.parameterPositions;let s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tu:s=e,o=2*t-i;break;case Au:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:a=e,l=2*i-t;break;case Au:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}const c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,y=(-1-f)*m+(1.5+f)*v+.5*p,b=f*m-f*v;for(let T=0;T!==o;++T)s[T]=g*a[h+T]+x*a[c+T]+y*a[l+T]+b*a[d+T];return s}}class Tx extends ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}}class Ax extends ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class Rx extends ja{interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){const p=(i-t)/(r-t),v=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*v+a[l+m]*p;return s}const u=o*2,f=e-1;for(let p=0;p!==o;++p){const v=a[c+p],m=a[l+p],g=f*u+p*2,x=d[g],y=d[g+1],b=e*u+p*2,T=h[b],S=h[b+1],_=Px(i,t,x,T,r);s[p]=jm(_,v,y,S,m)}return s}}function jm(n,e,t,i,r){const s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function Cx(n,e,t,i,r){const s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Px(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){const o=jm(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;const l=Cx(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}class ti{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),xa(e.settings)&&(i.settings={inTangents:lr(e.settings.inTangents,Array),outTangents:lr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ax(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ex(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Rx(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bl:t=this.InterpolantFactoryMethodDiscrete;break;case Wh:t=this.InterpolantFactoryMethodLinear;break;case dc:t=this.InterpolantFactoryMethodSmooth;break;case wu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bl;case this.InterpolantFactoryMethodLinear:return Wh;case this.InterpolantFactoryMethodSmooth:return dc;case this.InterpolantFactoryMethodBezier:return wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;xa(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;xa(this.settings)&&(_f(this.settings.inTangents,e),_f(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,r=i.length;let s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,s=i.length;s===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){nt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Vv(r))for(let o=0,l=r.length;o!==l;++o){const c=r[o];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===dc,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{const d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){const v=t[d+p];if(v!==t[u+p]||v!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,xa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}}function vf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function _f(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Wh;class qs extends ti{constructor(e,t,i){super(e,t,i)}}qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=bl;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;class Qm extends ti{constructor(e,t,i,r){super(e,t,i,r)}}Qm.prototype.ValueTypeName="color";class Dd extends ti{constructor(e,t,i,r){super(e,t,i,r)}}Dd.prototype.ValueTypeName="number";class Lx extends ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t);let c=e*o;for(let h=c+o;c!==h;c+=4)wr.slerpFlat(s,0,a,c-o,a,c,l);return s}}class Od extends ti{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Lx(this.times,this.values,this.getValueSize(),e)}}Od.prototype.ValueTypeName="quaternion";Od.prototype.InterpolantFactoryMethodSmooth=void 0;class Zs extends ti{constructor(e,t,i){super(e,t,i)}}Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=bl;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class eg extends ti{constructor(e,t,i,r){super(e,t,i,r)}}eg.prototype.ValueTypeName="vector";class ZE{constructor(e="",t=-1,i=[],r=Iv){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Ix(i[a]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(ti.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=Sx(l);l=gf(l,1,h),c=gf(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Dd(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(s);if(h&&h.length>1){const d=h[1];let u=r[d];u||(r[d]=u=[]),u.push(c)}}const a=[];for(const o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,r=e.length;i!==r;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function kx(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Dd;case"vector":case"vector2":case"vector3":case"vector4":return eg;case"color":return Qm;case"quaternion":return Od;case"bool":case"boolean":return qs;case"string":return Zs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Ix(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=kx(n.type);if(n.times===void 0){const i=[],r=[];wx(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),xa(n.settings)&&(t.settings={inTangents:lr(n.settings.inTangents,Float32Array),outTangents:lr(n.settings.outTangents,Float32Array)}),t}const Ui={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(xf(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!xf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function xf(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Nx{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ux=new Nx;class Qa{constructor(e){this.manager=e!==void 0?e:Ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ci={};class Dx extends Error{constructor(e,t){super(e),this.response=t}}class YE extends Qa{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Ui.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:i,onError:r});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ci[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0;let v=0;const m=new ReadableStream({start(g){x();function x(){d.read().then(({done:y,value:b})=>{if(y)g.close();else{v+=b.byteLength;const T=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let S=0,_=h.length;S<_;S++){const w=h[S];w.onProgress&&w.onProgress(T)}g.enqueue(b),x()}},y=>{g.error(y)})}}});return new Response(m)}else throw new Dx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ui.add(`file:${e}`,c);const h=Ci[e];delete Ci[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Ci[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ci[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ms=new WeakMap;class Ox extends Qa{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Ui.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=ms.get(a);d===void 0&&(d=[],ms.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=Oa("img");function l(){h(),t&&t(this);const d=ms.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}ms.delete(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),Ui.remove(`image:${e}`);const u=ms.get(this)||[];for(let f=0;f<u.length;f++){const p=u[f];p.onError&&p.onError(d)}ms.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ui.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class KE extends Qa{constructor(e){super(e)}load(e,t,i,r){const s=new on,a=new Ox(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Wl extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class JE extends Wl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Bc=new dt,bf=new F,yf=new F;class Fd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fa,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(bf),yf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Bc,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Da||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zo=new F,Ho=new wr,ni=new F;class tg extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zo,Ho,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Ho,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(zo,Ho,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Ho,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const nr=new F,Mf=new Me,Sf=new Me;class Un extends tg{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,Sf),t.subVectors(Sf,Mf)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ea*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Fx extends Fd{constructor(){super(new Un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Fs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class jE extends Wl{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Fx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Bx extends Fd{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}}class QE extends Wl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Bx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ng extends tg{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class zx extends Fd{constructor(){super(new ng(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eT extends Wl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new zx}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class tT{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const zc=new WeakMap;class nT extends Qa{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Ui.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{zc.has(a)===!0?(r&&r(zc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ui.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),zc.set(l,c),Ui.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ui.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const gs=-90,vs=1;class Zh extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Un(gs,vs,e,t);r.layers=this.layers,this.add(r);const s=new Un(gs,vs,e,t);s.layers=this.layers,this.add(s);const a=new Un(gs,vs,e,t);a.layers=this.layers,this.add(a);const o=new Un(gs,vs,e,t);o.layers=this.layers,this.add(o);const l=new Un(gs,vs,e,t);l.layers=this.layers,this.add(l);const c=new Un(gs,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Hx extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Bd="\\[\\]\\.:\\/",Gx=new RegExp("["+Bd+"]","g"),zd="[^"+Bd+"]",Vx="[^"+Bd.replace("\\.","")+"]",Wx=/((?:WC+[\/:])*)/.source.replace("WC",zd),Xx=/(WCOD+)?/.source.replace("WCOD",Vx),$x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zd),qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zd),Zx=new RegExp("^"+Wx+Xx+$x+qx+"$"),Yx=["material","materials","bones","map"];class Kx{constructor(e,t,i){const r=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class Et{constructor(e,t,i){this.path=t,this.parsedPath=i||Et.parseTrackName(t),this.node=Et.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Et.Composite(e,t,i):new Et(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gx,"")}static parseTrackName(e){const t=Zx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=i.nodeName.substring(r+1);Yx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=Et.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[r];if(a===void 0){const c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Et.Composite=Kx;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class iT{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ot(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class rT extends Sr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function wf(n,e,t,i){const r=Jx(i);switch(t){case hm:return n*e;case Sd:return n*e/r.components*r.byteLength;case wd:return n*e/r.components*r.byteLength;case Yr:return n*e*2/r.components*r.byteLength;case Ed:return n*e*2/r.components*r.byteLength;case dm:return n*e*3/r.components*r.byteLength;case Zn:return n*e*4/r.components*r.byteLength;case Td:return n*e*4/r.components*r.byteLength;case il:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sl:case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mh:case vh:return Math.max(n,16)*Math.max(e,8)/4;case ph:case gh:return Math.max(n,8)*Math.max(e,8)/2;case _h:case xh:case yh:case Mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bh:case _l:case Sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Th:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fh:case Bh:case zh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hh:case Gh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xl:case Vh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jx(n){switch(n){case Ln:case am:return{byteLength:1,components:1};case Ua:case om:case gi:return{byteLength:2,components:1};case yd:case Md:return{byteLength:2,components:4};case mi:case bd:case Bn:return{byteLength:4,components:1};case lm:case cm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_d}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_d);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ig(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function jx(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eb=`#ifdef USE_ALPHAHASH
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
#endif`,tb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ib=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sb=`#ifdef USE_AOMAP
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
#endif`,ab=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ob=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,lb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,db=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ub=`#ifdef USE_IRIDESCENCE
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
#endif`,fb=`#ifdef USE_BUMPMAP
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
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Mb=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Sb=`vec3 transformedNormal = objectNormal;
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
#endif`,wb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ab=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Lb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kb=`#ifdef USE_ENVMAP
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
#endif`,Ib=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ub=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Db=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ob=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bb=`#ifdef USE_GRADIENTMAP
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
}`,zb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vb=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Wb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Kb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jb=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ey=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ly=`#if defined( USE_POINTS_UV )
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
#endif`,cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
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
#endif`,my=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,My=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Oy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,zy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hy=`#ifdef USE_SKINNING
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
#endif`,Gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$y=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qy=`uniform sampler2D t2D;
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`#include <common>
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
}`,sM=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,aM=`#define DISTANCE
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
}`,oM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hM=`uniform float scale;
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
}`,dM=`uniform vec3 diffuse;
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
}`,uM=`#include <common>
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
}`,fM=`uniform vec3 diffuse;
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
}`,pM=`#define LAMBERT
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
}`,mM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,gM=`#define MATCAP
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
}`,vM=`#define MATCAP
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
}`,_M=`#define NORMAL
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
}`,xM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bM=`#define PHONG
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
}`,yM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,MM=`#define STANDARD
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
}`,SM=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,wM=`#define TOON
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
}`,EM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,TM=`uniform float size;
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
}`,AM=`uniform vec3 diffuse;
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
}`,RM=`#include <common>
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
}`,CM=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,PM=`uniform float rotation;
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
}`,LM=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Qx,alphahash_pars_fragment:eb,alphamap_fragment:tb,alphamap_pars_fragment:nb,alphatest_fragment:ib,alphatest_pars_fragment:rb,aomap_fragment:sb,aomap_pars_fragment:ab,batching_pars_vertex:ob,batching_vertex:lb,begin_vertex:cb,beginnormal_vertex:hb,bsdfs:db,iridescence_fragment:ub,bumpmap_pars_fragment:fb,clipping_planes_fragment:pb,clipping_planes_pars_fragment:mb,clipping_planes_pars_vertex:gb,clipping_planes_vertex:vb,color_fragment:_b,color_pars_fragment:xb,color_pars_vertex:bb,color_vertex:yb,common:Mb,defaultnormal_vertex:Sb,displacementmap_pars_vertex:wb,displacementmap_vertex:Eb,emissivemap_fragment:Tb,emissivemap_pars_fragment:Ab,colorspace_fragment:Rb,colorspace_pars_fragment:Cb,envmap_fragment:Pb,envmap_common_pars_fragment:Lb,envmap_pars_fragment:kb,envmap_pars_vertex:Ib,envmap_physical_pars_fragment:Wb,envmap_vertex:Nb,fog_vertex:Ub,fog_pars_vertex:Db,fog_fragment:Ob,fog_pars_fragment:Fb,gradientmap_pars_fragment:Bb,lightmap_pars_fragment:zb,lights_lambert_fragment:Hb,lights_lambert_pars_fragment:Gb,lights_pars_begin:Vb,lights_toon_fragment:Xb,lights_toon_pars_fragment:$b,lights_phong_fragment:qb,lights_phong_pars_fragment:Zb,lights_physical_fragment:Yb,lights_physical_pars_fragment:Kb,lights_fragment_begin:Jb,lights_fragment_maps:jb,lights_fragment_end:Qb,lightprobes_pars_fragment:ey,logdepthbuf_fragment:ty,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:ry,map_fragment:sy,map_pars_fragment:ay,map_particle_fragment:oy,map_particle_pars_fragment:ly,metalnessmap_fragment:cy,metalnessmap_pars_fragment:hy,morphinstance_vertex:dy,morphcolor_vertex:uy,morphnormal_vertex:fy,morphtarget_pars_vertex:py,morphtarget_vertex:my,normal_fragment_begin:gy,normal_fragment_maps:vy,normal_pars_fragment:_y,normal_pars_vertex:xy,normal_vertex:by,normalmap_pars_fragment:yy,clearcoat_normal_fragment_begin:My,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:wy,iridescence_pars_fragment:Ey,opaque_fragment:Ty,packing:Ay,premultiplied_alpha_fragment:Ry,project_vertex:Cy,dithering_fragment:Py,dithering_pars_fragment:Ly,roughnessmap_fragment:ky,roughnessmap_pars_fragment:Iy,shadowmap_pars_fragment:Ny,shadowmap_pars_vertex:Uy,shadowmap_vertex:Dy,shadowmask_pars_fragment:Oy,skinbase_vertex:Fy,skinning_pars_vertex:By,skinning_vertex:zy,skinnormal_vertex:Hy,specularmap_fragment:Gy,specularmap_pars_fragment:Vy,tonemapping_fragment:Wy,tonemapping_pars_fragment:Xy,transmission_fragment:$y,transmission_pars_fragment:qy,uv_pars_fragment:Zy,uv_pars_vertex:Yy,uv_vertex:Ky,worldpos_vertex:Jy,background_vert:jy,background_frag:Qy,backgroundCube_vert:eM,backgroundCube_frag:tM,cube_vert:nM,cube_frag:iM,depth_vert:rM,depth_frag:sM,distance_vert:aM,distance_frag:oM,equirect_vert:lM,equirect_frag:cM,linedashed_vert:hM,linedashed_frag:dM,meshbasic_vert:uM,meshbasic_frag:fM,meshlambert_vert:pM,meshlambert_frag:mM,meshmatcap_vert:gM,meshmatcap_frag:vM,meshnormal_vert:_M,meshnormal_frag:xM,meshphong_vert:bM,meshphong_frag:yM,meshphysical_vert:MM,meshphysical_frag:SM,meshtoon_vert:wM,meshtoon_frag:EM,points_vert:TM,points_frag:AM,shadow_vert:RM,shadow_frag:CM,sprite_vert:PM,sprite_frag:LM},Ie={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ai={basic:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:bn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:bn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new rt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:bn([Ie.points,Ie.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:bn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:bn([Ie.common,Ie.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:bn([Ie.sprite,Ie.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:bn([Ie.common,Ie.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:bn([Ie.lights,Ie.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ai.physical={uniforms:bn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const Go={r:0,b:0,g:0},kM=new dt,rg=new st;rg.set(-1,0,0,0,1,0,0,0,1);function IM(n,e,t,i,r,s){const a=new rt(0);let o=r===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const b=x.backgroundBlurriness>0;y=e.get(y,b)}return y}function p(x){let y=!1;const b=f(x);b===null?m(a,o):b&&b.isColor&&(m(b,1),y=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,y){const b=f(y);b&&b.isCubeTexture?(c===void 0&&(c=new vi(new Ja(1,1,1),new Jr({name:"BackgroundCubeMaterial",uniforms:Hs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kM.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rg),c.material.toneMapped=mt.getTransfer(b.colorSpace)!==St,(h!==b||d!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new vi(new Vl(2,2),new Jr({name:"BackgroundMaterial",uniforms:Hs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=mt.getTransfer(b.colorSpace)!==St,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Go,Jm(n)),t.buffers.color.setClear(Go.r,Go.g,Go.b,y,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:v,dispose:g}}function NM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,a=!1;function o(L,H,W,P,V){let Z=!1;const X=d(L,P,W,H);s!==X&&(s=X,c(s.object)),Z=f(L,P,W,V),Z&&p(L,P,W,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(L,H,W,P),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function d(L,H,W,P){const V=P.wireframe===!0;let Z=i[H.id];Z===void 0&&(Z={},i[H.id]=Z);const X=L.isInstancedMesh===!0?L.id:0;let ge=Z[X];ge===void 0&&(ge={},Z[X]=ge);let j=ge[W.id];j===void 0&&(j={},ge[W.id]=j);let oe=j[V];return oe===void 0&&(oe=u(l()),j[V]=oe),oe}function u(L){const H=[],W=[],P=[];for(let V=0;V<t;V++)H[V]=0,W[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:W,attributeDivisors:P,object:L,attributes:{},index:null}}function f(L,H,W,P){const V=s.attributes,Z=H.attributes;let X=0;const ge=W.getAttributes();for(const j in ge)if(ge[j].location>=0){const me=V[j];let De=Z[j];if(De===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(De=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(De=L.instanceColor)),me===void 0||me.attribute!==De||De&&me.data!==De.data)return!0;X++}return s.attributesNum!==X||s.index!==P}function p(L,H,W,P){const V={},Z=H.attributes;let X=0;const ge=W.getAttributes();for(const j in ge)if(ge[j].location>=0){let me=Z[j];me===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(me=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(me=L.instanceColor));const De={};De.attribute=me,me&&me.data&&(De.data=me.data),V[j]=De,X++}s.attributes=V,s.attributesNum=X,s.index=P}function v(){const L=s.newAttributes;for(let H=0,W=L.length;H<W;H++)L[H]=0}function m(L){g(L,0)}function g(L,H){const W=s.newAttributes,P=s.enabledAttributes,V=s.attributeDivisors;W[L]=1,P[L]===0&&(n.enableVertexAttribArray(L),P[L]=1),V[L]!==H&&(n.vertexAttribDivisor(L,H),V[L]=H)}function x(){const L=s.newAttributes,H=s.enabledAttributes;for(let W=0,P=H.length;W<P;W++)H[W]!==L[W]&&(n.disableVertexAttribArray(W),H[W]=0)}function y(L,H,W,P,V,Z,X){X===!0?n.vertexAttribIPointer(L,H,W,V,Z):n.vertexAttribPointer(L,H,W,P,V,Z)}function b(L,H,W,P){v();const V=P.attributes,Z=W.getAttributes(),X=H.defaultAttributeValues;for(const ge in Z){const j=Z[ge];if(j.location>=0){let oe=V[ge];if(oe===void 0&&(ge==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),ge==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor)),oe!==void 0){const me=oe.normalized,De=oe.itemSize,Xe=e.get(oe);if(Xe===void 0)continue;const re=Xe.buffer,Re=Xe.type,k=Xe.bytesPerElement,G=Re===n.INT||Re===n.UNSIGNED_INT||oe.gpuType===bd;if(oe.isInterleavedBufferAttribute){const U=oe.data,z=U.isInterleavedBuffer===!0?U.stride:U.itemSize,ue=oe.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let ee=0;ee<j.locationSize;ee++)g(j.location+ee,U.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ee=0;ee<j.locationSize;ee++)m(j.location+ee);n.bindBuffer(n.ARRAY_BUFFER,re);for(let ee=0;ee<j.locationSize;ee++)y(j.location+ee,De/j.locationSize,Re,me,z*k,(ue+De/j.locationSize*ee)*k,G)}else{if(oe.isInstancedBufferAttribute){for(let U=0;U<j.locationSize;U++)g(j.location+U,oe.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let U=0;U<j.locationSize;U++)m(j.location+U);n.bindBuffer(n.ARRAY_BUFFER,re);for(let U=0;U<j.locationSize;U++)y(j.location+U,De/j.locationSize,Re,me,De*k,De/j.locationSize*U*k,G)}}else if(X!==void 0){const me=X[ge];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(j.location,me);break;case 3:n.vertexAttrib3fv(j.location,me);break;case 4:n.vertexAttrib4fv(j.location,me);break;default:n.vertexAttrib1fv(j.location,me)}}}}x()}function T(){C();for(const L in i){const H=i[L];for(const W in H){const P=H[W];for(const V in P){const Z=P[V];for(const X in Z)h(Z[X].object),delete Z[X];delete P[V]}}delete i[L]}}function S(L){if(i[L.id]===void 0)return;const H=i[L.id];for(const W in H){const P=H[W];for(const V in P){const Z=P[V];for(const X in Z)h(Z[X].object),delete Z[X];delete P[V]}}delete i[L.id]}function _(L){for(const H in i){const W=i[H];for(const P in W){const V=W[P];if(V[L.id]===void 0)continue;const Z=V[L.id];for(const X in Z)h(Z[X].object),delete Z[X];delete V[L.id]}}}function w(L){for(const H in i){const W=i[H],P=L.isInstancedMesh===!0?L.id:0,V=W[P];if(V!==void 0){for(const Z in V){const X=V[Z];for(const ge in X)h(X[ge].object),delete X[ge];delete V[Z]}delete W[P],Object.keys(W).length===0&&delete i[H]}}}function C(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function UM(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function DM(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Zn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const w=_===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Ln&&_!==Bn&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,maxSamples:T,samples:S}}function OM(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new or,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!r||p===null||p.length===0||s&&!m)s?h(null):c();else{const x=s?0:i,y=x*4;let b=g.clippingState||null;l.value=b,b=h(p,u,y,f);for(let T=0;T!==y;++T)b[T]=t[T];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=f+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,b=f;y!==v;++y,b+=4)a.copy(d[y]).applyMatrix4(x,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class Hd extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Rm(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ja(5,5,5),s=new Jr({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Cs});s.uniforms.tEquirect.value=t;const a=new vi(r,s),o=t.minFilter;return t.minFilter===dr&&(t.minFilter=wn),new Zh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Ef=256,FM=3,BM=20,sg=256,ag=16,zM=3,HM=new F,GM=new rt;class Rl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zh(1,10,null),this._boxMesh=new vi(new Ja(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=HM}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(GM));const m=new Zh(i,r,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ef,vm(e))}_fromTexture(e,t){e.mapping===Ds||e.mapping===Na?this._setSize(e.image.length===0?Ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Tf(e,!1,!1),i=Math.log2(e)-FM;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ds||e.mapping===Na?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Af()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VM(),this._integrationMaterial=WM());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ag);for(let a=0;a<=i;a++){const o=Rl.lodToRoughness(a,i);if(a>i-zM)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(sg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=XM());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Tf(n,e,t){return new Hd(n,{minFilter:dr,generateMipmaps:e,type:gi,colorSpace:Ml,depthBuffer:t})}function eo(n,e,t){return new Jr({name:n,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Tn,blending:Cs,depthTest:!1,depthWrite:!1})}function VM(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function WM(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ag}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function XM(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${BM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Af(){return eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rf(){return eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $M(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){const f=u.mapping;if(f===lc||f===cc)if(e.has(u)){const p=e.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new Hd(p.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===lc||f===cc,v=f===Ds||f===Na;if(p||v){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Rl(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Rl(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===lc?u.mapping=Ds:f===cc&&(u.mapping=Na),u}function l(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function qM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ps("WebGLRenderer: "+i+" extension not supported."),r}}}function ZM(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);const v=s.get(p);v&&(e.remove(v),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)e.update(v[m],n.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?wm:Sm,b=new y(Math.ceil(x/3)*6,1),T=b.array;if(v!==null){const _=v.array;g=v.version;for(let w=0,C=0;w<x;w+=3){const A=_[w+0],L=_[w+1],H=_[w+2];T[C++]=A,T[C++]=L,T[C++]=L,T[C++]=H,T[C++]=H,T[C++]=A}}else{g=m.version;for(let _=0,w=0;_<x;_+=3){const C=_+0,A=_+1,L=_+2;T[w++]=C,T[w++]=A,T[w++]=A,T[w++]=L,T[w++]=L,T[w++]=C}}b.version=g;const S=s.get(p);S&&e.remove(S),s.set(p,b)}function u(p){const v=s.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(const p in r){const v=r[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function YM(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,s,d*a),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,s,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function KM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function JM(n,e,t){const i=new WeakMap,r=new Pt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let C=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let b=o.attributes.position.count*y,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const S=new Float32Array(b*T*4*d),_=new _m(S,b,T,d);_.type=Bn,_.needsUpdate=!0;const w=y*4;for(let A=0;A<d;A++){const L=m[A],H=g[A],W=x[A],P=b*T*4*A;for(let V=0;V<L.count;V++){const Z=V*w;f===!0&&(r.fromBufferAttribute(L,V),S[P+Z+0]=r.x,S[P+Z+1]=r.y,S[P+Z+2]=r.z,S[P+Z+3]=0),p===!0&&(r.fromBufferAttribute(H,V),S[P+Z+4]=r.x,S[P+Z+5]=r.y,S[P+Z+6]=r.z,S[P+Z+7]=0),v===!0&&(r.fromBufferAttribute(W,V),S[P+Z+8]=r.x,S[P+Z+9]=r.y,S[P+Z+10]=r.z,S[P+Z+11]=W.itemSize===4?r.w:1)}}u={count:d,texture:_,size:new Me(b,T)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function jM(n,e,t,i,r){let s=new WeakMap;function a(c){const h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const QM={[jp]:"LINEAR_TONE_MAPPING",[Qp]:"REINHARD_TONE_MAPPING",[em]:"CINEON_TONE_MAPPING",[tm]:"ACES_FILMIC_TONE_MAPPING",[im]:"AGX_TONE_MAPPING",[rm]:"NEUTRAL_TONE_MAPPING",[nm]:"CUSTOM_TONE_MAPPING"};function e1(n,e,t,i,r,s){const a=new ui(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Kt;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));const d=new xx({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new vi(h,d),f=new ng(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,x=null,y=[],b=!1;this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),l!==null&&l.setSize(T,S);for(let _=0;_<y.length;_++){const w=y[_];w.setSize&&w.setSize(T,S)}},this.setEffects=function(T){y=T,b=y.length>0&&y[0].isRenderPass===!0;const S=a.width,_=a.height;y.length>0&&o===null&&(o=new ui(S,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new ui(S,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&y.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Bs(S,_),s===!0&&(c.format=ur,c.type=Os)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<y.length;C++){const A=y[C];A.setSize&&A.setSize(S,_),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,S){if(m||T.toneMapping===Bi&&y.length===0)return!1;if(x=S,S!==null){const _=S.width,w=S.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return b===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Bi,!0},this.hasRenderPass=function(){return b},this.end=function(T,S){T.toneMapping=g,m=!0;let _=a,w=o;for(let C=0;C<y.length;C++){const A=y[C];A.enabled!==!1&&(A.render(T,w,_,S),A.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,d.defines={},mt.getTransfer(p)===St&&(d.defines.SRGB_TRANSFER="");const C=QM[v];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(x),T.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const og=new on,lg=new Bs(1,1),cg=new Cm(1),hg=new _m,dg=new f_,ug=new Rm,Cf=[],Pf=[],Lf=new Float32Array(16),kf=new Float32Array(9),If=new Float32Array(4);function Ys(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Cf[r];if(s===void 0&&(s=new Float32Array(r),Cf[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xl(n,e){let t=Pf[e];t===void 0&&(t=new Int32Array(e),Pf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function t1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function n1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function i1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function r1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function s1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Zt(t,i))return;If.set(i),n.uniformMatrix2fv(this.addr,!1,If),Yt(t,i)}}function a1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Zt(t,i))return;kf.set(i),n.uniformMatrix3fv(this.addr,!1,kf),Yt(t,i)}}function o1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Zt(t,i))return;Lf.set(i),n.uniformMatrix4fv(this.addr,!1,Lf),Yt(t,i)}}function l1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function c1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function h1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function d1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function u1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function f1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function p1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function m1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function $l(n){return n.version===0&&(n.compareFunction=pm,n.needsUpdate=!0),n}function g1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=$l(lg):s=og,t.setTexture2D(e||s,r)}function v1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||dg,r)}function _1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=$l(cg):s=ug,t.setTextureCube(e||s,r)}function x1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||hg,r)}function b1(n){switch(n){case 5126:return t1;case 35664:return n1;case 35665:return i1;case 35666:return r1;case 35674:return s1;case 35675:return a1;case 35676:return o1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return d1;case 5125:return u1;case 36294:return f1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return x1}}function y1(n,e){n.uniform1fv(this.addr,e)}function M1(n,e){const t=Ys(e,this.size,2);n.uniform2fv(this.addr,t)}function S1(n,e){const t=Ys(e,this.size,3);n.uniform3fv(this.addr,t)}function w1(n,e){const t=Ys(e,this.size,4);n.uniform4fv(this.addr,t)}function E1(n,e){const t=Ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function T1(n,e){const t=Ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function A1(n,e){const t=Ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function R1(n,e){n.uniform1iv(this.addr,e)}function C1(n,e){n.uniform2iv(this.addr,e)}function P1(n,e){n.uniform3iv(this.addr,e)}function L1(n,e){n.uniform4iv(this.addr,e)}function k1(n,e){n.uniform1uiv(this.addr,e)}function I1(n,e){n.uniform2uiv(this.addr,e)}function N1(n,e){n.uniform3uiv(this.addr,e)}function U1(n,e){n.uniform4uiv(this.addr,e)}function D1(n,e,t){const i=this.cache,r=e.length,s=Xl(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=$l(lg):a=og;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function O1(n,e,t){const i=this.cache,r=e.length,s=Xl(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||dg,s[a])}function F1(n,e,t){const i=this.cache,r=e.length,s=Xl(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=$l(cg):a=ug;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function B1(n,e,t){const i=this.cache,r=e.length,s=Xl(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||hg,s[a])}function z1(n){switch(n){case 5126:return y1;case 35664:return M1;case 35665:return S1;case 35666:return w1;case 35674:return E1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return R1;case 35667:case 35671:return C1;case 35668:case 35672:return P1;case 35669:case 35673:return L1;case 5125:return k1;case 36294:return I1;case 36295:return N1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return B1}}class H1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=b1(t.type)}}class G1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z1(t.type)}}class V1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Hc=/(\w+)(\])?(\[|\.)?/g;function Nf(n,e){n.seq.push(e),n.map[e.id]=e}function W1(n,e,t){const i=n.name,r=i.length;for(Hc.lastIndex=0;;){const s=Hc.exec(i),a=Hc.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Nf(t,c===void 0?new H1(o,n,e):new G1(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new V1(o),Nf(t,d)),t=d}}}class ol{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);W1(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Uf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const X1=37297;let $1=0;function q1(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Df=new st;function Z1(n){mt._getMatrix(Df,mt.workingColorSpace,n);const e=`mat3( ${Df.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case Sl:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Of(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+q1(n.getShaderSource(e),o)}else return s}function Y1(n,e){const t=Z1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const K1={[jp]:"Linear",[Qp]:"Reinhard",[em]:"Cineon",[tm]:"ACESFilmic",[im]:"AgX",[rm]:"Neutral",[nm]:"Custom"};function J1(n,e){const t=K1[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vo=new F;function j1(){mt.getLuminanceCoefficients(Vo);const n=Vo.x.toFixed(4),e=Vo.y.toFixed(4),t=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function eS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ba(n){return n!==""}function Ff(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(n){return n.replace(nS,iS)}function iS(n,e){const t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yh(t)}const rS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zf(n){return n.replace(rS,sS)}function sS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Hf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const aS={[nl]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function oS(n){return aS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lS={[Na]:"ENVMAP_MODE_REFRACTION"};function cS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const hS={[xd]:"ENVMAP_BLENDING_MULTIPLY",[Cv]:"ENVMAP_BLENDING_MIX",[Pv]:"ENVMAP_BLENDING_ADD"};function dS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hS[n.combine]||"ENVMAP_BLENDING_NONE"}function uS(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=oS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cS(t),d=dS(t),u=Q1(t),f=eS(s),p=r.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ba).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ba).join(`
`),m.length>0&&(m+=`
`)):(v=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),m=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?lt.tonemapping_pars_fragment:"",t.toneMapping!==Bi?J1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Y1("linearToOutputTexel",t.outputColorSpace),j1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ba).join(`
`)),a=Yh(a),a=Ff(a,t),a=Bf(a,t),o=Yh(o),o=Ff(o,t),o=Bf(o,t),a=zf(a),o=zf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+v+a,y=g+m+o,b=Uf(r,r.VERTEX_SHADER,x),T=Uf(r,r.FRAGMENT_SHADER,y);r.attachShader(p,b),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function S(A){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(p)||"",H=r.getShaderInfoLog(b)||"",W=r.getShaderInfoLog(T)||"",P=L.trim(),V=H.trim(),Z=W.trim();let X=!0,ge=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,b,T);else{const j=Of(r,b,"vertex"),oe=Of(r,T,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+j+`
`+oe)}else P!==""?We("WebGLProgram: Program Info Log:",P):(V===""||Z==="")&&(ge=!1);ge&&(A.diagnostics={runnable:X,programLog:P,vertexShader:{log:V,prefix:v},fragmentShader:{log:Z,prefix:m}})}r.deleteShader(b),r.deleteShader(T),_=new ol(r,p),w=tS(r,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(p,X1)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=T,this}let fS=0;class pS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new mS(e),t.set(e,i)),i}}class mS{constructor(e){this.id=fS++,this.code=e,this.usedTimes=0}}function gS(n){return n===Yr||n===_l||n===xl}function vS(n,e,t,i,r,s){const a=new xm,o=new pS,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,C,A,L,H){const W=A.fog,P=L.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||V,Z),ge=u[_.type];let j=i.precision;_.precision!==null&&(j=i.getMaxPrecision(_.precision),j!==_.precision&&We("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));const oe=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,me=oe!==void 0?oe.length:0;let De=0;P.morphAttributes.position!==void 0&&(De=1),P.morphAttributes.normal!==void 0&&(De=2),P.morphAttributes.color!==void 0&&(De=3);let Xe,re,Re,k;if(ge){const te=ai[ge];Xe=te.vertexShader,re=te.fragmentShader}else{Xe=_.vertexShader,re=_.fragmentShader;const te=o.getVertexShaderStage(_),Ke=o.getFragmentShaderStage(_);o.update(_,te,Ke),Re=te.id,k=Ke.id}const G=n.getRenderTarget(),U=n.state.buffers.depth.getReversed(),z=L.isInstancedMesh===!0,ue=L.isBatchedMesh===!0,ee=!!_.map,de=!!_.matcap,xe=!!X,Y=xe&&X.isPMREMTexture===!0,pe=!!_.aoMap,he=!!_.lightMap,Se=!!_.bumpMap&&_.wireframe===!1,ve=!!_.normalMap,ke=!!_.displacementMap,ye=!!_.emissiveMap,Be=!!_.metalnessMap,Ye=!!_.roughnessMap,tt=_.anisotropy>0,O=_.clearcoat>0,wt=_.diffuseRoughness>0,Qe=_.dispersion>0,gt=_.retroreflectivity>0,Te=_.iridescence>0,Lt=_.sheen>0,Ve=_.transmission>0,qe=tt&&!!_.anisotropyMap,R=O&&!!_.clearcoatMap,M=O&&!!_.clearcoatNormalMap,$=O&&!!_.clearcoatRoughnessMap,_e=wt&&!!_.diffuseRoughnessMap,fe=Te&&!!_.iridescenceMap,we=Te&&!!_.iridescenceThicknessMap,Ae=Lt&&!!_.sheenColorMap,se=Lt&&!!_.sheenRoughnessMap,ae=!!_.specularMap,Ee=!!_.specularColorMap,I=!!_.specularIntensityMap,le=Ve&&!!_.transmissionMap,ie=Ve&&!!_.thicknessMap,D=!!_.gradientMap,N=!!_.alphaMap,J=_.alphaTest>0,ce=!!_.alphaHash,Le=!!_.extensions;let ne=Bi;_.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ne=n.toneMapping);const be=Y?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ne={shaderID:ge,shaderType:_.type,shaderName:_.name,vertexShader:Xe,fragmentShader:re,defines:_.defines,customVertexShaderID:Re,customFragmentShaderID:k,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:ue,batchingColor:ue&&L._colorsTexture!==null,instancing:z,instancingColor:z&&L.instanceColor!==null,instancingMorph:z&&L.morphTexture!==null,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ee,matcap:de,envMap:xe,envMapMode:xe&&X.mapping,envMapPMREM:Y,envMapMaxLod:Y?be.length-1:null,envMapSize:Y?be[0].width:null,aoMap:pe,lightMap:he,bumpMap:Se,normalMap:ve,displacementMap:ke,emissiveMap:ye,normalMapObjectSpace:ve&&_.normalMapType===Uv,normalMapTangentSpace:ve&&_.normalMapType===yl,packedNormalMap:ve&&_.normalMapType===yl&&gS(_.normalMap.format),metalnessMap:Be,roughnessMap:Ye,anisotropy:tt,anisotropyMap:qe,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:$,diffuseRoughness:wt,diffuseRoughnessMap:_e,dispersion:Qe,retroreflection:gt,iridescence:Te,iridescenceMap:fe,iridescenceThicknessMap:we,sheen:Lt,sheenColorMap:Ae,sheenRoughnessMap:se,specularMap:ae,specularColorMap:Ee,specularIntensityMap:I,transmission:Ve,transmissionMap:le,thicknessMap:ie,gradientMap:D,opaque:_.transparent===!1&&_.blending===wa&&_.alphaToCoverage===!1,alphaMap:N,alphaTest:J,alphaHash:ce,combine:_.combine,mapUv:ee&&f(_.map.channel),aoMapUv:pe&&f(_.aoMap.channel),lightMapUv:he&&f(_.lightMap.channel),bumpMapUv:Se&&f(_.bumpMap.channel),normalMapUv:ve&&f(_.normalMap.channel),displacementMapUv:ke&&f(_.displacementMap.channel),emissiveMapUv:ye&&f(_.emissiveMap.channel),metalnessMapUv:Be&&f(_.metalnessMap.channel),roughnessMapUv:Ye&&f(_.roughnessMap.channel),anisotropyMapUv:qe&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(_.sheenRoughnessMap.channel),specularMapUv:ae&&f(_.specularMap.channel),specularColorMapUv:Ee&&f(_.specularColorMap.channel),specularIntensityMapUv:I&&f(_.specularIntensityMap.channel),transmissionMapUv:le&&f(_.transmissionMap.channel),thicknessMapUv:ie&&f(_.thicknessMap.channel),alphaMapUv:N&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ve||tt),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(ee||N),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&ve===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:U,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:De,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:H.filter(te=>te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:ee&&_.map.isVideoTexture===!0&&mt.getTransfer(_.map.colorSpace)===St,decodeVideoTextureEmissive:ye&&_.emissiveMap.isVideoTexture===!0&&mt.getTransfer(_.emissiveMap.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Li,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Le&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&_.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function v(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)w.push(C),w.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const w=u[_.type];let C;if(w){const A=ai[w];C=gx.clone(A.uniforms)}else C=_.uniforms;return C}function y(_,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new uS(n,w,_,r),c.push(C),h.set(w,C)),C}function b(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function _S(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function xS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Gf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vf(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,m,g){let x=n[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},n[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=a(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=m,x.group=g),e++,x}function l(u,f,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);const y=o(u,f,p,v,m,g);p.transmission>0?i.push(y):p.transparent===!0?r.push(y):t.push(y)}function c(u,f,p,v,m,g){const x=o(u,f,p,v,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?r.unshift(x):t.unshift(x)}function h(u,f){t.length>1&&t.sort(u||xS),i.length>1&&i.sort(f||Gf),r.length>1&&r.sort(f||Gf)}function d(){for(let u=e,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function bS(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Vf,n.set(i,[a])):r>=s.length?(a=new Vf,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function yS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new rt};break;case"SpotLight":t={position:new F,direction:new F,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function MS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let SS=0;function wS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ES(n){const e=new yS,t=MS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,s=new dt,a=new dt;function o(c){let h=0,d=0,u=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,x=0,y=0,b=0,T=0,S=0,_=0,w=0,C=0,A=0;c.sort(wS);for(let H=0,W=c.length;H<W;H++){const P=c[H],V=P.color,Z=P.intensity,X=P.distance;let ge=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Yr?ge=P.shadow.map.texture:ge=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=V.r*Z,d+=V.g*Z,u+=V.b*Z;else if(P.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(P.sh.coefficients[j],Z);A++}else if(P.isSunLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const oe=P.shadow,me=t.get(P);me.shadowIntensity=oe.intensity,me.shadowBias=oe.bias,me.shadowNormalBias=oe.normalBias,me.shadowRadius=oe.radius,me.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),i.sunShadow[p]=me,i.sunShadowMap[p]=ge;const De=oe.getViewportCount();for(let Xe=0;Xe<De;Xe++)i.sunShadowMatrix[v+Xe]=oe.getMatrix(Xe),i.sunShadowCascade[v+Xe]=oe._cascadeData[Xe];v+=De,p++}i.sun[f]=j,f++}else if(P.isDirectionalLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const oe=P.shadow,me=t.get(P);me.shadowIntensity=oe.intensity,me.shadowBias=oe.bias,me.shadowNormalBias=oe.normalBias,me.shadowRadius=oe.radius,me.shadowMapSize=oe.mapSize,i.directionalShadow[m]=me,i.directionalShadowMap[m]=ge,i.directionalShadowMatrix[m]=P.shadow.matrix,T++}i.directional[m]=j,m++}else if(P.isSpotLight){const j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(V).multiplyScalar(Z),j.distance=X,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[x]=j;const oe=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,oe.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[x]=oe.matrix,P.castShadow){const me=t.get(P);me.shadowIntensity=oe.intensity,me.shadowBias=oe.bias,me.shadowNormalBias=oe.normalBias,me.shadowRadius=oe.radius,me.shadowMapSize=oe.mapSize,i.spotShadow[x]=me,i.spotShadowMap[x]=ge,_++}x++}else if(P.isRectAreaLight){const j=e.get(P);j.color.copy(V).multiplyScalar(Z),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=j,y++}else if(P.isPointLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){const oe=P.shadow,me=t.get(P);me.shadowIntensity=oe.intensity,me.shadowBias=oe.bias,me.shadowNormalBias=oe.normalBias,me.shadowRadius=oe.radius,me.shadowMapSize=oe.mapSize,me.shadowCameraNear=oe.camera.near,me.shadowCameraFar=oe.camera.far,i.pointShadow[g]=me,i.pointShadowMap[g]=ge,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=j,g++}else if(P.isHemisphereLight){const j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(Z),j.groundColor.copy(P.groundColor).multiplyScalar(Z),i.hemi[b]=j,b++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const L=i.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==y||L.hemiLength!==b||L.numSunShadows!==p||L.numDirectionalShadows!==T||L.numPointShadows!==S||L.numSpotShadows!==_||L.numSpotMaps!==w||L.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=y,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=x,L.rectAreaLength=y,L.hemiLength=b,L.numSunShadows=p,L.numDirectionalShadows=T,L.numPointShadows=S,L.numSpotShadows=_,L.numSpotMaps=w,L.numLightProbes=A,i.version=SS++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const b=c[x];if(b.isSunLight){const T=i.sun[d];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),d++}else if(b.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),u++}else if(b.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const T=i.rectArea[v];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Wf(n){const e=new ES(n),t=[],i=[],r=[];function s(d){h.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function TS(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Wf(n),e.set(r,[o])):s>=a.length?(o=new Wf(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const AS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,CS=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],PS=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Xf=new dt,pa=new F,Gc=new F;function LS(n,e,t){let i=new Fa;const r=new Me,s=new Me,a=new Pt,o=new yx,l=new Mx,c={},h=t.maxTextureSize,d={[Zr]:Tn,[Tn]:Zr,[Li]:Li},u=new Jr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:AS,fragmentShader:RS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new Kt;p.setAttribute("position",new Hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new vi(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let g=this.type;this.render=function(S,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===hv&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nl);const C=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Cs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const W=g!==this.type;W&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=S.length;P<V;P++){const Z=S[P],X=Z.shadow;if(X===void 0){We("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const ge=X.getFrameExtents();r.multiply(ge),s.copy(X.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ge.x),r.x=s.x*ge.x,X.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ge.y),r.y=s.y*ge.y,X.mapSize.y=s.y));const j=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=j,X.map===null||W===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===va){if(Z.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ui(r.x,r.y,{format:Yr,type:gi,minFilter:wn,magFilter:wn,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new Bs(r.x,r.y,Bn),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=br,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=an,X.map.depthTexture.magFilter=an}else Z.isPointLight?(X.map=new Hd(r.x),X.map.depthTexture=new Cm(r.x,mi)):(X.map=new ui(r.x,r.y),X.map.depthTexture=new Bs(r.x,r.y,mi)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=br,this.type===nl?(X.map.depthTexture.compareFunction=j?fm:um,X.map.depthTexture.minFilter=wn,X.map.depthTexture.magFilter=wn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=an,X.map.depthTexture.magFilter=an);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==r.x||X.map.height!==r.y)&&X.map.setSize(r.x,r.y);const oe=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,w);const me=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let De=0;De<oe;De++){const Xe=X.getCamera(De);if(Z.isPointLight){const re=X.camera,Re=X.matrix,k=Z.distance||re.far;k!==re.far&&(re.far=k,re.updateProjectionMatrix()),pa.setFromMatrixPosition(Z.matrixWorld),re.position.copy(pa),Gc.copy(re.position),Gc.add(CS[De]),re.up.copy(PS[De]),re.lookAt(Gc),re.updateMatrixWorld(),Re.makeTranslation(-pa.x,-pa.y,-pa.z),Xf.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Xf,re.coordinateSystem,re.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,De),n.clear();else{De===0&&(n.setRenderTarget(X.map),n.clear());const re=X.getViewport(De);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),H.viewport(a)}i=X.getFrustum(De),b(_,w,Xe,Z,me,this.type)}X.isPointLightShadow!==!0&&this.type===va&&x(X,w),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,A,L)};function x(S,_){const w=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new ui(r.x,r.y,{format:Yr,type:gi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,w,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,w,f,v,null)}function y(S,_,w,C){let A=null;const L=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)A=L;else if(A=w.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const H=A.uuid,W=_.uuid;let P=c[H];P===void 0&&(P={},c[H]=P);let V=P[W];V===void 0&&(V=A.clone(),P[W]=V,_.addEventListener("dispose",T)),A=V}if(A.visible=_.visible,A.wireframe=_.wireframe,C===va?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const H=n.properties.get(A);H.light=w}return A}function b(S,_,w,C,A,L){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===va)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const P=e.update(S),V=S.material;if(Array.isArray(V)){const Z=P.groups;for(let X=0,ge=Z.length;X<ge;X++){const j=Z[X],oe=V[j.materialIndex];if(oe&&oe.visible){const me=y(S,oe,C,L);S.onBeforeShadow(n,S,_,w,P,me,j),n.renderBufferDirect(w,null,P,me,S,j),S.onAfterShadow(n,S,_,w,P,me,j)}}}else if(V.visible){const Z=y(S,V,C,L);S.onBeforeShadow(n,S,_,w,P,Z,null),n.renderBufferDirect(w,null,P,Z,S,null),S.onAfterShadow(n,S,_,w,P,Z,null)}}const W=S.children;for(let P=0,V=W.length;P<V;P++)b(W[P],_,w,C,A,L)}function T(S){S.target.removeEventListener("dispose",T);for(const w in c){const C=c[w],A=S.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function kS(n,e){function t(){let I=!1;const le=new Pt;let ie=null;const D=new Pt(0,0,0,0);return{setMask:function(N){ie!==N&&!I&&(n.colorMask(N,N,N,N),ie=N)},setLocked:function(N){I=N},setClear:function(N,J,ce,Le,ne){ne===!0&&(N*=Le,J*=Le,ce*=Le),le.set(N,J,ce,Le),D.equals(le)===!1&&(n.clearColor(N,J,ce,Le),D.copy(le))},reset:function(){I=!1,ie=null,D.set(-1,0,0,0)}}}function i(){let I=!1,le=!1,ie=null,D=null,N=null;return{setReversed:function(J){if(le!==J){const ce=e.get("EXT_clip_control");J?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),le=J;const Le=N;N=null,this.setClear(Le)}},getReversed:function(){return le},setTest:function(J){J?U(n.DEPTH_TEST):z(n.DEPTH_TEST)},setMask:function(J){ie!==J&&!I&&(n.depthMask(J),ie=J)},setFunc:function(J){if(le&&(J=$v[J]),D!==J){switch(J){case sh:n.depthFunc(n.NEVER);break;case ah:n.depthFunc(n.ALWAYS);break;case oh:n.depthFunc(n.LESS);break;case Ia:n.depthFunc(n.LEQUAL);break;case lh:n.depthFunc(n.EQUAL);break;case ch:n.depthFunc(n.GEQUAL);break;case hh:n.depthFunc(n.GREATER);break;case dh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}D=J}},setLocked:function(J){I=J},setClear:function(J){N!==J&&(N=J,le&&(J=1-J),n.clearDepth(J))},reset:function(){I=!1,ie=null,D=null,N=null,le=!1}}}function r(){let I=!1,le=null,ie=null,D=null,N=null,J=null,ce=null,Le=null,ne=null;return{setTest:function(be){I||(be?U(n.STENCIL_TEST):z(n.STENCIL_TEST))},setMask:function(be){le!==be&&!I&&(n.stencilMask(be),le=be)},setFunc:function(be,Ne,te){(ie!==be||D!==Ne||N!==te)&&(n.stencilFunc(be,Ne,te),ie=be,D=Ne,N=te)},setOp:function(be,Ne,te){(J!==be||ce!==Ne||Le!==te)&&(n.stencilOp(be,Ne,te),J=be,ce=Ne,Le=te)},setLocked:function(be){I=be},setClear:function(be){ne!==be&&(n.clearStencil(be),ne=be)},reset:function(){I=!1,le=null,ie=null,D=null,N=null,J=null,ce=null,Le=null,ne=null}}}const s=new t,a=new i,o=new r;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,b=null,T=null,S=null,_=null,w=new rt(0,0,0),C=0,A=!1,L=null,H=null,W=null,P=null,V=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ge=0;const j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=ge>=1):j.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=ge>=2);let oe=null,me={};const De=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),re=new Pt().fromArray(De),Re=new Pt().fromArray(Xe);function k(I,le,ie,D){const N=new Uint8Array(4),J=n.createTexture();n.bindTexture(I,J),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<ie;ce++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,D,0,n.RGBA,n.UNSIGNED_BYTE,N):n.texImage2D(le+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,N);return J}const G={};G[n.TEXTURE_2D]=k(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=k(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=k(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=k(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(n.DEPTH_TEST),a.setFunc(Ia),Se(!1),ve(xu),U(n.CULL_FACE),pe(Cs);function U(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function z(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function ue(I,le){return u[I]!==le?(n.bindFramebuffer(I,le),u[I]=le,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=le),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=le),!0):!1}function ee(I,le){let ie=p,D=!1;if(I){ie=f.get(le),ie===void 0&&(ie=[],f.set(le,ie));const N=I.textures;if(ie.length!==N.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let J=0,ce=N.length;J<ce;J++)ie[J]=n.COLOR_ATTACHMENT0+J;ie.length=N.length,D=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,D=!0);D&&n.drawBuffers(ie)}function de(I){return v!==I?(n.useProgram(I),v=I,!0):!1}const xe={[ys]:n.FUNC_ADD,[uv]:n.FUNC_SUBTRACT,[fv]:n.FUNC_REVERSE_SUBTRACT};xe[pv]=n.MIN,xe[mv]=n.MAX;const Y={[gv]:n.ZERO,[vv]:n.ONE,[_v]:n.SRC_COLOR,[Kp]:n.SRC_ALPHA,[wv]:n.SRC_ALPHA_SATURATE,[Mv]:n.DST_COLOR,[bv]:n.DST_ALPHA,[xv]:n.ONE_MINUS_SRC_COLOR,[Jp]:n.ONE_MINUS_SRC_ALPHA,[Sv]:n.ONE_MINUS_DST_COLOR,[yv]:n.ONE_MINUS_DST_ALPHA,[Ev]:n.CONSTANT_COLOR,[Tv]:n.ONE_MINUS_CONSTANT_COLOR,[Av]:n.CONSTANT_ALPHA,[Rv]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(I,le,ie,D,N,J,ce,Le,ne,be){if(I===Cs){m===!0&&(z(n.BLEND),m=!1);return}if(m===!1&&(U(n.BLEND),m=!0),I!==dv){if(I!==g||be!==A){if((x!==ys||T!==ys)&&(n.blendEquation(n.FUNC_ADD),x=ys,T=ys),be)switch(I){case wa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bu:n.blendFunc(n.ONE,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",I);break}else switch(I){case wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yu:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",I);break}y=null,b=null,S=null,_=null,w.set(0,0,0),C=0,g=I,A=be}return}N=N||le,J=J||ie,ce=ce||D,(le!==x||N!==T)&&(n.blendEquationSeparate(xe[le],xe[N]),x=le,T=N),(ie!==y||D!==b||J!==S||ce!==_)&&(n.blendFuncSeparate(Y[ie],Y[D],Y[J],Y[ce]),y=ie,b=D,S=J,_=ce),(Le.equals(w)===!1||ne!==C)&&(n.blendColor(Le.r,Le.g,Le.b,ne),w.copy(Le),C=ne),g=I,A=!1}function he(I,le){I.side===Li?z(n.CULL_FACE):U(n.CULL_FACE);let ie=I.side===Tn;le&&(ie=!ie),Se(ie),I.blending===wa&&I.transparent===!1?pe(Cs):pe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const D=I.stencilWrite;o.setTest(D),D&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ye(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?U(n.SAMPLE_ALPHA_TO_COVERAGE):z(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(I){L!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),L=I)}function ve(I){I!==lv?(U(n.CULL_FACE),I!==H&&(I===xu?n.cullFace(n.BACK):I===cv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):z(n.CULL_FACE),H=I}function ke(I){I!==W&&(X&&n.lineWidth(I),W=I)}function ye(I,le,ie){I?(U(n.POLYGON_OFFSET_FILL),(P!==le||V!==ie)&&(P=le,V=ie,a.getReversed()&&(le=-le,ie=-ie),n.polygonOffset(le,ie))):z(n.POLYGON_OFFSET_FILL)}function Be(I){I?U(n.SCISSOR_TEST):z(n.SCISSOR_TEST)}function Ye(I){I===void 0&&(I=n.TEXTURE0+Z-1),oe!==I&&(n.activeTexture(I),oe=I)}function tt(I,le,ie){ie===void 0&&(oe===null?ie=n.TEXTURE0+Z-1:ie=oe);let D=me[ie];D===void 0&&(D={type:void 0,texture:void 0},me[ie]=D),(D.type!==I||D.texture!==le)&&(oe!==ie&&(n.activeTexture(ie),oe=ie),n.bindTexture(I,le||G[I]),D.type=I,D.texture=le)}function O(){const I=me[oe];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function wt(){try{n.compressedTexImage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function Qe(){try{n.compressedTexImage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function gt(){try{n.texSubImage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function Te(){try{n.texSubImage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function Lt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function qe(){try{n.texStorage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function R(){try{n.texStorage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function M(){try{n.texImage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function $(){try{n.texImage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function _e(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function fe(I,le){d[I]!==le&&(n.pixelStorei(I,le),d[I]=le)}function we(I){re.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),re.copy(I))}function Ae(I){Re.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Re.copy(I))}function se(I,le){let ie=c.get(le);ie===void 0&&(ie=new WeakMap,c.set(le,ie));let D=ie.get(I);D===void 0&&(D=n.getUniformBlockIndex(le,I.name),n.uniformBlockBinding(le,D,D),ie.set(I,D))}function ae(I,le,ie){const N=c.get(le).get(I);l[N]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,N,ie),l[N]=ie)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},oe=null,me={},u={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,b=null,T=null,S=null,_=null,w=new rt(0,0,0),C=0,A=!1,L=null,H=null,W=null,P=null,V=null,re.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:U,disable:z,bindFramebuffer:ue,drawBuffers:ee,useProgram:de,setBlending:pe,setMaterial:he,setFlipSided:Se,setCullFace:ve,setLineWidth:ke,setPolygonOffset:ye,setScissorTest:Be,activeTexture:Ye,bindTexture:tt,unbindTexture:O,compressedTexImage2D:wt,compressedTexImage3D:Qe,texImage2D:M,texImage3D:$,pixelStorei:fe,getParameter:_e,updateUBOMapping:se,uniformBlockBinding:ae,texStorage2D:qe,texStorage3D:R,texSubImage2D:gt,texSubImage3D:Te,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ve,scissor:we,viewport:Ae,reset:Ee}}function IS(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):Oa("canvas")}function x(R,M,$){let _e=1;const fe=qe(R);if((fe.width>$||fe.height>$)&&(_e=$/Math.max(fe.width,fe.height)),_e<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const we=Math.floor(_e*fe.width),Ae=Math.floor(_e*fe.height);u===void 0&&(u=g(we,Ae));const se=M?g(we,Ae):u;return se.width=we,se.height=Ae,se.getContext("2d").drawImage(R,0,0,we,Ae),We("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+we+"x"+Ae+")."),se}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),R;return R}function y(R){return R.generateMipmaps}function b(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,M,$,_e,fe,we=!1){if(R!==null){if(n[R]!==void 0)return n[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ae;_e&&(Ae=e.get("EXT_texture_norm16"),Ae||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=M;if(M===n.RED&&($===n.FLOAT&&(se=n.R32F),$===n.HALF_FLOAT&&(se=n.R16F),$===n.UNSIGNED_BYTE&&(se=n.R8),$===n.UNSIGNED_SHORT&&Ae&&(se=Ae.R16_EXT),$===n.SHORT&&Ae&&(se=Ae.R16_SNORM_EXT)),M===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.R8UI),$===n.UNSIGNED_SHORT&&(se=n.R16UI),$===n.UNSIGNED_INT&&(se=n.R32UI),$===n.BYTE&&(se=n.R8I),$===n.SHORT&&(se=n.R16I),$===n.INT&&(se=n.R32I)),M===n.RG&&($===n.FLOAT&&(se=n.RG32F),$===n.HALF_FLOAT&&(se=n.RG16F),$===n.UNSIGNED_BYTE&&(se=n.RG8),$===n.UNSIGNED_SHORT&&Ae&&(se=Ae.RG16_EXT),$===n.SHORT&&Ae&&(se=Ae.RG16_SNORM_EXT)),M===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RG8UI),$===n.UNSIGNED_SHORT&&(se=n.RG16UI),$===n.UNSIGNED_INT&&(se=n.RG32UI),$===n.BYTE&&(se=n.RG8I),$===n.SHORT&&(se=n.RG16I),$===n.INT&&(se=n.RG32I)),M===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RGB8UI),$===n.UNSIGNED_SHORT&&(se=n.RGB16UI),$===n.UNSIGNED_INT&&(se=n.RGB32UI),$===n.BYTE&&(se=n.RGB8I),$===n.SHORT&&(se=n.RGB16I),$===n.INT&&(se=n.RGB32I)),M===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),$===n.UNSIGNED_INT&&(se=n.RGBA32UI),$===n.BYTE&&(se=n.RGBA8I),$===n.SHORT&&(se=n.RGBA16I),$===n.INT&&(se=n.RGBA32I)),M===n.RGB&&($===n.UNSIGNED_SHORT&&Ae&&(se=Ae.RGB16_EXT),$===n.SHORT&&Ae&&(se=Ae.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),M===n.RGBA){const ae=we?Sl:mt.getTransfer(fe);$===n.FLOAT&&(se=n.RGBA32F),$===n.HALF_FLOAT&&(se=n.RGBA16F),$===n.UNSIGNED_BYTE&&(se=ae===St?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Ae&&(se=Ae.RGBA16_EXT),$===n.SHORT&&Ae&&(se=Ae.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(R,M){let $;return R?M===null||M===mi||M===Os?$=n.DEPTH24_STENCIL8:M===Bn?$=n.DEPTH32F_STENCIL8:M===Ua&&($=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===mi||M===Os?$=n.DEPTH_COMPONENT24:M===Bn?$=n.DEPTH_COMPONENT32F:M===Ua&&($=n.DEPTH_COMPONENT16),$}function w(R,M){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==wn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function C(R){const M=new WeakRef(R);i.get(R).__ref=M,p.add(M),v.register(R,M,M)}function A(R){const M=i.get(R).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function L(R){W(R.target)}function H(R){P(R.target)}function W(R){R.removeEventListener("dispose",L),A(R),Z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",H),A(R),ge(R)}function V(){for(const R of p){const M=R.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):W(M))}p.clear(),d.clear()}function Z(R){const M=i.get(R);if(M.__webglInit===void 0)return;const $=R.source,_e=f.get($);if(_e){const fe=_e[M.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&X(R),Object.keys(_e).length===0&&f.delete($)}i.remove(R)}function X(R){const M=i.get(R);n.deleteTexture(M.__webglTexture);const $=R.source,_e=f.get($);delete _e[M.__cacheKey],a.memory.textures--}function ge(R){const M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();const $=R.depthTexture;if($&&$.renderTarget===R&&W($),R.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(M.__webglFramebuffer[fe]))for(let we=0;we<M.__webglFramebuffer[fe].length;we++)n.deleteFramebuffer(M.__webglFramebuffer[fe][we]);else n.deleteFramebuffer(M.__webglFramebuffer[fe]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[fe])}else{if(Array.isArray(M.__webglFramebuffer))for(let fe=0;fe<M.__webglFramebuffer.length;fe++)n.deleteFramebuffer(M.__webglFramebuffer[fe]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let fe=0;fe<M.__webglColorRenderbuffer.length;fe++)M.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[fe]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const _e=R.textures;for(let fe=0,we=_e.length;fe<we;fe++){const Ae=i.get(_e[fe]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(_e[fe])}i.remove(R)}let j=0;function oe(){j=0}function me(){return j}function De(R){j=R}function Xe(){const R=j;return R>=r.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),j+=1,R}function re(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Re(R,M){const $=i.get(R);if(R.isVideoTexture&&Lt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){const _e=R.image;if(_e===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{he($,R,M);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+M)}function k(R,M){const $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){he($,R,M);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+M)}function G(R,M){const $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){he($,R,M);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+M)}function U(R,M){const $=i.get(R);if(R.version>0&&$.__version!==R.version){Se($,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+M)}const z={[uh]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[fh]:n.MIRRORED_REPEAT},ue={[an]:n.NEAREST,[kv]:n.NEAREST_MIPMAP_NEAREST,[fo]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[hc]:n.LINEAR_MIPMAP_NEAREST,[dr]:n.LINEAR_MIPMAP_LINEAR},ee={[Ov]:n.NEVER,[pm]:n.ALWAYS,[Fv]:n.LESS,[um]:n.LEQUAL,[Bv]:n.EQUAL,[fm]:n.GEQUAL,[zv]:n.GREATER,[Hv]:n.NOTEQUAL};function de(R,M){if(M.type===Bn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===wn||M.magFilter===hc||M.magFilter===fo||M.magFilter===dr||M.minFilter===wn||M.minFilter===hc||M.minFilter===fo||M.minFilter===dr)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,z[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,z[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,z[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ue[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ue[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===an||M.minFilter!==fo&&M.minFilter!==dr||M.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function xe(R,M){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",L),C(M));const _e=M.source;let fe=f.get(_e);fe===void 0&&(fe={},f.set(_e,fe));const we=re(M);if(we!==R.__cacheKey){fe[we]===void 0&&(fe[we]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),fe[we].usedTimes++;const Ae=fe[R.__cacheKey];Ae!==void 0&&(fe[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&X(M)),R.__cacheKey=we,R.__webglTexture=fe[we].texture}return $}function Y(R,M,$){return Math.floor(Math.floor(R/$)/M)}function pe(R,M,$,_e){const we=R.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,$,_e,M.data);else{we.sort((I,le)=>I.start-le.start);let Ae=0;for(let I=1;I<we.length;I++){const le=we[Ae],ie=we[I],D=le.start+le.count,N=Y(ie.start,M.width,4),J=Y(le.start,M.width,4);ie.start<=D+1&&N===J&&Y(ie.start+ie.count-1,M.width,4)===N?le.count=Math.max(le.count,ie.start+ie.count-le.start):(++Ae,we[Ae]=ie)}we.length=Ae+1;const se=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let I=0,le=we.length;I<le;I++){const ie=we[I],D=Math.floor(ie.start/4),N=Math.ceil(ie.count/4),J=D%M.width,ce=Math.floor(D/M.width),Le=N,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(n.TEXTURE_2D,0,J,ce,Le,ne,$,_e,M.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function he(R,M,$){let _e=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(_e=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(_e=n.TEXTURE_3D);const fe=xe(R,M),we=M.source;t.bindTexture(_e,R.__webglTexture,n.TEXTURE0+$);const Ae=i.get(we);if(we.version!==Ae.__version||fe===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ne=mt.getPrimaries(mt.workingColorSpace),be=M.colorSpace===hr?null:mt.getPrimaries(M.colorSpace),Ne=M.colorSpace===hr||ne===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ae=x(M.image,!1,r.maxTextureSize);ae=Ve(M,ae);const Ee=s.convert(M.format,M.colorSpace),I=s.convert(M.type);let le=S(M.internalFormat,Ee,I,M.normalized,M.colorSpace,M.isVideoTexture);de(_e,M);let ie;const D=M.mipmaps,N=M.isVideoTexture!==!0,J=Ae.__version===void 0||fe===!0,ce=we.dataReady,Le=w(M,ae);if(M.isDepthTexture)le=_(M.format===ur,M.type),J&&(N?t.texStorage2D(n.TEXTURE_2D,1,le,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,le,ae.width,ae.height,0,Ee,I,null));else if(M.isDataTexture)if(D.length>0){N&&J&&t.texStorage2D(n.TEXTURE_2D,Le,le,D[0].width,D[0].height);for(let ne=0,be=D.length;ne<be;ne++)ie=D[ne],N?ce&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ie.width,ie.height,Ee,I,ie.data):t.texImage2D(n.TEXTURE_2D,ne,le,ie.width,ie.height,0,Ee,I,ie.data);M.generateMipmaps=!1}else N?(J&&t.texStorage2D(n.TEXTURE_2D,Le,le,ae.width,ae.height),ce&&pe(M,ae,Ee,I)):t.texImage2D(n.TEXTURE_2D,0,le,ae.width,ae.height,0,Ee,I,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&J&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,le,D[0].width,D[0].height,ae.depth);for(let ne=0,be=D.length;ne<be;ne++)if(ie=D[ne],M.format!==Zn)if(Ee!==null)if(N){if(ce)if(M.layerUpdates.size>0){const Ne=wf(ie.width,ie.height,M.format,M.type);for(const te of M.layerUpdates){const Ke=ie.data.subarray(te*Ne/ie.data.BYTES_PER_ELEMENT,(te+1)*Ne/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,te,ie.width,ie.height,1,Ee,Ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,ie.width,ie.height,ae.depth,Ee,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,le,ie.width,ie.height,ae.depth,0,ie.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,ie.width,ie.height,ae.depth,Ee,I,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,le,ie.width,ie.height,ae.depth,0,Ee,I,ie.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{N&&J&&t.texStorage2D(n.TEXTURE_2D,Le,le,D[0].width,D[0].height);for(let ne=0,be=D.length;ne<be;ne++)ie=D[ne],M.format!==Zn?Ee!==null?N?ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,ie.width,ie.height,Ee,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,le,ie.width,ie.height,0,ie.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ce&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ie.width,ie.height,Ee,I,ie.data):t.texImage2D(n.TEXTURE_2D,ne,le,ie.width,ie.height,0,Ee,I,ie.data)}else if(M.isDataArrayTexture)if(N){if(J&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,le,ae.width,ae.height,ae.depth),ce)if(M.layerUpdates.size>0){const ne=wf(ae.width,ae.height,M.format,M.type);for(const be of M.layerUpdates){const Ne=ae.data.subarray(be*ne/ae.data.BYTES_PER_ELEMENT,(be+1)*ne/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,ae.width,ae.height,1,Ee,I,Ne)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ee,I,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,ae.width,ae.height,ae.depth,0,Ee,I,ae.data);else if(M.isData3DTexture)N?(J&&t.texStorage3D(n.TEXTURE_3D,Le,le,ae.width,ae.height,ae.depth),ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ee,I,ae.data)):t.texImage3D(n.TEXTURE_3D,0,le,ae.width,ae.height,ae.depth,0,Ee,I,ae.data);else if(M.isFramebufferTexture){if(J)if(N)t.texStorage2D(n.TEXTURE_2D,Le,le,ae.width,ae.height);else{let ne=ae.width,be=ae.height;for(let Ne=0;Ne<Le;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,le,ne,be,0,Ee,I,null),ne>>=1,be>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){const ne=n.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),ae.parentNode!==ne){ne.appendChild(ae),d.add(M),ne.onpaint=be=>{const Ne=be.changedElements;for(const te of d)Ne.includes(te.image)&&(te.needsUpdate=!0)},ne.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ae);else{const Ne=n.RGBA,te=n.RGBA,Ke=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ne,te,Ke,ae)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(D.length>0){if(N&&J){const ne=qe(D[0]);t.texStorage2D(n.TEXTURE_2D,Le,le,ne.width,ne.height)}for(let ne=0,be=D.length;ne<be;ne++)ie=D[ne],N?ce&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Ee,I,ie):t.texImage2D(n.TEXTURE_2D,ne,le,Ee,I,ie);M.generateMipmaps=!1}else if(N){if(J){const ne=qe(ae);t.texStorage2D(n.TEXTURE_2D,Le,le,ne.width,ne.height)}ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,I,ae)}else t.texImage2D(n.TEXTURE_2D,0,le,Ee,I,ae);y(M)&&M.mipmapsAutoUpdate===!0&&b(_e),Ae.__version=we.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Se(R,M,$){if(M.image.length!==6)return;const _e=xe(R,M),fe=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+$);const we=i.get(fe);if(fe.version!==we.__version||_e===!0){t.activeTexture(n.TEXTURE0+$);const Ae=mt.getPrimaries(mt.workingColorSpace),se=M.colorSpace===hr?null:mt.getPrimaries(M.colorSpace),ae=M.colorSpace===hr||Ae===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const Ee=M.isCompressedTexture||M.image[0].isCompressedTexture,I=M.image[0]&&M.image[0].isDataTexture,le=[];for(let te=0;te<6;te++)!Ee&&!I?le[te]=x(M.image[te],!0,r.maxCubemapSize):le[te]=I?M.image[te].image:M.image[te],le[te]=Ve(M,le[te]);const ie=le[0],D=s.convert(M.format,M.colorSpace),N=s.convert(M.type);let J=S(M.internalFormat,D,N,M.normalized,M.colorSpace);const ce=M.isVideoTexture!==!0,Le=we.__version===void 0||_e===!0,ne=fe.dataReady;let be=w(M,ie);de(n.TEXTURE_CUBE_MAP,M);let Ne;if(M.isDepthTexture){if(J=_(M.format===ur,M.type),Le)if(ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,J,ie.width,ie.height);else for(let te=0;te<6;te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,J,ie.width,ie.height,0,D,N,null)}else if(Ee){ce&&Le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,J,ie.width,ie.height);for(let te=0;te<6;te++){Ne=le[te].mipmaps;for(let Ke=0;Ke<Ne.length;Ke++){const Je=Ne[Ke];M.format!==Zn?D!==null?ce?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ke,0,0,Je.width,Je.height,D,Je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ke,J,Je.width,Je.height,0,Je.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ke,0,0,Je.width,Je.height,D,N,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ke,J,Je.width,Je.height,0,D,N,Je.data)}}}else{if(Ne=M.mipmaps,ce&&Le){Ne.length>0&&be++;const te=qe(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,J,te.width,te.height)}for(let te=0;te<6;te++)if(I){ce?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,le[te].width,le[te].height,D,N,le[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,J,le[te].width,le[te].height,0,D,N,le[te].data);for(let Ke=0;Ke<Ne.length;Ke++){const bt=Ne[Ke].image[te].image;ce?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ke+1,0,0,bt.width,bt.height,D,N,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ke+1,J,bt.width,bt.height,0,D,N,bt.data)}}else{ce?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,D,N,le[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,J,D,N,le[te]);for(let Ke=0;Ke<Ne.length;Ke++){const Je=Ne[Ke];ce?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ke+1,0,0,D,N,Je.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ke+1,J,D,N,Je.image[te])}}}y(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),we.__version=fe.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ve(R,M,$,_e,fe,we){const Ae=s.convert($.format,$.colorSpace),se=s.convert($.type),ae=S($.internalFormat,Ae,se,$.normalized,$.colorSpace),Ee=i.get(M),I=i.get($);if(I.__renderTarget=M,!Ee.__hasExternalTextures){const le=Math.max(1,M.width>>we),ie=Math.max(1,M.height>>we);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,we,ae,le,ie,M.depth,0,Ae,se,null):t.texImage2D(fe,we,ae,le,ie,0,Ae,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Te(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,fe,I.__webglTexture,0,gt(M)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_e,fe,I.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(R,M,$){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){const _e=M.depthTexture,fe=_e&&_e.isDepthTexture?_e.type:null,we=_(M.stencilBuffer,fe),Ae=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(M),we,M.width,M.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(M),we,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,we,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,R)}else{const _e=M.textures;for(let fe=0;fe<_e.length;fe++){const we=_e[fe],Ae=s.convert(we.format,we.colorSpace),se=s.convert(we.type),ae=S(we.internalFormat,Ae,se,we.normalized,we.colorSpace);Te(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(M),ae,M.width,M.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(M),ae,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ae,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(R,M,$){const _e=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const fe=i.get(M.depthTexture);fe.__renderTarget=M;const we=_e?M.depthTexture.image[0]:M.depthTexture.image;(!fe.__webglTexture||we.width!==M.width||we.height!==M.height)&&(we.width=M.width,we.height=M.height,M.depthTexture.needsUpdate=!0),_e?U(M.depthTexture,0):Re(M.depthTexture,0);const Ae=fe.__webglTexture,se=gt(M),ae=_e?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,Ee=M.depthTexture.format===ur?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===br)Te(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ae,Ae,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ae,Ae,0);else if(M.depthTexture.format===ur)Te(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ae,Ae,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ae,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(R){const M=i.get(R),$=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const _e=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),_e){const fe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,_e.removeEventListener("dispose",fe)};_e.addEventListener("dispose",fe),M.__depthDisposeCallback=fe}M.__boundDepthTexture=_e}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if($)for(let _e=0;_e<6;_e++)ye(M.__webglFramebuffer[_e],R,_e);else R.texture.mipmaps.length>0?ye(M.__webglFramebuffer[0],R,0):ye(M.__webglFramebuffer,R,0);else if($){M.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[_e]),M.__webglDepthbuffer[_e]===void 0)M.__webglDepthbuffer[_e]=n.createRenderbuffer(),ke(M.__webglDepthbuffer[_e],R,!1);else{const fe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer[_e];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,we)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ke(M.__webglDepthbuffer,R,!1);else{const fe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(R,M,$){const _e=i.get(R);M!==void 0&&ve(_e.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Be(R)}function tt(R){const M=R.texture,$=i.get(R),_e=i.get(M);R.addEventListener("dispose",H),C(R);const fe=R.textures,we=R.isWebGLCubeRenderTarget===!0,Ae=fe.length>1;if(Ae||(_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture()),_e.__version=M.version,a.memory.textures++),we){$.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps.length>0){$.__webglFramebuffer[se]=[];for(let ae=0;ae<M.mipmaps.length;ae++)$.__webglFramebuffer[se][ae]=n.createFramebuffer()}else $.__webglFramebuffer[se]=n.createFramebuffer()}else{if(M.mipmaps.length>0){$.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)$.__webglFramebuffer[se]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let se=0,ae=fe.length;se<ae;se++){const Ee=i.get(fe[se]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Te(R)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let se=0;se<fe.length;se++){const ae=fe[se];$.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[se]);const Ee=s.convert(ae.format,ae.colorSpace),I=s.convert(ae.type),le=S(ae.internalFormat,Ee,I,ae.normalized,ae.colorSpace,R.isXRRenderTarget===!0),ie=gt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,le,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,$.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),ke($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,_e.__webglTexture),de(n.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)ve($.__webglFramebuffer[se][ae],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else ve($.__webglFramebuffer[se],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);y(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let se=0,ae=fe.length;se<ae;se++){const Ee=fe[se],I=i.get(Ee);let le=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,I.__webglTexture),de(le,Ee),ve($.__webglFramebuffer,R,Ee,n.COLOR_ATTACHMENT0+se,le,0),y(Ee)&&b(le)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,_e.__webglTexture),de(se,M),M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)ve($.__webglFramebuffer[ae],R,M,n.COLOR_ATTACHMENT0,se,ae);else ve($.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,se,0);y(M)?b(se):M.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Be(R)}function O(R){const M=R.textures;for(let $=0,_e=M.length;$<_e;$++){const fe=M[$];if(y(fe)&&fe.mipmapsAutoUpdate===!0){const we=T(R),Ae=i.get(fe).__webglTexture;t.bindTexture(we,Ae),b(we),t.unbindTexture()}}}const wt=[];function Qe(R){if(R.samples>0){if(Te(R)===!1){const M=R.textures,$=R.width,_e=R.height;let fe=n.COLOR_BUFFER_BIT;const we=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(R),se=M.length>1;if(se)for(let Ee=0;Ee<M.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ee=0;Ee<M.length;Ee++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);const I=i.get(M[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,$,_e,0,0,$,_e,fe,n.NEAREST),l===!0&&(wt.length=0,wt.push(n.COLOR_ATTACHMENT0+Ee),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&wt.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Ee=0;Ee<M.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);const I=i.get(M[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function gt(R){return Math.min(r.maxSamples,R.samples)}function Te(R){const M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Lt(R){const M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ve(R,M){const $=R.colorSpace,_e=R.format,fe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==Ml&&$!==hr&&(mt.getTransfer($)===St?(_e!==Zn||fe!==Ln)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",$)),M}function qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Xe,this.resetTextureUnits=oe,this.getTextureUnits=me,this.setTextureUnits=De,this.setTexture2D=Re,this.setTexture2DArray=k,this.setTexture3D=G,this.setTextureCube=U,this.rebindTextures=Ye,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Te,this.dispose=V}function NS(n,e){function t(i,r=hr){let s;const a=mt.getTransfer(r);if(i===Ln)return n.UNSIGNED_BYTE;if(i===yd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Md)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===am)return n.BYTE;if(i===om)return n.SHORT;if(i===Ua)return n.UNSIGNED_SHORT;if(i===bd)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===gi)return n.HALF_FLOAT;if(i===hm)return n.ALPHA;if(i===dm)return n.RGB;if(i===Zn)return n.RGBA;if(i===br)return n.DEPTH_COMPONENT;if(i===ur)return n.DEPTH_STENCIL;if(i===Sd)return n.RED;if(i===wd)return n.RED_INTEGER;if(i===Yr)return n.RG;if(i===Ed)return n.RG_INTEGER;if(i===Td)return n.RGBA_INTEGER;if(i===il||i===rl||i===sl||i===al)if(a===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===il)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===il)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===al)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ph||i===mh||i===gh||i===vh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ph)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_h||i===xh||i===bh||i===yh||i===Mh||i===_l||i===Sh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===_h||i===xh)return a===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===bh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===yh)return s.COMPRESSED_R11_EAC;if(i===Mh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===_l)return s.COMPRESSED_RG11_EAC;if(i===Sh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wh||i===Eh||i===Th||i===Ah||i===Rh||i===Ch||i===Ph||i===Lh||i===kh||i===Ih||i===Nh||i===Uh||i===Dh||i===Oh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Th)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ah)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ch)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ph)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ih)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fh||i===Bh||i===zh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Fh)return a===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hh||i===Gh||i===xl||i===Vh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Hh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Gh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const US=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DS=`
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

}`;class OS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Pm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Jr({vertexShader:US,fragmentShader:DS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vi(new Vl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class FS extends Sr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",m=new OS,g={},x=t.getContextAttributes();let y=null,b=null;const T=[],S=[],_=new Me;let w=null,C=null;const A=new Un;A.viewport=new Pt;const L=new Un;L.viewport=new Pt;const H=[A,L],W=new Hx;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Re=T[re];return Re===void 0&&(Re=new _c,T[re]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(re){let Re=T[re];return Re===void 0&&(Re=new _c,T[re]=Re),Re.getGripSpace()},this.getHand=function(re){let Re=T[re];return Re===void 0&&(Re=new _c,T[re]=Re),Re.getHandSpace()};function Z(re){const Re=S.indexOf(re.inputSource);if(Re===-1)return;const k=T[Re];k!==void 0&&(k.update(re.inputSource,re.frame,c||a),k.dispatchEvent({type:re.type,data:re.inputSource}))}function X(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",ge);for(let re=0;re<T.length;re++){const Re=S[re];Re!==null&&(S[re]=null,T[re].disconnect(Re))}P=null,V=null,m.reset();for(const re in g)delete g[re];if(e.setRenderTarget(y),f=null,u=null,d=null,r=null,b=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),C!==null){const re=C.camera;re.fov=C.fov,re.zoom=C.zoom,re.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){s=re,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",X),r.addEventListener("inputsourceschange",ge),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,G=null,U=null;x.depth&&(U=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=x.stencil?ur:br,G=x.stencil?Os:mi);const z={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(z),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new ui(u.textureWidth,u.textureHeight,{format:Zn,type:Ln,depthTexture:new Bs(u.textureWidth,u.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const k={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,k),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ui(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Xe.setContext(r),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ge(re){for(let Re=0;Re<re.removed.length;Re++){const k=re.removed[Re],G=S.indexOf(k);G>=0&&(S[G]=null,T[G].disconnect(k))}for(let Re=0;Re<re.added.length;Re++){const k=re.added[Re];let G=S.indexOf(k);if(G===-1){for(let z=0;z<T.length;z++)if(z>=S.length){S.push(k),G=z;break}else if(S[z]===null){S[z]=k,G=z;break}if(G===-1)break}const U=T[G];U&&U.connect(k)}}function j(re,Re){Re===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Re.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let Re=re.near,k=re.far;m.texture!==null&&(m.depthNear>0&&(Re=m.depthNear),m.depthFar>0&&(k=m.depthFar)),W.near=L.near=A.near=Re,W.far=L.far=A.far=k,(P!==W.near||V!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),P=W.near,V=W.far),W.layers.mask=re.layers.mask|6,A.layers.mask=W.layers.mask&-5,L.layers.mask=W.layers.mask&-3;const G=re.parent,U=W.cameras;j(W,G);for(let z=0;z<U.length;z++)j(U[z],G);W.projectionMatrix.copy(A.projectionMatrix),W.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&re.isPerspectiveCamera&&(C={camera:re,fov:re.fov,zoom:re.zoom}),oe(re,W,G)};function oe(re,Re,k){k===null?re.matrix.copy(Re.matrixWorld):(re.matrix.copy(k.matrixWorld),re.matrix.invert(),re.matrix.multiply(Re.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Re.projectionMatrix),re.projectionMatrixInverse.copy(Re.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Fs*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(re){l=re,u!==null&&(u.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(re){return g[re]};let me=null;function De(re,Re){if(h=Re.getViewerPose(c||a),p=Re,h!==null){const k=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let G=!1;k.length!==W.cameras.length&&(W.cameras.length=0,G=!0);for(let ee=0;ee<k.length;ee++){const de=k[ee];let xe=null;if(f!==null)xe=f.getViewport(de);else{const pe=d.getViewSubImage(u,de);xe=pe.viewport,ee===0&&(e.setRenderTargetTextures(b,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(b))}let Y=H[ee];Y===void 0&&(Y=new Un,Y.layers.enable(ee),Y.viewport=new Pt,H[ee]=Y),Y.matrix.fromArray(de.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(de.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(xe.x,xe.y,xe.width,xe.height),ee===0&&(W.matrix.copy(Y.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),G===!0&&W.cameras.push(Y)}const U=r.enabledFeatures;if(U&&U.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const ee=d.getDepthInformation(k[0]);ee&&ee.isValid&&ee.texture&&m.init(ee,r.renderState)}if(U&&U.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let ee=0;ee<k.length;ee++){const de=k[ee].camera;if(de){let xe=g[de];xe||(xe=new Pm,g[de]=xe);const Y=d.getCameraImage(de);xe.sourceTexture=Y}}}}for(let k=0;k<T.length;k++){const G=S[k],U=T[k];G!==null&&U!==void 0&&U.update(G,Re,c||a)}me&&me(re,Re),Re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Re}),p=null}const Xe=new ig;Xe.setAnimationLoop(De),this.setAnimationLoop=function(re){me=re},this.dispose=function(){}}}const BS=new dt,fg=new st;fg.set(-1,0,0,0,1,0,0,0,1);function zS(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Jm(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,x,y,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=e.get(g),y=x.envMap,b=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(BS.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function HS(n,e,t,i){let r={},s={};function a(x,y){const b=y.program;i.uniformBlockBinding(x,b,r[x.id])}function o(x,y){let b=r[x.id];b===void 0&&(p(x),b=l(x),r[x.id]=b,x.addEventListener("dispose",m));const T=y.program;i.updateUBOMapping(x,T);const S=e.render.frame;s[x.id]!==S&&(c(x),s[x.id]=S)}function l(x){const y=n.createBuffer(),b=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(x){const y=r[x.id],b=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,_=b.length;S<_;S++){const w=b[S];if(Array.isArray(w))for(let C=0,A=w.length;C<A;C++)h(w[C],S,C,T);else h(w,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,y,b,T){if(u(x,y,b,T)===!0){const S=x.__offset,_=x.value;if(Array.isArray(_)){let w=0;for(let C=0;C<_.length;C++){const A=_[C],L=v(A,!0);d(A,x.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function d(x,y,b){typeof x=="number"||typeof x=="boolean"?y[b]=x:x.isMatrix3?(y[b]=x.elements[0],y[b+1]=x.elements[1],y[b+2]=x.elements[2],y[b+3]=0,y[b+4]=x.elements[3],y[b+5]=x.elements[4],y[b+6]=x.elements[5],y[b+7]=0,y[b+8]=x.elements[6],y[b+9]=x.elements[7],y[b+10]=x.elements[8],y[b+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-b),b):x.toArray(y,b)}function u(x,y,b,T){const S=x.value,_=y+"_"+b;if(Array.isArray(S)){T[_]===void 0&&(T[_]=[]);const w=T[_];let C=!1;for(let A=0;A<S.length;A++)f(S[A],w,A)===!0&&(C=!0);return C}return f(S,T,_)}function f(x,y,b){if(y[b]===void 0)return typeof x=="number"||typeof x=="boolean"?y[b]=x:ArrayBuffer.isView(x)?y[b]=x.slice():y[b]=x.clone(),!0;{const T=y[b];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return y[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){const y=x.uniforms;let b=0;const T=16;for(let _=0,w=y.length;_<w;_++){const C=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,L=C.length;A<L;A++){const H=C[A],W=Array.isArray(H.value)?H.value:[H.value],P=Array.isArray(y[_])||Array.isArray(H.value);let V=b;for(let X=0,ge=W.length;X<ge;X++){const j=W[X],oe=v(j,P),me=b%T,De=me%oe.boundary,Xe=me+De;b+=De,Xe!==0&&T-Xe<oe.storage&&(b+=T-Xe),X===0&&(V=b),b+=oe.storage}const Z=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Z((b-V)/Float32Array.BYTES_PER_ELEMENT),H.__offset=V}}const S=b%T;return S>0&&(b+=T-S),x.__size=b,x.__cache={},this}function v(x,y){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):We("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(x){const y=x.target;y.removeEventListener("dispose",m),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function g(){for(const x in r)n.deleteBuffer(r[x]);r={},s={}}return{bind:a,update:o,dispose:g}}const GS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ii=null;function VS(){return ii===null&&(ii=new Ld(GS,16,16,Yr,gi),ii.name="DFG_LUT",ii.minFilter=wn,ii.magFilter=wn,ii.wrapS=Ii,ii.wrapT=Ii,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}class sT{constructor(e={}){const{canvas:t=Wv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ln}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const v=f,m=new Set([Td,Ed,wd]),g=new Set([Ln,mi,Ua,Os,yd,Md]),x=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let T=null,S=null;const _=[],w=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let L=!1,H=null,W=null,P=null,V=null;this._outputColorSpace=Nn;let Z=0,X=0,ge=null,j=-1,oe=null;const me=new Pt,De=new Pt;let Xe=null;const re=new rt(0);let Re=0,k=t.width,G=t.height,U=1,z=null,ue=null;const ee=new Pt(0,0,k,G),de=new Pt(0,0,k,G);let xe=!1;const Y=new Fa,pe=new kd;let he=!1,Se=!1;const ve=new dt,ke=new F,ye=new Pt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function tt(){return ge===null?U:1}let O=i;function wt(E,B){return t.getContext(E,B)}let Qe,gt,Te,Lt,Ve,qe,R,M,$,_e,fe,we,Ae,se,ae,Ee,I,le,ie,D,N,J,ce;try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_d}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",te,!1),O===null){const B="webgl2";if(O=wt(B,E),O===null)throw wt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(E){throw t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",te,!1),nt("WebGLRenderer: "+E.message),E}function Le(){Qe=new qM(O),Qe.init(),N=new NS(O,Qe),gt=new DM(O,Qe,e,N),Te=new kS(O,Qe),gt.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),W=O.createFramebuffer(),P=O.createFramebuffer(),V=O.createFramebuffer(),Lt=new KM(O),Ve=new _S,qe=new IS(O,Qe,Te,Ve,gt,N,Lt),R=new $M(A),M=new jx(O),J=new NM(O,M),$=new ZM(O,M,Lt,J),_e=new jM(O,$,M,J,Lt),le=new JM(O,gt,qe),ae=new OM(Ve),fe=new vS(A,R,Qe,gt,J,ae),we=new zS(A,Ve),Ae=new bS,se=new TS(Qe),I=new IM(A,R,Te,_e,p,l),Ee=new LS(A,_e,gt),ce=new HS(O,Lt,gt,Te),ie=new UM(O,Qe,Lt),D=new YM(O,Qe,Lt),Lt.programs=fe.programs,A.capabilities=gt,A.extensions=Qe,A.properties=Ve,A.renderLists=Ae,A.shadowMap=Ee,A.state=Te,A.info=Lt}v!==Ln&&(C=new e1(v,t.width,t.height,o,r,s));const ne=new FS(A,O);this.xr=ne,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=Qe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Qe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(k,G,!1))},this.getSize=function(E){return E.set(k,G)},this.setSize=function(E,B,Q=!0){if(ne.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,G=B,t.width=Math.floor(E*U),t.height=Math.floor(B*U),Q===!0&&(t.style.width=E+"px",t.style.height=B+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(k*U,G*U).floor()},this.setDrawingBufferSize=function(E,B,Q){k=E,G=B,U=Q,t.width=Math.floor(E*Q),t.height=Math.floor(B*Q),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(v===Ln){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(me)},this.getViewport=function(E){return E.copy(ee)},this.setViewport=function(E,B,Q,q){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,B,Q,q),Te.viewport(me.copy(ee).multiplyScalar(tt()).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,B,Q,q){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,B,Q,q),Te.scissor(De.copy(de).multiplyScalar(tt()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){Te.setScissorTest(xe=E)},this.setOpaqueSort=function(E){z=E},this.setTransparentSort=function(E){ue=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Q=!0){let q=0;if(E){let K=!1;if(ge!==null){const Pe=ge.texture.format;K=m.has(Pe)}if(K){const Pe=ge.texture.type,Oe=g.has(Pe),Ce=I.getClearColor(),Ue=I.getClearAlpha(),Ge=Ce.r,it=Ce.g,ft=Ce.b;Oe?(x[0]=Ge,x[1]=it,x[2]=ft,x[3]=Ue,O.clearBufferuiv(O.COLOR,0,x)):(y[0]=Ge,y[1]=it,y[2]=ft,y[3]=Ue,O.clearBufferiv(O.COLOR,0,y))}else q|=O.COLOR_BUFFER_BIT}B&&(q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),H=E},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",te,!1),I.dispose(),Ae.dispose(),se.dispose(),qe.dispose(),Ve.dispose(),R.dispose(),_e.dispose(),$.dispose(),J.dispose(),ce.dispose(),fe.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",en),ne.removeEventListener("sessionend",kn),Jt.stop()};function be(E){E.preventDefault(),wl("WebGLRenderer: Context Lost."),L=!0}function Ne(){wl("WebGLRenderer: Context Restored."),L=!1;const E=Lt.autoReset,B=Ee.enabled,Q=Ee.autoUpdate,q=Ee.needsUpdate,K=Ee.type;Le(),Lt.autoReset=E,Ee.enabled=B,Ee.autoUpdate=Q,Ee.needsUpdate=q,Ee.type=K}function te(E){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ke(E){const B=E.target;B.removeEventListener("dispose",Ke),Je(B)}function Je(E){bt(E),Ve.remove(E)}function bt(E){const B=Ve.get(E).programs;B!==void 0&&(B.forEach(function(Q){fe.releaseProgram(Q)}),E.isShaderMaterial&&fe.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Q,q,K,Pe){B===null&&(B=Be);const Oe=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ce=so(E,B,Q,q,K);Te.setMaterial(q,Oe);let Ue=Q.index,Ge=1;if(q.wireframe===!0){if(Ue=$.getWireframeAttribute(Q),Ue===void 0)return;Ge=2}const it=Q.drawRange,ft=Q.attributes.position;let ze=it.start*Ge,pt=(it.start+it.count)*Ge;Pe!==null&&(ze=Math.max(ze,Pe.start*Ge),pt=Math.min(pt,(Pe.start+Pe.count)*Ge)),Ue!==null?(ze=Math.max(ze,0),pt=Math.min(pt,Ue.count)):ft!=null&&(ze=Math.max(ze,0),pt=Math.min(pt,ft.count));const Vt=pt-ze;if(Vt<0||Vt===1/0)return;J.setup(K,q,Ce,Q,Ue);let Rt,Tt=ie;if(Ue!==null&&(Rt=M.get(Ue),Tt=D,Tt.setIndex(Rt)),K.isMesh)q.wireframe===!0?(Te.setLineWidth(q.wireframeLinewidth*tt()),Tt.setMode(O.LINES)):Tt.setMode(O.TRIANGLES);else if(K.isLine){let cn=q.linewidth;cn===void 0&&(cn=1),Te.setLineWidth(cn*tt()),K.isLineSegments?Tt.setMode(O.LINES):K.isLineLoop?Tt.setMode(O.LINE_LOOP):Tt.setMode(O.LINE_STRIP)}else K.isPoints?Tt.setMode(O.POINTS):K.isSprite&&Tt.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Tt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const cn=K._multiDrawStarts,He=K._multiDrawCounts,_n=K._multiDrawCount,yt=Ue?M.get(Ue).bytesPerElement:1,Rr=Ve.get(q).currentProgram.getUniforms();for(let hn=0;hn<_n;hn++)Rr.setValue(O,"_gl_DrawID",hn),Tt.render(cn[hn]/yt,He[hn])}else if(K.isInstancedMesh)Tt.renderInstances(ze,Vt,K.count);else if(Q.isInstancedBufferGeometry){const cn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,He=Math.min(Q.instanceCount,cn);Tt.renderInstances(ze,Vt,He)}else Tt.render(ze,Vt)};function xt(E,B,Q,q){H!==null&&E.isNodeMaterial&&H.setObject(q,E),he===!0&&ae.setState(E,Q,!1),E.transparent===!0&&E.side===Li&&E.forceSinglePass===!1?(E.side=Tn,E.needsUpdate=!0,yi(E,B,q),E.side=Zr,E.needsUpdate=!0,yi(E,B,q),E.side=Li):yi(E,B,q)}this.compile=function(E,B,Q=null){Q===null&&(Q=E),H!==null&&H.renderStart(E,B,Q),S=se.get(Q),S.init(B),w.push(S),Q.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),E!==Q&&E.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),Se=this.localClippingEnabled,he=ae.init(this.clippingPlanes,Se),he===!0&&ae.setGlobalState(this.clippingPlanes,B),H!==null&&Ee.render(S.state.shadowsArray,Q,B);const q=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Pe=K.material;if(Pe)if(Array.isArray(Pe))for(let Oe=0;Oe<Pe.length;Oe++){const Ce=Pe[Oe];xt(Ce,Q,B,K),q.add(Ce)}else xt(Pe,Q,B,K),q.add(Pe)}),S=w.pop(),H!==null&&H.renderEnd(),q},this.compileAsync=function(E,B,Q=null){const q=this.compile(E,B,Q);return new Promise(K=>{function Pe(){if(q.forEach(function(Oe){const Ue=Ve.get(Oe).currentProgram;(Ue===void 0||Ue.isReady())&&q.delete(Oe)}),q.size===0){K(E);return}setTimeout(Pe,10)}Qe.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let kt=null;function Ht(E){kt&&kt(E)}function en(){Jt.stop()}function kn(){Jt.start()}const Jt=new ig;Jt.setAnimationLoop(Ht),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(E){kt=E,ne.setAnimationLoop(E),E===null?Jt.stop():Jt.start()},ne.addEventListener("sessionstart",en),ne.addEventListener("sessionend",kn),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;H!==null&&H.renderStart(E,B);const Q=ne.enabled===!0&&ne.isPresenting===!0,q=C!==null&&(ge===null||Q)&&C.begin(A,ge);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(B),B=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,B,ge),S=se.get(E,w.length),S.init(B),S.state.textureUnits=qe.getTextureUnits(),w.push(S),ve.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?pe.setFromArrayCamera(B):Y.setFromProjectionMatrix(ve,Yn,B.reversedDepth),Se=this.localClippingEnabled,he=ae.init(this.clippingPlanes,Se),T=Ae.get(E,_.length),T.init(),_.push(T),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const Oe=A.xr.getDepthSensingMesh();Oe!==null&&An(Oe,B,-1/0,A.sortObjects)}An(E,B,0,A.sortObjects),T.finish(),H!==null&&H.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort(z,ue),Ye=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Ye&&I.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),he===!0&&ae.beginShadows();const K=S.state.shadowsArray;if(Ee.render(K,E,B),he===!0&&ae.endShadows(),(q&&C.hasRenderPass())===!1){const Oe=T.opaque,Ce=T.transmissive;if(S.setupLights(),B.isArrayCamera){const Ue=B.cameras;if(Ce.length>0)for(let Ge=0,it=Ue.length;Ge<it;Ge++){const ft=Ue[Ge];ro(Oe,Ce,E,ft)}Ye&&I.render(E);for(let Ge=0,it=Ue.length;Ge<it;Ge++){const ft=Ue[Ge];Tr(T,E,ft,ft.viewport)}}else Ce.length>0&&ro(Oe,Ce,E,B),Ye&&I.render(E),Tr(T,E,B)}ge!==null&&X===0&&(qe.updateMultisampleRenderTarget(ge),qe.updateRenderTargetMipmap(ge)),q&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,B),J.resetDefaultState(),j=-1,oe=null,w.pop(),w.length>0?(S=w[w.length-1],qe.setTextureUnits(S.state.textureUnits),he===!0&&ae.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,H!==null&&H.renderEnd()};function An(E,B,Q,q){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){const Oe=B.isArrayCamera?pe:Y;if(!E.frustumCulled||E.intersectsFrustum(Oe)){q&&ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);const Ce=_e.update(E),Ue=E.material;Ue.visible&&T.push(E,Ce,Ue,Q,ye.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){const Oe=B.isArrayCamera?pe:Y;if(!E.frustumCulled||E.intersectsFrustum(Oe)){const Ce=_e.update(E),Ue=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ye.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ye.copy(Ce.boundingSphere.center)),ye.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(Ue)){const Ge=Ce.groups;for(let it=0,ft=Ge.length;it<ft;it++){const ze=Ge[it],pt=Ue[ze.materialIndex];pt&&pt.visible&&T.push(E,Ce,pt,Q,ye.z,ze,B)}}else Ue.visible&&T.push(E,Ce,Ue,Q,ye.z,null,B)}}}const Pe=E.children;for(let Oe=0,Ce=Pe.length;Oe<Ce;Oe++)An(Pe[Oe],B,Q,q)}function Tr(E,B,Q,q){const{opaque:K,transmissive:Pe,transparent:Oe}=E;S.setupLightsView(Q),he===!0&&ae.setGlobalState(A.clippingPlanes,Q),q&&Te.viewport(me.copy(q)),K.length>0&&es(K,B,Q),Pe.length>0&&es(Pe,B,Q),Oe.length>0&&es(Oe,B,Q),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function ro(E,B,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){const ze=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new ui(1,1,{generateMipmaps:!0,type:ze?gi:Ln,minFilter:dr,samples:Math.max(4,gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const Pe=S.state.transmissionRenderTarget[q.id],Oe=q.viewport||me;Pe.setSize(Oe.z*A.transmissionResolutionScale,Oe.w*A.transmissionResolutionScale);const Ce=A.getRenderTarget(),Ue=A.getActiveCubeFace(),Ge=A.getActiveMipmapLevel();A.setRenderTarget(Pe),A.getClearColor(re),Re=A.getClearAlpha(),Re<1&&A.setClearColor(16777215,.5),A.clear(),Ye&&I.render(Q);const it=A.toneMapping;A.toneMapping=Bi;const ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),he===!0&&ae.setGlobalState(A.clippingPlanes,q),es(E,Q,q),qe.updateMultisampleRenderTarget(Pe),qe.updateRenderTargetMipmap(Pe),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let pt=0,Vt=B.length;pt<Vt;pt++){const Rt=B[pt],{object:Tt,geometry:cn,material:He,group:_n}=Rt;if(He.side===Li&&Tt.layers.test(q.layers)){const yt=He.side;He.side=Tn,He.needsUpdate=!0,ts(Tt,Q,q,cn,He,_n),He.side=yt,He.needsUpdate=!0,ze=!0}}ze===!0&&(qe.updateMultisampleRenderTarget(Pe),qe.updateRenderTargetMipmap(Pe))}A.setRenderTarget(Ce,Ue,Ge),A.setClearColor(re,Re),ft!==void 0&&(q.viewport=ft),A.toneMapping=it}function es(E,B,Q){const q=B.isScene===!0?B.overrideMaterial:null;for(let K=0,Pe=E.length;K<Pe;K++){const Oe=E[K],{object:Ce,geometry:Ue,group:Ge}=Oe;let it=Oe.material;it.allowOverride===!0&&q!==null&&(it=q),Ce.layers.test(Q.layers)&&ts(Ce,B,Q,Ue,it,Ge)}}function ts(E,B,Q,q,K,Pe){H!==null&&K.isNodeMaterial&&H.setObject(E,K),E.onBeforeRender(A,B,Q,q,K,Pe),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(A,B,Q,q,E,Pe),K.transparent===!0&&K.side===Li&&K.forceSinglePass===!1?(K.side=Tn,K.needsUpdate=!0,A.renderBufferDirect(Q,B,q,K,E,Pe),K.side=Zr,K.needsUpdate=!0,A.renderBufferDirect(Q,B,q,K,E,Pe),K.side=Li):A.renderBufferDirect(Q,B,q,K,E,Pe),E.onAfterRender(A,B,Q,q,K,Pe)}function Qs(E){let B=0;for(const Q of E)Q.texture!==null&&B++;return B}function yi(E,B,Q){B.isScene!==!0&&(B=Be);const q=Ve.get(E),K=S.state.lights,Pe=S.state.shadowsArray,Oe=K.state.version,Ce=fe.getParameters(E,K.state,Pe,B,Q,S.state.lightProbeGridArray),Ue=fe.getProgramCacheKey(Ce);let Ge=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;const it=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=R.get(E.envMap||q.environment,it),q.envMapRotation=q.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",Ke),Ge=new Map,q.programs=Ge,q.programVariants=new Map);let ft=Ge.get(Ue);if(ft!==void 0){if(q.currentProgram===ft&&q.lightsStateVersion===Oe)return ns(E,Ce),ft}else Ce.uniforms=fe.getUniforms(E),H!==null&&E.isNodeMaterial&&H.build(E,Q,Ce),E.onBeforeCompile(Ce,A),ft=fe.acquireProgram(Ce,Ue),Ge.set(Ue,ft),q.uniforms=Ce.uniforms;const ze=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ze.clippingPlanes=ae.uniform),ns(E,Ce),q.needsLights=Yg(E),q.lightsStateVersion=Oe,q.needsLights&&(ze.ambientLightColor.value=K.state.ambient,ze.lightProbe.value=K.state.probe,ze.sunLights.value=K.state.sun,ze.sunLightShadows.value=K.state.sunShadow,ze.directionalLights.value=K.state.directional,ze.directionalLightShadows.value=K.state.directionalShadow,ze.spotLights.value=K.state.spot,ze.spotLightShadows.value=K.state.spotShadow,ze.rectAreaLights.value=K.state.rectArea,ze.ltc_1.value=K.state.rectAreaLTC1,ze.ltc_2.value=K.state.rectAreaLTC2,ze.pointLights.value=K.state.point,ze.pointLightShadows.value=K.state.pointShadow,ze.hemisphereLights.value=K.state.hemi,ze.sunShadowMatrix.value=K.state.sunShadowMatrix,ze.sunShadowCascade.value=K.state.sunShadowCascade,ze.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ze.spotLightMatrix.value=K.state.spotLightMatrix,ze.spotLightMap.value=K.state.spotLightMap,ze.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=Qs(S.state.lightProbeGridArray),q.currentProgram=ft,q.uniformsList=null,ft}function jl(E,B,Q,q,K){const Pe=Ve.get(E),Oe=Pe.currentProgram.id+","+q+","+K;let Ce=Pe.programVariants.get(Oe);return Ce===void 0?(Ce=yi(E,B,Q),Pe.programVariants.set(Oe,Ce)):(Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=q,Pe.toneMapping=K),Ce}function Ar(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=ol.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function ns(E,B){const Q=Ve.get(E);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function so(E,B,Q,q,K){B.isScene!==!0&&(B=Be),qe.resetTextureUnits();const Pe=B.fog,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,Ce=ge===null?A.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:mt.workingColorSpace,Ue=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ge=R.get(q.envMap||Oe,Ue),it=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ft=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ze=!!Q.morphAttributes.position,pt=!!Q.morphAttributes.normal,Vt=!!Q.morphAttributes.color;let Rt=Bi;q.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Rt=A.toneMapping);const Tt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,cn=Tt!==void 0?Tt.length:0,He=Ve.get(q),_n=S.state.lights;if(he===!0&&(Se===!0||E!==oe)){const Ut=E===oe&&q.id===j;ae.setState(q,E,Ut)}let yt=!1,Rr=!1;q.version===He.__version?He.needsLights&&He.lightsStateVersion!==_n.state.version||K.isBatchedMesh&&He.batching===!1||!K.isBatchedMesh&&He.batching===!0||K.isBatchedMesh&&He.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&He.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&He.instancing===!1||!K.isInstancedMesh&&He.instancing===!0||K.isSkinnedMesh&&He.skinning===!1||!K.isSkinnedMesh&&He.skinning===!0||K.isInstancedMesh&&He.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&He.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&He.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&He.instancingMorph===!1&&K.morphTexture!==null||He.envMap!==Ge||q.fog===!0&&He.fog!==Pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ae.numPlanes||He.numIntersection!==ae.numIntersection)||He.vertexAlphas!==it||He.vertexTangents!==ft||He.morphTargets!==ze||He.morphNormals!==pt||He.morphColors!==Vt||He.morphTargetsCount!==cn||He.numLightProbeGrids!==Qs(S.state.lightProbeGridArray)?yt=!0:(He.outputColorSpace!==Ce||He.toneMapping!==Rt)&&(Rr=!0):(yt=!0,He.__version=q.version);let hn=He.currentProgram;(yt===!0||Rr===!0)&&(hn=Rr===!0?jl(q,B,K,Ce,Rt):yi(q,B,K),H&&q.isNodeMaterial&&H.onUpdateProgram(q,hn,He));let ao=!1,Ki=!1,Cr=!1;const vt=hn.getUniforms(),nn=He.uniforms;if(Te.useProgram(hn.program)&&(ao=!0,Ki=!0,Cr=!0),q.id!==j&&(j=q.id,Ki=!0),ao||oe!==E){Te.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),vt.setValue(O,"projectionMatrix",E.projectionMatrix),vt.setValue(O,"viewMatrix",E.matrixWorldInverse);const jt=vt.map.cameraPosition;jt!==void 0&&jt.setValue(O,ke.setFromMatrixPosition(E.matrixWorld)),gt.logarithmicDepthBuffer&&vt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&vt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),oe!==E&&(oe=E,Ki=!0,Cr=!0)}if(He.needsLights&&(_n.state.sunShadowMap.length>0&&vt.setValue(O,"sunShadowMap",_n.state.sunShadowMap,qe),_n.state.directionalShadowMap.length>0&&vt.setValue(O,"directionalShadowMap",_n.state.directionalShadowMap,qe),_n.state.spotShadowMap.length>0&&vt.setValue(O,"spotShadowMap",_n.state.spotShadowMap,qe),_n.state.pointShadowMap.length>0&&vt.setValue(O,"pointShadowMap",_n.state.pointShadowMap,qe)),K.isSkinnedMesh){vt.setOptional(O,K,"bindMatrix"),vt.setOptional(O,K,"bindMatrixInverse");const Ut=K.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),vt.setValue(O,"boneTexture",Ut.boneTexture,qe))}K.isBatchedMesh&&(vt.setOptional(O,K,"batchingTexture"),vt.setValue(O,"batchingTexture",K._matricesTexture,qe),vt.setOptional(O,K,"batchingIdTexture"),vt.setValue(O,"batchingIdTexture",K._indirectTexture,qe),vt.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&vt.setValue(O,"batchingColorTexture",K._colorsTexture,qe));const Hn=Q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&le.update(K,Q,hn),(Ki||He.receiveShadow!==K.receiveShadow)&&(He.receiveShadow=K.receiveShadow,vt.setValue(O,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(nn.envMapIntensity.value=B.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=VS()),Ki){if(vt.setValue(O,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&tn(nn,Cr),Pe&&q.fog===!0&&we.refreshFogUniforms(nn,Pe),we.refreshMaterialUniforms(nn,q,U,G,S.state.transmissionRenderTarget[E.id]),He.needsLights&&He.numLightProbeGrids>0){const Ut=b;let jt=0;for(const Mi of S.state.lightProbeGridArray)Mi.texture!==null&&(Ut.textures[jt]=Mi.texture,Ut.min[jt]=Mi.boundingBox.min,Ut.max[jt]=Mi.boundingBox.max,Ut.resolution[jt]=Mi.resolution,jt++);for(const Mi in Ut)Ut[Mi].length=jt;nn.probesSH.value=Ut.textures,nn.probesMin.value=Ut.min,nn.probesMax.value=Ut.max,nn.probesResolution.value=Ut.resolution}ol.upload(O,Ar(He),nn,qe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ol.upload(O,Ar(He),nn,qe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&vt.setValue(O,"center",K.center),vt.setValue(O,"modelViewMatrix",K.modelViewMatrix),vt.setValue(O,"normalMatrix",K.normalMatrix),vt.setValue(O,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){const Ut=q.uniformsGroups;for(let jt=0,Mi=Ut.length;jt<Mi;jt++){const $d=Ut[jt];ce.update($d,hn),ce.bind($d,hn)}}return hn}function tn(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Yg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(E,B,Q){const q=Ve.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ve.get(E.texture).__webglTexture=B,Ve.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const Q=Ve.get(E);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Q=0){ge=E,Z=B,X=Q;let q=null,K=!1,Pe=!1;if(E){const Ce=Ve.get(E);if(Ce.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(O.FRAMEBUFFER,Ce.__webglFramebuffer),me.copy(E.viewport),De.copy(E.scissor),Xe=E.scissorTest,Te.viewport(me),Te.scissor(De),Te.setScissorTest(Xe),j=-1;return}else if(Ce.__webglFramebuffer===void 0)qe.setupRenderTarget(E);else if(Ce.__hasExternalTextures)qe.rebindTextures(E,Ve.get(E.texture).__webglTexture,Ve.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const it=E.depthTexture;if(Ce.__boundDepthTexture!==it){if(it!==null&&Ve.has(it)&&(E.width!==it.image.width||E.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(E)}}const Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Pe=!0);const Ge=Ve.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[B])?q=Ge[B][Q]:q=Ge[B],K=!0):E.samples>0&&qe.useMultisampledRTT(E)===!1?q=Ve.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?q=Ge[Q]:q=Ge,me.copy(E.viewport),De.copy(E.scissor),Xe=E.scissorTest}else me.copy(ee).multiplyScalar(U).floor(),De.copy(de).multiplyScalar(U).floor(),Xe=xe;if(Q!==0&&(q=W),Te.bindFramebuffer(O.FRAMEBUFFER,q)&&Te.drawBuffers(E,q),Te.viewport(me),Te.scissor(De),Te.setScissorTest(Xe),K){const Ce=Ve.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,Q)}else if(Pe){const Ce=B;for(let Ue=0;Ue<E.textures.length;Ue++){const Ge=Ve.get(E.textures[Ue]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ue,Ge.__webglTexture,Q,Ce)}}else if(E!==null&&Q!==0){const Ce=Ve.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ce.__webglTexture,Q)}j=-1};function Xd(E){const B=Ve.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=gt.textureFormatReadable(E.format),B.__typeReadable=gt.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Q,q,K,Pe,Oe,Ce=0){if(!(E&&E.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ue=Ue[Oe],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Te.bindFramebuffer(O.FRAMEBUFFER,Ue);try{const Ge=E.textures[Ce],it=Ge.format,ft=Ge.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ce);const ze=Xd(Ge);if(ze.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-q&&Q>=0&&Q<=E.height-K&&O.readPixels(B,Q,q,K,N.convert(it),N.convert(ft),Pe)}finally{const Ge=ge!==null?Ve.get(ge).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,B,Q,q,K,Pe,Oe,Ce=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ue=Ue[Oe],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(B>=0&&B<=E.width-q&&Q>=0&&Q<=E.height-K){Te.bindFramebuffer(O.FRAMEBUFFER,Ue);const Ge=E.textures[Ce],it=Ge.format,ft=Ge.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ce);const ze=Xd(Ge);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,pt),O.bufferData(O.PIXEL_PACK_BUFFER,Pe.byteLength,O.STREAM_READ),O.readPixels(B,Q,q,K,N.convert(it),N.convert(ft),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Vt=ge!==null?Ve.get(ge).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,Vt);const Rt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Xv(O,Rt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,pt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Pe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(pt),O.deleteSync(Rt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Q=0){const q=Math.pow(2,-Q),K=Math.floor(E.image.width*q),Pe=Math.floor(E.image.height*q),Oe=B!==null?B.x:0,Ce=B!==null?B.y:0;qe.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Oe,Ce,K,Pe),Te.unbindTexture()},this.copyTextureToTexture=function(E,B,Q=null,q=null,K=0,Pe=0){let Oe,Ce,Ue,Ge,it,ft,ze,pt,Vt;const Rt=E.isCompressedTexture?E.mipmaps[Pe]:E.image;if(Q!==null)Oe=Q.max.x-Q.min.x,Ce=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,it=Q.min.y,ft=Q.isBox3?Q.min.z:0;else{const vt=Math.pow(2,-K);Oe=Math.floor(Rt.width*vt),Ce=Math.floor(Rt.height*vt),E.isDataArrayTexture?Ue=Rt.depth:E.isData3DTexture?Ue=Math.floor(Rt.depth*vt):Ue=1,Ge=0,it=0,ft=0}q!==null?(ze=q.x,pt=q.y,Vt=q.z):(ze=0,pt=0,Vt=0);const Tt=N.convert(B.format),cn=N.convert(B.type);let He;B.isData3DTexture?(qe.setTexture3D(B,0),He=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qe.setTexture2DArray(B,0),He=O.TEXTURE_2D_ARRAY):(qe.setTexture2D(B,0),He=O.TEXTURE_2D),Te.activeTexture(O.TEXTURE0),Te.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),Te.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Te.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);const _n=Te.getParameter(O.UNPACK_ROW_LENGTH),yt=Te.getParameter(O.UNPACK_IMAGE_HEIGHT),Rr=Te.getParameter(O.UNPACK_SKIP_PIXELS),hn=Te.getParameter(O.UNPACK_SKIP_ROWS),ao=Te.getParameter(O.UNPACK_SKIP_IMAGES);Te.pixelStorei(O.UNPACK_ROW_LENGTH,Rt.width),Te.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt.height),Te.pixelStorei(O.UNPACK_SKIP_PIXELS,Ge),Te.pixelStorei(O.UNPACK_SKIP_ROWS,it),Te.pixelStorei(O.UNPACK_SKIP_IMAGES,ft);const Ki=E.isDataArrayTexture||E.isData3DTexture,Cr=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const vt=Ve.get(E),nn=Ve.get(B),Hn=Ve.get(vt.__renderTarget),Ut=Ve.get(nn.__renderTarget);Te.bindFramebuffer(O.READ_FRAMEBUFFER,Hn.__webglFramebuffer),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let jt=0;jt<Ue;jt++)Ki&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.get(E).__webglTexture,K,ft+jt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.get(B).__webglTexture,Pe,Vt+jt)),O.blitFramebuffer(Ge,it,Ge+Oe,it+Ce,ze,pt,ze+Oe,pt+Ce,O.DEPTH_BUFFER_BIT,O.NEAREST);Te.bindFramebuffer(O.READ_FRAMEBUFFER,null),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||Ve.has(E)){const vt=Ve.get(E),nn=Ve.get(B);Te.bindFramebuffer(O.READ_FRAMEBUFFER,P),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let Hn=0;Hn<Ue;Hn++)Ki?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,K,ft+Hn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,K),Cr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nn.__webglTexture,Pe,Vt+Hn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nn.__webglTexture,Pe),K!==0?O.blitFramebuffer(Ge,it,Ge+Oe,it+Ce,ze,pt,ze+Oe,pt+Ce,O.COLOR_BUFFER_BIT,O.NEAREST):Cr?O.copyTexSubImage3D(He,Pe,ze,pt,Vt+Hn,Ge,it,Oe,Ce):O.copyTexSubImage2D(He,Pe,ze,pt,Ge,it,Oe,Ce);Te.bindFramebuffer(O.READ_FRAMEBUFFER,null),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Cr?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(He,Pe,ze,pt,Vt,Oe,Ce,Ue,Tt,cn,Rt.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(He,Pe,ze,pt,Vt,Oe,Ce,Ue,Tt,Rt.data):O.texSubImage3D(He,Pe,ze,pt,Vt,Oe,Ce,Ue,Tt,cn,Rt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Pe,ze,pt,Oe,Ce,Tt,cn,Rt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Pe,ze,pt,Rt.width,Rt.height,Tt,Rt.data):O.texSubImage2D(O.TEXTURE_2D,Pe,ze,pt,Oe,Ce,Tt,cn,Rt);Te.pixelStorei(O.UNPACK_ROW_LENGTH,_n),Te.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt),Te.pixelStorei(O.UNPACK_SKIP_PIXELS,Rr),Te.pixelStorei(O.UNPACK_SKIP_ROWS,hn),Te.pixelStorei(O.UNPACK_SKIP_IMAGES,ao),Pe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(He),Te.unbindTexture()},this.initRenderTarget=function(E){Ve.get(E).__webglFramebuffer===void 0&&qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qe.setTextureCube(E,0):E.isData3DTexture?qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qe.setTexture2DArray(E,0):qe.setTexture2D(E,0),Te.unbindTexture()},this.resetState=function(){Z=0,X=0,ge=null,Te.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const fr=.036,Wr=1.65,Cl=2*fr*Math.sin(Wr/2),Pl=24,Kh=new F(0,0,1),Jh=n=>new F(...n);function pg(n,e){const t=e.clone().cross(n).normalize();return new wr().setFromRotationMatrix(new dt().makeBasis(n,t,n.clone().cross(t)))}function Dr(n){return pg(new F(n==="left"?1:-1,0,0),Kh)}function WS(n,e){const t=Jh(n),i=Jh(e),r=t.distanceTo(i),s=i.clone().sub(t).normalize(),a=Math.asin(r/(2*fr)),o=t.lerp(i,.5).addScaledVector(Kh,fr*Math.cos(a)),l=c=>o.clone().addScaledVector(s,fr*Math.sin(c)).addScaledVector(Kh,-fr*Math.cos(c));return{halfAngle:a,pose(c){const h=l(c-Wr),d=l(c),u=d.clone().sub(h).normalize(),f=l(c-Wr/2).sub(h.clone().lerp(d,.5)).normalize();return{eye:h.toArray(),tip:d.toArray(),rotation:pg(u,f)}}}}const Wo=Array.from({length:Pl+1},(n,e)=>{const t=-Wr/2+Wr*e/Pl;return new F(Cl/2+fr*Math.sin(t),0,fr*(Math.cos(t)-Math.cos(Wr/2)))});function ll(n,e,t){const i=Jh(n),r=e==="tip"?Wo.at(-1):e==="middle"?Wo[Pl/2]:Wo[0],s=Wo.map(a=>a.clone().sub(r).applyQuaternion(t).add(i).toArray());return{points:s,eye:s[0],tip:s.at(-1),middle:s[Pl/2],heldAt:e}}function XS(n,e,t=.0025){return Array.from({length:9},(i,r)=>{const s=r/8,a=n.map((o,l)=>o+(e[l]-o)*s);return a[2]+=t*Math.sin(Math.PI*s),a})}const $S=Math.PI*2,qS=n=>n*Math.PI/180,Vc=(n,e,t)=>Math.min(t,Math.max(e,n)),ZS=n=>(n+3*Math.PI)%$S-Math.PI,Es=Math.hypot(.028,.11257),zr=Math.hypot(.1349,.0052),mg=Math.atan2(.11257,.028),gg=Math.atan2(.0052,.1349),jh=.0611,vg=.119,Qh=[[-1.91986,1.91986],[-1.74533,1.74533],[-1.69,1.69],[-1.65806,1.65806],[-2.74385,2.84121]],YS={left:{position:[-.26,-.14,0],yaw:.55},right:{position:[.26,-.14,0],yaw:Math.PI-.55}};function KS({position:n,yaw:e},t,i,r){const[s,a,o,l]=t,c=e-s,h=Math.cos(c),d=Math.sin(c),u=n[0]+.0388353*Math.cos(e),f=n[1]+.0388353*Math.sin(e),p=(L,H,W)=>[u+h*L-d*W,f+d*L+h*W,H],v=mg-a,m=gg-a-o,g=-a-o-l,x=.0303992,y=n[2]+.1166,b=x+Es*Math.cos(v),T=y+Es*Math.sin(v),S=b+zr*Math.cos(m),_=T+zr*Math.sin(m),w=S+jh*Math.cos(g),C=_+jh*Math.sin(g),A=-.0182778+.018;return{base:[...n],shoulder:p(x,y,A),elbow:p(b,T,A),wrist:p(S,_,A),palm:p(w,C,r),tip:p(w+i*Math.cos(g),C+i*Math.sin(g),r)}}function _g(n,e,t=-50){return JS(YS[n],e,t)}function JS(n,e,t,i=vg,r=-1778e-7,s=null){const{position:a,yaw:o}=n,l=e[0]-a[0]-.0388353*Math.cos(o),c=e[1]-a[1]-.0388353*Math.sin(o),h=Math.max(Math.hypot(l,c),18e-5),d=Math.atan2(c,l)-Math.asin(r/h),u=ZS(o-d),f=Math.sqrt(h*h-r*r),p=jh+i;if(s!==null){const m=f-.0303992,g=e[2]-a[2]-.1166,x=Math.max(1e-6,Math.hypot(m,g)),y=(x**2+p**2-s**2)/(2*x*p),b=Math.atan2(g,m)-Math.acos(Vc(y,-1,1));t=Math.max(t,b*180/Math.PI)}let v=null;for(let m=0;m<=100;m++){const g=qS(t+(m%2?1:-1)*Math.ceil(m/2)),x=f-.0303992-p*Math.cos(g),y=e[2]-a[2]-.1166-p*Math.sin(g),b=(x*x+y*y-Es*Es-zr*zr)/(2*Es*zr),T=-Math.acos(Vc(b,-1,1)),S=Math.atan2(y,x)-Math.atan2(zr*Math.sin(T),Es+zr*Math.cos(T)),_=mg-S,w=gg-S-T-_,C=-g-_-w,A=[u,_,w,C,Math.PI/2+.04867].map((W,P)=>Vc(W,...Qh[P])),L=KS(n,A,i,r),H=Math.hypot(...L.tip.map((W,P)=>W-e[P]));if((!v||H<v.error)&&(v={angles:A,points:L,error:H}),H<1e-5)break}return v}const ed=Math.PI/2+.04867;function jS(n,e,t,i=ed,r=-50){const{points:s}=_g(n,e,r),a=s.palm.map((f,p)=>(f-s.tip[p])/vg),o=Math.hypot(a[0],a[1]);if(o<1e-8)return i;const l=[a[1]/o,-a[0]/o,0],c=[-a[2]*l[1],a[2]*l[0],a[0]*l[1]-a[1]*l[0]],h=f=>t.reduce((p,v,m)=>p+v*f[m],0),d=ed+Math.atan2(h(c),h(l)),u=[-2,-1,0,1,2].map(f=>d+f*Math.PI).filter(f=>f>=Qh[4][0]&&f<=Qh[4][1]);return u.reduce((f,p)=>Math.abs(p-i)<Math.abs(f-i)?p:f,u[0])}const Dt=Object.freeze({halfWidth:.064,halfDepth:.083,height:.024,hover:.063}),Sn=Object.freeze(Object.fromEntries(["A","B"].flatMap((n,e)=>[-.019,0,.019].map((t,i)=>[n+(i+1),[(e?1:-1)*.014,t,Dt.height]])))),pn=Object.freeze(Object.fromEntries(["left","right"].map((n,e)=>{const t=e?1:-1;return[n,{home:[t*.122,.025,.12],ready:[t*.089,-.049,.105],handoff:[t*Cl/2,-.003,.111],...Object.fromEntries(Object.entries(Sn).map(([i,[r,s]])=>[i,[r,s,Dt.hover]]))}]}))),mn=["left","right"],gr=(n,e)=>n.map((t,i)=>t-e[i]),Hr=(n,e)=>n.reduce((t,i,r)=>t+i*e[r],0),QS=n=>Math.hypot(...n),Gt=(n,e)=>QS(gr(n,e)),oi=(n,e,t)=>n.map((i,r)=>i+t*(e[r]-i)),Ms=(n,e,t)=>Math.min(t,Math.max(e,n));function _t(n,e){throw new Ya(n,e)}function cl(n,e){return mn.includes(n)||_t('Choose the "left" or "right" arm.',e),n}function xg(n,e){return Gt(e,[n==="left"?-.014:.014,-.003,.111])<1e-4}function $f(n,e){return xg(n,e)?"handoff":Object.entries(pn[n]).find(([,t])=>Gt(t,e)<.001)?.[0]??null}function qf({holder:n="left"}={}){cl(n,1);const e=Object.fromEntries(mn.map(t=>[t,{position:[...pn[t].home],site:"home",jaw:t===n?"closed":"open",jawAmount:t===n?0:1,moving:!1,wristRoll:ed,pitchDegrees:-50}]));return{arms:e,holder:n,shuttle:ll(e[n].position,"eye",Dr(n)),passage:null,strands:[],events:[],status:"idle",error:"",line:null,phase:"At home",tick:0}}function Xo(n,e,t){const i=gr(t,e),r=Ms(Hr(gr(n,e),i)/(Hr(i,i)||1),0,1);return Gt(n,oi(e,t,r))}function ew(n,e,t,i){const r=gr(e,n),s=gr(i,t),a=gr(n,t),o=Hr(r,r),l=Hr(s,s),c=Hr(r,s),h=Hr(r,a),d=Hr(s,a),u=o*l-c*c;if(u>1e-12){const f=(c*d-l*h)/u,p=(o*d-c*h)/u;if(f>=0&&f<=1&&p>=0&&p<=1)return Gt(oi(n,e,f),oi(t,i,p))}return Math.min(Xo(n,t,i),Xo(e,t,i),Xo(t,n,e),Xo(i,n,e))}function tw(n){return[[n.shoulder,n.elbow,.019],[n.elbow,n.wrist,.018],[n.wrist,n.palm,.013],[n.palm,n.tip,.008]]}const bg=[{name:"Pad",w:Dt.halfWidth,d:Dt.halfDepth,h:Dt.height},{name:"Tray",w:.077,d:.092,h:.0093},{name:"Tray",w:.085,d:.099,h:.0058}];function yg(n,e,t,i){let r=0,s=1;for(let a=0;a<3;a++){const o=e[a]-n[a];if(Math.abs(o)<1e-12){if(n[a]<t[a]||n[a]>i[a])return!1}else{const l=(t[a]-n[a])/o,c=(i[a]-n[a])/o;if(r=Math.max(r,Math.min(l,c)),s=Math.min(s,Math.max(l,c)),r>s)return!1}}return!0}function nw(n,e,t){const[i,r,s]=e.at(-1),a=oi(i,r,1-.019/Gt(i,r)),o=[...e.slice(0,-1),[i,a,s],[a,r,0]];for(const[l,c,h]of o){Math.min(l[2],c[2])<h-5e-5&&_t(`Table obstruction under the ${n} arm.`,t);for(const{name:d,w:u,d:f,h:p}of bg){if(Math.min(l[2],c[2])>=p+h-5e-5)continue;const v=[-u-h,-f-h,-h],m=[u+h,f+h,p+h-5e-5];yg(l,c,v,m)&&_t(`${d} obstruction. Lift the ${n} tool to clear the fixture.`,t)}}}function Mg(n,[e,t,i],r){(Math.abs(e)>.19||t<-.13||t>.12||i>.22||i<.002)&&_t(`Workspace limit on the ${n} arm. Return the target to the work area.`,r)}function Zf(n,e,t={}){const i={};for(const r of mn){const s=n[r],[a,o,l]=s;Mg(r,s,e),Math.abs(a)<=Dt.halfWidth&&Math.abs(o)<=Dt.halfDepth&&l<Dt.height-5e-5&&_t("Pad obstruction. The tool cannot pass below the pad surface.",e);const c=_g(r,s,t[r]);(!Number.isFinite(c.error)||c.error>.002)&&_t(`Workspace limit on the ${r} arm. This pose exceeds the arm's reach or joint limits.`,e),i[r]=tw(c.points),nw(r,i[r],e)}for(const[r,s,a]of i.left)for(const[o,l,c]of i.right)ew(r,s,o,l)<a+c&&_t("Arm collision. The arms need more clearance along this path. Park one arm or separate their targets.",e)}function iw(){return new Promise(n=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(n):setTimeout(()=>n(performance.now()),16)})}function aT({onChange:n=()=>{},onEvent:e=()=>{},speed:t=1,frame:i=iw}={}){let r=qf(),s=Dr("left"),a=null,o=null,l=0,c=Ms(Number(t)||1,.25,12);const h=Symbol("interrupted");function d(k=0){if(r.status==="running"){const G=r.shuttle,U=gr(G.middle,G.eye),z=gr(G.tip,G.eye),ue=[U[1]*z[2]-U[2]*z[1],U[2]*z[0]-U[0]*z[2],U[0]*z[1]-U[1]*z[0]];for(const ee of mn){const de=r.arms[ee];if((ee===r.holder||de.jawAmount<1&&[G.tip,G.eye,G.middle].some(Y=>Gt(de.position,Y)<.0012))&&k>0){const Y=jS(ee,de.position,ue,de.wristRoll,de.pitchDegrees),pe=4*k/1e3;de.wristRoll+=Ms(Y-de.wristRoll,-pe,pe)}}}n(r)}function u(k){if(k!==l)throw h}function f(k,G={}){const U={type:k,line:r.line,tick:r.tick,...G};r.events.push(U),r.events.length>1024&&r.events.shift();const z=l;if(e(U,r),z!==l)throw h}function p(k=r.shuttle.heldAt){r.shuttle=ll(r.arms[r.holder].position,k,s)}const v=()=>Object.fromEntries(mn.map(k=>[k,r.arms[k].position]));function m(){for(const k of mn)r.arms[k].moving=!1}async function g(k,G,U){const z=await i();u(G);let ue=z,ee=0;for(;ee<k;){const de=await i();u(G);const xe=Math.min(k-ee,Ms(de-ue,1,50)*c);ee+=xe,ue=de,U(Math.min(1,ee/k)),r.tick++,d(xe),u(G)}}function x(k,G){Zf(k,G,{left:r.arms.left.pitchDegrees,right:r.arms.right.pitchDegrees})}async function y(k,G,U,z,ue,ee){const de={left:r.arms.left.pitchDegrees,right:r.arms.right.pitchDegrees},xe={[k]:U,[G]:z},Y=Math.max(...mn.map(he=>Math.abs(xe[he]-de[he])));if(!Y)return;let pe=0;await g(250,ue,he=>{const Se=Math.max(1,Math.ceil(Y*(he-pe)));for(let ve=1;ve<=Se;ve++){const ke=pe+(he-pe)*ve/Se,ye=Object.fromEntries(mn.map(Be=>[Be,de[Be]+ke*(xe[Be]-de[Be])]));Zf(v(),ee,ye);for(const Be of mn)r.arms[Be].pitchDegrees=ye[Be]}pe=he})}async function b(k,G,U,z=!0,ue=null){const ee=Object.fromEntries(mn.map(ke=>[ke,[...r.arms[ke].position]])),de=Object.fromEntries(mn.map(ke=>[ke,r.arms[ke].site])),xe=Object.keys(k),Y=Object.fromEntries(xe.map(ke=>[ke,Gt(ee[ke],k[ke])])),pe=Math.max(...Object.values(Y));let he=0;for(const ke of xe)r.arms[ke].moving=Y[ke]>1e-6;const Se=Math.max(90,pe/.225*1e3);let ve=0;pe>1e-6&&await g(Se,G,ke=>{const ye=ke*ke*(3-2*ke),Be=Math.max(1,Math.ceil((ye-ve)*pe/.0015));for(let Ye=1;Ye<=Be;Ye++){const tt=ve+(ye-ve)*Ye/Be,O={...ee};for(const Qe of xe)O[Qe]=oi(ee[Qe],k[Qe],tt);x(O,U);let wt=null;xe.includes(r.holder)&&(wt=ll(O[r.holder],r.shuttle.heldAt,s),W(wt,U));for(const Qe of xe)r.arms[Qe].position=O[Qe],r.arms[Qe].site=$f(Qe,O[Qe]);wt&&(r.shuttle=wt),ue?.()}mn.every(Ye=>(Y[Ye]??0)>1e-6)&&ye>ve&&he++,ve=ye}),u(G);for(const ke of xe){const ye=r.arms[ke];ye.site=$f(ke,ye.position),ye.moving=!1,z&&Y[ke]>1e-6&&f("move",{arm:ke,side:ke,from:de[ke],to:ye.site,position:[...ye.position]})}if(z&&he){const ke=Object.fromEntries(mn.map(ye=>[ye,r.arms[ye].site]));f("overlap",{from:de,to:ke,ticks:he})}}async function T(k,G,U,z){const ue=r.arms[k].position,ee=v();function de(xe,Y){const pe=Math.max(1,Math.ceil(Gt(xe,Y)/.0015));try{for(let he=1;he<=pe;he++)x({...ee,[k]:oi(xe,Y,he/pe)},z);return!0}catch(he){if(he instanceof Ya)return!1;throw he}}if(!de(ue,G)){const xe=oi(ue,G,.5),Y=[ue,G,xe].flatMap(he=>[-.065,.065,0].flatMap(Se=>[.025,.075,.125].map(ve=>[he[0],Ms(he[1]+Se,-.12,.11),he[2]+ve])));Y.sort((he,Se)=>Gt(ue,he)+Gt(he,G)-Gt(ue,Se)-Gt(Se,G));const pe=Y.find(he=>de(ue,he)&&de(he,G));pe||_t("The receiving path is obstructed. Start the pass from the other bank, or exchange the shuttle and retry.",z),await b({[k]:pe},U,z,!1)}await b({[k]:G},U,z,!1)}function S(k){const[G,U,z,ue]=k.args,ee=cl(G,k.line);if(k.kind==="move_to"){const de=[U,z,ue];de.some(Y=>typeof Y!="number"||!Number.isFinite(Y))&&_t("move_to needs three numeric coordinates in millimetres.",k.line);const xe=de.map(Y=>Y/1e3);return Mg(ee,xe,k.line),[ee,xe]}return U==="catch"?((r.passage?.stage!=="emerged"||ee!==r.passage.receiver)&&_t("The receiving arm can align at catch after the shuttle tip emerges.",k.line),[ee,r.shuttle.tip]):((typeof U!="string"||!Object.hasOwn(pn[ee],U))&&_t("Choose home, ready, handoff, or a marked site from A1 to B3.",k.line),[ee,pn[ee][U]])}function _(k,G){(r.holder!==k||r.arms[k].jaw!=="closed")&&_t(`The ${k} arm needs to hold the carrier. It is in the ${r.holder} gripper.`,G)}async function w(k,G,U){_(k,U);const z=A(k,U),ue=L();ue?.sites.at(-1)===z&&_t(`The current strand already ends at ${z}. Move to a different site.`,U),await b({[k]:pn[k][z]},G,U,!1),r.phase=`Touching ${z}`,await b({[k]:Sn[z]},G,U,!1),u(G);const ee=ue??H();ee.sites.push(z),ee.pending=z,f("anchor",{arm:k,side:k,site:z,strand:r.strands.length-1}),d(),u(G),r.phase=`Lifting from ${z}`,await b({[k]:pn[k][z]},G,U,!1)}async function C(k,G,U,z){k===G&&_t("Transfer needs a different receiving arm.",z),_(k,z),r.arms[G].jaw!=="open"&&_t("The receiver needs an open gripper.",z),mn.every(de=>xg(de,r.arms[de].position))&&(r.phase="Spacing the jaws for the curved shuttle",await b({left:pn.left.handoff,right:pn.right.handoff},U,z,!1)),(!mn.every(de=>Gt(r.arms[de].position,pn[de].handoff)<.003)||Gt(r.arms.left.position,r.arms.right.position)>Cl+.003)&&_t("Transfer blocked. Bring both tips to their handoff poses before exchanging the carrier.",z),await P(Dr(r.shuttle.heldAt==="eye"?k:G),U,z);const ee=r.shuttle.heldAt==="eye"?"tip":"eye";await Z(k,G,ee,U,z),f("transfer",{from:k,to:G})}function A(k,G){const U=r.arms[k].position,z=Object.keys(Sn).find(ue=>{const[ee,de]=Sn[ue],xe=[Math.sign(ee)*.034,Math.sign(de)*.052,Dt.hover];return Gt(U,pn[k][ue])<.002||Gt(U,xe)<.002});return z||_t("Move the carrier to a marked site before starting a passage.",G),z}function L(){const k=r.strands.at(-1);return k&&!k.finished?k:null}function H(){const k={sites:[],passes:[],links:[],closure:null,pending:null,finished:!1};return r.strands.push(k),k}function W(k,G){for(let U=1;U<k.points.length;U++){const z=k.points[U-1],ue=k.points[U],ee=Math.min(z[2],ue[2]);ee<-5e-5&&_t("Table obstruction. Lift the freely carried shuttle.",G);for(const de of bg)ee>=de.h-5e-5||yg(z,ue,[-de.w,-de.d,0],[de.w,de.d,de.h-5e-5])&&_t(`${de.name} obstruction. Lift the free shuttle. Only a guided pass can go below a port.`,G)}}async function P(k,G,U){const z=s.clone(),ue=z.angleTo(k);if(ue<1e-5)return;let ee=0;await g(230,G,de=>{const xe=Math.max(1,Math.ceil((de-ee)*ue*Cl/.001));for(let Y=1;Y<=xe;Y++){const pe=z.clone().slerp(k,ee+(de-ee)*Y/xe),he=ll(r.arms[r.holder].position,r.shuttle.heldAt,pe);W(he,U),s=pe,r.shuttle=he}ee=de})}async function V(k,G,U){const z=r.arms[k],ue=z.jawAmount,ee=G?0:1;await g(160,U,de=>{z.jawAmount=ue+de*(ee-ue)}),z.jaw=G?"closed":"open"}async function Z(k,G,U,z,ue){_(k,ue),(r.arms[G].jaw!=="open"||Gt(r.arms[G].position,r.shuttle[U])>.0012)&&_t("The open receiving jaw must align with the exposed shuttle before catching it.",ue),r.phase="Closing receiving gripper",await V(G,!0,z),r.holder=G,p(U),r.phase="Opening giving gripper",await V(k,!1,z)}async function X(k,G,U,z){if(r.shuttle.heldAt==="eye")return;const ue=[...r.arms[G].position];await b({[k]:pn[k].handoff},U,z,!1),await P(Dr(G),U,z),await T(G,r.shuttle.middle,U,z),await Z(k,G,"middle",U,z),await T(k,pn[k].home,U,z),await P(Dr(k),U,z),await T(k,r.shuttle.eye,U,z),await Z(G,k,"eye",U,z),await T(G,ue,U,z)}function ge(k,G,U,z,ue){const ee=k[2]>=Dt.height&&G[2]<Dt.height,de=k[2]<Dt.height&&G[2]>=Dt.height;if(ee||de){const xe=oi(k,G,(Dt.height-k[2])/(G[2]-k[2])),Y=ee?U.fromSite:U.toSite;Gt(xe,Sn[Y])>5e-4&&_t("The shuttle missed the selected guide opening. Reset and realign.",ue),ee?(U.entry=xe,U.trace.push(xe),f("pierce",{arm:z,site:Y,position:xe})):(U.exit=xe,U.trace.push(xe),f("emerge",{arm:z,site:Y,position:xe}))}G[2]<Dt.height&&(U.minZ=Math.min(U.minZ,G[2]),U.trace.push([...G]))}async function j(k,G,U,z,ue,ee){const de=r.passage;let xe=k;r.arms[U].moving=!0,await g(z?730:850,ue,Y=>{const pe=k+(G-k)*Y,he=Math.max(1,Math.ceil(Math.abs(pe-xe)*fr/65e-5));for(let Se=1;Se<=he;Se++){const ve=a.pose(xe+(pe-xe)*Se/he),ke=z?ve.tip:ve.eye,ye={...v(),[U]:ke};x(ye,ee);const Be=r.shuttle;if(r.arms[U].position=ke,r.arms[U].site=null,s=ve.rotation,p(z?"tip":"eye"),z){if(r.shuttle.eye[2]<Dt.height){if(!de.eyeBelow){const Ye=(Dt.height-Be.eye[2])/(r.shuttle.eye[2]-Be.eye[2]);de.threadTrace.push(oi(Be.eye,r.shuttle.eye,Ye))}de.eyeBelow=!0,de.threadTrace.push([...r.shuttle.eye])}if(de.eyeBelow&&Be.eye[2]<Dt.height&&r.shuttle.eye[2]>=Dt.height){const Ye=(Dt.height-Be.eye[2])/(r.shuttle.eye[2]-Be.eye[2]),tt=oi(Be.eye,r.shuttle.eye,Ye);Gt(tt,Sn[de.toSite])<5e-4&&(de.eyeExit=tt,de.threadTrace.push(tt))}}else ge(Be.tip,r.shuttle.tip,de,U,ee)}xe=pe}),r.arms[U].moving=!1}async function oe(k,G,U,z){_(k,z),r.passage&&_t("Catch and draw the current shuttle before starting another pass.",z);const ue=A(k,z),ee=G??(ue[0]==="A"?"B":"A")+ue[1];(typeof ee!="string"||!Object.hasOwn(Sn,ee)||ue[0]===ee[0])&&_t("Choose an exit on the opposite bank of the practice seam.",z);const de=L()?.pending;de&&de!==ue&&_t(`Start the pending pass at ${de}.`,z);const xe=k==="left"?"right":"left";o=[...r.arms[xe].position],a=WS(Sn[ue],Sn[ee]),r.phase="Indexing shuttle grip",await X(k,xe,U,z),ue[1]===ee[1]&&k==="left"!=(ue[0]==="A")&&await y(k,xe,-30,-90,U,z);const Y=L()?.passes.at(-1),pe=Y?await re(k,Y.eyeExit,Sn[ue],U,z):null,he=-a.halfAngle-.18,Se=a.halfAngle+.18,ve=a.pose(he);r.phase=`Aligning at ${ue}`;const ke=[ve.eye[0],ve.eye[1],Math.max(.118,ve.eye[2]+.012)];await b({[k]:ke},U,z,!1),await P(ve.rotation,U,z),await b({[k]:ve.eye},U,z,!1),r.passage={site:ue,fromSite:ue,toSite:ee,driver:k,receiver:xe,stage:"driving",entry:null,exit:null,trace:[],minZ:Dt.height,captured:!1,drawn:!1,eyeBelow:!1,eyeExit:null,threadTrace:[],link:pe},r.phase=`Driving ${ue} → ${ee}`,await j(he,Se,k,!1,U,z);const ye=r.passage;(!ye.entry||!ye.exit||ye.minZ>Dt.height-.001||!ye.trace.some((Be,Ye,tt)=>Ye&&Be[0]*tt[Ye-1][0]<=0&&Be[2]<Dt.height-.001))&&_t("The tip must enter, pass beneath the seam and emerge at the exit.",z),ye.stage="emerged",r.phase=`Tip exposed at ${ee}`}async function me(k,G,U){const z=r.passage;(!z||z.stage!=="emerged")&&_t("Drive the shuttle through a guide before catching it.",U),k!==z.receiver&&_t(`The ${z.receiver} arm is the receiver for this pass.`,U),await Z(z.driver,k,"tip",G,U),z.captured=!0,z.stage="captured",f("capture",{arm:k,from:z.driver,to:k,position:[...r.shuttle.tip]})}async function De(k,G,U){const z=r.passage;(!z||z.stage!=="captured"||k!==z.receiver)&&_t("Align and close the receiving jaw on the emerged shuttle before drawing it through.",U);const ue=z.driver;_(k,U),z.stage="drawing",r.phase="Clearing the driving arm",await T(ue,pn[ue].home,G,U),r.phase=`Drawing eye through ${z.toSite}`;const ee=a.halfAngle+.18;await j(ee,ee+Wr,k,!0,G,U),z.eyeExit||_t("The threaded eye has not cleared the exit guide.",U),z.stage="returning",r.phase="Returning the shuttle",await b({[k]:pn[k].handoff},G,U,!1),await P(Dr(ue),G,U),await b({[ue]:r.shuttle.eye},G,U,!1),await Z(k,ue,"eye",G,U),await T(k,o,G,U),await b({[ue]:pn[ue][z.toSite]},G,U,!1),await y(ue,k,-50,-50,G,U),z.drawn=!0;const de=L()??H();z.link&&de.links.push(z.link),de.pending||(de.sites.push(z.fromSite),f("anchor",{arm:ue,side:ue,site:z.fromSite,strand:r.strands.length-1})),de.pending=null,de.sites.push(z.toSite),de.passes.push({...z,stage:"drawn"}),f("draw",{arm:k,site:z.toSite,position:z.eyeExit}),f("anchor",{arm:ue,side:ue,site:z.toSite,strand:r.strands.length-1}),r.phase=`Pass drawn at ${z.toSite}`,r.passage=null,a=null}async function Xe(k,G,U){_(k,U);const z=A(k,U),ue=L();if(!ue?.pending)return w(k,G,U);ue.pending===z&&_t(`The current strand already ends at ${z}. Move to a different site.`,U),await b({[k]:pn[k][ue.pending]},G,U,!1),await oe(k,z,G,U);const ee=r.passage.receiver;await T(ee,r.shuttle.tip,G,U),await me(ee,G,U),await De(ee,G,U)}async function re(k,G,U,z,ue){r.phase="Laying the surface strand",await b({[k]:G},z,ue,!1);const ee=[[...r.shuttle.eye]],de=()=>{const xe=r.shuttle.eye;Gt(ee.at(-1),xe)>=.001&&ee.push([...xe])};for(const xe of XS(G,U).slice(1))await b({[k]:xe},z,ue,!1,de);return Gt(ee.at(-1),r.shuttle.eye)>1e-6&&ee.push([...r.shuttle.eye]),ee}async function Re(k,G){const{kind:U,line:z}=k;if(r.line=z,r.passage?.stage==="interrupted"&&_t("Reset the pad to clear the interrupted pass, then run your corrected program.",z),r.passage&&!["catch_shuttle","draw"].includes(U)&&(U!=="move"&&U!=="move_to"||k.args[0]!==r.passage.receiver||r.passage.stage!=="emerged")&&_t("The shuttle is in the guide. Align the receiving arm at catch, catch the shuttle, then draw.",z),U==="parallel"||U==="move"||U==="move_to"){const Y=U==="parallel"?k.moves:[k],pe=Object.fromEntries(Y.map(S));r.phase=U==="parallel"?"Moving both arms":`Moving ${Y[0].args[0]} arm`,U==="move"&&k.args[1]==="catch"?await T(k.args[0],r.shuttle.tip,G,z):await b(pe,G,z);return}const ue=cl(k.args[0],z);if(U==="drive")return oe(ue,k.args[1],G,z);if(U==="catch_shuttle")return me(ue,G,z);if(U==="draw")return De(ue,G,z);if(U==="transfer")return C(ue,cl(k.args[1],z),G,z);if(U==="anchor")return Xe(ue,G,z);_(ue,z);const ee=r.strands.at(-1);(!ee||ee.finished||ee.sites.length<2||ee.pending||!ee.passes.length)&&_t("Finish needs an open strand with at least two different anchored sites.",z);const de=[...r.arms[ue].position],xe=ee.passes.at(-1);r.shuttle.heldAt!=="eye"&&await X(ue,ue==="left"?"right":"left",G,z),ee.passes.length===1?ee.closure=await re(ue,xe.eyeExit,xe.entry,G,z):await b({[ue]:xe.eyeExit},G,z,!1),r.phase="Fastening the bench clip",await g(180,G,()=>{}),ee.clip=[...r.shuttle.eye],u(G),ee.finished=!0,await b({[ue]:de},G,z,!1),f("finish",{arm:ue,side:ue,strand:r.strands.length-1,sites:[...ee.sites]})}return{get state(){return r},setSpeed(k){Number.isFinite(k)&&(c=Ms(k,.25,12))},reset(k={}){return l++,r=qf(k),s=Dr(r.holder),a=null,o=null,d(),r},stop(){if(r.status!=="running")return r;l++,m();for(const G of mn)r.arms[G].jaw=G===r.holder?"closed":"open",r.arms[G].jawAmount=G===r.holder?0:1;const k=r.passage;return k&&!(k.stage==="emerged"&&r.holder===k.driver)&&!(k.stage==="captured"&&r.holder===k.receiver)&&(k.stage="interrupted"),r.status="stopped",r.phase="Motion stopped",f("stop"),d(),r},async run(k){if(r.status==="running")return r;const G=++l;r.error="",r.line=null,r.status="running";try{const U=Pp(k);for(const z of U){if(G!==l)return r;await Re(z,G),u(G),d()}if(G!==l)return r;r.status="complete",r.phase="Program complete",f("complete")}catch(U){if(U===h||G!==l)return r;m(),r.status="blocked",r.error=U.message,r.line=U.line??r.line,r.phase="Program blocked",f("blocked",{message:U.message})}return d(),r}}}const Sg={A1:[24,12],B1:[76,12],A2:[24,40],B2:[76,40],A3:[24,68],B3:[76,68]},ya=[["A1","B1"],["A2","B2"],["A3","B3"]],td=[["A1","B1","A2","B2","A3","B3"]],hl=[["A1","B2"],["A2","B1"]],Yf=[["A2","B3"],["A3","B2"]],Gd=[{id:"separate",title:"Separate bars",paths:ya,description:"An interrupted pattern gives each row its own strand.",tradeoff:"After each curved pass, a clip holds a short bridge over the same row. Count three finishes."},{id:"continuous",title:"Continuous zigzag",paths:td,description:"A running pattern carries one thread through all three rows.",tradeoff:"Between passes, the thread travels along the surface to the next entry. Count two diagonal links and one finish."},{id:"crossed",title:"Crossed pair",paths:hl,description:"Each needle pass enters on one row and exits on an adjacent row.",tradeoff:"The two clipped bridges make an X on top of the pad. Follow each strand separately through the crossing."}],nd=(n,e)=>n.length===e.length&&n.every((t,i)=>t===e[i]),Kf=(n,e,t)=>n.fromSite===e&&n.toSite===t||n.fromSite===t&&n.toSite===e,Ll=n=>Array.isArray(n)&&n.length===3&&n.every(Number.isFinite),wg=n=>Array.isArray(n)&&n.length>=2&&n.every(Ll),yr=(n,e)=>Math.hypot(...n.map((t,i)=>t-e[i]))<5e-4;function Jf(n,e,t){if(!wg(n)||!yr(n[0],e)||!yr(n.at(-1),t))return!1;const i=Math.min(e[2],t[2]);return n.some((r,s)=>{const a=n[s-1];if(!a||a[0]===r[0])return!1;const o=-a[0]/(r[0]-a[0]);return o>=0&&o<=1&&a[2]+o*(r[2]-a[2])<i-1e-6})}function rw(n){return!n.captured||!n.drawn||n.driver===n.receiver||!Object.hasOwn(Sn,n.fromSite)||!Object.hasOwn(Sn,n.toSite)||n.fromSite[0]===n.toSite[0]||!Ll(n.entry)||!Ll(n.exit)||!yr(n.entry,Sn[n.fromSite])||!yr(n.exit,Sn[n.toSite])?!1:Jf(n.trace,n.entry,n.exit)&&Jf(n.threadTrace,n.entry,n.exit)}function Ma(n){return(n.strands||[]).filter(e=>e.sites.length)}function dl(n){return(n.passes||[]).filter(rw)}function jf(n,e,t){const i=Math.min(e[2],t[2]);return wg(n)&&yr(n[0],e)&&yr(n.at(-1),t)&&n.every(r=>r[2]>=i-1e-6)&&n.some(r=>r[2]>i)}function id(n){const e=dl(n);return!n.finished||!Ll(n.clip)||!e.length||!nd(n.sites,e.flatMap(t=>[t.fromSite,t.toSite]))?!1:e.length===1?yr(n.clip,e[0].entry)&&jf(n.closure,e[0].exit,e[0].entry):yr(n.clip,e.at(-1).exit)&&n.links?.length===e.length-1&&n.links.every((t,i)=>jf(t,e[i].exit,e[i+1].entry))}function $o(n,e){const t=Ma(n);return t.length===e.length&&e.every(i=>t.some(r=>id(r)&&(nd(r.sites,i)||nd(r.sites,[...i].reverse()))))}function sw(n,e,t){return n.events.some(i=>i.type==="transfer"&&i.from===e&&i.to===t)}const Qf=['for entry in ["A1"]:','    move("left", entry)','    drive("left")','    move("right", "catch")','    catch_shuttle("right")','    draw("right")','    finish("left")'].join(`
`);function ep(n,e){return['move("left", "'+n+'")','drive("left", "'+e+'")','move("right", "catch")','catch_shuttle("right")','draw("right")','finish("left")'].join(`
`)}const aw=[{id:"orient",domains:["motion","motion"],title:"Meet the two arms",shortTitle:"Arm orientation",eyebrow:"Orientation",brief:"Spot the curved practice needle in Left’s jaw. Run the starter to move Left, then add a move that brings Right to its own ready mark.",objectives:["Left tip at ready","Right tip at ready"],hints:["Watch the needle. Which arm still shows Home after the starter runs?","Each move takes two names in quotes. The first names an arm and the second names a position.",'Copy the move onto a new line and change the first "left" to "right" on that line.'],starter:`# Watch the needle travel with Left.
move("left", "ready")

# Bring the receiving arm to ready.
`,check(n){return[n.arms.left.site==="ready",n.arms.right.site==="ready"]}},{id:"parallel",domains:["motion","motion"],title:"Move in parallel",shortTitle:"Parallel motion",eyebrow:"Coordination",brief:"The needle arm and the receiving arm have separate ready marks. Start them together so both are moving during the same part of the trip.",objectives:["Both tips at ready","Travel to ready overlapped"],hints:["Watch the first run. What is Right doing while Left is moving?","A parallel block starts one move for each arm on the same simulation clock.","Put with parallel(): above the two move lines and indent both by four spaces."],starter:`# These moves run one after the other.
move("left", "ready")
move("right", "ready")
`,check(n){return[["left","right"].every(e=>n.arms[e].site==="ready"),n.events.some(e=>e.type==="overlap"&&e.ticks>0&&e.to.left==="ready"&&e.to.right==="ready")]}},{id:"exchange",domains:["motion","motion"],title:"Exchange the needle",shortTitle:"Needle handoff",eyebrow:"Handoff",brief:"Meet at the handoff marks. Have Right take the needle and send Left home. Watch which jaw closes before the other opens.",objectives:["Right received and holds the needle","Empty left arm parked at home"],hints:["Run the two moves. Watch the gap between the jaws at their handoff marks.","The transfer command names the current holder first, then the receiving arm.",'After the approach, add transfer("left", "right") and move("left", "home").'],starter:`with parallel():
    move("left", "handoff")
    move("right", "handoff")

# Pass the needle, then park the empty arm.
`,check(n){const e=sw(n,"left","right");return[e&&n.holder==="right",e&&n.arms.left.site==="home"]}},{id:"separate",domains:["pattern","pattern"],title:"Make interrupted stitches",shortTitle:"Separate stitches",eyebrow:"Interrupted",brief:"Run the first row. Left drives the curved needle under the seam. Right catches it and draws the thread through. Extend the loop to clip a separate stitch on every row.",objectives:["A drawn pass across each row","Three separately clipped stitches"],targetPaths:ya,hints:["A and B mark opposite banks. Watch row 1 from the side. Where does the tip emerge before Right catches it?","drive picks the exit on the opposite bank in the same row. Keep finish inside the loop to clip each stitch.",'Extend the first line to for entry in ["A1", "A2", "A3"]: and keep the remaining lines indented.'],starter:`# Watch one stitch. Extend the entry list to sew all three.
`+Qf+`
`,check(n){const e=Ma(n).flatMap(dl);return[ya.every(([t,i])=>e.some(r=>Kf(r,t,i))),$o(n,ya)]}},{id:"continuous",domains:["pattern","pattern"],title:"Sew a running line",shortTitle:"Running stitch",eyebrow:"Continuous",brief:"Keep one strand for all three passes. Change when the clip closes so the thread links each exit to the next entry across the surface.",objectives:["All three row passes on one strand","Two surface links and one finish"],targetPaths:td,hints:["Compare your pad with the target. Separate bars have gaps where a running line has diagonal links.","Keep the strand open when the loop moves from one row to the next. Close its clip after the loop.",'Move finish("left") to the left margin. Leave draw("right") inside the loop.'],starter:`# The clip closes too soon. Change when finish runs.
`+Qf.replace('["A1"]','["A1", "A2", "A3"]')+`
`,check(n){const e=Ma(n),t=e.length===1?dl(e[0]):[];return[ya.every(([i,r])=>t.some(s=>Kf(s,i,r))),$o(n,td)]}},{id:"debug",domains:["pattern","pattern"],title:"Debug the crossed pair",shortTitle:"Debug a crossing",eyebrow:"Debugging",brief:"Two stitches, four guides. The starter makes parallel bars. Change just the exit guides so the clipped stitches form the X in the target.",objectives:["Two clipped stitches use the four guides","Both diagonals cross rows 1 and 2"],targetPaths:hl,hints:["Run the starter. Follow the dashed needle routes in the diagrams from bank A to bank B.","The second argument of drive picks the exit. For a diagonal, choose an exit on the other row.",'From A1, drive to "B2". From A2, drive to "B1". Keep the two finishes.'],starter:`# Bug: these exits make parallel bars.
`+ep("A1","B1")+`

`+ep("A2","B2")+`
`,check(n){const e=Ma(n),t=e.flatMap(i=>i.sites);return[e.length===2&&e.every(i=>i.sites.length===2&&id(i))&&hl.flat().every(i=>t.includes(i)),$o(n,hl)]}},{id:"challenge",domains:["pattern","pattern","motion","motion"],title:"Read a new pad layout",shortTitle:"Read a new pad",eyebrow:"Independent challenge",brief:"Name the pattern on rows 2 and 3. Meet in parallel, pass the needle to Left and park Right. Then sew both routes with Left driving and Right catching.",objectives:["Target pattern identified","Clipped stitches match the target","Parallel approach and right-to-left exchange","Right parked, then caught both passes"],setup:{holder:"right"},targetPaths:Yf,quiz:{prompt:"Which pattern does the target show?",options:Gd.map(({id:n,title:e})=>({id:n,label:e}))},hints:["Start with one target strand. Read its entry and exit before following the other.","Right holds the needle at first. Move both arms to handoff together, transfer to Left, then send Right home.","Drive from A2 to B3. Have Right catch and draw, then finish. Repeat with A3 and B2."],starter:`# Identify the pattern, then program the arms.
`,check(n,e){const{events:t}=n,i=t.findIndex(c=>c.type==="transfer"&&c.from==="right"&&c.to==="left"),r=t.findIndex((c,h)=>h>i&&c.type==="move"&&c.arm==="right"&&c.to==="home"),s=t.findIndex(c=>c.type==="pierce"),a=t.slice(0,Math.max(0,i)).some(c=>c.type==="overlap"&&c.ticks>0&&c.to.left==="handoff"&&c.to.right==="handoff"),o=Ma(n),l=o.flatMap(dl);return[e==="crossed",$o(n,Yf),i>=0&&a,i>=0&&r>i&&s>r&&l.length===2&&l.every(c=>c.driver==="left"&&c.receiver==="right")&&o.length===2&&o.every(id)&&n.holder==="left"&&n.arms.right.site==="home"]}}],ow=aw.map(({check:n,domains:e,...t})=>({setup:{holder:"left"},quiz:null,...t,domains:e,assess(i,r){const s=n(i,r);return t.objectives.map((a,o)=>({label:a,met:!!s[o],domain:e[o]}))}})),tp=['move("left", "ready")',"Bring the needle arm to its ready mark."],Wc=["with parallel():","Indent one move for each arm to start their travel together."],np=['transfer("left", "right")',"Pass the needle once both jaws are at their handoff marks."],qo=['move("left", "A1")',"Line up the needle arm over an entry guide."],ip=['drive("left")',"Drive under the seam to the guide directly across from the entry."],rp=['drive("left", "B2")',"Choose an exit on the opposite bank. A different row makes a diagonal."],lw=['move("right", "catch")',"Line up the receiving jaw with the emerged needle."],cw=['catch_shuttle("right")',"Close the receiving jaw on the needle at the exit."],hw=['draw("right")',"Draw the thread through. The receiver returns the needle to the driver."],dw=['finish("left")',"Use the bench clip to finish this strand. The next pass starts a fresh one."],Zo=[lw,cw,hw,dw],uw={orient:"ready",parallel:"ready",exchange:"handoff",challenge:"handoff"},rd={orient:{reference:[tp,['move("right", "home")',"Each arm has its own home and ready marks."]],feedback:["Move Left to its ready mark.","Left is ready. Bring Right to its mark too."],success:"Both tips are at their own ready markers."},parallel:{reference:[Wc,tp],feedback:["Bring both tips to their ready marks.","Both arrived. Put their moves in the same parallel block and watch their travel overlap."],success:"Both arms traveled toward ready at the same time."},exchange:{reference:[Wc,np,['move("left", "home")',"Give the new holder room by parking the empty arm."]],feedback:["Line up at the handoff marks and transfer the needle to Right.","Right has the needle. Send the empty left arm home."],success:"Right holds the needle and the empty left arm is home."},separate:{reference:[qo,ip,...Zo],feedback:["Look for a drawn pass on each row. After a drive, line up the other jaw, catch the needle and draw it through.","The row passes are present. Finish each strand before moving to the next entry."],success:"Three passes crossed under the seam. Three separate clipped bridges sit above it."},continuous:{reference:[qo,ip,...Zo],feedback:["Keep the same strand open while you draw a pass across each row.","Follow the thread from one exit to the next entry. Clip once after the third row."],success:"One running strand connects three curved passes with two links across the surface."},debug:{reference:[qo,rp,...Zo],feedback:["Use four guides on rows 1 and 2. Draw and finish each stitch separately.","Both stitches are present. Change the exits so each curved pass reaches the other row."],success:"Two independent stitches cross between rows 1 and 2."},challenge:{reference:[Wc,np,qo,rp,...Zo],feedback:["Trace the two routes in the target diagram, then choose the matching name.","Check both diagonals against the target on rows 2 and 3. Draw and finish each stitch.","Move to the handoff marks together, then pass the needle from Right to Left.","After the handoff send Right home. Use Left to drive both passes and Right to catch and draw each one."],success:"Pattern identified, both stitches drawn and the two-arm handoff complete."}},Eg=ow.map(n=>({...n,concept:n.eyebrow,goals:n.objectives,mode:"python",scene:{setting:"suturing",holder:n.setup.holder,targets:uw[n.id]??"none",...n.targetPaths?{view:"pad"}:{}},rubrics:n.domains.map((e,t)=>n.quiz&&t===0?"recognition":e==="motion"?"coordination":"construction"),reference:rd[n.id].reference,success:rd[n.id].success})).concat(Zp),fw={id:"suturing",title:"Suturing Lab",summary:"Team up two arms to guide a curved needle through a split practice pad.",intro:"One arm guides the needle under the seam. The other catches it and draws the thread through. Practice three patterns on a synthetic pad, then guide two OpenArm robots through an interrupted stitch and a mattress stitch.",endingTitle:"Two passes, one knot",ending:"You guided the needle across the practice pad and back. The arms traded roles, parked the needle and tightened the two ends together.",missions:Eg};function pw(n,{state:e,answer:t=null}={}){const i=Eg.find(h=>h.id===n);if(!i)throw new RangeError("Unknown suturing mission: "+n);if(i.scene.openarm)return Yp(n,{state:e});const r=e?.suturing,s=r?i.assess(r,t):[],a=i.goals.map((h,d)=>({label:h,domain:i.rubrics[d],met:!!s[d]?.met})),o=a.findIndex(h=>!h.met),l=r?.status==="complete"&&!r.passage&&o<0;let c;return l?c=i.success:r?.status==="blocked"?c=r.error:r?.status==="stopped"?c="The program stopped. Replay it from the start to check your work.":r?.status==="complete"&&r.passage?c=r.passage.stage==="captured"?"The receiver has the needle. Use draw to pull the thread through.":"The tip is waiting at the exit. Line up the receiving arm, catch the needle and draw the thread through.":o>=0&&r?.status==="complete"?c=rd[n].feedback[o]:c="Run your Python to check the arms and the pad.",{criteria:a,passed:l,message:c}}const Tg={recognition:"Pattern recognition",construction:"Pattern construction",coordination:"Arm coordination"},Gr=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Di=n=>n?n[0].toUpperCase()+n.slice(1):"—",ir=(n,e)=>{n.textContent!==e&&(n.textContent=e)},mw=`<dl class="suture-scores" data-suture-scores aria-label="Assessment results" hidden>
  ${Object.entries(Tg).map(([n,e])=>'<div data-score-group="'+n+'"><dt>'+e+'</dt><dd data-suture-score="'+n+'">—</dd></div>').join("")}
</dl>`,gw=`<section class="suture-dock" data-suture-dock aria-label="Practice pad and arm measurements" hidden>
  <div class="suture-inspection" data-suture-inspection hidden>
    <div class="suture-diagrams">
      <figure><figcaption>Target</figcaption><div data-suture-diagram="target"></div></figure>
      <figure><figcaption>Your pad</figcaption><div data-suture-diagram="actual"></div></figure>
    </div>
    <div class="suture-pattern-tools">
      <label data-suture-question hidden><span>Which pattern does the target show?</span>
        <select data-suture-pattern><option value="">Choose a pattern</option>${Gd.map(n=>'<option value="'+Gr(n.id)+'">'+Gr(n.title)+"</option>").join("")}</select>
      </label>
      <p class="suture-summary"><b data-suture-phase role="status"></b><span data-suture-strands></span></p>
      <p class="suture-key"><i class="under" aria-hidden="true"></i>Under pad <i class="over" aria-hidden="true"></i>On top</p>
    </div>
  </div>
  <div class="suture-arm-bar">
    <dl class="suture-arms">
      ${["left","right"].map(n=>'<div data-suture-arm="'+n+'"><dt>'+Di(n)+" arm</dt><dd><b data-site>—</b><span data-role>—</span></dd></div>").join("")}
    </dl>
    ${mw}
    <div class="suture-lab-tools" role="group" aria-label="Lab references"><button type="button" data-suture-atlas>${je("guide",16)}<span>Pattern atlas</span></button><button type="button" data-suture-log>${je("prompt",16)}<span>Run log</span></button></div>
  </div>
</section>`,vw=`<dialog class="suture-dialog" aria-labelledby="suture-dialog-title"><div class="guide-head"><h2 id="suture-dialog-title"></h2><button type="button" class="icon-button" data-close-suture aria-label="Close lab reference">${je("close",18)}</button></div><div class="suture-reference-content" data-suture-content></div></dialog>`;function Xc(n,e,t=Sg){const i=Object.entries(t).map(([o,[l,c]])=>{const h=o.startsWith("A");return`<text x="${l+(h?-8:8)}" y="${c+3.4}" text-anchor="${h?"end":"start"}">${o}</text><circle cx="${l}" cy="${c}" r="3.6"/>`}).join(""),r=n.filter(o=>o.sites.length).map(({sites:o,linkCount:l,clipped:c,tied:h})=>{const d=o.map(p=>t[p]),u='<polyline data-sites="'+o.join(" ")+'" points="'+d.map(p=>p.join(",")).join(" ")+'"/>';let f="";for(let p=0;p<l;p++)f+='<path class="on-pad" d="M'+d[2*p+1]+"L"+d[2*p+2]+'"/>';if((c||h)&&d.length===2){const[[p,v],[m,g]]=d;f+='<path class="on-pad" d="M'+p+","+v+"Q"+(p+m)/2+","+((v+g)/2-13)+" "+m+","+g+'"/>'}return h&&d.length===4&&(f+='<path class="on-pad" d="M'+d[3]+"L"+d[0]+'"/>'),u+f}).join(""),s=[...new Set(n.flatMap(o=>o.sites))].map(o=>{const[l,c]=t[o];return`<circle class="attached-guide" cx="${l}" cy="${c}" r="3.2"/>`}).join(""),a=n.map(({sites:o,linkCount:l,clipped:c,tied:h})=>{const d=o.filter((f,p)=>p%2===0).map((f,p)=>f+" to "+o[2*p+1]),u=h?"tied strand":c?"clipped bridge":l+" surface links";return d.join(", ")+" under pad, "+u}).join("; ")||"no drawn passes";return`<svg class="peg-diagram" viewBox="-7 1 114 78" role="img" aria-label="${Gr(e+", "+a)}" focusable="false"><path class="pad-seam" d="M50 2v77"/>${i}${r}${s}</svg>`}const sp=n=>n.map(e=>({sites:e,linkCount:e.length/2-1,clipped:e.length===2}));function ap(n){return n.scene?.openarm?n.targetPaths[0].length===2?{A1:[24,40],B1:[76,40]}:{A1:[24,22],B1:[76,22],A2:[24,58],B2:[76,58]}:Sg}function _w(n,e){if(!n)return[];const t=n.mission.steps.slice(0,n.step),i=t.filter(s=>s.kind==="pull").length,r=e.targetPaths[0].slice(0,i*2);return i?[{sites:r,linkCount:i-1,tied:t.at(-1).kind==="tie"}]:[]}function xw(n){return n.map(e=>{const t=(e.passes||[]).filter(i=>i.captured&&i.drawn).flatMap(i=>[i.fromSite,i.toSite]);return{sites:t,linkCount:Math.min(e.links?.length||0,Math.max(0,t.length/2-1)),clipped:!!e.closure?.length}}).filter(e=>e.sites.length)}const bw=`<article class="suture-atlas-entry">
  <svg class="suture-section" viewBox="0 0 132 82" role="img" aria-label="Cross-section of the practice pad. The dashed curve passes below the seam. A solid bridge crosses above it." focusable="false">
    <rect x="2" y="32" width="60" height="38" rx="5" fill="#adc7be"/><rect x="70" y="32" width="60" height="38" rx="5" fill="#adc7be"/>
    <path d="M25 32Q66 18 107 32" fill="none" stroke="#80522d" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M25 32Q66 87 107 32" fill="none" stroke="#574675" stroke-width="3" stroke-dasharray="4 3"/>
    <g fill="#fff7dd" stroke="#524664" stroke-width="2"><circle cx="25" cy="32" r="3"/><circle cx="107" cy="32" r="3"/></g>
    <g font-family="sans-serif" font-weight="bold" font-size="12" text-anchor="middle" fill="#3e3a4b"><text x="25" y="20">A</text><text x="107" y="20">B</text></g>
  </svg><div><h3>A stitch from the side</h3><p>The needle curves under the seam from an entry to an exit. The other jaw catches it and draws the thread through.</p><p>The dashed line marks a pass inside the pad. A solid line marks thread on top.</p></div></article>`;function yw(n){const e=n.from||"free pose",t=n.to||"free pose";switch(n.type){case"move":return Di(n.arm)+" moved from "+e+" to "+t+".";case"overlap":return"Both tips moved together for "+n.ticks+" simulation frames.";case"transfer":return"The needle passed from "+e+" to "+t+".";case"pierce":return"Needle entered the pad at "+(n.fromSite||n.site)+".";case"emerge":return"Needle emerged at "+(n.toSite||n.site)+".";case"capture":return Di(n.receiver||n.arm)+" caught the emerged needle.";case"draw":return Di(n.receiver||n.arm)+" drew the thread through.";case"finish":return"Clipped strand "+(n.strand+1)+" · "+(n.sites||[]).join(" → ");case"decision":return[n.left,n.test,n.right,"→",n.pass?"True":"False"].join(" ");case"openarm":case"blocked":return n.message;case"complete":return"Program finished.";case"stop":case"stopped":return"Program stopped.";default:return Di(n.type)}}function Mw(n,e){if(!n)return"";switch(n.stage){case"driving":return n.entry&&e&&e[2]<n.entry[2]?"Under seam · "+n.fromSite+" → "+n.toSite:"Driving "+n.fromSite+" → "+n.toSite;case"emerged":return"Tip out at "+n.toSite;case"captured":return Di(n.receiver)+" has the needle";case"drawing":return Di(n.receiver)+" drawing thread";case"returning":return"Returning needle to "+Di(n.driver);default:return"Needle pass "+n.fromSite+" → "+n.toSite}}function Sw(n,e){const t=C=>n.querySelector(C),i=t("[data-suture-dock]"),r=t("[data-suture-scores]"),s=t(".suture-dialog"),a=t("[data-suture-pattern]"),o=t("[data-suture-inspection]"),l=t("[data-suture-question]"),c=t("[data-suture-diagram=target]"),h=t("[data-suture-diagram=actual]"),d=t("[data-suture-phase]"),u=t("[data-suture-strands]"),f=["left","right"].map(C=>{const A=t("[data-suture-arm="+C+"]");return{side:C,site:A.querySelector("[data-site]"),role:A.querySelector("[data-role]")}});let p,v,m,g,x,y,b=-1;function T(){const C=(v?.events||[]).filter(L=>L.type!=="anchor"),A=t("[data-suture-content]");A.innerHTML=C.length?'<ol class="suture-log">'+C.map(L=>"<li><b>Line "+(Number(L.line)||1)+"</b><span>"+Gr(yw(L))+"</span></li>").join("")+"</ol>":"<p>Run a program to see what the arms did on each line.</p>"}function S(C){y=C,ir(t("#suture-dialog-title"),C),C==="Run log"?T():t("[data-suture-content]").innerHTML=bw+Gd.map(A=>'<article class="suture-atlas-entry">'+Xc(sp(A.paths),A.title)+"<div><h3>"+Gr(A.title)+"</h3><p>"+Gr(A.description)+"</p><p>"+Gr(A.tradeoff)+"</p></div></article>").join(""),s.showModal(),s.scrollTop=0}t("[data-suture-atlas]").addEventListener("click",()=>S("Pattern atlas")),t("[data-suture-log]").addEventListener("click",()=>S("Run log")),t("[data-close-suture]").addEventListener("click",()=>s.close()),s.addEventListener("click",C=>{if(C.target!==s)return;const A=s.getBoundingClientRect();(C.clientX<A.left||C.clientX>A.right||C.clientY<A.top||C.clientY>A.bottom)&&s.close()}),a.addEventListener("change",()=>e.onSuturing?.("pattern",a.value));function _(C){if(v=C,i.hidden||!p)return;for(const{side:L,site:H,role:W}of f){if(p.scene?.openarm){const V=v?.poses?.[L];ir(H,V?.holding||"Open"),ir(W,"");continue}const P=v?.arms?.[L];ir(H,P?.moving?"Moving":Di(P?.site||(P?"free pose":""))),ir(W,v?.holder?L===v.holder?"Needle":"Receiver":""),W.dataset.holding=String(v?.holder===L)}if(!o.hidden){const L=v?.passage;d.dataset.stage=L?.stage||"idle";const H=v?.mission?.steps?.[v.step];ir(d,p.scene?.openarm?H?H.action:"Knot secured":Mw(L,v?.shuttle?.tip));const W=v?.strands||[],P=p.scene?.openarm,V=P?_w(v,p):xw(W),Z=P?+!!V[0]?.tied:W.filter(ge=>ge.finished).length,X=JSON.stringify([V,Z]);if(X!==g){h.innerHTML=Xc(V,"Your pad",ap(p));const ge=V.reduce((j,oe)=>j+oe.sites.length/2,0);ir(u,ge+(ge===1?" pass":" passes")+" · "+Z+(Z===1?" finished strand":" finished strands")),g=X}}const A=v?.events?.length||0;s.open&&y==="Run log"&&b!==A&&T(),b=A}function w(C,A){const L=!!A.scene?.openarm,H=C.seriesId==="suturing"||L;if(i.setAttribute("aria-label",C.seriesId==="reef"?"Subsea tools and run log":C.seriesId==="mars"?"Arm measurements":"Practice pad and arm measurements"),t("[data-suture-atlas]").hidden=L,i.hidden=!H,r.hidden=!H||!A.rubrics?.length,!H){p=null;return}if(p=A,o.hidden=!A.targetPaths?.length,l.hidden=!A.quiz,i.classList.toggle("has-quiz",!!A.quiz),m!==A.id){if(m=A.id,o.hidden)c.innerHTML="";else{const Z=sp(A.targetPaths);L&&(Z[0].tied=!0),c.innerHTML=Xc(Z,"Target stitches",ap(A))}g=""}a.value=C.patternAnswer||"",a.disabled=!!C.busy,_(L?C.openarm:C.suturing);const W=C.stepChecks||[],P=A.rubrics||[],V=A.id+"/"+W.map(Boolean).join("/");if(x!==V){x=V;for(const Z of Object.keys(Tg)){const X=t("[data-suture-score="+Z+"]"),ge=P.filter(oe=>oe===Z).length,j=P.filter((oe,me)=>oe===Z&&W[me]).length;X.parentElement.hidden=!ge,X.dataset.met=j,X.dataset.total=ge,X.dataset.status=j===ge&&ge?"met":"pending",ir(X,j+" / "+ge),X.setAttribute("aria-label",j+" of "+ge+" met")}}}return{update:w,updateLive:_}}const qt=(n,e,t)=>({unit:n,values:[e,t]}),Pn=(n,e,t,i)=>({kind:n,point:[e,55,t],color:i}),ma=(n,e=[-142,61,0])=>({name:n,point:e}),$c=(n,e,t=91)=>({kind:n,sites:e,half:t,origin:[0,55,69]}),ww=n=>({blue:Pn(n,28,65,3247078),gold:Pn(n,131,65,16755993)}),Ag=[{id:"reef-power",name:"Wake the buoy",measure:"Voltage",rule:"At least 12 V",sensors:{blue:qt("V",10.8,12.7),gold:qt("V",12.5,11.3)},brace:ma("rail",[-140,62,-33]),items:ww("cell"),ports:{socket:[-34,55,-33]},deliveries:1},{id:"reef-plume",name:"Trace the plume",measure:"Turbidity",rule:"Above 8 NTU",sensors:{pier:qt("NTU",3,11),inlet:qt("NTU",14,6),reef:qt("NTU",2,3)},brace:ma("lid",[-142,67,-39]),items:{pier:Pn("vial",-14,64,5619428),inlet:Pn("vial",69,64,16748109),reef:Pn("vial",152,64,6938284)},ports:{cooler:[-41,55,-39]},deliveries:1},{id:"reef-net",name:"Ghost gear",measure:"Obstacle",rule:"Height + 20 mm",sensors:{ridge:qt("mm",74,91)},carrier:$c("net",{bin:[0,55,-71]}),clearance:"ridge"},{id:"reef-light",name:"Find the light",measure:"Light · PAR",rule:"80 to 140 inclusive",sensors:{west:qt("",61,167),arch:qt("",178,80),east:qt("",121,55)},brace:ma("rack",[-158,56,-49]),items:{tile:Pn("tile",73,61,16741968)},ports:{west:[-56,55,-49],arch:[41,55,-49],east:[138,55,-49]},deliveries:1},{id:"reef-filter",name:"Restore flow",measure:"Flow",rule:"Verify ≥ 5 L/min",sensors:{intake:qt("L/min",1.4,2.3)},brace:ma("gate",[-151,67,-40]),items:{screen:Pn("screen",-39,-40,14778437),spare:Pn("screen",130,55,9427903)},ports:{tray:[104,55,-55],intake:[-39,55,-40]},deliveries:2,verify:"intake"},{id:"reef-sort",name:"Sort the drift",measure:"Mass",rule:"Heavy if ≥ 50 g",sensors:{cap:qt("g",12,25),loop:qt("g",50,38),float:qt("g",41,50)},brace:ma("rail",[-157,61,-44]),items:{cap:Pn("cap",-23,67,16440663),loop:Pn("loop",67,67,2927271),float:Pn("float",157,67,16739390)},ports:{light:[-39,55,-46],heavy:[96,55,-46]},deliveries:3},{id:"reef-sound",name:"Listen to the reef",measure:"Slope",rule:"At most 5°",sensors:{west:qt("°",4,11),east:qt("°",9,5)},carrier:$c("recorder",{west:[-63,55,-59],east:[63,55,-59]},92)},{id:"reef-return",name:"Bring it home",measure:"Recovery",rule:"Dry pod · ridge + 20 mm",sensors:{blue:qt("% RH",26,73),gold:qt("% RH",81,35),ridge:qt("mm",82,95),dock:qt("%",0,0)},items:{blue:Pn("pod",62,-75,3247078),gold:Pn("pod",151,-75,16036902)},ports:{socket:[0,65,69]},carrier:$c("case",{dock:[-80,55,-65]},88),clearance:"ridge",deliveries:1,verify:"dock"}].map((n,e)=>({chapter:e+1,world:"reef",items:{},ports:{},deliveries:0,...n})),Ew=n=>Ag.find(e=>e.id===n);function Rg(n,e){const{mission:t,variant:i}=n;if(Object.hasOwn(t.sensors,e))return e==="intake"&&n.delivered.spare==="intake"?[5.6,6.1][i]:e==="dock"&&n.landed?100:t.sensors[e].values[i]}function vr(n,e){const{unit:t}=n.mission.sensors[e],i=n.log[e];return i===void 0?"—":i+(!t||t==="%"||t==="°"?"":" ")+t}function oT(n,e){const{mission:t}=n;if(!Object.hasOwn(t.sensors,e))return null;let i;e==="ridge"?i=[-123,17+Rg(n,e),0]:Object.hasOwn(n.positions,e)?i=n.positions[e]:i=t.ports[e]??t.carrier?.sites[e];const s=Object.hasOwn(n.log,e)?e+" · "+vr(n,e):'read("'+e+'")';return{arm:"sensor",target:i,label:s}}const Gs=(n,e,t=n.origin)=>[t[0]+(e==="left"?-n.half:n.half),t[1],t[2]];function Cg(n,e){const[t,i,r]=n.mission.ports[e];if(n.mission.id!=="reef-sort")return[t,i,r];const s=Object.values(n.delivered).filter(a=>a===e).length;return[t+(s?26:-26),i,r]}const Dn=n=>({tip:n,gap:.38,holding:""}),Vs=n=>Dn([n==="left"?-196:196,109,32]),di=([n,,e],t=151)=>[n,t,e],kl=(n,e)=>Object.fromEntries(["left","right"].map(t=>[t,{tip:Gs(n,t,e),gap:.125,holding:n.kind}])),Pg=(n,e,t)=>n+(e-n)*t,qc=(n,e,t)=>e.map((i,r)=>Pg(n[r],i,t));function Tw(n,e,t){const i={};for(const r of["left","right"]){const s=n.poses[r],a=e.poses[r];i[r]={tip:qc(s.tip,a.tip,t),gap:Pg(s.gap,a.gap,t),holding:s.holding}}return{...n,poses:i,center:n.center&&qc(n.center,e.center,t),positions:Object.fromEntries(Object.keys(n.positions).map(r=>[r,qc(n.positions[r],e.positions[r],t)]))}}function Aw(n){let e=n,t=0;const i=[];function r(a,o,l={}){const c={...e.poses,...l},h={...e,...o,poses:c,positions:{...e.positions,...o.positions}};if(h.cargo&&(h.positions[h.cargo]=c.right.tip),h.center&&h.mission.ports.socket)for(const d of Object.keys(h.delivered))h.positions[d]=[h.center[0],h.center[1]+10,h.center[2]];i.push({from:e,to:h,ms:a,end:t+=a}),e=h}function s(a,o){return{next:e,message:a,value:o,motion:{duration:t,at(l){if(l>=1)return e;const c=Math.max(0,l*t),h=i.find(u=>c<u.end),d=1-(h.end-c)/h.ms;return Tw(h.from,h.to,d*d*(3-2*d))}}}}return{step:r,result:s}}const Rw=new Map([["read",1],["move",2],["grip",1],["lift",[1,2]],["place",1]]);function lT(n,e){return kp(n,Rw,"Use read, move, grip, lift or place. See the command guide for examples.",e)}const Il=["left","right"],jr=Object.keys,Ws=n=>n[0].toUpperCase()+n.slice(1),Gi=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e),at=(n,e)=>{throw new Ya(e,n.line)};function cT(n,e=0){return{mission:n,variant:e,log:{},focus:null,logCount:0,poses:{left:Vs("left"),right:Vs("right")},positions:Object.fromEntries(Object.entries(n.items).map(([t,i])=>[t,i.point])),center:n.carrier?.origin,at:{left:null,right:null},braced:!1,cargo:null,delivered:{},flying:!1,landed:!1,verified:!1}}function Qr({mission:n,log:e}){return jr(n.sensors).filter(t=>t!=="dock"&&!Gi(e,t))}function Mr(n){return jr(n.delivered).length}function Ga(n){const{mission:e}=n;return Mr(n)===e.deliveries&&(!e.carrier||n.landed)&&(!e.verify||n.verified)&&!Qr(n).length}function op(n,e,t){return Gi(n.log,e)||at(t,'Take a reading first with read("'+e+'").'),n.log[e]}function Cw(n,e,t){const{mission:i}=n;n.braced||at(t,"The station can slide. Hold the "+(i.brace?.name??"handle")+" with Left before lifting.");const r=Qr(n);if(["reef-power","reef-plume","reef-return"].includes(i.id)){const s=r.filter(a=>a!==i.clearance);s.length&&at(t,"Compare the sensors before you pick. Still missing "+s.join(" and ")+".")}i.id==="reef-power"&&n.log[e]<12&&at(t,Ws(e)+" reads "+vr(n,e)+". The buoy needs at least 12 V. Compare the two cells."),i.id==="reef-plume"&&n.log[e]<=8&&at(t,Ws(e)+" reads "+vr(n,e)+". Look for the cloudy sample above 8 NTU."),i.id==="reef-return"&&n.log[e]>=40&&at(t,"The "+e+" pod reads "+vr(n,e)+". Use the dry one below 40% relative humidity."),i.id==="reef-filter"&&(op(n,"intake",t),e==="spare"&&!n.delivered.screen&&at(t,"The intake is occupied. Move the clogged screen to the tray first.")),i.id==="reef-sort"&&op(n,e,t)}function Pw(n,e,t,i){const{mission:r}=n;r.id==="reef-light"&&(Qr(n).length&&at(i,"Compare all three light readings before setting down the tile."),(n.log[t]<80||n.log[t]>140)&&at(i,Ws(t)+" measures "+n.log[t]+". For this tile, choose a spot between 80 and 140, including both ends.")),r.id==="reef-filter"&&(e==="screen"?t!=="tray":t!=="intake")&&at(i,"The clogged screen belongs in the tray. The spare fits the intake."),r.id==="reef-sort"&&n.log[e]>=50!=(t==="heavy")&&at(i,"The "+e+" weighs "+vr(n,e)+". Items at exactly 50 g go to heavy too. Check your comparison.")}function Lw(n,e,t){const{mission:i,at:r}=n;i.carrier||at(e,"This station needs a steady Left. Use Right to lift the item."),n.flying&&at(e,'The load is already clear. Carry it with move("both", ...).'),Mr(n)!==i.deliveries&&at(e,"Pack the dry pod into the socket before you lift the case."),(!n.braced||r.right!=="handle")&&at(e,"Grip the left handle and line up Right at its handle before lifting together."),Qr(n).length&&at(e,"Read "+Qr(n).join(" and ")+" before the lift.");const s=e.args[1]??(i.clearance?null:83);Number.isFinite(s)||at(e,'Give the clearance in millimeters, for example lift("both", 90).'),i.clearance&&s<n.log[i.clearance]+20&&at(e,"The ridge is "+n.log[i.clearance]+" mm high. Add 20 mm so the load clears it."),(s<65||s>130)&&at(e,"The hoist can carry the load at 65 to 130 mm above the deck.");const a=di(n.center,55+s);return t.step(255,{},kl(i.carrier,n.center)),t.step(595,{center:a,flying:!0},kl(i.carrier,a)),t.result("Lift both ends · "+s+" mm of clearance")}function kw(n,e,t,i){const{mission:r}=n;n.flying||at(e,"Line up each tool at its handle, then lift the load with both."),Gi(r.carrier.sites,t)||at(e,"Choose a landing site from "+jr(r.carrier.sites).join(", ")+".");const s=di(r.carrier.sites[t],n.center[1]);return i.step(720,{center:s,at:{left:t,right:t}},kl(r.carrier,s)),i.result("Keep both ends level over "+t)}function Iw(n,e,t){const{mission:i,at:r}=n,s=r.right;(!n.flying||!Gi(i.carrier.sites,s))&&at(e,"Move the lifted load to a landing site with both tools first."),i.id==="reef-sound"&&n.log[s]>5&&at(e,Ws(s)+" slopes "+vr(n,s)+". Above 5° the recorder might tip. Check the other site.");const a=i.carrier.sites[s],o=kl(i.carrier,a);return t.step(550,{center:a},o),t.step(240,{flying:!1,landed:!0,braced:!1},Object.fromEntries(Il.map(l=>[l,Dn(o[l].tip)]))),t.step(285,{},Object.fromEntries(Il.map(l=>[l,Dn(di(o[l].tip))]))),t.step(400,{at:{left:null,right:null}},{left:Vs("left"),right:Vs("right")}),t.result("Set the "+i.carrier.kind+" down at "+s+" and release both grips")}function Nw(n,e){const[t,i]=e.args,{mission:r}=n;if(Il.includes(t)||at(e,'Use "left" or "right" for each approach.'),n.flying&&at(e,'One end would tip down. Move the suspended load with "both".'),t==="left"){n.braced&&at(e,"Left is supporting the station. Keep it still and work with Right.");const s=r.brace?.name??"handle";return i!==s&&at(e,"Left steadies the "+s+'. Try move("left", "'+s+'").'),Dn(di(r.brace?.point??Gs(r.carrier,t)))}if(n.cargo)return Gi(r.ports,i)||at(e,"Carry the "+n.cargo+" to "+jr(r.ports).join(" or ")+"."),{...n.poses.right,tip:di(Cg(n,i),163)};if(i==="handle"&&r.carrier)return Dn(di(Gs(r.carrier,t)));if(!Gi(r.items,i)){const s=jr(r.items).filter(a=>!n.delivered[a]);r.carrier&&s.push("handle"),at(e,"Right is empty. Move it to "+s.join(", ")+".")}return n.delivered[i]&&at(e,"You already placed the "+i+". Look for the next item."),r.deliveries===Mr(n)&&at(e,"Everything is packed. Move Right to the handle."),Dn(di(n.positions[i]))}function hT(n,e){const{mission:t}=n,i=Aw(n),{kind:r,args:s=[]}=e,[a,o]=s;if(r==="read"){Gi(t.sensors,a)||at(e,"Choose a sensor from "+jr(t.sensors).join(", ")+".");const l=Rg(n,a),c={...n.log,[a]:l},h=n.verified||a===t.verify&&(a==="intake"?l>=5:l===100);return i.step(360,{log:c,focus:a,logCount:n.logCount+1,verified:h}),i.result(Ws(a)+" · "+vr({...n,log:c},a),l)}if((Ga(n)||n.landed||!t.carrier&&Mr(n)===t.deliveries)&&at(e,t.verify&&!n.verified?'Check your repair with read("'+t.verify+'").':"All equipment is in place. Remove the extra movement."),r==="move"||r==="parallel"){const l=r==="parallel"?e.moves:[e];if(r==="move"&&a==="both")return kw(n,e,o,i);r==="parallel"&&!Il.every(d=>l.some(u=>u.args[0]===d))&&at(e,"Use one move for Left and one for Right.");const c={...n.at},h={};for(const d of l){const[u,f]=d.args,p=Nw(n,d);h[u]=p,c[u]=f}return i.step(440,{at:c},h),i.result(l.map(d=>Ws(d.args[0])+" to "+d.args[1]).join(" + "))}if(r==="grip"){const l=t.brace?.name??"handle";(a!=="left"||n.at.left!==l||n.braced)&&at(e,"Move Left to the "+l+" and grip it once. Right closes when you use lift.");const c=t.brace?.point??Gs(t.carrier,"left");return i.step(320,{},{left:Dn(c)}),i.step(230,{braced:!0},{left:{tip:c,gap:.125,holding:l}}),i.result("Left holds the "+l)}if(r==="lift"){if(a==="both")return Lw(n,e,i);t.carrier&&t.deliveries===Mr(n)&&at(e,'One tool cannot hold this load level. Lift with "both".'),(a!=="right"||s.length!==1)&&at(e,'Use lift("right") to pick up a small item.'),n.cargo&&at(e,"Right already holds the "+n.cargo+". Move to its destination.");const l=n.at.right;Gi(t.items,l)||at(e,"Line up Right over an item before lifting it."),Cw(n,l,e);const c=n.positions[l],h={tip:c,gap:.103,holding:l};return i.step(360,{},{right:Dn(c)}),i.step(220,{cargo:l},{right:h}),i.step(430,{},{right:{...h,tip:di(c,163)}}),i.result("Lift the "+l+" by its cap")}if(r==="place"){if(a==="both")return Iw(n,e,i);const l=n.cargo,c=n.at.right;(a!=="right"||!l)&&at(e,n.flying?'Lower both handles together with place("both").':"Lift an item with Right before placing it."),Gi(t.ports,c)||at(e,"Carry the "+l+" over a destination first."),Pw(n,l,c,e);const h=Cg(n,c);i.step(385,{},{right:{...n.poses.right,tip:h}});const d={...n.delivered,[l]:c},u=jr(d).length===t.deliveries&&!t.carrier;return i.step(215,{delivered:d,cargo:null},{right:Dn(h)}),i.step(300,{},{right:Dn(di(h))}),u&&(i.step(215,{braced:!1},{left:Dn(n.poses.left.tip)}),i.step(315,{},{left:Dn(di(n.poses.left.tip))}),i.step(300,{at:{left:null,right:null}},{left:Vs("left"),right:Vs("right")})),i.result("Seat "+l+" in "+c+(u?" and release the brace":""))}at(e,"Choose a reef command from the guide.")}const Uw='<svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="16" cy="16" r="14"/><circle cx="16" cy="16" r="9" opacity=".6"/><path d="M16 2v28M2 16h28" opacity=".5"/><path d="M16 16 27 7a14 14 0 0 1 3 9Z" fill="currentColor" stroke="none" opacity=".6"/><circle cx="11" cy="12" r="2.3" fill="currentColor" stroke="none"/></svg>',Dw='<section class="survey" data-reef-dock aria-label="Survey instruments" hidden><div class="instrument-title">'+Uw+'<div><strong data-reef-title></strong><small data-reef-rule></small></div></div><dl data-reef-sensors aria-live="polite" aria-atomic="true"></dl><button type="button" data-reef-swap title="Change the readings and keep your program">'+je("reset",15)+"<span></span></button></section>";function Ow(n,e){const t=o=>n.querySelector(o),i=t("[data-reef-dock]"),r=t("[data-reef-sensors]"),s=t("[data-reef-swap]");s.onclick=()=>e.onSuturing("survey"),r.addEventListener("click",o=>{const l=o.target.closest("[data-locate-sensor]");if(!l||l.disabled)return;const c=l.getAttribute("aria-pressed")!=="true";for(const h of r.querySelectorAll("button"))h.setAttribute("aria-pressed",String(c&&h===l));e.onLocateSensor(c?l.dataset.locateSensor:null)});let a;return function(l,c){if(i.hidden=l.seriesId!=="reef",i.hidden){a=null;return}const h=Ew(c.id),d=l.openarm?.mission.id===c.id?l.openarm:null,u=d?.variant??0;s.disabled=l.busy||!l.ready;const f=[c.id,l.robot,u,s.disabled,d?.logCount,d&&Ga(d),JSON.stringify(d?.log)].join("/");a!==f&&(a=f,i.dataset.complete=String(!!d&&Ga(d)),t("[data-reef-title]").textContent="Survey "+(u?"B":"A")+" · "+h.measure,t("[data-reef-rule]").textContent=h.rule,s.querySelector("span").textContent="Try survey "+(u?"A":"B"),r.innerHTML=Object.keys(h.sensors).map(p=>{const v=d&&Object.hasOwn(d.log,p);return'<div data-reef-sensor="'+p+'" data-measured="'+!!v+'" data-recent="'+(p===d?.focus)+'"><dt><button type="button" data-locate-sensor="'+p+'" title="Locate '+p+'" aria-pressed="false" '+(s.disabled?"disabled ":"")+'aria-label="Locate '+p+' on the deck">'+p+"</button></dt><dd>"+(v?vr(d,p):"—")+"</dd></div>"}).join(""))}}function Fw(n){const e=n.endsWith("so101"),t=n.startsWith("dual"),i=e?"#f58448":"#fffdf4",s='<g fill="none" stroke="#1b3447" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.2">'+(e?'<path d="M12 44 9 22 26 9 42 21" stroke-width="10"/><path d="M12 44 9 22 26 9 42 21" stroke-width="6" stroke="'+i+'"/><rect x="6" y="17" width="8" height="10" rx="1" fill="#ffae67"/><rect x="22" y="6" width="9" height="8" rx="1" fill="#ffae67"/><path d="M39 21v12h4M39 23l8 4 1 4" stroke-width="3"/>':'<path d="M13 42 17 15Q18 8 28 12L44 20" stroke-width="13"/><path d="M13 42 17 15Q18 8 28 12L44 20" stroke-width="9" stroke="'+i+'"/><circle cx="14" cy="37" r="5" fill="#53c8bb"/><circle cx="21" cy="13" r="5" fill="#f59246"/><path d="M43 20v7m-5 9-2-4v-5h14v5l-2 4" stroke-width="3"/><path d="M40 23h6" stroke="#ffb839" stroke-width="3"/>')+'<path fill="#476c80" d="M2 50v-5l5-4h12l5 4v5Z"/><path d="M7 46h12" stroke="#c5e8e8"/></g>';return'<svg viewBox="0 0 92 60" aria-hidden="true"><path d="M3 53h86" stroke="#9ebac0" stroke-width="2"/>'+(t?'<g transform="translate(0 12) scale(.8)">'+s+'</g><g transform="translate(92 12) scale(-.8 .8)">'+s+"</g>":'<g transform="translate(17 2)">'+s+"</g>")+"</svg>"}const Bw='<dialog class="robot-dialog" aria-labelledby="robot-heading"><div class="series-dialog-head"><h2 id="robot-heading">Choose your robot</h2><button type="button" class="icon-button" data-close-robot aria-label="Close robot choices">'+je("close",18)+'</button></div><div class="robot-content"><p data-robot-brief></p><div data-robot-choices></div><label><input type="checkbox" data-robot-default> Use this choice for new missions in this series</label><p class="robot-note">Switching restarts this attempt. Your code, blocks and completed missions stay saved.</p></div></dialog>';function zw(n,e){const t=o=>n.querySelector(o),i=t(".robot-dialog"),r=t("[data-action=robot]"),s=t("[data-robot-default]");let a;return r.onclick=()=>{s.checked=!1,i.showModal(),i.querySelector("[aria-pressed=true]").focus({preventScroll:!0})},t("[data-close-robot]").onclick=()=>i.close(),i.addEventListener("click",o=>{const l=o.target.closest("[data-robot-choice]");l&&(i.close(),e(l.dataset.robotChoice,s.checked))}),function(l,c){r.disabled=!!(l.busy||l.roverBusy);const h=[l.seriesId,c.id,l.robot].join("/");if(h===a)return;a=h;const d=fl(l.seriesId,c),u=l.robot||d[0],f=ld(l.seriesId,c),p=Tp(l.seriesId,c,u);n.dataset.robot=u,n.toggleAttribute("data-clamp",p);const v=jo[u].label;t("[data-model-name]").textContent=v,r.title="Choose your robot",r.setAttribute("aria-label","Choose your robot, current robot "+jo[u].name),t("[data-robot-brief]").textContent=f?"This task needs two grips. With one arm, control a powered rail clamp with Left and your robot with Right.":"Try the same program on either arm. Both use the classroom angles in your command guide.",t("[data-robot-choices]").innerHTML=d.map(y=>{const b=jo[y];return'<button type="button" data-robot-choice="'+y+'" aria-pressed="'+(u===y)+'">'+Fw(y)+"<span><strong>"+b.name+"</strong><small>"+b.description+"</small></span><i>"+je("check",15)+"</i></button>"}).join("");const m=p?"Left clamp":"Left arm";for(const y of n.querySelectorAll("[data-suture-arm=left] dt,[data-arm-color=left] dt"))y.textContent=m;const g=t("[data-med-arm=left]");g.lastChild.textContent=m,g.setAttribute("aria-label","Use "+m.toLowerCase());const x=p?"Left controls the rail clamp. Right controls the "+v+". ":"";t("[data-robot-info]").textContent=x+(l.seriesId==="skills"?"The grip follows guided contacts at the two factory stands.":c.scene?.openarm?"The tools follow guided paths to the targets in this exercise.":l.seriesId==="suturing"?"The practice fixture checks tool positions and guides the thread.":"The classroom simulator uses SO-101 joint and contact measurements. Alternate robots follow these tool positions with their own moving joints."),t(".stage").setAttribute("aria-label",v+(p?" and a powered clamp":"")+" simulator")}}const Hw="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2040%2040'%3e%3cpath%20fill='%23202b52'%20d='M8%201h25l6%206v25l-7%207H7l-6-6V8z'/%3e%3cpath%20fill='none'%20stroke='%23ff9060'%20stroke-width='5.2'%20stroke-linecap='round'%20stroke-linejoin='round'%20d='m14%2026-4.3-12.8%207.8-4.1%208.4%205.1'/%3e%3cpath%20fill='%23ff9060'%20d='M11%2026h6l2.8%204.5H22V34H6.5v-3.5h2.7z'/%3e%3cpath%20fill='%23c7f57d'%20d='m25%2012.3%204.4-1.1%205.6%204.3-.6%202.5-6.1-3.1-1.7.5zm-1.8%203.4%202.4-.9%201.9%204.9%206.4%201.5-1.7%202.2-7-1.5z'/%3e%3cg%20fill='%23202b52'%3e%3ccircle%20cx='10'%20cy='13'%20r='1.3'/%3e%3ccircle%20cx='14.2'%20cy='25.5'%20r='1.5'/%3e%3c/g%3e%3c/svg%3e",It=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Or=n=>String(n).padStart(2,"0"),lp={reef:C0,skills:H0,mars:N0,medical:k0,suturing:B0},Gw={reef:"Beacon Reef · Coastal research station",skills:"Toy factory · From blocks to Python",mars:"Houston training link · Ember Station",medical:"Houston · Robotics teaching lab",suturing:"Robotics workcell · Synthetic pad"},Vw={success:"check",error:"alert",info:"info"},Ww=`<svg class="mission-dial" viewBox="0 0 64 64" role="img" aria-label="Joint position" data-dial>
  <rect x="1" y="1" width="62" height="62" rx="15" fill="#235247"/>
  <g stroke="#639485" stroke-width=".8" opacity=".48"><path d="M9 21h46M7 33h50M9 45h46M20 8v47M32 6v51M44 8v47"/></g>
  <g data-bearing-dial><circle cx="32" cy="33" r="20" fill="#2e6152" stroke="#a0c3aa" stroke-dasharray="1 4"/>
    <g data-dial-target><circle cx="32" cy="13" r="5" fill="#295747" stroke="#e2f7a6" stroke-width="2"/><circle cx="32" cy="13" r="1.6" fill="#e2f7a6"/></g>
    <g data-dial-needle><path d="m29 31 2-13q1-4 2 0l2 13-3 4Z" fill="#ff935f" stroke="#573824" stroke-width="1"/>
      <circle cx="32" cy="33" r="5" fill="#ff935f"/><circle cx="32" cy="33" r="2" fill="#355844"/></g>
  </g>
  <g data-gripper-dial hidden stroke-linejoin="round"><path d="M22 48v-9l-6-10 2-12 4-1 1 12 8 10v10Z" fill="#ffa879" stroke="#493e32" stroke-width="1.4"/>
    <g data-dial-finger><path d="m33 40 5-12-1-12 4-1 5 13-6 15Z" fill="#ff9161" stroke="#493e32" stroke-width="1.4"/></g>
    <rect x="20" y="39" width="23" height="10" rx="3" fill="#d8e3ce"/><circle cx="36" cy="41" r="3" fill="#37584b"/>
  </g></svg>`;function cp(n,e){return String(n??"").split(`
`).map((t,i)=>{const s=t.split(/(#[^\n]*|\b(?:for|in|range|with|if|else)\b|\b(?:arm|left|right)\b|\b-?\d+(?:\.\d+)?\b|\b[a-z_]+(?=\())/g).map((l,c)=>c%2===0?It(l):'<span class="syntax-'+(l.startsWith("#")?"comment":["arm","left","right"].includes(l)?"object":/^-?\d/.test(l)?"number":"call")+'">'+It(l)+"</span>").join(""),a=t.match(/^\s*arm\.([a-z_]+)\(/)?.[1];return'<div class="code-row" data-current="'+(!!e&&a===e)+'"><span class="code-number" aria-hidden="true">'+Or(i+1)+"</span><code>"+(s||" ")+"</code></div>"}).join("")}function ht(n,e){const t=String(e??"");n.textContent!==t&&(n.textContent=t)}const Xw=[["arm.base(30)","Turn the base to 30 degrees."],["angle = 30","Give a number a name you can reuse."],["arm.base(angle)","Use the number saved in angle."]],$w=[["rover.turn(15)","Turn left 15°. A negative number turns right."],["rover.drive(10)","Roll forward 10 cm. A negative number reverses."],["rover.park()","Stop the wheels. The arm unlocks when the rover is lined up at the stop."]],Ss=[{id:"left",label:"Left",name:"Steer left 15 degrees",key:"ArrowLeft",icon:"steerLeft",act:"turn",value:15},{id:"forward",label:"Forward",name:"Drive forward 10 cm",key:"ArrowUp",icon:"forward",act:"drive",value:10},{id:"reverse",label:"Reverse",name:"Reverse 10 cm",key:"ArrowDown",icon:"reverse",act:"drive",value:-10},{id:"right",label:"Right",name:"Steer right 15 degrees",key:"ArrowRight",icon:"steerRight",act:"turn",value:-15},{id:"park",label:"Park",name:"Park rover",key:"P",icon:"park",act:"park"}],qw=`<section class="rover-dock" data-rover-dock aria-label="Rover controls" hidden>
  <div class="rover-dock-inner">
    <div class="rover-instruments">
      <svg class="rover-pointer" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="20" fill="#403445" stroke="#af8c8c"/>
        <path d="M22 3v4m0 30v4M3 22h4m30 0h4" stroke="#f0d8bf" stroke-width="1.5"/>
        <g data-rover-pointer><path d="m22 8 6 20-6-4-6 4Z" fill="#ffba78" stroke="#2e2431" stroke-width="1.5"/><circle cx="22" cy="22" r="2" fill="#402e43"/></g>
      </svg>
      <div class="rover-destination">
        <div class="rover-destination-line"><b data-rover-target>Science stop</b><span data-rover-phase role="status">Route</span></div>
        <p data-rover-cue>Drive to the marker and park to use the arm.</p>
        <div class="rover-last" data-rover-last hidden><span>Last move</span><code data-rover-command></code></div>
      </div>
      <dl class="rover-telemetry" aria-label="Rover navigation">
        <div><dt>Range</dt><dd data-rover-range>—</dd></div><div><dt>Heading</dt><dd data-rover-heading>—</dd></div>
      </dl>
    </div>
    <div class="rover-hand-controls">
    <label class="rover-step"><span>Step</span><select data-rover-step aria-label="Drive step size"><option value="10">10 cm</option><option value="30">30 cm</option></select>${je("chevron",11)}</label>
    <div class="drive-pad" role="group" aria-label="Rover drive pad">${Ss.map(n=>'<button type="button" data-rover="'+n.id+'" aria-label="'+n.name+'" aria-keyshortcuts="'+n.key+'" title="'+n.name+" ("+n.key.replace("Arrow","")+')">'+je(n.icon,18)+"<span>"+n.label+"</span></button>").join("")}</div></div>
  </div>
</section>`;function Zw(n,e={}){n.innerHTML=`
    <a class="skip" href="#control-desk">Skip to robot controls</a>
    <header class="masthead"><div class="header-inner">
      <button type="button" class="brand" data-action="workspace" aria-label="RobotScool workbench"><img src="${Hw}" alt="" width="35" height="35"><span>RobotScool</span></button>
      <nav class="site-nav" aria-label="Main navigation">
        <button type="button" data-action="workspace" class="nav-tab" aria-current="page">${je("bench",17)}<span>Workbench</span></button>
        <button type="button" data-action="map" class="nav-tab">${je("map",17)}<span>Mission map</span></button>
      </nav>
      <div class="series-progress">
        <button type="button" data-action="series" class="series-trigger" aria-label="Choose mission series" aria-haspopup="dialog">
          <span class="series-trigger-caption">Series</span><strong data-series-current-name>Field Crew</strong>${je("chevron",13)}
        </button>
        <div class="course-progress">
          <div class="progress-caption"><span>Series progress</span><b data-progress-label></b></div>
          <div class="segments" role="progressbar" aria-label="Missions complete" aria-valuemin="0" aria-valuenow="0"></div>
        </div>
      </div>
      <button type="button" class="guide-trigger" data-action="guide" aria-label="Field guide">${je("guide",17)}<span>Field guide</span></button>
    </div></header>
    <main class="shell">
      <h1 class="visually-hidden" data-page-title>Robot workbench</h1>
      <div class="workspace" data-workspace>
        <div class="bench-main">
        <section class="stage" aria-label="Arm simulator">
          <div class="scene-window">
          <div class="sim-viewport" data-viewport></div>
          <div class="stage-top">
            <div class="stage-identity"><button type="button" class="model-tag" data-action="robot" aria-haspopup="dialog">${Ww}<span class="robot-caption">Robot</span><span data-model-name>SO-101</span>${je("chevron",13)}</button>
              <div class="grip-status" data-holding role="status" aria-live="polite" hidden>${je("focus",14)}<span>Grip sensor · <b data-held-label></b></span></div>
            </div>
            <div class="sim-status"><i class="status-dot"></i><span data-sim-status>Starting</span></div>
          </div>
          <div class="stage-bottom">
            <div class="skill-readout" data-skill-readout></div>
            <div class="orbit-note">${je("orbit",16)}<span>Drag to orbit <b>·</b> Scroll to zoom</span></div>
            <div class="camera-tools" aria-label="Camera controls">
              <button type="button" data-action="camera-rover" aria-label="Rover view" title="Rover view" hidden>${je("rover",17)}</button>
              <button type="button" data-action="camera-arm" aria-label="Arm view" title="Arm view" hidden>${je("arm",17)}</button>
              <button type="button" data-action="camera-pad" aria-label="Pad detail" title="Pad detail" hidden>${je("cube",16)}</button>
              <button type="button" data-action="camera-side" aria-label="Side view" title="Side view" hidden>${je("bench",16)}</button>
              <button type="button" data-action="camera-home" aria-label="Reset camera" title="Reset camera">${je("focus",16)}</button>
              <button type="button" data-action="camera-top" aria-label="Top view" title="Top view">${je("top",16)}</button>
              <button type="button" data-action="expand" aria-label="Expand simulator" title="Expand simulator">${je("expand",16)}</button>
            </div>
          </div>
          <div class="stage-message" data-stage-message role="status"><span class="loader"></span><p data-load-text>Starting the simulator…</p><button type="button" class="light-button" data-action="retry" hidden>Retry simulator</button></div>
          </div>
          ${qw}
          ${W0}
          ${Dw}
          ${gw}
          ${E0}
        </section>
        <section class="readouts" data-readouts aria-label="Measured joint angles" hidden>
          <h2>${je("sliders",15)} Measured angles</h2>
          <dl class="readout-list" data-readout-list></dl>
        </section>
        </div>
        <div class="lesson-tools">
        <aside class="mission card" aria-labelledby="mission-title">
          <div class="mission-banner">
            <div class="mission-intro">
              <div class="mission-meta"><span class="eyebrow mission-number"><span data-mission-count></span></span><span class="concept-chip" data-concept></span></div>
              <h2 id="mission-title" tabindex="-1" data-mission-title></h2>
            </div>
            <span class="hero-patch" data-mission-patch></span>
          </div>
          <p class="mission-brief" data-brief></p>
          <section class="goals" aria-label="Mission goals">
            <h3 data-goal-heading>Mission goals</h3><ol data-goal-list></ol>
          </section>
          <div class="mission-actions">
            <button type="button" class="hint-button" data-action="hint">${je("bulb",18)}<span data-hint-label>Get a hint</span><span class="hint-counter" data-hint-counter></span>${je("chevron",13)}</button>
            <p class="hint-text" data-hint-text hidden></p>
            <div data-feedback role="status" aria-live="polite" hidden><span data-feedback-icon></span><span data-feedback-text></span></div>
            <button type="button" class="primary-button" data-action="check"><span>${je("check",19)}Check mission</span>${je("arrow",17)}</button>
            <button type="button" class="primary-button" data-action="next" hidden><span>${je("check",19)}<span data-next-label>Next mission</span></span>${je("arrow",17)}</button>
          </div>
        </aside>
        <div class="tool-column">
        <section id="control-desk" class="control-desk card" tabindex="-1" aria-labelledby="control-heading">
          <div class="panel-head">
            <h2 class="panel-title" id="control-heading">${je("sliders",20)}<span data-control-heading>Joint controls</span></h2>
            <div class="segmented" aria-label="Control mode">
              <button type="button" data-mode="blocks" aria-pressed="false" hidden>Blocks</button>
              <button type="button" data-mode="sliders" aria-pressed="true">Sliders</button>
              <button type="button" data-mode="code" aria-pressed="false">Python</button>
            </div>
          </div>
          <div data-slider-area>
            <div class="joints" data-joint-list></div>
            ${X0}
            <div class="panel-footer">
              <button type="button" class="text-button" data-action="all-joints" aria-expanded="false"><span data-all-joints-label>All joints</span>${je("chevron",13)}</button>
              <button type="button" class="text-button reset-trigger" data-action="reset">${je("reset",14)}Reset mission</button>
            </div>
          </div>
          <div class="editor-area" data-editor-area hidden>
            ${T0}
            <div class="editor-wrap"><div class="line-rail" data-line-rail aria-hidden="true"></div><textarea aria-label="Python editor" data-editor maxlength="8192" wrap="off" autocomplete="off" autocapitalize="off" spellcheck="false" rows="5"></textarea></div>
            <div class="panel-footer editor-actions"><button type="button" class="run-button" data-action="run">${je("run",15)}<span data-run-label>Run Python</span></button><button type="button" class="run-button suture-stop" data-action="suture-stop" hidden>${je("stop",15)}Stop program</button><button type="button" class="text-button reset-trigger" data-action="reset">${je("reset",14)}Reset mission</button>
              <label class="stitch-pace" data-stitch-pace hidden><span>Speed</span><select aria-label="Playback speed" title="Speed of arm playback" data-playback-speed><option value="0.5">½×</option><option value="1" selected>1×</option><option value="2">2×</option></select></label>
            </div>
          </div>
        </section>
        <section class="mirror card" aria-label="Python companion">
          <div class="panel-head" data-mirror-heading><h2 id="mirror-heading" class="panel-title">${je("code",18)}<span data-side-title>Python mirror</span></h2><div class="mirror-label" data-mirror-label><i></i>Live</div></div>
          <p class="panel-desc" data-side-description>Your slider moves, written in Python.</p>
          <div class="mirror-code" data-mirror-code aria-label="Python command preview"></div>
          <details class="command-guide" data-command-guide hidden>
            <summary><span class="panel-title">${je("guide",18)}Command guide</span><span class="guide-count" data-examples-count></span>${je("chevron",16)}</summary>
            <div class="command-reference" data-reference></div>
          </details>
        </section>
        </div>
        </div>
      </div>
      <section class="map-section" data-map hidden aria-label="Mission map">
        <div class="map-sheet">
          <div class="map-series-bar" data-map-series role="group" aria-label="Mission series"></div>
          <div class="map-header">
            <div class="map-story"><span class="story-origin" data-story-origin>Houston training link · Ember Station</span>
              <h2 id="map" tabindex="-1" data-map-title>Field Crew</h2>
              <p data-page-summary>Follow the route from your first robot hello to a delivery you program yourself.</p>
              <p class="series-ending" data-series-ending hidden></p>
              <button type="button" data-action="resume-series" class="map-resume"><span data-resume-text></span>${je("arrow",16)}</button>
            </div>
            <div class="story-art" data-map-art></div>
          </div>
          <div class="map-stations">
            <svg class="map-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M12 24H89Q96 24 96 37V63Q96 76 89 76H12" fill="none" stroke="currentColor" stroke-width="2.3" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/></svg>
            <ol class="mission-list" data-map-list></ol>
          </div>
        </div>
      </section>
    </main>
    ${vw}
    ${Bw}
    <dialog class="series-dialog" aria-labelledby="series-dialog-title">
      <div class="series-dialog-head"><h2 id="series-dialog-title">Mission series</h2><button type="button" class="icon-button" data-action="close-series" aria-label="Close mission series">${je("close",18)}</button></div>
      <div class="series-choices" data-series-choices></div>
    </dialog>
    <dialog class="guide-dialog" aria-labelledby="guide-title"><div class="guide-head"><h2 id="guide-title">${je("guide",22)}Field guide</h2><button type="button" data-action="close-guide" class="icon-button" aria-label="Close field guide">${je("close",18)}</button></div>
      <div class="guide-content"><h3>Working at the bench</h3><p data-guide-intro>Start with the mission goals. Move the arm, watch how it responds, then choose <strong>Check mission</strong>. Open a hint when you want a clue.</p>
        <p data-robot-info></p>
        <p data-reef-notebook hidden><a href="./reef-notebook.html" target="_blank" rel="noopener">Open the Reef Rescue field notebook ↗</a><br>Record both surveys, then print or save your results as a PDF.</p>
        <h3>Python commands</h3><div data-guide-reference></div>
        <h3>Keyboard controls</h3><dl class="shortcuts"><div><dt><kbd>Tab</kbd></dt><dd>Move between controls</dd></div><div><dt data-guide-key><kbd>←</kbd> <kbd>→</kbd></dt><dd data-guide-key-action>Adjust a focused slider by one degree</dd></div><div><dt><kbd>Ctrl / ⌘</kbd> + <kbd>Enter</kbd></dt><dd>Run the code in the editor</dd></div><div><dt><kbd>Esc</kbd></dt><dd>Close this guide or the expanded simulator</dd></div></dl>
        <p data-rover-shortcuts hidden>For long drives choose a 30 cm step, then switch to 10 cm to approach the marker. With a rover button focused, use ↑ or ↓ to drive one step, ← or → to steer 15°, and P to stop and park.</p>
        <details class="mission-science" data-mission-science hidden><summary>About the Mars story</summary><p>Kite, Pip and Ember Station are part of this fictional expedition. Your Houston team rehearses the rover's sample run with a simulated arm under Mars gravity.</p><p>Curiosity surface images courtesy NASA/JPL-Caltech. Panoramas by MarsScapes.</p></details>
        <p class="save-status">${je("save",14)}<span data-save-label>Progress saved on this device</span></p>
      </div></dialog>`;const t=D=>n.querySelector(D),i=D=>[...n.querySelectorAll(D)];let r={},s="",a=-1,o=!1,l=!1,c="",h="",d="",u="",f="",p="",v=!1;const m=t("[data-viewport]"),g=t("[data-editor]"),x=t(".guide-dialog"),y=t("[data-action=expand]"),b=t("[data-readouts]"),T=t("[data-command-guide]"),S=Ow(n,e),_=t(".series-dialog"),w=$0(n,e.onMedical),C=Sw(n,e),A=A0(n,e,cp),L=zw(n,e.onRobot),H=t("[data-rover-dock]"),W=t(".drive-pad"),P=t("[data-rover-step]"),V=Ss.map(D=>W.querySelector('[data-rover="'+D.id+'"]')),Z=t("[data-rover-range]"),X=t("[data-rover-heading]"),ge=t("[data-rover-target]"),j=t("[data-rover-phase]"),oe=t("[data-rover-cue]"),me=t("[data-rover-pointer]");let De="",Xe="",re=0,Re="",k=!1,G="";T.querySelector("summary").addEventListener("click",()=>{k=!0});function U(){if(T.hidden||k||o||(T.open=window.matchMedia("(min-width:961px) and (min-height:640px)").matches,!T.open))return;const D=t(".lesson-tools"),N=T.getBoundingClientRect().bottom+D.scrollTop;(D.scrollHeight>D.clientHeight||N>window.innerHeight-56)&&(T.open=!1)}window.addEventListener("resize",U);const z=window.matchMedia("(min-width: 961px) and (min-height: 1000px)");function ue(){const D=z.matches?t(".tool-column"):t(".bench-main");b.parentElement!==D&&D.append(b)}ue(),z.addEventListener("change",ue);function ee(){return new Set(r.completed||[])}function de(){return r.missions?.[r.missionIndex]||{}}function xe(){return r.series?.find(D=>D.id===r.seriesId)||{id:"field",title:"Field Crew",missions:r.missions||[],completed:r.completed||[]}}function Y(){return r.seriesId!=="mars"||!!(r.rover?.aligned&&r.rover.parked)}function pe(){return P.value==="30"?30:10}function he(){for(const[D,N]of Ss.entries()){if(N.act!=="drive")continue;const J=(N.id==="forward"?"Drive forward ":"Reverse ")+pe()+" cm";V[D].setAttribute("aria-label",J),V[D].title=J+" ("+N.key.replace("Arrow","")+")"}}function Se(){const D=r.seriesId==="mars"&&!de().scene?.openarm;if(H.hidden=!D,!D)return;const N=r.rover,J=N?.target,ce=!!J&&Number.isFinite(N.positionError)&&Number.isFinite(N.heading),Le=ce&&r.ready!==!1&&!r.loadError,ne=ce&&Y();let be="Route",Ne="Finding the next science stop…",te=0;if(ce){te=((N.inRange?J.heading:Math.atan2(J.y-N.y,J.x-N.x)*180/Math.PI)-N.heading+540)%360-180;const Je=te<0?"right":"left",bt=Math.round(Math.abs(te));ne?(be="Arm ready",Ne="Parked on target. Use the onboard arm."):N.aligned?(be="On target",Ne="Press Park to set the brake and use the arm."):N.inRange?(be="Line up",Ne="Turn "+Je+" to face "+Math.round(J.heading)+"°, then park."):(be=r.roverBusy?"Driving":N.parked?"Brake set":"Drive",bt>8?Ne="Turn "+Je+" about "+bt+"° toward the stop.":pe()===30&&N.positionError<.27?Ne="Switch to 10 cm steps for the final approach.":pe()===10&&N.positionError>.45?Ne="Choose a 30 cm step for this stretch.":Ne="Drive in "+pe()+" cm steps, then park.")}ht(ge,J?.name||"Science stop"),ht(j,be),ht(oe,Ne),ht(Z,ce?Math.round(N.positionError*100)+" cm":"—"),ht(X,ce?Math.round(N.heading)+"°":"—"),me.setAttribute("transform","rotate("+-Math.round(te)+" 22 22)"),H.dataset.docked=String(!!ne),P.disabled=!Le||!!(r.busy||r.roverBusy),V.forEach((Ke,Je)=>{const bt=Ss[Je].act==="park"&&r.roverBusy,xt=Le&&(!r.busy&&!r.roverBusy||bt);Ke.setAttribute("aria-disabled",String(!xt))})}function ve(){const D=r.series||[xe()],N=!!de().scene?.openarm,J=JSON.stringify([r.seriesId,N,D.map(({id:Je,title:bt,summary:xt,missions:kt,completed:Ht})=>[Je,bt,xt,kt?.length||0,Ht?.length||0])]);if(J===De)return;De=J;const ce=xe();n.dataset.series=ce.id,n.toggleAttribute("data-openarm",N),ht(t("[data-series-current-name]"),ce.title),t("[data-action=series]").title="Choose mission series · "+ce.title,t("[data-action=series]").setAttribute("aria-label","Choose mission series, current series "+ce.title),t("[data-reef-notebook]").hidden=ce.id!=="reef",t("[data-mission-science]").hidden=ce.id!=="mars"||N,t("[data-rover-shortcuts]").hidden=ce.id!=="mars"||N,t("[data-action=camera-rover]").hidden=ce.id!=="mars"||N,t("[data-action=camera-arm]").hidden=ce.id!=="mars"||N;const Le=ce.id==="medical",ne=ce.id==="suturing",be=ce.id==="skills",Ne=t("[data-action=camera-pad]");Ne.hidden=!ne&&!N&&!be,Ne.title=N||be?"Close-up":"Pad detail",Ne.setAttribute("aria-label",Ne.title),t("[data-action=camera-side]").hidden=(!ne||N)&&!be,t(".segmented").hidden=ne||N,t("[data-mode=sliders]").textContent=Le?"Manual":"Sliders",ht(t("[data-side-description]"),Le?"Your arm commands, written in Python.":"Your slider moves, written in Python."),t("[data-guide-intro]").innerHTML=ce.id==="reef"?"Use <strong>read</strong> to take a measurement. Tap a sensor name below the scene to locate it. Run your code to see its value. Save one in a variable, then use <strong>if</strong> to make a decision. Left steadies a load while Right picks up parts. Use <strong>both</strong> to carry a shared load. Choose <strong>Top view</strong> to see the layout. Open the run log to compare readings and trace your decisions. <strong>Try survey B</strong> changes the conditions and keeps your code. The survey data and limits are simulated for these exercises.":be?"In the first six lessons, tap a block to add it under <strong>Start</strong>. Change its numbers and watch the Python change. Choose <strong>Python</strong> to type your own version. Your blocks and your typed draft are saved separately. Reset restores both starters. From lesson 7, write Python to inspect the line and deliver crates.":N?"Orange marks Left and teal marks Right. Use <strong>move</strong> to line up the jaws with the marked target, then give the action on a separate line. Run a few lines at a time and check the run log. Each run starts with both tools home. The model follows guided paths."+(ne?" This exercise uses a silicone practice pad and a simplified knot. It does not simulate tissue or thread forces.":""):ne?"Watch the curved practice needle in the jaws. One tool guides it beneath the split pad. The other catches it at the opposite guide and draws the thread through. The pattern atlas shows the route above and below the seam. A bench clip finishes each strand. The model checks arm clearance and needle travel. It uses fixed guides and leaves out tissue forces, thread tension and knots.":Le?"Choose Left or Right. Move to a marked station, then open or close the gripper. Each move appears in the Python mirror. Give one tool room to leave the exchange cradle before the other moves in.":"Start with the mission goals. Move the arm, watch how it responds, then choose <strong>Check mission</strong>. Open a hint when you want a clue.",t("[data-guide-key]").innerHTML=N||be?"<kbd>Esc</kbd>":Le?"<kbd>Space</kbd> / <kbd>Enter</kbd>":"<kbd>←</kbd> <kbd>→</kbd>",ht(t("[data-guide-key-action]"),N||be?"Stop playback":ne?"Orbit the focused workcell. Use + or − to zoom.":Le?"Activate a focused arm control":"Adjust a focused slider by one degree");const te=[],Ke=[];for(const Je of D){const bt=Je.id===ce.id,xt=Je.completed?.length||0,kt=Je.missions?.length||0,Ht=It(Je.title),en=It(Je.id),kn=xt+" / "+kt,Jt=It(Je.title+", "+xt+" of "+kt+" missions complete");te.push('<button type="button" data-series-choice="'+en+'" aria-pressed="'+bt+'" aria-label="'+Jt+'"><span>'+Ht+"</span><small>"+kn+"</small></button>");const An=lp[Je.id]?.(!1)??lo(Je.missions?.[0]?.id);Ke.push('<button type="button" class="series-choice" data-series-choice="'+en+'" aria-label="'+Jt+'" aria-pressed="'+bt+'"><span class="series-choice-art">'+An+'</span><span class="series-choice-copy"><strong>'+Ht+"</strong><span>"+It(Je.summary)+'</span></span><span class="series-choice-footer"><span>'+xt+" of "+kt+" complete</span><span>View map "+je("arrow",15)+"</span></span></button>")}t("[data-map-series]").innerHTML=te.join(""),t("[data-series-choices]").innerHTML=Ke.join("")}function ke(){const D=xe(),N=ee(),J=r.missions||[],ce=J.length>0&&N.size===J.length,Le=J.findIndex((te,Ke)=>!N.has(Ke));re=N.has(a)?Le>=0?Le:J.length-1:a;const ne=[D.id,N.size,re,ce].join("/");if(Xe===ne)return;Xe=ne;const be=ce?D.endingTitle||D.title+" complete":D.title,Ne=D.intro||D.summary;ht(t("[data-map-title]"),be),t("[data-page-summary]").hidden=ce,ht(t("[data-page-summary]"),Ne),t("[data-series-ending]").hidden=!ce,ht(t("[data-series-ending]"),ce?D.ending||"Your crew completed every mission. Revisit any stop on the map.":""),ht(t("[data-story-origin]"),Gw[D.id]??"Robotics workbench"),t("[data-map-art]").innerHTML=lp[D.id]?.(ce)??lo(J[ce?J.length-1:0]?.id),ht(t("[data-resume-text]"),ce?"Revisit final mission":(N.size?"Resume mission ":"Start mission ")+Or(re+1))}function ye(D){o=D;const N=t(".skip");N.href=D?"#map":"#control-desk",ht(N,D?"Skip to mission map":"Skip to robot controls"),t("[data-workspace]").hidden=D,t("[data-map]").hidden=!D;for(const J of i(".nav-tab"))J.dataset.action==="map"===D?J.setAttribute("aria-current","page"):J.removeAttribute("aria-current");if(ht(t("[data-page-title]"),D?"Mission map":"Robot workbench"),D||A.resize(),D)Be();else if(location.hash==="#map"){const J=new URL(location.href);J.hash="",history.replaceState(history.state,"",J)}window.dispatchEvent(new Event("resize"))}function Be(){ke();const D=r.missions?.length||0;t("[data-map-list]").dataset.count=D;const N=50/Math.max(1,Math.ceil(D/2)),J=D%2?2*N:N;t(".map-route path").setAttribute("d",`M${N} 24H89Q96 24 96 37V63Q96 76 89 76H${J}`);const ce=ee(),Le=r.unlocked?new Set(r.unlocked):null,ne=(r.missions||[]).findIndex((Ne,te)=>!ce.has(te)),be=(r.missions||[]).map((Ne,te)=>{const Ke=!ce.has(te)&&te!==r.missionIndex&&(Le?!Le.has(te):te>ne&&ne!==-1),Je=ce.has(te)?"complete":te===r.missionIndex?"current":Ke?"locked":"available",bt={complete:"Complete",current:"Current mission",locked:"Locked",available:"Open mission"}[Je],xt=Ke?"After mission "+Or(te):ce.has(te)?"Revisit mission":te===r.missionIndex?"Open mission":"Start mission",kt=Ke?"lock":ce.has(te)?"check":"arrow",Ht=Ne.shortTitle||Ne.title,en=r.seriesId==="skills",kn=en?Ne.blocks?"Blocks + Python. ":"Python only. ":"",Jt="Mission "+(te+1)+", "+Ht+(Ht===Ne.title?"":" ("+Ne.title+")")+". "+kn+bt+". "+xt;return'<li><button type="button" data-mission-index="'+te+'" data-status="'+Je+'" aria-label="'+It(Jt)+'" '+(Ke?"disabled":"")+'><span class="map-index">'+Or(te+1)+"</span>"+(en?'<span class="map-mode">'+(Ne.blocks?"<span>Blocks</span>+ ":"")+"Python</span>":"")+'<span class="map-emblem">'+lo(Ne.id)+'</span><span class="map-title"><strong>'+It(Ht)+"</strong><small>"+It(Ne.concept)+'</small></span><span class="map-status">'+je(kt,14)+xt+"</span></button></li>"}).join("");f!==be&&(t("[data-map-list]").innerHTML=be,f=be)}function Ye(D){const N=r.joints||[],J=N.filter(te=>te.guided!==!1),ce=J.length?J:N,Le=l?N:ce,ne=t("[data-action=all-joints]");ne.hidden=ce.length===N.length,ne.setAttribute("aria-expanded",l),ht(t("[data-all-joints-label]"),l?"Guided joints":"All joints");const be=JSON.stringify(Le.map(({id:te,label:Ke,min:Je,max:bt,step:xt,unit:kt})=>[te,Ke,Je,bt,xt,kt]));be!==u&&(t("[data-joint-list]").innerHTML=Le.map(te=>{const Ke=te.label||te.id;return'<div class="joint" data-joint-wrap="'+It(te.id)+'"><div class="joint-head"><label for="joint-'+It(te.id)+'">'+It(Ke)+'</label><output for="joint-'+It(te.id)+'"></output></div><div class="joint-rail"><input type="range" id="joint-'+It(te.id)+'" data-joint="'+It(te.id)+'" min="'+It(te.min)+'" max="'+It(te.max)+'" step="'+It(te.step||1)+'"><i class="target-tick" hidden></i></div><div class="range-labels"><span>'+It(te.min)+"°</span><span data-target-label></span><span>"+It(te.max)+"°</span></div></div>"}).join(""),u=be);const Ne=i("[data-joint-wrap]");Le.forEach((te,Ke)=>{const Je=Ne[Ke],bt=Je.querySelector("input"),xt=te.unit??"°",kt=Number.isFinite(te.value)?te.value:Number(te.value)||0;Number(bt.value)!==kt&&(bt.value=kt),ht(Je.querySelector("output"),kt+xt),bt.setAttribute("aria-valuetext",kt+" degrees"),bt.style.setProperty("--fill",100*(kt-te.min)/(te.max-te.min)+"%"),bt.disabled=r.busy||r.roverBusy||r.ready===!1||!Y();const Ht=te.target??D.targets?.[te.id],en=Je.querySelector(".target-tick");en.hidden=!Number.isFinite(Ht),en.hidden||(en.style.left=100*(Ht-te.min)/(te.max-te.min)+"%"),ht(Je.querySelector("[data-target-label]"),en.hidden?"":"Goal "+Ht+xt)})}function tt(D){return!D||!n.hasAttribute("data-clamp")?D:D.replace("Meet the two arms","Meet Left and Right").replace("OpenArm pair","robot and clamp").replace("OpenArm practice","robot practice").replace("On OpenArm,","Here,").replace("one OpenArm action","one action").replace("an OpenArm command","a command").replace(/\bleft arm\b/gi,"left clamp").replace(/\ban arm\b/g,"a tool").replace(/\btwo-arm\b/g,"two-tool").replace(/\barms\b/g,"tools").replace(/\barm\b(?! and clamp)/g,"tool")}function O(D){return D.map(N=>{const J=Array.isArray(N)?N[0]:N.code??N.command??"",ce=Array.isArray(N)?N[1]:N.description??N.explanation??N.text??"";return'<div class="ref-row"><code>'+It(J)+"</code><span>"+It(tt(ce))+"</span></div>"}).join("")}function wt(){const D=!!de().scene?.openarm,N=Math.min(D?160:65,Math.max(5,g.value.split(`
`).length)),J=r.busy?r.activeLine:r.feedback?.line,ce=N+"/"+J;if(p!==ce&&(t("[data-line-rail]").innerHTML=Array.from({length:N},(Le,ne)=>"<span"+(ne+1===J?' class="active-line"':"")+">"+Or(ne+1)+"</span>").join(""),p=ce,D&&J&&g.clientHeight)){const Le=getComputedStyle(g),ne=parseFloat(Le.lineHeight),be=(J-1)*ne+parseFloat(Le.paddingTop);(be<g.scrollTop||be+ne>g.scrollTop+g.clientHeight)&&(g.scrollTop=be-(g.clientHeight-ne)/2)}t("[data-line-rail]").scrollTop=g.scrollTop}function Qe(D){v=D,t(".stage").classList.toggle("is-expanded",D),document.body.classList.toggle("sim-expanded",D),y.innerHTML=je(D?"minimize":"expand",16),y.title=D?"Exit expanded view":"Expand simulator",y.setAttribute("aria-label",y.title),y.setAttribute("aria-pressed",String(D)),window.dispatchEvent(new Event("resize"))}let gt={},Te="",Lt=[],Ve=!1,qe="",R=null;const M=t("[data-dial]"),$=t("[data-dial-needle]"),_e=t("[data-dial-finger]");function fe(D){const N=D.joints?.length===1&&D.joints[0]==="gripper";qe=N?"gripper":"base",t("[data-bearing-dial]").toggleAttribute("hidden",N),t("[data-gripper-dial]").toggleAttribute("hidden",!N),R=D.scene?.targetAngle;const J=t("[data-dial-target]");J.toggleAttribute("hidden",!Number.isFinite(R)),Number.isFinite(R)&&J.setAttribute("transform","rotate("+-R+" 32 33)")}function we(){if(!qe)return;if(!Number.isFinite(gt[qe])){M.setAttribute("aria-label","Waiting for the measured joint angle");return}const D=Math.round(gt[qe]);qe==="gripper"?_e.setAttribute("transform","rotate("+(D-15)*.48+" 36 41)"):$.setAttribute("transform","rotate("+-D+" 32 33)");const N=qe==="base"&&Number.isFinite(R)?", goal "+R+" degrees":"";M.setAttribute("aria-label","Measured "+qe+" angle "+D+" degrees"+N)}function Ae(){t(".lesson-tools").scrollTop=0,window.scrollTo({top:0}),t("[data-mission-title]").focus({preventScroll:!0})}function se(){const D=r.joints||[];we();const N=r.seriesId!=="skills"&&!de().scene?.openarm&&r.seriesId!=="medical"&&r.seriesId!=="suturing"&&Y()&&D.some(ce=>Number.isFinite(gt[ce.id]));if(t("[data-readouts]").hidden=!N,!N)return;const J=JSON.stringify(D.map(({id:ce,label:Le,guided:ne})=>[ce,Le,ne]));J!==Te&&(t("[data-readout-list]").innerHTML=D.map(ce=>'<div data-guided="'+!!ce.guided+'"><dt>'+It(ce.label)+"</dt><dd>—</dd></div>").join(""),Lt=[...t("[data-readout-list]").querySelectorAll("dd")],Te=J),D.forEach((ce,Le)=>{const ne=gt[ce.id],be=Math.round(ne*10)/10;ht(Lt[Le],Number.isFinite(ne)?be.toFixed(1)+"°":"—")})}function ae(D){const N=(D.steps||D.goals||[]).map((Le,ne)=>({text:tt(typeof Le=="string"?Le:Le.text),met:!!r.stepChecks?.[ne]})),J=t("[data-goal-heading]");if(r.mode==="blocks"&&D.id==="skills-home"&&(N[0].text=D.objective),r.seriesId==="mars"&&!D.scene?.openarm){const Le=Y(),ne=r.rover?.target?.name||"the science stop";ht(J,(Le?"Parked at ":"Park at ")+ne),J.dataset.met=String(Le)}else ht(J,"Mission goals"),delete J.dataset.met;const ce=N.map(({text:Le,met:ne},be)=>'<li data-met="'+ne+'"><span class="goal-check" aria-hidden="true">'+(ne?je("check",12):be+1)+"</span><span>"+(ne?'<span class="visually-hidden">Reached. </span>':"")+It(Le)+"</span></li>").join("");d!==ce&&(t("[data-goal-list]").innerHTML=ce,d=ce)}function Ee(D){r=D;const N=de();ve(),L(r,N);const J=(r.seriesId||"field")+"/"+N.id;s!==J&&(s=J,l=!1,r.seriesId==="medical"&&w.choose(N.id==="med-right"?"right":"left"),P.value="10",he(),Ve=!1,t("[data-command-guide]").open=!1,a=r.missionIndex,t("[data-mission-patch]").innerHTML=lo(N.id),fe(N),o&&ye(!1));const ce=r.missions?.length||0,Le=ee().size,ne=r.seriesId==="mars",be=r.seriesId==="medical",Ne=r.seriesId==="skills",te=Ne||r.seriesId==="suturing"||!!N.scene?.openarm;Se(),t("[data-rover-last]").hidden=!ne||!r.lastRoverCode,ht(t("[data-rover-command]"),r.lastRoverCode||"");const Ke=t("[data-holding]");Ke.hidden=!ne||typeof r.holding!="boolean",Ke.hidden||(Ke.dataset.value=String(r.holding),ht(t("[data-held-label]"),r.holding?"Holding":"Clear"));const Je=r.ready!==!1&&!r.loadError,bt=!Je,xt=te||(r.mode||N.mode)==="code";S(r,N),C.update(r,N),w.show(be,!xt),be&&w.update(r.medical,Je,r.busy);const kt=r.feedback?.kind==="success";t(".mission").classList.toggle("mission-complete",kt),ht(t("[data-progress-label]"),Le+" / "+ce);const Ht=t(".segments");Ht.children.length!==ce&&(Ht.innerHTML="<span></span>".repeat(ce));for(let tn=0;tn<ce;tn++)Ht.children[tn].classList.toggle("done",ee().has(tn));Ht.setAttribute("aria-valuemax",ce),Ht.setAttribute("aria-valuenow",Le),Ht.setAttribute("aria-valuetext",Le+" of "+ce+" missions complete"),ht(t("[data-mission-count]"),(ne?"Mars ":r.seriesId==="reef"?"Dive ":"Mission ")+Or(a+1)+" / "+Or(ce)),ht(t("[data-concept]"),tt(N.concept)),ht(t("[data-mission-title]"),tt(N.title));let en=N.brief;Ne&&r.robot==="so101"&&(en=en.replace("OpenArm","SO-101")),ht(t("[data-brief]"),tt(en)),ae(N);const kn=r.hintCount||0,Jt=r.hintTotal??N.hints?.length??0;t("[data-action=hint]").disabled=Jt>0&&kn>=Jt,ht(t("[data-hint-label]"),kn?kn>=Jt?"Hints explored":"Next hint":"Get a hint"),ht(t("[data-hint-counter]"),Jt?kn+" / "+Jt:""),t("[data-hint-text]").hidden=!r.hint,ht(t("[data-hint-text]"),tt(r.hint));const An=r.feedback||{},Tr=t("[data-feedback]");Tr.hidden=!An.text,Tr.dataset.kind!==(An.kind||"info")&&(Tr.dataset.kind=An.kind||"info",t("[data-feedback-icon]").innerHTML=je(Vw[Tr.dataset.kind]||"info",18)),ht(t("[data-feedback-text]"),tt(An.text)),t("[data-action=check]").hidden=kt||Ne,t("[data-action=check]").disabled=!Je||r.busy||r.roverBusy,t("[data-action=next]").hidden=!kt,ht(t("[data-next-label]"),a+1<ce?"Next mission":ne||be||te?"Read the ending":"View mission map"),t("[data-stage-message]").hidden=!bt,t("[data-action=retry]").hidden=!r.loadError,t(".loader").hidden=!!r.loadError,ht(t("[data-load-text]"),r.loadError?String(r.loadError.message||r.loadError):"Starting the simulator…"),ht(t("[data-sim-status]"),r.loadError?"Offline":bt?"Starting":"Live simulation"),t(".sim-status").classList.toggle("is-live",Je);for(const tn of i("[data-mode]"))tn.setAttribute("aria-pressed",String(tn.dataset.mode===(r.mode||N.mode))),tn.disabled=!!(r.busy||r.roverBusy);t("[data-slider-area]").hidden=xt,t("[data-editor-area]").hidden=!xt,A.update(r,N),ht(t("[data-control-heading]"),r.mode==="blocks"?"Your program":xt?"Python editor":be?"Arm controls":"Joint controls"),t("[data-joint-list]").hidden=be,be?t("[data-action=all-joints]").hidden=!0:xt||Ye(N),g.value!==(r.code??"")&&(g.value=r.code??"",g.scrollTop=g.scrollLeft=0),g.readOnly=!!r.busy,g.setAttribute("aria-invalid",String(An.kind==="error"&&Number.isFinite(An.line))),wt();const ro=document.activeElement===t("[data-action=suture-stop]"),es=document.activeElement===t("[data-action=run]");t("[data-action=run]").disabled=!Je||r.busy||r.roverBusy,t("[data-action=run]").hidden=!!(te&&r.busy),t("[data-action=suture-stop]").hidden=!te||!r.busy,t("[data-stitch-pace]").hidden=!te,t("[data-playback-speed]").disabled=!Je,te&&ro&&!r.busy&&t("[data-action=run]").focus({preventScroll:!0}),te&&es&&r.busy&&t("[data-action=suture-stop]").focus({preventScroll:!0}),ht(t("[data-run-label]"),r.busy&&!r.roverBusy?"Running…":r.mode==="blocks"?"Run blocks":"Run Python"),t("[data-mirror-heading]").hidden=xt,t("[data-side-description]").hidden=xt||be,t("[data-command-guide]").hidden=!xt,t(".mirror").classList.toggle("is-code",xt),t("[data-mirror-code]").hidden=xt,t("[data-mirror-label]").hidden=xt,t("[data-reference]").hidden=!xt;const ts=Array.isArray(r.preview)?r.preview.join(`
`):r.preview??"",Qs=s+"/"+ts+"/"+(r.previewJoint||"");if(c!==Qs){const tn=t("[data-mirror-code]");tn.innerHTML=cp(be&&!ts?"# Make a move to see its code.":ts,r.previewJoint),be&&(tn.scrollTop=tn.scrollHeight),c=Qs}const yi=r.commandReference?.length?r.commandReference:Xw,jl=ne&&!te?'<details class="rover-reference"><summary>Drive with Python</summary><p>Put rover commands first. A program with a rover command starts this leg from its departure mark. An arm-only run keeps your parked rover in place.</p>'+O($w)+"</details>":"",Ar=O(yi)+jl;h!==Ar&&(ht(t("[data-examples-count]"),yi.length+(yi.length===1?" example":" examples")),t("[data-reference]").innerHTML=Ar,t("[data-guide-reference]").innerHTML=Ar,h=Ar);const ns=s+"/"+xt;Re!==ns&&(k=!1,Re=ns);const so=ns+"/"+kn+"/"+(An.text||"");if(G!==so&&(U(),G=so),r.saveWarning&&ht(t("[data-save-label]"),r.saveWarning),se(),o&&Be(),Ve&&!r.busy){const tn=document.activeElement;kt&&(tn===document.body||tn===t("[data-action=check]"))&&t("[data-action=next]").focus({preventScroll:!0}),Ve=!1}}function I(D){ye(!1),(D!==r.missionIndex||ee().has(D))&&e.onMission?.(D),Ae()}function le(){window.scrollTo({top:0}),t("[data-map-title]").focus({preventScroll:!0})}function ie(D){const N=Ss.find(ce=>ce.id===D?.dataset.rover);if(!N||r.seriesId!=="mars"||D.getAttribute("aria-disabled")==="true")return;const J=N.act==="drive"?Math.sign(N.value)*pe():N.value;e.onRover?.(N.act,J)}P.addEventListener("change",()=>{he(),Se()}),W.addEventListener("keydown",D=>{if(D.ctrlKey||D.altKey||D.metaKey||D.shiftKey)return;const N=Ss.findIndex(J=>J.key===(D.key==="p"?"P":D.key));N<0||(D.preventDefault(),ie(V[N]))}),n.addEventListener("click",D=>{const N=D.target.closest("button");if(!(!N||N.disabled)){if(N.dataset.rover){ie(N);return}if(N.dataset.missionIndex!==void 0){I(Number(N.dataset.missionIndex));return}if(N.dataset.seriesChoice){_.open&&_.close(),N.dataset.seriesChoice!==r.seriesId&&e.onSeries?.(N.dataset.seriesChoice),ye(!0),le();return}if(N.dataset.mode){e.onMode?.(N.dataset.mode),A.resize();return}switch(N.dataset.action){case"workspace":ye(!1);break;case"map":ye(!0);break;case"series":_.showModal();break;case"close-series":_.close();break;case"resume-series":I(re);break;case"guide":x.showModal();break;case"close-guide":x.close();break;case"all-joints":l=!l,Ye(de());break;case"check":Ve=N===document.activeElement,e.onCheck?.();break;case"next":a+1>=r.missions.length?(ye(!0),le()):(e.onMission?.(a+1),Ae());break;case"hint":e.onHint?.();break;case"run":e.onRun?.();break;case"suture-stop":e.onSuturing?.("stop");break;case"reset":e.onReset?.();break;case"retry":e.onRetryLoad?.();break;case"camera-home":e.onCamera?.("home");break;case"camera-rover":e.onCamera?.("rover");break;case"camera-arm":e.onCamera?.("arm");break;case"camera-pad":e.onCamera?.("pad");break;case"camera-side":e.onCamera?.("side");break;case"camera-top":e.onCamera?.("top");break;case"expand":Qe(!v);break}}}),t("[data-playback-speed]").addEventListener("change",D=>e.onSuturing?.("speed",Number(D.target.value))),n.addEventListener("input",D=>{const N=D.target;N.dataset.joint&&e.onJoint?.(N.dataset.joint,Number(N.value)),N===g&&(e.onCode?.(g.value),wt())}),g.addEventListener("scroll",()=>{t("[data-line-rail]").scrollTop=g.scrollTop}),g.addEventListener("keydown",D=>{if((D.ctrlKey||D.metaKey)&&D.key==="Enter"){D.preventDefault(),t("[data-action=run]").disabled||e.onRun?.();return}if(D.key==="Enter"&&!g.readOnly){const N=g.value.slice(0,g.selectionStart).split(`
`).at(-1),J=N.match(/^ */)[0]+(N.trimEnd().endsWith(":")?"    ":"");J&&(D.preventDefault(),g.setRangeText(`
`+J,g.selectionStart,g.selectionEnd,"end"),g.dispatchEvent(new Event("input",{bubbles:!0})))}});for(const D of[x,_,t(".robot-dialog")])D.addEventListener("click",N=>{if(N.target!==D)return;const J=D.getBoundingClientRect();(N.clientX<J.left||N.clientX>J.right||N.clientY<J.top||N.clientY>J.bottom)&&D.close()});return document.addEventListener("keydown",D=>{D.key==="Escape"&&v&&!n.querySelector("dialog[open]")?(Qe(!1),y.focus()):D.key==="Escape"&&(r.seriesId==="skills"||r.seriesId==="suturing"||de().scene?.openarm)&&r.busy&&!o&&!n.querySelector("dialog[open]")&&e.onSuturing?.("stop")}),{viewport:m,render:Ee,showMap(){ye(!0)},setSuturing(D){r.seriesId==="suturing"&&(r.suturing=D,C.updateLive(D))},setMedical(D){r.seriesId==="medical"&&(r.medical=D,w.update(D,r.ready!==!1&&!r.loadError,r.busy))},setRover(D){if(r.seriesId!=="mars")return;const N=Y();r.rover=D,Se(),N!==Y()&&(ae(de()),se(),r.mode==="sliders"&&Ye(de()))},setReadings(D){gt=D||{},se();for(const N of i("[data-joint]")){const J=D?.[N.dataset.joint];Number.isFinite(J)&&(N.title="Measured position: "+J.toFixed(1)+"°")}}}}const Lg=[{id:"mars-carrier",title:"Find the carrier",concept:"Joint control",mode:"sliders",brief:"“Kite, do you copy?” Drive from Ember Base to Whisper Dish. Park by the relay, aim the arm at the ring and roll the wrist to catch the signal.",objective:"Set the base to −30° and the wrist roll to 45°.",goals:["Point the base at −30°.","Set Wrist roll to 45°."],hints:["Drive forward to the parking mark and choose Park. Now try Base turn. Which way takes the arm toward the relay ring?","A negative base angle points to the other side of zero. Stop when the ring shows a check.","Leave Base turn at −30°. Move Wrist roll to 45°, then check the mission."],starter:"",joints:["base","roll"],targets:{base:-30,roll:45},scene:{setting:"mars",chapter:1,targetAngle:-30},reference:[["arm.base(-10)","Aim ten degrees to the negative side."],["arm.roll(60)","Rotate the wrist without turning the base."]],success:"Ember comes through loud and clear. Your wheels brought the arm to the dish. Two joints lined up its antenna."},{id:"mars-horizon",title:"Level the lens",concept:"Angle correction",mode:"python",brief:"Horizon Rim overlooks the trail ahead. At the lookout, lower the wrist-mounted lens by 20° from its saved 32° tilt.",objective:"Save the starting angle of 32°. Use it to move the wrist to 12°.",goals:["Tilt the wrist to 12°.","Use the saved 32° starting angle."],hints:["Picture turning a dial down by 20°. Would its new number be bigger or smaller?","Python can do math inside a command. If start holds 32, then start - 20 gives the new angle.","Set start = 32 on one line. On the next, write arm.wrist(start - 20)."],starter:`start = 32
arm.wrist(start)`,joints:["wrist"],targets:{wrist:12},scene:{setting:"mars",chapter:2,targetAngle:null},reference:[["start = 32","Give the starting angle a name."],["arm.wrist(start - 5)","Turn five degrees down from that angle."]],success:"The lens mount is at 12°. You gave Python a starting angle and a correction. It worked out the new tilt."},{id:"mars-seal",title:"Size the sample",concept:"Parameters",mode:"python",brief:"A narrow capsule and a wide sleeve need different grips. Pull up at the Basalt Flats packing station to try both openings.",objective:"At the 20° packing station, set the gripper to 18°, then 58°.",goals:["Turn to the packing station at 20°.","There, make an 18° gap, then a 58° gap."],hints:["The arm needs to reach the packing station before it tries either gap.","Write a base command first. Use arm.gripper twice, changing the angle parameter for the second opening.","Run arm.base(20), then arm.gripper(18), then arm.gripper(58), each on its own line."],starter:`arm.base(20)
# Try the two openings here`,joints:["base","gripper"],targets:{base:20,gripper:58},scene:{setting:"mars",chapter:3,targetAngle:20},reference:[["arm.base(10)","Face a station first."],["arm.gripper(40)","Choose the gap using the angle inside the parentheses."]],success:"Both sizes checked at the packing station. The command stayed the same while its angle changed."},{id:"mars-fan",title:"Map the drift",concept:"Loop index",mode:"python",brief:"Three trails split at Dune Fan. Park at the fork and sweep all three headings for drifted dust. The loop counter goes from 0 to 1 to 2.",objective:"Use the loop counter to scan −30°, 0° and 30°.",goals:["Scan −30°, then 0°, then 30°.","Use the loop counter to calculate each turn."],hints:["The scan starts at −30°. How many degrees does each new heading add?","Multiply the counter by 30 to get 0, 30 and 60. Add each result to the starting heading of −30°.","Under for sector in range(3): indent this line by four spaces: arm.base(-30 + sector * 30)."],starter:`for sector in range(3):
    arm.base(-30)`,joints:["base"],targets:{base:30},scene:{setting:"mars",chapter:4,targetAngle:null},reference:[["for sector in range(3):","On each pass, sector gets the next number, starting at zero."],["    arm.base(sector * 10)","This example visits 0°, 10° and 20°."]],success:"Three sectors mapped from one spot. Your loop changed the arm’s heading while the rover stayed parked."},{id:"mars-clearance",title:"Cross the ridge",concept:"Safe sequencing",mode:"python",brief:"Red Saddle is a narrow pass. Park beside the ridge and repair the arm’s route. Lift the shoulder before the base turns across.",objective:"Repair the route. Use dock = −66 for both shoulder moves.",goals:["Lift to −76° before turning to −35°.","Lower to −66° using the same saved dock angle."],hints:["Read the first move after dock = -66. Would the arm turn while the shoulder is still low?","Move the lifting line above the base turn. Subtract 10 from dock for the lift and use dock again to lower.","After dock = -66, run arm.shoulder(dock - 10), arm.base(-35) and arm.shoulder(dock), in that order."],starter:`dock = -66
arm.base(-35)
arm.shoulder(dock - 10)
arm.shoulder(dock)`,joints:["base","shoulder"],targets:{base:-35,shoulder:-66},scene:{setting:"mars",chapter:5,targetAngle:-35},reference:[["dock = -66","Save the shoulder angle at pad height."],["arm.shoulder(dock - 5)","Subtract degrees from dock to lift the shoulder."]],success:"Ridge crossed. You repaired the order so the arm rose before the turn, then returned to the saved docking height."},{id:"mars-lift",title:"Free the capsule",concept:"Grasp and lift",mode:"python",brief:"A field capsule sits in Glass Hollow. Drive alongside pad A and lift the capsule so Houston can inspect its underside.",objective:"Grip at −8°, then lift the shoulder to −76°. Hold the sample above pad A.",goals:["Grip the capsule on pad A at 0°.","Lift to −76° and keep the capsule held."],hints:["Lifting first leaves the capsule on the pad. Which joint needs to move before the shoulder?","Ask the gripper for −8°. The solid capsule stops the fingers when both sides touch it.","Try arm.gripper(-8), then arm.shoulder(-76). Leave the fingers closed."],starter:`arm.gripper(54)
# Raise the shoulder after gripping`,joints:["gripper","shoulder"],targets:{base:0,shoulder:-76},scene:{setting:"mars",chapter:6,cargo:!0},reference:[["arm.gripper(-8)","Request a firm close around the capsule."],["arm.shoulder(-76)","Raise the shoulder above pad A."]],success:"Daylight under the capsule. Both fingers held it clear of pad A. Houston can inspect the base from here."},{id:"mars-interlock",title:"Trust the grip",concept:"Sensor condition",mode:"python",brief:"A dust sample waits at Cache Spur. Park at the cache and use jaw contact to decide when the arm can lift it onto pad B.",objective:"Use if arm.holding(): to guard the lift. Turn to 30°, lower and release on B.",goals:["Put the −76° lift inside a true grip check.","Release the capsule on B at 30°."],hints:["arm.holding() reads contact at the jaws. What should the arm do if the fingers close around empty space?","Close at −8°. Put the lifting command under if arm.holding(): with four spaces in front. The arm skips indented moves when the reading is false.","After the guarded lift, use arm.base(30), arm.shoulder(-66) and arm.gripper(54) to land the capsule on B."],starter:`arm.gripper(-8)
# Add the sensor check before the lift
arm.shoulder(-76)
arm.base(30)
arm.shoulder(-66)
arm.gripper(54)`,joints:["base","shoulder","gripper"],targets:{base:30},scene:{setting:"mars",chapter:7,cargo:!0},reference:[["if arm.holding():","Run the indented moves only when both jaws touch the sample."],["    arm.shoulder(-76)","Four spaces place the lift inside the check."]],success:"The dust sample is on B. Both fingers felt it before the lift. Pip radios from Return Gate for the final core."},{id:"mars-return",title:"Catch the rover",concept:"Return transfer",mode:"python",brief:"One last drive to Return Gate. Pip’s rock core waits on B at 30°. Carry it high and lower it onto the pickup pad at −35°.",objective:"Travel at −82°. Use dock = −66 for the pickup and release. Load the capsule onto A.",goals:["Approach B at 30°, jaw open, shoulder at −82°.","Grip on B, then carry at −82° to −35°.","Use one dock setting and release on A."],hints:["Trace the trip with an empty hand first. Lift, turn to B, lower and grip. Lift again before turning back to A.","Save dock = -66. Use dock - 16 for both high turns and dock for both landings. Close at −8° and open at 54°.","After setting dock, use shoulder(dock - 16), base(30), shoulder(dock), gripper(-8), shoulder(dock - 16), base(-35), shoulder(dock), gripper(54). Put arm. before each command."],starter:`dock = -66
# Approach pad B with the jaw open
# Pick up the capsule
# Carry it high and release on A`,joints:["base","shoulder","gripper"],targets:{base:-35},scene:{setting:"mars",chapter:8,cargo:!0,route:"return"},reference:[["arm.shoulder(dock - 16)","Use the higher clearance for either turn."],["arm.shoulder(dock)","Return to pad height."],["arm.gripper(54)","Release after lowering the sample."]],success:"Core ready for pickup. Your wheels reached Return Gate, and your arm set the capsule on the dock. Over to Pip."},...qp],Yw={id:"mars",title:"Mars Relay",summary:"Drive a rover across eight sites, then use two OpenArm robots to collect basalt and deploy a sensor.",intro:"You’re Kite at a fictional Houston Mission Control. A storm cut Ember Station’s sample run short. Drive your survey rover across eight sites and use its arm at each stop. Meet Pip at Return Gate, then switch to a pair of OpenArm robots for two field tasks.",endingTitle:"Station online",ending:"Pip radios from Return Gate. “Core aboard, basalt sealed. We’re listening for marsquakes.” Your rover made every stop, and the two arms placed the seismometer together.",missions:Lg},kg=[{id:"first-contact",title:"First contact",concept:"Joint control",mode:"sliders",brief:"Send your field crew a robot hello. Aim at the ring with the Base turn slider, then squeeze the gripper.",objective:"Set the base to 30° and the gripper to 25°.",goals:["Turn the base to 30°.","Set the gripper to 25°."],hints:["Try a little turn. Which number changes in the Python line when you move the base?","Aim for 30°. Look for a check inside the ring when the base lines up. Use the arrow keys for tiny turns.","Keep Base turn at 30°. Set Gripper to 25° for a small squeeze, then choose Check mission."],starter:"",joints:["base","gripper"],targets:{base:30,gripper:25},scene:{targetAngle:30},success:"First signal sent. You aimed with the base and squeezed with the gripper. Each Python command set one joint angle."},{id:"speak-python",title:"Speak Python",concept:"Your first command",mode:"python",brief:"Your crew marked a second station. Can one line of Python turn the arm to face it?",objective:"Change the base command to point to −25°, then run it.",goals:["Run a base command that reaches −25°."],hints:["Find 30 in the starter line. Before you run it, guess which way the arm will turn.","Keep arm.base. A minus sign before the angle sends the arm to the other side of zero.","Type arm.base(-25), then run your code."],starter:"arm.base(30)",joints:["base"],targets:{base:-25},scene:{targetAngle:-25},success:"The arm found the station on the other side. The minus sign changed the direction of its turn."},{id:"sweep-the-bench",title:"Sweep the bench",concept:"Sequencing",mode:"python",brief:"Scan both sides of camp. Python follows your route one line at a time, from top to bottom.",objective:"Scan 25°, then −25°, then park at 0°.",goals:["Point to 25°.","Turn across to −25°.","Return to 0° last."],hints:["Picture the movement before you run it. Which station should the arm visit first?","Write one arm.base(...) command for each stop. The second angle carries a minus sign.","Use arm.base(25) on line 1, arm.base(-25) on line 2, and arm.base(0) on line 3."],starter:`arm.base(25)
# Add the other two stops`,joints:["base"],targets:{base:0},scene:{targetAngle:null},success:"The arm visited both stations before parking. Changing the order would change its route."},{id:"size-the-gap",title:"Size the gap",concept:"Parameters",mode:"python",brief:"Test the gripper before your first pickup. Its angle parameter sets the gap between the fingers.",objective:"Use the same gripper command twice, first at 20°, then at 70°.",goals:["Make a narrow gap at 20°.","Open the jaw to 70°."],hints:["A smaller gripper angle brings the fingers closer. A larger angle spreads them apart.","Keep arm.gripper on both lines. Change the numbers inside the parentheses.","Start with arm.gripper(20). Follow it with arm.gripper(70)."],starter:`arm.gripper(40)
arm.gripper(40)`,joints:["gripper"],targets:{gripper:70},scene:{targetAngle:null},success:"Gripper tested. You used the same command twice. Changing its angle gave you two different gaps."},{id:"mirror-moves",title:"Mirror moves",concept:"Variables",mode:"python",brief:"The survey route has a station on each side. Save one angle to give both turns the same reach.",objective:"Store 35 in a variable. Use it to turn to 35° and then −35°.",goals:["Visit 35°, then −35°.","Use one saved angle for both moves."],hints:["A variable gives a number a name. Imagine changing span from 20 to 35. Where would arm.base(span) point?","Use the name inside both base commands. A minus sign in front of a name flips the direction.","Set span = 35. The next two lines are arm.base(span) and arm.base(-span)."],starter:`span = 20
arm.base(span)
# Turn to the matching station on the other side`,joints:["base"],targets:{base:-35},scene:{targetAngle:-35},success:"Both stations shared one setting. Changing that one number would resize the whole sweep."},{id:"signal-in-threes",title:"Signal in threes",concept:"Loops",mode:"python",brief:"Send the crew an all-clear with three gripper pulses. A loop repeats the indented lines underneath it.",objective:"Use one loop to move the jaw to 15° and back to 65°, three times.",goals:["Make three 15° → 65° pulses.","Repeat the pair with one loop."],hints:["One pulse needs two moves. The jaw narrows to 15°, then opens to 65°.","range(3) gives the loop three turns. Indent both jaw commands under the line ending with a colon.","Write for pulse in range(3): followed by arm.gripper(15) and arm.gripper(65), each on its own line with four spaces in front."],starter:`for pulse in range(1):
    arm.gripper(15)
    # Open the jaw again here`,joints:["gripper"],targets:{gripper:65},scene:{targetAngle:null},success:"Three signals sent. The two moves inside your loop made six jaw movements."},{id:"repair-the-route",title:"Repair the route",concept:"Debugging",mode:"python",brief:"Your crew found a broken scan route. Run the code and use the line number to find the first bug.",objective:"Fix two mistakes so the arm points to −40°, opens to 65°, and parks at 0°.",goals:["Reach the station at −40°.","Open the gripper to 65° there.","Park the base at 0°."],hints:["Run the starter. The error points to a joint name the arm cannot read. Compare its spelling with the mission instructions.","Once the spelling is fixed, read the first angle. Which way will the arm turn? Run it and check your guess.","Change arm.griper to arm.gripper on line 2. Change 40 to -40 on line 1 and run the repaired route."],starter:`arm.base(40)
arm.griper(65)
arm.base(0)`,joints:["base","gripper"],targets:{base:0,gripper:65},scene:{targetAngle:-40},success:"The arm opened its jaw at the station and parked at zero. Fixing the name made it run. Fixing the sign sent it the right way."},{id:"special-delivery",title:"Special delivery",concept:"Transfer challenge",mode:"python",brief:"Your crew needs its sample parcel on pad B. The shoulder docks at −66°. Subtract 10° to lift the parcel clear of pad A.",objective:"Save the docking angle in a variable. Grip, lift, turn to 30°, lower, and release on B.",goals:["Grip and lift the parcel clear of A.","Use one saved angle to lift and lower.","Leave the parcel resting on pad B."],hints:["Picture carrying a cup. What needs to happen before you turn? Keep the fingers closed while the parcel travels.","Grip at −8°. Use dock - 10 to lift and dock to lower. Save the 54° opening for pad B.","After dock = -66, use these on separate lines: arm.gripper(-8), arm.shoulder(dock - 10), arm.base(30), arm.shoulder(dock), arm.gripper(54)."],starter:`dock = -66
# Grip the parcel
# Lift, turn, then lower
# Release on pad B`,joints:["base","shoulder","gripper"],targets:{base:30},scene:{cargo:!0},success:"Sample delivered. Your saved angle lowered the parcel to pad B before the fingers let go."}],Kw=[["Whisper Dish",20,0],["Horizon Rim",60,15],["Basalt Flats",70,-15],["Dune Fan",80,30],["Red Saddle",60,-30],["Glass Hollow",80,15],["Cache Spur",70,-15],["Return Gate",100,-30]],Ts=Object.freeze({distance:.012,heading:3,speed:.006,turnRate:1});function hp(n){return((n+180)%360+360)%360-180}let dp={name:"Ember Base",x:0,y:0,heading:0};const Jw=Kw.map(([n,e,t],i)=>{const r=dp,s=r.heading+t,a=s*Math.PI/180,o={name:n,x:r.x+e*Math.cos(a)/100,y:r.y+e*Math.sin(a)/100,heading:s};return dp=o,{chapter:i+1,start:r,target:o,distanceCm:e,turnDegrees:t}});function Ig(n){return!!(n?.aligned&&n.parked&&n.speed<=Ts.speed&&Math.abs(n.turnRate)<=Ts.turnRate)}function Mt(n,e,t){return jg(n?.joints?.[e],t)}function jw(n,e){if(!Array.isArray(n?.commands))return[];let t=-1;const i=[];for(const r of e||[]){const s=n.commands[r.index];!s||!s.joint||r.index<=t||s.joint!==r.joint||s.value!==r.value||!r.state||(i.push({...s,state:r.state}),t=r.index)}return i}function ri(n,e){const t=[];for(const i of n){const r=e[t.length];if(!r)break;const[s,a,o]=r;i.joint===s&&Mt(i.state,s,a)&&(!o||Mt(i.state,...o))&&t.push(i)}return t}function Zc(n,e,t){return!!n?.bindings?.some(i=>i.value===t&&e?.bindings?.some(r=>r.key===i.key))}function Qw(n){return n.length!==6?!1:n[0].loops.some(e=>e.count===3&&n.every((t,i)=>t.loops.some(r=>r.line===e.line&&r.count===3&&r.iteration===Math.floor(i/2))))}function Yo(n,e,t,i){const r=n.goals.map((a,o)=>({label:a,met:!!e[o]})),s=r.findIndex(a=>!a.met);return{passed:s<0,message:s<0?n.success:i?t[s]:"Run your Python to see which steps the arm reaches.",criteria:r}}function sd(n,e){let t=0;for(const i of n)if(!(i.joint!=="base"||i.value===t)){if(!Mt(i.state,"shoulder",e))return!1;t=i.value}return!0}function eE(n,e){const t=(d,u,f)=>d.joint===u&&Mt(d.state,u,f),i=d=>Mt(d.state,"base",30),r=d=>Mt(d.state,"base",-35),s=d=>d.state.cargo?.held,a=d=>!s(d)&&d.state.joints.gripper>=40,o=[d=>t(d,"shoulder",-82)&&a(d),d=>t(d,"base",30)&&Mt(d.state,"shoulder",-82)&&a(d),d=>t(d,"shoulder",-66)&&i(d)&&!s(d),d=>d.joint==="gripper"&&i(d)&&s(d),d=>t(d,"shoulder",-82)&&i(d)&&s(d)&&d.state.cargo.wasLifted,d=>t(d,"base",-35)&&Mt(d.state,"shoulder",-82)&&s(d),d=>t(d,"shoulder",-66)&&r(d)&&s(d),d=>d.joint==="gripper"&&r(d)&&d.state.cargo?.delivered],l=[];for(const d of n)o[l.length]?.(d)&&l.push(d);const c=sd(n,-82),h=l[0]?.bindings.some(d=>d.value===-66&&[2,4,6].every(u=>l[u]?.bindings.some(f=>f.key===d.key)));return[l.length>=2&&sd(n.filter(d=>d.index<=l[1].index),-82),l.length>=6&&c,l.length===o.length&&h&&e?.cargo?.delivered]}function up(n,e){const t=n.target,i="Park at "+t.name+".";function r(l){return{met:!1,label:i,message:l}}if(e?.chapter!==n.chapter||e?.target?.name!==t.name||!Number.isFinite(e.x)||!Number.isFinite(e.y))return r("Start at "+n.start.name+" and drive to "+t.name+".");const s=Math.hypot(e.x-t.x,e.y-t.y),a=hp(t.heading-e.heading);if(s>Ts.distance){const l=Math.atan2(t.y-e.y,t.x-e.x)*180/Math.PI,c=hp(l-e.heading),h=t.name+" is "+Math.round(s*100)+" cm away. ";return Math.abs(c)>Ts.heading?r(h+"Turn "+Math.round(Math.abs(c))+"° "+(c>0?"left":"right")+" to face the marker."):r(h+"Drive toward the marker, then check the heading before parking.")}if(!Number.isFinite(a)||Math.abs(a)>Ts.heading)return Number.isFinite(a)?r("You reached "+t.name+". Turn "+Math.round(Math.abs(a))+"° "+(a>0?"left":"right")+" to line up with the parking mark."):r("Line up the rover with the heading marker at "+t.name+".");const o=n.distanceCm/100-2*Ts.distance;return!Number.isFinite(e.traveledDistance)||e.traveledDistance+1e-6<o?r("Drive the leg from "+n.start.name+" to "+t.name+" before using the arm."):Ig(e)?{met:!0,label:i,message:"Parked at "+t.name+"."}:r("You are lined up at "+t.name+". Choose Park and let the wheels stop.")}function Xr(n,e={}){const t=kg.find(o=>o.id===n)??Lg.find(o=>o.id===n);if(!t)throw new RangeError("Unknown mission: "+n);if(t.scene.openarm)return Yp(n,e);const i=jw(e.program,e.trace);if(t.scene.setting!=="mars")return fp(t,e,i);const r=Jw[t.scene.chapter-1],s=up(r,e.state?.rover),a=s.met&&i.some(o=>!up(r,o.state.rover).met);return!s.met||a?{passed:!1,navigation:s,criteria:t.goals.map(o=>({label:o,met:!1})),message:a?"Run the arm program again while the rover stays parked at "+r.target.name+".":s.message}:{...fp(t,e,i),navigation:s}}function fp(n,e,t){const{state:i}=e,r=n.id,s=t.length>0,a=(o,l)=>Yo(n,o,l,s);switch(r){case"mars-carrier":return Yo(n,[Mt(i,"base",-30),Mt(i,"roll",45)],["The relay is on the negative side. Move Base turn toward −30°.","The base found the ring. Set Wrist roll to 45° to line up the antenna."],!0);case"mars-horizon":{const[o]=ri(t,[["wrist",12]]);return a([o&&Mt(i,"wrist",12),o?.bindings.some(l=>l.value===32)],["Start at 32° and take away 20°. Which wrist angle is left?","The lens angle is right. Put your saved 32° starting angle inside the wrist calculation."])}case"mars-seal":{const o=ri(t,[["base",20],["gripper",18,["base",20]],["gripper",58,["base",20]]]);return a([o.length>=1,o.length===3&&Mt(i,"base",20)&&Mt(i,"gripper",58)],["Face the packing station first. Its base heading is 20°.","Stay at 20° while the jaw makes both gaps. The narrow 18° opening comes before the wide 58° opening."])}case"mars-fan":{const o=ri(t,[["base",-30],["base",0],["base",30]]),l=o.length===3&&o[0].loops.some(c=>c.count===3&&o.every((h,d)=>h.loopIndexes?.includes(c.line)&&h.loops.some(u=>u.line===c.line&&u.iteration===d)));return a([o.length===3&&t.filter(c=>c.joint==="base").length===3&&Mt(i,"base",30),l],["The scanner needs all three sectors, in order. Start at −30°, add 30° to reach zero, then add 30° again.","The headings work. Use the changing loop counter in the base angle so one loop calculates all three turns."])}case"mars-clearance":{const o=ri(t,[["shoulder",-76],["base",-35,["shoulder",-76]],["shoulder",-66,["base",-35]]]);return a([o.length>=2&&sd(t,-76),o.length===3&&Zc(o[0],o[2],-66)&&Mt(i,"base",-35)&&Mt(i,"shoulder",-66)],["Read your first base move. Raise the shoulder to −76° before any turn, then cross to −35°.","On the far side, lower to −66°. Both shoulder commands should use the same saved docking angle."])}case"mars-lift":{const o=t.find(c=>c.joint==="gripper"&&c.state.cargo?.held&&Mt(c.state,"base",0)),l=t.some(c=>o&&c.index>o.index&&c.joint==="shoulder"&&Mt(c.state,"shoulder",-76)&&c.state.cargo?.held&&c.state.cargo.wasLifted&&Mt(c.state,"base",0));return a([!!o,l&&i?.cargo?.held&&Mt(i,"shoulder",-76)&&Mt(i,"base",0)],["Keep the arm over A and close the fingers around the capsule before lifting.","The fingers found the capsule. Raise the shoulder to −76° and leave the fingers closed above A."])}case"mars-interlock":{const o=t.find(p=>p.state.cargo?.wasLifted),l=o?.guard,c=l?.sensor==="holding"&&e.decisions?.some(p=>p.id===l.id&&p.line===l.line&&p.sensor==="holding"&&p.value===!0),h=t.find(p=>p.joint==="shoulder"&&p.state.joints.shoulder<-69),d=c&&h===o&&o.joint==="shoulder"&&Mt(o.state,"shoulder",-76)&&o.state.cargo.held,u=t.some(p=>p.joint==="gripper"&&p.state.cargo?.delivered)&&i?.cargo?.delivered,f=[e.decisions?.some(p=>!p.value)&&!o?"The grip check read false, so the lift was skipped. Close the jaw on the capsule before checking contact.":"Put the shoulder lift under if arm.holding(): so real contact at both fingers gives it permission to rise.","Keep holding the capsule through the 30° turn. Lower it to −66° on B, then open the fingers."];return Yo(n,[d,u],f,s||!!e.decisions?.length)}case"mars-return":return a(eE(t,i),["The sample now starts on B. Approach with the jaw open and the shoulder at −82° before turning to 30°.","Lower to −66° on B and grip. Lift back to −82° before turning with the capsule to the rover at −35°.","Use the same saved −66° dock setting for both lifts and both landings. Open the gripper after lowering on A."]);case"first-contact":return Yo(n,[Mt(i,"base",30),Mt(i,"gripper",25)],["Watch the base angle as you move its slider toward 30°.","The base is on target. Narrow the jaw until the gripper reads 25°."],!0);case"speak-python":{const o=ri(t,[["base",-25]]);return a([o.length===1&&Mt(i,"base",-25)],["The base needs to finish at −25°. Check the minus sign in your command."])}case"sweep-the-bench":{const o=ri(t,[["base",25],["base",-25],["base",0]]);return a([o.length>=1,o.length>=2,o.length===3&&Mt(i,"base",0)],["Start your route by pointing to 25°.","After visiting 25°, the arm needs to cross to −25°.","Both stations are done. Send the base back to 0° last."])}case"size-the-gap":{const o=ri(t,[["gripper",20],["gripper",70]]);return a([o.length>=1,o.length===2&&Mt(i,"gripper",70)],["The narrow gap comes first. Give the first gripper command a 20° angle.","The narrow gap worked. Use a second gripper command to finish at 70°."])}case"mirror-moves":{const o=ri(t,[["base",35],["base",-35]]);return a([o.length===2&&Mt(i,"base",-35),Zc(o[0],o[1],35)],["Point to 35°, then its mirror angle, −35°. Check the saved value and the order.","The route works. Put the same saved angle inside both commands, with a minus sign on the return move."])}case"signal-in-threes":{const o=Array.from({length:6},(h,d)=>["gripper",d%2===0?15:65]),l=ri(t,o),c=l.length===6&&t.filter(h=>h.joint==="gripper").length===6&&Mt(i,"gripper",65);return a([c,Qw(l)],["Count the pulses. Each one needs a move to 15° and back to 65°, for exactly three pairs.","The pulses worked. Place both moves inside the same loop so its three turns make the signal."])}case"repair-the-route":{const o=ri(t,[["base",-40],["gripper",65,["base",-40]],["base",0]]);return a([o.length>=1,o.length>=2,o.length===3&&Mt(i,"base",0)&&Mt(i,"gripper",65)],["Check the sign of the first turn. The station is on the −40° side.","The arm found the station. While it is there, open the gripper to 65°.","Keep the jaw open and park the base at 0° last."])}case"special-delivery":{const o=t.find(h=>h.state.cargo?.wasLifted),l=t.filter(h=>h.joint==="shoulder"),c=l.some((h,d)=>h.state.cargo?.wasLifted&&h.state.cargo?.held&&l.slice(d+1).some(u=>u.state.joints.shoulder>h.state.joints.shoulder+3&&Zc(h,u,-66)));return a([!!o,c,t.some(h=>h.joint==="gripper"&&h.state.cargo?.delivered)&&!!i?.cargo?.delivered],["Close the jaw around the parcel before lifting the shoulder. Watch for space under the parcel.","Use the same saved docking angle in the lift and lower commands. Subtract 10 for the lift.","Keep the jaw closed while turning to B. Lower the parcel to docking height there, then open the jaw."])}}}const Ng=[{id:"med-left",title:"Open the lab",concept:"Choose an arm",mode:"sliders",brief:"The yellow practice block stands in for a specimen carrier. Find it at PICKUP, then send Left there with its jaw open while Right stays home.",objective:"Move Left to PICKUP and keep Right at HOME.",goals:["Bring Left to PICKUP with an open jaw.","Leave Right at HOME."],hints:["Each arm has its own name in the controls. Find the one marked Left.","PICKUP is a destination. Moving Left takes it to that mark without moving Right.","Choose Left, move it to PICKUP and leave the jaw open. Look for left.move(PICKUP) in the Python mirror."],starter:"",joints:[],targets:{},scene:{setting:"medical",chapter:1,sample:"PICKUP"},reference:[["left.move(PICKUP)","Move the left arm to the pickup mark."],["left.open()","Open the left jaw."]],success:"Left reached the block. Right stayed at home. The name before the dot chose which arm moved."},{id:"med-right",title:"Check the exit",concept:"Action sequence",mode:"sliders",brief:"OUTPUT is where Right will leave the carrier. Rehearse with an empty jaw and watch the three commands appear in the Python mirror.",objective:"Send Right to OUTPUT and test its jaw there.",goals:["Move Right to OUTPUT and close its empty jaw.","Open Right again at the tray."],hints:["The tray marked OUTPUT belongs to Right. Watch which arm moves when you select it.","At the tray, close the jaw once and open it again. The order matters for a handoff.","Use right.move(OUTPUT), right.close(), then right.open(). You can make all three moves with the controls."],starter:"",joints:[],targets:{},scene:{setting:"medical",chapter:2,sample:"PICKUP"},reference:[["right.move(OUTPUT)","Point Right at the display tray."],["right.close()","Close the right jaw."],["right.open()","Open it again."]],success:"Right reached the tray, closed and opened. You wrote a three-command rehearsal with the controls."},{id:"med-together",title:"Two at once",concept:"Simultaneous moves",mode:"python",brief:"Both lanes are clear. Left can reach the carrier while Right checks the tray. Put their two moves in one together block.",objective:"Move Left to PICKUP and Right to OUTPUT at the same time.",goals:["Reach PICKUP with Left and OUTPUT with Right.","Make the two arms move at the same time."],hints:["Run the starter once. Does Right start while Left is still moving?","with together(): starts one shared step. Indent one move for each arm beneath it.","Put with together(): above the two moves. Give left.move(PICKUP) and right.move(OUTPUT) four spaces each."],starter:`left.move(PICKUP)
right.move(OUTPUT)`,joints:[],targets:{},scene:{setting:"medical",chapter:3,sample:"PICKUP"},reference:[["with together():","Start both indented moves together."],["    left.move(PICKUP)","Left stays in the pickup lane."],["    right.move(OUTPUT)","Right stays in the output lane."]],success:"Both arms traveled at once. Their separate destinations let them share time while keeping their own space."},{id:"med-cradle",title:"Stage the block",concept:"Grip and release",mode:"python",brief:"Who holds the carrier when Left lets go? Stage the block in the middle and watch the support reading change from Left to EXCHANGE.",objective:"Pick up the block, release it on EXCHANGE, then move Left HOME.",goals:["Grip at PICKUP and carry the block to EXCHANGE.","Leave it resting in the cradle and send Left HOME."],hints:["A closed jaw can miss the block. Move to PICKUP first and check which arm holds it after closing.","Keep the left jaw closed on the trip to EXCHANGE. Open it while the block is over the cradle.","After left.move(PICKUP) and left.close(), use left.move(EXCHANGE), left.open() and left.move(HOME)."],starter:`left.move(PICKUP)
left.close()
# Stage the block and clear the cradle`,joints:[],targets:{},scene:{setting:"medical",chapter:4,sample:"PICKUP"},reference:[["left.close()","Close on the block at pickup."],["left.move(EXCHANGE)","Carry the block to the shared cradle."]],success:"The cradle supports the block. Left is clear, so another arm can take its turn."},{id:"med-relay",title:"Take the handoff",concept:"Read the setup",mode:"python",brief:"Your carrier is waiting in the cradle. Pick up where Left finished and let Right deliver it to the receiving tray.",objective:"Move the block from EXCHANGE to OUTPUT with Right.",goals:["Grip the waiting block at EXCHANGE with Right.","Carry it to OUTPUT and leave it on the tray."],hints:["Look for the block before running your code. On this shift it starts in the middle.","Send Right to EXCHANGE with an open jaw. Close there, then move to the output tray.","Use right.move(EXCHANGE), right.close(), right.move(OUTPUT) and right.open(), each on a new line."],starter:`right.move(EXCHANGE)
# Take the block to the display`,joints:[],targets:{},scene:{setting:"medical",chapter:5,sample:"EXCHANGE"},reference:[["right.move(EXCHANGE)","Reach the shared cradle."],["right.open()","Release at the output tray."]],success:"EXCHANGE, Right, then OUTPUT. You traced the carrier to its receiving tray across two shifts."},{id:"med-clearance",title:"Untangle the plan",concept:"Shared space",mode:"python",brief:"Now rehearse a transfer-board drill for robotic assistants. The starter sends both grippers to one cradle. Keep both jaws open and give each arm a turn.",objective:"Let each arm visit EXCHANGE in turn. Keep the jaws open.",goals:["Visit EXCHANGE with Left, then send Left HOME.","Move Right to EXCHANGE with Left clear."],hints:["Trace the starter with one finger for each arm. Where would both fingers land?","The middle has room for one arm. Use separate moves and add a trip home for Left between the visits.","Use left.move(EXCHANGE), left.move(HOME), then right.move(EXCHANGE). Run your repaired plan."],starter:`with together():
    left.move(EXCHANGE)
    right.move(EXCHANGE)`,joints:[],targets:{},scene:{setting:"medical",chapter:6,sample:"PICKUP"},reference:[["left.move(HOME)","Clear the middle before Right enters."],["right.move(EXCHANGE)","Take the next turn at the cradle."]],success:"Both arms visited the cradle without touching. The move home gave Right enough room to enter."},{id:"med-dispatch",title:"Clear for dispatch",concept:"Coordinated carry",mode:"python",brief:"The blunt practice block is staged. Pair the approach, then bring Left home while Right carries the block to the tray.",objective:"Coordinate two pairs of moves around one real grip.",goals:["Together, move Left to PICKUP and Right to EXCHANGE.","Grip with Right. Carry to OUTPUT as Left goes HOME, then release."],hints:["Plan three parts. Both arms travel, Right grips, then both arms travel again.","Close Right after the first pair has settled. Keep the jaw closed during the second pair.","After right.close(), add a together block with left.move(HOME) and right.move(OUTPUT). Put right.open() below the block with no indent."],starter:`with together():
    left.move(PICKUP)
    right.move(EXCHANGE)
right.close()
# Coordinate the return trip`,joints:[],targets:{},scene:{setting:"medical",chapter:7,sample:"EXCHANGE"},reference:[["right.close()","Grip the staged block before the paired trip."],["with together():","Use a new block for the second pair of moves."]],success:"Left returned home while Right carried the block. The tray supported it after the right jaw opened."},{id:"med-finale",title:"Inside the Loop",concept:"Full relay",mode:"python",brief:"The Bayou Science Fair has opened its doors. Give the visitors a full relay. Start together in separate lanes, pass the block through the cradle and finish on the display tray.",objective:"Run the whole handoff from PICKUP through EXCHANGE to OUTPUT.",goals:["Send Left to PICKUP and Right to OUTPUT together.","Stage the block and clear Left before Right enters.","Have Right carry the block and release it on OUTPUT."],hints:["Use the paired approach you practiced. The two arms can start together because they head to different stations.","After Left grips, move it to EXCHANGE and open its jaw. Send Left HOME before Right takes the block.","Right finishes with right.move(EXCHANGE), right.close(), right.move(OUTPUT) and right.open(). Watch which surface supports the block at the end."],starter:`with together():
    left.move(PICKUP)
    right.move(OUTPUT)
# Left stages the block. Right takes it from there.`,joints:[],targets:{},scene:{setting:"medical",chapter:8,sample:"PICKUP"},reference:[["left.move(EXCHANGE)","Bring the block to the shared cradle."],["left.move(HOME)","Clear the cradle after releasing."],["right.move(OUTPUT)","Bring the gripped block to the display tray."]],success:"The block rests on the fair display. Your pair shared the work, took turns in the middle and completed a real handoff."}],tE={id:"medical",title:"Bayou Shift",summary:"Trace a practice carrier and coordinate two Houston training arms.",intro:"Your shift starts at a fictional simulation center near Houston’s Texas Medical Center. Track a dummy specimen carrier from pickup to receiving, then rehearse with two robotic assistants on a transfer board. The Bayou Science Fair is coming to see the run.",endingTitle:"The exhibit is open",ending:"A visitor points to the empty cradle. “Why did Left back away?” You can show them. Right had space to enter because your program cleared the middle. The practice block reached the display, and the Bayou Shift crew hands the bench to its first guest.",missions:Ng},rn=(n,e,t)=>n?.arms?.[e]?.waypoint===t,Fr=(n,e,t)=>Math.abs(n?.arms?.[e]?.joints?.gripper-t)<=3,Nl=(n,e)=>n?.arms?.[e]?.grip===!0&&n?.sample?.heldBy===e,As=(n,e)=>n?.sample?.support===e&&n.sample.stable&&n.sample.heldBy===null,_r=(n,e,t,i)=>n.actions.some(r=>r.arm===e&&r.action===t&&r.target===i),ki=(n,e,t)=>_r(n,e,"move",t)&&rn(n.m,e,t),Ko=(n,e,t)=>n.actions.length===2&&n.m.overlapTicks>0&&n.fromLeft&&n.fromLeft!==e&&n.fromRight&&n.fromRight!==t&&ki(n,"left",e)&&ki(n,"right",t),Ug=(n,e,t)=>_r(n,e,"close")&&rn(n.m,e,t)&&Nl(n.m,e),Dg=(n,e,t)=>ki(n,e,t)&&Nl(n.m,e),Og=(n,e,t)=>_r(n,e,"open")&&rn(n.m,e,t)&&Fr(n.m,e,54)&&As(n.m,t);function nE({program:n,trace:e=[]},t){if(!t&&!Array.isArray(n?.commands))return[];let i=-1,r="HOME",s="HOME";const a=[];for(const o of e){if(!o.state?.medical||!o.actions?.length||!Number.isInteger(o.index)||o.index<=i)continue;if(n){const h=n.commands?.[o.index]?.actions;if(h?.length!==o.actions.length||!h.every(d=>_r(o,d.arm,d.action,d.target)))continue}const l=o.state.medical,c=o.index===i+1;a.push({actions:o.actions,m:l,index:o.index,fromLeft:c&&r,fromRight:c&&s}),i=o.index,r=l.arms.left.waypoint,s=l.arms.right.waypoint}return a}function _s(n,...e){const t=[];for(const i of n)e[t.length]?.(i)&&t.push(i);return t}function pp(n,e){const t=n.find(i=>_r(i,"right","move","EXCHANGE"));return e&&t&&e.index<t.index}const mp=n=>Ug(n,"left","PICKUP"),gp=n=>Dg(n,"left","EXCHANGE"),vp=n=>Og(n,"left","EXCHANGE"),_p=n=>ki(n,"left","HOME")&&As(n.m,"EXCHANGE"),Yc=n=>Ug(n,"right","EXCHANGE"),xp=n=>Dg(n,"right","OUTPUT"),Kc=n=>Og(n,"right","OUTPUT");function iE(n,e={}){const t=Ng.find(h=>h.id===n);if(!t)throw new RangeError("Unknown lab mission: "+n);const i=t.mode==="sliders",{state:r,trace:s=[]}=e,a=r?.medical,o=nE(e,i);function l(h,d){const u=t.goals.map((p,v)=>({label:p,met:!!h[v]})),f=u.findIndex(p=>!p.met);return{criteria:u,passed:f===-1,message:f===-1?t.success:d[f]}}const c=a?.impact||s.find(h=>h.state?.medical?.impact)?.state.medical.impact;if(c){const h=c.kind==="arm-arm"?"The arms touched and stopped. Give one arm time to leave EXCHANGE before the other enters. Edit your plan and try again.":"An arm touched a fixture and stopped. Check the station and clear the shared space before trying again.";return l([],[h])}if(!i&&!o.length)return l([],["Run your Python to see where the arms travel and what holds the block."]);switch(n){case"med-left":return l([rn(a,"left","PICKUP")&&Fr(a,"left",54),rn(a,"right","HOME")&&o.every(h=>rn(h.m,"right","HOME"))],["Choose Left and send it to PICKUP with its jaw open.","Right moved away from HOME. Reset the rehearsal and move just Left."]);case"med-right":{const h=_s(o,d=>ki(d,"right","OUTPUT"),d=>_r(d,"right","close")&&rn(d.m,"right","OUTPUT")&&Fr(d.m,"right",-8)&&!Nl(d.m,"right"),d=>_r(d,"right","open")&&rn(d.m,"right","OUTPUT")&&Fr(d.m,"right",54));return l([h.length>=2,h.length===3&&rn(a,"right","OUTPUT")&&Fr(a,"right",54)],["Move Right to OUTPUT first, then close its jaw while it is over the empty tray.","Right closed at the tray. Open its jaw there to finish the rehearsal."])}case"med-together":return l([rn(a,"left","PICKUP")&&rn(a,"right","OUTPUT"),o.some(h=>Ko(h,"PICKUP","OUTPUT"))],["Each arm needs its own destination. Send Left to PICKUP and Right to OUTPUT.","Both arms arrived. Put their moves inside one together block so they travel at the same time."]);case"med-cradle":{const h=_s(o,mp,gp,vp,_p);return l([h.length>=2,h.length===4&&rn(a,"left","HOME")&&As(a,"EXCHANGE")],[h.length?"Keep Left holding the block on its trip to EXCHANGE.":"Move Left to PICKUP, then close its jaw around the block.","Open Left at EXCHANGE. Once the cradle supports the block, move Left HOME."])}case"med-relay":{const h=_s(o,Yc,xp,Kc);return l([h.length>=1,h.length===3&&As(a,"OUTPUT")],["This block starts on EXCHANGE. Move Right there and close its jaw around the block.","Keep Right holding the block until it reaches OUTPUT. Open there and let the tray support it."])}case"med-clearance":{const h=_s(o,u=>ki(u,"left","EXCHANGE"),u=>ki(u,"left","HOME"),u=>ki(u,"right","EXCHANGE")&&rn(u.m,"left","HOME")),d=o.every(u=>Fr(u.m,"left",54)&&Fr(u.m,"right",54));return l([h.length>=2&&d,h.length===3&&pp(o,h[1])&&rn(a,"left","HOME")&&rn(a,"right","EXCHANGE")],[d?"Let Left visit EXCHANGE first, then send it HOME to clear the cradle.":"Leave both jaws open during this empty rehearsal.","Wait until Left has reached HOME before sending Right to EXCHANGE."])}case"med-dispatch":{const h=_s(o,d=>Ko(d,"PICKUP","EXCHANGE"),Yc,d=>Ko(d,"HOME","OUTPUT")&&Nl(d.m,"right"),Kc);return l([h.length>=1,h.length===4&&As(a,"OUTPUT")&&rn(a,"left","HOME")],["Start with one together block. Send Left to PICKUP while Right moves to EXCHANGE.",h.length<2?"Close Right on the staged block before the return trip.":h.length<3?"Keep Right gripping the block. Pair its trip to OUTPUT with Left’s trip HOME.":"Right has reached OUTPUT with the block. Open its jaw so the tray takes the weight."])}case"med-finale":{const h=_s(o,u=>Ko(u,"PICKUP","OUTPUT"),mp,gp,vp,_p,u=>ki(u,"right","EXCHANGE")&&rn(u.m,"left","HOME"),Yc,xp,Kc),d=pp(o,h[4]);return l([h.length>=1,h.length>=5&&(!o.some(u=>_r(u,"right","move","EXCHANGE"))||d),h.length===9&&d&&As(a,"OUTPUT")],["Use one together block to send Left to PICKUP and Right to OUTPUT.",h.length<3?"Close Left around the pickup block and keep holding it on the trip to EXCHANGE.":"Release the block onto EXCHANGE and send Left HOME before Right visits the cradle.",h.length<7?"Right can now reach EXCHANGE and close around the waiting block.":"Carry the block to OUTPUT with Right. Open over the tray and leave the block resting there."])}}}const xs=n=>'move("left", "'+n+`")
grip("left")`,bp=`with parallel():
    move("left", "handle")
    move("right", "handle")
grip("left")`,yp=[{concept:"Compare readings",brief:"A storm knocked out Beacon Reef’s radio. The buoy needs a cell with at least 12 volts. Run the starter, compare the readings and fit the charged cell.",goals:["Read both cells.","Hold the rail with Left and lift a good cell with Right.","Place the cell in the socket."],starter:`read("blue")
read("gold")
`+xs("rail")+`
# Which cell has at least 12 V?
# Pick it up, then carry it to the socket.`,hints:["Run the first four lines. The sensor panel under the ocean shows the voltage of each cell.",'Use move("right", "gold") or move("right", "blue") to choose a cell. Then use lift("right").','Once Right holds the cell, add move("right", "socket") and place("right") on separate lines.'],success:"The buoy is transmitting. A voltage check kept the flat cell out of the radio."},{concept:"Loops and lists",brief:"Rain washed soil into the bay. A high turbidity reading means cloudy water. Check three samples and save the one above 8 NTU in the cooler.",goals:["Measure pier, inlet and reef.","Hold the lid and lift the cloudy vial.","Place it in the cooler."],starter:`sites = ["pier", "inlet", "reef"]
for site in sites:
    read(site)

`+xs("lid")+`
# Choose one vial after the loop.`,hints:["A loop repeats its indented lines once for each name in the list. Run it and find the one reading above 8.","Line up Right with the site name that has the highest reading, then lift the vial by its cap.",'Keep the delivery outside the loop. After lift("right"), move Right to "cooler" and place the vial.'],success:"The cloudy vial is in the cooler. Turbidity tells you how much light the particles scatter. The sample can help identify the source."},{concept:"Safety margins",brief:"A lost fishing net can trap wildlife. Carry both ends over the rocky ridge into the bin. Allow 20 mm above the ridge and stay within the hoist’s 130 mm limit.",goals:["Measure the ridge.","Take both handles and lift with 20 mm to spare.","Lower both ends into the bin."],starter:`height = read("ridge")
`+bp+`
# Debug the lift. Where is the margin?
lift("both", height)
move("both", "bin")
place("both")`,hints:["The scanner measures the tallest rock under the net. Lifting by exactly that height risks a snag.","Add the safety margin to the measured value. Use the variable so the same program can clear a taller ridge.",'Replace the lift line with lift("both", height + 20). Test it on the other survey too.'],success:"The net cleared the ridge. Measuring before lifting protects the reef when the rock height changes."},{concept:"Ranges",brief:"A survey camera needs enough light to photograph the coral tile. Choose a shelf with a light reading of 80 to 140 µmol/m²/s. Both endpoints count.",goals:["Read the light at west, arch and east.","Steady the rack and lift the tile by its handle.","Place the tile on a shelf in range."],starter:`for site in ["west", "arch", "east"]:
    light = read(site)
    # Test the lower and upper limits.

`+xs("rack")+`
move("right", "tile")
lift("right")
# Move to the chosen shelf and place.`,hints:["One shelf is too dim and one is too bright. PAR measures light in the band used for photosynthesis.","Try if light >= 80: inside the loop. Inside that block, test if light <= 140: and save the site.",'Under both tests, indent shelf = site. After the lift, use move("right", shelf) and place("right").'],success:"The camera sees the tile clearly. Testing both ends of a range avoids losing detail in shadow or glare."},{concept:"Check a repair",brief:"The intake screen is clogged. Record the flow, park the old screen in the tray and fit the spare. A working intake delivers at least 5 liters per minute.",goals:["Read intake flow before the repair.","Hold the gate and swap the screen for the spare.","Read intake again to verify the repair."],starter:`before = read("intake")
`+xs("gate")+`
move("right", "screen")
lift("right")
# Park the screen and install the spare.
# Read the flow again.`,hints:["The two screens must never share a slot. Clear the blocked one before reaching for the spare.",'Move Right to "tray" and place the screen. Move to "spare", lift, then carry it to "intake".','After placing the spare, use after = read("intake"). Open the run log to compare the two readings.'],success:"Flow restored and measured. The two readings in the run log show what changed after the repair."},{concept:"If and else",brief:"Three pieces of debris need a ride to shore. The light basket takes items under 50 grams. Use the reinforced heavy basket for everything else.",goals:["Steady the rail and read each mass.","Put lighter items in light.","Put items of 50 g or more in heavy."],starter:xs("rail")+`
for item in ["cap", "loop", "float"]:
    mass = read(item)
    move("right", item)
    lift("right")
    if mass > 50:
        move("right", "heavy")
    else:
        move("right", "light")
    place("right")`,hints:["Run the program. Which item ends up over the wrong basket? Look closely at the exact boundary mass.","The greater-than sign skips the threshold itself. The reinforced basket must also take items weighing exactly 50 g.",'Change the test to if mass >= 50: and leave place("right") inside the loop, outside the two branches.'],success:"Both baskets are packed. You used one decision for every object, including the exact cutoff."},{concept:"Level transport",shortTitle:"Reef sounds",brief:"A hydrophone records underwater sound. Pick a site with a slope of 5 degrees or less so the recorder stays upright. Keep its two handles level during transport.",goals:["Survey west and east.","Lift the recorder with both grips.","Land at a site no steeper than 5°."],starter:`for site in ["west", "east"]:
    slope = read(site)
    # Save the flatter site.

`+bp+`
# Carry and set down the recorder.`,hints:["The slope sensor reports degrees. Save the site that passes the tilt limit with a condition inside the loop.","Under if slope <= 5: store landing = site on the next indented line. The two approaches run at the same time.",'After grip, add lift("both"), move("both", landing) and place("both") on separate lines.'],success:"The recorder is stable. A firm installation helps separate the sound of the reef from bumps and scraping."},{concept:"Recovery challenge",brief:"Bring back the storm recordings. Pack the pod below 40% relative humidity, then carry the loaded case over the ridge with 20 mm to spare. Verify the download at the dock.",goals:["Read both pods and pack the dry one in the socket.","Lift the case over the measured ridge and land at dock.","Read dock to confirm 100% transfer."],starter:`for pod in ["blue", "gold"]:
    humidity = read(pod)
    # Save the dry pod.
height = read("ridge")
`+xs("handle")+`
# Load the socket, then take the other handle.
# Deliver the case. Check the download.`,hints:["Use if humidity < 40: in the loop and save the qualifying pod. Keep Left on the handle until the case reaches the dock.",'Use Right to lift the dry pod and place it in "socket". Move Right to "handle". Lift both with height + 20.','Carry both to "dock", call place("both") and finish with read("dock"). A full transfer reads 100%.'],success:"Download complete. You compared humidity, packed the recorder, protected the load and checked that the data arrived."}];function rE(n){const e=Object.keys(n.sensors)[0],t=Object.keys(n.items),i=n.brace?.name??"handle",r=n.carrier,s=Object.keys(n.ports).join(", "),a=Object.keys(n.sensors).join(", ");return[['value = read("'+e+'")',"Save a number. Sensors here include "+a+". See readings below the scene."],['move("left", "'+i+'")',"Line up the left grip."],['grip("left")',"Hold the "+i+" while Right works."],...t.length?[['move("right", "'+t[0]+'")',"Approach an item. Choose from "+t.join(", ")+"."],['lift("right")',"Pinch the lifting cap and raise the item."],['move("right", "'+Object.keys(n.ports)[0]+'")',"Carry to a destination. Choose from "+s+"."],['place("right")',"Lower the item into position and let go."]]:[],...r?[['move("right", "handle")',"Bring Right to the other end."],[n.clearance?'lift("both", height + 20)':'lift("both")',n.clearance?'Save height with read("ridge") first. Lift the base 65 to 130 mm above deck.':"Take the other handle and lift the load level."],['move("both", "'+Object.keys(r.sites)[0]+'")',"Carry to "+Object.keys(r.sites).join(" or ")+"."],['place("both")',"Lower the carrier and let go together."],["with parallel():","Indent one approach for each side to start them together."]]:[],...Object.keys(n.sensors).length<2?[]:[['for site in ["'+Object.keys(n.sensors).slice(0,2).join('", "')+'"]:',"Repeat the indented lines for each name."],["if value >= 10:","Compare numbers with <, <=, >, >=, == or !=. Indent the commands that depend on the answer."],["else:","Run the next indented block if the test was false."]]]}const Fg={id:"reef",title:"Reef Rescue",summary:"Read ocean sensors and repair a reef station after a storm.",intro:"A storm has silenced Beacon Reef. Take the controls of a subsea robot. Use live readings to repair instruments, remove debris and recover the storm recordings.",endingTitle:"Beacon Reef online",ending:"The net is gone. The hydrophone is listening. Your buoy has sent the storm recordings to the coastal science team.",missions:Ag.map((n,e)=>({...yp[e],id:n.id,title:n.name,mode:"python",objective:yp[e].brief,reference:rE(n),scene:{setting:"reef",openarm:n.id}}))};function sE(n){const{mission:e,at:t}=n;if(Ga(n))return null;const i=Qr(n)[0];if(!!e.verify&&(e.carrier?n.landed:Mr(n)===e.deliveries))return{message:"Measure "+e.verify+" again to verify the result."};if(i&&e.id!=="reef-sort")return{message:"Read the "+i+" sensor and compare it with the goal."};if(!n.braced){const s=e.brace?.name??"handle";return{arm:"left",target:e.brace?.point??Gs(e.carrier,"left"),label:"Hold "+s,message:t.left?'Close the left grip with grip("left").':"Steady the "+s+" with Left."}}if(n.cargo){const s=t.right;return Object.hasOwn(e.ports,s)?{message:'Use place("right") to lower the '+n.cargo+"."}:{message:"Carry the "+n.cargo+" to its destination with Right."}}return Mr(n)<e.deliveries?{message:t.right&&Object.hasOwn(e.items,t.right)?"Lift with Right while Left holds steady.":"Choose the next item and line up Right above it."}:n.flying?{message:t.right==="handle"?"Carry the load with both grips.":'Set it down with place("both").'}:{arm:"right",label:"Right handle",target:Gs(e.carrier,"right"),message:t.right==="handle"?'Use lift("both") with the required clearance.':"Approach the other handle with Right."}}function aE(n,{state:e}={}){const t=Fg.missions.find(l=>l.id===n);if(!t)throw new RangeError("Unknown reef mission: "+n);const i=e?.openarm?.mission?.id===n?e.openarm:null;let r=[];if(i){const{mission:l,landed:c,flying:h,verified:d,delivered:u,cargo:f}=i,p=!Qr(i).length,v=Mr(i)===l.deliveries;n==="reef-return"?r=[v,c,d]:n==="reef-filter"?r=[p,v,d]:n==="reef-sort"?r=[p,...["light","heavy"].map(m=>Object.keys(l.items).filter(g=>l.sensors[g].values[i.variant]>=50==(m==="heavy")).every(g=>u[g]===m))]:r=[p,l.carrier?h||c:!!f||v,l.carrier?c:v]}const s=t.goals.map((l,c)=>({label:l,met:!!r[c]})),a=i?.status==="complete"&&Ga(i)&&s.every(l=>l.met),o=a?t.success:i?.error??(i&&sE(i)?.message)??"Run your program to test it at the station.";return{criteria:s,passed:a,message:o}}const oE="robotscool.progress.v1",Ul="robotscool.progress.v2:",Mp=Ul+"active",Jc=Ul+"legacy",ga=16384,jc=200,Sp=8192,lE=32768;function wp(n,e){let t;try{t=JSON.parse(e)}catch{}const i=[];if(Array.isArray(t?.completed)){const a=new Set(t.completed);for(const o of n){if(!a.has(o.id))break;i.push(o.id)}}const r=Math.min(i.length,n.length-1),s=n.findIndex(a=>a.id===t?.current);return{current:n[s>=0&&s<=r?s:r].id,completed:i}}function cE(n,e){const t=n[0],i=new Map(n.map(p=>[p.id,p])),r=i.get("field")??t,s=new Map,a=new Set,o=()=>globalThis.localStorage;function l(p,v,m=null){if(!a.has(p))try{const g=o().getItem(p),x=typeof g=="string"&&g.length>v?m:g;s.set(p,x)}catch{}return s.get(p)??null}function c(p,v,m=!1){if(s.set(p,v),a.add(p),m)return!1;try{return v===null?o().removeItem(p):o().setItem(p,v),a.delete(p),!0}catch{return!1}}const h=p=>Ul+"course:"+encodeURIComponent(p.id)+":";function d(p,v,m){return h(p)+v+":"+encodeURIComponent(p.missions[m].id)}if(l(Jc,ga,"")===null){const p=wp(r.missions,l(oE,ga));c(Jc,JSON.stringify(p))}function u(p){const v=p===r?wp(p.missions,l(Jc,ga)):null,m=[];for(let T=0;T<p.missions.length&&!(T>=(v?.completed.length??0)&&l(d(p,"done",T),1)!=="1");T++)m.push(T);const g=Math.min(m.length,p.missions.length-1),y=l(h(p)+"current",jc,"")??v?.current??p.missions[0].id,b=p.missions.findIndex(T=>T.id===y);return{current:b>=0&&b<=g?b:g,completed:m}}function f(p,v){return!!p&&Number.isInteger(v)&&v>=0&&v<p.missions.length}return{read(){const p=l(Mp,jc),v=Object.fromEntries(n.map(g=>[g.id,u(g)])),m=v[r.id].completed.length?r:t;return{activeSeries:i.has(p)?p:m.id,courses:v}},select(p,v){const m=i.get(p);if(!m)return!1;let g=!0;if(v!==void 0){if(!f(m,v)||v>u(m).completed.length)return!1;g=c(h(m)+"current",m.missions[v].id)}return c(Mp,p)&&g},complete(p,v){const m=i.get(p);return!f(m,v)||v>u(m).completed.length?!1:c(d(m,"done",v),"1")},robot(p,v){const m=i.get(p);if(!f(m,v))return null;const g=fl(p,m.missions[v]),x=l(d(m,"robot",v),24);if(g.includes(x))return x;const y=l(h(m)+"robotDefault",24);return g.includes(y)?y:g[0]},setRobot(p,v,m,g=!1){const x=i.get(p);if(!f(x,v)||!fl(p,x.missions[v]).includes(m))return!1;const y=c(d(x,"robot",v),m);return g?c(h(x)+"robotDefault",m)&&y:y},draft(p,v){const m=i.get(p);return f(m,v)?l(d(m,"draft",v),Sp):null},setDraft(p,v,m){const g=i.get(p);return!f(g,v)||typeof m!="string"?!1:c(d(g,"draft",v),m.slice(0,lE),m.length>Sp)},clearDraft(p,v){const m=i.get(p);return f(m,v)&&c(d(m,"draft",v),null)},blocks(p,v){const m=i.get(p);if(!m?.missions[v]?.blocks)return null;try{const g=JSON.parse(l(d(m,"blocks",v),ga));return g&&typeof g=="object"&&!Array.isArray(g)?g:null}catch{return null}},setBlocks(p,v,m){const g=i.get(p);if(!g?.missions[v]?.blocks||typeof m!="object"||Array.isArray(m))return!1;try{const x=m===null?null:JSON.stringify(m);return!(x?.length>ga)&&c(d(g,"blocks",v),x)}catch{return!1}},answer(p,v){const m=i.get(p),g=m?.missions[v]?.quiz?.options;if(!g)return"";const x=l(d(m,"answer",v),jc);return g.some(y=>y.id===x)?x:""},setAnswer(p,v,m){const g=i.get(p),x=g?.missions[v]?.quiz?.options;return!x||m!==""&&!x.some(y=>y.id===m)?!1:c(d(g,"answer",v),m||null)},isStorageKey(p){return p===null||typeof p=="string"&&p.startsWith(Ul)}}}const Ks=[b0,{id:"field",title:"Field Crew",summary:"Send your first robot signal and program a parcel delivery.",intro:"Join the crew at the workbench. Steer the arm, write its first signal, then program a sample delivery.",endingTitle:"Field sample delivered",ending:"Your crew received the parcel on pad B. Both jaws let go and the sample stayed put.",missions:kg},Yw,tE,fw,Fg].map(n=>({...n,missions:n.missions.map(e=>({...e,steps:e.goals,mode:e.mode==="python"?"code":"sliders"}))})),Ft=cE(Ks),Bg=new URL(window.location.href),ad=Ks.find(n=>n.id===Bg.searchParams.get("series"));ad&&Ft.select(ad.id);let Qn=Ft.read(),et=Qn.activeSeries,Dl=Ks.find(n=>n.id===et).missions,$t=Qn.courses[et].current,Ze=Dl[$t],_i=Ft.robot(et,$t),Fe,ul=!1,zn=!1,ks=0,Xs="",Xt=0,At=!1,vn=Ze.mode,Nt=null,Is=0,Vi=null,Bt=[];const zg=()=>Object.fromEntries(cd.map(n=>[n.name,n.home]));let $i=zg(),Va=[...Ze.joints||[]],ql=null,fi=null,ci=null,Oi=null,Vr=null,Zl,xi,Wa,Hg=0;function Xa(n=et,e=Ze){return n==="skills"?"skills":n==="suturing"||e.scene?.openarm?"guided":"physics"}const to=()=>Xa()!=="physics";let Js=Ft.answer(et,$t),$s=null,Gg=1,$r=0,Ol=[],$a=[],En=Ft.draft(et,$t),ln=En??Vd();En!==null&&(vn="code");Wd();let Vg="",Fn=null,yn=[],qa=[],Za=null,Jn=null,pi=!1,Yl="";const hE={"first-contact":[["arm.base(10)","Turn the base to 10°."],["arm.gripper(40)","Set the jaw angle to 40°."]],"speak-python":[["arm.base(15)","Point the base to the positive side."],["arm.base(-15)","Point the base to the negative side."]],"sweep-the-bench":[["arm.base(15)","One line sends the arm to one angle."],["arm.base(0)","Put this on a new line to return to center."]],"size-the-gap":[["arm.gripper(10)","A smaller angle closes the jaw."],["arm.gripper(60)","A larger angle opens it wider."]],"mirror-moves":[["span = 10","Save a number with a name."],["arm.base(-span)","Use the opposite of the saved angle."]],"signal-in-threes":[["for turn in range(2):","Repeat the indented lines twice."],["    arm.gripper(40)","Indent each move that belongs to the loop."]],"repair-the-route":[["arm.base(-10)","A minus sign changes the direction."],["arm.gripper(40)","The command name has two p’s."]],"special-delivery":[["arm.gripper(-8)","Close around the parcel. Open at 54°."],["arm.shoulder(dock)","Lower the shoulder to your saved angle."],["arm.base(30)","Turn from pad A to pad B."]]},Fi=Zw(document.getElementById("app"),{onRobot:uE,onJoint:_E,onCode:yE,onMode:bE,onBlocks:xE,onRun:Zg,onCheck:SE,onReset:mE,onMission:fE,onSeries:pE,onRover:gE,onMedical:vE,onSuturing:ME,onCamera:n=>Fe?.setView(n),onLocateSensor:n=>Fe?.locateSensor?.(n),onRetryLoad(){!Xs||ul||(++ks,Fe?.dispose(),Fe=null,io())},onHint(){Is=Math.min(Ze.hints.length,Is+1),ut()}});function Wi(n){n||(Vg="Some changes are available in this tab only.")}function no(){return et==="medical"?$a.join(`
`):Va.map(n=>g0(n,Math.round($i[n]))).join(`
`)}function Vd(){return Ze.mode==="sliders"?no():Ze.starter}function Yi(n){return et==="reef"?aE(Ze.id,n):et==="skills"?S0(Ze.id,n):et==="suturing"?pw(Ze.id,{...n,answer:Js}):et==="medical"?iE(Ze.id,n):Xr(Ze.id,n)}function js(){return!Ze.quiz||!Js||!Fe?[]:Yi({state:Fe.getState()}).criteria.map(n=>({...n,met:n.domain==="recognition"&&n.met}))}function dE(n){Vr=n,At&&Vr.status==="running"&&(Vi=Vr.line,Bt=Yi({state:{skills:Vr}}).criteria,ut())}function Ep(n,e,t,i,r){if(Ze.scene?.openarm){Oi=r,At&&Oi?.status==="running"&&(Vi=Oi.line,Bt=Yi({state:{openarm:Oi}}).criteria,ut());return}if(et==="suturing"){ci=i||null,zn&&Fi.setSuturing?.(ci),At&&ci?.status==="running"&&ci.line!==Vi&&(Vi=ci.line,ut());return}if(fi=t||null,et==="medical"){Fi.setMedical?.(fi);return}if(Jn=e||null,Fi.setReadings(n),Fi.setRover(Jn),Ze.scene?.cargo&&et==="mars"&&Fe){const a=Fe.getState().cargo?.held===!0;a!==Za&&(Za=a,zn&&ut())}if(!zn||Ze.mode!=="sliders"||vn!=="sliders"||At)return;const s=Xr(Ze.id,{state:{joints:n,rover:Jn}}).criteria;s.some((a,o)=>a.met!==!!Bt[o]?.met)&&(Bt=s,ut())}function ut(){Fi.render({series:Ks.map(n=>({...n,completed:Qn.courses[n.id].completed})),seriesId:et,missions:Dl,missionIndex:$t,completed:Qn.courses[et].completed,mode:vn,code:ln,holding:Za,joints:cd.map(n=>({id:n.name,label:n.label,min:n.min,max:n.max,value:Math.round($i[n.name]),unit:"°",guided:!!Ze.joints?.includes(n.name),target:Ze.targets?.[n.name]})),preview:no(),previewJoint:ql,feedback:Nt,activeLine:Vi,stepChecks:Bt.map(n=>n.met),hint:Is?Ze.hints[Is-1]:"",hintCount:Is,hintTotal:Ze.hints.length,commandReference:Ze.reference??hE[Ze.id],robot:_i,skills:Vr,blockRevision:Hg,blocks:Zl,blockSource:xi,blockError:Wa,hasDraft:En!==null,busy:At,roverBusy:pi,rover:Jn,medical:fi,suturing:ci,openarm:Oi,patternAnswer:Js,lastRoverCode:Yl,ready:zn,loadError:Xs,saveWarning:Vg})}function Kl(){Xt++,Fn=null,yn=[],qa=[],Vi=null,Bt=[],Nt=null,At=!1,pi=!1,Yl="",$a=[],$s=null}function Wg(n,e){if(!Number.isInteger(e)||e<0||e>=n.missions.length||e>Qn.courses[n.id].completed.length)return;Kl();const t=Ft.robot(n.id,e);(Xa(n.id,n.missions[e])!==Xa()||n.id==="skills"&&t!==_i)&&(++ks,Fe?.dispose(),Fe=null,$i=zg(),zn=!1),_i=t,$r=0,Ol=[],et=n.id,Dl=n.missions,$t=e,Ze=Dl[$t],En=Ft.draft(et,$t),Js=Ft.answer(et,$t),vn=En===null?Ze.mode:"code",Wd(),Is=0,Va=[...Ze.joints||[]],ql=null,Za=null,fi=null,ci=null,Oi=null,Vr=null,Jn=null,Fe&&Jl(),ln=Ze.blocks&&(vn==="blocks"||En===null)?xi:En??Vd(),Bt=js(),Wi(Ft.select(et,$t)),Qn=Ft.read(),Fe||io(),ut()}function uE(n,e){if(!(At||pi||!fl(et,Ze).includes(n))){if(Wi(Ft.setRobot(et,$t,n,e)),n===_i){ut();return}_i=n,Ol=[],Kl(),++ks,zn=!1,et==="skills"&&(Fe?.dispose(),Fe=null),Vr=Oi=fi=ci=Jn=Za=null,Fe?Jl():io(),Ze.mode==="sliders"&&En===null&&(ln=no()),Bt=js(),ut()}}function fE(n){Wg(Ks.find(e=>e.id===et),n)}function pE(n){const e=Ks.find(t=>t.id===n);if(!(!e||n===et)&&(Qn=Ft.read(),Wg(e,Qn.courses[n].current),ad)){const t=new URL(window.location.href);t.searchParams.set("series",n),history.replaceState(history.state,"",t)}}function mE(){if(!Fe)return;Kl(),Fe.reset(),$i=Fe.getState().targets||{},Va=[...Ze.joints||[]],ql=null,En=null,Wi(Ft.clearDraft(et,$t)),Ze.blocks&&(Wi(Ft.setBlocks(et,$t,null)),Wd()),Ze.quiz&&(Js="",Wi(Ft.setAnswer(et,$t,""))),ln=Vd();let n="Back at the starting pose. Try another move.";et==="skills"&&(n=jo[_i].label+" is back at the start. Try another program."),Jn&&(n="Back at departure. Your rover is ready to drive."),et==="medical"&&(n="Both arms are home. The practice block is back at its starting station."),et==="suturing"&&(n="Both arms are home. The practice pad is clear and the starter is ready."),Ze.scene?.openarm&&(n="Both arms are home. The starter program is ready."),Tp(et,Ze,_i)&&(n="The arm and clamp are home. The starter is ready."),Nt={kind:"info",text:n},ut()}async function gE(n,e){if(!Fe||et!=="mars"||to()||At||pi&&n!=="park")return;const t=++Xt;yn=[],qa=[],Fn=null,Bt=[],Nt=null,pi=!0,Yl="rover."+n+"("+(n==="park"?"":e)+")",ut();try{if(await Fe.roverCommand(n,e),t!==Xt)return;const i=Fe.getState();if(Jn=i.rover,$i=i.targets,n==="park"){const r=Xr(Ze.id,{state:i}).navigation;Nt={kind:"info",text:r.met?r.message+" Your arm is ready.":r.message}}}catch(i){t===Xt&&pr(i)}finally{t===Xt&&(pi=!1,ut())}}function Xg(n){const e=Yi({state:Fe.getState(),trace:yn,program:Fn});Bt=e.criteria,pr({line:n,message:e.message})}function $g(n){const e=n.map(t=>t.arm+"."+t.action+"("+(t.target||"")+")");return e.length===1?e[0]:`with together():
    `+e.join(`
    `)}async function vE(n,e,t){if(!Fe||At||et!=="medical"||fi?.impact)return;const i=++Xt;if(yn.reduce((a,o)=>a+o.actions.length,0)>=64){Nt={kind:"info",text:"This rehearsal has 64 actions. Reset the bench to start a fresh one."},ut();return}const s=[e==="move"?{arm:n,action:e,target:t}:{arm:n,action:e}];Fn=null,Nt=null,At=!0,ut();try{const a=await Fe.medicalBeat(s);if(i!==Xt)return;fi=a.medical,yn.push({index:yn.length,actions:s,state:a}),$a.push($g(s)),Ze.mode==="sliders"&&En===null&&(ln=no()),Bt=Yi({state:a,trace:yn}).criteria,fi.impact&&Xg()}catch(a){i===Xt&&pr(a)}finally{i===Xt&&(At=!1,ut())}}function _E(n,e){if(!Fe||At||pi)return;if(Jn&&!Ig(Jn)){Nt={kind:"info",text:Xr(Ze.id,{state:Fe.getState()}).navigation.message},ut();return}const t=Number(e);Fe.setJoint(n,t),$i[n]=t,Va.includes(n)||Va.push(n),ql=n,Ze.mode==="sliders"&&En===null&&(ln=no()),Nt=null,Fn=null,yn=[],ut()}function Wd(){Hg++;const n=Ze.blocks&&Ft.blocks(et,$t);Zl=n?.workspace??null,xi=typeof n?.source=="string"?n.source:Ze.blocks?Ze.starter:"",Ze.blocks&&(n?.mode!=="code"||En===null)&&(ln=xi),Wa="",Ze.blocks&&n?.mode!=="code"&&(vn="blocks")}function qg(){Wi(Ft.setBlocks(et,$t,{workspace:Zl,mode:vn,source:xi}))}function xE(n,e,t,i){!Ze.blocks||At||(Zl=e,xi=n,Wa=t,i||(qg(),Bt=[],Nt=null),vn==="blocks"&&(ln=xi),ut())}function bE(n){if(Ze.blocks&&!At&&["blocks","code"].includes(n)&&vn!==n){vn=n,ln=vn==="blocks"?xi:En??xi,qg(),Bt=[],Nt=null,ut();return}At||pi||!["sliders","code"].includes(n)||vn===n||to()||(vn=n,Bt=[],Nt=null,n==="sliders"&&Ze.mode==="sliders"&&Fe&&(Bt=Yi({state:Fe.getState(),trace:yn}).criteria),ut())}function yE(n){At||(ln=n,En=n,Wi(Ft.setDraft(et,$t,n)),Bt=js(),Nt=null,Fn=null,$s=null,et!=="medical"&&(yn=[]),ut())}function Ns(){const n=Yi({state:Fe.getState(),trace:yn,program:Fn,decisions:qa});if(Bt=n.criteria,Nt={kind:n.passed?"success":"error",text:n.message},n.passed&&et==="reef"){Ol[$r]=ln;const e=1-$r,t=Ol[e]===ln;Nt.text+=t?" The same program passed surveys A and B.":" Try survey "+(e?"B":"A")+" to test this code on new readings."}n.passed&&!Qn.courses[et].completed.includes($t)&&(Wi(Ft.complete(et,$t)),Qn=Ft.read())}function pr(n){if(n?.name==="AbortError")return;const e=Number.isInteger(n.line)?n.line:void 0,t=n.message||"Reset the arm and try this move again.";Nt={kind:"error",text:e?"Line "+e+" · "+t:t,line:e}}function ME(n,e){if(!to()||!Fe)return;if(n==="survey"&&et==="reef"&&zn&&!At){Kl(),$r=1-$r,Jl(),Nt={kind:"info",text:"Survey "+($r?"B":"A")+" loaded. The readings have changed. Run your program again to test it."},ut();return}if(n==="speed"&&[.5,1,2].includes(e)){Gg=e,Fe.setWorkcellSpeed(e);return}if(n==="stop"&&At){Fe.stopWorkcell();return}if(n!=="pattern"||At||!Ze.quiz||e!==""&&!Ze.quiz.options.some(i=>i.id===e))return;Js=e,Wi(Ft.setAnswer(et,$t,e));const t=Fe.getState();$s===ln&&t.suturing?.status==="complete"?Ns():Bt=$s===ln?Yi({state:t}).criteria:js(),ut()}async function SE(){if(!zn||At||pi)return;if(vn==="code"||vn==="blocks")return Zg();if(Ze.mode==="code"){Bt=[],Nt={kind:"info",text:"Switch to Python and run your commands to check this mission."},ut();return}if(et==="medical"){Ns(),ut();return}const n=++Xt;Nt=null,At=!0,ut();try{await Fe.settle(),n===Xt&&Ns()}catch(e){n===Xt&&pr(e)}finally{n===Xt&&(At=!1,ut())}}async function Zg(){if(!zn||At||pi)return;if(vn==="blocks"&&(Wa||!xi.trim())){Nt={kind:"info",text:Wa||"Tap a block to connect it under Start. Then run your blocks."},ut();return}const n=++Xt;Nt=null,Bt=[],Fn=null,et!=="medical"&&(yn=[]),qa=[];try{if(to()){At=!0,$s=null,Fe.reset(),Bt=js(),ut();const i=await Fe.runWorkcell(ln);if(n!==Xt)return;ci=i.suturing,Oi=i.openarm;const r=i.skills??Oi??ci;$s=ln,r.status==="complete"?Ns():(Bt=Yi({state:i}).criteria,r.status==="blocked"?pr({line:r.line,message:r.error}):Nt={kind:"info",text:i.skills?"Stopped. Run again to start over.":"Stopped. The tips hold their last checked positions. Run your code to start again."});return}if(Fn=Ip(ln,et),et==="medical"){At=!0,$a=[],yn=[],Fe.reset();for(const i of Fn.commands){Vi=i.line,ut();const r=await Fe.medicalBeat(i.actions);if(n!==Xt)return;if(fi=r.medical,yn.push({...i,state:r}),$a.push($g(i.actions)),fi.impact){Xg(i.line);return}}Ns();return}const e=Fn.commands.find(i=>i.rover);if(e&&et!=="mars"){pr({line:e.line,message:"Rover commands drive the Mars Relay vehicle. Here, use arm commands."});return}if(At=!0,et!=="mars"||e)Fe.reset();else{const i=Xr(Ze.id,{state:Fe.getState()}).navigation;if(!i.met){Nt={kind:"info",text:i.message};return}Fe.resetArm()}$i=Fe.getState().targets||{};let t=!1;for(const i of Fn.commands){if(Vi=i.line,i.rover){if(Yl="rover."+i.rover+"("+(i.value??"")+")",ut(),await Fe.roverCommand(i.rover,i.value),n!==Xt)return;Jn=Fe.getState().rover;continue}if(!t&&et==="mars"){const r=Xr(Ze.id,{state:Fe.getState()}).navigation;if(!r.met){pr({line:i.line,message:r.message});return}}if(t=!0,!!m0(i,qa,()=>Fe.getState().cargo?.held)){if($i[i.joint]=i.value,ut(),await Fe.command(i.joint,i.value),n!==Xt)return;yn.push({...i,state:Fe.getState()})}}if(!t&&e){const i=Xr(Ze.id,{state:Fe.getState()}).navigation;Nt={kind:"info",text:i.met?i.message+" Now use the arm to finish the science task.":i.message}}else Ns()}catch(e){n===Xt&&pr(e)}finally{n===Xt&&(Vi=null,At=!1,ut())}}function od(n){zn=!1,Xs="The robot lab could not start. "+String(n?.message||n||"The model could not start.").slice(0,180)+" Reload the model to try again."}function Jl(){const n=++ks;zn=!1,Xs="";try{Fe.setMission({...Ze.scene,robot:_i,surveyVariant:$r}),Fe.setView(Ze.scene?.view??"home"),$i=Fe.getState().targets||{},to()&&Fe.setWorkcellSpeed(Gg),Fe.whenViewReady().then(()=>{n===ks&&(zn=!0,ut())},e=>{n===ks&&(od(e),ut())})}catch(e){od(e)}}async function io(){if(!(Fe||ul)){ul=!0,Xs="",ut();try{const n=Xa(),e=_i;if(n==="skills"){const{createSkillsWorkbench:t}=await Jo(async()=>{const{createSkillsWorkbench:i}=await import("./workbench-CUFFKpOs.js");return{createSkillsWorkbench:i}},__vite__mapDeps([2,3,4]),import.meta.url);Fe=await t(Fi.viewport,dE,e)}else if(n==="guided"){const{createGuidedWorkbench:t}=await Jo(async()=>{const{createGuidedWorkbench:i}=await import("./guided-C0Y6ma9H.js").then(r=>r.g);return{createGuidedWorkbench:i}},__vite__mapDeps([5,3]),import.meta.url);Fe=t(Fi.viewport,Ep)}else{const{createSimulation:t}=await Jo(async()=>{const{createSimulation:i}=await import("./sim-Dkl2j1GS.js");return{createSimulation:i}},__vite__mapDeps([6,5,3,4]),import.meta.url);Fe=await t(Fi.viewport,void 0,Ep)}if(n!==Xa()||n==="skills"&&e!==_i){Fe.dispose(),Fe=null;return}Jl(),Ze.quiz&&(Bt=js())}catch(n){Fe?.dispose(),Fe=null,od(n),console.error("RobotScool could not open the workbench.",n)}finally{ul=!1,!Fe&&!Xs?io():ut()}}}window.addEventListener("storage",n=>{Ft.isStorageKey(n.key)&&(Qn=Ft.read(),ut())});io();Bg.hash==="#map"&&Fi.showMap();export{uh as $,tm as A,Kt as B,WE as C,eT as D,qm as E,Mm as F,go as G,JE as H,jg as I,cd as J,Ja as K,HE as L,DE as M,km as N,vi as O,Vl as P,wr as Q,Jw as R,EE as S,kE as T,Zm as U,F as V,sT as W,Xm as X,Ym as Y,Li as Z,Jo as _,Np as a,kv as a$,wn as a0,jo as a1,ym as a2,ng as a3,Hi as a4,Ka as a5,K0 as a6,Y0 as a7,nh as a8,su as a9,pn as aA,Dt as aB,_g as aC,Vm as aD,Sn as aE,vg as aF,aT as aG,IE as aH,UE as aI,NE as aJ,Qa as aK,tT as aL,YE as aM,$E as aN,Ml as aO,jE as aP,QE as aQ,zE as aR,Ju as aS,zt as aT,KE as aU,nT as aV,FE as aW,Em as aX,dr as aY,fo as aZ,hc as a_,jn as aa,co as ab,md as ac,tl as ad,ka as ae,ih as af,Vp as ag,pd as ah,au as ai,La as aj,ou as ak,Ew as al,AE as am,lT as an,CE as ao,hT as ap,PE as aq,cT as ar,RE as as,oT as at,sE as au,vd as av,Ni as aw,O_ as ax,Km as ay,YS as az,Nn as b,an as b0,fh as b1,Ii as b2,U_ as b3,Zi as b4,Et as b5,BE as b6,Am as b7,GE as b8,VE as b9,XE as bA,Tn as bB,qE as bC,Tm as ba,ZE as bb,P_ as bc,bl as bd,Wh as be,on as bf,eg as bg,Dd as bh,Od as bi,mt as bj,Zr as bk,ja as bl,Er as bm,qi as bn,st as bo,Ld as bp,Sd as bq,Xi as br,ed as bs,je as bt,JS as bu,Mn as bv,Wm as bw,Gp as bx,Ga as by,Rg as bz,OE as c,rt as d,nl as e,Un as f,Rl as g,TE as h,Ts as i,wE as j,Ig as k,rT as l,LE as m,iT as n,Me as o,Gl as p,or as q,dt as r,hp as s,bx as t,ct as u,N_ as v,A_ as w,$m as x,Lm as y,Fm as z};
