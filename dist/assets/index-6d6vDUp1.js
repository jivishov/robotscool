const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./blocks-CUxn2J5K.js","./blocks-DkPTTAR-.css","./workbench-BDpYrQUY.js","./RoundedBoxGeometry-aMvDTn9y.js","./kinematics-BPf43quG.js","./index-CTw7g8TM.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const sg="modulepreload",rg=function(i,e){return new URL(i,e).href},ld={},uc=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let a=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=a(t.map(h=>{if(h=rg(h,n),h in ld)return;ld[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!n)for(let v=o.length-1;v>=0;v--){const m=o[v];if(m.href===h&&(!d||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":sg,d||(p.as="script"),p.crossOrigin="",p.href=h,c&&p.setAttribute("nonce",c),document.head.appendChild(p),d)return new Promise((v,m)=>{p.addEventListener("load",v),p.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},lw=.0388353,Mh=[{name:"base",label:"Base turn",joint:"shoulder_pan",min:-110,max:110,home:0},{name:"shoulder",label:"Shoulder lift",joint:"shoulder_lift",min:-100,max:100,home:-66},{name:"elbow",label:"Elbow bend",joint:"elbow_flex",min:-96,max:96,home:63},{name:"wrist",label:"Wrist bend",joint:"wrist_flex",min:-95,max:95,home:32},{name:"roll",label:"Wrist roll",joint:"wrist_roll",min:-157,max:162,home:90},{name:"gripper",label:"Gripper",joint:"gripper",min:-10,max:100,home:54}];function ag(i,e){return Number.isFinite(i)&&Math.abs(i-e)<=2}const og=new Map([["move",2],["move_to",4],["anchor",1],["drive",[1,2]],["catch_shuttle",1],["draw",1],["finish",1],["transfer",2]]),Of=new Set(["with","for","in","as","if","else","while","import","from","class","def","return","True","False","None","and","assert","async","await","break","continue","del","elif","except","finally","global","is","lambda","nonlocal","not","or","pass","raise","try","yield","parallel"]),Ff=/^[a-zA-Z][a-zA-Z0-9_]*$/;class el extends Error{constructor(e,t=1){super(e),this.line=t}}function Nt(i,e){throw new el(i,e)}function lg(i,e){const t=e+1;i.length>256&&Nt("Keep each line within 256 characters.",t),i.includes("	")&&Nt("Indent with spaces so the block is unambiguous.",t);let n="",s="";for(const r of i){if(r==="#"&&!n)break;s+=r,r===n?n="":!n&&(r==='"'||r==="'")&&(n=r)}return n&&Nt("Close the quoted string on this line.",t),{code:s.trim(),indent:s.length-s.trimStart().length,line:t}}function Bf(i,e,t){const n=i.trim();if(/^"[^"\\]*"$/.test(n)||/^'[^'\\]*'$/.test(n))return{literal:n.slice(1,-1)};if(/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(n)&&Number.isFinite(Number(n)))return{literal:Number(n)};if(Ff.test(n)&&!Of.has(n)&&!t.has(n))return{variable:n};Nt("Use a quoted name, a number, or a variable defined earlier.",e)}function zf(i,e,t){if(!i.trim())return[];const n=i.split(",");return n.at(-1).trim()||n.pop(),n.length>16&&Nt("Use at most 16 values in a list.",e),n.map(s=>Bf(s,e,t))}function cd(i,e,t){return i.startsWith("[")&&i.endsWith("]")?{list:zf(i.slice(1,-1),e,t)}:Bf(i,e,t)}function hd(i,e,t){return(!Ff.test(i)||Of.has(i)||t.has(i))&&Nt("Choose a simple variable name.",e),i}function cg(i,e,t){(typeof i!="string"||i.length>8192)&&Nt("Programs may contain up to 8,192 characters.",1);const n=i.split(/\r?\n/);n.length>160&&Nt("Programs may contain up to 160 lines.",161);const s=n.map(lg).filter(o=>o.code);s.length||Nt("Write a robot command to run a program.",1);let r=0;function a(o,l){l>4&&Nt("Use at most four nested blocks.",s[r].line);const c=[];for(;r<s.length&&s[r].indent>=o;){const{code:h,line:d,indent:u}=s[r++];u!==o&&Nt("Align this line with the other commands in the block.",d);const f=/^for\s+([a-zA-Z][a-zA-Z0-9_]*)\s+in\s+(.+):$/.exec(h);if(f||/^with\s+parallel\(\s*\)\s*:$/.test(h)){const m=s[r]?.indent;m>o||Nt("Indent the commands that belong to this block.",d);const g=a(m,l+1);c.push(f?{kind:"for",name:hd(f[1],d,e),values:cd(f[2].trim(),d,e),body:g,line:d}:{kind:"parallel",body:g,line:d});continue}const p=/^([a-zA-Z_][a-zA-Z0-9_]*)\s*\((.*)\)$/.exec(h);if(p){e.has(p[1])||Nt(t,d);const m=zf(p[2],d,e),g=[e.get(p[1])].flat();g.includes(m.length)||Nt(`${p[1]} needs ${g.join(" or ")} argument(s).`,d),c.push({kind:p[1],values:m,line:d});continue}const v=/^([a-zA-Z][a-zA-Z0-9_]*)\s*=\s*(.+)$/.exec(h);if(v){c.push({kind:"assign",name:hd(v[1],d,e),value:cd(v[2].trim(),d,e),line:d});continue}Nt("Use a lab command, assignment, for loop, or with parallel() block.",d)}return c}return a(0,0)}function Hf(i){return Gf(i,og,"Use a workcell command such as move, drive, catch_shuttle, draw, finish or transfer.")}function Gf(i,e,t){const n=cg(i,e,t),s=new Map,r=[];let a=0;function o(h,d){return"literal"in h?h.literal:h.list?h.list.map(u=>o(u,d)):(s.has(h.variable)||Nt(`Define ${h.variable}, or quote it as a name.`,d),s.get(h.variable))}function l(h){return{kind:h.kind,args:h.values.map(d=>o(d,h.line)),line:h.line}}function c(h){for(const d of h){if(++a>512&&Nt("This program exceeds the 512-step evaluation budget.",d.line),d.kind==="for"){const u=o(d.values,d.line);Array.isArray(u)||Nt("A for loop needs a list of values.",d.line);for(const f of u)s.set(d.name,f),c(d.body)}else if(d.kind==="assign")s.set(d.name,o(d.value,d.line));else if(d.kind==="parallel"){(d.body.length!==2||d.body.some(f=>!["move","move_to"].includes(f.kind)))&&Nt("Inside parallel(), include one move for each arm.",d.line);const u=d.body.map(l);u[0].args[0]===u[1].args[0]&&Nt("A parallel move needs two different arms.",d.line),r.push({kind:"parallel",moves:u,line:d.line})}else r.push(l(d));r.length>160&&Nt("Use at most 160 robot actions per run.",d.line)}}return c(n),r.length||Nt("The program needs at least one robot action.",1),r}const jt={source:3600,lines:64,lineWidth:150,tokens:45,loops:12,depth:2,work:1e3,commands:64},Sh=new Map(Mh.map(i=>[i.name,i])),hg=new Set("arm rover range and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield".split(" ")),tl="[A-Za-z_][A-Za-z_0-9]*",dd=new RegExp("^("+tl+")\\s*=(?!=)\\s*(.*)$"),dg=new RegExp("^for\\s+("+tl+")\\s+in\\s+range\\s*\\((.*)\\)\\s*:$"),ug=/^if\s+arm\.holding\s*\(\s*\)\s*:$/,fg=new RegExp("^arm\\.("+tl+")\\s*\\((.*)\\)$"),pg=/^rover\.([A-Za-z_][A-Za-z_0-9]*)\s*\((.*)\)$/,mg=new RegExp("^("+tl+")\\s*\\((.*)\\)$"),Lo=new Map([["home",null],["open_gripper",null],["close_gripper",null],["turn",[-30,30]],["shoulder",[-25,35]],["elbow",[-30,45]],["wrist",[-35,35]],["wait",[1,3]]]);class gg extends Error{constructor(e,t){super(t),this.name="LearnerError",this.line=e}}function $e(i,e){throw new gg(i,e)}function fc(i,e){hg.has(i)&&$e(e,"Python already uses the name “"+i+"”. Try a name like angle.")}function Pr(i,e){const t=i.match(/[A-Za-z_][A-Za-z_0-9]*|[0-9]+|[^\s]/g)||[];t.length>jt.tokens&&$e(e,"Break this calculation into two shorter lines."),t.length||$e(e,"Give this command a number or a variable between the parentheses.");let n=0;function s(){const l=t[n++];if(l==="+"||l==="-")return{kind:"unary",operator:l,child:s()};if(l==="("){const c=a();return t[n++]!==")"&&$e(e,"Close the calculation with a right parenthesis )."),c}if(l&&/^\d+$/.test(l))return/^0\d*[1-9]/.test(l)&&$e(e,"Write whole numbers without a zero in front, like 25."),{kind:"number",value:Number(l)};if(l&&/^[A-Za-z_]/.test(l))return fc(l,e),{kind:"name",name:l};$e(e,"Use a whole number or a variable here. You can join them with +, −, or *.")}function r(){let l=s();for(;t[n]==="*";)n++,l={kind:"binary",operator:"*",left:l,right:s()};return l}function a(){let l=r();for(;t[n]==="+"||t[n]==="-";)l={kind:"binary",operator:t[n++],left:l,right:r()};return l}const o=a();return n!==t.length&&$e(e,"Try one whole number or a calculation such as angle - 10."),o}const vg=/^(left|right)\.([A-Za-z_][A-Za-z_0-9]*)\s*\((.*)\)$/,_g=/^with\s+together\s*\(\s*\)\s*:$/,ud={left:["HOME","PICKUP","EXCHANGE"],right:["HOME","EXCHANGE","OUTPUT"]};function xg(i,e){const t=i.match(vg);t||$e(e,"Choose an arm and one move, like left.move(PICKUP).");const[,n,s,r]=t,a=r.trim();return s==="move"?(ud[n].includes(a)||$e(e,"The "+n+" arm can move to "+ud[n].join(", ")+". Use a station name in capitals."),{arm:n,action:s,target:a}):(["open","close"].includes(s)||$e(e,"Choose move, open or close for the "+n+" arm."),a&&$e(e,"The gripper needs empty parentheses. Try "+n+"."+s+"()."),{arm:n,action:s})}function yg(i,e,t){const n=t==="medical";if(t==="skills"&&!i.startsWith("for ")&&!dd.test(i)){i.startsWith("arm.")&&$e(e,"Use the command name on its own in Python Skills. Try home() or shoulder(30)."),i.startsWith("while ")&&$e(e,"Use a counted loop with range() so the arm knows when to stop.");const r=i.match(mg);r||$e(e,"Use parentheses after the command name, like home() or shoulder(30).");const[,a,o]=r;return Lo.has(a)||$e(e,"Check the spelling of “"+a+"” in the command guide."),Lo.get(a)?{kind:"skill",action:a,expression:Pr(o,e),line:e}:(o.trim()&&$e(e,"Use empty parentheses for this command. Try "+a+"()."),{kind:"skill",action:a,line:e})}if(_g.test(i))return n||$e(e,"Two-arm programs run in the Bayou Shift training lab."),{kind:"pair",body:[],line:e};if(/^(?:left|right)\./.test(i))return n||$e(e,"Choose Bayou Shift to control the left and right arms."),{kind:"lab",action:xg(i,e),line:e};if(n&&(/^(?:arm|rover)\./.test(i)||i.startsWith("if "))&&$e(e,"Choose left or right in this training lab. Try left.move(PICKUP)."),n&&i.startsWith("with ")&&$e(e,"Write with together(): then indent one action for each arm."),n&&/^(?:for\s+)?(?:left|right|together|HOME|PICKUP|EXCHANGE|OUTPUT)\s*(?:=|\s+in\s+)/.test(i)&&$e(e,"That name belongs to the training lab. Try a name like turns."),ug.test(i))return{kind:"guard",sensor:"holding",body:[],line:e};i.startsWith("if ")&&$e(e,"To test both jaw contacts, write if arm.holding(): and indent the moves below.");let s=i.match(fg);if(s){if(!Sh.has(s[1])){const r=s[1].startsWith("grip")?" Try arm.gripper(65).":" Try arm.base(30) or arm.gripper(25).";$e(e,"The arm has no joint named “"+s[1]+"”."+r)}return{kind:"move",joint:s[1],expression:Pr(s[2],e),line:e}}if(s=i.match(pg),s){const[,r,a]=s;return r==="park"?(a.trim()&&$e(e,"Park uses no number. Write rover.park()."),{kind:"rover",action:r,line:e}):(["turn","drive"].includes(r)||$e(e,"Choose rover.turn(degrees), rover.drive(cm), or rover.park()."),{kind:"rover",action:r,expression:Pr(a,e),line:e})}if(i.startsWith("rover.")&&$e(e,"Write rover.drive(10), rover.turn(15), or rover.park()."),i.startsWith("for "))return s=i.match(dg),s||$e(e,"Write the loop header like for pulse in range(3): with a colon at the end."),fc(s[1],e),{kind:"loop",name:s[1],expression:Pr(s[2],e),body:[],line:e};if(s=i.match(dd),s)return fc(s[1],e),s[2]||$e(e,"Put a number or calculation after the equals sign."),{kind:"assign",name:s[1],expression:Pr(s[2],e),line:e};i.startsWith("arm.")&&$e(e,"Use a joint name and parentheses, like arm.base(30)."),$e(e,"Use an arm move, a variable, a for loop with range(), or a grip check with if arm.holding():.")}function bg(i,e){(typeof i!="string"||i.length>jt.source)&&$e(1,"Keep your program under "+jt.source+" characters.");const t=i.replace(/\r\n?/g,`
`).split(`
`);t.length>jt.lines&&$e(jt.lines+1,"Keep your program to "+jt.lines+" lines. A loop can repeat moves.");const n=[];t.forEach((a,o)=>{const l=o+1;a.length>jt.lineWidth&&$e(l,"Use a shorter line. Each arm move can have a line of its own.");const c=a.split("#",1)[0].trimEnd();c.trim()&&(c.includes("	")&&$e(l,"Use spaces for the indent. Four spaces work well inside a loop."),n.push({line:l,indent:c.length-c.trimStart().length,text:c.trimStart()}))});let s=0;function r(a,o){const l=[];for(;s<n.length&&n[s].indent>=a;){const{text:c,line:h,indent:d}=n[s++];d!==a&&$e(h,"Line up this command with the others in the same block.");const u=yg(c,h,e);if(e==="skills"&&Lo.has(u.name)&&$e(h,"“"+u.name+"” is a command. Give your variable its own name, like angle."),["loop","guard","pair"].includes(u.kind)&&(o>=jt.depth&&$e(h,"Use at most two blocks inside each other."),(!n[s]||n[s].indent<=a)&&$e(h,"Put an arm move on the next line with four spaces in front."),u.body=r(n[s].indent,o+1),u.kind==="pair"&&((u.body.length!==2||u.body.some(f=>f.kind!=="lab"))&&$e(h,"Indent exactly two actions under with together(): one for each arm."),u.body[0].action.arm===u.body[1].action.arm&&$e(u.body[1].line,"These actions use the same arm. Give one to the other arm or put them on separate beats.")),u.kind==="guard")){const f=u.body.find(p=>p.kind!=="move");f&&$e(f.line,"Put joint moves inside this grip check. Set variables and start loops above it.")}l.push(u)}return l}return r(0,0)}function Mg(i,e){const t=new Map,n=[];let s=0,r=!1,a=0,o=0,l=0;function c(m){++s>jt.work&&$e(m,"This program does too much at once. Try a smaller loop.")}const h=new Map,d=new Map,u=new Map;function f(m,g,y){return m==="+"?g+y:m==="-"?g-y:g*y}function p(m,g){c(g);let y,b=u;if(m.kind==="number")y=m.value;else{if(m.kind==="name")return t.has(m.name)||$e(g,"Give “"+m.name+"” a value before using it, like "+m.name+" = 30."),t.get(m.name);if(m.kind==="unary"){const x=p(m.child,g);if(m.operator==="+")return x;y=-x.number,b=new Map([...x.changes].map(([A,S])=>[A,-S]))}else{const x=p(m.left,g),A=p(m.right,g);y=f(m.operator,x.number,A.number),b=new Map;for(const S of new Set([...x.changes.keys(),...A.changes.keys()])){const _=x.number+(x.changes.get(S)||0),w=A.number+(A.changes.get(S)||0),P=f(m.operator,_,w)-y;P&&b.set(S,P)}}}return(!Number.isSafeInteger(y)||Math.abs(y)>1e4)&&$e(g,"Use small whole numbers between -10000 and 10000."),{number:y,changes:b}}function v(m,g,y=null){for(const b of m){if(c(b.line),b.kind==="guard"){v(b.body,g,{id:s,line:b.line,sensor:b.sensor});continue}if(b.kind==="lab"||b.kind==="pair"){const S=b.kind==="lab"?[b.action]:b.body.map(_=>_.action);l+=S.length,l>jt.commands&&$e(b.line,"Keep this lab run to "+jt.commands+" arm actions."),n.push({index:n.length,line:b.line,actions:S});continue}if(b.kind==="rover"){r&&$e(b.line,"Drive, turn and park first. Put the arm commands after the rover commands.");const S=b.expression?p(b.expression,b.line).number:null;b.action==="drive"?(Math.abs(S)>100&&$e(b.line,"Drive between −100 and 100 centimeters on one line."),a+=Math.abs(S)):b.action==="turn"&&(Math.abs(S)>180&&$e(b.line,"Turn between −180° and 180° on one line."),o+=Math.abs(S)),(a>300||o>540)&&$e(b.line,"Shorten this trip to 300 cm of driving and 540° of turning per run."),n.length>=jt.commands&&$e(b.line,"Use up to "+jt.commands+" moves in one run."),n.push({index:n.length,line:b.line,rover:b.action,value:S});continue}const{number:x,changes:A}=b.expression?p(b.expression,b.line):{changes:u};if(b.kind==="assign"){const S=b.name+"#"+s;h.set(S,x),t.set(b.name,{number:x,changes:new Map(A).set(S,1)})}else if(b.kind==="loop"){(x<0||x>jt.loops)&&$e(b.line,"Choose a repeat count from 0 to "+jt.loops+".");for(let S=0;S<x;S++){const _="@"+b.line+"#"+s+"#"+S;d.set(_,b.line),t.set(b.name,{number:S,changes:new Map([[_,1]])}),v(b.body,[...g,{line:b.line,iteration:S,count:x}])}}else{if(r=!0,b.kind==="skill"){const R=Lo.get(b.action);R&&(x<R[0]||x>R[1])&&(b.action==="wait"&&$e(b.line,"Wait for 1, 2 or 3 seconds."),$e(b.line,"Choose an angle from "+R[0]+"° to "+R[1]+"° for "+b.action+"()."))}else{const R=Sh.get(b.joint);(x<R.min||x>R.max)&&$e(b.line,"The "+b.joint+" can move from "+R.min+"° to "+R.max+"°. Try a number in that range.")}n.length>=jt.commands&&$e(b.line,"Fit this run into "+jt.commands+" moves. Try fewer repeats.");const S=[...A.keys()],_=S.filter(R=>h.has(R)),w=[...new Set(S.filter(R=>d.has(R)).map(R=>d.get(R)))],P=b.kind==="skill"?{kind:b.action}:{joint:b.joint};b.expression&&(P.value=x),n.push({index:n.length,line:b.line,...P,variables:[...new Set(_.map(R=>R.split("#")[0]))],bindings:_.map(R=>({key:R,value:h.get(R)})),loops:[...g],loopIndexes:w,guard:y})}}}return v(i,[]),!n.length&&e==="skills"&&$e(1,"Add a command to run. Try home()."),n.length||$e(1,e==="medical"?"Add a lab move to try, like left.move(PICKUP).":"Add an arm move to try, like arm.base(30)."),{commands:n}}function Vf(i,e){return e==="suturing"?{commands:Hf(i)}:Mg(bg(i,e),e)}function Sg(i,e,t){if(!i.guard)return!0;const{guard:n}=i,s=e.at(-1);if(s?.id===n.id)return s.value;const r=t()===!0;return e.push({...n,value:r}),r}function wg(i,e){if(!Sh.has(i)||!Number.isFinite(e))throw new TypeError("Unknown joint or angle.");return"arm."+i+"("+Math.round(e)+")"}const Wf={turn:0,shoulder:0,elbow:0,wrist:0,gripper:15},cw={turn:0,shoulder:-20,elbow:25,wrist:-15,gripper:0};function hw(i){return Vf(i,"skills").commands}const hi=["home()","Return all joints to their home angles."],ml=["open_gripper()","Spread the fingers to release a crate."],gl=["close_gripper()","Bring the fingers together to grip a crate."],vl=["wait(1)","Hold the current pose for one second. Try 1, 2 or 3."],_l=["turn(-20)","Face the intake at −20°. Center is 0° and storage is 20°."],Eg=["bin_angle = 20","Save the storage angle under a name."],Tg=["turn(bin_angle)","Turn to the angle stored in bin_angle."],Ag=`turn(-20)
wait(1)
turn(0)
wait(1)
turn(20)
wait(1)`,Xf=[{id:"skills-home",title:"Home pose",concept:"Function calls",brief:"Welcome to the toy factory! Your OpenArm robot is halfway through a move. Send it home before the first delivery arrives.",tutorial:"A function is a named action. The parentheses in home() tell Python to run it. This action needs nothing inside them.",objective:"Add Home under Start, then run the program.",goals:["Send the arm to its home pose."],hints:["Find Home in the block tray. Tap it to put it under Start.","Look at the Python. One Home block writes one line of code.","Run home() and watch the bent arm return to its starting pose."],blocks:["home"],starter:"",reference:[hi],success:"The arm is home. You ran your first Python function."},{id:"skills-shoulder",title:"Shoulder lift",concept:"Arguments",brief:"The packing line is warming up. Test the shoulder, the joint that raises the whole arm.",tutorial:"The number inside shoulder(15) is an argument. It tells the shoulder which angle to reach, in degrees.",objective:"Set the shoulder to 30° and leave it there.",goals:["Lift the shoulder to 30°."],hints:["Add a Shoulder block and watch which number appears in Python.","Tap the number in the block under Start to edit the angle.","Run shoulder(30). A Home block after the lift would lower it again."],blocks:["shoulder","home"],starter:"",reference:[["shoulder(15)","Set the shoulder angle between −25° and 35°."],hi],success:"The shoulder lifted to 30°. Changing one argument changed the pose."},{id:"skills-elbow",title:"Bend the elbow",concept:"Joint angles",brief:"Now test the hinge in the middle of the arm. Fold the forearm farther while the shoulder stays level.",tutorial:"Each joint has its own function. An angle is a target. Running elbow(15) twice still leaves the elbow at 15°.",objective:"Change the elbow target to 30° and keep the shoulder at 0°.",goals:["Bend the elbow to 30°.","Keep the shoulder at 0°."],hints:["Run the starter and find the joint that bends.","Edit the number in the Elbow block. Adding another copy would repeat the same target.","Try elbow(30) on its own."],blocks:["elbow","shoulder","home"],starter:"elbow(15)",blockStarter:[{kind:"elbow",value:15}],reference:[["elbow(15)","Set the elbow angle between −30° and 45°."],["shoulder(0)","Level the shoulder."],hi],success:"The elbow bent to 30° while the shoulder stayed level."},{id:"skills-gripper",title:"Gripper motion",concept:"Sequence",brief:"Check the two fingers before they handle any toys. Open them wide, then close them together.",tutorial:"Python reads one line at a time, from top to bottom. The order of the blocks sets the order of the actions.",objective:"Open the gripper and finish with it closed.",goals:["Open the gripper.","Close it after opening it."],hints:["The first block is in place. Run it to see the fingers spread.","Which action belongs below Open gripper?","Run open_gripper() and then close_gripper() on the next line."],blocks:["open_gripper","close_gripper","home"],starter:"open_gripper()",blockStarter:[{kind:"open_gripper"}],reference:[ml,gl,hi],success:"The fingers opened, then closed. Your sequence sets the order."},{id:"skills-timed",title:"Timed moves",concept:"Pauses",brief:"The line inspector needs a second to check the raised arm. Give them time to look before the arm comes down.",tutorial:"wait(1) pauses the program for one second. The arm keeps its current pose until the next line runs.",objective:"Lift to 30°, pause there for one second, then go home.",goals:["Raise the shoulder to 30°.","Wait one second while raised.","Finish at home."],hints:["Run the two blocks. When should the inspector get a closer look?","Drag Wait into the gap between Shoulder and Home.","Look for shoulder(30), wait(1) and home() on three lines in that order."],blocks:["shoulder","wait","home"],starter:`shoulder(30)
home()`,blockStarter:[{kind:"shoulder",value:30},{kind:"home"}],reference:[["shoulder(30)","Raise the arm."],vl,hi],success:"The inspector got a full second to check the lift before the arm went home."},{id:"skills-wave",title:"Repeat a wave",concept:"Repetition",brief:"Give the factory crew three waves to signal that the station is ready. Each wave needs a wrist tilt in both directions.",tutorial:"Repeat makes a loop. In Python, range(3) makes the loop run three times. Indented lines belong to the loop.",objective:"Repeat two wrist targets, 15° then −15°, three times.",goals:["Repeat wrist angles of 15° then −15°.","Run exactly three full waves."],hints:["Watch the starter. Repeating the same angle leaves the wrist in one place.","Place a second Wrist block inside Repeat, just below the first.","Set the second angle to -15. Both wrist lines should have the same indent."],blocks:["repeat","wrist","home"],starter:`for i in range(3):
    wrist(15)`,blockStarter:[{kind:"repeat",value:3,body:[{kind:"wrist",value:15}]}],reference:[["for i in range(3):","Repeat the indented lines three times."],["    wrist(15)","Tilt the wrist between −35° and 35°."],["    wrist(-15)","A minus sign tilts it the other way."],hi],success:"Three waves from two wrist commands. The loop repeated both moves."},{id:"skills-inspect",title:"Inspect the line",concept:"Editing angles",brief:"Time to type in Python. The inspection program visits the intake twice and misses storage. Repair the last turn.",tutorial:"Edit the argument in turn() directly. A negative angle faces left, zero faces center and a positive angle faces right.",objective:"Pause at −20°, 0° and 20°, in that order.",goals:["Pause at the left intake.","Pause at the center.","Pause at storage on the right."],hints:["Run the program and watch where each wait happens.","Compare the first and last turn. A single sign changes the direction.","Change the last turn to turn(20). Keep wait(1) after it."],starter:`turn(-20)
wait(1)
turn(0)
wait(1)
turn(-20)
wait(1)`,reference:[_l,["turn(0)","Use a turn angle from −30° to 30°."],vl],success:"All three stations checked. One edit sent the final turn to the other side."},{id:"skills-place",title:"Pick and place",concept:"Variables",crates:1,brief:"The first crate of toys has arrived at the left intake. Give the storage angle a name and carry the crate across.",tutorial:"A variable gives a value a name. Python reads bin_angle = 20 as “save 20 in bin_angle”. Use that name inside turn().",objective:"Grip at −20°, turn to a saved 20° angle, release and go home.",goals:["Grip the crate at −20°.","Use a variable to deliver at 20°.","Return home after delivery."],hints:["Run the starter. The fingers should be holding the crate at the intake.","The first line saves the number you need. Put bin_angle between the parentheses of turn().","Add turn(bin_angle), open_gripper() and home() on separate lines."],starter:`bin_angle = 20
turn(-20)
close_gripper()
# Carry the crate to storage.`,reference:[Eg,_l,gl,Tg,ml,hi],success:"One crate in storage. Python used the angle you saved to find the bin."},{id:"skills-relay",title:"Two-crate relay",concept:"Counted loops",crates:2,brief:"Two toy crates are waiting at the intake. Turn one delivery into a loop so the robot handles both.",tutorial:"With range(2), the loop counter i takes the values 0 and 1. Indent each repeated line by four spaces. After the loop, start at the left edge again.",objective:"Repeat the full delivery twice in one loop, then go home.",goals:["Deliver the first crate.","Use one loop for both trips.","Go home after the loop."],hints:["Run the starter. How many times does it travel from intake to storage?","Add the loop header from the guide. Indent the four lines from turn(-20) to open_gripper().","Leave home() at the left edge so it runs once after both trips."],starter:`turn(-20)
close_gripper()
turn(20)
open_gripper()
home()`,reference:[["for i in range(2):","Run the indented lines twice."],["    turn(-20)","Start each trip at the intake."],["    close_gripper()","Pick up the next crate."],["    turn(20)","Carry it to storage."],["    open_gripper()","Release the crate."],hi],success:"Both crates arrived. One loop handled two trips before the arm went home."},{id:"skills-factory",title:"Mini factory",concept:"Debugging",crates:1,brief:"The last crate holds a fragile toy. Two mistakes slipped into the delivery code. Check the whole line, then let the crate settle at storage before opening the fingers.",tutorial:"Debugging means finding and fixing mistakes. A program can run and still do the wrong thing. Check where the arm is and what it holds at each pause.",objective:"Inspect all three stops, deliver gently at 20° and finish home.",goals:["Inspect left, center and right.","Pick up at −20° and pause at 20° before release.","Deliver the crate and go home."],hints:["Watch the three inspection stops. Then follow the two turns in the delivery.","The first delivery turn finds the crate. Change the second turn to reach storage on the right.","After close_gripper(), use turn(20), wait(1), open_gripper() and home() in that order."],starter:Ag+`

# Deliver the fragile toy.
turn(-20)
close_gripper()
turn(-20)
open_gripper()
wait(1)
home()`,reference:[_l,vl,gl,["turn(20)","Face storage with the crate."],ml,hi],success:"Inspection complete. You fixed the destination and gave the fragile crate time to settle before release."}].map(({crates:i=0,...e},t)=>({...e,mode:"python",scene:{setting:"skills",chapter:t+1,crates:i}})),Rg={id:"skills",title:"Python Skills",summary:"Start with blocks, read the Python they write and program an OpenArm to deliver toy crates.",intro:"It’s your first shift at the toy factory. Get the robot ready, inspect the line and carry crates from intake to storage. Start with blocks and switch to typing Python.",endingTitle:"Ready for the next shift",ending:"You started with home() and finished with a factory routine. You can now give the arm a target, repeat deliveries and fix mistakes in Python.",missions:Xf};function fd(i,e,t){return i.length===e*t&&i[0].loops.some(n=>n.count===e&&i.every((s,r)=>s.loops.some(a=>a.line===n.line&&a.iteration===Math.floor(r/t))))}function pd(i){const e=[-20,0,20];let t=0;for(const n of i)if(n.kind==="wait"&&n.pose.turn===e[t]&&t++,t===e.length)break;return t}function Cg(i){const e=[];let t,n;for(const[s,r]of i.entries()){const a=i[s-1]?.cargo;r.kind==="turn"&&(t=r,n&&i[s-1].pose.turn!==r.pose.turn&&(n.destination=r)),r.kind==="close_gripper"&&r.cargo?.held&&!a?.held&&(n={intake:t,pickup:r,start:s},e.push(n)),n&&(r.kind==="open_gripper"&&r.cargo?.delivered>a?.delivered?(n.release=r,n=null):n.pause=r.kind==="wait"&&r.pose.turn===20&&r.cargo?.held)}return e}function Pg(i,{trace:e,pose:t,cargo:n}){const s=e.at(-1)?.kind==="home"&&Object.entries(Wf).every(([h,d])=>t[h]===d),r=(h,d)=>e.findIndex(u=>u.kind===h&&u.pose[h]===d);switch(i){case"skills-home":return[[s,"Finish with home() to reset every joint."]];case"skills-shoulder":return[[r("shoulder",30)>=0&&t.shoulder===30,"Set the shoulder to 30° and leave the arm raised."]];case"skills-elbow":return[[r("elbow",30)>=0&&t.elbow===30,"Change the elbow target to 30°."],[e.every(h=>h.pose.shoulder===0),"Use the elbow alone. Remove the shoulder move."]];case"skills-gripper":{const h=e.findIndex(d=>d.kind==="open_gripper"&&d.pose.gripper===30);return[[h>=0,"Start by opening the fingers wide."],[h>=0&&e.slice(h+1).some(d=>d.kind==="close_gripper")&&t.gripper===0,"Close the gripper on the line below open_gripper()."]]}case"skills-timed":{const h=r("shoulder",30),d=e.some((u,f)=>f>h&&u.kind==="wait"&&u.value===1&&u.pose.shoulder===30);return[[h>=0,"Raise the shoulder to 30° before the pause."],[d,"Wait for 1 second between the lift and the return home."],[s,"Go home at the end so the arm comes back down."]]}case"skills-wave":{const h=e.filter(u=>u.kind==="wrist");return[[h[0]?.pose.wrist===15&&h[1]?.pose.wrist===-15&&h[0].loops.some(u=>h[1].loops.some(f=>u.line===f.line&&u.iteration===f.iteration)),"Put Wrist 15 and Wrist -15 inside the same Repeat block."],[fd(h,3,2)&&h.every((u,f)=>u.pose.wrist===(f%2?-15:15)),"Set Repeat to 3 with exactly two wrist moves inside."]]}case"skills-inspect":{const h=pd(e);return[[h>=1,"Use turn(-20) and pause at the left intake."],[h>=2,"After the left pause, turn to 0° and wait."],[h===3,"After the center pause, turn to positive 20° and wait."]]}}const a=n?Cg(e):[],[o,l]=a,c=n&&!n.held&&!n.misplaced&&n.remaining===0;if(i==="skills-place")return[[o,"Face the intake at −20° before you call close_gripper()."],[o?.release&&o.destination?.bindings.some(h=>h.value===20),"Save 20 in a variable, turn using its name while holding the crate, then open the gripper."],[c&&n.delivered===1&&s,"After releasing the crate at storage, add home()."]];if(i==="skills-relay"){const h=l?.release&&fd(a.flatMap(d=>[d.intake,d.pickup,d.destination,d.release]),2,4);return[[o?.release,"Close the fingers at −20°, then open them at 20°."],[h&&c&&n.delivered===2,"Use range(2) and indent both turns and both gripper commands."],[s&&!e.at(-1).loops.length,"Place home() at the left edge below the loop."]]}return[[pd(e.slice(0,o?.start))===3,"Pause at −20°, 0° and 20° before picking up the crate."],[o?.pause,"Grip at −20°. At storage, wait while the fingers still hold the toy."],[o?.release&&c&&n.delivered===1&&s,"Open at 20° and finish with home()."]]}function Lg(i,{state:e}={}){const t=Xf.find(c=>c.id===i);if(!t)throw new RangeError("Unknown skills mission: "+i);const n=e?.skills,s=n?.trace?.length?Pg(i,n):[],r=t.goals.map((c,h)=>({label:c,met:!!s[h]?.[0]})),a=r.findIndex(c=>!c.met),o=n?.status==="complete"&&!n.cargo?.misplaced&&a===-1;let l=t.objective;return o?l=t.success:n?.status==="blocked"?l=n.error:n?.status==="stopped"?l="Stopped. Run from the start to check the whole routine.":n?.cargo?.misplaced?l="The crate missed storage. Keep the gripper closed until the arm faces 20°.":s[a]&&(l=s[a][1]),{passed:o,criteria:r,message:l}}const Ig={bench:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',map:'<circle cx="5" cy="6" r="2.4"/><circle cx="19" cy="18" r="2.4"/><path d="M8 6h6a4 4 0 0 1 0 8h-3a2 2 0 0 0 0 4h5"/>',guide:'<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1Zm9 1v14"/>',flag:'<path d="M5 21V4c4-3 8 3 14 0v10c-6 3-10-3-14 0"/>',sliders:'<path d="M3 7h6m4 0h8M3 17h11m4 0h3"/><circle cx="11" cy="7" r="2.2"/><circle cx="16" cy="17" r="2.2"/>',code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-15-4 20"/>',orbit:'<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="11" ry="5" transform="rotate(-30 12 12)"/>',cube:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5v10m0-10L3 7"/>',focus:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/><circle cx="12" cy="12" r="3.2"/>',expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',minimize:'<path d="M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6"/>',top:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 13 4-4 4 4"/>',rover:'<path d="M3 15h18l-2-6h-7l-2 3H4ZM15 9V5l4-2"/><circle cx="6" cy="17" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',arm:'<path d="M2 20h10m-7-1 2-6 8-6 3 3m0 0 3-1m-3 1 1 3"/><circle cx="7" cy="13" r="2.3"/><circle cx="15" cy="7" r="2"/>',forward:'<path d="M12 20V4m-6 6 6-6 6 6"/>',reverse:'<path d="M12 4v16m-6-6 6 6 6-6"/>',steerLeft:'<path d="M18 20v-6a6 6 0 0 0-6-6H4m5-5L4 8l5 5"/>',steerRight:'<path d="M6 20v-6a6 6 0 0 1 6-6h8m-5-5 5 5-5 5"/>',park:'<path d="m8 2-6 6v8l6 6h8l6-6V8l-6-6Z"/><path d="M10 17V7h3a3 3 0 1 1 0 6h-3"/>',bulb:'<path d="M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9Zm1 4h4"/>',check:'<path d="m5 12 4 4L19 6"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',chevron:'<path d="m9 5 7 7-7 7"/>',reset:'<path d="M3 5v5h5M4 10a8 8 0 1 1 0 5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',run:'<path d="m7 4 13 8-13 8Z" fill="currentColor" stroke="none"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',save:'<path d="M4 4h13l3 3v13H4Z"/><path d="M8 4v6h8V4m-9 16v-6h10v6"/>',prompt:'<path d="m4 6 6 6-6 6m9 0h7"/>',minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14m-7-7v14"/>',undo:'<path d="M8 4 3 9l5 5m-4-5h9a7 7 0 0 1 0 14"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.5"/>',alert:'<path d="m12 3 10 17H2Z"/><path d="M12 9v5m0 3v.2"/>'};function je(i,e=18){return'<svg aria-hidden="true" focusable="false" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(Ig[i]||"")+"</svg>"}const Ng=`<div class="skill-dock" data-skill-dock hidden>
  <div class="skill-example" data-skill-example>
    <h3>${je("code",18)}<span data-code-label>Python</span></h3>
    <div class="skill-lines" data-generated-python aria-label="Python from your blocks"></div>
  </div>
  <div class="skill-tip">
    <h3>${je("bulb",17)}<span data-skill-topic></span></h3>
    <p data-skill-tutorial></p>
  </div>
</div>`,kg=`<div data-block-host hidden></div>
  <div data-block-notice role="status" hidden></div>
  <p data-draft-note hidden>Your Python edits are saved separately from your blocks.</p>`;function Dg(i,e,t){const n=S=>i.querySelector(S),s=n("[data-block-host]"),r=n("[data-block-notice]"),a=n("[data-skill-dock]"),o=n("[data-skill-example]"),l=n("[data-generated-python]"),c=n("[data-skill-tutorial]"),h=matchMedia("(max-width: 680px)");let d,u,f=!1,p=!1,v,m,g=!1;function y(){h.matches?s.after(o):a.prepend(o)}h.addEventListener("change",y),y();async function b(S,_){const w=u;f=!0,g=!1,r.hidden=!1,r.textContent="Opening blocks…";try{const{mountBlocks:P}=await uc(async()=>{const{mountBlocks:N}=await import("./blocks-CUxn2J5K.js");return{mountBlocks:N}},__vite__mapDeps([0,1]),import.meta.url);if(u!==w)return;let R=!0;d=P(s,(N,z,W="")=>{w===u&&e.onBlocks(N,z,W,R)}),d.configure(_,S.blocks),R=!1,p=m.busy,d.setDisabled(p),d.resize()}catch(P){if(u!==w)return;g=!0,console.error("Could not load the block editor.",P)}finally{u===w&&(f=!1,x())}}function x(){const S=g?"Blocks could not open. Choose Python to continue, or reload to retry.":f?"Opening blocks…":m.blockError;r.hidden=!S||m.mode!=="blocks",r.textContent=S||""}function A(S,_){const w=S.busy&&!m?.busy;m=S;const P=S.seriesId==="skills",R=P&&S.mode==="blocks";if(i.toggleAttribute("data-block-mode",R),a.hidden=!P,s.hidden=!R,o.hidden=!R,n(".editor-wrap").hidden=R,n("[data-mode=blocks]").hidden=!_.blocks,n("[data-draft-note]").hidden=!_.blocks||R||!S.hasDraft||S.blockSource===S.code,n("[data-mode=sliders]").hidden=P,P&&(n(".segmented").hidden=!_.blocks),u!==S.blockRevision&&(u=S.blockRevision,d?.dispose(),d=null,s.replaceChildren(),f=g=p=!1,v=null),x(),!P)return;w&&matchMedia("(max-width: 960px)").matches&&n(".stage").getBoundingClientRect().top<0&&n(".stage").scrollIntoView({block:"start",behavior:"instant"}),n("[data-skill-topic]").textContent=_.concept,c.textContent=_.tutorial;const N=S.skills?.cargo,z=n("[data-skill-readout]"),W=S.skills?.pose;if(N)z.textContent=N.misplaced?"Crate off target":N.held?"Holding crate":"Delivered  "+N.delivered+" / "+_.scene.crates;else if(W){const I=["turn","shoulder","elbow","gripper","shoulder","wrist","turn"][S.missionIndex],V=W[I];if(S.missionIndex===0){const Z=Object.entries(Wf).every(([X,pe])=>W[X]===pe);z.textContent=Z?"Home pose":S.skills.trace.length?"Away from home":"Starting pose"}else I==="gripper"?z.textContent=V===0?"Gripper closed":V===30?"Gripper open":"Gripper half open":z.textContent=I[0].toUpperCase()+I.slice(1)+"  "+V+"°"}else z.textContent="";if(R){!d&&!f&&!g&&b(S,_),d&&!f&&p!==S.busy&&(p=S.busy,d.setDisabled(p));const I=S.blockSource||(S.missionIndex===0?"# Tap Home to see its Python":"# Add a block to see its Python"),V=I+"/"+S.activeLine;if(V!==v){v=V,l.innerHTML=t(I);const Z=l.children[S.activeLine-1];Z?(Z.dataset.current="true",l.scrollTop=Math.max(0,Z.offsetTop-l.offsetTop-l.clientHeight/2)):l.scrollTop=0}}}return{update:A,resize(){s.hidden||d?.resize()}}}const Wi="#5cb7aa",bs="#ec916e",jn="#fff6d8",Ug="#253e48",er='<path d="m-8-4 8-4 8 4-8 5Z" fill="#ffdf81"/><path d="m-8-4 8 5v9l-8-5Z" fill="#e4a845"/><path d="m0 1 8-5v9l-8 5Z" fill="#c8873e"/>';function sr(i){return`<path d="M-3 2h24l-2-6H0Z" fill="${jn}"/><path d="m5-3 2-14-4-12 5-4 9 16-2 14Z" fill="${i}"/>
    <path d="m6-31 15-9 6 3-17 12Z" fill="${i}"/><path d="m21-40 7 3 6 5-3 3-6-5-4 1Z" fill="${jn}"/>
    <path d="m31-33 5 2-1 4m-6-4 2 4 3 1" fill="none"/><circle cx="8" cy="-29" r="3.5" fill="${jn}"/><circle cx="11" cy="-15" r="3" fill="${jn}"/>`}const md='<path d="M20 66h54" fill="none" stroke="#668b83" stroke-dasharray="2 4" stroke-width="2"/>',Og={"med-left":{shape:"pennant",color:"#b4dbba",art:`<g transform="translate(23 63)">${sr(Wi)}</g><g transform="translate(65 52) scale(.73)">${er}</g>${md}`},"med-right":{shape:"shield",color:"#f2c3a7",art:`<g transform="translate(73 63) scale(-1 1)">${sr(bs)}</g><path d="m20 51 7 4 9-4v7l-9 5-7-4Z" fill="${jn}"/>${md}`},"med-together":{shape:"orbit",color:"#a9d5c8",art:`<circle cx="47" cy="41" r="15" fill="${jn}"/><path d="M47 31v10l7 4M42 20h10" fill="none" stroke-width="3"/><g transform="translate(18 65) scale(.53)">${sr(Wi)}</g><g transform="translate(76 65) scale(-.53 .53)">${sr(bs)}</g>`},"med-cradle":{shape:"octagon",color:"#c0d4b1",art:`<path d="m21 49 26-13 26 13-26 14Z" fill="${jn}"/><path d="m21 49 26 14 26-14v7L47 71 21 57Z" fill="${Wi}"/><g transform="translate(47 38) scale(1.3)">${er}</g><path d="M26 33v9m-4-4 4 4 4-4m35-10v9m-4-4 4 4 4-4" fill="none"/>`},"med-relay":{shape:"seal",color:"#f0c78e",art:`<path d="m18 35 11 2 11 11-4 5-9-7-9 1Z" fill="${Wi}"/><path d="m76 42-9-1-14 11 4 6 10-7 9 1Z" fill="${bs}"/><g transform="translate(47 40)">${er}</g><path d="M25 57q15 17 38 4l-6-2m6 2-1 6" fill="none"/>`},"med-clearance":{shape:"shield",color:"#accecb",art:`<path d="m20 58 13-22 7 4-11 24Z" fill="${Wi}"/><path d="m74 58-13-22-7 4 11 24Z" fill="${bs}"/><path d="M34 28h26m-21-5-5 5 5 5m16-10 5 5-5 5" fill="none"/><path d="m39 56 6 5 10-13" fill="none" stroke="${Ug}" stroke-width="4"/>`},"med-dispatch":{shape:"octagon",color:"#b9d8b5",art:`<path d="m17 51 21-10 22 10-22 12Z" fill="${jn}"/><path d="m17 51 21 12 22-12v7L38 70 17 59Z" fill="${Wi}"/><g transform="translate(38 42)">${er}</g><path d="M60 48V22l14 4-4 5 4 5-14-4" fill="${bs}"/>`},"med-finale":{shape:"pennant",color:"#efca8a",art:`<path d="M26 30h40v28H26Z" fill="${jn}"/><path d="m22 30 24-12 25 12Z" fill="${Wi}"/><path d="M22 57h48v6H22Z" fill="${bs}"/><path d="M29 64v4m34-4v4" fill="none"/><g transform="translate(46 44) scale(.76)">${er}</g><path d="m17 32 2-5m52-9 3-4m0 8 5-1" fill="none"/>`}};function Fg(i=!1){return`<svg class="medical-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="380" height="150" fill="#b4d9d2"/><path d="M0 75V57h14V39h16v21h11V45h11v-8h9v22h14v-9h13v12h11V30l8-7 10 8v23h8V38h18v20h18v-9h13v15h22V42h17v11h14V32h13v24h17v-9h15v14h28V41h12v11h20v-8h14v18h37v18Z" fill="#80b3ab"/>
    <path d="M0 75q51-21 100-10t98 6q76-23 182-4v26H0Z" fill="#67a395"/><path d="M0 86q70-19 144-8t139-5q42-8 97-3" fill="none" stroke="#d1dfbe" stroke-width="4"/>
    <path d="M0 0h380v7H0Zm51 0h6v80h-6Zm269 0h6v84h-6Z" fill="#568c84"/><path d="M0 93q186-22 380 0v57H0Z" fill="#315d60"/>
    <path d="m38 101 142-23 162 22-123 38Z" fill="#f2e7ce" stroke="#294d52" stroke-width="3"/><path d="m38 101 181 37 123-38v9l-123 37-181-37Z" fill="#a8c3ad" stroke="#294d52" stroke-width="2"/>
    <path d="m98 102 31 5m24 4 22 4m20-3 24-6m20-5 20-5" fill="none" stroke="#a9ae92" stroke-width="2.5" stroke-dasharray="4 3"/>
    <g stroke="#27484e" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">
      <g transform="translate(83 99) scale(1.28)">${sr(Wi)}</g><g transform="translate(287 96) scale(-1.22 1.22)">${sr(bs)}</g>
      <path d="m162 104 18-5 21 4-18 6Z" fill="${jn}"/><g transform="translate(${i?"247 99":"183 101"}) scale(.68)">${er}</g>
      <path d="m226 100 16-4 21 3-15 6Z" fill="none" stroke="#b99a69" stroke-width="1.5"/>
    </g></svg>`}const an="#fff3d3",Xi="#ef936b",xl="#c76651",vi="#533a55",Lr="#a1c5c5",$f=`<path d="M32 56l-6 8m36-8 6 8m-21-4v10" stroke-width="4"/>
  <path d="M32 51H20v-8m42 8h12v-8" stroke-width="3.5"/>
  <path d="M28 42v12c0 10 38 10 38 0V42Z" fill="#f5b859"/>
  <path d="M34 48v9m8-8v10m10-10v10m8-11v9" stroke="#ac6934" stroke-width="1.8"/>
  <ellipse cx="47" cy="42" rx="19" ry="7" fill="${an}"/>
  <ellipse cx="47" cy="42" rx="10" ry="3.5" fill="${vi}"/>
  <g fill="${Xi}"><rect x="17" y="39" width="6" height="9" rx="2"/><rect x="71" y="39" width="6" height="9" rx="2"/></g>`,Bg={"mars-carrier":{shape:"orbit",color:"#efa17f",art:`<circle cx="63" cy="24" r="5" fill="#ffdb8b"/>
      <path d="m18 58 12-10 10 6 11-12 22 13" fill="none" stroke="#a75f57" stroke-width="2"/>
      <path d="m43 34-9 31h25l-9-31Z" fill="${an}"/><path d="m40 44 12 10-15 6 18 1" fill="none"/>
      <path d="M47 24v11" stroke-width="4"/><circle cx="47" cy="22" r="4" fill="${Lr}"/>
      <path d="M38 18q-4 6 1 12m-7-17q-8 11 1 21m22-16q4 6-1 12" fill="none" stroke="${vi}" stroke-width="3"/>`},"mars-horizon":{shape:"octagon",color:"#b7cbdc",art:`<path d="m17 51 15-10 11 8 13-7 17 7" fill="none" stroke="#798c9f"/>
      <path d="m28 29 11-3 12-7 7 4 10 1 4 26-44 7-5-21Z" fill="${an}"/>
      <path d="m27 36 39-7 3 18-39 7Z" fill="${vi}"/><circle cx="47" cy="40" r="10" fill="#ffd087"/>
      <circle cx="47" cy="40" r="6" fill="#7599b7"/><path d="m42 60 9-1 3 7-17 1Z" fill="${Xi}"/>
      <path d="M20 63h12m25 0h17" fill="none" stroke-dasharray="2 3"/>`},"mars-seal":{shape:"shield",color:"#efc583",art:`<path d="m31 38 12-10 13 4 7 15-8 13-16 2-11-11Z" fill="${xl}"/>
      <path d="m34 47 9-6 9 9-6 6" fill="none" stroke="#f6bc94"/><path d="M20 24h54v8H24v21l-6-5Z" fill="${an}"/>
      <path d="M56 30h12v13h-5v14l-6-3V41h-2Z" fill="${Lr}"/>
      <path d="M28 25v4m8-4v5m8-5v4m8-4v5m8-5v4" fill="none" stroke-width="1.7"/>
      <path d="M32 65h26m-21-3-5 3 5 3m16-6 5 3-5 3" fill="none" stroke-width="2"/>`},"mars-fan":{shape:"seal",color:"#d9bdd1",art:`<path d="m17 53 11-14 11 7 10-22 10 14 10-4 8 17-28 14Z" fill="${Xi}"/>
      <path d="m31 46 12 9m5-26 4 14 8 5" fill="none" stroke="#a46160" stroke-width="2"/>
      <path d="m47 64-19-15m19 15-2-25m2 25 18-18" fill="none" stroke="${an}" stroke-width="3"/>
      <g fill="#654a68"><circle cx="28" cy="49" r="2.7"/><circle cx="45" cy="39" r="2.7"/><circle cx="65" cy="46" r="2.7"/></g>
      <circle cx="47" cy="64" r="4" fill="${an}"/><circle cx="30" cy="24" r="4" fill="#ffda86"/>`},"mars-clearance":{shape:"pennant",color:"#e5ad8e",art:`<path d="m16 60 17-15 9 4 11-25 21 36Z" fill="${xl}"/>
      <path d="m53 24 7 31-9-7-9 1Z" fill="#f2b98f"/><path d="M22 43q18-32 43-17" fill="none" stroke="${an}" stroke-width="4" stroke-dasharray="4 4"/>
      <path d="m62 20 7 9-11-1" fill="${an}"/><path d="M25 64h42" stroke="${vi}"/>
      <circle cx="23" cy="43" r="3.5" fill="${Lr}"/>`},"mars-lift":{shape:"orbit",color:"#aad0c5",art:`<path d="M20 59q10-8 20-4l14-4 18 6" fill="none" stroke="#729b91"/>
      <path d="M32 27h23l4 8v19l-5 7H33l-6-7V35Z" fill="${an}"/>
      <path d="M28 38h30v13H28Z" fill="${Xi}"/><path d="M30 54h25m-19-30v-6h12v6" fill="none"/>
      <path d="M67 53V32m-6 7 6-7 6 7" fill="none" stroke="${vi}" stroke-width="3.5"/>
      <path d="M22 65h46" stroke-dasharray="3 4" stroke-width="2"/>`},"mars-interlock":{shape:"octagon",color:"#cbb8db",art:`<path d="M21 22h11v12l-5 7 11 12-6 5-14-15 5-11Z" fill="${Xi}"/>
      <path d="M71 22H60v12l5 7-11 12 6 5 14-15-5-11Z" fill="${Xi}"/>
      <path d="m34 37 11-7 13 8v16l-13 7-11-8Z" fill="${an}"/>
      <path d="m38 44 6 5 9-11" fill="none" stroke="#367762" stroke-width="3.7"/>
      <path d="M32 65h29" fill="none" stroke-dasharray="2 4"/>`},"mars-return":{shape:"shield",color:"#edb979",art:`<path d="m21 47 24-12 24 9-3 13-22 7-20-7Z" fill="${Lr}"/>
      <path d="m24 47 20 7 23-9m-23 9v9" fill="none"/><path d="M53 37V25l9-3" fill="none" stroke-width="4"/>
      <rect x="54" y="18" width="13" height="9" rx="2" fill="${an}"/><circle cx="63" cy="22" r="1.8" fill="${vi}"/>
      <path d="m27 37 12-5 9 4-12 6Z" fill="${an}"/><path d="m27 37 9 5 12-6v8l-12 5-9-4Z" fill="${Xi}"/>
      <g fill="${vi}" stroke="${an}" stroke-width="2"><circle cx="27" cy="58" r="5"/><circle cx="41" cy="63" r="5"/><circle cx="59" cy="59" r="5"/></g>
      <path d="m20 28 11-4m-9 9 8-3" fill="none" stroke-width="2"/>`},"mars-openarm-sample":{shape:"seal",color:"#e7af95",art:`<ellipse cx="44" cy="66" rx="23" ry="4" fill="#bd7c70" stroke="none"/>
      <path d="M25 42v18c0 9 36 9 36 0V42Z" fill="${an}"/>
      <path d="M25 46v8c0 8 36 8 36 0v-8" fill="${Xi}"/>
      <ellipse cx="43" cy="42" rx="18" ry="6" fill="${vi}" stroke="${an}" stroke-width="3"/>
      <path d="m36 30 4-9 10-2 6 8-5 9-10-1Z" fill="${xl}"/>
      <path d="m40 23 4 4 7-2" stroke="#ffd094" stroke-width="1.8"/>
      <path d="m65 19-8 6 3 7 7-3 4 5-10 6-6-6" fill="${Lr}"/>
      <path d="M24 49h-5v9h7" stroke-width="3.3"/><path d="M69 46v12m-5-5 5 5 5-5" stroke-width="2.6"/>`},"mars-openarm-sensor":{shape:"pennant",color:"#a5cecf",art:`<path d="M20 29h11l4-5 5 10 7-17 6 16 5-8 4 4h12" stroke="${vi}" stroke-width="3.1"/>`+$f}};function zg(i=!1){return`<svg class="relay-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    <rect width="380" height="150" fill="#44314c"/>
    <path d="M-40 80Q96-20 400 28M-10 88Q160-10 407 40" fill="none" stroke="#aa8493" stroke-width=".9" opacity=".6"/>
    <g fill="#f4d7b2"><circle cx="40" cy="28" r="1.3"/><circle cx="137" cy="16" r="1.4"/><circle cx="194" cy="29" r="1.6"/><circle cx="335" cy="20" r="1.5"/><path d="m103 15 1.4 4 4 1.4-4 1.3-1.4 4-1.4-4-4-1.3 4-1.4Z"/></g>
    <circle cx="260" cy="60" r="33" fill="#ffd592"/><path d="M0 94 48 78l32 4 30-21 33 11 25-6 40 20 27-8 36 5 31-23 23 7 55-9v92H0Z" fill="#b57778"/>
    <path d="m0 100 36-12 44 5 31-24 11 8-15 13 40-11 31 15 48-4 30 10 36-13 40 3 48-17v77H0Z" fill="#d98d74"/>
    <path d="M0 128q79-41 151-18t144-5q41-14 85-7v52H0Z" fill="#efab7c"/>
    <path d="M0 140q66-33 123-20m29 13q34 10 57 6m68-21 24-6" stroke="#bc7c65" stroke-width="2" fill="none"/>
    <path d="M0 150q57-29 106-24t94 19" fill="#c77e65"/>
    ${i?`<g transform="translate(171 64)" stroke="#362d3e" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="47" cy="65" rx="28" ry="9" fill="#b77263" stroke="${an}"/>
      ${$f}
      <circle cx="47" cy="42" r="2.5" fill="#a5ee99" stroke="none"/>
    </g>`:""}
    <g transform="translate(257 82)" stroke="#362d3e" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="m19 35-19 8m34-5-13 6" stroke="#9e6b61" opacity=".8"/>
      <path d="m14 22 25-11 26 8-24 13Z" fill="#fff0d0"/><path d="m14 22 27 10 24-13-4 13-20 10-25-9Z" fill="#82a5a2"/>
      <path d="m48 15-1-17 9-2" fill="none" stroke-width="4"/><rect x="48" y="-9" width="15" height="9" rx="2" fill="#f3dfb6"/><circle cx="58" cy="-5" r="2" fill="#48556a"/>
      <path d="m24 18-9-8 5-7 10 4" fill="none"/><path d="m13 8 10-6-2 8Z" fill="#e3c6b3"/>
      ${i?'<path d="m30 11 8-4 9 3v9l-9 5-8-4Z" fill="#e48c61"/>':""}
      <g fill="#42394a" stroke="#eadac2"><circle cx="21" cy="34" r="5"/><circle cx="38" cy="40" r="5"/><circle cx="56" cy="33" r="5"/></g>
    </g>
  </svg>`}const nl="#2d3149",Ls="#fff3d8",qf="#dbe3de",zn="#49366f",wh="#ed9269",Eh="#64beb4",Zf="#e1a394",Hg="#36535b",na=i=>`<path d="M0 4 11 2l8-9-4-5-10 9-7-1Z" fill="${i}"/><path d="m15-12 4-3 5 1 2-4 3 2-2 6-6 1-2 3Z" fill="${Ls}"/><circle cx="9" cy="-1" r="2.1" fill="${nl}" stroke="none"/>`,pc=`<rect x="21" y="19" width="51" height="50" rx="7" fill="${Hg}"/><rect x="25" y="23" width="43" height="42" rx="4" fill="${Zf}"/><path d="M46 25q-1 11 0 19t0 19" stroke="#945d59" stroke-width="2"/>`,Gg=[30,44,58].map(i=>[34,59].map(e=>`<ellipse cx="${e}" cy="${i}" rx="2.7" ry="2.2" fill="${nl}" stroke="${Ls}" stroke-width="1.1"/>`).join("")).join(""),Vg={separate:"M34 30Q46 34 59 30 M34 44Q46 48 59 44 M34 58Q46 62 59 58",continuous:"M34 30Q46 34 59 30Q47 34 34 44Q46 48 59 44Q45 50 34 58Q46 62 59 58",crossed:"M34 30Q45 40 59 44M34 44Q48 39 59 30",shifted:"M34 44Q46 55 59 58M34 58Q46 52 59 44"};function Ra(i){return pc+Gg+`<path d="${Vg[i]}" stroke="${zn}" stroke-width="2.9" fill="none"/>`}const gd=`<g transform="translate(18 54)">${na(wh)}</g><g transform="translate(75 54) scale(-1 1)">${na(Eh)}</g>`,vd=`<path d="M36 41c2 10 16 13 23 1-8 8-19 6-20-2Z" fill="${qf}" stroke="${nl}" stroke-width="1.2"/><path d="M37 41c-7-5-9 3-15 3" fill="none" stroke="${zn}" stroke-width="1.7"/>`,Yf=`<path d="m58 44 8-5m-8 5 8 5" stroke="${zn}" stroke-width="3"/><circle cx="58" cy="44" r="3.5" fill="${Ls}" stroke="${zn}"/>`,Kf=`<path d="M34 32h24M34 56h24" stroke="${zn}" stroke-width="1.8" stroke-dasharray="2 4"/>
  <path d="M34 32q-5 12 0 24M58 32v24" stroke="${zn}" stroke-width="3.5"/>
  <g stroke="${zn}" fill="${Ls}" stroke-width="1.8"><circle cx="34" cy="32" r="2.8"/><circle cx="58" cy="32" r="2.8"/><circle cx="34" cy="56" r="2.8"/><circle cx="58" cy="56" r="2.8"/></g>`+Yf,Wg={orient:{shape:"shield",color:"#c2b7e2",art:gd+vd},parallel:{shape:"octagon",color:"#a9d8ca",art:`<g transform="translate(19 49)">${na(wh)}</g><g transform="translate(40 59)">${na(Eh)}</g><path d="m23 31 12-10m-5 0h6l-1 6m18 5 10-9m-5 0h6l-1 6" fill="none"/>`},exchange:{shape:"pennant",color:"#efc28e",art:gd+vd+'<path d="M34 27q13-9 26 0m-5 1 6-1-2-5" fill="none"/>'},separate:{shape:"seal",color:"#a2d3d0",art:Ra("separate")},continuous:{shape:"pennant",color:"#f3c58b",art:Ra("continuous")},debug:{shape:"octagon",color:"#d3b9dc",art:Ra("crossed")},challenge:{shape:"shield",color:"#f0ce83",art:Ra("shifted")},"suturing-openarm-interrupted":{shape:"octagon",color:"#b7d5e3",art:pc+`<path d="M34 44h24" stroke="${zn}" stroke-width="3.6"/>
      <circle cx="34" cy="44" r="2.8" fill="${Ls}" stroke="${zn}"/>
      <path d="M31 32h11m-4-4 4 4-4 4m24 20H51m4 4-4-4 4-4" stroke="${Ls}"/>`+Yf},"suturing-openarm-mattress":{shape:"seal",color:"#e7be95",art:pc+Kf}};function Xg(i=!1){return`<svg class="suturing-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="380" height="150" fill="#514561"/>
    <path d="m0 47 380-29M0 83l380-29M0 119l380-29M52 150l328-25M60 0 33 150M141 0l-26 150M222 0l-26 150M303 0l-26 150" fill="none" stroke="#71657d" stroke-width="1.2"/>
    <g stroke="${nl}" stroke-linejoin="round" stroke-linecap="round">
      <path d="m57 83 43-34 192 7 26 11-2 31-45 31-209-8-10-8Z" fill="#29404b" stroke-width="2.5"/>
      <path d="m56 82 39-30q4-4 13-4l197 7 12 9-44 39-209-9Z" fill="#819798" stroke-width="2"/>
      <path d="m68 82 39-28 86 3-25 31-4 21-94-5Zm112 8 27-32 93 3-39 31-1 21-82-3Z" fill="#ad6d65" stroke-width="1.8"/>
      <path d="m68 81 38-29q3-2 8-2l81 3-25 32-4 6-94-4Zm109 10 28-37 91 3q6 1 6 4l-39 32Z" fill="${Zf}" stroke-width="1.6"/>
      <path d="m170 85 25-32 8 1-25 34" fill="#754e50" stroke-width="1"/>
      ${i?`<g transform="matrix(1.65 .06 -.69 .92 143 26)" fill="none" stroke-width="2">${Kf}</g>`:`
      <path d="M182 56q16 6 32 0" fill="none" stroke="${zn}" stroke-width="3"/>
      <g fill="#304d59" stroke="#f4cbb2" stroke-width="1.6"><ellipse cx="151" cy="88" rx="5" ry="2.5"/><ellipse cx="207" cy="90" rx="5" ry="2.5"/></g>
      <path d="M94 43c11 6 1 16 12 21 8 4 15-4 27-6" fill="none" stroke="${zn}" stroke-width="4"/>
      <path d="M131 53c6 9 12 26 22 36 14 16 35 19 52 2 7-7 13-15 15-23-1 12-5 21-12 28-18 18-42 15-58-2-11-12-17-28-22-36Z" fill="${qf}" stroke="#3d424c" stroke-width="1.8"/>
      <path d="M158 95c17 14 31 13 44 1" fill="none" stroke="#faf5db" stroke-width="1.6"/>
      <path d="M131 57l2 3" stroke="#53565b" stroke-width="1.9"/>`}
      <g stroke-width="2.5">
        <path d="m-8 1 20-9 44 16 30 4 13 15-7 14-23-6-29-12-24-4Z" fill="${wh}"/>
        <circle cx="78" cy="25" r="8" fill="#65565d"/><circle cx="78" cy="25" r="3" fill="#d4aa84" stroke-width="1.5"/>
        <path d="m90 25 13 4 23 18 10 6-2 4-12-6-24-16-10-2Zm-4 11 11 1 25 17 9 7 3-3-12-10-26-18-9-1Z" fill="${Ls}"/>
      </g>
      <g transform="translate(280 19) rotate(165) scale(2.5)">${na(Eh)}</g>
    </g>
  </svg>`}const Io="#1e3349",cn="#fff8df",Qn="#45b9b1",is="#f78f45",ia="#ffcd5b",Es=`<path d="m-14-7 14-6 14 6-14 7Z" fill="${ia}"/>
  <path d="M-14-7 0 0v14l-14-7Z" fill="${is}"/><path d="M0 0 14-7V7L0 14Z" fill="#c9653b"/>
  <path d="m-9-10 14 7v6l4-2v-6l-14-7Z" fill="${cn}" stroke="none"/>`,_o=`<path d="M-12-6v10l-5 5v11h4v-9l6-4V-6Zm24 0v10l5 5v11h-4v-9L7 7V-6Z" fill="#506070"/>
  <rect x="-12" y="-9" width="24" height="12" rx="3" fill="${cn}"/>
  <path d="M-5-3H5" stroke="${Qn}" stroke-width="4"/>`;function yl(i){return`<path d="M20 65v-5l7-2V47L40 25l7-2 15 13-5 6-12-8-8 17v7l5 2v5Z" fill="${cn}"/>
    <path d="M56 40v6l-5 5m10-15 6 6v5" stroke-width="3"/>
    <path d="M25 59h13" stroke="${Qn}" stroke-width="3"/>
    <circle cx="32" cy="50" r="6" fill="${i==="shoulder"?is:Io}"/>
    <circle cx="44" cy="29" r="6" fill="${i==="elbow"?is:Io}"/>
    <path d="M32 50h.1M44 29h.1" stroke="${cn}" stroke-width="3"/>`}const $g={"skills-home":{shape:"shield",color:"#ffce69",art:yl()+`<path d="M48 58l8-7 8 7v7H48Z" fill="${Qn}"/><path d="M56 61v4" stroke="${cn}"/>`},"skills-shoulder":{shape:"octagon",color:"#a9ddd5",art:yl("shoulder")+'<path d="M18 47q-1-13 10-21m-8 1 8-1v8" stroke-width="3"/>'},"skills-elbow":{shape:"seal",color:"#afcfed",art:yl("elbow")+'<path d="M54 19q17 5 19 22l-5-5m5 5 3-7" stroke-width="3"/>'},"skills-gripper":{shape:"pennant",color:"#fac3a5",art:`<path d="M39 17h16v12H39Z" fill="${cn}"/><g transform="translate(47 32) scale(1.18)">${_o}</g>
      <path d="M14 51h9l-4-4m4 4-4 4m61-4h-9l4-4m-4 4 4 4" stroke-width="2.5"/>
      <rect x="39" y="48" width="16" height="15" rx="2" fill="${ia}"/>`},"skills-timed":{shape:"seal",color:"#9ddedb",art:`<path d="M43 28v-7h8v7m10 3 5-5" stroke-width="4"/><rect x="38" y="17" width="18" height="6" rx="2" fill="${is}"/>
      <circle cx="47" cy="47" r="21" fill="${cn}"/><path d="M47 31a16 16 0 0 1 14 24l-14-8Z" fill="${ia}" stroke="none"/>
      <path d="M47 34v13l11 6" stroke-width="3"/><circle cx="47" cy="47" r="2.6" fill="${Io}"/>
      <path d="M18 38h7m-9 9h6m-4 9h7"/>`},"skills-wave":{shape:"orbit",color:"#f9ce7d",art:`<path d="m33 65 3-16 11-6 9 6 4 16Z" fill="${cn}"/><g transform="translate(47 41) rotate(-165) scale(.93)">${_o}</g>
      <circle cx="47" cy="48" r="5" fill="${Qn}"/>
      <path d="M24 40q0-10 6-17m-9 2q-4 6-4 11m50 8q6-7 6-14m-2 19q6-4 7-10" stroke-width="3"/>`},"skills-inspect":{shape:"shield",color:"#aed4ea",art:`<path d="M19 54h54v8H19Z" fill="${Qn}"/><path d="M25 58h.1M34 58h.1M43 58h.1M52 58h.1M61 58h.1" stroke-width="3.3"/>
      <path d="m50 45 14 10" stroke-width="7"/><circle cx="41" cy="36" r="16" fill="${cn}"/>
      <g transform="translate(41 36) scale(.68)">${Es}</g><path d="m60 24 4-5m0 10 6-1"/>`},"skills-place":{shape:"octagon",color:"#acdcd0",art:`<path d="M39 15h16v13H39Z" fill="${cn}"/><g transform="translate(47 31)">${_o}</g>
      <g transform="translate(47 51) scale(.85)">${Es}</g><path d="M32 68h30M72 39v16l-5-5m5 5 5-5" stroke-width="3"/>`},"skills-relay":{shape:"seal",color:"#f3c4a2",art:`<g transform="translate(32 46) scale(.91)">${Es}</g><g transform="translate(62 46) scale(.91)">${Es}</g>
      <path d="M26 32q18-20 40-4l-8 1m8-1-3-7m5 38q-18 20-40 4l8-1m-8 1 3 7" stroke-width="3"/>`},"skills-factory":{shape:"pennant",color:"#ffce6d",art:`<path d="M25 52V21h10l2 31Z" fill="${cn}"/><path d="M26 29h9" stroke="${is}" stroke-width="4"/>
      <path d="M20 58V43l18-11v10l16-10v10l17-10v26Z" fill="${Qn}"/>
      <path d="M26 48h6m5 0h6m6 0h6m5 0h6" stroke="${cn}" stroke-width="4"/>
      <g transform="translate(47 61) scale(.8)">${Es}</g><path d="m49 22 5 4 9-9" stroke-width="3"/>`}};function qg(i=!1){return`<svg class="skills-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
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
    <g stroke="${Io}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" fill="none">
      <ellipse cx="150" cy="115" rx="37" ry="6" fill="#163b50" stroke="none"/>
      <path d="M117 111v-5l8-4 2-18h22l3 18 8 4v6q-23 7-43-1Z" fill="${cn}"/>
      <path d="m124 102q12 4 27 0" stroke="${Qn}" stroke-width="4"/>
      <path d="m125 84 6-18 23-34 14-5 50 13 14 9-2 14-11 3-10-13-42-8-15 25-5 17Z" fill="${cn}"/>
      <path d="M144 66l13-20m18-4 34 7" stroke="#b4c8bd" stroke-width="4"/>
      <path d="M184 36l-2 6m6-5-2 6" stroke="${is}" stroke-width="3"/>
      <g fill="#334357"><circle cx="137" cy="81" r="13"/><circle cx="163" cy="36" r="11"/><circle cx="222" cy="54" r="9"/></g>
      <circle cx="137" cy="81" r="6" fill="${is}"/><circle cx="163" cy="36" r="5" fill="${Qn}"/>
      <circle cx="222" cy="54" r="3" fill="${cn}"/>
      <g transform="translate(224 73) scale(1.2)">${_o}</g>
      <path d="M206 112l20-7 20 7-20 8Zm54 5 19-8 20 8-20 8Z" stroke="#e0ddad" stroke-dasharray="4 4" stroke-width="2"/>
      <g transform="translate(${i?"278 100":"224 93"}) scale(1.16)">${Es}</g>
      <g transform="translate(${i?"309 111":"85 105"})">${Es}</g>
      <path d="M17 92h22v23H17Z" fill="${Qn}"/><path d="M14 92 28 76l14 16Z" fill="${is}"/>
      <path d="m42 116 13-19 12 19Z" fill="${ia}"/><circle cx="337" cy="98" r="12" fill="${Qn}"/>
      <path d="M270 74V51h14v23Z" fill="${cn}"/><circle cx="277" cy="52" r="7" fill="${i?"#a3e99b":ia}"/>
      <path d="M271 77h12" stroke-width="5"/>
    </g>
  </svg>`}const Yi="#1e2c44",Un="#fff5d8",Zg={orbit:"M26 8h43l16 18v35L66 80H28L9 61V26Z",shield:"M47 4 80 16Q85 18 85 23L83 52Q81 68 50 84Q47 86 44 84Q13 70 11 53L9 23Q9 18 14 16Z",seal:"M47 4C70 4 88 22 88 45S69 85 47 85 6 67 6 45 24 4 47 4Z",octagon:"M28 6H66L86 26V62L66 82H28L8 62V26Z",pennant:"M13 9H81Q85 9 85 13V60Q85 63 81 65L49 83Q47 85 44 83L13 65Q9 63 9 60V13Q9 9 13 9Z"},_d={...$g,...Bg,...Og,...Wg,"first-contact":{shape:"shield",color:"#ff945d",art:`<path d="M19 61q11-7 20-2 12-9 32-4" fill="none" opacity=".4"/>
      <path d="m43 51-8 15h22l-8-15" fill="#ffe39a"/><path d="M31 67h29v4H31z" fill="${Yi}"/>
      <path d="M23 37q0 22 23 21 14 0 19-13L27 32q-4-1-4 5Z" fill="${Un}"/>
      <path d="M25 33 65 46q7-13-11-20Z" fill="#496b9d"/><path d="m45 38 9-12" fill="none"/>
      <circle cx="55" cy="24" r="3.4" fill="#ffe66c"/>
      <path d="M62 20q5 4 6 10m-2-16q8 5 10 13" fill="none" stroke="${Un}" stroke-width="3.3"/>
      <path d="m27 20 1.5 4 4 1.2-4 1.5-1.5 4-1.5-4-4-1.5 4-1.2Z" fill="${Un}" stroke="none"/>`},"speak-python":{shape:"octagon",color:"#cee78c",art:`<path d="m20 30 48-8 8 37-50 10Z" fill="#5f82c8"/>
      <path d="m20 25 48-8 8 37-50 10Z" fill="${Un}"/><path d="m25 31 39-7 5 25-39 7Z" fill="#354c6f"/>
      <path d="m32 36 7 3-5 6m10 1 11-2" fill="none" stroke="#c9f3af" stroke-width="3.2"/>
      <path d="m38 65 21-4 3 6-21 4Z" fill="#ffc474"/>
      <path d="m70 13 1-5m3 9 4-3" fill="none" stroke-width="2"/>`},"sweep-the-bench":{shape:"seal",color:"#8fc9d7",art:`<path d="M19 55a29 29 0 0 1 57 0l-29 9Z" fill="#fbefc8"/><path d="m47 63 4-35a26 26 0 0 1 18 12Z" fill="#a6c95a"/>
      <path d="m22 49 5 1m0-15 4 4m8-11 1 5m16-4-2 5m14 3-4 3" fill="none" stroke-width="2.1"/>
      <path d="m43 60 17-23 1 3-10 24Z" fill="#e36748"/><circle cx="47" cy="63" r="5" fill="#f6ba65"/>
      <path d="M24 23q18-11 38-3m-2-4 4 5-6 2" fill="none"/>`},"size-the-gap":{shape:"pennant",color:"#b9b4ee",art:`<g transform="rotate(-12 47 43)"><path d="M18 25h60v9H23v22l-6-5Z" fill="${Un}"/>
      <path d="M27 26v4m7-4v5m7-5v4m7-4v5m7-5v4m7-4v5m7-5v4" fill="none" stroke-width="1.6"/>
      <path d="M48 32h15v12h-6v15l-7-6V43h-2Z" fill="#fda268"/>
      <path d="M24 55h24m-20-3-4 3 4 3m16-6 4 3-4 3" fill="none" stroke-width="2.1"/></g>
      <path d="M37 68h20" stroke="${Yi}" stroke-width="2" stroke-dasharray="2 4"/>`},"mirror-moves":{shape:"shield",color:"#8dd3b4",art:`<path d="M47 18v50" stroke="${Yi}" stroke-dasharray="2 4"/>
      <path d="M20 54a27 27 0 0 1 20-25l2 29Z" fill="#718cc4"/><path d="m74 54-22 4 2-29a27 27 0 0 1 20 25Z" fill="#f98559"/>
      <path d="m42 58-13-18m23 18 13-18" fill="none" stroke="${Un}" stroke-width="3"/>
      <circle cx="42" cy="58" r="3.5" fill="${Un}"/><circle cx="52" cy="58" r="3.5" fill="${Un}"/>
      <path d="M25 25h12m-8-4-4 4 4 4m28-4h12m-4-4 4 4-4 4" fill="none" stroke-width="2.5"/>`},"signal-in-threes":{shape:"octagon",color:"#ffce67",art:`<rect x="20" y="28" width="54" height="32" rx="6" fill="#365e61"/>
      <path d="M24 46h5l4-11 5 17 5-10 5 4 5-12 5 17 4-9h7" fill="none" stroke="#d6ef79" stroke-width="2.8"/>
      <path d="M21 23q17-11 42-3m-4-5 6 5-7 3M71 65q-17 10-42 3m4 5-6-5 7-3" fill="none" stroke-width="2.5"/>
      <circle cx="26" cy="33" r="1.6" fill="#ffc785" stroke="none"/>`},"repair-the-route":{shape:"seal",color:"#f9a8a0",art:`<path d="M24 60v-9h11V35h15" fill="none" stroke="#975c64" stroke-dasharray="2 4"/>
      <path d="M62 20a13 13 0 0 0-15 17L28 56a6 6 0 0 0 8 9l20-20a13 13 0 0 0 16-16l-9 8-7-6Z" fill="#eeebce"/>
      <circle cx="33" cy="60" r="2" fill="#e19c84"/><path d="m25 24 3 6 6 1-5 4v6l-5-4-6 1 3-5-2-6Z" fill="#ffcf73" stroke-width="1.7"/>
      <path d="M53 64h16m-4-4 4 4-4 4" fill="none"/>`},"special-delivery":{shape:"pennant",color:"#f4c775",art:`<path d="m25 31 24-10 22 11-22 12Z" fill="${Un}"/>
      <path d="m25 31 24 13v25L25 55Z" fill="#f58a57"/><path d="m49 44 22-12v24L49 69Z" fill="#d7674b"/>
      <path d="m33 27 23 13 8-4-23-12Z" fill="#85b4be"/><path d="m56 40 8-4v9l-8 5Z" fill="#75a4ae"/>
      <path d="m30 45 11 6v7l-11-6Z" fill="${Un}" stroke-width="1.3"/>
      <path d="m14 51 6-2m-4 9 5-2m49-35 2-5m3 10 5-2" fill="none" stroke-width="2"/>`}};function Ca(i){const{shape:e,color:t,art:n}=_d[i]||_d["first-contact"],s=Zg[e];return`<svg class="mission-patch" viewBox="0 0 94 90" aria-hidden="true" focusable="false" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${s}" transform="translate(1.4 2)" fill="${Yi}" opacity=".68"/>
    <path d="${s}" fill="${Un}" stroke="${Yi}" stroke-width="2.5"/>
    <g transform="translate(47 45) scale(.9) translate(-47 -45)">
      <path d="${s}" fill="${t}" stroke="${Yi}" stroke-width="1.4"/>
      <path d="${s}" transform="translate(47 45) scale(.93) translate(-47 -45)" stroke="${Yi}" stroke-width="1.2" opacity=".65" stroke-dasharray="2 4"/>
    </g>
    <g stroke="${Yi}" stroke-width="2.4">${n}</g>
  </svg>`}const No=["left","right"],cr={left:"Left",right:"Right",HOME:"Home",PICKUP:"Pickup",EXCHANGE:"Exchange",OUTPUT:"Output"},Yg={left:["HOME","PICKUP","EXCHANGE"],right:["HOME","EXCHANGE","OUTPUT"]},Kg=`<section class="medical-readouts" data-med-readouts aria-label="Measured arm and practice block positions" hidden>
  <div class="medical-arms">${No.map(i=>`<div class="medical-gauge" data-arm-color="${i}">
    <span class="medical-gauge-icon">${je("arm",22)}</span><dl><dt>${cr[i]} arm</dt>
    <dd><b data-med-waypoint="${i}">—</b><span data-med-grip="${i}">—</span></dd></dl></div>`).join("")}</div>
  <div class="medical-sensors"><dl><dt>Practice block</dt><dd data-med-sample>—</dd></dl>
  <dl><dt>Tip gap</dt><dd data-med-clearance>—</dd></dl>
  <span data-med-status role="status">Starting</span></div>
</section>`,Jg=`<div class="medical-manual" data-med-manual hidden>
  <div class="medical-arm-choices" role="group" aria-label="Choose arm">${No.map(i=>`<button type="button" data-med-arm="${i}" data-arm-color="${i}" aria-label="Use ${i} arm" aria-pressed="${i==="left"}">${je("arm",17)}${cr[i]} arm</button>`).join("")}</div>
  <div class="medical-control-row"><span id="med-move-label">Move to</span><div role="group" aria-labelledby="med-move-label">${["HOME","PICKUP","EXCHANGE","OUTPUT"].map(i=>`<button type="button" data-med-target="${i}">${cr[i]}</button>`).join("")}</div></div>
  <div class="medical-control-row"><span id="med-grip-label">Gripper</span><div role="group" aria-labelledby="med-grip-label"><button type="button" data-med-action="open">Open</button><button type="button" data-med-action="close">Close</button></div></div>
</div>`;function Ir(i,e){i.textContent!==e&&(i.textContent=e)}function jg(i,e){const t=v=>i.querySelector(v),n=t("[data-med-manual]"),s=t("[data-med-readouts]"),r=Array.from(n.querySelectorAll("[data-med-arm]")),a=Array.from(n.querySelectorAll("[data-med-target]")),o=Array.from(n.querySelectorAll("[data-med-action]")),l=No.map(v=>({side:v,pose:t('[data-med-waypoint="'+v+'"]'),grip:t('[data-med-grip="'+v+'"]')})),c=t("[data-med-sample]"),h=t("[data-med-clearance]"),d=t("[data-med-status]");let u="left",f;function p(v){u=v;for(const m of r)m.setAttribute("aria-pressed",String(m.dataset.medArm===v));for(const m of a){const g=m.dataset.medTarget;m.hidden=!Yg[v].includes(g),m.setAttribute("aria-label","Move "+v+" arm to "+cr[g])}for(const m of o)m.setAttribute("aria-label",(m.dataset.medAction==="open"?"Open ":"Close ")+v+" gripper")}return n.addEventListener("click",v=>{const m=v.target.closest("button");if(m){if(m.dataset.medArm){p(m.dataset.medArm);return}!f||m.hidden||(m.dataset.medTarget?e?.(u,"move",m.dataset.medTarget):m.dataset.medAction&&e?.(u,m.dataset.medAction))}}),{choose:p,show(v,m){s.hidden=!v,n.hidden=!v||!m},update(v,m,g){const y=!!v?.arms&&m&&!g&&!v.impact;if(f!==y){f=y;for(const P of[...a,...o])P.setAttribute("aria-disabled",String(!f))}for(const{side:P,pose:R,grip:N}of l){const z=v?.arms?.[P],W=z?.waypoint||(z?v.impact?"STOPPED":"MOVING":"");Ir(R,cr[W]||(W==="STOPPED"?"Stopped":z?"Moving":"—")),R.dataset.value=W;const I=z?.joints?.gripper,V=z?.grip?"Holding":Number.isFinite(I)?I>45?"Open":I<0?"Closed":"Partly open":"—";Ir(N,V),N.dataset.value=V.toLowerCase()}const b=v?.sample,x=b?.heldBy?.toUpperCase()||b?.support||(b?"FREE":"");Ir(c,{LEFT:"Held by left",RIGHT:"Held by right",PICKUP:"At pickup",EXCHANGE:"In cradle",OUTPUT:"At output",FREE:"Between pads"}[x]||"—"),c.dataset.value=x,Ir(h,Number.isFinite(v?.clearance)?(v.clearance*100).toFixed(1)+" cm":"—");const S=!!v?.impact,_=No.filter(P=>v?.arms?.[P]?.inExchange);let w="Clear";v?S?w="Safety stop":_.length===2?w="Both near cradle":_.length===1?w=cr[_[0]]+" at cradle":g&&(w=v.overlapTicks>0?"Moving together":"In motion"):w="Starting",Ir(d,w),d.dataset.stopped=String(S)}}}const Jf=32,mr=30,ko=18,mc=Jf+1,sa=3*Math.PI/4,gc=.19,xd=sa-.19,Th=-Math.acos(ko/mr),Qg=-Math.PI-Th,ra=-(Math.PI+sa)/2,jf=Qg-sa,Ah=-2.05,vc=Th,e0=mc+Math.sqrt(mr**2-ko**2);function Pa(i,e,t,n){return[i*mr*Math.cos(t+n),e0+mr*Math.sin(t+n),e]}function t0(i,e,t,n,s=0){return{grip:i,yaw:e===1?0:Math.PI,angle:t,index:n,roll:s}}function yd({grip:i,yaw:e,angle:t,index:n,roll:s},r){const a=mr*(Math.cos(t+r)-Math.cos(t+n)),o=mr*(Math.sin(t+r)-Math.sin(t+n)),l=o*Math.sin(s);return[i[0]+a*Math.cos(e)+l*Math.sin(e),i[1]+o*Math.cos(s),i[2]-a*Math.sin(e)+l*Math.cos(e)]}function bl(i,e){return{side:i,z:e,driver:i===1?"right":"left",receiver:i===1?"left":"right",entry:[i*ko,mc,e],exit:[-i*ko,mc,e],start:Pa(i,e,Th,xd),drive:Pa(i,e,ra,xd),take:Pa(i,e,ra,gc),clear:Pa(i,e,jf,gc)}}function n0(i){const e=[-i*79,35.5,28],t=t0(e,i,ra,sa/2,i*Math.PI/2);return{centre:e,rest:t,grip:yd(t,gc),eye:yd(t,sa)}}const Rh=["left","right"],Gn=(i,e,t="",n)=>({tip:i,gap:e,holding:t,angle:n}),os=(i,e=!1)=>Gn([i*(e?109:180),e?68:91,e?18:32],e?.35:.52),Cn=(i,e,t,n,s,r,a={})=>({arm:i,target:e,label:t,action:n,contact:s,release:r,...a}),xo={handle:[-135,60,-25],stone:[79,30,18],opening:[-49,83,-25],hinge:[-49,83,-72],tabRadius:106,tabHeight:6,drop:[-49,123,-25],floor:44};function bd(i){const[e,t,n]=xo.hinge,s=i*Math.PI/2,r=xo.tabRadius,a=xo.tabHeight;return[e,t+r*Math.cos(s)+a*Math.sin(s),n+r*Math.sin(s)-a*Math.cos(s)]}const{handle:Qf,stone:Md,opening:i0,drop:s0}=xo,Sd=Gn(Qf,.115,"Canister"),Ml=i=>Gn(i,.307,"Sample"),r0={id:"sample",world:"mars",name:"Sample return",steps:[Cn("left",Qf,"Canister handle","Grip handle",{left:Sd},{left:Sd}),Cn("right",Md,"Basalt sample","Lift sample",{right:Ml(Md)},{right:Ml([79,141,18])}),Cn("right",i0,"Canister opening","Drop sample",{right:Ml(s0)},{right:Gn([46,152,-32],.48)},{height:141,travel:[-30,18]}),Cn("right",bd(0),"Lid tab","Seal canister",{right:Gn(bd(0),.1,"Lid")},{left:os(-1),right:os(1)},{height:204,travel:[-84,-48]})]},gn={grip:110,from:46,start:34,to:-65,offset:-60,height:60,carry:153};function _c(i,e,t){const n=s=>Gn([t+s*gn.grip,i,e],.115,"Sensor");return{left:n(-1),right:n(1)}}const Nr=_c(gn.height,gn.from,gn.start),a0={id:"sensor",world:"mars",name:"Seismic station",steps:[Cn("left",Nr.left.tip,"Left handle","Grip handle",{left:Nr.left},{left:Nr.left}),Cn("right",Nr.right.tip,"Right handle","Lift sensor",Nr,_c(gn.carry,gn.from,gn.start)),Cn("both",[gn.offset,0,gn.to],"Survey marker","Deploy sensor",_c(gn.height,gn.to,gn.offset),{left:os(-1),right:os(1)},{height:gn.carry,span:gn.grip,travel:[-72,62]})]},$i=(i,e)=>Gn(i,.042,"Needle",e),La=i=>Gn(i,.033,"Thread");function wd(i){const e=i?[bl(1,-28),bl(-1,28)]:[bl(1,0)],t=e.at(-1),n=Gn([-46,38,e[0].z],.32,"Pad tab"),s=[Cn("left",n.tip,"Pad tab","Steady pad",{left:n},{left:n})];for(const o of e){const{driver:l,receiver:c,start:h,entry:d,drive:u,take:f,side:p,z:v}=o;s.push(Cn(l,d,"Entry mark","Pass needle",{[l]:$i(h,vc)},{[l]:$i(u,ra)},{kind:"pass",bite:o,offset:h[0]-d[0],height:h[1]+12}));const m=o===t?{[c]:$i([-p*63,94,v],jf),[l]:La(i?[31,53,-33]:[68,55,0])}:{left:$i([-61,79,v],Ah),right:Gn([64,68,v],.35)};s.push(Cn(c,f,"Needle tip","Pull through",{[c]:$i(f,ra)},m,{kind:"pull",bite:o}))}const r=n0(t.side);s.push(Cn(t.receiver,r.grip,"Needle rest","Park needle",{[t.receiver]:$i(r.grip,r.rest.angle)},{[t.receiver]:La([r.eye[0],57,r.eye[2]])},{kind:"park",bite:t,height:96}));const a=i?28:11;return s.push(Cn("both",[a,Jf+3,0],"Knot position","Tighten knot",{left:La([a-12,44,0]),right:La([a+12,44,0])},{left:os(-1,!0),right:os(1,!0)},{kind:"tie",height:57,span:12})),{id:i?"mattress":"interrupted",world:"suturing",bites:e,knot:a,name:i?"Mattress stitch":"Interrupted stitch",steps:s}}const dw=[r0,a0,wd(!1),wd(!0)];function uw(i){const e=i.world==="suturing";return{mission:i,step:0,active:"left",poses:{left:os(-1,e),right:e?$i([97,75,15],Ah):os(1)}}}const xa=i=>i.mission.steps[i.step];function ep(i){const e=xa(i);return!e||e.arm!==i.active?!1:Rh.every((t,n)=>{if(e.arm!=="both"&&e.arm!==t)return!0;const[s,,r]=i.poses[t].tip,a=e.target[0]+(e.offset||0)+(e.span||0)*(2*n-1);return Math.hypot(s-a,r-e.target[2])<1})}function o0(i,e,t){const n=xa(i);if(!n)return i;const{active:s,poses:r}=i,a=i.mission.world==="suturing",o=s===n.arm;if(!o&&r[s].holding)return i;const l=(f,p,v)=>Math.min(v,Math.max(f,p)),[c,h]=o&&n.travel||[-72,85];if(t=l(t,c,h),s==="both")e=l(e,-64,64);else{const f=o&&n.target[0]<0&&s==="right"?-62:o&&n.kind==="pass"?18:a?16:40;e=s==="left"?l(e,-162,-f):l(e,f,162)}const d=o&&n.height||(a?64:114),u={...r};for(const[f,p]of Rh.entries()){if(s!=="both"&&s!==p)continue;const v=s==="both"?(2*f-1)*n.span:o&&n.offset||0,m=[e+v,d,t];if(o&&n.kind==="pull")u[p]=Gn(m,.35);else if(o&&n.kind==="pass"){const g=Math.hypot(e-n.target[0],t-n.target[2]);u[p]=$i(m,vc+(Ah-vc)*Math.min(1,g/76))}else u[p]={...r[p],tip:m}}return{...i,poses:u}}function Ch(i,e){const t=xa(i);return!t||t.arm==="both"||!Rh.includes(e)?i:{...i,active:e}}function l0(i){if(!ep(i))return null;const e=xa(i),t={...i.poses,...e.contact},n={...i.poses,...e.release},s=i.step+1,r=i.mission.steps[s]?.arm==="both"?"both":i.active;return{contact:t,next:{...i,step:s,active:r,poses:n}}}const Ed=`move("left", "handle")
grip("left")`,c0=`move("left", "tab")
grip("left")`,tp=c0+`
move("right", "B1")
drive("right", "A1")`,h0=tp+`
move("left", "catch")
draw("left")`,np=[{id:"mars-openarm-sample",title:"Sample return",concept:"Shared handling",mode:"python",brief:"Pip has the core. Now use the OpenArm pair at Return Gate to pack the basalt. Hold the canister steady while you load it and close the lid.",objective:"Use Left as a brace while Right packs the sample.",goals:["Grip the handle with Left.","Lift the basalt with Right.","Drop it into the canister and seal the lid."],checkpoints:[1,2,4],hints:["Run the starter. Which arm can still move while the canister stays steady?",'Move Right to "basalt" and lift. Carry it to "opening" before you drop it. The lid has a separate tab.','After drop("right"), add move("right", "lid") and seal("right") on separate lines.'],starter:Ed+`
move("right", "basalt")
# Lift and carry to the opening.
# Drop the rock and seal the lid.`,scene:{setting:"mars",chapter:9,openarm:"sample"},reference:[['move("left", "handle")',"Line up Left with the canister handle."],['grip("left")',"Keep holding while Right works."],['move("right", "basalt")',"Bring Right above the rock."],['lift("right")',"Close the jaws and raise the rock."],['move("right", "opening")',"Carry the rock above the canister."],['drop("right")',"Open the jaws to let the rock fall."],['move("right", "lid")',"Aim at the tab on the lid."],['seal("right")',"Follow the hinge and release both grips."]],success:"Basalt packed. Left held the canister steady until Right swung the lid shut."},{id:"mars-openarm-sensor",title:"Seismic station",concept:"Paired motion",mode:"python",brief:"A seismometer listens for marsquakes. At Ember Station, carry it to the ring with both arms. Keep the two handles level until all three feet touch down.",objective:"Program a level lift, a paired move and a landing.",goals:["Grip the left handle.","Take the right handle and lift together.","Land on the marker before letting go."],checkpoints:[1,2,3],hints:["Watch the lift. What would happen if only one arm moved toward the marker?",'The sensor joins the arms. Use "both" as the arm name to move the pair.','After the lift, use move("both", "marker") followed by deploy("both").'],starter:Ed+`
move("right", "handle")
lift("right")
# Keep the load level. Fix this move.
move("right", "marker")
deploy("both")`,scene:{setting:"mars",chapter:10,openarm:"sensor"},reference:[['move("left", "handle")',"Line up Left with its handle."],['grip("left")',"Hold the first handle."],['move("right", "handle")',"Bring Right over the other handle."],['lift("right")',"Take the second handle. Both arms lift together."],['move("both", "marker")',"Keep the handles the same distance apart."],['deploy("both")',"Lower the instrument, then open both grippers."],["with parallel():","Try moving to the handles together. Indent one move per arm before the first grip."]],success:"The green light is on. You moved both handles together and landed the instrument on its three feet."}],Td=[['move("left", "tab")',"Line up on the practice pad tab."],['grip("left")',"Hold the pad steady."],['move("right", "B1")',"Bring the needle point to the right bank."],['drive("right", "A1")',"Follow the curved guide to the opposite bank."],['move("left", "catch")',"Release the tab and line up with the exposed point."],['draw("left")',"Catch the needle and pull the thread through in one OpenArm action."]];function Ad(i){return[['move("'+i+'", "rest")',"Bring the needle to its magnetic rest."],['park("'+i+'")',"Secure the needle and separate the thread."],['move("both", "knot")',"Bring the two ends together."],['tighten("both")',"Pull the ends apart to seat the knot."]]}const ip=[{id:"suturing-openarm-interrupted",title:"Interrupted stitch",concept:"Needle control",mode:"python",brief:"Try the OpenArm practice pad. Right starts with the needle. Left steadies the pad, then catches the point. Park the needle so both arms can pull on the thread.",objective:"Use one pass and one knot to close the middle of the silicone gap.",goals:["Steady the pad with Left.","Draw the thread from B1 to A1.","Park the needle and tighten one knot."],checkpoints:[1,3,5],rubrics:["coordination","construction","coordination"],targetPaths:[["B1","A1"]],hints:["Watch which side the point comes out on. A is on the left, B on the right.",'Move Left to "catch". On OpenArm, draw("left") catches the point and pulls the thread through.','Move Left to "rest" and use park("left"). Then move "both" to "knot" and call tighten("both").'],starter:tp+`
# Catch and draw with Left.
# Park the needle, then tighten the knot.`,scene:{setting:"suturing",openarm:"interrupted"},reference:[...Td,...Ad("left")],success:"One pass, one knot. The edges meet at the stitch and stay apart farther along the practice pad."},{id:"suturing-openarm-mattress",title:"Mattress stitch",concept:"Reversing roles",mode:"python",brief:"Use one strand for two passes. Cross the back row from B1 to A1. Bring the needle back across the front row from A2 to B2, then draw both sides together.",objective:"Reverse the arm roles on the second pass before tying one knot.",goals:["Draw the first pass from B1 to A1.","Return from A2 to B2 with the same thread.","Park with Right and tighten one knot."],checkpoints:[3,5,7],rubrics:["construction","construction","coordination"],targetPaths:[["B1","A1","A2","B2"]],hints:["Watch the first draw. Which arm now holds the needle? That arm starts the return pass.",'Move Left to "A2" and drive toward "B2". Move Right to "catch" and use draw("right").','Keep the strand open until both passes are done. Move Right to "rest", call park("right"), then move both ends to "knot" and tighten.'],starter:h0+`

# Swap roles. Add the return pass.

move("right", "rest")
park("right")
move("both", "knot")
tighten("both")`,scene:{setting:"suturing",openarm:"mattress"},reference:[...Td,['move("left", "A2")',"Start the return pass at the front left mark."],['drive("left", "B2")',"Bring the point out at the front right mark."],['move("right", "catch")',"Line up Right with the point."],['draw("right")',"Pull the same thread through the second row."],...Ad("right")],success:"Two passes share one strand. You swapped the arm roles and closed the span between the rows."}],Rd={target:"handle",verb:"grip"},d0={target:"handle",verb:"lift"},Cd={target:"tab",verb:"grip"},Pd={target:"B1",verb:"drive",exit:"A1"},Sl={target:"catch",verb:"draw"},Ld={target:"rest",verb:"park"},Id={target:"knot",verb:"tighten"},il={sample:[Rd,{target:"basalt",verb:"lift"},{target:"opening",verb:"drop"},{target:"lid",verb:"seal"}],sensor:[Rd,d0,{target:"marker",verb:"deploy"}],interrupted:[Cd,Pd,Sl,Ld,Id],mattress:[Cd,Pd,Sl,{target:"A2",verb:"drive",exit:"B2"},Sl,Ld,Id]},u0=new Map([["move",2],["grip",1],["lift",1],["drop",1],["seal",1],["deploy",1],["drive",[1,2]],["draw",1],["park",1],["tighten",1]]);function fw(i){return Gf(i,u0,'Use an OpenArm command from the guide, such as grip("left").')}function Ph(i){if(!i?.mission)return null;const e=xa(i);if(!e)return null;const{arm:t,label:n}=e,{target:s,verb:r,exit:a}=il[i.mission.id][i.step],o=ep(Ch(i,t))?r+'("'+t+'"'+(a?', "'+a+'"':"")+")":'move("'+t+'", "'+s+'")';return{arm:t,target:s,label:n,command:o}}function Yn(i,e){throw new el(e,i.line)}function Ia(i,e){const[t,n]=e.args,s=Ph(i),a=i.mission.world==="mars"&&i.step===0&&t==="right"?1:i.step,o=i.mission.steps[a],l=il[i.mission.id][a];t!==o.arm&&(o.arm==="both"&&Yn(e,"The arms are working as a pair. Use "+s.command+"."),Yn(e,"Use the "+o.arm+" arm for the "+o.label.toLowerCase()+". Try "+s.command+".")),n!==l.target&&Yn(e,'Move to "'+l.target+'" for the '+o.label.toLowerCase()+".");const[c,,h]=o.target;return o0(Ch(i,t),c,h)}function pw(i,e){const t=Ph(i);if(t||Yn(e,"The task is complete. Remove the extra command and run again."),e.kind==="move")return{next:Ia(i,e)};if(e.kind==="parallel"){const[o,l]=["left","right"].map(c=>e.moves.find(h=>h.args[0]===c));if((!o||!l)&&Yn(e,'Use one move for "left" and one for "right" inside parallel().'),t.arm==="both"){for(const c of e.moves)c.args[1]!==t.target&&Yn(c,'Both arms need to move to "'+t.target+'".');return{next:Ia(i,{args:["both",t.target],line:e.line})}}return(i.mission.world!=="mars"||i.step!==0)&&Yn(e,"One arm is holding the work steady. Try "+t.command+"."),{next:Ia(Ia(i,l),o)}}const[n,s]=e.args,r=il[i.mission.id][i.step];(n!==t.arm||e.kind!==r.verb)&&Yn(e,"Check the arm and the order of moves. Try "+t.command+"."),s!==void 0&&s!==r.exit&&Yn(e,"From "+t.target+', guide the needle to "'+r.exit+'" on the opposite bank.');const a=l0(Ch(i,n));return a||Yn(e,"Line up with the "+t.label.toLowerCase()+" first. Try "+t.command+"."),a}const f0=[...np,...ip];function sp(i,{state:e}={}){const t=f0.find(l=>l.id===i);if(!t)throw new RangeError("Unknown OpenArm mission: "+i);const n=e?.openarm?.mission?.id===t.scene.openarm?e.openarm:null,s=n?.step??0,r=t.goals.map((l,c)=>({label:l,met:s>=t.checkpoints[c],...t.rubrics?{domain:t.rubrics[c]}:{}})),a=n?.status==="complete"&&s===il[t.scene.openarm].length&&r.every(l=>l.met);let o;if(a)o=t.success;else if(!n)o="Run your Python to try this mission.";else if(n.status==="blocked")o=n.error||"Check the last command and run again.";else if(n.status==="stopped")o="Stopped. Run from the beginning to check the whole program.";else{const l=Ph(n);o=l?"Next, try "+l.command+".":"Wait for the arms to finish."}return{passed:a,criteria:r,message:o}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lh="187",mw={ROTATE:0,DOLLY:1,PAN:2},gw={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},p0=0,Nd=1,m0=2,yo=1,g0=2,Wr=3,Is=0,xn=1,_i=2,hr=0,Kr=1,kd=2,Dd=3,Ud=4,v0=5,tr=100,_0=101,x0=102,y0=103,b0=104,M0=200,S0=201,w0=202,E0=203,rp=204,ap=205,T0=206,A0=207,R0=208,C0=209,P0=210,L0=211,I0=212,N0=213,k0=214,xc=0,yc=1,bc=2,aa=3,Mc=4,Sc=5,wc=6,Ec=7,Ih=0,D0=1,U0=2,Ei=0,op=1,lp=2,cp=3,hp=4,dp=5,up=6,fp=7,Od="attached",O0="detached",pp=300,gr=301,oa=302,wl=303,El=304,Tc=1e3,bi=1001,Ac=1002,Qt=1003,F0=1004,Na=1005,_n=1006,Tl=1007,Ji=1008,wn=1009,mp=1010,gp=1011,la=1012,Nh=1013,ni=1014,Ln=1015,ii=1016,kh=1017,Dh=1018,vr=1020,vp=35902,_p=35899,xp=1021,yp=1022,Fn=1023,ls=1026,ji=1027,Uh=1028,Oh=1029,Ns=1030,Fh=1031,Bh=1033,bo=33776,Mo=33777,So=33778,wo=33779,Rc=35840,Cc=35841,Pc=35842,Lc=35843,Ic=36196,Nc=37492,kc=37496,Dc=37488,Uc=37489,Do=37490,Oc=37491,Fc=37808,Bc=37809,zc=37810,Hc=37811,Gc=37812,Vc=37813,Wc=37814,Xc=37815,$c=37816,qc=37817,Zc=37818,Yc=37819,Kc=37820,Jc=37821,jc=36492,Qc=36494,eh=36495,th=36283,nh=36284,Uo=36285,ih=36286,Oo=2300,sh=2301,Al=2302,Fd=2303,Bd=2400,zd=2401,Hd=2402,B0=2500,vw=0,_w=1,xw=2,z0=3200,Fo=0,H0=1,Ki="",An="srgb",Bo="srgb-linear",zo="linear",bt="srgb",Rl=7680,G0=519,V0=512,W0=513,X0=514,bp=515,$0=516,q0=517,Mp=518,Sp=519,wp=35044,Gd="300 es",Bn=2e3,ca=2001;function Z0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function K0(){const i=ha("canvas");return i.style.display="block",i}const Vd={};function Ho(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ep(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Ep(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Ep(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function dr(...i){const e=i.join(" ");e in Vd||(Vd[e]=!0,We(...i))}function J0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const j0={[xc]:xc,[bc]:wc,[Mc]:Mc,[aa]:Sc,[yc]:yc,[wc]:bc,[Ec]:Ec,[Sc]:aa};class hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wd=1234567;const Jr=Math.PI/180,_r=180/Math.PI;function Wn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function zh(i,e){return(i%e+e)%e}function Q0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ev(i,e,t){return i!==e?(t-i)/(e-i):0}function jr(i,e,t){return(1-t)*i+t*e}function tv(i,e,t,n){return jr(i,e,1-Math.exp(-t*n))}function nv(i,e=1){return e-Math.abs(zh(i,e*2)-e)}function iv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function av(i,e){return i+Math.random()*(e-i)}function ov(i){return i*(.5-Math.random())}function lv(i){i!==void 0&&(Wd=i);let e=Wd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cv(i){return i*Jr}function hv(i){return i*_r}function dv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function uv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fv(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hh(i,e){if(e.constructor===Float32Array)return i;const t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gh(i,e){if(e.constructor===Float32Array)return i;const t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const yw={DEG2RAD:Jr,RAD2DEG:_r,generateUUID:Wn,clamp:rt,euclideanModulo:zh,mapLinear:Q0,inverseLerp:ev,lerp:jr,damp:tv,pingpong:nv,smoothstep:iv,smootherstep:sv,randInt:rv,randFloat:av,randFloatSpread:ov,seededRandom:lv,degToRad:cv,radToDeg:hv,isPowerOfTwo:dv,ceilPowerOfTwo:uv,floorPowerOfTwo:Tp,setQuaternionFromProperEuler:fv,normalize:Gh,denormalize:Hh};class be{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ds{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const y=Math.acos(m),b=Math.sin(y);g=Math.sin(g*y)/b,o=Math.sin(o*y)/b,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o;const y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cl=new O,Xd=new ds;class st{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],b=s[4],x=s[7],A=s[2],S=s[5],_=s[8];return r[0]=a*v+o*y+l*A,r[3]=a*m+o*b+l*S,r[6]=a*g+o*x+l*_,r[1]=c*v+h*y+d*A,r[4]=c*m+h*b+d*S,r[7]=c*g+h*x+d*_,r[2]=u*v+f*y+p*A,r[5]=u*m+f*b+p*S,r[8]=u*g+f*x+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pl=new st,$d=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pv(){const i={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bo]:{primaries:e,whitePoint:n,transfer:zo,toXYZ:$d,fromXYZ:qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:$d,fromXYZ:qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}const ft=pv();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bs;class mv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bs===void 0&&(Bs=ha("canvas")),Bs.width=e.width,Bs.height=e.height;const s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ha("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ti(t[n]/255)*255):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gv=0;class Vh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ll(s[a].image)):r.push(Ll(s[a]))}else r=Ll(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mv.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let vv=0;const Il=new O;class en extends hs{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=bi,s=bi,r=_n,a=Ji,o=Fn,l=wn,c=en.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=Wn(),this.name="",this.source=new Vh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tc:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tc:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=pp;en.DEFAULT_ANISOTROPY=1;class At{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,x=(f+1)/2,A=(g+1)/2,S=(h+u)/4,_=(d+v)/4,w=(p+m)/4;return b>x&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=_/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=w/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _v extends hs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vh(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends _v{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ap extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xv extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ht{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,p,v,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),a=1/zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,p=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u+v*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,p=o*h,v=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-v*d}else if(e.order==="XZY"){const u=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yv,e,bv)}lookAt(e,t,n){const s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Fi.crossVectors(n,Mn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Fi.crossVectors(n,Mn)),Fi.normalize(),ka.crossVectors(Mn,Fi),s[0]=Fi.x,s[4]=ka.x,s[8]=Mn.x,s[1]=Fi.y,s[5]=ka.y,s[9]=Mn.y,s[2]=Fi.z,s[6]=ka.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],b=n[7],x=n[11],A=n[15],S=s[0],_=s[4],w=s[8],P=s[12],R=s[1],N=s[5],z=s[9],W=s[13],I=s[2],V=s[6],Z=s[10],X=s[14],pe=s[3],Q=s[7],oe=s[11],ue=s[15];return r[0]=a*S+o*R+l*I+c*pe,r[4]=a*_+o*N+l*V+c*Q,r[8]=a*w+o*z+l*Z+c*oe,r[12]=a*P+o*W+l*X+c*ue,r[1]=h*S+d*R+u*I+f*pe,r[5]=h*_+d*N+u*V+f*Q,r[9]=h*w+d*z+u*Z+f*oe,r[13]=h*P+d*W+u*X+f*ue,r[2]=p*S+v*R+m*I+g*pe,r[6]=p*_+v*N+m*V+g*Q,r[10]=p*w+v*z+m*Z+g*oe,r[14]=p*P+v*W+m*X+g*ue,r[3]=y*S+b*R+x*I+A*pe,r[7]=y*_+b*N+x*V+A*Q,r[11]=y*w+b*z+x*Z+A*oe,r[15]=y*P+b*W+x*X+A*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],y=l*f-c*u,b=o*f-c*d,x=o*u-l*d,A=a*f-c*h,S=a*u-l*h,_=a*d-o*h;return t*(v*y-m*b+g*x)-n*(p*y-m*A+g*S)+s*(p*b-v*A+g*_)-r*(p*x-v*S+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],y=t*o-n*a,b=t*l-s*a,x=t*c-r*a,A=n*l-s*o,S=n*c-r*o,_=s*c-r*l,w=h*v-d*p,P=h*m-u*p,R=h*g-f*p,N=d*m-u*v,z=d*g-f*v,W=u*g-f*m,I=y*W-b*z+x*N+A*R-S*P+_*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/I;return e[0]=(o*W-l*z+c*N)*V,e[1]=(s*z-n*W-r*N)*V,e[2]=(v*_-m*S+g*A)*V,e[3]=(u*S-d*_-f*A)*V,e[4]=(l*R-a*W-c*P)*V,e[5]=(t*W-s*R+r*P)*V,e[6]=(m*x-p*_-g*b)*V,e[7]=(h*_-u*x+f*b)*V,e[8]=(a*z-o*R+c*w)*V,e[9]=(n*R-t*z-r*w)*V,e[10]=(p*S-v*x+g*y)*V,e[11]=(d*x-h*S-f*y)*V,e[12]=(o*P-a*N-l*w)*V,e[13]=(t*N-n*P+s*w)*V,e[14]=(v*b-p*A-m*y)*V,e[15]=(h*A-d*b+u*y)*V,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,v=a*h,m=a*d,g=o*d,y=l*c,b=l*h,x=l*d,A=n.x,S=n.y,_=n.z;return s[0]=(1-(v+g))*A,s[1]=(f+x)*A,s[2]=(p-b)*A,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(u+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+b)*_,s[9]=(m-y)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=zs.set(s[0],s[1],s[2]).length();const o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);const c=1/a,h=1/o,d=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,t.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Bn,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Bn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ca)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Bn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Bn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ca)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const zs=new O,Nn=new ht,yv=new O(0,0,0),bv=new O(1,1,1),Fi=new O,ka=new O,Mn=new O,Zd=new ht,Yd=new ds;class Li{constructor(e=0,t=0,n=0,s=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class Rp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mv=0;const Kd=new O,Hs=new ds,di=new ht,Da=new O,kr=new O,Sv=new O,wv=new ds,Jd=new O(1,0,0),jd=new O(0,1,0),Qd=new O(0,0,1),eu={type:"added"},Ev={type:"removed"},Gs={type:"childadded",child:null},Nl={type:"childremoved",child:null};class Dt extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new O,t=new Li,n=new ds,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new st}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Jd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(Qd,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(Qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(kr,Da,this.up):di.lookAt(Da,kr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(di),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ev),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,Sv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,wv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Dt.DEFAULT_UP=new O(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ua extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tv={type:"move"};class kl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ua,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ua,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ua,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ua;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=zh(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Dl(a,r,e+1/3),this.g=Dl(a,r,e),this.b=Dl(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=An){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){const n=Cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return ft.workingToColorSpace(rn.copy(this),e),Math.round(rt(rn.r*255,0,255))*65536+Math.round(rt(rn.g*255,0,255))*256+Math.round(rt(rn.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(rn.copy(this),t);const n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=An){ft.workingToColorSpace(rn.copy(this),e);const t=rn.r,n=rn.g,s=rn.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Oa);const n=jr(Bi.h,Oa.h,t),s=jr(Bi.s,Oa.s,t),r=jr(Bi.l,Oa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new nt;nt.NAMES=Cp;class Pp{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new Pp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Lp{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=n}clone(){return new Lp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bw extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const kn=new O,ui=new O,Ul=new O,fi=new O,Vs=new O,Ws=new O,tu=new O,Ol=new O,Fl=new O,Bl=new O,zl=new At,Hl=new At,Gl=new At;class On{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),ui.subVectors(n,t),Ul.subVectors(e,t);const a=kn.dot(kn),o=kn.dot(ui),l=kn.dot(Ul),c=ui.dot(ui),h=ui.dot(Ul),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return zl.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),zl.fromBufferAttribute(e,t),Hl.fromBufferAttribute(e,n),Gl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zl,r.x),a.addScaledVector(Hl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),ui.subVectors(e,t),kn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),kn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return On.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return On.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return On.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return On.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return On.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Vs.subVectors(s,n),Ws.subVectors(r,n),Ol.subVectors(e,n);const l=Vs.dot(Ol),c=Ws.dot(Ol);if(l<=0&&c<=0)return t.copy(n);Fl.subVectors(e,s);const h=Vs.dot(Fl),d=Ws.dot(Fl);if(h>=0&&d<=h)return t.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Vs,a);Bl.subVectors(e,r);const f=Vs.dot(Bl),p=Ws.dot(Bl);if(p>=0&&f<=p)return t.copy(r);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ws,o);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return tu.subVectors(r,s),o=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(tu,o);const g=1/(m+v+u);return a=v*g,o=u*g,t.copy(n).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class us{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Ba.subVectors(this.max,Dr),Xs.subVectors(e.a,Dr),$s.subVectors(e.b,Dr),qs.subVectors(e.c,Dr),zi.subVectors($s,Xs),Hi.subVectors(qs,$s),vs.subVectors(Xs,qs);let t=[0,-zi.z,zi.y,0,-Hi.z,Hi.y,0,-vs.z,vs.y,zi.z,0,-zi.x,Hi.z,0,-Hi.x,vs.z,0,-vs.x,-zi.y,zi.x,0,-Hi.y,Hi.x,0,-vs.y,vs.x,0];return!Vl(t,Xs,$s,qs,Ba)||(t=[1,0,0,0,1,0,0,0,1],!Vl(t,Xs,$s,qs,Ba))?!1:(za.crossVectors(zi,Hi),t=[za.x,za.y,za.z],Vl(t,Xs,$s,qs,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pi=[new O,new O,new O,new O,new O,new O,new O,new O],Dn=new O,Fa=new us,Xs=new O,$s=new O,qs=new O,zi=new O,Hi=new O,vs=new O,Dr=new O,Ba=new O,za=new O,_s=new O;function Vl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);const o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bt=new O,Ha=new be;let Av=0;class Ai extends hs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Av++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wp,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gh(e,this.array)}}class Ip extends Ai{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Np extends Ai{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends Ai{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Rv=new us,Ur=new O,Wl=new O;class Ni{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Rv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);const t=Ur.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(Wl)),this.expandByPoint(Ur.copy(e.center).sub(Wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Cv=0;const Tn=new ht,Xl=new Dt,Zs=new O,Sn=new us,Or=new us,qt=new O;class Xt extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Z0(e)?Np:Ip)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(Sn.min,Or.min),Sn.expandByPoint(qt),qt.addVectors(Sn.max,Or.max),Sn.expandByPoint(qt)):(Sn.expandByPoint(Or.min),Sn.expandByPoint(Or.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qt.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(e,c),qt.add(Zs)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ai(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new O,l[P]=new O;const h=new O,d=new O,u=new O,f=new be,p=new be,v=new be,m=new O,g=new O;function y(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),d.sub(h),u.sub(h),p.sub(f),v.sub(f);const z=1/(p.x*v.y-v.x*p.y);isFinite(z)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(z),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(z),o[P].add(m),o[R].add(m),o[N].add(m),l[P].add(g),l[R].add(g),l[N].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,R=b.length;P<R;++P){const N=b[P],z=N.start,W=N.count;for(let I=z,V=z+W;I<V;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const x=new O,A=new O,S=new O,_=new O;function w(P){S.fromBufferAttribute(s,P),_.copy(S);const R=o[P];x.copy(R),x.sub(S.multiplyScalar(S.dot(R))).normalize(),A.crossVectors(_,R);const z=A.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,z)}for(let P=0,R=n.count;P<R;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ai(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Ai(u,h,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wp,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=nu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=nu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function nu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Wn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const un=new O;class kp{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?sl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ai(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new kp(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gh(e,this.data.array)}}const $l=new O,Pv=new O,Lv=new st;class qi{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=$l.subVectors(n,t).cross(Pv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta($l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Lv.getNormalMatrix(e),s=this.coplanarPoint($l).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Iv=0;class ki extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=Kr,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rp,this.blendDst=ap,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=G0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rl,this.stencilZFail=Rl,this.stencilZPass=Rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new qi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const mi=new O,ql=new O,Ga=new O,Va=new O;class rl{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ql.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),Va.copy(this.origin).sub(ql);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ga),o=Va.dot(this.direction),l=-Va.dot(Ga),c=Va.lengthSq(),h=Math.abs(1-a*a);let d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ql).addScaledVector(Ga,u),f}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);const n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=n.x-a.x,y=n.y-a.y,b=n.z-a.z,x=Math.abs(l),A=Math.abs(c),S=Math.abs(h);let _,w,P,R,N,z,W,I,V,Z,X,pe;if(x>=A&&x>=S?(P=l,z=d,V=p,pe=g,l>=0?(_=c,w=h,R=u,N=f,W=v,I=m,Z=y,X=b):(_=h,w=c,R=f,N=u,W=m,I=v,Z=b,X=y)):A>=S?(P=c,z=u,V=v,pe=y,c>=0?(_=h,w=l,R=f,N=d,W=m,I=p,Z=b,X=g):(_=l,w=h,R=d,N=f,W=p,I=m,Z=g,X=b)):(P=h,z=f,V=m,pe=b,h>=0?(_=l,w=c,R=d,N=u,W=p,I=v,Z=g,X=y):(_=c,w=l,R=u,N=d,W=v,I=p,Z=y,X=g)),P===0)return null;const Q=_/P,oe=w/P,ue=1/P,ke=R-Q*z,Xe=N-oe*z,ne=W-Q*V,Ae=I-oe*V,k=Z-Q*pe,G=X-oe*pe,D=k*Ae-G*ne,F=ke*G-Xe*k,le=ne*Xe-Ae*ke;if(s){if(D<0||F<0||le<0)return null}else if((D<0||F<0||le<0)&&(D>0||F>0||le>0))return null;const te=D+F+le;if(te===0)return null;const de=ue*(D*z+F*V+le*pe);return(te>0?de<0:de>0)?null:this.at(de/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nv extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const iu=new ht,xs=new rl,Wa=new Ni,su=new O,Xa=new O,$a=new O,qa=new O,Zl=new O,Za=new O,ru=new O,Ya=new O;class si extends Dt{constructor(e=new Xt,t=new Nv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Zl.fromBufferAttribute(d,e),a?Za.addScaledVector(Zl,h):Za.addScaledVector(Zl.sub(t),h))}t.add(Za)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(Wa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Wa,su)===null||xs.origin.distanceToSquared(su)>(e.far-e.near)**2))&&(iu.copy(r).invert(),xs.copy(e.ray).applyMatrix4(iu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,A=b;x<A;x+=3){const S=o.getX(x),_=o.getX(x+1),w=o.getX(x+2);s=Ka(this,g,e,n,c,h,d,S,_,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const y=o.getX(m),b=o.getX(m+1),x=o.getX(m+2);s=Ka(this,a,e,n,c,h,d,y,b,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,A=b;x<A;x+=3){const S=x,_=x+1,w=x+2;s=Ka(this,g,e,n,c,h,d,S,_,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const y=m,b=m+1,x=m+2;s=Ka(this,a,e,n,c,h,d,y,b,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function kv(i,e,t,n,s,r,a,o){let l;if(e.side===xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Is,o),l===null)return null;Ya.copy(o),Ya.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ya);return c<t.near||c>t.far?null:{distance:c,point:Ya.clone(),object:i}}function Ka(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Xa),i.getVertexPosition(l,$a),i.getVertexPosition(c,qa);const h=kv(i,e,t,n,Xa,$a,qa,ru);if(h){const d=new O;On.getBarycoord(ru,Xa,$a,qa,d),s&&(h.uv=On.getInterpolatedAttribute(s,o,l,c,d,new be)),r&&(h.uv1=On.getInterpolatedAttribute(r,o,l,c,d,new be)),a&&(h.normal=On.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new O,materialIndex:0};On.getNormal(Xa,$a,qa,u.normal),h.face=u,h.barycoord=d}return h}const Fr=new At,au=new At,ou=new At,Dv=new At,lu=new ht,Ja=new O,Yl=new Ni,cu=new ht,Kl=new rl;class Sw extends si{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Od,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new us),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingBox.expandByPoint(Ja)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingSphere.expandByPoint(Ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yl.copy(this.boundingSphere),Yl.applyMatrix4(s),e.ray.intersectsSphere(Yl)!==!1&&(cu.copy(s).invert(),Kl.copy(e.ray).applyMatrix4(cu),!(this.boundingBox!==null&&Kl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Od?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===O0?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;au.fromBufferAttribute(s.attributes.skinIndex,e),ou.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Fr.copy(t),t.set(0,0,0,0)):(Fr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=ou.getComponent(r);if(a!==0){const o=au.getComponent(r);lu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Dv.copy(Fr).applyMatrix4(lu),a)}}return t.isVector4&&(t.w=Fr.w),t.applyMatrix4(this.bindMatrixInverse)}}class Uv extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Wh extends en{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Qt,h=Qt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const hu=new ht,Ov=new ht;class Dp{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Ov;hu.multiplyMatrices(o,t[r]),hu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Dp(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Wh(t,e,e,Fn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new Uv),this.bones.push(a),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class du extends Ai{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ys=new ht,uu=new ht,ja=[],fu=new us,Fv=new ht,Br=new si,zr=new Ni;class ww extends si{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new du(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new us),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),fu.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(fu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),zr.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),uu.multiplyMatrices(n,Ys),Br.matrixWorld=uu,Br.raycast(e,ja);for(let a=0,o=ja.length;a<o;a++){const l=ja[a];l.instanceId=r,l.object=this,t.push(l)}ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new du(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wh(new Float32Array(s*this.count),s,this.count,Uh,Ln));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ys=new Ni,Bv=new be(.5,.5),Qa=new O;class da{constructor(e=new qi,t=new qi,n=new qi,s=new qi,r=new qi,a=new qi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],b=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,g-p,A-y).normalize(),s[1].setComponents(c+a,f+h,g+p,A+y).normalize(),s[2].setComponents(c+o,f+d,g+v,A+b).normalize(),s[3].setComponents(c-o,f-d,g-v,A-b).normalize(),n)s[4].setComponents(l,u,m,x).normalize(),s[5].setComponents(c-l,f-u,g-m,A-x).normalize();else if(s[4].setComponents(c-l,f-u,g-m,A-x).normalize(),t===Bn)s[5].setComponents(c+l,f+u,g+m,A+x).normalize();else if(t===ca)s[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);const t=Bv.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const pu=new ht;class Xh{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new da),n[s].setFromProjectionMatrix(pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new da),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Xh().copy(this)}}class zv extends ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Go=new O,Vo=new O,mu=new ht,Hr=new rl,eo=new Ni,Jl=new O,gu=new O;class Up extends Dt{constructor(e=new Xt,t=new zv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Go.fromBufferAttribute(t,s-1),Vo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Go.distanceTo(Vo);e.setAttribute("lineDistance",new lt(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;mu.copy(s).invert(),Hr.copy(e.ray).applyMatrix4(mu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){const g=h.getX(v),y=h.getX(v+1),b=to(this,e,Hr,l,g,y,v);b&&t.push(b)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(f),g=to(this,e,Hr,l,v,m,p-1);g&&t.push(g)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){const g=to(this,e,Hr,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=to(this,e,Hr,l,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function to(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Go.fromBufferAttribute(o,s),Vo.fromBufferAttribute(o,r),t.distanceSqToSegment(Go,Vo,Jl,gu)>n)return;Jl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Jl);if(!(c<e.near||c>e.far))return{distance:c,point:gu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const vu=new O,_u=new O;class Ew extends Up{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)vu.fromBufferAttribute(t,s),_u.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vu.distanceTo(_u);e.setAttribute("lineDistance",new lt(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tw extends Up{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Hv extends ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xu=new ht,rh=new rl,no=new Ni,io=new O;class Aw extends Dt{constructor(e=new Xt,t=new Hv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;xu.copy(s).invert(),rh.copy(e.ray).applyMatrix4(xu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,v=f;p<v;p++){const m=c.getX(p);io.fromBufferAttribute(d,m),yu(io,m,l,s,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,v=f;p<v;p++)io.fromBufferAttribute(d,p),yu(io,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function yu(i,e,t,n,s,r,a){const o=rh.distanceSqToPoint(i);if(o<t){const l=new O;rh.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Op extends en{constructor(e=[],t=gr,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rw extends en{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xr extends en{constructor(e,t,n=ni,s,r,a,o=Qt,l=Qt,c,h=ls,d=1){if(h!==ls&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Fp extends xr{constructor(e,t=ni,n=gr,s,r,a=Qt,o=Qt,l,c=ls){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Bp extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ya extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2));function p(v,m,g,y,b,x,A,S,_,w,P){const R=x/_,N=A/w,z=x/2,W=A/2,I=S/2,V=_+1,Z=w+1;let X=0,pe=0;const Q=new O;for(let oe=0;oe<Z;oe++){const ue=oe*N-W;for(let ke=0;ke<V;ke++){const Xe=ke*R-z;Q[v]=Xe*y,Q[m]=ue*b,Q[g]=I,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[g]=S>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(ke/_),d.push(1-oe/w),X+=1}}for(let oe=0;oe<w;oe++)for(let ue=0;ue<_;ue++){const ke=u+ue+V*oe,Xe=u+ue+V*(oe+1),ne=u+(ue+1)+V*(oe+1),Ae=u+(ue+1)+V*oe;l.push(ke,Xe,Ae),l.push(Xe,ne,Ae),pe+=6}o.addGroup(f,pe,P),f+=pe,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ya(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class zp extends Xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new O,h=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Hp extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let p=0;const v=[],m=n/2;let g=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2));function y(){const x=new O,A=new O;let S=0;const _=(t-e)/n;for(let w=0;w<=r;w++){const P=[],R=w/r,N=R*(t-e)+e;for(let z=0;z<=s;z++){const W=z/s,I=W*l+o,V=Math.sin(I),Z=Math.cos(I);A.x=N*V,A.y=-R*n+m,A.z=N*Z,d.push(A.x,A.y,A.z),x.set(V,_,Z).normalize(),u.push(x.x,x.y,x.z),f.push(W,1-R),P.push(p++)}v.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){const R=v[P][w],N=v[P+1][w],z=v[P+1][w+1],W=v[P][w+1];(e>0||P!==0)&&(h.push(R,N,W),S+=3),(t>0||P!==r-1)&&(h.push(N,z,W),S+=3)}c.addGroup(g,S,0),g+=S}function b(x){const A=p,S=new be,_=new O;let w=0;const P=x===!0?e:t,R=x===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),p++;const N=p;for(let z=0;z<=s;z++){const I=z/s*l+o,V=Math.cos(I),Z=Math.sin(I);_.x=P*Z,_.y=m*R,_.z=P*V,d.push(_.x,_.y,_.z),u.push(0,R,0),S.x=V*.5+.5,S.y=Z*.5*R+.5,f.push(S.x,S.y),p++}for(let z=0;z<s;z++){const W=A+z,I=N+z;x===!0?h.push(I,I+1,W):h.push(I+1,I,W),w+=3}c.addGroup(g,w,x===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $h extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const b=new O,x=new O,A=new O;for(let S=0;S<t.length;S+=3)f(t[S+0],b),f(t[S+1],x),f(t[S+2],A),l(b,x,A,y)}function l(y,b,x,A){const S=A+1,_=[];for(let w=0;w<=S;w++){_[w]=[];const P=y.clone().lerp(x,w/S),R=b.clone().lerp(x,w/S),N=S-w;for(let z=0;z<=N;z++)z===0&&w===S?_[w][z]=P:_[w][z]=P.clone().lerp(R,z/N)}for(let w=0;w<S;w++)for(let P=0;P<2*(S-w)-1;P++){const R=Math.floor(P/2);P%2===0?(u(_[w][R+1]),u(_[w+1][R]),u(_[w][R])):(u(_[w][R+1]),u(_[w+1][R+1]),u(_[w+1][R]))}}function c(y){const b=new O;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(y),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function h(){const y=new O;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const x=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;a.push(x,1-A)}p(),d()}function d(){for(let y=0;y<a.length;y+=6){const b=a[y+0],x=a[y+2],A=a[y+4],S=Math.max(b,x,A),_=Math.min(b,x,A);S>.9&&_<.1&&(b<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,b){const x=y*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function p(){const y=new O,b=new O,x=new O,A=new O,S=new be,_=new be,w=new be;for(let P=0,R=0;P<r.length;P+=9,R+=6){y.set(r[P+0],r[P+1],r[P+2]),b.set(r[P+3],r[P+4],r[P+5]),x.set(r[P+6],r[P+7],r[P+8]),S.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),A.copy(y).add(b).add(x).divideScalar(3);const N=m(A);v(S,R+0,y,N),v(_,R+2,b,N),v(w,R+4,x,N)}}function v(y,b,x,A){A<0&&y.x===1&&(a[b]=y.x-1),x.x===0&&x.z===0&&(a[b]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $h(e.vertices,e.indices,e.radius,e.detail)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new O,s=[],r=[],a=[],o=new O,l=new ht;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class qh extends ai{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Gv extends qh{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Zh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const bu=new O,Mu=new O,jl=new Zh,Ql=new Zh,ec=new Zh;class Vv extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Mu.subVectors(s[0],s[1]).add(s[0]),c=Mu);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bu),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),jl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,m),Ql.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,m),ec.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ql.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ec.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(jl.calc(l),Ql.calc(l),ec.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Su(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Wv(i,e){const t=1-i;return t*t*e}function Xv(i,e){return 2*(1-i)*i*e}function $v(i,e){return i*i*e}function Qr(i,e,t,n){return Wv(i,e)+Xv(i,t)+$v(i,n)}function qv(i,e){const t=1-i;return t*t*t*e}function Zv(i,e){const t=1-i;return 3*t*t*i*e}function Yv(i,e){return 3*(1-i)*i*i*e}function Kv(i,e){return i*i*i*e}function ea(i,e,t,n,s){return qv(i,e)+Zv(i,t)+Yv(i,n)+Kv(i,s)}class Gp extends ai{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jv extends ai{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vp extends ai{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jv extends ai{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wp extends ai{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xp extends ai{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y),Qr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $p extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Su(o,l.x,c.x,h.x,d.x),Su(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new be().fromArray(s))}return this}}var Wo=Object.freeze({__proto__:null,ArcCurve:Gv,CatmullRomCurve3:Vv,CubicBezierCurve:Gp,CubicBezierCurve3:Jv,EllipseCurve:qh,LineCurve:Vp,LineCurve3:jv,QuadraticBezierCurve:Wp,QuadraticBezierCurve3:Xp,SplineCurve:$p});class Qv extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Wo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class wu extends Qv{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Vp(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Wp(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Gp(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new $p(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new qh(e,t,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class qp extends wu{constructor(e){super(e),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new wu().fromJSON(s))}return this}}function e_(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Zp(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=r_(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){const f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ua(r,a,t,o,l,c,0),a}function Zp(i,e,t,n,s){let r;if(s===g_(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Eu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Eu(a/n|0,i[a],i[a+1],r);return r&&yr(r,r.next)&&(pa(r),r=r.next),r}function ks(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yr(t,t.next)||It(t.prev,t,t.next)===0)){if(pa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ua(i,e,t,n,s,r,a){if(!i)return;!a&&r&&h_(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?n_(i,n,s,r):t_(i)){e.push(l.i,i.i,c.i),pa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=i_(ks(i),e),ua(i,e,t,n,s,r,2)):a===2&&s_(i,e,t,n,s,r):ua(ks(i),e,t,n,s,r,1);break}}}function t_(i){const e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Xr(s,o,r,l,a,c,p.x,p.y)&&It(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function n_(i,e,t,n){const s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),v=Math.max(o,l,c),m=Math.max(h,d,u),g=ah(f,p,e,t,n),y=ah(v,m,e,t,n);let b=i.prevZ,x=i.nextZ;for(;b&&b.z>=g&&x&&x.z<=y;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Xr(o,h,l,d,c,u,b.x,b.y)&&It(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&Xr(o,h,l,d,c,u,x.x,x.y)&&It(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Xr(o,h,l,d,c,u,b.x,b.y)&&It(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&Xr(o,h,l,d,c,u,x.x,x.y)&&It(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function i_(i,e){let t=i;do{const n=t.prev,s=t.next.next;!yr(n,s)&&Kp(n,t,t.next,s)&&fa(n,s)&&fa(s,n)&&(e.push(n.i,t.i,s.i),pa(t),pa(t.next),t=i=s),t=t.next}while(t!==i);return ks(t)}function s_(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&f_(a,o)){let l=Jp(a,o);a=ks(a,a.next),l=ks(l,l.next),ua(a,e,t,n,s,r,0),ua(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function r_(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Zp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(u_(c))}s.sort(a_);for(let r=0;r<s.length;r++)t=o_(s[r],t);return t}function a_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function o_(i,e){const t=l_(i,e);if(!t)return e;const n=Jp(t,i);return ks(n,n.next),ks(t,t.next)}function l_(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(yr(i,t))return t;do{if(yr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);fa(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&c_(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function c_(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function h_(i,e,t,n){let s=i;do s.z===0&&(s.z=ah(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,d_(s)}function d_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ah(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function u_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Yp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Xr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Yp(i,e,t,n,s,r,a,o)}function f_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!p_(i,e)&&(fa(i,e)&&fa(e,i)&&m_(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||yr(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yr(i,e){return i.x===e.x&&i.y===e.y}function Kp(i,e,t,n){const s=ro(It(i,e,t)),r=ro(It(i,e,n)),a=ro(It(t,n,i)),o=ro(It(t,n,e));return!!(s!==r&&a!==o||s===0&&so(i,t,e)||r===0&&so(i,n,e)||a===0&&so(t,i,n)||o===0&&so(t,e,n))}function so(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ro(i){return i>0?1:i<0?-1:0}function p_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Kp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fa(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function m_(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Jp(i,e){const t=oh(i.i,i.x,i.y),n=oh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Eu(i,e,t,n){const s=oh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g_(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class v_{static triangulate(e,t,n=2){return e_(e,t,n)}}class Mi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Mi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Tu(e),Au(n,e);let a=e.length;t.forEach(Tu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Au(n,t[l]);const o=v_.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Tu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Au(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class jp extends Xt{constructor(e=new qp([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:__;let b,x=!1,A,S,_,w;if(g){b=g.getSpacedPoints(h),x=!0,u=!1;const K=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,K),S=new O,_=new O,w=new O}u||(m=0,f=0,p=0,v=0);const P=o.extractPoints(c);let R=P.shape;const N=P.holes;if(!Mi.isClockWise(R)){R=R.reverse();for(let K=0,fe=N.length;K<fe;K++){const ce=N[K];Mi.isClockWise(ce)&&(N[K]=ce.reverse())}}function W(K){const ce=10000000000000001e-36;let we=K[0];for(let me=1;me<=K.length;me++){const Pe=me%K.length,Me=K[Pe],Fe=Me.x-we.x,Ze=Me.y-we.y,it=Fe*Fe+Ze*Ze,U=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(we.x),Math.abs(we.y)),Mt=ce*U*U;if(it<=Mt){K.splice(Pe,1),me--;continue}we=Me}}W(R),N.forEach(W);const I=N.length,V=R;for(let K=0;K<I;K++){const fe=N[K];R=R.concat(fe)}function Z(K,fe,ce){return fe||Qe("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(fe,ce)}const X=R.length;function pe(K,fe,ce){let we,me,Pe;const Me=K.x-fe.x,Fe=K.y-fe.y,Ze=ce.x-K.x,it=ce.y-K.y,U=Me*Me+Fe*Fe,Mt=Me*it-Fe*Ze;if(Math.abs(Mt)>Number.EPSILON){const Ye=Math.sqrt(U),vt=Math.sqrt(Ze*Ze+it*it),ye=fe.x-Fe/Ye,yt=fe.y+Me/Ye,qe=ce.x-it/vt,Je=ce.y+Ze/vt,C=((qe-ye)*it-(Je-yt)*Ze)/(Me*it-Fe*Ze);we=ye+Me*C-K.x,me=yt+Fe*C-K.y;const M=we*we+me*me;if(M<=2)return new be(we,me);Pe=Math.sqrt(M/2)}else{let Ye=!1;Me>Number.EPSILON?Ze>Number.EPSILON&&(Ye=!0):Me<-Number.EPSILON?Ze<-Number.EPSILON&&(Ye=!0):Math.sign(Fe)===Math.sign(it)&&(Ye=!0),Ye?(we=-Fe,me=Me,Pe=Math.sqrt(U)):(we=Me,me=Fe,Pe=Math.sqrt(U/2))}return new be(we/Pe,me/Pe)}const Q=[];for(let K=0,fe=V.length,ce=fe-1,we=K+1;K<fe;K++,ce++,we++)ce===fe&&(ce=0),we===fe&&(we=0),Q[K]=pe(V[K],V[ce],V[we]);const oe=[];let ue,ke=Q.concat();for(let K=0,fe=I;K<fe;K++){const ce=N[K];ue=[];for(let we=0,me=ce.length,Pe=me-1,Me=we+1;we<me;we++,Pe++,Me++)Pe===me&&(Pe=0),Me===me&&(Me=0),ue[we]=pe(ce[we],ce[Pe],ce[Me]);oe.push(ue),ke=ke.concat(ue)}let Xe;if(m===0)Xe=Mi.triangulateShape(V,N);else{const K=[],fe=[];for(let ce=0;ce<m;ce++){const we=ce/m,me=f*Math.cos(we*Math.PI/2),Pe=p*Math.sin(we*Math.PI/2)+v;for(let Me=0,Fe=V.length;Me<Fe;Me++){const Ze=Z(V[Me],Q[Me],Pe);F(Ze.x,Ze.y,-me),we===0&&K.push(Ze)}for(let Me=0,Fe=I;Me<Fe;Me++){const Ze=N[Me];ue=oe[Me];const it=[];for(let U=0,Mt=Ze.length;U<Mt;U++){const Ye=Z(Ze[U],ue[U],Pe);F(Ye.x,Ye.y,-me),we===0&&it.push(Ye)}we===0&&fe.push(it)}}Xe=Mi.triangulateShape(K,fe)}const ne=Xe.length,Ae=p+v;for(let K=0;K<X;K++){const fe=u?Z(R[K],ke[K],Ae):R[K];x?(_.copy(A.normals[0]).multiplyScalar(fe.x),S.copy(A.binormals[0]).multiplyScalar(fe.y),w.copy(b[0]).add(_).add(S),F(w.x,w.y,w.z)):F(fe.x,fe.y,0)}for(let K=1;K<=h;K++)for(let fe=0;fe<X;fe++){const ce=u?Z(R[fe],ke[fe],Ae):R[fe];x?(_.copy(A.normals[K]).multiplyScalar(ce.x),S.copy(A.binormals[K]).multiplyScalar(ce.y),w.copy(b[K]).add(_).add(S),F(w.x,w.y,w.z)):F(ce.x,ce.y,d/h*K)}for(let K=m-1;K>=0;K--){const fe=K/m,ce=f*Math.cos(fe*Math.PI/2),we=p*Math.sin(fe*Math.PI/2)+v;for(let me=0,Pe=V.length;me<Pe;me++){const Me=Z(V[me],Q[me],we);F(Me.x,Me.y,d+ce)}for(let me=0,Pe=N.length;me<Pe;me++){const Me=N[me];ue=oe[me];for(let Fe=0,Ze=Me.length;Fe<Ze;Fe++){const it=Z(Me[Fe],ue[Fe],we);x?F(it.x,it.y+b[h-1].y,b[h-1].x+ce):F(it.x,it.y,d+ce)}}}k(),G();function k(){const K=s.length/3;if(u){let fe=0,ce=X*fe;for(let we=0;we<ne;we++){const me=Xe[we];le(me[2]+ce,me[1]+ce,me[0]+ce)}fe=h+m*2,ce=X*fe;for(let we=0;we<ne;we++){const me=Xe[we];le(me[0]+ce,me[1]+ce,me[2]+ce)}}else{for(let fe=0;fe<ne;fe++){const ce=Xe[fe];le(ce[2],ce[1],ce[0])}for(let fe=0;fe<ne;fe++){const ce=Xe[fe];le(ce[0]+X*h,ce[1]+X*h,ce[2]+X*h)}}n.addGroup(K,s.length/3-K,0)}function G(){const K=s.length/3;let fe=0;D(V,fe),fe+=V.length;for(let ce=0,we=N.length;ce<we;ce++){const me=N[ce];D(me,fe),fe+=me.length}n.addGroup(K,s.length/3-K,1)}function D(K,fe){let ce=K.length;for(;--ce>=0;){const we=ce;let me=ce-1;me<0&&(me=K.length-1);for(let Pe=0,Me=h+m*2;Pe<Me;Pe++){const Fe=X*Pe,Ze=X*(Pe+1),it=fe+we+Fe,U=fe+me+Fe,Mt=fe+me+Ze,Ye=fe+we+Ze;te(it,U,Mt,Ye)}}}function F(K,fe,ce){l.push(K),l.push(fe),l.push(ce)}function le(K,fe,ce){de(K),de(fe),de(ce);const we=s.length/3,me=y.generateTopUV(n,s,we-3,we-2,we-1);xe(me[0]),xe(me[1]),xe(me[2])}function te(K,fe,ce,we){de(K),de(fe),de(we),de(fe),de(ce),de(we);const me=s.length/3,Pe=y.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);xe(Pe[0]),xe(Pe[1]),xe(Pe[3]),xe(Pe[1]),xe(Pe[2]),xe(Pe[3])}function de(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function xe(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return x_(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wo[s.type]().fromJSON(s)),new jp(n,e.options)}}const __={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-d),new be(u,1-p),new be(v,1-g)]:[new be(o,1-l),new be(h,1-d),new be(f,1-p),new be(m,1-g)]}};function x_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Qp extends $h{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Qp(e.radius,e.detail)}}class em extends Xt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,d=new O,u=new be,f=new O,p=new O,v=new O;let m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let y=0;y<=t;y++){const b=n+y*h*s,x=Math.sin(b),A=Math.cos(b);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*x,d.y=e[S].y,d.z=e[S].x*A,a.push(d.x,d.y,d.z),u.x=y/t,u.y=S/(e.length-1),o.push(u.x,u.y);const _=l[3*S+0]*x,w=l[3*S+1],P=l[3*S+0]*A;c.push(_,w,P)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){const x=b+y*e.length,A=x,S=x+e.length,_=x+e.length+1,w=x+1;r.push(A,S,w),r.push(_,w,S)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new em(e.points,e.segments,e.phiStart,e.phiLength)}}class al extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const y=g*u-a;for(let b=0;b<c;b++){const x=b*d-r;p.push(x,-y,0),v.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){const b=y+c*g,x=y+c*(g+1),A=y+1+c*(g+1),S=y+1+c*g;f.push(b,x,S),f.push(x,A,S)}this.setIndex(f),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.width,e.height,e.widthSegments,e.heightSegments)}}class tm extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/s,f=new O,p=new be;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const y=g+m,b=y,x=y+n+1,A=y+n+2,S=y+1;o.push(b,x,S),o.push(x,A,S)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class nm extends Xt{constructor(e=new qp([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(r,3)),this.setAttribute("uv",new lt(a,2));function c(h){const d=s.length/3,u=h.extractPoints(t);let f=u.shape;const p=u.holes;Mi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){const y=p[m];Mi.isClockWise(y)===!0&&(p[m]=y.reverse())}const v=Mi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){const y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){const y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){const y=v[m],b=y[0]+d,x=y[1]+d,A=y[2]+d;n.push(b,x,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return y_(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new nm(n,e.curveSegments)}}function y_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class im extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new O,u=new O,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const y=[],b=g/n,x=a+b*o,A=e*Math.cos(x),S=Math.sqrt(e*e-A*A);let _=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const P=w/t,R=s+P*r;d.x=-S*Math.cos(R),d.y=A,d.z=S*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(P+_,1-b),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){const b=h[g][y+1],x=h[g][y],A=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&f.push(b,x,S),(g!==n-1||l<Math.PI)&&f.push(x,A,S)}this.setIndex(f),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new im(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class sm extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],d=[],u=new O,f=new O,p=new O;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let g=0;g<=s;g++){const y=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,x=(s+1)*v+m;l.push(g,y,x),l.push(y,b,x)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sm(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class rm extends Xt{constructor(e=new Xp(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new O,l=new O,c=new be;let h=new O;const d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),y(),g()}function m(b){h=e.getPointAt(b/t,h);const x=a.normals[b],A=a.binormals[b];for(let S=0;S<=s;S++){const _=S/s*Math.PI*2,w=Math.sin(_),P=-Math.cos(_);l.x=P*x.x+w*A.x,l.y=P*x.y+w*A.y,l.z=P*x.z+w*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=t;b++)for(let x=1;x<=s;x++){const A=(s+1)*(b-1)+(x-1),S=(s+1)*b+(x-1),_=(s+1)*b+x,w=(s+1)*(b-1)+x;p.push(A,S,w),p.push(S,_,w)}}function y(){for(let b=0;b<=t;b++)for(let x=0;x<=s;x++)c.x=b/t,c.y=x/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new rm(new Wo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Cw extends ki{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new nt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function br(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Ru(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ru(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){const e={};for(let t=0;t<i.length;t++){const n=br(i[t]);for(const s in n)e[s]=n[s]}return e}function Ru(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function b_(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function am(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const M_={clone:br,merge:fn};var S_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ds extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S_,this.fragmentShader=w_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=b_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class E_ extends Ds{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class T_ extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pw extends T_{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lw extends ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Ih,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class A_ extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class R_ extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Zi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $r(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function C_(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Cu(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function P_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class ba{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class L_ extends ba{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bd,endingEnd:Bd}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zd:r=e,o=2*t-n;break;case Hd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zd:a=e,l=2*n-t;break;case Hd:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,b=(-1-f)*m+(1.5+f)*v+.5*p,x=f*m-f*v;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+y*a[c+A]+b*a[l+A]+x*a[d+A];return r}}class I_ extends ba{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}}class N_ extends ba{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class k_ extends ba{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){const p=(n-t)/(s-t),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}const u=o*2,f=e-1;for(let p=0;p!==o;++p){const v=a[c+p],m=a[l+p],g=f*u+p*2,y=d[g],b=d[g+1],x=e*u+p*2,A=h[x],S=h[x+1],_=U_(n,t,y,A,s);r[p]=om(_,v,b,S,m)}return r}}function om(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function D_(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function U_(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=om(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=D_(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Xn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zi(t,this.TimeBufferType),this.values=Zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zi(e.times,Array),values:Zi(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),$r(e.settings)&&(n.settings={inTangents:Zi(e.settings.inTangents,Array),outTangents:Zi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new N_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new I_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new L_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new k_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Oo:t=this.InterpolantFactoryMethodDiscrete;break;case sh:t=this.InterpolantFactoryMethodLinear;break;case Al:t=this.InterpolantFactoryMethodSmooth;break;case Fd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return sh;case this.InterpolantFactoryMethodSmooth:return Al;case this.InterpolantFactoryMethodBezier:return Fd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;$r(this.settings)&&(Pu(this.settings.inTangents,e),Pu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;$r(this.settings)&&(Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Y0(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Al,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){const v=t[d+p];if(v!==t[u+p]||v!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,$r(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Pu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=sh;class wr extends Xn{constructor(e,t,n){super(e,t,n)}}wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Oo;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;class lm extends Xn{constructor(e,t,n,s){super(e,t,n,s)}}lm.prototype.ValueTypeName="color";class Yh extends Xn{constructor(e,t,n,s){super(e,t,n,s)}}Yh.prototype.ValueTypeName="number";class O_ extends ba{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)ds.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Kh extends Xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new O_(this.times,this.values,this.getValueSize(),e)}}Kh.prototype.ValueTypeName="quaternion";Kh.prototype.InterpolantFactoryMethodSmooth=void 0;class Er extends Xn{constructor(e,t,n){super(e,t,n)}}Er.prototype.ValueTypeName="string";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=Oo;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;class cm extends Xn{constructor(e,t,n,s){super(e,t,n,s)}}cm.prototype.ValueTypeName="vector";class Iw{constructor(e="",t=-1,n=[],s=B0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(B_(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=C_(l);l=Cu(l,1,h),c=Cu(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Yh(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const d=h[1];let u=s[d];u||(s[d]=u=[]),u.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function F_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yh;case"vector":case"vector2":case"vector3":case"vector4":return cm;case"color":return lm;case"quaternion":return Kh;case"bool":case"boolean":return wr;case"string":return Er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function B_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=F_(i.type);if(i.times===void 0){const n=[],s=[];P_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),$r(i.settings)&&(t.settings={inTangents:Zi(i.settings.inTangents,Float32Array),outTangents:Zi(i.settings.outTangents,Float32Array)}),t}const Si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Iu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Iu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Iu(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class z_{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const H_=new z_;class Ma{constructor(e){this.manager=e!==void 0?e:H_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ma.DEFAULT_MATERIAL_NAME="__DEFAULT";const gi={};class G_ extends Error{constructor(e,t){super(e),this.response=t}}class Nw extends Ma{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Si.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:n,onError:s});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=gi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0;let v=0;const m=new ReadableStream({start(g){y();function y(){d.read().then(({done:b,value:x})=>{if(b)g.close();else{v+=x.byteLength;const A=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let S=0,_=h.length;S<_;S++){const w=h[S];w.onProgress&&w.onProgress(A)}g.enqueue(x),y()}},b=>{g.error(b)})}}});return new Response(m)}else throw new G_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Si.add(`file:${e}`,c);const h=gi[e];delete gi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=gi[e];if(h===void 0)throw this.manager.itemError(e),c;delete gi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ks=new WeakMap;class V_ extends Ma{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Si.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Ks.get(a);d===void 0&&(d=[],Ks.set(a,d)),d.push({onLoad:t,onError:s})}return a}const o=ha("img");function l(){h(),t&&t(this);const d=Ks.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}Ks.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Si.remove(`image:${e}`);const u=Ks.get(this)||[];for(let f=0;f<u.length;f++){const p=u[f];p.onError&&p.onError(d)}Ks.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class kw extends Ma{constructor(e){super(e)}load(e,t,n,s){const r=new en,a=new V_(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class ol extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Dw extends ol{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const tc=new ht,Nu=new O,ku=new O;class Jh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new da,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nu),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ca||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ao=new O,oo=new ds,$n=new O;class hm extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ao,oo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ao,oo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,$n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new O,Du=new be,Uu=new be;class Rn extends hm{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Du,Uu),t.subVectors(Uu,Du)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class W_ extends Jh{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=_r*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Uw extends ol{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new W_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class X_ extends Jh{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ow extends ol{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new X_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class dm extends hm{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $_ extends Jh{constructor(){super(new dm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fw extends ol{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new $_}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Bw{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const nc=new WeakMap;class zw extends Ma{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Si.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{nc.has(a)===!0?(s&&s(nc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Si.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),nc.set(l,c),Si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Js=-90,js=1;class lh extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Rn(Js,js,e,t);s.layers=this.layers,this.add(s);const r=new Rn(Js,js,e,t);r.layers=this.layers,this.add(r);const a=new Rn(Js,js,e,t);a.layers=this.layers,this.add(a);const o=new Rn(Js,js,e,t);o.layers=this.layers,this.add(o);const l=new Rn(Js,js,e,t);l.layers=this.layers,this.add(l);const c=new Rn(Js,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class q_ extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const jh="\\[\\]\\.:\\/",Z_=new RegExp("["+jh+"]","g"),Qh="[^"+jh+"]",Y_="[^"+jh.replace("\\.","")+"]",K_=/((?:WC+[\/:])*)/.source.replace("WC",Qh),J_=/(WCOD+)?/.source.replace("WCOD",Y_),j_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),Q_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),ex=new RegExp("^"+K_+J_+j_+Q_+"$"),tx=["material","materials","bones","map"];class nx{constructor(e,t,n){const s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class wt{constructor(e,t,n){this.path=t,this.parsedPath=n||wt.parseTrackName(t),this.node=wt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new wt.Composite(e,t,n):new wt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z_,"")}static parseTrackName(e){const t=ex.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=wt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}wt.Composite=nx;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Hw{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=rt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Gw extends hs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Ou(i,e,t,n){const s=ix(n);switch(t){case xp:return i*e;case Uh:return i*e/s.components*s.byteLength;case Oh:return i*e/s.components*s.byteLength;case Ns:return i*e*2/s.components*s.byteLength;case Fh:return i*e*2/s.components*s.byteLength;case yp:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case Bh:return i*e*4/s.components*s.byteLength;case bo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Lc:return Math.max(i,16)*Math.max(e,8)/4;case Rc:case Pc:return Math.max(i,8)*Math.max(e,8)/2;case Ic:case Nc:case Dc:case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kc:case Do:case Oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jc:case Qc:case eh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case th:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uo:case ih:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ix(i){switch(i){case wn:case mp:return{byteLength:1,components:1};case la:case gp:case ii:return{byteLength:2,components:1};case kh:case Dh:return{byteLength:2,components:4};case ni:case Nh:case Ln:return{byteLength:4,components:1};case vp:case _p:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lh}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function um(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sx(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ax=`#ifdef USE_ALPHAHASH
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
#endif`,ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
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
#endif`,ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fx=`#ifdef USE_BATCHING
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
#endif`,px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rx=`#define PI 3.141592653589793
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
} // validated`,Cx=`vec3 transformedNormal = objectNormal;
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
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xx=`#ifdef USE_GRADIENTMAP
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
}`,$x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ty=`PhysicalMaterial material;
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
#endif`,ny=`uniform sampler2D dfgLUT;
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
}`,iy=`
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
#endif`,sy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ay=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,py=`#if defined( USE_POINTS_UV )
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
#endif`,my=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_y=`#if defined( USE_MORPHCOLORS )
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
#endif`,xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`#ifdef USE_MORPHTARGETS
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
#endif`,by=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,My=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ay=`#ifdef USE_NORMALMAP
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
#endif`,Ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Py=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ky=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,By=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vy=`float getShadowMask() {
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
}`,Wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,Zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rb=`uniform sampler2D t2D;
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ob=`uniform float backgroundBlurriness;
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
}`,lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`#include <common>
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
}`,db=`#if DEPTH_PACKING == 3200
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
}`,ub=`#define DISTANCE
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
}`,fb=`#define DISTANCE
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`uniform float scale;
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
}`,vb=`uniform vec3 diffuse;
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
}`,_b=`#include <common>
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
}`,xb=`uniform vec3 diffuse;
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
}`,yb=`#define LAMBERT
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
}`,bb=`#define LAMBERT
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
}`,Mb=`#define MATCAP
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
}`,Sb=`#define MATCAP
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
}`,wb=`#define NORMAL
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
}`,Eb=`#define NORMAL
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
}`,Tb=`#define PHONG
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
}`,Ab=`#define PHONG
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
}`,Rb=`#define STANDARD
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
}`,Cb=`#define STANDARD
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
}`,Pb=`#define TOON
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
}`,Lb=`#define TOON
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
}`,Ib=`uniform float size;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,kb=`#include <common>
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
}`,Db=`uniform vec3 color;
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
}`,Ub=`uniform float rotation;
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
}`,Ob=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:rx,alphahash_pars_fragment:ax,alphamap_fragment:ox,alphamap_pars_fragment:lx,alphatest_fragment:cx,alphatest_pars_fragment:hx,aomap_fragment:dx,aomap_pars_fragment:ux,batching_pars_vertex:fx,batching_vertex:px,begin_vertex:mx,beginnormal_vertex:gx,bsdfs:vx,iridescence_fragment:_x,bumpmap_pars_fragment:xx,clipping_planes_fragment:yx,clipping_planes_pars_fragment:bx,clipping_planes_pars_vertex:Mx,clipping_planes_vertex:Sx,color_fragment:wx,color_pars_fragment:Ex,color_pars_vertex:Tx,color_vertex:Ax,common:Rx,defaultnormal_vertex:Cx,displacementmap_pars_vertex:Px,displacementmap_vertex:Lx,emissivemap_fragment:Ix,emissivemap_pars_fragment:Nx,colorspace_fragment:kx,colorspace_pars_fragment:Dx,envmap_fragment:Ux,envmap_common_pars_fragment:Ox,envmap_pars_fragment:Fx,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Kx,envmap_vertex:zx,fog_vertex:Hx,fog_pars_vertex:Gx,fog_fragment:Vx,fog_pars_fragment:Wx,gradientmap_pars_fragment:Xx,lightmap_pars_fragment:$x,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Zx,lights_pars_begin:Yx,lights_toon_fragment:Jx,lights_toon_pars_fragment:jx,lights_phong_fragment:Qx,lights_phong_pars_fragment:ey,lights_physical_fragment:ty,lights_physical_pars_fragment:ny,lights_fragment_begin:iy,lights_fragment_maps:sy,lights_fragment_end:ry,lightprobes_pars_fragment:ay,logdepthbuf_fragment:oy,logdepthbuf_pars_fragment:ly,logdepthbuf_pars_vertex:cy,logdepthbuf_vertex:hy,map_fragment:dy,map_pars_fragment:uy,map_particle_fragment:fy,map_particle_pars_fragment:py,metalnessmap_fragment:my,metalnessmap_pars_fragment:gy,morphinstance_vertex:vy,morphcolor_vertex:_y,morphnormal_vertex:xy,morphtarget_pars_vertex:yy,morphtarget_vertex:by,normal_fragment_begin:My,normal_fragment_maps:Sy,normal_pars_fragment:wy,normal_pars_vertex:Ey,normal_vertex:Ty,normalmap_pars_fragment:Ay,clearcoat_normal_fragment_begin:Ry,clearcoat_normal_fragment_maps:Cy,clearcoat_pars_fragment:Py,iridescence_pars_fragment:Ly,opaque_fragment:Iy,packing:Ny,premultiplied_alpha_fragment:ky,project_vertex:Dy,dithering_fragment:Uy,dithering_pars_fragment:Oy,roughnessmap_fragment:Fy,roughnessmap_pars_fragment:By,shadowmap_pars_fragment:zy,shadowmap_pars_vertex:Hy,shadowmap_vertex:Gy,shadowmask_pars_fragment:Vy,skinbase_vertex:Wy,skinning_pars_vertex:Xy,skinning_vertex:$y,skinnormal_vertex:qy,specularmap_fragment:Zy,specularmap_pars_fragment:Yy,tonemapping_fragment:Ky,tonemapping_pars_fragment:Jy,transmission_fragment:jy,transmission_pars_fragment:Qy,uv_pars_fragment:eb,uv_pars_vertex:tb,uv_vertex:nb,worldpos_vertex:ib,background_vert:sb,background_frag:rb,backgroundCube_vert:ab,backgroundCube_frag:ob,cube_vert:lb,cube_frag:cb,depth_vert:hb,depth_frag:db,distance_vert:ub,distance_frag:fb,equirect_vert:pb,equirect_frag:mb,linedashed_vert:gb,linedashed_frag:vb,meshbasic_vert:_b,meshbasic_frag:xb,meshlambert_vert:yb,meshlambert_frag:bb,meshmatcap_vert:Mb,meshmatcap_frag:Sb,meshnormal_vert:wb,meshnormal_frag:Eb,meshphong_vert:Tb,meshphong_frag:Ab,meshphysical_vert:Rb,meshphysical_frag:Cb,meshtoon_vert:Pb,meshtoon_frag:Lb,points_vert:Ib,points_frag:Nb,shadow_vert:kb,shadow_frag:Db,sprite_vert:Ub,sprite_frag:Ob},Ne={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Kn={basic:{uniforms:fn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:fn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:fn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:fn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:fn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:fn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:fn([Ne.points,Ne.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:fn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:fn([Ne.common,Ne.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:fn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:fn([Ne.sprite,Ne.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:fn([Ne.common,Ne.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:fn([Ne.lights,Ne.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Kn.physical={uniforms:fn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const lo={r:0,b:0,g:0},Fb=new ht,fm=new st;fm.set(-1,0,0,0,1,0,0,0,1);function Bb(i,e,t,n,s,r){const a=new nt(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){const x=y.backgroundBlurriness>0;b=e.get(b,x)}return b}function p(y){let b=!1;const x=f(y);x===null?m(a,o):x&&x.isColor&&(m(x,1),b=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,b){const x=f(b);x&&x.isCubeTexture?(c===void 0&&(c=new si(new ya(1,1,1),new Ds({name:"BackgroundCubeMaterial",uniforms:br(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fm),c.material.toneMapped=ft.getTransfer(x.colorSpace)!==bt,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new si(new al(2,2),new Ds({name:"BackgroundMaterial",uniforms:br(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ft.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(lo,am(i)),t.buffers.color.setClear(lo.r,lo.g,lo.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:v,dispose:g}}function zb(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(N,z,W,I,V){let Z=!1;const X=d(N,I,W,z);r!==X&&(r=X,c(r.object)),Z=f(N,I,W,V),Z&&p(N,I,W,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,x(N,z,W,I),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,z,W,I){const V=I.wireframe===!0;let Z=n[z.id];Z===void 0&&(Z={},n[z.id]=Z);const X=N.isInstancedMesh===!0?N.id:0;let pe=Z[X];pe===void 0&&(pe={},Z[X]=pe);let Q=pe[W.id];Q===void 0&&(Q={},pe[W.id]=Q);let oe=Q[V];return oe===void 0&&(oe=u(l()),Q[V]=oe),oe}function u(N){const z=[],W=[],I=[];for(let V=0;V<t;V++)z[V]=0,W[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:W,attributeDivisors:I,object:N,attributes:{},index:null}}function f(N,z,W,I){const V=r.attributes,Z=z.attributes;let X=0;const pe=W.getAttributes();for(const Q in pe)if(pe[Q].location>=0){const ue=V[Q];let ke=Z[Q];if(ke===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(ke=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(ke=N.instanceColor)),ue===void 0||ue.attribute!==ke||ke&&ue.data!==ke.data)return!0;X++}return r.attributesNum!==X||r.index!==I}function p(N,z,W,I){const V={},Z=z.attributes;let X=0;const pe=W.getAttributes();for(const Q in pe)if(pe[Q].location>=0){let ue=Z[Q];ue===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(ue=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(ue=N.instanceColor));const ke={};ke.attribute=ue,ue&&ue.data&&(ke.data=ue.data),V[Q]=ke,X++}r.attributes=V,r.attributesNum=X,r.index=I}function v(){const N=r.newAttributes;for(let z=0,W=N.length;z<W;z++)N[z]=0}function m(N){g(N,0)}function g(N,z){const W=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;W[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),V[N]!==z&&(i.vertexAttribDivisor(N,z),V[N]=z)}function y(){const N=r.newAttributes,z=r.enabledAttributes;for(let W=0,I=z.length;W<I;W++)z[W]!==N[W]&&(i.disableVertexAttribArray(W),z[W]=0)}function b(N,z,W,I,V,Z,X){X===!0?i.vertexAttribIPointer(N,z,W,V,Z):i.vertexAttribPointer(N,z,W,I,V,Z)}function x(N,z,W,I){v();const V=I.attributes,Z=W.getAttributes(),X=z.defaultAttributeValues;for(const pe in Z){const Q=Z[pe];if(Q.location>=0){let oe=V[pe];if(oe===void 0&&(pe==="instanceMatrix"&&N.instanceMatrix&&(oe=N.instanceMatrix),pe==="instanceColor"&&N.instanceColor&&(oe=N.instanceColor)),oe!==void 0){const ue=oe.normalized,ke=oe.itemSize,Xe=e.get(oe);if(Xe===void 0)continue;const ne=Xe.buffer,Ae=Xe.type,k=Xe.bytesPerElement,G=Ae===i.INT||Ae===i.UNSIGNED_INT||oe.gpuType===Nh;if(oe.isInterleavedBufferAttribute){const D=oe.data,F=D.isInterleavedBuffer===!0?D.stride:D.itemSize,le=oe.offset;if(D.isInstancedInterleavedBuffer||D.isInstancedBufferAttribute){for(let te=0;te<Q.locationSize;te++)g(Q.location+te,D.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let te=0;te<Q.locationSize;te++)m(Q.location+te);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let te=0;te<Q.locationSize;te++)b(Q.location+te,ke/Q.locationSize,Ae,ue,F*k,(le+ke/Q.locationSize*te)*k,G)}else{if(oe.isInstancedBufferAttribute){for(let D=0;D<Q.locationSize;D++)g(Q.location+D,oe.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let D=0;D<Q.locationSize;D++)m(Q.location+D);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let D=0;D<Q.locationSize;D++)b(Q.location+D,ke/Q.locationSize,Ae,ue,ke*k,ke/Q.locationSize*D*k,G)}}else if(X!==void 0){const ue=X[pe];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(Q.location,ue);break;case 3:i.vertexAttrib3fv(Q.location,ue);break;case 4:i.vertexAttrib4fv(Q.location,ue);break;default:i.vertexAttrib1fv(Q.location,ue)}}}}y()}function A(){P();for(const N in n){const z=n[N];for(const W in z){const I=z[W];for(const V in I){const Z=I[V];for(const X in Z)h(Z[X].object),delete Z[X];delete I[V]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;const z=n[N.id];for(const W in z){const I=z[W];for(const V in I){const Z=I[V];for(const X in Z)h(Z[X].object),delete Z[X];delete I[V]}}delete n[N.id]}function _(N){for(const z in n){const W=n[z];for(const I in W){const V=W[I];if(V[N.id]===void 0)continue;const Z=V[N.id];for(const X in Z)h(Z[X].object),delete Z[X];delete V[N.id]}}}function w(N){for(const z in n){const W=n[z],I=N.isInstancedMesh===!0?N.id:0,V=W[I];if(V!==void 0){for(const Z in V){const X=V[Z];for(const pe in X)h(X[pe].object),delete X[pe];delete V[Z]}delete W[I],Object.keys(W).length===0&&delete n[z]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Hb(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Fn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const w=_===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==wn&&_!==Ln&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:A,samples:S}}function Vb(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new qi,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,b=y*4;let x=g.clippingState||null;l.value=x,x=h(p,u,b,f);for(let A=0;A!==b;++A)x[A]=t[A];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,x=f;b!==v;++b,x+=4)a.copy(d[b]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class ed extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Op(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ya(5,5,5),r=new Ds({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:hr});r.uniforms.tEquirect.value=t;const a=new si(s,r),o=t.minFilter;return t.minFilter===Ji&&(t.minFilter=_n),new lh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Fu=256,Wb=3,Xb=20,pm=256,mm=16,$b=3,qb=new O,Zb=new nt;class Xo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lh(1,10,null),this._boxMesh=new si(new ya(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=qb}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Zb));const m=new lh(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fu,Tp(e))}_fromTexture(e,t){e.mapping===gr||e.mapping===oa?this._setSize(e.image.length===0?Fu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Bu(e,!1,!1),n=Math.log2(e)-Wb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===gr||e.mapping===oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yb(),this._integrationMaterial=Kb());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/mm);for(let a=0;a<=n;a++){const o=Xo.lodToRoughness(a,n);if(a>n-$b)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(pm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jb());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Bu(i,e,t){return new ed(i,{minFilter:Ji,generateMipmaps:e,type:ii,colorSpace:Bo,depthBuffer:t})}function Sa(i,e,t){return new Ds({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:xn,blending:hr,depthTest:!1,depthWrite:!1})}function Yb(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pm}u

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
	`)}function Kb(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mm}},`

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
	`)}function Jb(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xb}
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
	`)}function zu(){return Sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hu(){return Sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===wl||f===El)if(e.has(u)){const p=e.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new ed(p.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===wl||f===El,v=f===gr||f===oa;if(p||v){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Xo(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const y=u.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Xo(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===wl?u.mapping=gr:f===El&&(u.mapping=oa),u}function l(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Qb(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&dr("WebGLRenderer: "+n+" extension not supported."),s}}}function eM(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)e.update(v[m],i.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?Np:Ip,x=new b(Math.ceil(y/3)*6,1),A=x.array;if(v!==null){const _=v.array;g=v.version;for(let w=0,P=0;w<y;w+=3){const R=_[w+0],N=_[w+1],z=_[w+2];A[P++]=R,A[P++]=N,A[P++]=N,A[P++]=z,A[P++]=z,A[P++]=R}}else{g=m.version;for(let _=0,w=0;_<y;_+=3){const P=_+0,R=_+1,N=_+2;A[w++]=P,A[w++]=R,A[w++]=R,A[w++]=N,A[w++]=N,A[w++]=P}}x.version=g;const S=r.get(p);S&&e.remove(S),r.set(p,x)}function u(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function tM(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function nM(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function iM(i,e,t){const n=new WeakMap,s=new At;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let x=o.attributes.position.count*b,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const S=new Float32Array(x*A*4*d),_=new Ap(S,x,A,d);_.type=Ln,_.needsUpdate=!0;const w=b*4;for(let R=0;R<d;R++){const N=m[R],z=g[R],W=y[R],I=x*A*4*R;for(let V=0;V<N.count;V++){const Z=V*w;f===!0&&(s.fromBufferAttribute(N,V),S[I+Z+0]=s.x,S[I+Z+1]=s.y,S[I+Z+2]=s.z,S[I+Z+3]=0),p===!0&&(s.fromBufferAttribute(z,V),S[I+Z+4]=s.x,S[I+Z+5]=s.y,S[I+Z+6]=s.z,S[I+Z+7]=0),v===!0&&(s.fromBufferAttribute(W,V),S[I+Z+8]=s.x,S[I+Z+9]=s.y,S[I+Z+10]=s.z,S[I+Z+11]=W.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new be(x,A)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sM(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const rM={[op]:"LINEAR_TONE_MAPPING",[lp]:"REINHARD_TONE_MAPPING",[cp]:"CINEON_TONE_MAPPING",[hp]:"ACES_FILMIC_TONE_MAPPING",[up]:"AGX_TONE_MAPPING",[fp]:"NEUTRAL_TONE_MAPPING",[dp]:"CUSTOM_TONE_MAPPING"};function aM(i,e,t,n,s,r){const a=new ei(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Xt;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));const d=new E_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new si(h,d),f=new dm(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,y=null,b=[],x=!1;this.setSize=function(A,S){a.setSize(A,S),o!==null&&o.setSize(A,S),l!==null&&l.setSize(A,S);for(let _=0;_<b.length;_++){const w=b[_];w.setSize&&w.setSize(A,S)}},this.setEffects=function(A){b=A,x=b.length>0&&b[0].isRenderPass===!0;const S=a.width,_=a.height;b.length>0&&o===null&&(o=new ei(S,_,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new ei(S,_,{type:ii,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&b.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new xr(S,_),r===!0&&(c.format=ji,c.type=vr)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<b.length;P++){const R=b[P];R.setSize&&R.setSize(S,_),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,S){if(m||A.toneMapping===Ei&&b.length===0)return!1;if(y=S,S!==null){const _=S.width,w=S.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return x===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=Ei,!0},this.hasRenderPass=function(){return x},this.end=function(A,S){A.toneMapping=g,m=!0;let _=a,w=o;for(let P=0;P<b.length;P++){const R=b[P];R.enabled!==!1&&(R.render(A,w,_,S),R.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(p!==A.outputColorSpace||v!==A.toneMapping){p=A.outputColorSpace,v=A.toneMapping,d.defines={},ft.getTransfer(p)===bt&&(d.defines.SRGB_TRANSFER="");const P=rM[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const gm=new en,vm=new xr(1,1),_m=new Fp(1),xm=new Ap,ym=new xv,bm=new Op,Gu=[],Vu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),$u=new Float32Array(4);function Tr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ll(i,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function oM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function cM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function hM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function dM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;$u.set(n),i.uniformMatrix2fv(this.addr,!1,$u),Wt(t,n)}}function uM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Xu.set(n),i.uniformMatrix3fv(this.addr,!1,Xu),Wt(t,n)}}function fM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Wu.set(n),i.uniformMatrix4fv(this.addr,!1,Wu),Wt(t,n)}}function pM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function gM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function vM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function _M(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function yM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function bM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function cl(i){return i.version===0&&(i.compareFunction=Sp,i.needsUpdate=!0),i}function MM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cl(vm):r=gm,t.setTexture2D(e||r,s)}function SM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ym,s)}function wM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cl(_m):r=bm,t.setTextureCube(e||r,s)}function EM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xm,s)}function TM(i){switch(i){case 5126:return oM;case 35664:return lM;case 35665:return cM;case 35666:return hM;case 35674:return dM;case 35675:return uM;case 35676:return fM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return vM;case 5125:return _M;case 36294:return xM;case 36295:return yM;case 36296:return bM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return wM;case 36289:case 36303:case 36311:case 36292:return EM}}function AM(i,e){i.uniform1fv(this.addr,e)}function RM(i,e){const t=Tr(e,this.size,2);i.uniform2fv(this.addr,t)}function CM(i,e){const t=Tr(e,this.size,3);i.uniform3fv(this.addr,t)}function PM(i,e){const t=Tr(e,this.size,4);i.uniform4fv(this.addr,t)}function LM(i,e){const t=Tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function IM(i,e){const t=Tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function NM(i,e){const t=Tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kM(i,e){i.uniform1iv(this.addr,e)}function DM(i,e){i.uniform2iv(this.addr,e)}function UM(i,e){i.uniform3iv(this.addr,e)}function OM(i,e){i.uniform4iv(this.addr,e)}function FM(i,e){i.uniform1uiv(this.addr,e)}function BM(i,e){i.uniform2uiv(this.addr,e)}function zM(i,e){i.uniform3uiv(this.addr,e)}function HM(i,e){i.uniform4uiv(this.addr,e)}function GM(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cl(vm):a=gm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function VM(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ym,r[a])}function WM(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cl(_m):a=bm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function XM(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xm,r[a])}function $M(i){switch(i){case 5126:return AM;case 35664:return RM;case 35665:return CM;case 35666:return PM;case 35674:return LM;case 35675:return IM;case 35676:return NM;case 5124:case 35670:return kM;case 35667:case 35671:return DM;case 35668:case 35672:return UM;case 35669:case 35673:return OM;case 5125:return FM;case 36294:return BM;case 36295:return zM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return XM}}class qM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=TM(t.type)}}class ZM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$M(t.type)}}class YM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ic=/(\w+)(\])?(\[|\.)?/g;function qu(i,e){i.seq.push(e),i.map[e.id]=e}function KM(i,e,t){const n=i.name,s=n.length;for(ic.lastIndex=0;;){const r=ic.exec(n),a=ic.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qu(t,c===void 0?new qM(o,i,e):new ZM(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new YM(o),qu(t,d)),t=d}}}class Eo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);KM(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Zu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const JM=37297;let jM=0;function QM(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Yu=new st;function eS(i){ft._getMatrix(Yu,ft.workingColorSpace,i);const e=`mat3( ${Yu.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case zo:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ku(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+QM(i.getShaderSource(e),o)}else return r}function tS(i,e){const t=eS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const nS={[op]:"Linear",[lp]:"Reinhard",[cp]:"Cineon",[hp]:"ACESFilmic",[up]:"AgX",[fp]:"Neutral",[dp]:"Custom"};function iS(i,e){const t=nS[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const co=new O;function sS(){ft.getLuminanceCoefficients(co);const i=co.x.toFixed(4),e=co.y.toFixed(4),t=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function aS(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function oS(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qr(i){return i!==""}function Ju(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ju(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(lS,cS)}function cS(i,e){const t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ch(t)}const hS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(i){return i.replace(hS,dS)}function dS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const uS={[yo]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function fS(i){return uS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const pS={[oa]:"ENVMAP_MODE_REFRACTION"};function mS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const gS={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[D0]:"ENVMAP_BLENDING_MIX",[U0]:"ENVMAP_BLENDING_ADD"};function vS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gS[i.combine]||"ENVMAP_BLENDING_NONE"}function _S(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=fS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=mS(t),d=vS(t),u=rS(t),f=aS(r),p=s.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qr).join(`
`),m.length>0&&(m+=`
`)):(v=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),m=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ei?iS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,tS("linearToOutputTexel",t.outputColorSpace),sS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),a=ch(a),a=Ju(a,t),a=ju(a,t),o=ch(o),o=Ju(o,t),o=ju(o,t),a=Qu(a),o=Qu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+v+a,b=g+m+o,x=Zu(s,s.VERTEX_SHADER,y),A=Zu(s,s.FRAGMENT_SHADER,b);s.attachShader(p,x),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(x)||"",W=s.getShaderInfoLog(A)||"",I=N.trim(),V=z.trim(),Z=W.trim();let X=!0,pe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,A);else{const Q=Ku(s,x,"vertex"),oe=Ku(s,A,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+Q+`
`+oe)}else I!==""?We("WebGLProgram: Program Info Log:",I):(V===""||Z==="")&&(pe=!1);pe&&(R.diagnostics={runnable:X,programLog:I,vertexShader:{log:V,prefix:v},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(x),s.deleteShader(A),_=new Eo(s,p),w=oS(s,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,JM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=A,this}let xS=0;class yS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new bS(e),t.set(e,n)),n}}class bS{constructor(e){this.id=xS++,this.code=e,this.usedTimes=0}}function MS(i){return i===Ns||i===Do||i===Uo}function SS(i,e,t,n,s,r){const a=new Rp,o=new yS,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,P,R,N,z){const W=R.fog,I=N.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||V,Z),pe=u[_.type];let Q=n.precision;_.precision!==null&&(Q=n.getMaxPrecision(_.precision),Q!==_.precision&&We("WebGLProgram.getParameters:",_.precision,"not supported, using",Q,"instead."));const oe=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ue=oe!==void 0?oe.length:0;let ke=0;I.morphAttributes.position!==void 0&&(ke=1),I.morphAttributes.normal!==void 0&&(ke=2),I.morphAttributes.color!==void 0&&(ke=3);let Xe,ne,Ae,k;if(pe){const _e=Kn[pe];Xe=_e.vertexShader,ne=_e.fragmentShader}else{Xe=_.vertexShader,ne=_.fragmentShader;const _e=o.getVertexShaderStage(_),Ge=o.getFragmentShaderStage(_);o.update(_,_e,Ge),Ae=_e.id,k=Ge.id}const G=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),F=N.isInstancedMesh===!0,le=N.isBatchedMesh===!0,te=!!_.map,de=!!_.matcap,xe=!!X,K=xe&&X.isPMREMTexture===!0,fe=!!_.aoMap,ce=!!_.lightMap,we=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,Pe=!!_.displacementMap,Me=!!_.emissiveMap,Fe=!!_.metalnessMap,Ze=!!_.roughnessMap,it=_.anisotropy>0,U=_.clearcoat>0,Mt=_.diffuseRoughness>0,Ye=_.dispersion>0,vt=_.retroreflectivity>0,ye=_.iridescence>0,yt=_.sheen>0,qe=_.transmission>0,Je=it&&!!_.anisotropyMap,C=U&&!!_.clearcoatMap,M=U&&!!_.clearcoatNormalMap,$=U&&!!_.clearcoatRoughnessMap,ve=Mt&&!!_.diffuseRoughnessMap,he=ye&&!!_.iridescenceMap,Se=ye&&!!_.iridescenceThicknessMap,Te=yt&&!!_.sheenColorMap,se=yt&&!!_.sheenRoughnessMap,ae=!!_.specularMap,Ee=!!_.specularColorMap,T=!!_.specularIntensityMap,L=qe&&!!_.transmissionMap,H=qe&&!!_.thicknessMap,j=!!_.gradientMap,re=!!_.alphaMap,ie=_.alphaTest>0,ge=!!_.alphaHash,Ue=!!_.extensions;let J=Ei;_.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(J=i.toneMapping);const Le=K?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ie={shaderID:pe,shaderType:_.type,shaderName:_.name,vertexShader:Xe,fragmentShader:ne,defines:_.defines,customVertexShaderID:Ae,customFragmentShaderID:k,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Q,batching:le,batchingColor:le&&N._colorsTexture!==null,instancing:F,instancingColor:F&&N.instanceColor!==null,instancingMorph:F&&N.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:te,matcap:de,envMap:xe,envMapMode:xe&&X.mapping,envMapPMREM:K,envMapMaxLod:K?Le.length-1:null,envMapSize:K?Le[0].width:null,aoMap:fe,lightMap:ce,bumpMap:we,normalMap:me,displacementMap:Pe,emissiveMap:Me,normalMapObjectSpace:me&&_.normalMapType===H0,normalMapTangentSpace:me&&_.normalMapType===Fo,packedNormalMap:me&&_.normalMapType===Fo&&MS(_.normalMap.format),metalnessMap:Fe,roughnessMap:Ze,anisotropy:it,anisotropyMap:Je,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:$,diffuseRoughness:Mt,diffuseRoughnessMap:ve,dispersion:Ye,retroreflection:vt,iridescence:ye,iridescenceMap:he,iridescenceThicknessMap:Se,sheen:yt,sheenColorMap:Te,sheenRoughnessMap:se,specularMap:ae,specularColorMap:Ee,specularIntensityMap:T,transmission:qe,transmissionMap:L,thicknessMap:H,gradientMap:j,opaque:_.transparent===!1&&_.blending===Kr&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:ie,alphaHash:ge,combine:_.combine,mapUv:te&&f(_.map.channel),aoMapUv:fe&&f(_.aoMap.channel),lightMapUv:ce&&f(_.lightMap.channel),bumpMapUv:we&&f(_.bumpMap.channel),normalMapUv:me&&f(_.normalMap.channel),displacementMapUv:Pe&&f(_.displacementMap.channel),emissiveMapUv:Me&&f(_.emissiveMap.channel),metalnessMapUv:Fe&&f(_.metalnessMap.channel),roughnessMapUv:Ze&&f(_.roughnessMap.channel),anisotropyMapUv:Je&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(_.sheenRoughnessMap.channel),specularMapUv:ae&&f(_.specularMap.channel),specularColorMapUv:Ee&&f(_.specularColorMap.channel),specularIntensityMapUv:T&&f(_.specularIntensityMap.channel),transmissionMapUv:L&&f(_.transmissionMap.channel),thicknessMapUv:H&&f(_.thicknessMap.channel),alphaMapUv:re&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(me||it),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(te||re),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:D,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:ke,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:z.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:J,decodeVideoTexture:te&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===bt,decodeVideoTextureEmissive:Me&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_i,flipSided:_.side===xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ue&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&_.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function v(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){const w=u[_.type];let P;if(w){const R=Kn[w];P=M_.clone(R.uniforms)}else P=_.uniforms;return P}function b(_,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new _S(i,w,_,s),c.push(P),h.set(w,P)),P}function x(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:A,programs:c,dispose:S}}function wS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ES(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function tf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,m,g){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=m,y.group=g),e++,y}function l(u,f,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);const b=o(u,f,p,v,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(u,f,p,v,m,g){const y=o(u,f,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||ES),n.length>1&&n.sort(f||tf),s.length>1&&s.sort(f||tf)}function d(){for(let u=e,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function TS(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new nf,i.set(n,[a])):s>=r.length?(a=new nf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function AS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new nt};break;case"SpotLight":t={position:new O,direction:new O,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function RS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let CS=0;function PS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function LS(i){const e=new AS,t=RS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const s=new O,r=new ht,a=new ht;function o(c){let h=0,d=0,u=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,y=0,b=0,x=0,A=0,S=0,_=0,w=0,P=0,R=0;c.sort(PS);for(let z=0,W=c.length;z<W;z++){const I=c[z],V=I.color,Z=I.intensity,X=I.distance;let pe=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ns?pe=I.shadow.map.texture:pe=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*Z,d+=V.g*Z,u+=V.b*Z;else if(I.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(I.sh.coefficients[Q],Z);R++}else if(I.isSunLight){const Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const oe=I.shadow,ue=t.get(I);ue.shadowIntensity=oe.intensity,ue.shadowBias=oe.bias,ue.shadowNormalBias=oe.normalBias,ue.shadowRadius=oe.radius,ue.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),n.sunShadow[p]=ue,n.sunShadowMap[p]=pe;const ke=oe.getViewportCount();for(let Xe=0;Xe<ke;Xe++)n.sunShadowMatrix[v+Xe]=oe.getMatrix(Xe),n.sunShadowCascade[v+Xe]=oe._cascadeData[Xe];v+=ke,p++}n.sun[f]=Q,f++}else if(I.isDirectionalLight){const Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const oe=I.shadow,ue=t.get(I);ue.shadowIntensity=oe.intensity,ue.shadowBias=oe.bias,ue.shadowNormalBias=oe.normalBias,ue.shadowRadius=oe.radius,ue.shadowMapSize=oe.mapSize,n.directionalShadow[m]=ue,n.directionalShadowMap[m]=pe,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=Q,m++}else if(I.isSpotLight){const Q=e.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(V).multiplyScalar(Z),Q.distance=X,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[y]=Q;const oe=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,oe.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[y]=oe.matrix,I.castShadow){const ue=t.get(I);ue.shadowIntensity=oe.intensity,ue.shadowBias=oe.bias,ue.shadowNormalBias=oe.normalBias,ue.shadowRadius=oe.radius,ue.shadowMapSize=oe.mapSize,n.spotShadow[y]=ue,n.spotShadowMap[y]=pe,_++}y++}else if(I.isRectAreaLight){const Q=e.get(I);Q.color.copy(V).multiplyScalar(Z),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=Q,b++}else if(I.isPointLight){const Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){const oe=I.shadow,ue=t.get(I);ue.shadowIntensity=oe.intensity,ue.shadowBias=oe.bias,ue.shadowNormalBias=oe.normalBias,ue.shadowRadius=oe.radius,ue.shadowMapSize=oe.mapSize,ue.shadowCameraNear=oe.camera.near,ue.shadowCameraFar=oe.camera.far,n.pointShadow[g]=ue,n.pointShadowMap[g]=pe,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=Q,g++}else if(I.isHemisphereLight){const Q=e.get(I);Q.skyColor.copy(I.color).multiplyScalar(Z),Q.groundColor.copy(I.groundColor).multiplyScalar(Z),n.hemi[x]=Q,x++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==y||N.rectAreaLength!==b||N.hemiLength!==x||N.numSunShadows!==p||N.numDirectionalShadows!==A||N.numPointShadows!==S||N.numSpotShadows!==_||N.numSpotMaps!==w||N.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,N.sunLength=f,N.directionalLength=m,N.pointLength=g,N.spotLength=y,N.rectAreaLength=b,N.hemiLength=x,N.numSunShadows=p,N.numDirectionalShadows=A,N.numPointShadows=S,N.numSpotShadows=_,N.numSpotMaps=w,N.numLightProbes=R,n.version=CS++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){const x=c[y];if(x.isSunLight){const A=n.sun[d];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(g),d++}else if(x.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(x.isSpotLight){const A=n.spot[p];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(x.isRectAreaLight){const A=n.rectArea[v];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function sf(i){const e=new LS(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function IS(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new sf(i),e.set(s,[o])):r>=a.length?(o=new sf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const NS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kS=`uniform sampler2D shadow_pass;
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
}`,DS=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],US=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],rf=new ht,Gr=new O,sc=new O;function OS(i,e,t){let n=new da;const s=new be,r=new be,a=new At,o=new A_,l=new R_,c={},h=t.maxTextureSize,d={[Is]:xn,[xn]:Is,[_i]:_i},u=new Ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:NS,fragmentShader:kS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new Xt;p.setAttribute("position",new Ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new si(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let g=this.type;this.render=function(S,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===g0&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yo);const P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(hr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const W=g!==this.type;W&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=S.length;I<V;I++){const Z=S[I],X=Z.shadow;if(X===void 0){We("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const pe=X.getFrameExtents();s.multiply(pe),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,X.mapSize.y=r.y));const Q=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Q,X.map===null||W===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Wr){if(Z.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ei(s.x,s.y,{format:Ns,type:ii,minFilter:_n,magFilter:_n,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new xr(s.x,s.y,Ln),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=ls,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qt,X.map.depthTexture.magFilter=Qt}else Z.isPointLight?(X.map=new ed(s.x),X.map.depthTexture=new Fp(s.x,ni)):(X.map=new ei(s.x,s.y),X.map.depthTexture=new xr(s.x,s.y,ni)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=ls,this.type===yo?(X.map.depthTexture.compareFunction=Q?Mp:bp,X.map.depthTexture.minFilter=_n,X.map.depthTexture.magFilter=_n):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qt,X.map.depthTexture.magFilter=Qt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);const oe=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,w);const ue=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let ke=0;ke<oe;ke++){const Xe=X.getCamera(ke);if(Z.isPointLight){const ne=X.camera,Ae=X.matrix,k=Z.distance||ne.far;k!==ne.far&&(ne.far=k,ne.updateProjectionMatrix()),Gr.setFromMatrixPosition(Z.matrixWorld),ne.position.copy(Gr),sc.copy(ne.position),sc.add(DS[ke]),ne.up.copy(US[ke]),ne.lookAt(sc),ne.updateMatrixWorld(),Ae.makeTranslation(-Gr.x,-Gr.y,-Gr.z),rf.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),X._frustum.setFromProjectionMatrix(rf,ne.coordinateSystem,ne.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,ke),i.clear();else{ke===0&&(i.setRenderTarget(X.map),i.clear());const ne=X.getViewport(ke);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),z.viewport(a)}n=X.getFrustum(ke),x(_,w,Xe,Z,ue,this.type)}X.isPointLightShadow!==!0&&this.type===Wr&&y(X,w),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,N)};function y(S,_){const w=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new ei(s.x,s.y,{format:Ns,type:ii}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,w,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,w,f,v,null)}function b(S,_,w,P){let R=null;const N=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const z=R.uuid,W=_.uuid;let I=c[z];I===void 0&&(I={},c[z]=I);let V=I[W];V===void 0&&(V=R.clone(),I[W]=V,_.addEventListener("dispose",A)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,P===Wr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const z=i.properties.get(R);z.light=w}return R}function x(S,_,w,P,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Wr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const I=e.update(S),V=S.material;if(Array.isArray(V)){const Z=I.groups;for(let X=0,pe=Z.length;X<pe;X++){const Q=Z[X],oe=V[Q.materialIndex];if(oe&&oe.visible){const ue=b(S,oe,P,N);S.onBeforeShadow(i,S,_,w,I,ue,Q),i.renderBufferDirect(w,null,I,ue,S,Q),S.onAfterShadow(i,S,_,w,I,ue,Q)}}}else if(V.visible){const Z=b(S,V,P,N);S.onBeforeShadow(i,S,_,w,I,Z,null),i.renderBufferDirect(w,null,I,Z,S,null),S.onAfterShadow(i,S,_,w,I,Z,null)}}const W=S.children;for(let I=0,V=W.length;I<V;I++)x(W[I],_,w,P,R,N)}function A(S){S.target.removeEventListener("dispose",A);for(const w in c){const P=c[w],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function FS(i,e){function t(){let T=!1;const L=new At;let H=null;const j=new At(0,0,0,0);return{setMask:function(re){H!==re&&!T&&(i.colorMask(re,re,re,re),H=re)},setLocked:function(re){T=re},setClear:function(re,ie,ge,Ue,J){J===!0&&(re*=Ue,ie*=Ue,ge*=Ue),L.set(re,ie,ge,Ue),j.equals(L)===!1&&(i.clearColor(re,ie,ge,Ue),j.copy(L))},reset:function(){T=!1,H=null,j.set(-1,0,0,0)}}}function n(){let T=!1,L=!1,H=null,j=null,re=null;return{setReversed:function(ie){if(L!==ie){const ge=e.get("EXT_clip_control");ie?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),L=ie;const Ue=re;re=null,this.setClear(Ue)}},getReversed:function(){return L},setTest:function(ie){ie?D(i.DEPTH_TEST):F(i.DEPTH_TEST)},setMask:function(ie){H!==ie&&!T&&(i.depthMask(ie),H=ie)},setFunc:function(ie){if(L&&(ie=j0[ie]),j!==ie){switch(ie){case xc:i.depthFunc(i.NEVER);break;case yc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case aa:i.depthFunc(i.LEQUAL);break;case Mc:i.depthFunc(i.EQUAL);break;case Sc:i.depthFunc(i.GEQUAL);break;case wc:i.depthFunc(i.GREATER);break;case Ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ie}},setLocked:function(ie){T=ie},setClear:function(ie){re!==ie&&(re=ie,L&&(ie=1-ie),i.clearDepth(ie))},reset:function(){T=!1,H=null,j=null,re=null,L=!1}}}function s(){let T=!1,L=null,H=null,j=null,re=null,ie=null,ge=null,Ue=null,J=null;return{setTest:function(Le){T||(Le?D(i.STENCIL_TEST):F(i.STENCIL_TEST))},setMask:function(Le){L!==Le&&!T&&(i.stencilMask(Le),L=Le)},setFunc:function(Le,Ie,_e){(H!==Le||j!==Ie||re!==_e)&&(i.stencilFunc(Le,Ie,_e),H=Le,j=Ie,re=_e)},setOp:function(Le,Ie,_e){(ie!==Le||ge!==Ie||Ue!==_e)&&(i.stencilOp(Le,Ie,_e),ie=Le,ge=Ie,Ue=_e)},setLocked:function(Le){T=Le},setClear:function(Le){J!==Le&&(i.clearStencil(Le),J=Le)},reset:function(){T=!1,L=null,H=null,j=null,re=null,ie=null,ge=null,Ue=null,J=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,b=null,x=null,A=null,S=null,_=null,w=new nt(0,0,0),P=0,R=!1,N=null,z=null,W=null,I=null,V=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,pe=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=pe>=1):Q.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=pe>=2);let oe=null,ue={};const ke=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),ne=new At().fromArray(ke),Ae=new At().fromArray(Xe);function k(T,L,H,j){const re=new Uint8Array(4),ie=i.createTexture();i.bindTexture(T,ie),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<H;ge++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(L,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(L+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return ie}const G={};G[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),D(i.DEPTH_TEST),a.setFunc(aa),we(!1),me(Nd),D(i.CULL_FACE),fe(hr);function D(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function F(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function le(T,L){return u[T]!==L?(i.bindFramebuffer(T,L),u[T]=L,T===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=L),T===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=L),!0):!1}function te(T,L){let H=p,j=!1;if(T){H=f.get(L),H===void 0&&(H=[],f.set(L,H));const re=T.textures;if(H.length!==re.length||H[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,ge=re.length;ie<ge;ie++)H[ie]=i.COLOR_ATTACHMENT0+ie;H.length=re.length,j=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,j=!0);j&&i.drawBuffers(H)}function de(T){return v!==T?(i.useProgram(T),v=T,!0):!1}const xe={[tr]:i.FUNC_ADD,[_0]:i.FUNC_SUBTRACT,[x0]:i.FUNC_REVERSE_SUBTRACT};xe[y0]=i.MIN,xe[b0]=i.MAX;const K={[M0]:i.ZERO,[S0]:i.ONE,[w0]:i.SRC_COLOR,[rp]:i.SRC_ALPHA,[P0]:i.SRC_ALPHA_SATURATE,[R0]:i.DST_COLOR,[T0]:i.DST_ALPHA,[E0]:i.ONE_MINUS_SRC_COLOR,[ap]:i.ONE_MINUS_SRC_ALPHA,[C0]:i.ONE_MINUS_DST_COLOR,[A0]:i.ONE_MINUS_DST_ALPHA,[L0]:i.CONSTANT_COLOR,[I0]:i.ONE_MINUS_CONSTANT_COLOR,[N0]:i.CONSTANT_ALPHA,[k0]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(T,L,H,j,re,ie,ge,Ue,J,Le){if(T===hr){m===!0&&(F(i.BLEND),m=!1);return}if(m===!1&&(D(i.BLEND),m=!0),T!==v0){if(T!==g||Le!==R){if((y!==tr||A!==tr)&&(i.blendEquation(i.FUNC_ADD),y=tr,A=tr),Le)switch(T){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kd:i.blendFunc(i.ONE,i.ONE);break;case Dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ud:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",T);break}else switch(T){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dd:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ud:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",T);break}b=null,x=null,S=null,_=null,w.set(0,0,0),P=0,g=T,R=Le}return}re=re||L,ie=ie||H,ge=ge||j,(L!==y||re!==A)&&(i.blendEquationSeparate(xe[L],xe[re]),y=L,A=re),(H!==b||j!==x||ie!==S||ge!==_)&&(i.blendFuncSeparate(K[H],K[j],K[ie],K[ge]),b=H,x=j,S=ie,_=ge),(Ue.equals(w)===!1||J!==P)&&(i.blendColor(Ue.r,Ue.g,Ue.b,J),w.copy(Ue),P=J),g=T,R=!1}function ce(T,L){T.side===_i?F(i.CULL_FACE):D(i.CULL_FACE);let H=T.side===xn;L&&(H=!H),we(H),T.blending===Kr&&T.transparent===!1?fe(hr):fe(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);const j=T.stencilWrite;o.setTest(j),j&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Me(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):F(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(T){N!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),N=T)}function me(T){T!==p0?(D(i.CULL_FACE),T!==z&&(T===Nd?i.cullFace(i.BACK):T===m0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):F(i.CULL_FACE),z=T}function Pe(T){T!==W&&(X&&i.lineWidth(T),W=T)}function Me(T,L,H){T?(D(i.POLYGON_OFFSET_FILL),(I!==L||V!==H)&&(I=L,V=H,a.getReversed()&&(L=-L,H=-H),i.polygonOffset(L,H))):F(i.POLYGON_OFFSET_FILL)}function Fe(T){T?D(i.SCISSOR_TEST):F(i.SCISSOR_TEST)}function Ze(T){T===void 0&&(T=i.TEXTURE0+Z-1),oe!==T&&(i.activeTexture(T),oe=T)}function it(T,L,H){H===void 0&&(oe===null?H=i.TEXTURE0+Z-1:H=oe);let j=ue[H];j===void 0&&(j={type:void 0,texture:void 0},ue[H]=j),(j.type!==T||j.texture!==L)&&(oe!==H&&(i.activeTexture(H),oe=H),i.bindTexture(T,L||G[T]),j.type=T,j.texture=L)}function U(){const T=ue[oe];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(T){Qe("WebGLState:",T)}}function Ye(){try{i.compressedTexImage3D(...arguments)}catch(T){Qe("WebGLState:",T)}}function vt(){try{i.texSubImage2D(...arguments)}catch(T){Qe("WebGLState:",T)}}function ye(){try{i.texSubImage3D(...arguments)}catch(T){Qe("WebGLState:",T)}}function yt(){try{i.compressedTexSubImage2D(...arguments)}catch(T){Qe("WebGLState:",T)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(T){Qe("WebGLState:",T)}}function Je(){try{i.texStorage2D(...arguments)}catch(T){Qe("WebGLState:",T)}}function C(){try{i.texStorage3D(...arguments)}catch(T){Qe("WebGLState:",T)}}function M(){try{i.texImage2D(...arguments)}catch(T){Qe("WebGLState:",T)}}function $(){try{i.texImage3D(...arguments)}catch(T){Qe("WebGLState:",T)}}function ve(T){return d[T]!==void 0?d[T]:i.getParameter(T)}function he(T,L){d[T]!==L&&(i.pixelStorei(T,L),d[T]=L)}function Se(T){ne.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),ne.copy(T))}function Te(T){Ae.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),Ae.copy(T))}function se(T,L){let H=c.get(L);H===void 0&&(H=new WeakMap,c.set(L,H));let j=H.get(T);j===void 0&&(j=i.getUniformBlockIndex(L,T.name),i.uniformBlockBinding(L,j,j),H.set(T,j))}function ae(T,L,H){const re=c.get(L).get(T);l[re]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,re,H),l[re]=H)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},oe=null,ue={},u={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,b=null,x=null,A=null,S=null,_=null,w=new nt(0,0,0),P=0,R=!1,N=null,z=null,W=null,I=null,V=null,ne.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:D,disable:F,bindFramebuffer:le,drawBuffers:te,useProgram:de,setBlending:fe,setMaterial:ce,setFlipSided:we,setCullFace:me,setLineWidth:Pe,setPolygonOffset:Me,setScissorTest:Fe,activeTexture:Ze,bindTexture:it,unbindTexture:U,compressedTexImage2D:Mt,compressedTexImage3D:Ye,texImage2D:M,texImage3D:$,pixelStorei:he,getParameter:ve,updateUBOMapping:se,uniformBlockBinding:ae,texStorage2D:Je,texStorage3D:C,texSubImage2D:vt,texSubImage3D:ye,compressedTexSubImage2D:yt,compressedTexSubImage3D:qe,scissor:Se,viewport:Te,reset:Ee}}function BS(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return m?new OffscreenCanvas(C,M):ha("canvas")}function y(C,M,$){let ve=1;const he=Je(C);if((he.width>$||he.height>$)&&(ve=$/Math.max(he.width,he.height)),ve<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Se=Math.floor(ve*he.width),Te=Math.floor(ve*he.height);u===void 0&&(u=g(Se,Te));const se=M?g(Se,Te):u;return se.width=Se,se.height=Te,se.getContext("2d").drawImage(C,0,0,Se,Te),We("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Se+"x"+Te+")."),se}else return"data"in C&&We("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),C;return C}function b(C){return C.generateMipmaps}function x(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,M,$,ve,he,Se=!1){if(C!==null){if(i[C]!==void 0)return i[C];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Te;ve&&(Te=e.get("EXT_texture_norm16"),Te||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=M;if(M===i.RED&&($===i.FLOAT&&(se=i.R32F),$===i.HALF_FLOAT&&(se=i.R16F),$===i.UNSIGNED_BYTE&&(se=i.R8),$===i.UNSIGNED_SHORT&&Te&&(se=Te.R16_EXT),$===i.SHORT&&Te&&(se=Te.R16_SNORM_EXT)),M===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.R8UI),$===i.UNSIGNED_SHORT&&(se=i.R16UI),$===i.UNSIGNED_INT&&(se=i.R32UI),$===i.BYTE&&(se=i.R8I),$===i.SHORT&&(se=i.R16I),$===i.INT&&(se=i.R32I)),M===i.RG&&($===i.FLOAT&&(se=i.RG32F),$===i.HALF_FLOAT&&(se=i.RG16F),$===i.UNSIGNED_BYTE&&(se=i.RG8),$===i.UNSIGNED_SHORT&&Te&&(se=Te.RG16_EXT),$===i.SHORT&&Te&&(se=Te.RG16_SNORM_EXT)),M===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RG8UI),$===i.UNSIGNED_SHORT&&(se=i.RG16UI),$===i.UNSIGNED_INT&&(se=i.RG32UI),$===i.BYTE&&(se=i.RG8I),$===i.SHORT&&(se=i.RG16I),$===i.INT&&(se=i.RG32I)),M===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RGB8UI),$===i.UNSIGNED_SHORT&&(se=i.RGB16UI),$===i.UNSIGNED_INT&&(se=i.RGB32UI),$===i.BYTE&&(se=i.RGB8I),$===i.SHORT&&(se=i.RGB16I),$===i.INT&&(se=i.RGB32I)),M===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),$===i.UNSIGNED_INT&&(se=i.RGBA32UI),$===i.BYTE&&(se=i.RGBA8I),$===i.SHORT&&(se=i.RGBA16I),$===i.INT&&(se=i.RGBA32I)),M===i.RGB&&($===i.UNSIGNED_SHORT&&Te&&(se=Te.RGB16_EXT),$===i.SHORT&&Te&&(se=Te.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),M===i.RGBA){const ae=Se?zo:ft.getTransfer(he);$===i.FLOAT&&(se=i.RGBA32F),$===i.HALF_FLOAT&&(se=i.RGBA16F),$===i.UNSIGNED_BYTE&&(se=ae===bt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Te&&(se=Te.RGBA16_EXT),$===i.SHORT&&Te&&(se=Te.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(C,M){let $;return C?M===null||M===ni||M===vr?$=i.DEPTH24_STENCIL8:M===Ln?$=i.DEPTH32F_STENCIL8:M===la&&($=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ni||M===vr?$=i.DEPTH_COMPONENT24:M===Ln?$=i.DEPTH_COMPONENT32F:M===la&&($=i.DEPTH_COMPONENT16),$}function w(C,M){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qt&&C.minFilter!==_n?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function P(C){const M=new WeakRef(C);n.get(C).__ref=M,p.add(M),v.register(C,M,M)}function R(C){const M=n.get(C).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function N(C){W(C.target)}function z(C){I(C.target)}function W(C){C.removeEventListener("dispose",N),R(C),Z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",z),R(C),pe(C)}function V(){for(const C of p){const M=C.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):W(M))}p.clear(),d.clear()}function Z(C){const M=n.get(C);if(M.__webglInit===void 0)return;const $=C.source,ve=f.get($);if(ve){const he=ve[M.__cacheKey];he.usedTimes--,he.usedTimes===0&&X(C),Object.keys(ve).length===0&&f.delete($)}n.remove(C)}function X(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const $=C.source,ve=f.get($);delete ve[M.__cacheKey],a.memory.textures--}function pe(C){const M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();const $=C.depthTexture;if($&&$.renderTarget===C&&W($),C.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(M.__webglFramebuffer[he]))for(let Se=0;Se<M.__webglFramebuffer[he].length;Se++)i.deleteFramebuffer(M.__webglFramebuffer[he][Se]);else i.deleteFramebuffer(M.__webglFramebuffer[he]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[he])}else{if(Array.isArray(M.__webglFramebuffer))for(let he=0;he<M.__webglFramebuffer.length;he++)i.deleteFramebuffer(M.__webglFramebuffer[he]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let he=0;he<M.__webglColorRenderbuffer.length;he++)M.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[he]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ve=C.textures;for(let he=0,Se=ve.length;he<Se;he++){const Te=n.get(ve[he]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(ve[he])}n.remove(C)}let Q=0;function oe(){Q=0}function ue(){return Q}function ke(C){Q=C}function Xe(){const C=Q;return C>=s.maxTextures&&We("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,C}function ne(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Ae(C,M){const $=n.get(C);if(C.isVideoTexture&&yt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){const ve=C.image;if(ve===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{ce($,C,M);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+M)}function k(C,M){const $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){ce($,C,M);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+M)}function G(C,M){const $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){ce($,C,M);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+M)}function D(C,M){const $=n.get(C);if(C.version>0&&$.__version!==C.version){we($,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+M)}const F={[Tc]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Ac]:i.MIRRORED_REPEAT},le={[Qt]:i.NEAREST,[F0]:i.NEAREST_MIPMAP_NEAREST,[Na]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Tl]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},te={[V0]:i.NEVER,[Sp]:i.ALWAYS,[W0]:i.LESS,[bp]:i.LEQUAL,[X0]:i.EQUAL,[Mp]:i.GEQUAL,[$0]:i.GREATER,[q0]:i.NOTEQUAL};function de(C,M){if(M.type===Ln&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===_n||M.magFilter===Tl||M.magFilter===Na||M.magFilter===Ji||M.minFilter===_n||M.minFilter===Tl||M.minFilter===Na||M.minFilter===Ji)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,F[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,F[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,F[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,le[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,le[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt||M.minFilter!==Na&&M.minFilter!==Ji||M.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function xe(C,M){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",N),P(M));const ve=M.source;let he=f.get(ve);he===void 0&&(he={},f.set(ve,he));const Se=ne(M);if(Se!==C.__cacheKey){he[Se]===void 0&&(he[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),he[Se].usedTimes++;const Te=he[C.__cacheKey];Te!==void 0&&(he[C.__cacheKey].usedTimes--,Te.usedTimes===0&&X(M)),C.__cacheKey=Se,C.__webglTexture=he[Se].texture}return $}function K(C,M,$){return Math.floor(Math.floor(C/$)/M)}function fe(C,M,$,ve){const Se=C.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,$,ve,M.data);else{Se.sort((T,L)=>T.start-L.start);let Te=0;for(let T=1;T<Se.length;T++){const L=Se[Te],H=Se[T],j=L.start+L.count,re=K(H.start,M.width,4),ie=K(L.start,M.width,4);H.start<=j+1&&re===ie&&K(H.start+H.count-1,M.width,4)===re?L.count=Math.max(L.count,H.start+H.count-L.start):(++Te,Se[Te]=H)}Se.length=Te+1;const se=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let T=0,L=Se.length;T<L;T++){const H=Se[T],j=Math.floor(H.start/4),re=Math.ceil(H.count/4),ie=j%M.width,ge=Math.floor(j/M.width),Ue=re,J=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,ie,ge,Ue,J,$,ve,M.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function ce(C,M,$){let ve=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ve=i.TEXTURE_3D);const he=xe(C,M),Se=M.source;t.bindTexture(ve,C.__webglTexture,i.TEXTURE0+$);const Te=n.get(Se);if(Se.version!==Te.__version||he===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const J=ft.getPrimaries(ft.workingColorSpace),Le=M.colorSpace===Ki?null:ft.getPrimaries(M.colorSpace),Ie=M.colorSpace===Ki||J===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ae=y(M.image,!1,s.maxTextureSize);ae=qe(M,ae);const Ee=r.convert(M.format,M.colorSpace),T=r.convert(M.type);let L=S(M.internalFormat,Ee,T,M.normalized,M.colorSpace,M.isVideoTexture);de(ve,M);let H;const j=M.mipmaps,re=M.isVideoTexture!==!0,ie=Te.__version===void 0||he===!0,ge=Se.dataReady,Ue=w(M,ae);if(M.isDepthTexture)L=_(M.format===ji,M.type),ie&&(re?t.texStorage2D(i.TEXTURE_2D,1,L,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,L,ae.width,ae.height,0,Ee,T,null));else if(M.isDataTexture)if(j.length>0){re&&ie&&t.texStorage2D(i.TEXTURE_2D,Ue,L,j[0].width,j[0].height);for(let J=0,Le=j.length;J<Le;J++)H=j[J],re?ge&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,H.width,H.height,Ee,T,H.data):t.texImage2D(i.TEXTURE_2D,J,L,H.width,H.height,0,Ee,T,H.data);M.generateMipmaps=!1}else re?(ie&&t.texStorage2D(i.TEXTURE_2D,Ue,L,ae.width,ae.height),ge&&fe(M,ae,Ee,T)):t.texImage2D(i.TEXTURE_2D,0,L,ae.width,ae.height,0,Ee,T,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){re&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,L,j[0].width,j[0].height,ae.depth);for(let J=0,Le=j.length;J<Le;J++)if(H=j[J],M.format!==Fn)if(Ee!==null)if(re){if(ge)if(M.layerUpdates.size>0){const Ie=Ou(H.width,H.height,M.format,M.type);for(const _e of M.layerUpdates){const Ge=H.data.subarray(_e*Ie/H.data.BYTES_PER_ELEMENT,(_e+1)*Ie/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,_e,H.width,H.height,1,Ee,Ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,H.width,H.height,ae.depth,Ee,H.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,L,H.width,H.height,ae.depth,0,H.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,H.width,H.height,ae.depth,Ee,T,H.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,L,H.width,H.height,ae.depth,0,Ee,T,H.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{re&&ie&&t.texStorage2D(i.TEXTURE_2D,Ue,L,j[0].width,j[0].height);for(let J=0,Le=j.length;J<Le;J++)H=j[J],M.format!==Fn?Ee!==null?re?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,H.width,H.height,Ee,H.data):t.compressedTexImage2D(i.TEXTURE_2D,J,L,H.width,H.height,0,H.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ge&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,H.width,H.height,Ee,T,H.data):t.texImage2D(i.TEXTURE_2D,J,L,H.width,H.height,0,Ee,T,H.data)}else if(M.isDataArrayTexture)if(re){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,L,ae.width,ae.height,ae.depth),ge)if(M.layerUpdates.size>0){const J=Ou(ae.width,ae.height,M.format,M.type);for(const Le of M.layerUpdates){const Ie=ae.data.subarray(Le*J/ae.data.BYTES_PER_ELEMENT,(Le+1)*J/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,ae.width,ae.height,1,Ee,T,Ie)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ee,T,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,ae.width,ae.height,ae.depth,0,Ee,T,ae.data);else if(M.isData3DTexture)re?(ie&&t.texStorage3D(i.TEXTURE_3D,Ue,L,ae.width,ae.height,ae.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ee,T,ae.data)):t.texImage3D(i.TEXTURE_3D,0,L,ae.width,ae.height,ae.depth,0,Ee,T,ae.data);else if(M.isFramebufferTexture){if(ie)if(re)t.texStorage2D(i.TEXTURE_2D,Ue,L,ae.width,ae.height);else{let J=ae.width,Le=ae.height;for(let Ie=0;Ie<Ue;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,L,J,Le,0,Ee,T,null),J>>=1,Le>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){const J=i.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),ae.parentNode!==J){J.appendChild(ae),d.add(M),J.onpaint=Le=>{const Ie=Le.changedElements;for(const _e of d)Ie.includes(_e.image)&&(_e.needsUpdate=!0)},J.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{const Ie=i.RGBA,_e=i.RGBA,Ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ie,_e,Ge,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(j.length>0){if(re&&ie){const J=Je(j[0]);t.texStorage2D(i.TEXTURE_2D,Ue,L,J.width,J.height)}for(let J=0,Le=j.length;J<Le;J++)H=j[J],re?ge&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,Ee,T,H):t.texImage2D(i.TEXTURE_2D,J,L,Ee,T,H);M.generateMipmaps=!1}else if(re){if(ie){const J=Je(ae);t.texStorage2D(i.TEXTURE_2D,Ue,L,J.width,J.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,T,ae)}else t.texImage2D(i.TEXTURE_2D,0,L,Ee,T,ae);b(M)&&M.mipmapsAutoUpdate===!0&&x(ve),Te.__version=Se.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function we(C,M,$){if(M.image.length!==6)return;const ve=xe(C,M),he=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);const Se=n.get(he);if(he.version!==Se.__version||ve===!0){t.activeTexture(i.TEXTURE0+$);const Te=ft.getPrimaries(ft.workingColorSpace),se=M.colorSpace===Ki?null:ft.getPrimaries(M.colorSpace),ae=M.colorSpace===Ki||Te===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const Ee=M.isCompressedTexture||M.image[0].isCompressedTexture,T=M.image[0]&&M.image[0].isDataTexture,L=[];for(let _e=0;_e<6;_e++)!Ee&&!T?L[_e]=y(M.image[_e],!0,s.maxCubemapSize):L[_e]=T?M.image[_e].image:M.image[_e],L[_e]=qe(M,L[_e]);const H=L[0],j=r.convert(M.format,M.colorSpace),re=r.convert(M.type);let ie=S(M.internalFormat,j,re,M.normalized,M.colorSpace);const ge=M.isVideoTexture!==!0,Ue=Se.__version===void 0||ve===!0,J=he.dataReady;let Le=w(M,H);de(i.TEXTURE_CUBE_MAP,M);let Ie;if(M.isDepthTexture){if(ie=_(M.format===ji,M.type),Ue)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ie,H.width,H.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ie,H.width,H.height,0,j,re,null)}else if(Ee){ge&&Ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,ie,H.width,H.height);for(let _e=0;_e<6;_e++){Ie=L[_e].mipmaps;for(let Ge=0;Ge<Ie.length;Ge++){const ct=Ie[Ge];M.format!==Fn?j!==null?ge?J&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,0,0,ct.width,ct.height,j,ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,ie,ct.width,ct.height,0,ct.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,0,0,ct.width,ct.height,j,re,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,ie,ct.width,ct.height,0,j,re,ct.data)}}}else{if(Ie=M.mipmaps,ge&&Ue){Ie.length>0&&Le++;const _e=Je(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,ie,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(T){ge?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,L[_e].width,L[_e].height,j,re,L[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ie,L[_e].width,L[_e].height,0,j,re,L[_e].data);for(let Ge=0;Ge<Ie.length;Ge++){const St=Ie[Ge].image[_e].image;ge?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,0,0,St.width,St.height,j,re,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,ie,St.width,St.height,0,j,re,St.data)}}else{ge?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,j,re,L[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ie,j,re,L[_e]);for(let Ge=0;Ge<Ie.length;Ge++){const ct=Ie[Ge];ge?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,0,0,j,re,ct.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,ie,j,re,ct.image[_e])}}}b(M)&&M.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Se.__version=he.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function me(C,M,$,ve,he,Se){const Te=r.convert($.format,$.colorSpace),se=r.convert($.type),ae=S($.internalFormat,Te,se,$.normalized,$.colorSpace),Ee=n.get(M),T=n.get($);if(T.__renderTarget=M,!Ee.__hasExternalTextures){const L=Math.max(1,M.width>>Se),H=Math.max(1,M.height>>Se);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Se,ae,L,H,M.depth,0,Te,se,null):t.texImage2D(he,Se,ae,L,H,0,Te,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ye(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,he,T.__webglTexture,0,vt(M)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,he,T.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(C,M,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const ve=M.depthTexture,he=ve&&ve.isDepthTexture?ve.type:null,Se=_(M.stencilBuffer,he),Te=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(M),Se,M.width,M.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(M),Se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Se,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,C)}else{const ve=M.textures;for(let he=0;he<ve.length;he++){const Se=ve[he],Te=r.convert(Se.format,Se.colorSpace),se=r.convert(Se.type),ae=S(Se.internalFormat,Te,se,Se.normalized,Se.colorSpace);ye(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(M),ae,M.width,M.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(M),ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ae,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(C,M,$){const ve=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=n.get(M.depthTexture);he.__renderTarget=M;const Se=ve?M.depthTexture.image[0]:M.depthTexture.image;(!he.__webglTexture||Se.width!==M.width||Se.height!==M.height)&&(Se.width=M.width,Se.height=M.height,M.depthTexture.needsUpdate=!0),ve?D(M.depthTexture,0):Ae(M.depthTexture,0);const Te=he.__webglTexture,se=vt(M),ae=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Ee=M.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ls)ye(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,ae,Te,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,ae,Te,0);else if(M.depthTexture.format===ji)ye(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,ae,Te,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,ae,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(C){const M=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const ve=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ve){const he=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ve.removeEventListener("dispose",he)};ve.addEventListener("dispose",he),M.__depthDisposeCallback=he}M.__boundDepthTexture=ve}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if($)for(let ve=0;ve<6;ve++)Me(M.__webglFramebuffer[ve],C,ve);else C.texture.mipmaps.length>0?Me(M.__webglFramebuffer[0],C,0):Me(M.__webglFramebuffer,C,0);else if($){M.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ve]),M.__webglDepthbuffer[ve]===void 0)M.__webglDepthbuffer[ve]=i.createRenderbuffer(),Pe(M.__webglDepthbuffer[ve],C,!1);else{const he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=M.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Pe(M.__webglDepthbuffer,C,!1);else{const he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(C,M,$){const ve=n.get(C);M!==void 0&&me(ve.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Fe(C)}function it(C){const M=C.texture,$=n.get(C),ve=n.get(M);C.addEventListener("dispose",z),P(C);const he=C.textures,Se=C.isWebGLCubeRenderTarget===!0,Te=he.length>1;if(Te||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=M.version,a.memory.textures++),Se){$.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps.length>0){$.__webglFramebuffer[se]=[];for(let ae=0;ae<M.mipmaps.length;ae++)$.__webglFramebuffer[se][ae]=i.createFramebuffer()}else $.__webglFramebuffer[se]=i.createFramebuffer()}else{if(M.mipmaps.length>0){$.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)$.__webglFramebuffer[se]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Te)for(let se=0,ae=he.length;se<ae;se++){const Ee=n.get(he[se]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ye(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let se=0;se<he.length;se++){const ae=he[se];$.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[se]);const Ee=r.convert(ae.format,ae.colorSpace),T=r.convert(ae.type),L=S(ae.internalFormat,Ee,T,ae.normalized,ae.colorSpace,C.isXRRenderTarget===!0),H=vt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,$.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe($.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),de(i.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)me($.__webglFramebuffer[se][ae],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else me($.__webglFramebuffer[se],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);b(M)?x(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let se=0,ae=he.length;se<ae;se++){const Ee=he[se],T=n.get(Ee);let L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,T.__webglTexture),de(L,Ee),me($.__webglFramebuffer,C,Ee,i.COLOR_ATTACHMENT0+se,L,0),b(Ee)&&x(L)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,ve.__webglTexture),de(se,M),M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)me($.__webglFramebuffer[ae],C,M,i.COLOR_ATTACHMENT0,se,ae);else me($.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,se,0);b(M)?x(se):M.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Fe(C)}function U(C){const M=C.textures;for(let $=0,ve=M.length;$<ve;$++){const he=M[$];if(b(he)&&he.mipmapsAutoUpdate===!0){const Se=A(C),Te=n.get(he).__webglTexture;t.bindTexture(Se,Te),x(Se),t.unbindTexture()}}}const Mt=[];function Ye(C){if(C.samples>0){if(ye(C)===!1){const M=C.textures,$=C.width,ve=C.height;let he=i.COLOR_BUFFER_BIT;const Se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(C),se=M.length>1;if(se)for(let Ee=0;Ee<M.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ee=0;Ee<M.length;Ee++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);const T=n.get(M[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,$,ve,0,0,$,ve,he,i.NEAREST),l===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+Ee),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Mt.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Ee=0;Ee<M.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);const T=n.get(M[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,T,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function vt(C){return Math.min(s.maxSamples,C.samples)}function ye(C){const M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function yt(C){const M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function qe(C,M){const $=C.colorSpace,ve=C.format,he=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==Bo&&$!==Ki&&(ft.getTransfer($)===bt?(ve!==Fn||he!==wn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",$)),M}function Je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Xe,this.resetTextureUnits=oe,this.getTextureUnits=ue,this.setTextureUnits=ke,this.setTexture2D=Ae,this.setTexture2DArray=k,this.setTexture3D=G,this.setTextureCube=D,this.rebindTextures=Ze,this.setupRenderTarget=it,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ye,this.dispose=V}function zS(i,e){function t(n,s=Ki){let r;const a=ft.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===kh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_p)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mp)return i.BYTE;if(n===gp)return i.SHORT;if(n===la)return i.UNSIGNED_SHORT;if(n===Nh)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===xp)return i.ALPHA;if(n===yp)return i.RGB;if(n===Fn)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Uh)return i.RED;if(n===Oh)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===Fh)return i.RG_INTEGER;if(n===Bh)return i.RGBA_INTEGER;if(n===bo||n===Mo||n===So||n===wo)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Cc||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===Nc||n===kc||n===Dc||n===Uc||n===Do||n===Oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ic||n===Nc)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dc)return r.COMPRESSED_R11_EAC;if(n===Uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return r.COMPRESSED_RG11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Bc||n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===$c||n===qc||n===Zc||n===Yc||n===Kc||n===Jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jc||n===Qc||n===eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jc)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===th||n===nh||n===Uo||n===ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===th)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const HS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GS=`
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

}`;class VS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Bp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ds({vertexShader:HS,fragmentShader:GS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new si(new al(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class WS extends hs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",m=new VS,g={},y=t.getContextAttributes();let b=null,x=null;const A=[],S=[],_=new be;let w=null,P=null;const R=new Rn;R.viewport=new At;const N=new Rn;N.viewport=new At;const z=[R,N],W=new q_;let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Ae=A[ne];return Ae===void 0&&(Ae=new kl,A[ne]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(ne){let Ae=A[ne];return Ae===void 0&&(Ae=new kl,A[ne]=Ae),Ae.getGripSpace()},this.getHand=function(ne){let Ae=A[ne];return Ae===void 0&&(Ae=new kl,A[ne]=Ae),Ae.getHandSpace()};function Z(ne){const Ae=S.indexOf(ne.inputSource);if(Ae===-1)return;const k=A[Ae];k!==void 0&&(k.update(ne.inputSource,ne.frame,c||a),k.dispatchEvent({type:ne.type,data:ne.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",pe);for(let ne=0;ne<A.length;ne++){const Ae=S[ne];Ae!==null&&(S[ne]=null,A[ne].disconnect(Ae))}I=null,V=null,m.reset();for(const ne in g)delete g[ne];if(e.setRenderTarget(b),f=null,u=null,d=null,s=null,x=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),P!==null){const ne=P.camera;ne.fov=P.fov,ne.zoom=P.zoom,ne.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",pe),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,G=null,D=null;y.depth&&(D=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=y.stencil?ji:ls,G=y.stencil?vr:ni);const F={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(F),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new ei(u.textureWidth,u.textureHeight,{format:Fn,type:wn,depthTexture:new xr(u.textureWidth,u.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const k={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,k),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ei(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function pe(ne){for(let Ae=0;Ae<ne.removed.length;Ae++){const k=ne.removed[Ae],G=S.indexOf(k);G>=0&&(S[G]=null,A[G].disconnect(k))}for(let Ae=0;Ae<ne.added.length;Ae++){const k=ne.added[Ae];let G=S.indexOf(k);if(G===-1){for(let F=0;F<A.length;F++)if(F>=S.length){S.push(k),G=F;break}else if(S[F]===null){S[F]=k,G=F;break}if(G===-1)break}const D=A[G];D&&D.connect(k)}}function Q(ne,Ae){Ae===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Ae.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let Ae=ne.near,k=ne.far;m.texture!==null&&(m.depthNear>0&&(Ae=m.depthNear),m.depthFar>0&&(k=m.depthFar)),W.near=N.near=R.near=Ae,W.far=N.far=R.far=k,(I!==W.near||V!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),I=W.near,V=W.far),W.layers.mask=ne.layers.mask|6,R.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;const G=ne.parent,D=W.cameras;Q(W,G);for(let F=0;F<D.length;F++)Q(D[F],G);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&ne.isPerspectiveCamera&&(P={camera:ne,fov:ne.fov,zoom:ne.zoom}),oe(ne,W,G)};function oe(ne,Ae,k){k===null?ne.matrix.copy(Ae.matrixWorld):(ne.matrix.copy(k.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Ae.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Ae.projectionMatrix),ne.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=_r*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ne){l=ne,u!==null&&(u.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(ne){return g[ne]};let ue=null;function ke(ne,Ae){if(h=Ae.getViewerPose(c||a),p=Ae,h!==null){const k=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let G=!1;k.length!==W.cameras.length&&(W.cameras.length=0,G=!0);for(let te=0;te<k.length;te++){const de=k[te];let xe=null;if(f!==null)xe=f.getViewport(de);else{const fe=d.getViewSubImage(u,de);xe=fe.viewport,te===0&&(e.setRenderTargetTextures(x,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(x))}let K=z[te];K===void 0&&(K=new Rn,K.layers.enable(te),K.viewport=new At,z[te]=K),K.matrix.fromArray(de.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(de.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(xe.x,xe.y,xe.width,xe.height),te===0&&(W.matrix.copy(K.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),G===!0&&W.cameras.push(K)}const D=s.enabledFeatures;if(D&&D.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const te=d.getDepthInformation(k[0]);te&&te.isValid&&te.texture&&m.init(te,s.renderState)}if(D&&D.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let te=0;te<k.length;te++){const de=k[te].camera;if(de){let xe=g[de];xe||(xe=new Bp,g[de]=xe);const K=d.getCameraImage(de);xe.sourceTexture=K}}}}for(let k=0;k<A.length;k++){const G=S[k],D=A[k];G!==null&&D!==void 0&&D.update(G,Ae,c||a)}ue&&ue(ne,Ae),Ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ae}),p=null}const Xe=new um;Xe.setAnimationLoop(ke),this.setAnimationLoop=function(ne){ue=ne},this.dispose=function(){}}}const XS=new ht,Mm=new st;Mm.set(-1,0,0,0,1,0,0,0,1);function $S(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,am(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,b,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),b=y.envMap,x=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(XS.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qS(i,e,t,n){let s={},r={};function a(y,b){const x=b.program;n.uniformBlockBinding(y,x,s[y.id])}function o(y,b){let x=s[y.id];x===void 0&&(p(y),x=l(y),s[y.id]=x,y.addEventListener("dispose",m));const A=b.program;n.updateUBOMapping(y,A);const S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){const b=i.createBuffer(),x=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,x,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){const b=s[y.id],x=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,_=x.length;S<_;S++){const w=x[S];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)h(w[P],S,P,A);else h(w,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,x,A){if(u(y,b,x,A)===!0){const S=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){const R=_[P],N=v(R,!0);d(R,y.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function d(y,b,x){typeof y=="number"||typeof y=="boolean"?b[x]=y:y.isMatrix3?(b[x]=y.elements[0],b[x+1]=y.elements[1],b[x+2]=y.elements[2],b[x+3]=0,b[x+4]=y.elements[3],b[x+5]=y.elements[4],b[x+6]=y.elements[5],b[x+7]=0,b[x+8]=y.elements[6],b[x+9]=y.elements[7],b[x+10]=y.elements[8],b[x+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-x),x):y.toArray(b,x)}function u(y,b,x,A){const S=y.value,_=b+"_"+x;if(Array.isArray(S)){A[_]===void 0&&(A[_]=[]);const w=A[_];let P=!1;for(let R=0;R<S.length;R++)f(S[R],w,R)===!0&&(P=!0);return P}return f(S,A,_)}function f(y,b,x){if(b[x]===void 0)return typeof y=="number"||typeof y=="boolean"?b[x]=y:ArrayBuffer.isView(y)?b[x]=y.slice():b[x]=y.clone(),!0;{const A=b[x];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return b[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){const b=y.uniforms;let x=0;const A=16;for(let _=0,w=b.length;_<w;_++){const P=Array.isArray(b[_])?b[_]:[b[_]];for(let R=0,N=P.length;R<N;R++){const z=P[R],W=Array.isArray(z.value)?z.value:[z.value],I=Array.isArray(b[_])||Array.isArray(z.value);let V=x;for(let X=0,pe=W.length;X<pe;X++){const Q=W[X],oe=v(Q,I),ue=x%A,ke=ue%oe.boundary,Xe=ue+ke;x+=ke,Xe!==0&&A-Xe<oe.storage&&(x+=A-Xe),X===0&&(V=x),x+=oe.storage}const Z=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Z((x-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}const S=x%A;return S>0&&(x+=A-S),y.__size=x,y.__cache={},this}function v(y,b){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(y){const b=y.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}const ZS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let qn=null;function YS(){return qn===null&&(qn=new Wh(ZS,16,16,Ns,ii),qn.name="DFG_LUT",qn.minFilter=_n,qn.magFilter=_n,qn.wrapS=bi,qn.wrapT=bi,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}class Vw{constructor(e={}){const{canvas:t=K0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=wn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=f,m=new Set([Bh,Fh,Oh]),g=new Set([wn,ni,la,vr,kh,Dh]),y=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let A=null,S=null;const _=[],w=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,z=null,W=null,I=null,V=null;this._outputColorSpace=An;let Z=0,X=0,pe=null,Q=-1,oe=null;const ue=new At,ke=new At;let Xe=null;const ne=new nt(0);let Ae=0,k=t.width,G=t.height,D=1,F=null,le=null;const te=new At(0,0,k,G),de=new At(0,0,k,G);let xe=!1;const K=new da,fe=new Xh;let ce=!1,we=!1;const me=new ht,Pe=new O,Me=new At,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function it(){return pe===null?D:1}let U=n;function Mt(E,B){return t.getContext(E,B)}let Ye,vt,ye,yt,qe,Je,C,M,$,ve,he,Se,Te,se,ae,Ee,T,L,H,j,re,ie,ge;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lh}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",_e,!1),U===null){const B="webgl2";if(U=Mt(B,E),U===null)throw Mt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(E){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Qe("WebGLRenderer: "+E.message),E}function Ue(){Ye=new Qb(U),Ye.init(),re=new zS(U,Ye),vt=new Gb(U,Ye,e,re),ye=new FS(U,Ye),vt.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),W=U.createFramebuffer(),I=U.createFramebuffer(),V=U.createFramebuffer(),yt=new nM(U),qe=new wS,Je=new BS(U,Ye,ye,qe,vt,re,yt),C=new jb(R),M=new sx(U),ie=new zb(U,M),$=new eM(U,M,yt,ie),ve=new sM(U,$,M,ie,yt),L=new iM(U,vt,Je),ae=new Vb(qe),he=new SS(R,C,Ye,vt,ie,ae),Se=new $S(R,qe),Te=new TS,se=new IS(Ye),T=new Bb(R,C,ye,ve,p,l),Ee=new OS(R,ve,vt),ge=new qS(U,yt,vt,ye),H=new Hb(U,Ye,yt),j=new tM(U,Ye,yt),yt.programs=he.programs,R.capabilities=vt,R.extensions=Ye,R.properties=qe,R.renderLists=Te,R.shadowMap=Ee,R.state=ye,R.info=yt}v!==wn&&(P=new aM(v,t.width,t.height,o,s,r));const J=new WS(R,U);this.xr=J,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=Ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(E){E!==void 0&&(D=E,this.setSize(k,G,!1))},this.getSize=function(E){return E.set(k,G)},this.setSize=function(E,B,ee=!0){if(J.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,G=B,t.width=Math.floor(E*D),t.height=Math.floor(B*D),ee===!0&&(t.style.width=E+"px",t.style.height=B+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(k*D,G*D).floor()},this.setDrawingBufferSize=function(E,B,ee){k=E,G=B,D=ee,t.width=Math.floor(E*ee),t.height=Math.floor(B*ee),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(v===wn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ue)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,B,ee,q){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,B,ee,q),ye.viewport(ue.copy(te).multiplyScalar(it()).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,B,ee,q){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,B,ee,q),ye.scissor(ke.copy(de).multiplyScalar(it()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){ye.setScissorTest(xe=E)},this.setOpaqueSort=function(E){F=E},this.setTransparentSort=function(E){le=E},this.getClearColor=function(E){return E.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,ee=!0){let q=0;if(E){let Y=!1;if(pe!==null){const Ce=pe.texture.format;Y=m.has(Ce)}if(Y){const Ce=pe.texture.type,Oe=g.has(Ce),Re=T.getClearColor(),De=T.getClearAlpha(),He=Re.r,tt=Re.g,dt=Re.b;Oe?(y[0]=He,y[1]=tt,y[2]=dt,y[3]=De,U.clearBufferuiv(U.COLOR,0,y)):(b[0]=He,b[1]=tt,b[2]=dt,b[3]=De,U.clearBufferiv(U.COLOR,0,b))}else q|=U.COLOR_BUFFER_BIT}B&&(q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),T.dispose(),Te.dispose(),se.dispose(),Je.dispose(),qe.dispose(),C.dispose(),ve.dispose(),$.dispose(),ie.dispose(),ge.dispose(),he.dispose(),J.dispose(),J.removeEventListener("sessionstart",oi),J.removeEventListener("sessionend",Ta),li.stop()};function Le(E){E.preventDefault(),Ho("WebGLRenderer: Context Lost."),N=!0}function Ie(){Ho("WebGLRenderer: Context Restored."),N=!1;const E=yt.autoReset,B=Ee.enabled,ee=Ee.autoUpdate,q=Ee.needsUpdate,Y=Ee.type;Ue(),yt.autoReset=E,Ee.enabled=B,Ee.autoUpdate=ee,Ee.needsUpdate=q,Ee.type=Y}function _e(E){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ge(E){const B=E.target;B.removeEventListener("dispose",Ge),ct(B)}function ct(E){St(E),qe.remove(E)}function St(E){const B=qe.get(E).programs;B!==void 0&&(B.forEach(function(ee){he.releaseProgram(ee)}),E.isShaderMaterial&&he.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,ee,q,Y,Ce){B===null&&(B=Fe);const Oe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Re=tg(E,B,ee,q,Y);ye.setMaterial(q,Oe);let De=ee.index,He=1;if(q.wireframe===!0){if(De=$.getWireframeAttribute(ee),De===void 0)return;He=2}const tt=ee.drawRange,dt=ee.attributes.position;let Be=tt.start*He,ut=(tt.start+tt.count)*He;Ce!==null&&(Be=Math.max(Be,Ce.start*He),ut=Math.min(ut,(Ce.start+Ce.count)*He)),De!==null?(Be=Math.max(Be,0),ut=Math.min(ut,De.count)):dt!=null&&(Be=Math.max(Be,0),ut=Math.min(ut,dt.count));const Ft=ut-Be;if(Ft<0||Ft===1/0)return;ie.setup(Y,q,Re,ee,De);let Tt,Et=H;if(De!==null&&(Tt=M.get(De),Et=j,Et.setIndex(Tt)),Y.isMesh)q.wireframe===!0?(ye.setLineWidth(q.wireframeLinewidth*it()),Et.setMode(U.LINES)):Et.setMode(U.TRIANGLES);else if(Y.isLine){let tn=q.linewidth;tn===void 0&&(tn=1),ye.setLineWidth(tn*it()),Y.isLineSegments?Et.setMode(U.LINES):Y.isLineLoop?Et.setMode(U.LINE_LOOP):Et.setMode(U.LINE_STRIP)}else Y.isPoints?Et.setMode(U.POINTS):Y.isSprite&&Et.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Et.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const tn=Y._multiDrawStarts,ze=Y._multiDrawCounts,dn=Y._multiDrawCount,_t=De?M.get(De).bytesPerElement:1,ms=qe.get(q).currentProgram.getUniforms();for(let nn=0;nn<dn;nn++)ms.setValue(U,"_gl_DrawID",nn),Et.render(tn[nn]/_t,ze[nn])}else if(Y.isInstancedMesh)Et.renderInstances(Be,Ft,Y.count);else if(ee.isInstancedBufferGeometry){const tn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ze=Math.min(ee.instanceCount,tn);Et.renderInstances(Be,Ft,ze)}else Et.render(Be,Ft)};function Gt(E,B,ee,q){z!==null&&E.isNodeMaterial&&z.setObject(q,E),ce===!0&&ae.setState(E,ee,!1),E.transparent===!0&&E.side===_i&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,Ui(E,B,q),E.side=Is,E.needsUpdate=!0,Ui(E,B,q),E.side=_i):Ui(E,B,q)}this.compile=function(E,B,ee=null){ee===null&&(ee=E),z!==null&&z.renderStart(E,B,ee),S=se.get(ee),S.init(B),w.push(S),ee.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),E!==ee&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),we=this.localClippingEnabled,ce=ae.init(this.clippingPlanes,we),ce===!0&&ae.setGlobalState(this.clippingPlanes,B),z!==null&&Ee.render(S.state.shadowsArray,ee,B);const q=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ce=Y.material;if(Ce)if(Array.isArray(Ce))for(let Oe=0;Oe<Ce.length;Oe++){const Re=Ce[Oe];Gt(Re,ee,B,Y),q.add(Re)}else Gt(Ce,ee,B,Y),q.add(Ce)}),S=w.pop(),z!==null&&z.renderEnd(),q},this.compileAsync=function(E,B,ee=null){const q=this.compile(E,B,ee);return new Promise(Y=>{function Ce(){if(q.forEach(function(Oe){const De=qe.get(Oe).currentProgram;(De===void 0||De.isReady())&&q.delete(Oe)}),q.size===0){Y(E);return}setTimeout(Ce,10)}Ye.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let bn=null;function mn(E){bn&&bn(E)}function oi(){li.stop()}function Ta(){li.start()}const li=new um;li.setAnimationLoop(mn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(E){bn=E,J.setAnimationLoop(E),E===null?li.stop():li.start()},J.addEventListener("sessionstart",oi),J.addEventListener("sessionend",Ta),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(E,B);const ee=J.enabled===!0&&J.isPresenting===!0,q=P!==null&&(pe===null||ee)&&P.begin(R,pe);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(B),B=J.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,B,pe),S=se.get(E,w.length),S.init(B),S.state.textureUnits=Je.getTextureUnits(),w.push(S),me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?fe.setFromArrayCamera(B):K.setFromProjectionMatrix(me,Bn,B.reversedDepth),we=this.localClippingEnabled,ce=ae.init(this.clippingPlanes,we),A=Te.get(E,_.length),A.init(),_.push(A),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const Oe=R.xr.getDepthSensingMesh();Oe!==null&&fs(Oe,B,-1/0,R.sortObjects)}fs(E,B,0,R.sortObjects),A.finish(),z!==null&&z.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(F,le),Ze=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Ze&&T.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),ce===!0&&ae.beginShadows();const Y=S.state.shadowsArray;if(Ee.render(Y,E,B),ce===!0&&ae.endShadows(),(q&&P.hasRenderPass())===!1){const Oe=A.opaque,Re=A.transmissive;if(S.setupLights(),B.isArrayCamera){const De=B.cameras;if(Re.length>0)for(let He=0,tt=De.length;He<tt;He++){const dt=De[He];Us(Oe,Re,E,dt)}Ze&&T.render(E);for(let He=0,tt=De.length;He<tt;He++){const dt=De[He];Cr(A,E,dt,dt.viewport)}}else Re.length>0&&Us(Oe,Re,E,B),Ze&&T.render(E),Cr(A,E,B)}pe!==null&&X===0&&(Je.updateMultisampleRenderTarget(pe),Je.updateRenderTargetMipmap(pe)),q&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,B),ie.resetDefaultState(),Q=-1,oe=null,w.pop(),w.length>0?(S=w[w.length-1],Je.setTextureUnits(S.state.textureUnits),ce===!0&&ae.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,z!==null&&z.renderEnd()};function fs(E,B,ee,q){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)ee=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){const Oe=B.isArrayCamera?fe:K;if(!E.frustumCulled||E.intersectsFrustum(Oe)){q&&Me.setFromMatrixPosition(E.matrixWorld).applyMatrix4(me);const Re=ve.update(E),De=E.material;De.visible&&A.push(E,Re,De,ee,Me.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){const Oe=B.isArrayCamera?fe:K;if(!E.frustumCulled||E.intersectsFrustum(Oe)){const Re=ve.update(E),De=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Me.copy(E.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Me.copy(Re.boundingSphere.center)),Me.applyMatrix4(E.matrixWorld).applyMatrix4(me)),Array.isArray(De)){const He=Re.groups;for(let tt=0,dt=He.length;tt<dt;tt++){const Be=He[tt],ut=De[Be.materialIndex];ut&&ut.visible&&A.push(E,Re,ut,ee,Me.z,Be,B)}}else De.visible&&A.push(E,Re,De,ee,Me.z,null,B)}}}const Ce=E.children;for(let Oe=0,Re=Ce.length;Oe<Re;Oe++)fs(Ce[Oe],B,ee,q)}function Cr(E,B,ee,q){const{opaque:Y,transmissive:Ce,transparent:Oe}=E;S.setupLightsView(ee),ce===!0&&ae.setGlobalState(R.clippingPlanes,ee),q&&ye.viewport(ue.copy(q)),Y.length>0&&Os(Y,B,ee),Ce.length>0&&Os(Ce,B,ee),Oe.length>0&&Os(Oe,B,ee),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Us(E,B,ee,q){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){const Be=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new ei(1,1,{generateMipmaps:!0,type:Be?ii:wn,minFilter:Ji,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const Ce=S.state.transmissionRenderTarget[q.id],Oe=q.viewport||ue;Ce.setSize(Oe.z*R.transmissionResolutionScale,Oe.w*R.transmissionResolutionScale);const Re=R.getRenderTarget(),De=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Ce),R.getClearColor(ne),Ae=R.getClearAlpha(),Ae<1&&R.setClearColor(16777215,.5),R.clear(),Ze&&T.render(ee);const tt=R.toneMapping;R.toneMapping=Ei;const dt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),ce===!0&&ae.setGlobalState(R.clippingPlanes,q),Os(E,ee,q),Je.updateMultisampleRenderTarget(Ce),Je.updateRenderTargetMipmap(Ce),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ut=0,Ft=B.length;ut<Ft;ut++){const Tt=B[ut],{object:Et,geometry:tn,material:ze,group:dn}=Tt;if(ze.side===_i&&Et.layers.test(q.layers)){const _t=ze.side;ze.side=xn,ze.needsUpdate=!0,ps(Et,ee,q,tn,ze,dn),ze.side=_t,ze.needsUpdate=!0,Be=!0}}Be===!0&&(Je.updateMultisampleRenderTarget(Ce),Je.updateRenderTargetMipmap(Ce))}R.setRenderTarget(Re,De,He),R.setClearColor(ne,Ae),dt!==void 0&&(q.viewport=dt),R.toneMapping=tt}function Os(E,B,ee){const q=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Ce=E.length;Y<Ce;Y++){const Oe=E[Y],{object:Re,geometry:De,group:He}=Oe;let tt=Oe.material;tt.allowOverride===!0&&q!==null&&(tt=q),Re.layers.test(ee.layers)&&ps(Re,B,ee,De,tt,He)}}function ps(E,B,ee,q,Y,Ce){z!==null&&Y.isNodeMaterial&&z.setObject(E,Y),E.onBeforeRender(R,B,ee,q,Y,Ce),E.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(R,B,ee,q,E,Ce),Y.transparent===!0&&Y.side===_i&&Y.forceSinglePass===!1?(Y.side=xn,Y.needsUpdate=!0,R.renderBufferDirect(ee,B,q,Y,E,Ce),Y.side=Is,Y.needsUpdate=!0,R.renderBufferDirect(ee,B,q,Y,E,Ce),Y.side=_i):R.renderBufferDirect(ee,B,q,Y,E,Ce),E.onAfterRender(R,B,ee,q,Y,Ce)}function Fs(E){let B=0;for(const ee of E)ee.texture!==null&&B++;return B}function Ui(E,B,ee){B.isScene!==!0&&(B=Fe);const q=qe.get(E),Y=S.state.lights,Ce=S.state.shadowsArray,Oe=Y.state.version,Re=he.getParameters(E,Y.state,Ce,B,ee,S.state.lightProbeGridArray),De=he.getProgramCacheKey(Re);let He=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;const tt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=C.get(E.envMap||q.environment,tt),q.envMapRotation=q.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",Ge),He=new Map,q.programs=He,q.programVariants=new Map);let dt=He.get(De);if(dt!==void 0){if(q.currentProgram===dt&&q.lightsStateVersion===Oe)return rd(E,Re),dt}else Re.uniforms=he.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,ee,Re),E.onBeforeCompile(Re,R),dt=he.acquireProgram(Re,De),He.set(De,dt),q.uniforms=Re.uniforms;const Be=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Be.clippingPlanes=ae.uniform),rd(E,Re),q.needsLights=ig(E),q.lightsStateVersion=Oe,q.needsLights&&(Be.ambientLightColor.value=Y.state.ambient,Be.lightProbe.value=Y.state.probe,Be.sunLights.value=Y.state.sun,Be.sunLightShadows.value=Y.state.sunShadow,Be.directionalLights.value=Y.state.directional,Be.directionalLightShadows.value=Y.state.directionalShadow,Be.spotLights.value=Y.state.spot,Be.spotLightShadows.value=Y.state.spotShadow,Be.rectAreaLights.value=Y.state.rectArea,Be.ltc_1.value=Y.state.rectAreaLTC1,Be.ltc_2.value=Y.state.rectAreaLTC2,Be.pointLights.value=Y.state.point,Be.pointLightShadows.value=Y.state.pointShadow,Be.hemisphereLights.value=Y.state.hemi,Be.sunShadowMatrix.value=Y.state.sunShadowMatrix,Be.sunShadowCascade.value=Y.state.sunShadowCascade,Be.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Be.spotLightMatrix.value=Y.state.spotLightMatrix,Be.spotLightMap.value=Y.state.spotLightMap,Be.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Fs(S.state.lightProbeGridArray),q.currentProgram=dt,q.uniformsList=null,dt}function Yt(E,B,ee,q,Y){const Ce=qe.get(E),Oe=Ce.currentProgram.id+","+q+","+Y;let Re=Ce.programVariants.get(Oe);return Re===void 0?(Re=Ui(E,B,ee),Ce.programVariants.set(Oe,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=q,Ce.toneMapping=Y),Re}function sd(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=Eo.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function rd(E,B){const ee=qe.get(E);ee.outputColorSpace=B.outputColorSpace,ee.batching=B.batching,ee.batchingColor=B.batchingColor,ee.instancing=B.instancing,ee.instancingColor=B.instancingColor,ee.instancingMorph=B.instancingMorph,ee.skinning=B.skinning,ee.morphTargets=B.morphTargets,ee.morphNormals=B.morphNormals,ee.morphColors=B.morphColors,ee.morphTargetsCount=B.morphTargetsCount,ee.numClippingPlanes=B.numClippingPlanes,ee.numIntersection=B.numClipIntersection,ee.vertexAlphas=B.vertexAlphas,ee.vertexTangents=B.vertexTangents,ee.toneMapping=B.toneMapping}function tg(E,B,ee,q,Y){B.isScene!==!0&&(B=Fe),Je.resetTextureUnits();const Ce=B.fog,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,Re=pe===null?R.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ft.workingColorSpace,De=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,He=C.get(q.envMap||Oe,De),tt=q.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,dt=!!ee.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Be=!!ee.morphAttributes.position,ut=!!ee.morphAttributes.normal,Ft=!!ee.morphAttributes.color;let Tt=Ei;q.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Tt=R.toneMapping);const Et=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,tn=Et!==void 0?Et.length:0,ze=qe.get(q),dn=S.state.lights;if(ce===!0&&(we===!0||E!==oe)){const Pt=E===oe&&q.id===Q;ae.setState(q,E,Pt)}let _t=!1,ms=!1;q.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==dn.state.version||Y.isBatchedMesh&&ze.batching===!1||!Y.isBatchedMesh&&ze.batching===!0||Y.isBatchedMesh&&ze.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ze.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ze.instancing===!1||!Y.isInstancedMesh&&ze.instancing===!0||Y.isSkinnedMesh&&ze.skinning===!1||!Y.isSkinnedMesh&&ze.skinning===!0||Y.isInstancedMesh&&ze.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ze.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ze.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ze.instancingMorph===!1&&Y.morphTexture!==null||ze.envMap!==He||q.fog===!0&&ze.fog!==Ce||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ae.numPlanes||ze.numIntersection!==ae.numIntersection)||ze.vertexAlphas!==tt||ze.vertexTangents!==dt||ze.morphTargets!==Be||ze.morphNormals!==ut||ze.morphColors!==Ft||ze.morphTargetsCount!==tn||ze.numLightProbeGrids!==Fs(S.state.lightProbeGridArray)?_t=!0:(ze.outputColorSpace!==Re||ze.toneMapping!==Tt)&&(ms=!0):(_t=!0,ze.__version=q.version);let nn=ze.currentProgram;(_t===!0||ms===!0)&&(nn=ms===!0?Yt(q,B,Y,Re,Tt):Ui(q,B,Y),z&&q.isNodeMaterial&&z.onUpdateProgram(q,nn,ze));let Aa=!1,Oi=!1,gs=!1;const mt=nn.getUniforms(),Kt=ze.uniforms;if(ye.useProgram(nn.program)&&(Aa=!0,Oi=!0,gs=!0),q.id!==Q&&(Q=q.id,Oi=!0),Aa||oe!==E){ye.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),mt.setValue(U,"projectionMatrix",E.projectionMatrix),mt.setValue(U,"viewMatrix",E.matrixWorldInverse);const $t=mt.map.cameraPosition;$t!==void 0&&$t.setValue(U,Pe.setFromMatrixPosition(E.matrixWorld)),vt.logarithmicDepthBuffer&&mt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&mt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),oe!==E&&(oe=E,Oi=!0,gs=!0)}if(ze.needsLights&&(dn.state.sunShadowMap.length>0&&mt.setValue(U,"sunShadowMap",dn.state.sunShadowMap,Je),dn.state.directionalShadowMap.length>0&&mt.setValue(U,"directionalShadowMap",dn.state.directionalShadowMap,Je),dn.state.spotShadowMap.length>0&&mt.setValue(U,"spotShadowMap",dn.state.spotShadowMap,Je),dn.state.pointShadowMap.length>0&&mt.setValue(U,"pointShadowMap",dn.state.pointShadowMap,Je)),Y.isSkinnedMesh){mt.setOptional(U,Y,"bindMatrix"),mt.setOptional(U,Y,"bindMatrixInverse");const Pt=Y.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),mt.setValue(U,"boneTexture",Pt.boneTexture,Je))}Y.isBatchedMesh&&(mt.setOptional(U,Y,"batchingTexture"),mt.setValue(U,"batchingTexture",Y._matricesTexture,Je),mt.setOptional(U,Y,"batchingIdTexture"),mt.setValue(U,"batchingIdTexture",Y._indirectTexture,Je),mt.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&mt.setValue(U,"batchingColorTexture",Y._colorsTexture,Je));const In=ee.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&L.update(Y,ee,nn),(Oi||ze.receiveShadow!==Y.receiveShadow)&&(ze.receiveShadow=Y.receiveShadow,mt.setValue(U,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(Kt.envMapIntensity.value=B.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=YS()),Oi){if(mt.setValue(U,"toneMappingExposure",R.toneMappingExposure),ze.needsLights&&ng(Kt,gs),Ce&&q.fog===!0&&Se.refreshFogUniforms(Kt,Ce),Se.refreshMaterialUniforms(Kt,q,D,G,S.state.transmissionRenderTarget[E.id]),ze.needsLights&&ze.numLightProbeGrids>0){const Pt=x;let $t=0;for(const ci of S.state.lightProbeGridArray)ci.texture!==null&&(Pt.textures[$t]=ci.texture,Pt.min[$t]=ci.boundingBox.min,Pt.max[$t]=ci.boundingBox.max,Pt.resolution[$t]=ci.resolution,$t++);for(const ci in Pt)Pt[ci].length=$t;Kt.probesSH.value=Pt.textures,Kt.probesMin.value=Pt.min,Kt.probesMax.value=Pt.max,Kt.probesResolution.value=Pt.resolution}Eo.upload(U,sd(ze),Kt,Je)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Eo.upload(U,sd(ze),Kt,Je),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&mt.setValue(U,"center",Y.center),mt.setValue(U,"modelViewMatrix",Y.modelViewMatrix),mt.setValue(U,"normalMatrix",Y.normalMatrix),mt.setValue(U,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const Pt=q.uniformsGroups;for(let $t=0,ci=Pt.length;$t<ci;$t++){const od=Pt[$t];ge.update(od,nn),ge.bind(od,nn)}}return nn}function ng(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function ig(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(E,B,ee){const q=qe.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),qe.get(E.texture).__webglTexture=B,qe.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ee,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const ee=qe.get(E);ee.__webglFramebuffer=B,ee.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,ee=0){pe=E,Z=B,X=ee;let q=null,Y=!1,Ce=!1;if(E){const Re=qe.get(E);if(Re.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(U.FRAMEBUFFER,Re.__webglFramebuffer),ue.copy(E.viewport),ke.copy(E.scissor),Xe=E.scissorTest,ye.viewport(ue),ye.scissor(ke),ye.setScissorTest(Xe),Q=-1;return}else if(Re.__webglFramebuffer===void 0)Je.setupRenderTarget(E);else if(Re.__hasExternalTextures)Je.rebindTextures(E,qe.get(E.texture).__webglTexture,qe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const tt=E.depthTexture;if(Re.__boundDepthTexture!==tt){if(tt!==null&&qe.has(tt)&&(E.width!==tt.image.width||E.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(E)}}const De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ce=!0);const He=qe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[B])?q=He[B][ee]:q=He[B],Y=!0):E.samples>0&&Je.useMultisampledRTT(E)===!1?q=qe.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?q=He[ee]:q=He,ue.copy(E.viewport),ke.copy(E.scissor),Xe=E.scissorTest}else ue.copy(te).multiplyScalar(D).floor(),ke.copy(de).multiplyScalar(D).floor(),Xe=xe;if(ee!==0&&(q=W),ye.bindFramebuffer(U.FRAMEBUFFER,q)&&ye.drawBuffers(E,q),ye.viewport(ue),ye.scissor(ke),ye.setScissorTest(Xe),Y){const Re=qe.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Re.__webglTexture,ee)}else if(Ce){const Re=B;for(let De=0;De<E.textures.length;De++){const He=qe.get(E.textures[De]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+De,He.__webglTexture,ee,Re)}}else if(E!==null&&ee!==0){const Re=qe.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Re.__webglTexture,ee)}Q=-1};function ad(E){const B=qe.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=vt.textureFormatReadable(E.format),B.__typeReadable=vt.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,ee,q,Y,Ce,Oe,Re=0){if(!(E&&E.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=qe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De){ye.bindFramebuffer(U.FRAMEBUFFER,De);try{const He=E.textures[Re],tt=He.format,dt=He.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Re);const Be=ad(He);if(Be.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-q&&ee>=0&&ee<=E.height-Y&&U.readPixels(B,ee,q,Y,re.convert(tt),re.convert(dt),Ce)}finally{const He=pe!==null?qe.get(pe).__webglFramebuffer:null;ye.bindFramebuffer(U.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,B,ee,q,Y,Ce,Oe,Re=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=qe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De)if(B>=0&&B<=E.width-q&&ee>=0&&ee<=E.height-Y){ye.bindFramebuffer(U.FRAMEBUFFER,De);const He=E.textures[Re],tt=He.format,dt=He.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Re);const Be=ad(He);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.bufferData(U.PIXEL_PACK_BUFFER,Ce.byteLength,U.STREAM_READ),U.readPixels(B,ee,q,Y,re.convert(tt),re.convert(dt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Ft=pe!==null?qe.get(pe).__webglFramebuffer:null;ye.bindFramebuffer(U.FRAMEBUFFER,Ft);const Tt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await J0(U,Tt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ce),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ut),U.deleteSync(Tt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,ee=0){const q=Math.pow(2,-ee),Y=Math.floor(E.image.width*q),Ce=Math.floor(E.image.height*q),Oe=B!==null?B.x:0,Re=B!==null?B.y:0;Je.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,ee,0,0,Oe,Re,Y,Ce),ye.unbindTexture()},this.copyTextureToTexture=function(E,B,ee=null,q=null,Y=0,Ce=0){let Oe,Re,De,He,tt,dt,Be,ut,Ft;const Tt=E.isCompressedTexture?E.mipmaps[Ce]:E.image;if(ee!==null)Oe=ee.max.x-ee.min.x,Re=ee.max.y-ee.min.y,De=ee.isBox3?ee.max.z-ee.min.z:1,He=ee.min.x,tt=ee.min.y,dt=ee.isBox3?ee.min.z:0;else{const mt=Math.pow(2,-Y);Oe=Math.floor(Tt.width*mt),Re=Math.floor(Tt.height*mt),E.isDataArrayTexture?De=Tt.depth:E.isData3DTexture?De=Math.floor(Tt.depth*mt):De=1,He=0,tt=0,dt=0}q!==null?(Be=q.x,ut=q.y,Ft=q.z):(Be=0,ut=0,Ft=0);const Et=re.convert(B.format),tn=re.convert(B.type);let ze;B.isData3DTexture?(Je.setTexture3D(B,0),ze=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Je.setTexture2DArray(B,0),ze=U.TEXTURE_2D_ARRAY):(Je.setTexture2D(B,0),ze=U.TEXTURE_2D),ye.activeTexture(U.TEXTURE0),ye.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),ye.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ye.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);const dn=ye.getParameter(U.UNPACK_ROW_LENGTH),_t=ye.getParameter(U.UNPACK_IMAGE_HEIGHT),ms=ye.getParameter(U.UNPACK_SKIP_PIXELS),nn=ye.getParameter(U.UNPACK_SKIP_ROWS),Aa=ye.getParameter(U.UNPACK_SKIP_IMAGES);ye.pixelStorei(U.UNPACK_ROW_LENGTH,Tt.width),ye.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tt.height),ye.pixelStorei(U.UNPACK_SKIP_PIXELS,He),ye.pixelStorei(U.UNPACK_SKIP_ROWS,tt),ye.pixelStorei(U.UNPACK_SKIP_IMAGES,dt);const Oi=E.isDataArrayTexture||E.isData3DTexture,gs=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const mt=qe.get(E),Kt=qe.get(B),In=qe.get(mt.__renderTarget),Pt=qe.get(Kt.__renderTarget);ye.bindFramebuffer(U.READ_FRAMEBUFFER,In.__webglFramebuffer),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let $t=0;$t<De;$t++)Oi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qe.get(E).__webglTexture,Y,dt+$t),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qe.get(B).__webglTexture,Ce,Ft+$t)),U.blitFramebuffer(He,tt,He+Oe,tt+Re,Be,ut,Be+Oe,ut+Re,U.DEPTH_BUFFER_BIT,U.NEAREST);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||qe.has(E)){const mt=qe.get(E),Kt=qe.get(B);ye.bindFramebuffer(U.READ_FRAMEBUFFER,I),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let In=0;In<De;In++)Oi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.__webglTexture,Y,dt+In):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,Y),gs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Kt.__webglTexture,Ce,Ft+In):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Kt.__webglTexture,Ce),Y!==0?U.blitFramebuffer(He,tt,He+Oe,tt+Re,Be,ut,Be+Oe,ut+Re,U.COLOR_BUFFER_BIT,U.NEAREST):gs?U.copyTexSubImage3D(ze,Ce,Be,ut,Ft+In,He,tt,Oe,Re):U.copyTexSubImage2D(ze,Ce,Be,ut,He,tt,Oe,Re);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else gs?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(ze,Ce,Be,ut,Ft,Oe,Re,De,Et,tn,Tt.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(ze,Ce,Be,ut,Ft,Oe,Re,De,Et,Tt.data):U.texSubImage3D(ze,Ce,Be,ut,Ft,Oe,Re,De,Et,tn,Tt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ce,Be,ut,Oe,Re,Et,tn,Tt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ce,Be,ut,Tt.width,Tt.height,Et,Tt.data):U.texSubImage2D(U.TEXTURE_2D,Ce,Be,ut,Oe,Re,Et,tn,Tt);ye.pixelStorei(U.UNPACK_ROW_LENGTH,dn),ye.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t),ye.pixelStorei(U.UNPACK_SKIP_PIXELS,ms),ye.pixelStorei(U.UNPACK_SKIP_ROWS,nn),ye.pixelStorei(U.UNPACK_SKIP_IMAGES,Aa),Ce===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&U.generateMipmap(ze),ye.unbindTexture()},this.initRenderTarget=function(E){qe.get(E).__webglFramebuffer===void 0&&Je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Je.setTextureCube(E,0):E.isData3DTexture?Je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Je.setTexture2DArray(E,0):Je.setTexture2D(E,0),ye.unbindTexture()},this.resetState=function(){Z=0,X=0,pe=null,ye.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const Qi=.036,Cs=1.65,$o=2*Qi*Math.sin(Cs/2),qo=24,hh=new O(0,0,1),dh=i=>new O(...i);function Sm(i,e){const t=e.clone().cross(i).normalize();return new ds().setFromRotationMatrix(new ht().makeBasis(i,t,i.clone().cross(t)))}function Ms(i){return Sm(new O(i==="left"?1:-1,0,0),hh)}function KS(i,e){const t=dh(i),n=dh(e),s=t.distanceTo(n),r=n.clone().sub(t).normalize(),a=Math.asin(s/(2*Qi)),o=t.lerp(n,.5).addScaledVector(hh,Qi*Math.cos(a)),l=c=>o.clone().addScaledVector(r,Qi*Math.sin(c)).addScaledVector(hh,-Qi*Math.cos(c));return{halfAngle:a,pose(c){const h=l(c-Cs),d=l(c),u=d.clone().sub(h).normalize(),f=l(c-Cs/2).sub(h.clone().lerp(d,.5)).normalize();return{eye:h.toArray(),tip:d.toArray(),rotation:Sm(u,f)}}}}const ho=Array.from({length:qo+1},(i,e)=>{const t=-Cs/2+Cs*e/qo;return new O($o/2+Qi*Math.sin(t),0,Qi*(Math.cos(t)-Math.cos(Cs/2)))});function To(i,e,t){const n=dh(i),s=e==="tip"?ho.at(-1):e==="middle"?ho[qo/2]:ho[0],r=ho.map(a=>a.clone().sub(s).applyQuaternion(t).add(n).toArray());return{points:r,eye:r[0],tip:r.at(-1),middle:r[qo/2],heldAt:e}}function JS(i,e,t=.0025){return Array.from({length:9},(n,s)=>{const r=s/8,a=i.map((o,l)=>o+(e[l]-o)*r);return a[2]+=t*Math.sin(Math.PI*r),a})}const jS=Math.PI*2,QS=i=>i*Math.PI/180,af=(i,e,t)=>Math.min(t,Math.max(e,i)),e1=i=>(i+3*Math.PI)%jS-Math.PI,rr=Math.hypot(.028,.11257),Ts=Math.hypot(.1349,.0052),wm=Math.atan2(.11257,.028),Em=Math.atan2(.0052,.1349),uh=.0611,Zo=.119,fh=[[-1.91986,1.91986],[-1.74533,1.74533],[-1.69,1.69],[-1.65806,1.65806],[-2.74385,2.84121]],Tm={left:{position:[-.26,-.14,0],yaw:.55},right:{position:[.26,-.14,0],yaw:Math.PI-.55}};function t1(i,e){const{position:t,yaw:n}=Tm[i],[s,r,a,o]=e,l=n-s,c=Math.cos(l),h=Math.sin(l),d=t[0]+.0388353*Math.cos(n),u=t[1]+.0388353*Math.sin(n),f=(N,z,W)=>[d+c*N-h*W,u+h*N+c*W,z],p=wm-r,v=Em-r-a,m=-r-a-o,g=.0303992,y=.1166,b=g+rr*Math.cos(p),x=y+rr*Math.sin(p),A=b+Ts*Math.cos(v),S=x+Ts*Math.sin(v),_=A+uh*Math.cos(m),w=S+uh*Math.sin(m),P=-1778e-7,R=-.0182778+.018;return{base:[...t],shoulder:f(g,y,R),elbow:f(b,x,R),wrist:f(A,S,R),palm:f(_,w,P),tip:f(_+Zo*Math.cos(m),w+Zo*Math.sin(m),P)}}function Am(i,e,t=-50){const{position:n,yaw:s}=Tm[i],r=e[0]-n[0]-.0388353*Math.cos(s),a=e[1]-n[1]-.0388353*Math.sin(s),o=-1778e-7,l=Math.max(Math.hypot(r,a),18e-5),c=Math.atan2(a,r)-Math.asin(o/l),h=e1(s-c),d=Math.sqrt(l*l-o*o);let u=null;for(let f=0;f<=100;f++){const p=QS(t+(f%2?1:-1)*Math.ceil(f/2)),v=uh+Zo,m=d-.0303992-v*Math.cos(p),g=e[2]-.1166-v*Math.sin(p),y=(m*m+g*g-rr*rr-Ts*Ts)/(2*rr*Ts),b=-Math.acos(af(y,-1,1)),x=Math.atan2(g,m)-Math.atan2(Ts*Math.sin(b),rr+Ts*Math.cos(b)),A=wm-x,S=Em-x-b-A,_=-p-A-S,w=[h,A,S,_,Math.PI/2+.04867].map((N,z)=>af(N,...fh[z])),P=t1(i,w),R=Math.hypot(...P.tip.map((N,z)=>N-e[z]));if((!u||R<u.error)&&(u={angles:w,points:P,error:R}),R<1e-5)break}return u}const ph=Math.PI/2+.04867;function n1(i,e,t,n=ph,s=-50){const{points:r}=Am(i,e,s),a=r.palm.map((f,p)=>(f-r.tip[p])/Zo),o=Math.hypot(a[0],a[1]);if(o<1e-8)return n;const l=[a[1]/o,-a[0]/o,0],c=[-a[2]*l[1],a[2]*l[0],a[0]*l[1]-a[1]*l[0]],h=f=>t.reduce((p,v,m)=>p+v*f[m],0),d=ph+Math.atan2(h(c),h(l)),u=[-2,-1,0,1,2].map(f=>d+f*Math.PI).filter(f=>f>=fh[4][0]&&f<=fh[4][1]);return u.reduce((f,p)=>Math.abs(p-n)<Math.abs(f-n)?p:f,u[0])}const Lt=Object.freeze({halfWidth:.064,halfDepth:.083,height:.024,hover:.063}),vn=Object.freeze(Object.fromEntries(["A","B"].flatMap((i,e)=>[-.019,0,.019].map((t,n)=>[i+(n+1),[(e?1:-1)*.014,t,Lt.height]])))),on=Object.freeze(Object.fromEntries(["left","right"].map((i,e)=>{const t=e?1:-1;return[i,{home:[t*.122,.025,.12],ready:[t*.089,-.049,.105],handoff:[t*$o/2,-.003,.111],...Object.fromEntries(Object.entries(vn).map(([n,[s,r]])=>[n,[s,r,Lt.hover]]))}]}))),ln=["left","right"],ss=(i,e)=>i.map((t,n)=>t-e[n]),As=(i,e)=>i.reduce((t,n,s)=>t+n*e[s],0),i1=i=>Math.hypot(...i),Ot=(i,e)=>i1(ss(i,e)),Jn=(i,e,t)=>i.map((n,s)=>n+t*(e[s]-n)),nr=(i,e,t)=>Math.min(t,Math.max(e,i));function gt(i,e){throw new el(i,e)}function Ao(i,e){return ln.includes(i)||gt('Choose the "left" or "right" arm.',e),i}function Rm(i,e){return Ot(e,[i==="left"?-.014:.014,-.003,.111])<1e-4}function of(i,e){return Rm(i,e)?"handoff":Object.entries(on[i]).find(([,t])=>Ot(t,e)<.001)?.[0]??null}function lf({holder:i="left"}={}){Ao(i,1);const e=Object.fromEntries(ln.map(t=>[t,{position:[...on[t].home],site:"home",jaw:t===i?"closed":"open",jawAmount:t===i?0:1,moving:!1,wristRoll:ph,pitchDegrees:-50}]));return{arms:e,holder:i,shuttle:To(e[i].position,"eye",Ms(i)),passage:null,strands:[],events:[],status:"idle",error:"",line:null,phase:"At home",tick:0}}function uo(i,e,t){const n=ss(t,e),s=nr(As(ss(i,e),n)/(As(n,n)||1),0,1);return Ot(i,Jn(e,t,s))}function s1(i,e,t,n){const s=ss(e,i),r=ss(n,t),a=ss(i,t),o=As(s,s),l=As(r,r),c=As(s,r),h=As(s,a),d=As(r,a),u=o*l-c*c;if(u>1e-12){const f=(c*d-l*h)/u,p=(o*d-c*h)/u;if(f>=0&&f<=1&&p>=0&&p<=1)return Ot(Jn(i,e,f),Jn(t,n,p))}return Math.min(uo(i,t,n),uo(e,t,n),uo(t,i,e),uo(n,i,e))}function r1(i){return[[i.shoulder,i.elbow,.019],[i.elbow,i.wrist,.018],[i.wrist,i.palm,.013],[i.palm,i.tip,.008]]}const Cm=[{name:"Pad",w:Lt.halfWidth,d:Lt.halfDepth,h:Lt.height},{name:"Tray",w:.077,d:.092,h:.0093},{name:"Tray",w:.085,d:.099,h:.0058}];function Pm(i,e,t,n){let s=0,r=1;for(let a=0;a<3;a++){const o=e[a]-i[a];if(Math.abs(o)<1e-12){if(i[a]<t[a]||i[a]>n[a])return!1}else{const l=(t[a]-i[a])/o,c=(n[a]-i[a])/o;if(s=Math.max(s,Math.min(l,c)),r=Math.min(r,Math.max(l,c)),s>r)return!1}}return!0}function a1(i,e,t){const[n,s,r]=e.at(-1),a=Jn(n,s,1-.019/Ot(n,s)),o=[...e.slice(0,-1),[n,a,r],[a,s,0]];for(const[l,c,h]of o){Math.min(l[2],c[2])<h-5e-5&&gt(`Table obstruction under the ${i} arm.`,t);for(const{name:d,w:u,d:f,h:p}of Cm){if(Math.min(l[2],c[2])>=p+h-5e-5)continue;const v=[-u-h,-f-h,-h],m=[u+h,f+h,p+h-5e-5];Pm(l,c,v,m)&&gt(`${d} obstruction. Lift the ${i} tool to clear the fixture.`,t)}}}function Lm(i,[e,t,n],s){(Math.abs(e)>.19||t<-.13||t>.12||n>.22||n<.002)&&gt(`Workspace limit on the ${i} arm. Return the target to the work area.`,s)}function cf(i,e,t={}){const n={};for(const s of ln){const r=i[s],[a,o,l]=r;Lm(s,r,e),Math.abs(a)<=Lt.halfWidth&&Math.abs(o)<=Lt.halfDepth&&l<Lt.height-5e-5&&gt("Pad obstruction. The tool cannot pass below the pad surface.",e);const c=Am(s,r,t[s]);(!Number.isFinite(c.error)||c.error>.002)&&gt(`Workspace limit on the ${s} arm. This pose exceeds the arm's reach or joint limits.`,e),n[s]=r1(c.points),a1(s,n[s],e)}for(const[s,r,a]of n.left)for(const[o,l,c]of n.right)s1(s,r,o,l)<a+c&&gt("Arm collision. The arms need more clearance along this path. Park one arm or separate their targets.",e)}function o1(){return new Promise(i=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(i):setTimeout(()=>i(performance.now()),16)})}function Ww({onChange:i=()=>{},onEvent:e=()=>{},speed:t=1,frame:n=o1}={}){let s=lf(),r=Ms("left"),a=null,o=null,l=0,c=nr(Number(t)||1,.25,12);const h=Symbol("interrupted");function d(k=0){if(s.status==="running"){const G=s.shuttle,D=ss(G.middle,G.eye),F=ss(G.tip,G.eye),le=[D[1]*F[2]-D[2]*F[1],D[2]*F[0]-D[0]*F[2],D[0]*F[1]-D[1]*F[0]];for(const te of ln){const de=s.arms[te];if((te===s.holder||de.jawAmount<1&&[G.tip,G.eye,G.middle].some(K=>Ot(de.position,K)<.0012))&&k>0){const K=n1(te,de.position,le,de.wristRoll,de.pitchDegrees),fe=4*k/1e3;de.wristRoll+=nr(K-de.wristRoll,-fe,fe)}}}i(s)}function u(k){if(k!==l)throw h}function f(k,G={}){const D={type:k,line:s.line,tick:s.tick,...G};s.events.push(D),s.events.length>1024&&s.events.shift();const F=l;if(e(D,s),F!==l)throw h}function p(k=s.shuttle.heldAt){s.shuttle=To(s.arms[s.holder].position,k,r)}const v=()=>Object.fromEntries(ln.map(k=>[k,s.arms[k].position]));function m(){for(const k of ln)s.arms[k].moving=!1}async function g(k,G,D){const F=await n();u(G);let le=F,te=0;for(;te<k;){const de=await n();u(G);const xe=Math.min(k-te,nr(de-le,1,50)*c);te+=xe,le=de,D(Math.min(1,te/k)),s.tick++,d(xe),u(G)}}function y(k,G){cf(k,G,{left:s.arms.left.pitchDegrees,right:s.arms.right.pitchDegrees})}async function b(k,G,D,F,le,te){const de={left:s.arms.left.pitchDegrees,right:s.arms.right.pitchDegrees},xe={[k]:D,[G]:F},K=Math.max(...ln.map(ce=>Math.abs(xe[ce]-de[ce])));if(!K)return;let fe=0;await g(250,le,ce=>{const we=Math.max(1,Math.ceil(K*(ce-fe)));for(let me=1;me<=we;me++){const Pe=fe+(ce-fe)*me/we,Me=Object.fromEntries(ln.map(Fe=>[Fe,de[Fe]+Pe*(xe[Fe]-de[Fe])]));cf(v(),te,Me);for(const Fe of ln)s.arms[Fe].pitchDegrees=Me[Fe]}fe=ce})}async function x(k,G,D,F=!0,le=null){const te=Object.fromEntries(ln.map(Pe=>[Pe,[...s.arms[Pe].position]])),de=Object.fromEntries(ln.map(Pe=>[Pe,s.arms[Pe].site])),xe=Object.keys(k),K=Object.fromEntries(xe.map(Pe=>[Pe,Ot(te[Pe],k[Pe])])),fe=Math.max(...Object.values(K));let ce=0;for(const Pe of xe)s.arms[Pe].moving=K[Pe]>1e-6;const we=Math.max(90,fe/.225*1e3);let me=0;fe>1e-6&&await g(we,G,Pe=>{const Me=Pe*Pe*(3-2*Pe),Fe=Math.max(1,Math.ceil((Me-me)*fe/.0015));for(let Ze=1;Ze<=Fe;Ze++){const it=me+(Me-me)*Ze/Fe,U={...te};for(const Ye of xe)U[Ye]=Jn(te[Ye],k[Ye],it);y(U,D);let Mt=null;xe.includes(s.holder)&&(Mt=To(U[s.holder],s.shuttle.heldAt,r),W(Mt,D));for(const Ye of xe)s.arms[Ye].position=U[Ye],s.arms[Ye].site=of(Ye,U[Ye]);Mt&&(s.shuttle=Mt),le?.()}ln.every(Ze=>(K[Ze]??0)>1e-6)&&Me>me&&ce++,me=Me}),u(G);for(const Pe of xe){const Me=s.arms[Pe];Me.site=of(Pe,Me.position),Me.moving=!1,F&&K[Pe]>1e-6&&f("move",{arm:Pe,side:Pe,from:de[Pe],to:Me.site,position:[...Me.position]})}if(F&&ce){const Pe=Object.fromEntries(ln.map(Me=>[Me,s.arms[Me].site]));f("overlap",{from:de,to:Pe,ticks:ce})}}async function A(k,G,D,F){const le=s.arms[k].position,te=v();function de(xe,K){const fe=Math.max(1,Math.ceil(Ot(xe,K)/.0015));try{for(let ce=1;ce<=fe;ce++)y({...te,[k]:Jn(xe,K,ce/fe)},F);return!0}catch(ce){if(ce instanceof el)return!1;throw ce}}if(!de(le,G)){const xe=Jn(le,G,.5),K=[le,G,xe].flatMap(ce=>[-.065,.065,0].flatMap(we=>[.025,.075,.125].map(me=>[ce[0],nr(ce[1]+we,-.12,.11),ce[2]+me])));K.sort((ce,we)=>Ot(le,ce)+Ot(ce,G)-Ot(le,we)-Ot(we,G));const fe=K.find(ce=>de(le,ce)&&de(ce,G));fe||gt("The receiving path is obstructed. Start the pass from the other bank, or exchange the shuttle and retry.",F),await x({[k]:fe},D,F,!1)}await x({[k]:G},D,F,!1)}function S(k){const[G,D,F,le]=k.args,te=Ao(G,k.line);if(k.kind==="move_to"){const de=[D,F,le];de.some(K=>typeof K!="number"||!Number.isFinite(K))&&gt("move_to needs three numeric coordinates in millimetres.",k.line);const xe=de.map(K=>K/1e3);return Lm(te,xe,k.line),[te,xe]}return D==="catch"?((s.passage?.stage!=="emerged"||te!==s.passage.receiver)&&gt("The receiving arm can align at catch after the shuttle tip emerges.",k.line),[te,s.shuttle.tip]):((typeof D!="string"||!Object.hasOwn(on[te],D))&&gt("Choose home, ready, handoff, or a marked site from A1 to B3.",k.line),[te,on[te][D]])}function _(k,G){(s.holder!==k||s.arms[k].jaw!=="closed")&&gt(`The ${k} arm needs to hold the carrier. It is in the ${s.holder} gripper.`,G)}async function w(k,G,D){_(k,D);const F=R(k,D),le=N();le?.sites.at(-1)===F&&gt(`The current strand already ends at ${F}. Move to a different site.`,D),await x({[k]:on[k][F]},G,D,!1),s.phase=`Touching ${F}`,await x({[k]:vn[F]},G,D,!1),u(G);const te=le??z();te.sites.push(F),te.pending=F,f("anchor",{arm:k,side:k,site:F,strand:s.strands.length-1}),d(),u(G),s.phase=`Lifting from ${F}`,await x({[k]:on[k][F]},G,D,!1)}async function P(k,G,D,F){k===G&&gt("Transfer needs a different receiving arm.",F),_(k,F),s.arms[G].jaw!=="open"&&gt("The receiver needs an open gripper.",F),ln.every(de=>Rm(de,s.arms[de].position))&&(s.phase="Spacing the jaws for the curved shuttle",await x({left:on.left.handoff,right:on.right.handoff},D,F,!1)),(!ln.every(de=>Ot(s.arms[de].position,on[de].handoff)<.003)||Ot(s.arms.left.position,s.arms.right.position)>$o+.003)&&gt("Transfer blocked. Bring both tips to their handoff poses before exchanging the carrier.",F),await I(Ms(s.shuttle.heldAt==="eye"?k:G),D,F);const te=s.shuttle.heldAt==="eye"?"tip":"eye";await Z(k,G,te,D,F),f("transfer",{from:k,to:G})}function R(k,G){const D=s.arms[k].position,F=Object.keys(vn).find(le=>{const[te,de]=vn[le],xe=[Math.sign(te)*.034,Math.sign(de)*.052,Lt.hover];return Ot(D,on[k][le])<.002||Ot(D,xe)<.002});return F||gt("Move the carrier to a marked site before starting a passage.",G),F}function N(){const k=s.strands.at(-1);return k&&!k.finished?k:null}function z(){const k={sites:[],passes:[],links:[],closure:null,pending:null,finished:!1};return s.strands.push(k),k}function W(k,G){for(let D=1;D<k.points.length;D++){const F=k.points[D-1],le=k.points[D],te=Math.min(F[2],le[2]);te<-5e-5&&gt("Table obstruction. Lift the freely carried shuttle.",G);for(const de of Cm)te>=de.h-5e-5||Pm(F,le,[-de.w,-de.d,0],[de.w,de.d,de.h-5e-5])&&gt(`${de.name} obstruction. Lift the free shuttle. Only a guided pass can go below a port.`,G)}}async function I(k,G,D){const F=r.clone(),le=F.angleTo(k);if(le<1e-5)return;let te=0;await g(230,G,de=>{const xe=Math.max(1,Math.ceil((de-te)*le*$o/.001));for(let K=1;K<=xe;K++){const fe=F.clone().slerp(k,te+(de-te)*K/xe),ce=To(s.arms[s.holder].position,s.shuttle.heldAt,fe);W(ce,D),r=fe,s.shuttle=ce}te=de})}async function V(k,G,D){const F=s.arms[k],le=F.jawAmount,te=G?0:1;await g(160,D,de=>{F.jawAmount=le+de*(te-le)}),F.jaw=G?"closed":"open"}async function Z(k,G,D,F,le){_(k,le),(s.arms[G].jaw!=="open"||Ot(s.arms[G].position,s.shuttle[D])>.0012)&&gt("The open receiving jaw must align with the exposed shuttle before catching it.",le),s.phase="Closing receiving gripper",await V(G,!0,F),s.holder=G,p(D),s.phase="Opening giving gripper",await V(k,!1,F)}async function X(k,G,D,F){if(s.shuttle.heldAt==="eye")return;const le=[...s.arms[G].position];await x({[k]:on[k].handoff},D,F,!1),await I(Ms(G),D,F),await A(G,s.shuttle.middle,D,F),await Z(k,G,"middle",D,F),await A(k,on[k].home,D,F),await I(Ms(k),D,F),await A(k,s.shuttle.eye,D,F),await Z(G,k,"eye",D,F),await A(G,le,D,F)}function pe(k,G,D,F,le){const te=k[2]>=Lt.height&&G[2]<Lt.height,de=k[2]<Lt.height&&G[2]>=Lt.height;if(te||de){const xe=Jn(k,G,(Lt.height-k[2])/(G[2]-k[2])),K=te?D.fromSite:D.toSite;Ot(xe,vn[K])>5e-4&&gt("The shuttle missed the selected guide opening. Reset and realign.",le),te?(D.entry=xe,D.trace.push(xe),f("pierce",{arm:F,site:K,position:xe})):(D.exit=xe,D.trace.push(xe),f("emerge",{arm:F,site:K,position:xe}))}G[2]<Lt.height&&(D.minZ=Math.min(D.minZ,G[2]),D.trace.push([...G]))}async function Q(k,G,D,F,le,te){const de=s.passage;let xe=k;s.arms[D].moving=!0,await g(F?730:850,le,K=>{const fe=k+(G-k)*K,ce=Math.max(1,Math.ceil(Math.abs(fe-xe)*Qi/65e-5));for(let we=1;we<=ce;we++){const me=a.pose(xe+(fe-xe)*we/ce),Pe=F?me.tip:me.eye,Me={...v(),[D]:Pe};y(Me,te);const Fe=s.shuttle;if(s.arms[D].position=Pe,s.arms[D].site=null,r=me.rotation,p(F?"tip":"eye"),F){if(s.shuttle.eye[2]<Lt.height){if(!de.eyeBelow){const Ze=(Lt.height-Fe.eye[2])/(s.shuttle.eye[2]-Fe.eye[2]);de.threadTrace.push(Jn(Fe.eye,s.shuttle.eye,Ze))}de.eyeBelow=!0,de.threadTrace.push([...s.shuttle.eye])}if(de.eyeBelow&&Fe.eye[2]<Lt.height&&s.shuttle.eye[2]>=Lt.height){const Ze=(Lt.height-Fe.eye[2])/(s.shuttle.eye[2]-Fe.eye[2]),it=Jn(Fe.eye,s.shuttle.eye,Ze);Ot(it,vn[de.toSite])<5e-4&&(de.eyeExit=it,de.threadTrace.push(it))}}else pe(Fe.tip,s.shuttle.tip,de,D,te)}xe=fe}),s.arms[D].moving=!1}async function oe(k,G,D,F){_(k,F),s.passage&&gt("Catch and draw the current shuttle before starting another pass.",F);const le=R(k,F),te=G??(le[0]==="A"?"B":"A")+le[1];(typeof te!="string"||!Object.hasOwn(vn,te)||le[0]===te[0])&&gt("Choose an exit on the opposite bank of the practice seam.",F);const de=N()?.pending;de&&de!==le&&gt(`Start the pending pass at ${de}.`,F);const xe=k==="left"?"right":"left";o=[...s.arms[xe].position],a=KS(vn[le],vn[te]),s.phase="Indexing shuttle grip",await X(k,xe,D,F),le[1]===te[1]&&k==="left"!=(le[0]==="A")&&await b(k,xe,-30,-90,D,F);const K=N()?.passes.at(-1),fe=K?await ne(k,K.eyeExit,vn[le],D,F):null,ce=-a.halfAngle-.18,we=a.halfAngle+.18,me=a.pose(ce);s.phase=`Aligning at ${le}`;const Pe=[me.eye[0],me.eye[1],Math.max(.118,me.eye[2]+.012)];await x({[k]:Pe},D,F,!1),await I(me.rotation,D,F),await x({[k]:me.eye},D,F,!1),s.passage={site:le,fromSite:le,toSite:te,driver:k,receiver:xe,stage:"driving",entry:null,exit:null,trace:[],minZ:Lt.height,captured:!1,drawn:!1,eyeBelow:!1,eyeExit:null,threadTrace:[],link:fe},s.phase=`Driving ${le} → ${te}`,await Q(ce,we,k,!1,D,F);const Me=s.passage;(!Me.entry||!Me.exit||Me.minZ>Lt.height-.001||!Me.trace.some((Fe,Ze,it)=>Ze&&Fe[0]*it[Ze-1][0]<=0&&Fe[2]<Lt.height-.001))&&gt("The tip must enter, pass beneath the seam and emerge at the exit.",F),Me.stage="emerged",s.phase=`Tip exposed at ${te}`}async function ue(k,G,D){const F=s.passage;(!F||F.stage!=="emerged")&&gt("Drive the shuttle through a guide before catching it.",D),k!==F.receiver&&gt(`The ${F.receiver} arm is the receiver for this pass.`,D),await Z(F.driver,k,"tip",G,D),F.captured=!0,F.stage="captured",f("capture",{arm:k,from:F.driver,to:k,position:[...s.shuttle.tip]})}async function ke(k,G,D){const F=s.passage;(!F||F.stage!=="captured"||k!==F.receiver)&&gt("Align and close the receiving jaw on the emerged shuttle before drawing it through.",D);const le=F.driver;_(k,D),F.stage="drawing",s.phase="Clearing the driving arm",await A(le,on[le].home,G,D),s.phase=`Drawing eye through ${F.toSite}`;const te=a.halfAngle+.18;await Q(te,te+Cs,k,!0,G,D),F.eyeExit||gt("The threaded eye has not cleared the exit guide.",D),F.stage="returning",s.phase="Returning the shuttle",await x({[k]:on[k].handoff},G,D,!1),await I(Ms(le),G,D),await x({[le]:s.shuttle.eye},G,D,!1),await Z(k,le,"eye",G,D),await A(k,o,G,D),await x({[le]:on[le][F.toSite]},G,D,!1),await b(le,k,-50,-50,G,D),F.drawn=!0;const de=N()??z();F.link&&de.links.push(F.link),de.pending||(de.sites.push(F.fromSite),f("anchor",{arm:le,side:le,site:F.fromSite,strand:s.strands.length-1})),de.pending=null,de.sites.push(F.toSite),de.passes.push({...F,stage:"drawn"}),f("draw",{arm:k,site:F.toSite,position:F.eyeExit}),f("anchor",{arm:le,side:le,site:F.toSite,strand:s.strands.length-1}),s.phase=`Pass drawn at ${F.toSite}`,s.passage=null,a=null}async function Xe(k,G,D){_(k,D);const F=R(k,D),le=N();if(!le?.pending)return w(k,G,D);le.pending===F&&gt(`The current strand already ends at ${F}. Move to a different site.`,D),await x({[k]:on[k][le.pending]},G,D,!1),await oe(k,F,G,D);const te=s.passage.receiver;await A(te,s.shuttle.tip,G,D),await ue(te,G,D),await ke(te,G,D)}async function ne(k,G,D,F,le){s.phase="Laying the surface strand",await x({[k]:G},F,le,!1);const te=[[...s.shuttle.eye]],de=()=>{const xe=s.shuttle.eye;Ot(te.at(-1),xe)>=.001&&te.push([...xe])};for(const xe of JS(G,D).slice(1))await x({[k]:xe},F,le,!1,de);return Ot(te.at(-1),s.shuttle.eye)>1e-6&&te.push([...s.shuttle.eye]),te}async function Ae(k,G){const{kind:D,line:F}=k;if(s.line=F,s.passage?.stage==="interrupted"&&gt("Reset the pad to clear the interrupted pass, then run your corrected program.",F),s.passage&&!["catch_shuttle","draw"].includes(D)&&(D!=="move"&&D!=="move_to"||k.args[0]!==s.passage.receiver||s.passage.stage!=="emerged")&&gt("The shuttle is in the guide. Align the receiving arm at catch, catch the shuttle, then draw.",F),D==="parallel"||D==="move"||D==="move_to"){const K=D==="parallel"?k.moves:[k],fe=Object.fromEntries(K.map(S));s.phase=D==="parallel"?"Moving both arms":`Moving ${K[0].args[0]} arm`,D==="move"&&k.args[1]==="catch"?await A(k.args[0],s.shuttle.tip,G,F):await x(fe,G,F);return}const le=Ao(k.args[0],F);if(D==="drive")return oe(le,k.args[1],G,F);if(D==="catch_shuttle")return ue(le,G,F);if(D==="draw")return ke(le,G,F);if(D==="transfer")return P(le,Ao(k.args[1],F),G,F);if(D==="anchor")return Xe(le,G,F);_(le,F);const te=s.strands.at(-1);(!te||te.finished||te.sites.length<2||te.pending||!te.passes.length)&&gt("Finish needs an open strand with at least two different anchored sites.",F);const de=[...s.arms[le].position],xe=te.passes.at(-1);s.shuttle.heldAt!=="eye"&&await X(le,le==="left"?"right":"left",G,F),te.passes.length===1?te.closure=await ne(le,xe.eyeExit,xe.entry,G,F):await x({[le]:xe.eyeExit},G,F,!1),s.phase="Fastening the bench clip",await g(180,G,()=>{}),te.clip=[...s.shuttle.eye],u(G),te.finished=!0,await x({[le]:de},G,F,!1),f("finish",{arm:le,side:le,strand:s.strands.length-1,sites:[...te.sites]})}return{get state(){return s},setSpeed(k){Number.isFinite(k)&&(c=nr(k,.25,12))},reset(k={}){return l++,s=lf(k),r=Ms(s.holder),a=null,o=null,d(),s},stop(){if(s.status!=="running")return s;l++,m();for(const G of ln)s.arms[G].jaw=G===s.holder?"closed":"open",s.arms[G].jawAmount=G===s.holder?0:1;const k=s.passage;return k&&!(k.stage==="emerged"&&s.holder===k.driver)&&!(k.stage==="captured"&&s.holder===k.receiver)&&(k.stage="interrupted"),s.status="stopped",s.phase="Motion stopped",f("stop"),d(),s},async run(k){if(s.status==="running")return s;const G=++l;s.error="",s.line=null,s.status="running";try{const D=Hf(k);for(const F of D){if(G!==l)return s;await Ae(F,G),u(G),d()}if(G!==l)return s;s.status="complete",s.phase="Program complete",f("complete")}catch(D){if(D===h||G!==l)return s;m(),s.status="blocked",s.error=D.message,s.line=D.line??s.line,s.phase="Program blocked",f("blocked",{message:D.message})}return d(),s}}}const Im={A1:[24,12],B1:[76,12],A2:[24,40],B2:[76,40],A3:[24,68],B3:[76,68]},Zr=[["A1","B1"],["A2","B2"],["A3","B3"]],mh=[["A1","B1","A2","B2","A3","B3"]],Ro=[["A1","B2"],["A2","B1"]],hf=[["A2","B3"],["A3","B2"]],td=[{id:"separate",title:"Separate bars",paths:Zr,description:"An interrupted pattern gives each row its own strand.",tradeoff:"After each curved pass, a clip holds a short bridge over the same row. Count three finishes."},{id:"continuous",title:"Continuous zigzag",paths:mh,description:"A running pattern carries one thread through all three rows.",tradeoff:"Between passes, the thread travels along the surface to the next entry. Count two diagonal links and one finish."},{id:"crossed",title:"Crossed pair",paths:Ro,description:"Each needle pass enters on one row and exits on an adjacent row.",tradeoff:"The two clipped bridges make an X on top of the pad. Follow each strand separately through the crossing."}],gh=(i,e)=>i.length===e.length&&i.every((t,n)=>t===e[n]),df=(i,e,t)=>i.fromSite===e&&i.toSite===t||i.fromSite===t&&i.toSite===e,Yo=i=>Array.isArray(i)&&i.length===3&&i.every(Number.isFinite),Nm=i=>Array.isArray(i)&&i.length>=2&&i.every(Yo),cs=(i,e)=>Math.hypot(...i.map((t,n)=>t-e[n]))<5e-4;function uf(i,e,t){if(!Nm(i)||!cs(i[0],e)||!cs(i.at(-1),t))return!1;const n=Math.min(e[2],t[2]);return i.some((s,r)=>{const a=i[r-1];if(!a||a[0]===s[0])return!1;const o=-a[0]/(s[0]-a[0]);return o>=0&&o<=1&&a[2]+o*(s[2]-a[2])<n-1e-6})}function l1(i){return!i.captured||!i.drawn||i.driver===i.receiver||!Object.hasOwn(vn,i.fromSite)||!Object.hasOwn(vn,i.toSite)||i.fromSite[0]===i.toSite[0]||!Yo(i.entry)||!Yo(i.exit)||!cs(i.entry,vn[i.fromSite])||!cs(i.exit,vn[i.toSite])?!1:uf(i.trace,i.entry,i.exit)&&uf(i.threadTrace,i.entry,i.exit)}function Yr(i){return(i.strands||[]).filter(e=>e.sites.length)}function Co(i){return(i.passes||[]).filter(l1)}function ff(i,e,t){const n=Math.min(e[2],t[2]);return Nm(i)&&cs(i[0],e)&&cs(i.at(-1),t)&&i.every(s=>s[2]>=n-1e-6)&&i.some(s=>s[2]>n)}function vh(i){const e=Co(i);return!i.finished||!Yo(i.clip)||!e.length||!gh(i.sites,e.flatMap(t=>[t.fromSite,t.toSite]))?!1:e.length===1?cs(i.clip,e[0].entry)&&ff(i.closure,e[0].exit,e[0].entry):cs(i.clip,e.at(-1).exit)&&i.links?.length===e.length-1&&i.links.every((t,n)=>ff(t,e[n].exit,e[n+1].entry))}function fo(i,e){const t=Yr(i);return t.length===e.length&&e.every(n=>t.some(s=>vh(s)&&(gh(s.sites,n)||gh(s.sites,[...n].reverse()))))}function c1(i,e,t){return i.events.some(n=>n.type==="transfer"&&n.from===e&&n.to===t)}const pf=['for entry in ["A1"]:','    move("left", entry)','    drive("left")','    move("right", "catch")','    catch_shuttle("right")','    draw("right")','    finish("left")'].join(`
`);function mf(i,e){return['move("left", "'+i+'")','drive("left", "'+e+'")','move("right", "catch")','catch_shuttle("right")','draw("right")','finish("left")'].join(`
`)}const h1=[{id:"orient",domains:["motion","motion"],title:"Meet the two arms",shortTitle:"Arm orientation",eyebrow:"Orientation",brief:"Spot the curved practice needle in Left’s jaw. Run the starter to move Left, then add a move that brings Right to its own ready mark.",objectives:["Left tip at ready","Right tip at ready"],hints:["Watch the needle. Which arm still shows Home after the starter runs?","Each move takes two names in quotes. The first names an arm and the second names a position.",'Copy the move onto a new line and change the first "left" to "right" on that line.'],starter:`# Watch the needle travel with Left.
move("left", "ready")

# Bring the receiving arm to ready.
`,check(i){return[i.arms.left.site==="ready",i.arms.right.site==="ready"]}},{id:"parallel",domains:["motion","motion"],title:"Move in parallel",shortTitle:"Parallel motion",eyebrow:"Coordination",brief:"The needle arm and the receiving arm have separate ready marks. Start them together so both are moving during the same part of the trip.",objectives:["Both tips at ready","Travel to ready overlapped"],hints:["Watch the first run. What is Right doing while Left is moving?","A parallel block starts one move for each arm on the same simulation clock.","Put with parallel(): above the two move lines and indent both by four spaces."],starter:`# These moves run one after the other.
move("left", "ready")
move("right", "ready")
`,check(i){return[["left","right"].every(e=>i.arms[e].site==="ready"),i.events.some(e=>e.type==="overlap"&&e.ticks>0&&e.to.left==="ready"&&e.to.right==="ready")]}},{id:"exchange",domains:["motion","motion"],title:"Exchange the needle",shortTitle:"Needle handoff",eyebrow:"Handoff",brief:"Meet at the handoff marks. Have Right take the needle and send Left home. Watch which jaw closes before the other opens.",objectives:["Right received and holds the needle","Empty left arm parked at home"],hints:["Run the two moves. Watch the gap between the jaws at their handoff marks.","The transfer command names the current holder first, then the receiving arm.",'After the approach, add transfer("left", "right") and move("left", "home").'],starter:`with parallel():
    move("left", "handoff")
    move("right", "handoff")

# Pass the needle, then park the empty arm.
`,check(i){const e=c1(i,"left","right");return[e&&i.holder==="right",e&&i.arms.left.site==="home"]}},{id:"separate",domains:["pattern","pattern"],title:"Make interrupted stitches",shortTitle:"Separate stitches",eyebrow:"Interrupted",brief:"Run the first row. Left drives the curved needle under the seam. Right catches it and draws the thread through. Extend the loop to clip a separate stitch on every row.",objectives:["A drawn pass across each row","Three separately clipped stitches"],targetPaths:Zr,hints:["A and B mark opposite banks. Watch row 1 from the side. Where does the tip emerge before Right catches it?","drive picks the exit on the opposite bank in the same row. Keep finish inside the loop to clip each stitch.",'Extend the first line to for entry in ["A1", "A2", "A3"]: and keep the remaining lines indented.'],starter:`# Watch one stitch. Extend the entry list to sew all three.
`+pf+`
`,check(i){const e=Yr(i).flatMap(Co);return[Zr.every(([t,n])=>e.some(s=>df(s,t,n))),fo(i,Zr)]}},{id:"continuous",domains:["pattern","pattern"],title:"Sew a running line",shortTitle:"Running stitch",eyebrow:"Continuous",brief:"Keep one strand for all three passes. Change when the clip closes so the thread links each exit to the next entry across the surface.",objectives:["All three row passes on one strand","Two surface links and one finish"],targetPaths:mh,hints:["Compare your pad with the target. Separate bars have gaps where a running line has diagonal links.","Keep the strand open when the loop moves from one row to the next. Close its clip after the loop.",'Move finish("left") to the left margin. Leave draw("right") inside the loop.'],starter:`# The clip closes too soon. Change when finish runs.
`+pf.replace('["A1"]','["A1", "A2", "A3"]')+`
`,check(i){const e=Yr(i),t=e.length===1?Co(e[0]):[];return[Zr.every(([n,s])=>t.some(r=>df(r,n,s))),fo(i,mh)]}},{id:"debug",domains:["pattern","pattern"],title:"Debug the crossed pair",shortTitle:"Debug a crossing",eyebrow:"Debugging",brief:"Two stitches, four guides. The starter makes parallel bars. Change just the exit guides so the clipped stitches form the X in the target.",objectives:["Two clipped stitches use the four guides","Both diagonals cross rows 1 and 2"],targetPaths:Ro,hints:["Run the starter. Follow the dashed needle routes in the diagrams from bank A to bank B.","The second argument of drive picks the exit. For a diagonal, choose an exit on the other row.",'From A1, drive to "B2". From A2, drive to "B1". Keep the two finishes.'],starter:`# Bug: these exits make parallel bars.
`+mf("A1","B1")+`

`+mf("A2","B2")+`
`,check(i){const e=Yr(i),t=e.flatMap(n=>n.sites);return[e.length===2&&e.every(n=>n.sites.length===2&&vh(n))&&Ro.flat().every(n=>t.includes(n)),fo(i,Ro)]}},{id:"challenge",domains:["pattern","pattern","motion","motion"],title:"Read a new pad layout",shortTitle:"Read a new pad",eyebrow:"Independent challenge",brief:"Name the pattern on rows 2 and 3. Meet in parallel, pass the needle to Left and park Right. Then sew both routes with Left driving and Right catching.",objectives:["Target pattern identified","Clipped stitches match the target","Parallel approach and right-to-left exchange","Right parked, then caught both passes"],setup:{holder:"right"},targetPaths:hf,quiz:{prompt:"Which pattern does the target show?",options:td.map(({id:i,title:e})=>({id:i,label:e}))},hints:["Start with one target strand. Read its entry and exit before following the other.","Right holds the needle at first. Move both arms to handoff together, transfer to Left, then send Right home.","Drive from A2 to B3. Have Right catch and draw, then finish. Repeat with A3 and B2."],starter:`# Identify the pattern, then program the arms.
`,check(i,e){const{events:t}=i,n=t.findIndex(c=>c.type==="transfer"&&c.from==="right"&&c.to==="left"),s=t.findIndex((c,h)=>h>n&&c.type==="move"&&c.arm==="right"&&c.to==="home"),r=t.findIndex(c=>c.type==="pierce"),a=t.slice(0,Math.max(0,n)).some(c=>c.type==="overlap"&&c.ticks>0&&c.to.left==="handoff"&&c.to.right==="handoff"),o=Yr(i),l=o.flatMap(Co);return[e==="crossed",fo(i,hf),n>=0&&a,n>=0&&s>n&&r>s&&l.length===2&&l.every(c=>c.driver==="left"&&c.receiver==="right")&&o.length===2&&o.every(vh)&&i.holder==="left"&&i.arms.right.site==="home"]}}],d1=h1.map(({check:i,domains:e,...t})=>({setup:{holder:"left"},quiz:null,...t,domains:e,assess(n,s){const r=i(n,s);return t.objectives.map((a,o)=>({label:a,met:!!r[o],domain:e[o]}))}})),gf=['move("left", "ready")',"Bring the needle arm to its ready mark."],rc=["with parallel():","Indent one move for each arm to start their travel together."],vf=['transfer("left", "right")',"Pass the needle once both jaws are at their handoff marks."],po=['move("left", "A1")',"Line up the needle arm over an entry guide."],_f=['drive("left")',"Drive under the seam to the guide directly across from the entry."],xf=['drive("left", "B2")',"Choose an exit on the opposite bank. A different row makes a diagonal."],u1=['move("right", "catch")',"Line up the receiving jaw with the emerged needle."],f1=['catch_shuttle("right")',"Close the receiving jaw on the needle at the exit."],p1=['draw("right")',"Draw the thread through. The receiver returns the needle to the driver."],m1=['finish("left")',"Use the bench clip to finish this strand. The next pass starts a fresh one."],mo=[u1,f1,p1,m1],g1={orient:"ready",parallel:"ready",exchange:"handoff",challenge:"handoff"},_h={orient:{reference:[gf,['move("right", "home")',"Each arm has its own home and ready marks."]],feedback:["Move Left to its ready mark.","Left is ready. Bring Right to its mark too."],success:"Both tips are at their own ready markers."},parallel:{reference:[rc,gf],feedback:["Bring both tips to their ready marks.","Both arrived. Put their moves in the same parallel block and watch their travel overlap."],success:"Both arms traveled toward ready at the same time."},exchange:{reference:[rc,vf,['move("left", "home")',"Give the new holder room by parking the empty arm."]],feedback:["Line up at the handoff marks and transfer the needle to Right.","Right has the needle. Send the empty left arm home."],success:"Right holds the needle and the empty left arm is home."},separate:{reference:[po,_f,...mo],feedback:["Look for a drawn pass on each row. After a drive, line up the other jaw, catch the needle and draw it through.","The row passes are present. Finish each strand before moving to the next entry."],success:"Three passes crossed under the seam. Three separate clipped bridges sit above it."},continuous:{reference:[po,_f,...mo],feedback:["Keep the same strand open while you draw a pass across each row.","Follow the thread from one exit to the next entry. Clip once after the third row."],success:"One running strand connects three curved passes with two links across the surface."},debug:{reference:[po,xf,...mo],feedback:["Use four guides on rows 1 and 2. Draw and finish each stitch separately.","Both stitches are present. Change the exits so each curved pass reaches the other row."],success:"Two independent stitches cross between rows 1 and 2."},challenge:{reference:[rc,vf,po,xf,...mo],feedback:["Trace the two routes in the target diagram, then choose the matching name.","Check both diagonals against the target on rows 2 and 3. Draw and finish each stitch.","Move to the handoff marks together, then pass the needle from Right to Left.","After the handoff send Right home. Use Left to drive both passes and Right to catch and draw each one."],success:"Pattern identified, both stitches drawn and the two-arm handoff complete."}},km=d1.map(i=>({...i,concept:i.eyebrow,goals:i.objectives,mode:"python",scene:{setting:"suturing",holder:i.setup.holder,targets:g1[i.id]??"none",...i.targetPaths?{view:"pad"}:{}},rubrics:i.domains.map((e,t)=>i.quiz&&t===0?"recognition":e==="motion"?"coordination":"construction"),reference:_h[i.id].reference,success:_h[i.id].success})).concat(ip),v1={id:"suturing",title:"Suturing Lab",summary:"Team up two arms to guide a curved needle through a split practice pad.",intro:"One arm guides the needle under the seam. The other catches it and draws the thread through. Practice three patterns on a synthetic pad, then guide two OpenArm robots through an interrupted stitch and a mattress stitch.",endingTitle:"Two passes, one knot",ending:"You guided the needle across the practice pad and back. The arms traded roles, parked the needle and tightened the two ends together.",missions:km};function _1(i,{state:e,answer:t=null}={}){const n=km.find(h=>h.id===i);if(!n)throw new RangeError("Unknown suturing mission: "+i);if(n.scene.openarm)return sp(i,{state:e});const s=e?.suturing,r=s?n.assess(s,t):[],a=n.goals.map((h,d)=>({label:h,domain:n.rubrics[d],met:!!r[d]?.met})),o=a.findIndex(h=>!h.met),l=s?.status==="complete"&&!s.passage&&o<0;let c;return l?c=n.success:s?.status==="blocked"?c=s.error:s?.status==="stopped"?c="The program stopped. Replay it from the start to check your work.":s?.status==="complete"&&s.passage?c=s.passage.stage==="captured"?"The receiver has the needle. Use draw to pull the thread through.":"The tip is waiting at the exit. Line up the receiving arm, catch the needle and draw the thread through.":o>=0&&s?.status==="complete"?c=_h[i].feedback[o]:c="Run your Python to check the arms and the pad.",{criteria:a,passed:l,message:c}}const Dm={recognition:"Pattern recognition",construction:"Pattern construction",coordination:"Arm coordination"},Rs=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),wi=i=>i?i[0].toUpperCase()+i.slice(1):"—",Vi=(i,e)=>{i.textContent!==e&&(i.textContent=e)},x1=`<dl class="suture-scores" data-suture-scores aria-label="Assessment results" hidden>
  ${Object.entries(Dm).map(([i,e])=>'<div data-score-group="'+i+'"><dt>'+e+'</dt><dd data-suture-score="'+i+'">—</dd></div>').join("")}
</dl>`,y1=`<section class="suture-dock" data-suture-dock aria-label="Practice pad and arm measurements" hidden>
  <div class="suture-inspection" data-suture-inspection hidden>
    <div class="suture-diagrams">
      <figure><figcaption>Target</figcaption><div data-suture-diagram="target"></div></figure>
      <figure><figcaption>Your pad</figcaption><div data-suture-diagram="actual"></div></figure>
    </div>
    <div class="suture-pattern-tools">
      <label data-suture-question hidden><span>Which pattern does the target show?</span>
        <select data-suture-pattern><option value="">Choose a pattern</option>${td.map(i=>'<option value="'+Rs(i.id)+'">'+Rs(i.title)+"</option>").join("")}</select>
      </label>
      <p class="suture-summary"><b data-suture-phase role="status"></b><span data-suture-strands></span></p>
      <p class="suture-key"><i class="under" aria-hidden="true"></i>Under pad <i class="over" aria-hidden="true"></i>On top</p>
    </div>
  </div>
  <div class="suture-arm-bar">
    <dl class="suture-arms">
      ${["left","right"].map(i=>'<div data-suture-arm="'+i+'"><dt>'+wi(i)+" arm</dt><dd><b data-site>—</b><span data-role>—</span></dd></div>").join("")}
    </dl>
    ${x1}
    <div class="suture-lab-tools" role="group" aria-label="Lab references"><button type="button" data-suture-atlas>${je("guide",16)}<span>Pattern atlas</span></button><button type="button" data-suture-log>${je("prompt",16)}<span>Run log</span></button></div>
  </div>
</section>`,b1=`<dialog class="suture-dialog" aria-labelledby="suture-dialog-title"><div class="guide-head"><h2 id="suture-dialog-title"></h2><button type="button" class="icon-button" data-close-suture aria-label="Close lab reference">${je("close",18)}</button></div><div class="suture-reference-content" data-suture-content></div></dialog>`;function ac(i,e,t=Im){const n=Object.entries(t).map(([o,[l,c]])=>{const h=o.startsWith("A");return`<text x="${l+(h?-8:8)}" y="${c+3.4}" text-anchor="${h?"end":"start"}">${o}</text><circle cx="${l}" cy="${c}" r="3.6"/>`}).join(""),s=i.filter(o=>o.sites.length).map(({sites:o,linkCount:l,clipped:c,tied:h})=>{const d=o.map(p=>t[p]),u='<polyline data-sites="'+o.join(" ")+'" points="'+d.map(p=>p.join(",")).join(" ")+'"/>';let f="";for(let p=0;p<l;p++)f+='<path class="on-pad" d="M'+d[2*p+1]+"L"+d[2*p+2]+'"/>';if((c||h)&&d.length===2){const[[p,v],[m,g]]=d;f+='<path class="on-pad" d="M'+p+","+v+"Q"+(p+m)/2+","+((v+g)/2-13)+" "+m+","+g+'"/>'}return h&&d.length===4&&(f+='<path class="on-pad" d="M'+d[3]+"L"+d[0]+'"/>'),u+f}).join(""),r=[...new Set(i.flatMap(o=>o.sites))].map(o=>{const[l,c]=t[o];return`<circle class="attached-guide" cx="${l}" cy="${c}" r="3.2"/>`}).join(""),a=i.map(({sites:o,linkCount:l,clipped:c,tied:h})=>{const d=o.filter((f,p)=>p%2===0).map((f,p)=>f+" to "+o[2*p+1]),u=h?"tied strand":c?"clipped bridge":l+" surface links";return d.join(", ")+" under pad, "+u}).join("; ")||"no drawn passes";return`<svg class="peg-diagram" viewBox="-7 1 114 78" role="img" aria-label="${Rs(e+", "+a)}" focusable="false"><path class="pad-seam" d="M50 2v77"/>${n}${s}${r}</svg>`}const yf=i=>i.map(e=>({sites:e,linkCount:e.length/2-1,clipped:e.length===2}));function bf(i){return i.scene?.openarm?i.targetPaths[0].length===2?{A1:[24,40],B1:[76,40]}:{A1:[24,22],B1:[76,22],A2:[24,58],B2:[76,58]}:Im}function M1(i,e){if(!i)return[];const t=i.mission.steps.slice(0,i.step),n=t.filter(r=>r.kind==="pull").length,s=e.targetPaths[0].slice(0,n*2);return n?[{sites:s,linkCount:n-1,tied:t.at(-1).kind==="tie"}]:[]}function S1(i){return i.map(e=>{const t=(e.passes||[]).filter(n=>n.captured&&n.drawn).flatMap(n=>[n.fromSite,n.toSite]);return{sites:t,linkCount:Math.min(e.links?.length||0,Math.max(0,t.length/2-1)),clipped:!!e.closure?.length}}).filter(e=>e.sites.length)}const w1=`<article class="suture-atlas-entry">
  <svg class="suture-section" viewBox="0 0 132 82" role="img" aria-label="Cross-section of the practice pad. The dashed curve passes below the seam. A solid bridge crosses above it." focusable="false">
    <rect x="2" y="32" width="60" height="38" rx="5" fill="#adc7be"/><rect x="70" y="32" width="60" height="38" rx="5" fill="#adc7be"/>
    <path d="M25 32Q66 18 107 32" fill="none" stroke="#80522d" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M25 32Q66 87 107 32" fill="none" stroke="#574675" stroke-width="3" stroke-dasharray="4 3"/>
    <g fill="#fff7dd" stroke="#524664" stroke-width="2"><circle cx="25" cy="32" r="3"/><circle cx="107" cy="32" r="3"/></g>
    <g font-family="sans-serif" font-weight="bold" font-size="12" text-anchor="middle" fill="#3e3a4b"><text x="25" y="20">A</text><text x="107" y="20">B</text></g>
  </svg><div><h3>A stitch from the side</h3><p>The needle curves under the seam from an entry to an exit. The other jaw catches it and draws the thread through.</p><p>The dashed line marks a pass inside the pad. A solid line marks thread on top.</p></div></article>`;function E1(i){const e=i.from||"free pose",t=i.to||"free pose";switch(i.type){case"move":return wi(i.arm)+" moved from "+e+" to "+t+".";case"overlap":return"Both tips moved together for "+i.ticks+" simulation frames.";case"transfer":return"The needle passed from "+e+" to "+t+".";case"pierce":return"Needle entered the pad at "+(i.fromSite||i.site)+".";case"emerge":return"Needle emerged at "+(i.toSite||i.site)+".";case"capture":return wi(i.receiver||i.arm)+" caught the emerged needle.";case"draw":return wi(i.receiver||i.arm)+" drew the thread through.";case"finish":return"Clipped strand "+(i.strand+1)+" · "+(i.sites||[]).join(" → ");case"openarm":case"blocked":return i.message;case"complete":return"Program finished.";case"stop":case"stopped":return"Program stopped.";default:return wi(i.type)}}function T1(i,e){if(!i)return"";switch(i.stage){case"driving":return i.entry&&e&&e[2]<i.entry[2]?"Under seam · "+i.fromSite+" → "+i.toSite:"Driving "+i.fromSite+" → "+i.toSite;case"emerged":return"Tip out at "+i.toSite;case"captured":return wi(i.receiver)+" has the needle";case"drawing":return wi(i.receiver)+" drawing thread";case"returning":return"Returning needle to "+wi(i.driver);default:return"Needle pass "+i.fromSite+" → "+i.toSite}}function A1(i,e){const t=P=>i.querySelector(P),n=t("[data-suture-dock]"),s=t("[data-suture-scores]"),r=t(".suture-dialog"),a=t("[data-suture-pattern]"),o=t("[data-suture-inspection]"),l=t("[data-suture-question]"),c=t("[data-suture-diagram=target]"),h=t("[data-suture-diagram=actual]"),d=t("[data-suture-phase]"),u=t("[data-suture-strands]"),f=["left","right"].map(P=>{const R=t("[data-suture-arm="+P+"]");return{side:P,site:R.querySelector("[data-site]"),role:R.querySelector("[data-role]")}});let p,v,m,g,y,b,x=-1;function A(){const P=(v?.events||[]).filter(N=>N.type!=="anchor"),R=t("[data-suture-content]");R.innerHTML=P.length?'<ol class="suture-log">'+P.map(N=>"<li><b>Line "+(Number(N.line)||1)+"</b><span>"+Rs(E1(N))+"</span></li>").join("")+"</ol>":"<p>Run a program to see what the arms did on each line.</p>"}function S(P){b=P,Vi(t("#suture-dialog-title"),P),P==="Run log"?A():t("[data-suture-content]").innerHTML=w1+td.map(R=>'<article class="suture-atlas-entry">'+ac(yf(R.paths),R.title)+"<div><h3>"+Rs(R.title)+"</h3><p>"+Rs(R.description)+"</p><p>"+Rs(R.tradeoff)+"</p></div></article>").join(""),r.showModal(),r.scrollTop=0}t("[data-suture-atlas]").addEventListener("click",()=>S("Pattern atlas")),t("[data-suture-log]").addEventListener("click",()=>S("Run log")),t("[data-close-suture]").addEventListener("click",()=>r.close()),r.addEventListener("click",P=>{if(P.target!==r)return;const R=r.getBoundingClientRect();(P.clientX<R.left||P.clientX>R.right||P.clientY<R.top||P.clientY>R.bottom)&&r.close()}),a.addEventListener("change",()=>e.onSuturing?.("pattern",a.value));function _(P){if(v=P,n.hidden||!p)return;for(const{side:N,site:z,role:W}of f){if(p.scene?.openarm){const V=v?.poses?.[N];Vi(z,V?.holding||"Open"),Vi(W,"");continue}const I=v?.arms?.[N];Vi(z,I?.moving?"Moving":wi(I?.site||(I?"free pose":""))),Vi(W,v?.holder?N===v.holder?"Needle":"Receiver":""),W.dataset.holding=String(v?.holder===N)}if(!o.hidden){const N=v?.passage;d.dataset.stage=N?.stage||"idle";const z=v?.mission?.steps?.[v.step];Vi(d,p.scene?.openarm?z?z.action:"Knot secured":T1(N,v?.shuttle?.tip));const W=v?.strands||[],I=p.scene?.openarm,V=I?M1(v,p):S1(W),Z=I?+!!V[0]?.tied:W.filter(pe=>pe.finished).length,X=JSON.stringify([V,Z]);if(X!==g){h.innerHTML=ac(V,"Your pad",bf(p));const pe=V.reduce((Q,oe)=>Q+oe.sites.length/2,0);Vi(u,pe+(pe===1?" pass":" passes")+" · "+Z+(Z===1?" finished strand":" finished strands")),g=X}}const R=v?.events?.length||0;r.open&&b==="Run log"&&x!==R&&A(),x=R}function w(P,R){const N=!!R.scene?.openarm,z=P.seriesId==="suturing"||N;if(n.setAttribute("aria-label",P.seriesId==="mars"?"Arm measurements":"Practice pad and arm measurements"),t("[data-suture-atlas]").hidden=N,n.hidden=!z,s.hidden=!z||!R.rubrics?.length,!z){p=null;return}if(p=R,o.hidden=!R.targetPaths?.length,l.hidden=!R.quiz,n.classList.toggle("has-quiz",!!R.quiz),m!==R.id){if(m=R.id,o.hidden)c.innerHTML="";else{const Z=yf(R.targetPaths);N&&(Z[0].tied=!0),c.innerHTML=ac(Z,"Target stitches",bf(R))}g=""}a.value=P.patternAnswer||"",a.disabled=!!P.busy,_(N?P.openarm:P.suturing);const W=P.stepChecks||[],I=R.rubrics||[],V=R.id+"/"+W.map(Boolean).join("/");if(y!==V){y=V;for(const Z of Object.keys(Dm)){const X=t("[data-suture-score="+Z+"]"),pe=I.filter(oe=>oe===Z).length,Q=I.filter((oe,ue)=>oe===Z&&W[ue]).length;X.parentElement.hidden=!pe,X.dataset.met=Q,X.dataset.total=pe,X.dataset.status=Q===pe&&pe?"met":"pending",Vi(X,Q+" / "+pe),X.setAttribute("aria-label",Q+" of "+pe+" met")}}}return{update:w,updateLive:_}}const R1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2040%2040'%3e%3cpath%20fill='%23202b52'%20d='M8%201h25l6%206v25l-7%207H7l-6-6V8z'/%3e%3cpath%20fill='none'%20stroke='%23ff9060'%20stroke-width='5.2'%20stroke-linecap='round'%20stroke-linejoin='round'%20d='m14%2026-4.3-12.8%207.8-4.1%208.4%205.1'/%3e%3cpath%20fill='%23ff9060'%20d='M11%2026h6l2.8%204.5H22V34H6.5v-3.5h2.7z'/%3e%3cpath%20fill='%23c7f57d'%20d='m25%2012.3%204.4-1.1%205.6%204.3-.6%202.5-6.1-3.1-1.7.5zm-1.8%203.4%202.4-.9%201.9%204.9%206.4%201.5-1.7%202.2-7-1.5z'/%3e%3cg%20fill='%23202b52'%3e%3ccircle%20cx='10'%20cy='13'%20r='1.3'/%3e%3ccircle%20cx='14.2'%20cy='25.5'%20r='1.5'/%3e%3c/g%3e%3c/svg%3e",Ct=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ss=i=>String(i).padStart(2,"0"),Mf={skills:qg,mars:zg,medical:Fg,suturing:Xg},C1={skills:"Toy factory · From blocks to Python",mars:"Houston training link · Ember Station",medical:"Houston · Robotics teaching lab",suturing:"Robotics workcell · Synthetic pad"},P1={success:"check",error:"alert",info:"info"},L1=`<svg class="mission-dial" viewBox="0 0 64 64" role="img" aria-label="Joint position" data-dial>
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
  </g></svg>`;function Sf(i,e){return String(i??"").split(`
`).map((t,n)=>{const r=t.split(/(#[^\n]*|\b(?:for|in|range|with|if|else)\b|\b(?:arm|left|right)\b|\b-?\d+(?:\.\d+)?\b|\b[a-z_]+(?=\())/g).map((l,c)=>c%2===0?Ct(l):'<span class="syntax-'+(l.startsWith("#")?"comment":["arm","left","right"].includes(l)?"object":/^-?\d/.test(l)?"number":"call")+'">'+Ct(l)+"</span>").join(""),a=t.match(/^\s*arm\.([a-z_]+)\(/)?.[1];return'<div class="code-row" data-current="'+(!!e&&a===e)+'"><span class="code-number" aria-hidden="true">'+Ss(n+1)+"</span><code>"+(r||" ")+"</code></div>"}).join("")}function at(i,e){const t=String(e??"");i.textContent!==t&&(i.textContent=t)}const I1=[["arm.base(30)","Turn the base to 30 degrees."],["angle = 30","Give a number a name you can reuse."],["arm.base(angle)","Use the number saved in angle."]],N1=[["rover.turn(15)","Turn left 15°. A negative number turns right."],["rover.drive(10)","Roll forward 10 cm. A negative number reverses."],["rover.park()","Stop the wheels. The arm unlocks when the rover is lined up at the stop."]],ir=[{id:"left",label:"Left",name:"Steer left 15 degrees",key:"ArrowLeft",icon:"steerLeft",act:"turn",value:15},{id:"forward",label:"Forward",name:"Drive forward 10 cm",key:"ArrowUp",icon:"forward",act:"drive",value:10},{id:"reverse",label:"Reverse",name:"Reverse 10 cm",key:"ArrowDown",icon:"reverse",act:"drive",value:-10},{id:"right",label:"Right",name:"Steer right 15 degrees",key:"ArrowRight",icon:"steerRight",act:"turn",value:-15},{id:"park",label:"Park",name:"Park rover",key:"P",icon:"park",act:"park"}],k1=`<section class="rover-dock" data-rover-dock aria-label="Rover controls" hidden>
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
    <div class="drive-pad" role="group" aria-label="Rover drive pad">${ir.map(i=>'<button type="button" data-rover="'+i.id+'" aria-label="'+i.name+'" aria-keyshortcuts="'+i.key+'" title="'+i.name+" ("+i.key.replace("Arrow","")+')">'+je(i.icon,18)+"<span>"+i.label+"</span></button>").join("")}</div></div>
  </div>
</section>`;function D1(i,e={}){i.innerHTML=`
    <a class="skip" href="#control-desk">Skip to robot controls</a>
    <header class="masthead"><div class="header-inner">
      <button type="button" class="brand" data-action="workspace" aria-label="RobotScool workbench"><img src="${R1}" alt="" width="35" height="35"><span>RobotScool</span></button>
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
            <div class="stage-identity"><div class="model-tag">${L1}<span data-model-name>SO-101</span></div>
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
          ${k1}
          ${Kg}
          ${y1}
          ${Ng}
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
            ${Jg}
            <div class="panel-footer">
              <button type="button" class="text-button" data-action="all-joints" aria-expanded="false"><span data-all-joints-label>All joints</span>${je("chevron",13)}</button>
              <button type="button" class="text-button reset-trigger" data-action="reset">${je("reset",14)}Reset mission</button>
            </div>
          </div>
          <div class="editor-area" data-editor-area hidden>
            ${kg}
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
    ${b1}
    <dialog class="series-dialog" aria-labelledby="series-dialog-title">
      <div class="series-dialog-head"><h2 id="series-dialog-title">Mission series</h2><button type="button" class="icon-button" data-action="close-series" aria-label="Close mission series">${je("close",18)}</button></div>
      <div class="series-choices" data-series-choices></div>
    </dialog>
    <dialog class="guide-dialog" aria-labelledby="guide-title"><div class="guide-head"><h2 id="guide-title">${je("guide",22)}Field guide</h2><button type="button" data-action="close-guide" class="icon-button" aria-label="Close field guide">${je("close",18)}</button></div>
      <div class="guide-content"><h3>Working at the bench</h3><p data-guide-intro>Start with the mission goals. Move the arm, watch how it responds, then choose <strong>Check mission</strong>. Open a hint when you want a clue.</p>
        <h3>Python commands</h3><div data-guide-reference></div>
        <h3>Keyboard controls</h3><dl class="shortcuts"><div><dt><kbd>Tab</kbd></dt><dd>Move between controls</dd></div><div><dt data-guide-key><kbd>←</kbd> <kbd>→</kbd></dt><dd data-guide-key-action>Adjust a focused slider by one degree</dd></div><div><dt><kbd>Ctrl / ⌘</kbd> + <kbd>Enter</kbd></dt><dd>Run the code in the editor</dd></div><div><dt><kbd>Esc</kbd></dt><dd>Close this guide or the expanded simulator</dd></div></dl>
        <p data-rover-shortcuts hidden>For long drives choose a 30 cm step, then switch to 10 cm to approach the marker. With a rover button focused, use ↑ or ↓ to drive one step, ← or → to steer 15°, and P to stop and park.</p>
        <details class="mission-science" data-mission-science hidden><summary>About the Mars story</summary><p>Kite, Pip and Ember Station are part of this fictional expedition. Your Houston team rehearses the rover's sample run with a simulated SO-101 arm under Mars gravity.</p><p>Curiosity surface images courtesy NASA/JPL-Caltech. Panoramas by MarsScapes.</p></details>
        <p class="save-status">${je("save",14)}<span data-save-label>Progress saved on this device</span></p>
      </div></dialog>`;const t=T=>i.querySelector(T),n=T=>[...i.querySelectorAll(T)];let s={},r="",a=-1,o=!1,l=!1,c="",h="",d="",u="",f="",p="",v=!1;const m=t("[data-viewport]"),g=t("[data-editor]"),y=t(".guide-dialog"),b=t("[data-action=expand]"),x=t("[data-readouts]"),A=t("[data-command-guide]"),S=t(".series-dialog"),_=jg(i,e.onMedical),w=A1(i,e),P=Dg(i,e,Sf),R=t("[data-rover-dock]"),N=t(".drive-pad"),z=t("[data-rover-step]"),W=ir.map(T=>N.querySelector('[data-rover="'+T.id+'"]')),I=t("[data-rover-range]"),V=t("[data-rover-heading]"),Z=t("[data-rover-target]"),X=t("[data-rover-phase]"),pe=t("[data-rover-cue]"),Q=t("[data-rover-pointer]");let oe="",ue="",ke=0,Xe="",ne=!1,Ae="";A.querySelector("summary").addEventListener("click",()=>{ne=!0});function k(){if(A.hidden||ne||o||(A.open=window.matchMedia("(min-width:961px) and (min-height:640px)").matches,!A.open))return;const T=t(".lesson-tools"),L=A.getBoundingClientRect().bottom+T.scrollTop;(T.scrollHeight>T.clientHeight||L>window.innerHeight-56)&&(A.open=!1)}window.addEventListener("resize",k);const G=window.matchMedia("(min-width: 961px) and (min-height: 1000px)");function D(){const T=G.matches?t(".tool-column"):t(".bench-main");x.parentElement!==T&&T.append(x)}D(),G.addEventListener("change",D);function F(){return new Set(s.completed||[])}function le(){return s.missions?.[s.missionIndex]||{}}function te(){return s.series?.find(T=>T.id===s.seriesId)||{id:"field",title:"Field Crew",missions:s.missions||[],completed:s.completed||[]}}function de(){return s.seriesId!=="mars"||!!(s.rover?.aligned&&s.rover.parked)}function xe(){return z.value==="30"?30:10}function K(){for(const[T,L]of ir.entries()){if(L.act!=="drive")continue;const H=(L.id==="forward"?"Drive forward ":"Reverse ")+xe()+" cm";W[T].setAttribute("aria-label",H),W[T].title=H+" ("+L.key.replace("Arrow","")+")"}}function fe(){const T=s.seriesId==="mars"&&!le().scene?.openarm;if(R.hidden=!T,!T)return;const L=s.rover,H=L?.target,j=!!H&&Number.isFinite(L.positionError)&&Number.isFinite(L.heading),re=j&&s.ready!==!1&&!s.loadError,ie=j&&de();let ge="Route",Ue="Finding the next science stop…",J=0;if(j){J=((L.inRange?H.heading:Math.atan2(H.y-L.y,H.x-L.x)*180/Math.PI)-L.heading+540)%360-180;const Ie=J<0?"right":"left",_e=Math.round(Math.abs(J));ie?(ge="Arm ready",Ue="Parked on target. Use the onboard arm."):L.aligned?(ge="On target",Ue="Press Park to set the brake and use the arm."):L.inRange?(ge="Line up",Ue="Turn "+Ie+" to face "+Math.round(H.heading)+"°, then park."):(ge=s.roverBusy?"Driving":L.parked?"Brake set":"Drive",_e>8?Ue="Turn "+Ie+" about "+_e+"° toward the stop.":xe()===30&&L.positionError<.27?Ue="Switch to 10 cm steps for the final approach.":xe()===10&&L.positionError>.45?Ue="Choose a 30 cm step for this stretch.":Ue="Drive in "+xe()+" cm steps, then park.")}at(Z,H?.name||"Science stop"),at(X,ge),at(pe,Ue),at(I,j?Math.round(L.positionError*100)+" cm":"—"),at(V,j?Math.round(L.heading)+"°":"—"),Q.setAttribute("transform","rotate("+-Math.round(J)+" 22 22)"),R.dataset.docked=String(!!ie),z.disabled=!re||!!(s.busy||s.roverBusy),W.forEach((Le,Ie)=>{const _e=ir[Ie].act==="park"&&s.roverBusy,Ge=re&&(!s.busy&&!s.roverBusy||_e);Le.setAttribute("aria-disabled",String(!Ge))})}function ce(){const T=s.series||[te()],L=!!le().scene?.openarm,H=JSON.stringify([s.seriesId,L,T.map(({id:Ie,title:_e,summary:Ge,missions:ct,completed:St})=>[Ie,_e,Ge,ct?.length||0,St?.length||0])]);if(H===oe)return;oe=H;const j=te();i.dataset.series=j.id,i.toggleAttribute("data-openarm",L),at(t("[data-series-current-name]"),j.title),t("[data-action=series]").title="Choose mission series · "+j.title,t("[data-action=series]").setAttribute("aria-label","Choose mission series, current series "+j.title),t("[data-mission-science]").hidden=j.id!=="mars"||L,t("[data-rover-shortcuts]").hidden=j.id!=="mars"||L,t("[data-action=camera-rover]").hidden=j.id!=="mars"||L,t("[data-action=camera-arm]").hidden=j.id!=="mars"||L;const re=j.id==="medical",ie=j.id==="suturing",ge=j.id==="skills",Ue=t("[data-action=camera-pad]");Ue.hidden=!ie&&!L&&!ge,Ue.title=L||ge?"Close-up":"Pad detail",Ue.setAttribute("aria-label",Ue.title),t("[data-action=camera-side]").hidden=(!ie||L)&&!ge,t("[data-action=camera-top]").hidden=L,t(".segmented").hidden=ie||L,at(t("[data-model-name]"),ge?"OpenArm 2.0":L?"Twin OpenArm":re||ie?"Twin SO-101":j.id==="mars"?"LeKiwi · SO-101":"SO-101"),t("[data-mode=sliders]").textContent=re?"Manual":"Sliders",at(t("[data-side-description]"),re?"Your arm commands, written in Python.":"Your slider moves, written in Python."),t("[data-guide-intro]").innerHTML=ge?"In the first six lessons, tap a block to add it under <strong>Start</strong>. Change its numbers and watch the Python change. Choose <strong>Python</strong> to type your own version. Your blocks and your typed draft are saved separately. Reset restores both starters. From lesson 7, write Python to inspect the line and deliver crates.":L?"Orange marks the left arm and teal marks the right. Use <strong>move</strong> to line up the jaws with the marked target, then give the action on a separate line. Run a few lines at a time and check the run log. Each run starts with both arms home. The model follows guided paths."+(ie?" This exercise uses a silicone practice pad and a simplified knot. It does not simulate tissue or thread forces.":""):ie?"Watch the curved practice needle in the jaws. One arm drives it beneath the split pad, the other catches it at the opposite guide and draws the thread through. The pattern atlas shows the route above and below the seam. A bench clip finishes each strand. The model checks arm clearance and needle travel. It uses fixed guides and leaves out tissue forces, thread tension and knots.":re?"Choose the left or right arm. Move it to a marked station, then open or close its gripper. Each move appears in the Python mirror. Give one arm room to leave the exchange cradle before the other moves in.":"Start with the mission goals. Move the arm, watch how it responds, then choose <strong>Check mission</strong>. Open a hint when you want a clue.",t("[data-guide-key]").innerHTML=L||ge?"<kbd>Esc</kbd>":re?"<kbd>Space</kbd> / <kbd>Enter</kbd>":"<kbd>←</kbd> <kbd>→</kbd>",at(t("[data-guide-key-action]"),L||ge?"Stop playback":ie?"Orbit the focused workcell. Use + or − to zoom.":re?"Activate a focused arm control":"Adjust a focused slider by one degree"),t(".stage").setAttribute("aria-label",ge?"OpenArm toy factory":L?ie?"Twin OpenArm practice pad":"Twin OpenArm Mars station":ie?"Two-arm synthetic pad workcell":re?"Twin-arm training simulator":j.id==="mars"?"Rover and arm simulator":"Arm simulator");const J=[],Le=[];for(const Ie of T){const _e=Ie.id===j.id,Ge=Ie.completed?.length||0,ct=Ie.missions?.length||0,St=Ct(Ie.title),Gt=Ct(Ie.id),bn=Ge+" / "+ct,mn=Ct(Ie.title+", "+Ge+" of "+ct+" missions complete");J.push('<button type="button" data-series-choice="'+Gt+'" aria-pressed="'+_e+'" aria-label="'+mn+'"><span>'+St+"</span><small>"+bn+"</small></button>");const oi=Mf[Ie.id]?.(!1)??Ca(Ie.missions?.[0]?.id);Le.push('<button type="button" class="series-choice" data-series-choice="'+Gt+'" aria-label="'+mn+'" aria-pressed="'+_e+'"><span class="series-choice-art">'+oi+'</span><span class="series-choice-copy"><strong>'+St+"</strong><span>"+Ct(Ie.summary)+'</span></span><span class="series-choice-footer"><span>'+Ge+" of "+ct+" complete</span><span>View map "+je("arrow",15)+"</span></span></button>")}t("[data-map-series]").innerHTML=J.join(""),t("[data-series-choices]").innerHTML=Le.join("")}function we(){const T=te(),L=F(),H=s.missions||[],j=H.length>0&&L.size===H.length,re=H.findIndex((J,Le)=>!L.has(Le));ke=L.has(a)?re>=0?re:H.length-1:a;const ie=[T.id,L.size,ke,j].join("/");if(ue===ie)return;ue=ie;const ge=j?T.endingTitle||T.title+" complete":T.title,Ue=T.intro||T.summary;at(t("[data-map-title]"),ge),t("[data-page-summary]").hidden=j,at(t("[data-page-summary]"),Ue),t("[data-series-ending]").hidden=!j,at(t("[data-series-ending]"),j?T.ending||"Your crew completed every mission. Revisit any stop on the map.":""),at(t("[data-story-origin]"),C1[T.id]??"Robotics workbench"),t("[data-map-art]").innerHTML=Mf[T.id]?.(j)??Ca(H[j?H.length-1:0]?.id),at(t("[data-resume-text]"),j?"Revisit final mission":(L.size?"Resume mission ":"Start mission ")+Ss(ke+1))}function me(T){o=T;const L=t(".skip");L.href=T?"#map":"#control-desk",at(L,T?"Skip to mission map":"Skip to robot controls"),t("[data-workspace]").hidden=T,t("[data-map]").hidden=!T;for(const H of n(".nav-tab"))H.dataset.action==="map"===T?H.setAttribute("aria-current","page"):H.removeAttribute("aria-current");if(at(t("[data-page-title]"),T?"Mission map":"Robot workbench"),T||P.resize(),T)Pe();else if(location.hash==="#map"){const H=new URL(location.href);H.hash="",history.replaceState(history.state,"",H)}window.dispatchEvent(new Event("resize"))}function Pe(){we();const T=s.missions?.length||0;t("[data-map-list]").dataset.count=T;const L=50/Math.max(1,Math.ceil(T/2)),H=T%2?2*L:L;t(".map-route path").setAttribute("d",`M${L} 24H89Q96 24 96 37V63Q96 76 89 76H${H}`);const j=F(),re=s.unlocked?new Set(s.unlocked):null,ie=(s.missions||[]).findIndex((Ue,J)=>!j.has(J)),ge=(s.missions||[]).map((Ue,J)=>{const Le=!j.has(J)&&J!==s.missionIndex&&(re?!re.has(J):J>ie&&ie!==-1),Ie=j.has(J)?"complete":J===s.missionIndex?"current":Le?"locked":"available",_e={complete:"Complete",current:"Current mission",locked:"Locked",available:"Open mission"}[Ie],Ge=Le?"After mission "+Ss(J):j.has(J)?"Revisit mission":J===s.missionIndex?"Open mission":"Start mission",ct=Le?"lock":j.has(J)?"check":"arrow",St=Ue.shortTitle||Ue.title,Gt=s.seriesId==="skills",bn=Gt?Ue.blocks?"Blocks + Python. ":"Python only. ":"",mn="Mission "+(J+1)+", "+St+(St===Ue.title?"":" ("+Ue.title+")")+". "+bn+_e+". "+Ge;return'<li><button type="button" data-mission-index="'+J+'" data-status="'+Ie+'" aria-label="'+Ct(mn)+'" '+(Le?"disabled":"")+'><span class="map-index">'+Ss(J+1)+"</span>"+(Gt?'<span class="map-mode">'+(Ue.blocks?"<span>Blocks</span>+ ":"")+"Python</span>":"")+'<span class="map-emblem">'+Ca(Ue.id)+'</span><span class="map-title"><strong>'+Ct(St)+"</strong><small>"+Ct(Ue.concept)+'</small></span><span class="map-status">'+je(ct,14)+Ge+"</span></button></li>"}).join("");f!==ge&&(t("[data-map-list]").innerHTML=ge,f=ge)}function Me(T){const L=s.joints||[],H=L.filter(J=>J.guided!==!1),j=H.length?H:L,re=l?L:j,ie=t("[data-action=all-joints]");ie.hidden=j.length===L.length,ie.setAttribute("aria-expanded",l),at(t("[data-all-joints-label]"),l?"Guided joints":"All joints");const ge=JSON.stringify(re.map(({id:J,label:Le,min:Ie,max:_e,step:Ge,unit:ct})=>[J,Le,Ie,_e,Ge,ct]));ge!==u&&(t("[data-joint-list]").innerHTML=re.map(J=>{const Le=J.label||J.id;return'<div class="joint" data-joint-wrap="'+Ct(J.id)+'"><div class="joint-head"><label for="joint-'+Ct(J.id)+'">'+Ct(Le)+'</label><output for="joint-'+Ct(J.id)+'"></output></div><div class="joint-rail"><input type="range" id="joint-'+Ct(J.id)+'" data-joint="'+Ct(J.id)+'" min="'+Ct(J.min)+'" max="'+Ct(J.max)+'" step="'+Ct(J.step||1)+'"><i class="target-tick" hidden></i></div><div class="range-labels"><span>'+Ct(J.min)+"°</span><span data-target-label></span><span>"+Ct(J.max)+"°</span></div></div>"}).join(""),u=ge);const Ue=n("[data-joint-wrap]");re.forEach((J,Le)=>{const Ie=Ue[Le],_e=Ie.querySelector("input"),Ge=J.unit??"°",ct=Number.isFinite(J.value)?J.value:Number(J.value)||0;Number(_e.value)!==ct&&(_e.value=ct),at(Ie.querySelector("output"),ct+Ge),_e.setAttribute("aria-valuetext",ct+" degrees"),_e.style.setProperty("--fill",100*(ct-J.min)/(J.max-J.min)+"%"),_e.disabled=s.busy||s.roverBusy||s.ready===!1||!de();const St=J.target??T.targets?.[J.id],Gt=Ie.querySelector(".target-tick");Gt.hidden=!Number.isFinite(St),Gt.hidden||(Gt.style.left=100*(St-J.min)/(J.max-J.min)+"%"),at(Ie.querySelector("[data-target-label]"),Gt.hidden?"":"Goal "+St+Ge)})}function Fe(T){return T.map(L=>{const H=Array.isArray(L)?L[0]:L.code??L.command??"",j=Array.isArray(L)?L[1]:L.description??L.explanation??L.text??"";return'<div class="ref-row"><code>'+Ct(H)+"</code><span>"+Ct(j)+"</span></div>"}).join("")}function Ze(){const T=!!le().scene?.openarm,L=Math.min(T?160:65,Math.max(5,g.value.split(`
`).length)),H=s.busy?s.activeLine:s.feedback?.line,j=L+"/"+H;if(p!==j&&(t("[data-line-rail]").innerHTML=Array.from({length:L},(re,ie)=>"<span"+(ie+1===H?' class="active-line"':"")+">"+Ss(ie+1)+"</span>").join(""),p=j,T&&H&&g.clientHeight)){const re=getComputedStyle(g),ie=parseFloat(re.lineHeight),ge=(H-1)*ie+parseFloat(re.paddingTop);(ge<g.scrollTop||ge+ie>g.scrollTop+g.clientHeight)&&(g.scrollTop=ge-(g.clientHeight-ie)/2)}t("[data-line-rail]").scrollTop=g.scrollTop}function it(T){v=T,t(".stage").classList.toggle("is-expanded",T),document.body.classList.toggle("sim-expanded",T),b.innerHTML=je(T?"minimize":"expand",16),b.title=T?"Exit expanded view":"Expand simulator",b.setAttribute("aria-label",b.title),b.setAttribute("aria-pressed",String(T)),window.dispatchEvent(new Event("resize"))}let U={},Mt="",Ye=[],vt=!1,ye="",yt=null;const qe=t("[data-dial]"),Je=t("[data-dial-needle]"),C=t("[data-dial-finger]");function M(T){const L=T.joints?.length===1&&T.joints[0]==="gripper";ye=L?"gripper":"base",t("[data-bearing-dial]").toggleAttribute("hidden",L),t("[data-gripper-dial]").toggleAttribute("hidden",!L),yt=T.scene?.targetAngle;const H=t("[data-dial-target]");H.toggleAttribute("hidden",!Number.isFinite(yt)),Number.isFinite(yt)&&H.setAttribute("transform","rotate("+-yt+" 32 33)")}function $(){if(!ye)return;if(!Number.isFinite(U[ye])){qe.setAttribute("aria-label","Waiting for the measured joint angle");return}const T=Math.round(U[ye]);ye==="gripper"?C.setAttribute("transform","rotate("+(T-15)*.48+" 36 41)"):Je.setAttribute("transform","rotate("+-T+" 32 33)");const L=ye==="base"&&Number.isFinite(yt)?", goal "+yt+" degrees":"";qe.setAttribute("aria-label","Measured "+ye+" angle "+T+" degrees"+L)}function ve(){t(".lesson-tools").scrollTop=0,window.scrollTo({top:0}),t("[data-mission-title]").focus({preventScroll:!0})}function he(){const T=s.joints||[];$();const L=s.seriesId!=="skills"&&!le().scene?.openarm&&s.seriesId!=="medical"&&s.seriesId!=="suturing"&&de()&&T.some(j=>Number.isFinite(U[j.id]));if(t("[data-readouts]").hidden=!L,!L)return;const H=JSON.stringify(T.map(({id:j,label:re,guided:ie})=>[j,re,ie]));H!==Mt&&(t("[data-readout-list]").innerHTML=T.map(j=>'<div data-guided="'+!!j.guided+'"><dt>'+Ct(j.label)+"</dt><dd>—</dd></div>").join(""),Ye=[...t("[data-readout-list]").querySelectorAll("dd")],Mt=H),T.forEach((j,re)=>{const ie=U[j.id],ge=Math.round(ie*10)/10;at(Ye[re],Number.isFinite(ie)?ge.toFixed(1)+"°":"—")})}function Se(T){const L=(T.steps||T.goals||[]).map((re,ie)=>({text:typeof re=="string"?re:re.text,met:!!s.stepChecks?.[ie]})),H=t("[data-goal-heading]");if(s.mode==="blocks"&&T.id==="skills-home"&&(L[0].text=T.objective),s.seriesId==="mars"&&!T.scene?.openarm){const re=de(),ie=s.rover?.target?.name||"the science stop";at(H,(re?"Parked at ":"Park at ")+ie),H.dataset.met=String(re)}else at(H,"Mission goals"),delete H.dataset.met;const j=L.map(({text:re,met:ie},ge)=>'<li data-met="'+ie+'"><span class="goal-check" aria-hidden="true">'+(ie?je("check",12):ge+1)+"</span><span>"+(ie?'<span class="visually-hidden">Reached. </span>':"")+Ct(re)+"</span></li>").join("");d!==j&&(t("[data-goal-list]").innerHTML=j,d=j)}function Te(T){s=T;const L=le();ce();const H=(s.seriesId||"field")+"/"+L.id;r!==H&&(r=H,l=!1,s.seriesId==="medical"&&_.choose(L.id==="med-right"?"right":"left"),z.value="10",K(),vt=!1,t("[data-command-guide]").open=!1,a=s.missionIndex,t("[data-mission-patch]").innerHTML=Ca(L.id),M(L),o&&me(!1));const j=s.missions?.length||0,re=F().size,ie=s.seriesId==="mars",ge=s.seriesId==="medical",Ue=s.seriesId==="skills",J=Ue||s.seriesId==="suturing"||!!L.scene?.openarm;fe(),t("[data-rover-last]").hidden=!ie||!s.lastRoverCode,at(t("[data-rover-command]"),s.lastRoverCode||"");const Le=t("[data-holding]");Le.hidden=!ie||typeof s.holding!="boolean",Le.hidden||(Le.dataset.value=String(s.holding),at(t("[data-held-label]"),s.holding?"Holding":"Clear"));const Ie=s.ready!==!1&&!s.loadError,_e=!Ie,Ge=J||(s.mode||L.mode)==="code";w.update(s,L),_.show(ge,!Ge),ge&&_.update(s.medical,Ie,s.busy);const ct=s.feedback?.kind==="success";t(".mission").classList.toggle("mission-complete",ct),at(t("[data-progress-label]"),re+" / "+j);const St=t(".segments");St.children.length!==j&&(St.innerHTML="<span></span>".repeat(j));for(let Yt=0;Yt<j;Yt++)St.children[Yt].classList.toggle("done",F().has(Yt));St.setAttribute("aria-valuemax",j),St.setAttribute("aria-valuenow",re),St.setAttribute("aria-valuetext",re+" of "+j+" missions complete"),at(t("[data-mission-count]"),(ie?"Mars ":"Mission ")+Ss(a+1)+" / "+Ss(j)),at(t("[data-concept]"),L.concept),at(t("[data-mission-title]"),L.title),at(t("[data-brief]"),L.brief),Se(L);const Gt=s.hintCount||0,bn=s.hintTotal??L.hints?.length??0;t("[data-action=hint]").disabled=bn>0&&Gt>=bn,at(t("[data-hint-label]"),Gt?Gt>=bn?"Hints explored":"Next hint":"Get a hint"),at(t("[data-hint-counter]"),bn?Gt+" / "+bn:""),t("[data-hint-text]").hidden=!s.hint,at(t("[data-hint-text]"),s.hint);const mn=s.feedback||{},oi=t("[data-feedback]");oi.hidden=!mn.text,oi.dataset.kind!==(mn.kind||"info")&&(oi.dataset.kind=mn.kind||"info",t("[data-feedback-icon]").innerHTML=je(P1[oi.dataset.kind]||"info",18)),at(t("[data-feedback-text]"),mn.text),t("[data-action=check]").hidden=ct||Ue,t("[data-action=check]").disabled=!Ie||s.busy||s.roverBusy,t("[data-action=next]").hidden=!ct,at(t("[data-next-label]"),a+1<j?"Next mission":ie||ge||J?"Read the ending":"View mission map"),t("[data-stage-message]").hidden=!_e,t("[data-action=retry]").hidden=!s.loadError,t(".loader").hidden=!!s.loadError,at(t("[data-load-text]"),s.loadError?String(s.loadError.message||s.loadError):"Starting the simulator…"),at(t("[data-sim-status]"),s.loadError?"Offline":_e?"Starting":"Live simulation"),t(".sim-status").classList.toggle("is-live",Ie);for(const Yt of n("[data-mode]"))Yt.setAttribute("aria-pressed",String(Yt.dataset.mode===(s.mode||L.mode))),Yt.disabled=!!(s.busy||s.roverBusy);t("[data-slider-area]").hidden=Ge,t("[data-editor-area]").hidden=!Ge,P.update(s,L),at(t("[data-control-heading]"),s.mode==="blocks"?"Your program":Ge?"Python editor":ge?"Arm controls":"Joint controls"),t("[data-joint-list]").hidden=ge,ge?t("[data-action=all-joints]").hidden=!0:Ge||Me(L),g.value!==(s.code??"")&&(g.value=s.code??"",g.scrollTop=g.scrollLeft=0),g.readOnly=!!s.busy,g.setAttribute("aria-invalid",String(mn.kind==="error"&&Number.isFinite(mn.line))),Ze();const Ta=document.activeElement===t("[data-action=suture-stop]"),li=document.activeElement===t("[data-action=run]");t("[data-action=run]").disabled=!Ie||s.busy||s.roverBusy,t("[data-action=run]").hidden=!!(J&&s.busy),t("[data-action=suture-stop]").hidden=!J||!s.busy,t("[data-stitch-pace]").hidden=!J,t("[data-playback-speed]").disabled=!Ie,J&&Ta&&!s.busy&&t("[data-action=run]").focus({preventScroll:!0}),J&&li&&s.busy&&t("[data-action=suture-stop]").focus({preventScroll:!0}),at(t("[data-run-label]"),s.busy&&!s.roverBusy?"Running…":s.mode==="blocks"?"Run blocks":"Run Python"),t("[data-mirror-heading]").hidden=Ge,t("[data-side-description]").hidden=Ge||ge,t("[data-command-guide]").hidden=!Ge,t(".mirror").classList.toggle("is-code",Ge),t("[data-mirror-code]").hidden=Ge,t("[data-mirror-label]").hidden=Ge,t("[data-reference]").hidden=!Ge;const fs=Array.isArray(s.preview)?s.preview.join(`
`):s.preview??"",Cr=r+"/"+fs+"/"+(s.previewJoint||"");if(c!==Cr){const Yt=t("[data-mirror-code]");Yt.innerHTML=Sf(ge&&!fs?"# Make a move to see its code.":fs,s.previewJoint),ge&&(Yt.scrollTop=Yt.scrollHeight),c=Cr}const Us=s.commandReference?.length?s.commandReference:I1,Os=ie&&!J?'<details class="rover-reference"><summary>Drive with Python</summary><p>Put rover commands first. A program with a rover command starts this leg from its departure mark. An arm-only run keeps your parked rover in place.</p>'+Fe(N1)+"</details>":"",ps=Fe(Us)+Os;h!==ps&&(at(t("[data-examples-count]"),Us.length+(Us.length===1?" example":" examples")),t("[data-reference]").innerHTML=ps,t("[data-guide-reference]").innerHTML=ps,h=ps);const Fs=r+"/"+Ge;Xe!==Fs&&(ne=!1,Xe=Fs);const Ui=Fs+"/"+Gt+"/"+(mn.text||"");if(Ae!==Ui&&(k(),Ae=Ui),s.saveWarning&&at(t("[data-save-label]"),s.saveWarning),he(),o&&Pe(),vt&&!s.busy){const Yt=document.activeElement;ct&&(Yt===document.body||Yt===t("[data-action=check]"))&&t("[data-action=next]").focus({preventScroll:!0}),vt=!1}}function se(T){me(!1),(T!==s.missionIndex||F().has(T))&&e.onMission?.(T),ve()}function ae(){window.scrollTo({top:0}),t("[data-map-title]").focus({preventScroll:!0})}function Ee(T){const L=ir.find(j=>j.id===T?.dataset.rover);if(!L||s.seriesId!=="mars"||T.getAttribute("aria-disabled")==="true")return;const H=L.act==="drive"?Math.sign(L.value)*xe():L.value;e.onRover?.(L.act,H)}z.addEventListener("change",()=>{K(),fe()}),N.addEventListener("keydown",T=>{if(T.ctrlKey||T.altKey||T.metaKey||T.shiftKey)return;const L=ir.findIndex(H=>H.key===(T.key==="p"?"P":T.key));L<0||(T.preventDefault(),Ee(W[L]))}),i.addEventListener("click",T=>{const L=T.target.closest("button");if(!(!L||L.disabled)){if(L.dataset.rover){Ee(L);return}if(L.dataset.missionIndex!==void 0){se(Number(L.dataset.missionIndex));return}if(L.dataset.seriesChoice){S.open&&S.close(),L.dataset.seriesChoice!==s.seriesId&&e.onSeries?.(L.dataset.seriesChoice),me(!0),ae();return}if(L.dataset.mode){e.onMode?.(L.dataset.mode),P.resize();return}switch(L.dataset.action){case"workspace":me(!1);break;case"map":me(!0);break;case"series":S.showModal();break;case"close-series":S.close();break;case"resume-series":se(ke);break;case"guide":y.showModal();break;case"close-guide":y.close();break;case"all-joints":l=!l,Me(le());break;case"check":vt=L===document.activeElement,e.onCheck?.();break;case"next":a+1>=s.missions.length?(me(!0),ae()):(e.onMission?.(a+1),ve());break;case"hint":e.onHint?.();break;case"run":e.onRun?.();break;case"suture-stop":e.onSuturing?.("stop");break;case"reset":e.onReset?.();break;case"retry":e.onRetryLoad?.();break;case"camera-home":e.onCamera?.("home");break;case"camera-rover":e.onCamera?.("rover");break;case"camera-arm":e.onCamera?.("arm");break;case"camera-pad":e.onCamera?.("pad");break;case"camera-side":e.onCamera?.("side");break;case"camera-top":e.onCamera?.("top");break;case"expand":it(!v);break}}}),t("[data-playback-speed]").addEventListener("change",T=>e.onSuturing?.("speed",Number(T.target.value))),i.addEventListener("input",T=>{const L=T.target;L.dataset.joint&&e.onJoint?.(L.dataset.joint,Number(L.value)),L===g&&(e.onCode?.(g.value),Ze())}),g.addEventListener("scroll",()=>{t("[data-line-rail]").scrollTop=g.scrollTop}),g.addEventListener("keydown",T=>{if((T.ctrlKey||T.metaKey)&&T.key==="Enter"){T.preventDefault(),t("[data-action=run]").disabled||e.onRun?.();return}if(T.key==="Enter"&&!g.readOnly){const L=g.value.slice(0,g.selectionStart).split(`
`).at(-1),H=L.match(/^ */)[0]+(L.trimEnd().endsWith(":")?"    ":"");H&&(T.preventDefault(),g.setRangeText(`
`+H,g.selectionStart,g.selectionEnd,"end"),g.dispatchEvent(new Event("input",{bubbles:!0})))}});for(const T of[y,S])T.addEventListener("click",L=>{if(L.target!==T)return;const H=T.getBoundingClientRect();(L.clientX<H.left||L.clientX>H.right||L.clientY<H.top||L.clientY>H.bottom)&&T.close()});return document.addEventListener("keydown",T=>{T.key==="Escape"&&v?(it(!1),b.focus()):T.key==="Escape"&&(s.seriesId==="skills"||s.seriesId==="suturing"||le().scene?.openarm)&&s.busy&&!o&&!i.querySelector("dialog[open]")&&e.onSuturing?.("stop")}),{viewport:m,render:Te,showMap(){me(!0)},setSuturing(T){s.seriesId==="suturing"&&(s.suturing=T,w.updateLive(T))},setMedical(T){s.seriesId==="medical"&&(s.medical=T,_.update(T,s.ready!==!1&&!s.loadError,s.busy))},setRover(T){if(s.seriesId!=="mars")return;const L=de();s.rover=T,fe(),L!==de()&&(Se(le()),he(),s.mode==="sliders"&&Me(le()))},setReadings(T){U=T||{},he();for(const L of n("[data-joint]")){const H=T?.[L.dataset.joint];Number.isFinite(H)&&(L.title="Measured position: "+H.toFixed(1)+"°")}}}}const Um=[{id:"mars-carrier",title:"Find the carrier",concept:"Joint control",mode:"sliders",brief:"“Kite, do you copy?” Drive from Ember Base to Whisper Dish. Park by the relay, aim the arm at the ring and roll the wrist to catch the signal.",objective:"Set the base to −30° and the wrist roll to 45°.",goals:["Point the base at −30°.","Set Wrist roll to 45°."],hints:["Drive forward to the parking mark and choose Park. Now try Base turn. Which way takes the arm toward the relay ring?","A negative base angle points to the other side of zero. Stop when the ring shows a check.","Leave Base turn at −30°. Move Wrist roll to 45°, then check the mission."],starter:"",joints:["base","roll"],targets:{base:-30,roll:45},scene:{setting:"mars",chapter:1,targetAngle:-30},reference:[["arm.base(-10)","Aim ten degrees to the negative side."],["arm.roll(60)","Rotate the wrist without turning the base."]],success:"Ember comes through loud and clear. Your wheels brought the arm to the dish. Two joints lined up its antenna."},{id:"mars-horizon",title:"Level the lens",concept:"Angle correction",mode:"python",brief:"Horizon Rim overlooks the trail ahead. At the lookout, lower the wrist-mounted lens by 20° from its saved 32° tilt.",objective:"Save the starting angle of 32°. Use it to move the wrist to 12°.",goals:["Tilt the wrist to 12°.","Use the saved 32° starting angle."],hints:["Picture turning a dial down by 20°. Would its new number be bigger or smaller?","Python can do math inside a command. If start holds 32, then start - 20 gives the new angle.","Set start = 32 on one line. On the next, write arm.wrist(start - 20)."],starter:`start = 32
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
# Carry it high and release on A`,joints:["base","shoulder","gripper"],targets:{base:-35},scene:{setting:"mars",chapter:8,cargo:!0,route:"return"},reference:[["arm.shoulder(dock - 16)","Use the higher clearance for either turn."],["arm.shoulder(dock)","Return to pad height."],["arm.gripper(54)","Release after lowering the sample."]],success:"Core ready for pickup. Your wheels reached Return Gate, and your arm set the capsule on the dock. Over to Pip."},...np],U1={id:"mars",title:"Mars Relay",summary:"Drive a rover across eight sites, then use two OpenArm robots to collect basalt and deploy a sensor.",intro:"You’re Kite at a fictional Houston Mission Control. A storm cut Ember Station’s sample run short. Drive your survey rover across eight sites and use its arm at each stop. Meet Pip at Return Gate, then switch to a pair of OpenArm robots for two field tasks.",endingTitle:"Station online",ending:"Pip radios from Return Gate. “Core aboard, basalt sealed. We’re listening for marsquakes.” Your rover made every stop, and the two arms placed the seismometer together.",missions:Um},Om=[{id:"first-contact",title:"First contact",concept:"Joint control",mode:"sliders",brief:"Send your field crew a robot hello. Aim at the ring with the Base turn slider, then squeeze the gripper.",objective:"Set the base to 30° and the gripper to 25°.",goals:["Turn the base to 30°.","Set the gripper to 25°."],hints:["Try a little turn. Which number changes in the Python line when you move the base?","Aim for 30°. Look for a check inside the ring when the base lines up. Use the arrow keys for tiny turns.","Keep Base turn at 30°. Set Gripper to 25° for a small squeeze, then choose Check mission."],starter:"",joints:["base","gripper"],targets:{base:30,gripper:25},scene:{targetAngle:30},success:"First signal sent. You aimed with the base and squeezed with the gripper. Each Python command set one joint angle."},{id:"speak-python",title:"Speak Python",concept:"Your first command",mode:"python",brief:"Your crew marked a second station. Can one line of Python turn the arm to face it?",objective:"Change the base command to point to −25°, then run it.",goals:["Run a base command that reaches −25°."],hints:["Find 30 in the starter line. Before you run it, guess which way the arm will turn.","Keep arm.base. A minus sign before the angle sends the arm to the other side of zero.","Type arm.base(-25), then run your code."],starter:"arm.base(30)",joints:["base"],targets:{base:-25},scene:{targetAngle:-25},success:"The arm found the station on the other side. The minus sign changed the direction of its turn."},{id:"sweep-the-bench",title:"Sweep the bench",concept:"Sequencing",mode:"python",brief:"Scan both sides of camp. Python follows your route one line at a time, from top to bottom.",objective:"Scan 25°, then −25°, then park at 0°.",goals:["Point to 25°.","Turn across to −25°.","Return to 0° last."],hints:["Picture the movement before you run it. Which station should the arm visit first?","Write one arm.base(...) command for each stop. The second angle carries a minus sign.","Use arm.base(25) on line 1, arm.base(-25) on line 2, and arm.base(0) on line 3."],starter:`arm.base(25)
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
# Release on pad B`,joints:["base","shoulder","gripper"],targets:{base:30},scene:{cargo:!0},success:"Sample delivered. Your saved angle lowered the parcel to pad B before the fingers let go."}],O1=[["Whisper Dish",20,0],["Horizon Rim",60,15],["Basalt Flats",70,-15],["Dune Fan",80,30],["Red Saddle",60,-30],["Glass Hollow",80,15],["Cache Spur",70,-15],["Return Gate",100,-30]],ar=Object.freeze({distance:.012,heading:3,speed:.006,turnRate:1});function wf(i){return((i+180)%360+360)%360-180}let Ef={name:"Ember Base",x:0,y:0,heading:0};const F1=O1.map(([i,e,t],n)=>{const s=Ef,r=s.heading+t,a=r*Math.PI/180,o={name:i,x:s.x+e*Math.cos(a)/100,y:s.y+e*Math.sin(a)/100,heading:r};return Ef=o,{chapter:n+1,start:s,target:o,distanceCm:e,turnDegrees:t}});function Fm(i){return!!(i?.aligned&&i.parked&&i.speed<=ar.speed&&Math.abs(i.turnRate)<=ar.turnRate)}function xt(i,e,t){return ag(i?.joints?.[e],t)}function B1(i,e){if(!Array.isArray(i?.commands))return[];let t=-1;const n=[];for(const s of e||[]){const r=i.commands[s.index];!r||!r.joint||s.index<=t||r.joint!==s.joint||r.value!==s.value||!s.state||(n.push({...r,state:s.state}),t=s.index)}return n}function Zn(i,e){const t=[];for(const n of i){const s=e[t.length];if(!s)break;const[r,a,o]=s;n.joint===r&&xt(n.state,r,a)&&(!o||xt(n.state,...o))&&t.push(n)}return t}function oc(i,e,t){return!!i?.bindings?.some(n=>n.value===t&&e?.bindings?.some(s=>s.key===n.key))}function z1(i){return i.length!==6?!1:i[0].loops.some(e=>e.count===3&&i.every((t,n)=>t.loops.some(s=>s.line===e.line&&s.count===3&&s.iteration===Math.floor(n/2))))}function go(i,e,t,n){const s=i.goals.map((a,o)=>({label:a,met:!!e[o]})),r=s.findIndex(a=>!a.met);return{passed:r<0,message:r<0?i.success:n?t[r]:"Run your Python to see which steps the arm reaches.",criteria:s}}function xh(i,e){let t=0;for(const n of i)if(!(n.joint!=="base"||n.value===t)){if(!xt(n.state,"shoulder",e))return!1;t=n.value}return!0}function H1(i,e){const t=(d,u,f)=>d.joint===u&&xt(d.state,u,f),n=d=>xt(d.state,"base",30),s=d=>xt(d.state,"base",-35),r=d=>d.state.cargo?.held,a=d=>!r(d)&&d.state.joints.gripper>=40,o=[d=>t(d,"shoulder",-82)&&a(d),d=>t(d,"base",30)&&xt(d.state,"shoulder",-82)&&a(d),d=>t(d,"shoulder",-66)&&n(d)&&!r(d),d=>d.joint==="gripper"&&n(d)&&r(d),d=>t(d,"shoulder",-82)&&n(d)&&r(d)&&d.state.cargo.wasLifted,d=>t(d,"base",-35)&&xt(d.state,"shoulder",-82)&&r(d),d=>t(d,"shoulder",-66)&&s(d)&&r(d),d=>d.joint==="gripper"&&s(d)&&d.state.cargo?.delivered],l=[];for(const d of i)o[l.length]?.(d)&&l.push(d);const c=xh(i,-82),h=l[0]?.bindings.some(d=>d.value===-66&&[2,4,6].every(u=>l[u]?.bindings.some(f=>f.key===d.key)));return[l.length>=2&&xh(i.filter(d=>d.index<=l[1].index),-82),l.length>=6&&c,l.length===o.length&&h&&e?.cargo?.delivered]}function Tf(i,e){const t=i.target,n="Park at "+t.name+".";function s(l){return{met:!1,label:n,message:l}}if(e?.chapter!==i.chapter||e?.target?.name!==t.name||!Number.isFinite(e.x)||!Number.isFinite(e.y))return s("Start at "+i.start.name+" and drive to "+t.name+".");const r=Math.hypot(e.x-t.x,e.y-t.y),a=wf(t.heading-e.heading);if(r>ar.distance){const l=Math.atan2(t.y-e.y,t.x-e.x)*180/Math.PI,c=wf(l-e.heading),h=t.name+" is "+Math.round(r*100)+" cm away. ";return Math.abs(c)>ar.heading?s(h+"Turn "+Math.round(Math.abs(c))+"° "+(c>0?"left":"right")+" to face the marker."):s(h+"Drive toward the marker, then check the heading before parking.")}if(!Number.isFinite(a)||Math.abs(a)>ar.heading)return Number.isFinite(a)?s("You reached "+t.name+". Turn "+Math.round(Math.abs(a))+"° "+(a>0?"left":"right")+" to line up with the parking mark."):s("Line up the rover with the heading marker at "+t.name+".");const o=i.distanceCm/100-2*ar.distance;return!Number.isFinite(e.traveledDistance)||e.traveledDistance+1e-6<o?s("Drive the leg from "+i.start.name+" to "+t.name+" before using the arm."):Fm(e)?{met:!0,label:n,message:"Parked at "+t.name+"."}:s("You are lined up at "+t.name+". Choose Park and let the wheels stop.")}function Ps(i,e={}){const t=Om.find(o=>o.id===i)??Um.find(o=>o.id===i);if(!t)throw new RangeError("Unknown mission: "+i);if(t.scene.openarm)return sp(i,e);const n=B1(e.program,e.trace);if(t.scene.setting!=="mars")return Af(t,e,n);const s=F1[t.scene.chapter-1],r=Tf(s,e.state?.rover),a=r.met&&n.some(o=>!Tf(s,o.state.rover).met);return!r.met||a?{passed:!1,navigation:r,criteria:t.goals.map(o=>({label:o,met:!1})),message:a?"Run the arm program again while the rover stays parked at "+s.target.name+".":r.message}:{...Af(t,e,n),navigation:r}}function Af(i,e,t){const{state:n}=e,s=i.id,r=t.length>0,a=(o,l)=>go(i,o,l,r);switch(s){case"mars-carrier":return go(i,[xt(n,"base",-30),xt(n,"roll",45)],["The relay is on the negative side. Move Base turn toward −30°.","The base found the ring. Set Wrist roll to 45° to line up the antenna."],!0);case"mars-horizon":{const[o]=Zn(t,[["wrist",12]]);return a([o&&xt(n,"wrist",12),o?.bindings.some(l=>l.value===32)],["Start at 32° and take away 20°. Which wrist angle is left?","The lens angle is right. Put your saved 32° starting angle inside the wrist calculation."])}case"mars-seal":{const o=Zn(t,[["base",20],["gripper",18,["base",20]],["gripper",58,["base",20]]]);return a([o.length>=1,o.length===3&&xt(n,"base",20)&&xt(n,"gripper",58)],["Face the packing station first. Its base heading is 20°.","Stay at 20° while the jaw makes both gaps. The narrow 18° opening comes before the wide 58° opening."])}case"mars-fan":{const o=Zn(t,[["base",-30],["base",0],["base",30]]),l=o.length===3&&o[0].loops.some(c=>c.count===3&&o.every((h,d)=>h.loopIndexes?.includes(c.line)&&h.loops.some(u=>u.line===c.line&&u.iteration===d)));return a([o.length===3&&t.filter(c=>c.joint==="base").length===3&&xt(n,"base",30),l],["The scanner needs all three sectors, in order. Start at −30°, add 30° to reach zero, then add 30° again.","The headings work. Use the changing loop counter in the base angle so one loop calculates all three turns."])}case"mars-clearance":{const o=Zn(t,[["shoulder",-76],["base",-35,["shoulder",-76]],["shoulder",-66,["base",-35]]]);return a([o.length>=2&&xh(t,-76),o.length===3&&oc(o[0],o[2],-66)&&xt(n,"base",-35)&&xt(n,"shoulder",-66)],["Read your first base move. Raise the shoulder to −76° before any turn, then cross to −35°.","On the far side, lower to −66°. Both shoulder commands should use the same saved docking angle."])}case"mars-lift":{const o=t.find(c=>c.joint==="gripper"&&c.state.cargo?.held&&xt(c.state,"base",0)),l=t.some(c=>o&&c.index>o.index&&c.joint==="shoulder"&&xt(c.state,"shoulder",-76)&&c.state.cargo?.held&&c.state.cargo.wasLifted&&xt(c.state,"base",0));return a([!!o,l&&n?.cargo?.held&&xt(n,"shoulder",-76)&&xt(n,"base",0)],["Keep the arm over A and close the fingers around the capsule before lifting.","The fingers found the capsule. Raise the shoulder to −76° and leave the fingers closed above A."])}case"mars-interlock":{const o=t.find(p=>p.state.cargo?.wasLifted),l=o?.guard,c=l?.sensor==="holding"&&e.decisions?.some(p=>p.id===l.id&&p.line===l.line&&p.sensor==="holding"&&p.value===!0),h=t.find(p=>p.joint==="shoulder"&&p.state.joints.shoulder<-69),d=c&&h===o&&o.joint==="shoulder"&&xt(o.state,"shoulder",-76)&&o.state.cargo.held,u=t.some(p=>p.joint==="gripper"&&p.state.cargo?.delivered)&&n?.cargo?.delivered,f=[e.decisions?.some(p=>!p.value)&&!o?"The grip check read false, so the lift was skipped. Close the jaw on the capsule before checking contact.":"Put the shoulder lift under if arm.holding(): so real contact at both fingers gives it permission to rise.","Keep holding the capsule through the 30° turn. Lower it to −66° on B, then open the fingers."];return go(i,[d,u],f,r||!!e.decisions?.length)}case"mars-return":return a(H1(t,n),["The sample now starts on B. Approach with the jaw open and the shoulder at −82° before turning to 30°.","Lower to −66° on B and grip. Lift back to −82° before turning with the capsule to the rover at −35°.","Use the same saved −66° dock setting for both lifts and both landings. Open the gripper after lowering on A."]);case"first-contact":return go(i,[xt(n,"base",30),xt(n,"gripper",25)],["Watch the base angle as you move its slider toward 30°.","The base is on target. Narrow the jaw until the gripper reads 25°."],!0);case"speak-python":{const o=Zn(t,[["base",-25]]);return a([o.length===1&&xt(n,"base",-25)],["The base needs to finish at −25°. Check the minus sign in your command."])}case"sweep-the-bench":{const o=Zn(t,[["base",25],["base",-25],["base",0]]);return a([o.length>=1,o.length>=2,o.length===3&&xt(n,"base",0)],["Start your route by pointing to 25°.","After visiting 25°, the arm needs to cross to −25°.","Both stations are done. Send the base back to 0° last."])}case"size-the-gap":{const o=Zn(t,[["gripper",20],["gripper",70]]);return a([o.length>=1,o.length===2&&xt(n,"gripper",70)],["The narrow gap comes first. Give the first gripper command a 20° angle.","The narrow gap worked. Use a second gripper command to finish at 70°."])}case"mirror-moves":{const o=Zn(t,[["base",35],["base",-35]]);return a([o.length===2&&xt(n,"base",-35),oc(o[0],o[1],35)],["Point to 35°, then its mirror angle, −35°. Check the saved value and the order.","The route works. Put the same saved angle inside both commands, with a minus sign on the return move."])}case"signal-in-threes":{const o=Array.from({length:6},(h,d)=>["gripper",d%2===0?15:65]),l=Zn(t,o),c=l.length===6&&t.filter(h=>h.joint==="gripper").length===6&&xt(n,"gripper",65);return a([c,z1(l)],["Count the pulses. Each one needs a move to 15° and back to 65°, for exactly three pairs.","The pulses worked. Place both moves inside the same loop so its three turns make the signal."])}case"repair-the-route":{const o=Zn(t,[["base",-40],["gripper",65,["base",-40]],["base",0]]);return a([o.length>=1,o.length>=2,o.length===3&&xt(n,"base",0)&&xt(n,"gripper",65)],["Check the sign of the first turn. The station is on the −40° side.","The arm found the station. While it is there, open the gripper to 65°.","Keep the jaw open and park the base at 0° last."])}case"special-delivery":{const o=t.find(h=>h.state.cargo?.wasLifted),l=t.filter(h=>h.joint==="shoulder"),c=l.some((h,d)=>h.state.cargo?.wasLifted&&h.state.cargo?.held&&l.slice(d+1).some(u=>u.state.joints.shoulder>h.state.joints.shoulder+3&&oc(h,u,-66)));return a([!!o,c,t.some(h=>h.joint==="gripper"&&h.state.cargo?.delivered)&&!!n?.cargo?.delivered],["Close the jaw around the parcel before lifting the shoulder. Watch for space under the parcel.","Use the same saved docking angle in the lift and lower commands. Subtract 10 for the lift.","Keep the jaw closed while turning to B. Lower the parcel to docking height there, then open the jaw."])}}}const Bm=[{id:"med-left",title:"Open the lab",concept:"Choose an arm",mode:"sliders",brief:"The yellow practice block stands in for a specimen carrier. Find it at PICKUP, then send Left there with its jaw open while Right stays home.",objective:"Move Left to PICKUP and keep Right at HOME.",goals:["Bring Left to PICKUP with an open jaw.","Leave Right at HOME."],hints:["Each arm has its own name in the controls. Find the one marked Left.","PICKUP is a destination. Moving Left takes it to that mark without moving Right.","Choose Left, move it to PICKUP and leave the jaw open. Look for left.move(PICKUP) in the Python mirror."],starter:"",joints:[],targets:{},scene:{setting:"medical",chapter:1,sample:"PICKUP"},reference:[["left.move(PICKUP)","Move the left arm to the pickup mark."],["left.open()","Open the left jaw."]],success:"Left reached the block. Right stayed at home. The name before the dot chose which arm moved."},{id:"med-right",title:"Check the exit",concept:"Action sequence",mode:"sliders",brief:"OUTPUT is where Right will leave the carrier. Rehearse with an empty jaw and watch the three commands appear in the Python mirror.",objective:"Send Right to OUTPUT and test its jaw there.",goals:["Move Right to OUTPUT and close its empty jaw.","Open Right again at the tray."],hints:["The tray marked OUTPUT belongs to Right. Watch which arm moves when you select it.","At the tray, close the jaw once and open it again. The order matters for a handoff.","Use right.move(OUTPUT), right.close(), then right.open(). You can make all three moves with the controls."],starter:"",joints:[],targets:{},scene:{setting:"medical",chapter:2,sample:"PICKUP"},reference:[["right.move(OUTPUT)","Point Right at the display tray."],["right.close()","Close the right jaw."],["right.open()","Open it again."]],success:"Right reached the tray, closed and opened. You wrote a three-command rehearsal with the controls."},{id:"med-together",title:"Two at once",concept:"Simultaneous moves",mode:"python",brief:"Both lanes are clear. Left can reach the carrier while Right checks the tray. Put their two moves in one together block.",objective:"Move Left to PICKUP and Right to OUTPUT at the same time.",goals:["Reach PICKUP with Left and OUTPUT with Right.","Make the two arms move at the same time."],hints:["Run the starter once. Does Right start while Left is still moving?","with together(): starts one shared step. Indent one move for each arm beneath it.","Put with together(): above the two moves. Give left.move(PICKUP) and right.move(OUTPUT) four spaces each."],starter:`left.move(PICKUP)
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
# Left stages the block. Right takes it from there.`,joints:[],targets:{},scene:{setting:"medical",chapter:8,sample:"PICKUP"},reference:[["left.move(EXCHANGE)","Bring the block to the shared cradle."],["left.move(HOME)","Clear the cradle after releasing."],["right.move(OUTPUT)","Bring the gripped block to the display tray."]],success:"The block rests on the fair display. Your pair shared the work, took turns in the middle and completed a real handoff."}],G1={id:"medical",title:"Bayou Shift",summary:"Trace a practice carrier and coordinate two Houston training arms.",intro:"Your shift starts at a fictional simulation center near Houston’s Texas Medical Center. Track a dummy specimen carrier from pickup to receiving, then rehearse with two robotic assistants on a transfer board. The Bayou Science Fair is coming to see the run.",endingTitle:"The exhibit is open",ending:"A visitor points to the empty cradle. “Why did Left back away?” You can show them. Right had space to enter because your program cleared the middle. The practice block reached the display, and the Bayou Shift crew hands the bench to its first guest.",missions:Bm},Jt=(i,e,t)=>i?.arms?.[e]?.waypoint===t,ws=(i,e,t)=>Math.abs(i?.arms?.[e]?.joints?.gripper-t)<=3,Ko=(i,e)=>i?.arms?.[e]?.grip===!0&&i?.sample?.heldBy===e,or=(i,e)=>i?.sample?.support===e&&i.sample.stable&&i.sample.heldBy===null,rs=(i,e,t,n)=>i.actions.some(s=>s.arm===e&&s.action===t&&s.target===n),xi=(i,e,t)=>rs(i,e,"move",t)&&Jt(i.m,e,t),vo=(i,e,t)=>i.actions.length===2&&i.m.overlapTicks>0&&i.fromLeft&&i.fromLeft!==e&&i.fromRight&&i.fromRight!==t&&xi(i,"left",e)&&xi(i,"right",t),zm=(i,e,t)=>rs(i,e,"close")&&Jt(i.m,e,t)&&Ko(i.m,e),Hm=(i,e,t)=>xi(i,e,t)&&Ko(i.m,e),Gm=(i,e,t)=>rs(i,e,"open")&&Jt(i.m,e,t)&&ws(i.m,e,54)&&or(i.m,t);function V1({program:i,trace:e=[]},t){if(!t&&!Array.isArray(i?.commands))return[];let n=-1,s="HOME",r="HOME";const a=[];for(const o of e){if(!o.state?.medical||!o.actions?.length||!Number.isInteger(o.index)||o.index<=n)continue;if(i){const h=i.commands?.[o.index]?.actions;if(h?.length!==o.actions.length||!h.every(d=>rs(o,d.arm,d.action,d.target)))continue}const l=o.state.medical,c=o.index===n+1;a.push({actions:o.actions,m:l,index:o.index,fromLeft:c&&s,fromRight:c&&r}),n=o.index,s=l.arms.left.waypoint,r=l.arms.right.waypoint}return a}function Qs(i,...e){const t=[];for(const n of i)e[t.length]?.(n)&&t.push(n);return t}function Rf(i,e){const t=i.find(n=>rs(n,"right","move","EXCHANGE"));return e&&t&&e.index<t.index}const Cf=i=>zm(i,"left","PICKUP"),Pf=i=>Hm(i,"left","EXCHANGE"),Lf=i=>Gm(i,"left","EXCHANGE"),If=i=>xi(i,"left","HOME")&&or(i.m,"EXCHANGE"),lc=i=>zm(i,"right","EXCHANGE"),Nf=i=>Hm(i,"right","OUTPUT"),cc=i=>Gm(i,"right","OUTPUT");function W1(i,e={}){const t=Bm.find(h=>h.id===i);if(!t)throw new RangeError("Unknown lab mission: "+i);const n=t.mode==="sliders",{state:s,trace:r=[]}=e,a=s?.medical,o=V1(e,n);function l(h,d){const u=t.goals.map((p,v)=>({label:p,met:!!h[v]})),f=u.findIndex(p=>!p.met);return{criteria:u,passed:f===-1,message:f===-1?t.success:d[f]}}const c=a?.impact||r.find(h=>h.state?.medical?.impact)?.state.medical.impact;if(c){const h=c.kind==="arm-arm"?"The arms touched and stopped. Give one arm time to leave EXCHANGE before the other enters. Edit your plan and try again.":"An arm touched a fixture and stopped. Check the station and clear the shared space before trying again.";return l([],[h])}if(!n&&!o.length)return l([],["Run your Python to see where the arms travel and what holds the block."]);switch(i){case"med-left":return l([Jt(a,"left","PICKUP")&&ws(a,"left",54),Jt(a,"right","HOME")&&o.every(h=>Jt(h.m,"right","HOME"))],["Choose Left and send it to PICKUP with its jaw open.","Right moved away from HOME. Reset the rehearsal and move just Left."]);case"med-right":{const h=Qs(o,d=>xi(d,"right","OUTPUT"),d=>rs(d,"right","close")&&Jt(d.m,"right","OUTPUT")&&ws(d.m,"right",-8)&&!Ko(d.m,"right"),d=>rs(d,"right","open")&&Jt(d.m,"right","OUTPUT")&&ws(d.m,"right",54));return l([h.length>=2,h.length===3&&Jt(a,"right","OUTPUT")&&ws(a,"right",54)],["Move Right to OUTPUT first, then close its jaw while it is over the empty tray.","Right closed at the tray. Open its jaw there to finish the rehearsal."])}case"med-together":return l([Jt(a,"left","PICKUP")&&Jt(a,"right","OUTPUT"),o.some(h=>vo(h,"PICKUP","OUTPUT"))],["Each arm needs its own destination. Send Left to PICKUP and Right to OUTPUT.","Both arms arrived. Put their moves inside one together block so they travel at the same time."]);case"med-cradle":{const h=Qs(o,Cf,Pf,Lf,If);return l([h.length>=2,h.length===4&&Jt(a,"left","HOME")&&or(a,"EXCHANGE")],[h.length?"Keep Left holding the block on its trip to EXCHANGE.":"Move Left to PICKUP, then close its jaw around the block.","Open Left at EXCHANGE. Once the cradle supports the block, move Left HOME."])}case"med-relay":{const h=Qs(o,lc,Nf,cc);return l([h.length>=1,h.length===3&&or(a,"OUTPUT")],["This block starts on EXCHANGE. Move Right there and close its jaw around the block.","Keep Right holding the block until it reaches OUTPUT. Open there and let the tray support it."])}case"med-clearance":{const h=Qs(o,u=>xi(u,"left","EXCHANGE"),u=>xi(u,"left","HOME"),u=>xi(u,"right","EXCHANGE")&&Jt(u.m,"left","HOME")),d=o.every(u=>ws(u.m,"left",54)&&ws(u.m,"right",54));return l([h.length>=2&&d,h.length===3&&Rf(o,h[1])&&Jt(a,"left","HOME")&&Jt(a,"right","EXCHANGE")],[d?"Let Left visit EXCHANGE first, then send it HOME to clear the cradle.":"Leave both jaws open during this empty rehearsal.","Wait until Left has reached HOME before sending Right to EXCHANGE."])}case"med-dispatch":{const h=Qs(o,d=>vo(d,"PICKUP","EXCHANGE"),lc,d=>vo(d,"HOME","OUTPUT")&&Ko(d.m,"right"),cc);return l([h.length>=1,h.length===4&&or(a,"OUTPUT")&&Jt(a,"left","HOME")],["Start with one together block. Send Left to PICKUP while Right moves to EXCHANGE.",h.length<2?"Close Right on the staged block before the return trip.":h.length<3?"Keep Right gripping the block. Pair its trip to OUTPUT with Left’s trip HOME.":"Right has reached OUTPUT with the block. Open its jaw so the tray takes the weight."])}case"med-finale":{const h=Qs(o,u=>vo(u,"PICKUP","OUTPUT"),Cf,Pf,Lf,If,u=>xi(u,"right","EXCHANGE")&&Jt(u.m,"left","HOME"),lc,Nf,cc),d=Rf(o,h[4]);return l([h.length>=1,h.length>=5&&(!o.some(u=>rs(u,"right","move","EXCHANGE"))||d),h.length===9&&d&&or(a,"OUTPUT")],["Use one together block to send Left to PICKUP and Right to OUTPUT.",h.length<3?"Close Left around the pickup block and keep holding it on the trip to EXCHANGE.":"Release the block onto EXCHANGE and send Left HOME before Right visits the cradle.",h.length<7?"Right can now reach EXCHANGE and close around the waiting block.":"Carry the block to OUTPUT with Right. Open over the tray and leave the block resting there."])}}}const X1="robotscool.progress.v1",Jo="robotscool.progress.v2:",kf=Jo+"active",hc=Jo+"legacy",Vr=16384,dc=200,Df=8192,$1=32768;function Uf(i,e){let t;try{t=JSON.parse(e)}catch{}const n=[];if(Array.isArray(t?.completed)){const a=new Set(t.completed);for(const o of i){if(!a.has(o.id))break;n.push(o.id)}}const s=Math.min(n.length,i.length-1),r=i.findIndex(a=>a.id===t?.current);return{current:i[r>=0&&r<=s?r:s].id,completed:n}}function q1(i,e){const t=i[0],n=new Map(i.map(p=>[p.id,p])),s=n.get("field")??t,r=new Map,a=new Set,o=()=>globalThis.localStorage;function l(p,v,m=null){if(!a.has(p))try{const g=o().getItem(p),y=typeof g=="string"&&g.length>v?m:g;r.set(p,y)}catch{}return r.get(p)??null}function c(p,v,m=!1){if(r.set(p,v),a.add(p),m)return!1;try{return v===null?o().removeItem(p):o().setItem(p,v),a.delete(p),!0}catch{return!1}}const h=p=>Jo+"course:"+encodeURIComponent(p.id)+":";function d(p,v,m){return h(p)+v+":"+encodeURIComponent(p.missions[m].id)}if(l(hc,Vr,"")===null){const p=Uf(s.missions,l(X1,Vr));c(hc,JSON.stringify(p))}function u(p){const v=p===s?Uf(p.missions,l(hc,Vr)):null,m=[];for(let A=0;A<p.missions.length&&!(A>=(v?.completed.length??0)&&l(d(p,"done",A),1)!=="1");A++)m.push(A);const g=Math.min(m.length,p.missions.length-1),b=l(h(p)+"current",dc,"")??v?.current??p.missions[0].id,x=p.missions.findIndex(A=>A.id===b);return{current:x>=0&&x<=g?x:g,completed:m}}function f(p,v){return!!p&&Number.isInteger(v)&&v>=0&&v<p.missions.length}return{read(){const p=l(kf,dc),v=Object.fromEntries(i.map(g=>[g.id,u(g)])),m=v[s.id].completed.length?s:t;return{activeSeries:n.has(p)?p:m.id,courses:v}},select(p,v){const m=n.get(p);if(!m)return!1;let g=!0;if(v!==void 0){if(!f(m,v)||v>u(m).completed.length)return!1;g=c(h(m)+"current",m.missions[v].id)}return c(kf,p)&&g},complete(p,v){const m=n.get(p);return!f(m,v)||v>u(m).completed.length?!1:c(d(m,"done",v),"1")},draft(p,v){const m=n.get(p);return f(m,v)?l(d(m,"draft",v),Df):null},setDraft(p,v,m){const g=n.get(p);return!f(g,v)||typeof m!="string"?!1:c(d(g,"draft",v),m.slice(0,$1),m.length>Df)},clearDraft(p,v){const m=n.get(p);return f(m,v)&&c(d(m,"draft",v),null)},blocks(p,v){const m=n.get(p);if(!m?.missions[v]?.blocks)return null;try{const g=JSON.parse(l(d(m,"blocks",v),Vr));return g&&typeof g=="object"&&!Array.isArray(g)?g:null}catch{return null}},setBlocks(p,v,m){const g=n.get(p);if(!g?.missions[v]?.blocks||typeof m!="object"||Array.isArray(m))return!1;try{const y=m===null?null:JSON.stringify(m);return!(y?.length>Vr)&&c(d(g,"blocks",v),y)}catch{return!1}},answer(p,v){const m=n.get(p),g=m?.missions[v]?.quiz?.options;if(!g)return"";const y=l(d(m,"answer",v),dc);return g.some(b=>b.id===y)?y:""},setAnswer(p,v,m){const g=n.get(p),y=g?.missions[v]?.quiz?.options;return!y||m!==""&&!y.some(b=>b.id===m)?!1:c(d(g,"answer",v),m||null)},isStorageKey(p){return p===null||typeof p=="string"&&p.startsWith(Jo)}}}const Ar=[Rg,{id:"field",title:"Field Crew",summary:"Send your first robot signal and program a parcel delivery.",intro:"Join the crew at the workbench. Steer the arm, write its first signal, then program a sample delivery.",endingTitle:"Field sample delivered",ending:"Your crew received the parcel on pad B. Both jaws let go and the sample stayed put.",missions:Om},U1,G1,v1].map(i=>({...i,missions:i.missions.map(e=>({...e,steps:e.goals,mode:e.mode==="python"?"code":"sliders"}))})),Ht=q1(Ar),Vm=new URL(window.location.href),yh=Ar.find(i=>i.id===Vm.searchParams.get("series"));yh&&Ht.select(yh.id);let Vn=Ht.read(),et=Vn.activeSeries,jo=Ar.find(i=>i.id===et).missions,Zt=Vn.courses[et].current,Ke=jo[Zt],Ve,Po=!1,Hn=!1,ta=0,Mr="",zt=0,Rt=!1,hn=Ke.mode,kt=null,fr=0,Ri=null,Ut=[];const Wm=()=>Object.fromEntries(Mh.map(i=>[i.name,i.home]));let Ii=Wm(),ma=[...Ke.joints||[]],hl=null,Ci=null,yi=null,es=null,lr=null,dl,ri,ga,Xm=0;const wa=()=>et==="skills"||et==="suturing"||!!Ke.scene?.openarm;let Rr=Ht.answer(et,Zt),Sr=null,$m=1,va=[],En=Ht.draft(et,Zt),yn=En??nd();En!==null&&(hn="code");id();let qm="",Pn=null,pn=[],_a=[],Qo=null,ti=null,Pi=!1,ul="";const Z1={"first-contact":[["arm.base(10)","Turn the base to 10°."],["arm.gripper(40)","Set the jaw angle to 40°."]],"speak-python":[["arm.base(15)","Point the base to the positive side."],["arm.base(-15)","Point the base to the negative side."]],"sweep-the-bench":[["arm.base(15)","One line sends the arm to one angle."],["arm.base(0)","Put this on a new line to return to center."]],"size-the-gap":[["arm.gripper(10)","A smaller angle closes the jaw."],["arm.gripper(60)","A larger angle opens it wider."]],"mirror-moves":[["span = 10","Save a number with a name."],["arm.base(-span)","Use the opposite of the saved angle."]],"signal-in-threes":[["for turn in range(2):","Repeat the indented lines twice."],["    arm.gripper(40)","Indent each move that belongs to the loop."]],"repair-the-route":[["arm.base(-10)","A minus sign changes the direction."],["arm.gripper(40)","The command name has two p’s."]],"special-delivery":[["arm.gripper(-8)","Close around the parcel. Open at 54°."],["arm.shoulder(dock)","Lower the shoulder to your saved angle."],["arm.base(30)","Turn from pad A to pad B."]]},ts=D1(document.getElementById("app"),{onJoint:nw,onCode:rw,onMode:sw,onBlocks:iw,onRun:Qm,onCheck:ow,onReset:Q1,onMission:J1,onSeries:j1,onRover:ew,onMedical:tw,onSuturing:aw,onCamera:i=>Ve?.setView(i),onRetryLoad(){!Mr||Po||(++ta,Ve?.dispose(),Ve=null,pl())},onHint(){fr=Math.min(Ke.hints.length,fr+1),pt()}});function as(i){i||(qm="Some changes are available in this tab only.")}function fl(){return et==="medical"?va.join(`
`):ma.map(i=>wg(i,Math.round(Ii[i]))).join(`
`)}function nd(){return Ke.mode==="sliders"?fl():Ke.starter}function Di(i){return et==="skills"?Lg(Ke.id,i):et==="suturing"?_1(Ke.id,{...i,answer:Rr}):et==="medical"?W1(Ke.id,i):Ps(Ke.id,i)}function Ea(){return!Ke.quiz||!Rr||!Ve?[]:Di({state:Ve.getState()}).criteria.map(i=>({...i,met:i.domain==="recognition"&&i.met}))}function Y1(i){lr=i,Rt&&lr.status==="running"&&(Ri=lr.line,Ut=Di({state:{skills:lr}}).criteria,pt())}function K1(i,e,t,n,s){if(Ke.scene?.openarm){es=s,Rt&&es?.status==="running"&&(Ri=es.line,Ut=Di({state:{openarm:es}}).criteria,pt());return}if(et==="suturing"){yi=n||null,Hn&&ts.setSuturing?.(yi),Rt&&yi?.status==="running"&&yi.line!==Ri&&(Ri=yi.line,pt());return}if(Ci=t||null,et==="medical"){ts.setMedical?.(Ci);return}if(ti=e||null,ts.setReadings(i),ts.setRover(ti),Ke.scene?.cargo&&et==="mars"&&Ve){const a=Ve.getState().cargo?.held===!0;a!==Qo&&(Qo=a,Hn&&pt())}if(!Hn||Ke.mode!=="sliders"||hn!=="sliders"||Rt)return;const r=Ps(Ke.id,{state:{joints:i,rover:ti}}).criteria;r.some((a,o)=>a.met!==!!Ut[o]?.met)&&(Ut=r,pt())}function pt(){ts.render({series:Ar.map(i=>({...i,completed:Vn.courses[i.id].completed})),seriesId:et,missions:jo,missionIndex:Zt,completed:Vn.courses[et].completed,mode:hn,code:yn,holding:Qo,joints:Mh.map(i=>({id:i.name,label:i.label,min:i.min,max:i.max,value:Math.round(Ii[i.name]),unit:"°",guided:!!Ke.joints?.includes(i.name),target:Ke.targets?.[i.name]})),preview:fl(),previewJoint:hl,feedback:kt,activeLine:Ri,stepChecks:Ut.map(i=>i.met),hint:fr?Ke.hints[fr-1]:"",hintCount:fr,hintTotal:Ke.hints.length,commandReference:Ke.reference??Z1[Ke.id],skills:lr,blockRevision:Xm,blocks:dl,blockSource:ri,blockError:ga,hasDraft:En!==null,busy:Rt,roverBusy:Pi,rover:ti,medical:Ci,suturing:yi,openarm:es,patternAnswer:Rr,lastRoverCode:ul,ready:Hn,loadError:Mr,saveWarning:qm})}function Zm(){zt++,Pn=null,pn=[],_a=[],Ri=null,Ut=[],kt=null,Rt=!1,Pi=!1,ul="",va=[],Sr=null}function Ym(i,e){!Number.isInteger(e)||e<0||e>=i.missions.length||e>Vn.courses[i.id].completed.length||(Zm(),i.id==="skills"!=(et==="skills")&&(++ta,Ve?.dispose(),Ve=null,Ii=Wm(),Hn=!1),et=i.id,jo=i.missions,Zt=e,Ke=jo[Zt],En=Ht.draft(et,Zt),Rr=Ht.answer(et,Zt),hn=En===null?Ke.mode:"code",id(),fr=0,ma=[...Ke.joints||[]],hl=null,Qo=null,Ci=null,yi=null,es=null,lr=null,ti=null,Ve&&eg(),yn=Ke.blocks&&(hn==="blocks"||En===null)?ri:En??nd(),Ut=Ea(),as(Ht.select(et,Zt)),Vn=Ht.read(),Ve||pl(),pt())}function J1(i){Ym(Ar.find(e=>e.id===et),i)}function j1(i){const e=Ar.find(t=>t.id===i);if(!(!e||i===et)&&(Vn=Ht.read(),Ym(e,Vn.courses[i].current),yh)){const t=new URL(window.location.href);t.searchParams.set("series",i),history.replaceState(history.state,"",t)}}function Q1(){if(!Ve)return;Zm(),Ve.reset(),Ii=Ve.getState().targets||{},ma=[...Ke.joints||[]],hl=null,En=null,as(Ht.clearDraft(et,Zt)),Ke.blocks&&(as(Ht.setBlocks(et,Zt,null)),id()),Ke.quiz&&(Rr="",as(Ht.setAnswer(et,Zt,""))),yn=nd();let i="Back at the starting pose. Try another move.";et==="skills"&&(i="OpenArm is back at the start. Try another program."),ti&&(i="Back at departure. Your rover is ready to drive."),et==="medical"&&(i="Both arms are home. The practice block is back at its starting station."),et==="suturing"&&(i="Both arms are home. The practice pad is clear and the starter is ready."),Ke.scene?.openarm&&(i="Both arms are home. The starter program is ready."),kt={kind:"info",text:i},pt()}async function ew(i,e){if(!Ve||et!=="mars"||wa()||Rt||Pi&&i!=="park")return;const t=++zt;pn=[],_a=[],Pn=null,Ut=[],kt=null,Pi=!0,ul="rover."+i+"("+(i==="park"?"":e)+")",pt();try{if(await Ve.roverCommand(i,e),t!==zt)return;const n=Ve.getState();if(ti=n.rover,Ii=n.targets,i==="park"){const s=Ps(Ke.id,{state:n}).navigation;kt={kind:"info",text:s.met?s.message+" Your arm is ready.":s.message}}}catch(n){t===zt&&ns(n)}finally{t===zt&&(Pi=!1,pt())}}function Km(i){const e=Di({state:Ve.getState(),trace:pn,program:Pn});Ut=e.criteria,ns({line:i,message:e.message})}function Jm(i){const e=i.map(t=>t.arm+"."+t.action+"("+(t.target||"")+")");return e.length===1?e[0]:`with together():
    `+e.join(`
    `)}async function tw(i,e,t){if(!Ve||Rt||et!=="medical"||Ci?.impact)return;const n=++zt;if(pn.reduce((a,o)=>a+o.actions.length,0)>=64){kt={kind:"info",text:"This rehearsal has 64 actions. Reset the bench to start a fresh one."},pt();return}const r=[e==="move"?{arm:i,action:e,target:t}:{arm:i,action:e}];Pn=null,kt=null,Rt=!0,pt();try{const a=await Ve.medicalBeat(r);if(n!==zt)return;Ci=a.medical,pn.push({index:pn.length,actions:r,state:a}),va.push(Jm(r)),Ke.mode==="sliders"&&En===null&&(yn=fl()),Ut=Di({state:a,trace:pn}).criteria,Ci.impact&&Km()}catch(a){n===zt&&ns(a)}finally{n===zt&&(Rt=!1,pt())}}function nw(i,e){if(!Ve||Rt||Pi)return;if(ti&&!Fm(ti)){kt={kind:"info",text:Ps(Ke.id,{state:Ve.getState()}).navigation.message},pt();return}const t=Number(e);Ve.setJoint(i,t),Ii[i]=t,ma.includes(i)||ma.push(i),hl=i,Ke.mode==="sliders"&&En===null&&(yn=fl()),kt=null,Pn=null,pn=[],pt()}function id(){Xm++;const i=Ke.blocks&&Ht.blocks(et,Zt);dl=i?.workspace??null,ri=typeof i?.source=="string"?i.source:Ke.blocks?Ke.starter:"",Ke.blocks&&(i?.mode!=="code"||En===null)&&(yn=ri),ga="",Ke.blocks&&i?.mode!=="code"&&(hn="blocks")}function jm(){as(Ht.setBlocks(et,Zt,{workspace:dl,mode:hn,source:ri}))}function iw(i,e,t,n){!Ke.blocks||Rt||(dl=e,ri=i,ga=t,n||(jm(),Ut=[],kt=null),hn==="blocks"&&(yn=ri),pt())}function sw(i){if(Ke.blocks&&!Rt&&["blocks","code"].includes(i)&&hn!==i){hn=i,yn=hn==="blocks"?ri:En??ri,jm(),Ut=[],kt=null,pt();return}Rt||Pi||!["sliders","code"].includes(i)||hn===i||wa()||(hn=i,Ut=[],kt=null,i==="sliders"&&Ke.mode==="sliders"&&Ve&&(Ut=Di({state:Ve.getState(),trace:pn}).criteria),pt())}function rw(i){Rt||(yn=i,En=i,as(Ht.setDraft(et,Zt,i)),Ut=Ea(),kt=null,Pn=null,Sr=null,et!=="medical"&&(pn=[]),pt())}function pr(){const i=Di({state:Ve.getState(),trace:pn,program:Pn,decisions:_a});Ut=i.criteria,kt={kind:i.passed?"success":"error",text:i.message},i.passed&&!Vn.courses[et].completed.includes(Zt)&&(as(Ht.complete(et,Zt)),Vn=Ht.read())}function ns(i){if(i?.name==="AbortError")return;const e=Number.isInteger(i.line)?i.line:void 0,t=i.message||"Reset the arm and try this move again.";kt={kind:"error",text:e?"Line "+e+" · "+t:t,line:e}}function aw(i,e){if(!wa()||!Ve)return;if(i==="speed"&&[.5,1,2].includes(e)){$m=e,Ve.setWorkcellSpeed(e);return}if(i==="stop"&&Rt){Ve.stopWorkcell();return}if(i!=="pattern"||Rt||!Ke.quiz||e!==""&&!Ke.quiz.options.some(n=>n.id===e))return;Rr=e,as(Ht.setAnswer(et,Zt,e));const t=Ve.getState();Sr===yn&&t.suturing?.status==="complete"?pr():Ut=Sr===yn?Di({state:t}).criteria:Ea(),pt()}async function ow(){if(!Hn||Rt||Pi)return;if(hn==="code"||hn==="blocks")return Qm();if(Ke.mode==="code"){Ut=[],kt={kind:"info",text:"Switch to Python and run your commands to check this mission."},pt();return}if(et==="medical"){pr(),pt();return}const i=++zt;kt=null,Rt=!0,pt();try{await Ve.settle(),i===zt&&pr()}catch(e){i===zt&&ns(e)}finally{i===zt&&(Rt=!1,pt())}}async function Qm(){if(!Hn||Rt||Pi)return;if(hn==="blocks"&&(ga||!ri.trim())){kt={kind:"info",text:ga||"Tap a block to connect it under Start. Then run your blocks."},pt();return}const i=++zt;kt=null,Ut=[],Pn=null,et!=="medical"&&(pn=[]),_a=[];try{if(wa()){Rt=!0,Sr=null,Ve.reset(),Ut=Ea(),pt();const n=await Ve.runWorkcell(yn);if(i!==zt)return;yi=n.suturing,es=n.openarm;const s=n.skills??es??yi;Sr=yn,s.status==="complete"?pr():(Ut=Di({state:n}).criteria,s.status==="blocked"?ns({line:s.line,message:s.error}):kt={kind:"info",text:n.skills?"Stopped. Run again to start over.":"Stopped. The tips hold their last checked positions. Run your code to start again."});return}if(Pn=Vf(yn,et),et==="medical"){Rt=!0,va=[],pn=[],Ve.reset();for(const n of Pn.commands){Ri=n.line,pt();const s=await Ve.medicalBeat(n.actions);if(i!==zt)return;if(Ci=s.medical,pn.push({...n,state:s}),va.push(Jm(n.actions)),Ci.impact){Km(n.line);return}}pr();return}const e=Pn.commands.find(n=>n.rover);if(e&&et!=="mars"){ns({line:e.line,message:"Rover commands drive the Mars Relay vehicle. Here, use arm commands."});return}if(Rt=!0,et!=="mars"||e)Ve.reset();else{const n=Ps(Ke.id,{state:Ve.getState()}).navigation;if(!n.met){kt={kind:"info",text:n.message};return}Ve.resetArm()}Ii=Ve.getState().targets||{};let t=!1;for(const n of Pn.commands){if(Ri=n.line,n.rover){if(ul="rover."+n.rover+"("+(n.value??"")+")",pt(),await Ve.roverCommand(n.rover,n.value),i!==zt)return;ti=Ve.getState().rover;continue}if(!t&&et==="mars"){const s=Ps(Ke.id,{state:Ve.getState()}).navigation;if(!s.met){ns({line:n.line,message:s.message});return}}if(t=!0,!!Sg(n,_a,()=>Ve.getState().cargo?.held)){if(Ii[n.joint]=n.value,pt(),await Ve.command(n.joint,n.value),i!==zt)return;pn.push({...n,state:Ve.getState()})}}if(!t&&e){const n=Ps(Ke.id,{state:Ve.getState()}).navigation;kt={kind:"info",text:n.met?n.message+" Now use the arm to finish the science task.":n.message}}else pr()}catch(e){i===zt&&ns(e)}finally{i===zt&&(Ri=null,Rt=!1,pt())}}function bh(i){Hn=!1,Mr="The robot lab could not start. "+String(i?.message||i||"The model could not start.").slice(0,180)+" Reload the model to try again."}function eg(){const i=++ta;Hn=!1,Mr="";try{if(Ve.setMission(Ke.scene),Ve.setView(Ke.scene?.view??"home"),Ii=Ve.getState().targets||{},!wa()){Hn=!0;return}Ve.setWorkcellSpeed($m),Ve.whenViewReady().then(()=>{i===ta&&(Hn=!0,pt())},e=>{i===ta&&(bh(e),pt())})}catch(e){bh(e)}}async function pl(){if(!(Ve||Po)){Po=!0,Mr="",pt();try{const i=et==="skills";if(Ve=i?await(await uc(async()=>{const{createSkillsWorkbench:e}=await import("./workbench-BDpYrQUY.js");return{createSkillsWorkbench:e}},__vite__mapDeps([2,3,4]),import.meta.url)).createSkillsWorkbench(ts.viewport,Y1):await(await uc(async()=>{const{createSimulation:e}=await import("./index-CTw7g8TM.js").then(t=>t.i);return{createSimulation:e}},__vite__mapDeps([5,3]),import.meta.url)).createSimulation(ts.viewport,void 0,K1),i!==(et==="skills")){Ve.dispose(),Ve=null;return}eg(),Ke.quiz&&(Ut=Ea())}catch(i){Ve?.dispose(),Ve=null,bh(i),console.error("RobotScool could not open the workbench.",i)}finally{Po=!1,!Ve&&!Mr?pl():pt()}}}window.addEventListener("storage",i=>{Ht.isStorageKey(i.key)&&(Vn=Ht.read(),pt())});pl();Vm.hash==="#map"&&ts.showMap();export{rl as $,hp as A,fw as B,Rw as C,Fw as D,pw as E,lt as F,uw as G,Dw as H,Ph as I,Mh as J,wf as K,ar as L,yw as M,lw as N,Fm as O,al as P,ds as Q,F1 as R,cw as S,Gw as T,mw as U,O as V,Vw as W,gw as X,Hw as Y,be as Z,uc as _,Wf as a,Sw as a$,qi as a0,ht as a1,T_ as a2,Ua as a3,Xt as a4,Ew as a5,zv as a6,Nv as a7,tm as a8,zp as a9,vw as aA,xw as aB,_w as aC,Ma as aD,Bw as aE,Nw as aF,Pw as aG,Bo as aH,Uw as aI,Ow as aJ,ww as aK,du as aL,Dt as aM,kw as aN,zw as aO,Mw as aP,kp as aQ,Ji as aR,Na as aS,Tl as aT,F0 as aU,Qt as aV,Ac as aW,bi as aX,Hv as aY,ki as aZ,wt as a_,qp as aa,nm as ab,ag as ac,ya as ad,Hp as ae,si as af,im as ag,em as ah,sm as ai,_i as aj,Tc as ak,_n as al,Pp as am,dm as an,Ai as ao,Mi as ap,Vv as aq,rm as ar,Tm as as,on as at,Lt as au,Am as av,jp as aw,vn as ax,Zo as ay,Ww as az,An as b,Up as b0,Tw as b1,Aw as b2,Dp as b3,Iw as b4,Uv as b5,Oo as b6,sh as b7,en as b8,cm as b9,Yh as ba,Kh as bb,ft as bc,Is as bd,ba as be,us as bf,Ni as bg,xn as bh,Lw as bi,je as bj,gn as bk,Qp as bl,Jf as bm,Cw as bn,Wh as bo,Uh as bp,Li as bq,bw as c,nt as d,yo as e,Rn as f,Xo as g,Lp as h,hw as i,xa as j,n0 as k,t0 as l,xd as m,gc as n,Rh as o,Gn as p,vc as q,ra as r,xo as s,Pa as t,jf as u,Ah as v,yd as w,sa as x,bd as y,dw as z};
