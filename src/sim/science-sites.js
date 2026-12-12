import * as THREE from 'three';

const finish=(color,metalness=.2,roughness=.65)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
const ivory=finish('#d9d6bb'), brass=finish('#c29a58',.42), steel=finish('#59646a',.49), lens=finish('#284554',.54,.25);
const dark=finish('#444044'), oxide=finish('#9e6851'), basalt=finish('#655851');
const geometry=(group,g,m,x=0,y=0,z=0)=>{
  const p=new THREE.Mesh(g,m);p.position.set(x,y,z);p.castShadow=p.receiveShadow=true;p.userData.soilShadow=true;group.add(p);return p;
};
function box(group,mat,x,y,z,w,d,h){return geometry(group,new THREE.BoxGeometry(w,d,h),mat,x,y,z);}
function cylinder(group,mat,x,y,z,base,top,height,sides=12){
  return geometry(group,new THREE.CylinderGeometry(top,base,height,sides).rotateX(Math.PI/2),mat,x,y,z);
}
function rod(group,mat,a,b,r=.004){
  const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),dir=end.clone().sub(start);
  const p=cylinder(group,mat,0,0,0,r,r,dir.length(),8);
  p.position.copy(start).lerp(end,.5);p.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),dir.normalize());
}
function tripod(g,height) {
  for(let i=0;i<3;i++){
    const a=i*2*Math.PI/3,x=.068*Math.cos(a),y=.068*Math.sin(a);
    rod(g,steel,[x,y,.006],[0,0,height],.0046);
    cylinder(g,dark,x,y,.004,.015,.012,.008,8);
  }
  cylinder(g,brass,0,0,height,.019,.019,.018);
}
function dish(g) {
  tripod(g,.176);rod(g,steel,[0,0,.176],[0,0,.227],.01);
  const pan=new THREE.Group();pan.position.set(0,0,.231);
  pan.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(-.22,-.78,.58).normalize());g.add(pan);
  const profile=[[.003,.001],[.025,.003],[.049,.011],[.072,.023],[.084,.033],[.085,.036],[.081,.039],[.068,.028],[.043,.016],[.021,.010],[.001,.008]];
  const bowl=new THREE.LatheGeometry(profile.map(([r,h])=>new THREE.Vector2(r,h)),36).rotateX(Math.PI/2);
  geometry(pan,bowl,ivory);
  const rim=geometry(pan,new THREE.TorusGeometry(.083,.0025,6,36),steel,0,0,.036);
  for(let i=0;i<3;i++) {
    const a=i*2*Math.PI/3;rod(pan,steel,[Math.cos(a)*.078,Math.sin(a)*.078,.033],[0,0,.080],.0019);
  }
  cylinder(pan,brass,0,0,.083,.007,.005,.017);
}
function scope(g) {
  tripod(g,.184);
  const scope=new THREE.Group();g.add(scope);scope.position.z=.215;scope.rotation.y=-.13;
  box(scope,ivory,0,0,0,.11,.049,.045);
  const barrel=cylinder(scope,steel,.076,0,0,.024,.022,.041,20);barrel.rotation.y=Math.PI/2;
  const glass=cylinder(scope,lens,.097,0,0,.018,.018,.003,18);glass.rotation.y=Math.PI/2;
  box(scope,brass,-.042,0,.026,.022,.034,.012);
}
function cores(g,cache) {
  for(const x of [-.060,.060])for(const y of [-.033,.033])
    rod(g,steel,[x,y,.003],[x*.9,y*.9,.077]);
  box(g,cache?steel:brass,0,0,.083,.15,.082,.018);
  for(const [i,x] of [-.045,0,.045].entries()) {
    const h=(cache?.074:.055)+i*.012;
    cylinder(g,cache?ivory:basalt,x,0,.091+h/2,.015,.013,h,10);
    cylinder(g,cache?brass:oxide,x,0,.092+h,.016,.016,.009,10);
    if(cache)cylinder(g,steel,x,0,.122,.016,.016,.01,10);
  }
}
function anemometer(g) {
  tripod(g,.115);cylinder(g,ivory,0,0,.184,.006,.004,.139);
  const c=[0,0,.25];
  for(let i=0;i<3;i++) {
    const a=i*2*Math.PI/3, x=.058*Math.cos(a),y=.058*Math.sin(a);
    rod(g,steel,c,[x,y,.25],.0028);
    const cup=geometry(g,new THREE.SphereGeometry(.015,12,8,0,Math.PI),brass,x,y,.25);
    cup.rotation.z=a;cup.material.side=THREE.DoubleSide;
  }
  rod(g,steel,[-.042,0,.211],[.063,0,.211],.0028);box(g,oxide,-.033,0,.215,.034,.002,.022);
}
function clearance(g) {
  for(const x of [-.065,.065]){
    rod(g,steel,[x,0,0],[x,0,.179],.005);
    for(const z of [.063,.111,.161])cylinder(g,brass,x,0,z,.006,.006,.021);
    cylinder(g,steel,x,0,.006,.023,.017,.012,6);
  }
  box(g,ivory,0,0,.184,.147,.013,.011);
  box(g,dark,.035,-.008,.177,.039,.012,.016);
}
function analyzer(g) {
  box(g,steel,0,0,.025,.110,.082,.044);
  box(g,ivory,0,0,.054,.114,.085,.018);
  const head=new THREE.Group();g.add(head);head.position.set(-.027,.017,.065);
  cylinder(head,brass,0,0,.029,.010,.008,.059);box(head,steel,.020,0,.06,.051,.018,.014);
  cylinder(head,lens,.037,0,.049,.006,.007,.017);
  cylinder(g,oxide,.015,-.012,.073,.019,.015,.019,7);
}
function pickup(g) {
  box(g,steel,0,0,.047,.185,.113,.035);box(g,ivory,0,0,.069,.18,.111,.016);
  for(const x of [-.060,.064])for(const s of [-1,1]){
    const wheel=cylinder(g,dark,x,s*.058,.030,.03,.03,.022,18);wheel.rotation.x=Math.PI/2;
    const hub=cylinder(g,steel,x,s*.071,.030,.015,.015,.002,15);hub.rotation.x=Math.PI/2;
  }
  for(const s of [-1,1])box(g,brass,.012,s*.047,.089,.144,.008,.022);
  box(g,steel,-.053,.028,.128,.009,.012,.10);box(g,ivory,-.048,.027,.178,.033,.033,.019);
  box(g,lens,-.029,.027,.178,.008,.017,.012);
}
export function makeStationInstrument(chapter) {
  const group=new THREE.Group();
  [dish,scope,g=>cores(g,false),anemometer,clearance,analyzer,g=>cores(g,true),pickup][(chapter||1)-1]?.(group);
  return group;
}
