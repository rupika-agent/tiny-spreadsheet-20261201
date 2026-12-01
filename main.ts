import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const EP=Date.UTC(1899,11,30),A='#VALUE!',B='#NUM!',C='#N/A';
let S,i,G,Z;
const LV=[['<>','<=','>=','=','<','>'],['&'],['+','-'],['*','/'],['^'],[]];
const e=x=>x.call?x():x;
function id(){const j=i;while(i<S.length&&/[A-Za-z0-9$]/.test(S[i]))i++;return S.slice(j,i);}
function rf(s){const m=/^\$?([A-Z])\$?(\d+)$/i.exec(s);return m?[(m[1].charCodeAt(0)&31)-1,+m[2]]:0;}
function R(){
if(S[i]==='('){i++;const x=D(0);i++;return x;}
if(S[i]==='"'){const m=/^"((?:""|[^"])*)"/.exec(S.slice(i));i+=m[0].length;return m[1].replace(/""/g,'"');}
const m=/^\d+\.?\d*|^\.\d+/.exec(S.slice(i));
if(m){i+=m[0].length;return+m[0];}
const s=id();
if(S[i]==='('){i++;const a=[];if(S[i]!==')')for(;;){a.push(D(0));if(S[i]!==',')break;i++;}i++;const f=F[s.toLowerCase()];return f?()=>f(a):()=>{throw'#NAME?'};}
const r=rf(s);
if(r){if(S[i]===':'){i++;const r2=rf(id())||r,B=[Math.min(r[0],r2[0]),Math.min(r[1],r2[1]),Math.max(r[0],r2[0]),Math.max(r[1],r2[1])];for(let y=B[1];y<=B[3];y++)for(let x=B[0];x<=B[2];x++)Z.push(x+','+y);const f=()=>{throw A};f.box=B;return f;}Z.push(r[0]+','+r[1]);const f=()=>V(r[0],r[1]);f.box=[r[0],r[1],r[0],r[1]];return f;}
const u=s.toUpperCase();
return u==='TRUE'?true:u==='FALSE'?false:()=>{throw'#NAME?'};
}
function D(d){
let x;
if(d===5){const c=S[i];if(c==='-'||c==='+'){i++;const y=D(5);return c==='-'?()=>-n(e(y)):y;}x=R();for(;S[i]==='%';i++){const y=x;x=()=>n(e(y))/100;}}
else x=D(d+1);
for(;;){const o=LV[d].find(y=>S.startsWith(y,i));if(!o)break;i+=o.length;const y=D(d+1),l=x;x=()=>bin(o,l,y);}
return x;
}
function bin(o,l,r){
l=e(l);r=e(r);
if(o==='&')return t(l)+t(r);
const oi=['=','<>','<','>','<=','>='].indexOf(o);
if(oi>=0){const k=c(l,r);return[k===0,k!==0,k<0,k>0,k<=0,k>=0][oi];}
const a=n(l),d=n(r);
if(o==='/'&&d===0)throw'#DIV/0!';
if(o==='^'&&a===0){if(!d)throw B;if(d<0)throw'#DIV/0!';}
const s={'+':a+d,'-':a-d,'*':a*d,'/':a/d,'^':a**d}[o];
if(!isFinite(s))throw B;
return s;
}
function n(v){
if(typeof v!=='string')return typeof v==='boolean'?+v:v||0;
const m=/^([-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?)(%)?$/.exec(v.trim());
if(!m)throw A;
return +m[1]/(m[4]?100:1);
}
function t(v){
return typeof v==='string'?v:v===undefined?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
}
function b(v){
if(typeof v!=='string')return typeof v==='boolean'?v:!!v;
const u=v.toLowerCase();
if(u==='true'||u==='false')return u==='true';
throw A;
}
function rk(v){return typeof v==='number'?0:typeof v==='string'?1:2;}
function c(a,b){
const z=v=>typeof v==='number'?0:typeof v==='string'?'':false;
if(a===undefined)a=z(b);
if(b===undefined)b=z(a);
const ra=rk(a),rb=rk(b);
if(ra!==rb)return ra<rb?-1:1;
if(ra===0)return a<b?-1:a>b?1:0;
if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}
return a===b?0:a?1:-1;
}
function J(a,l,h){if(a.length<l||a.length>h)throw A;}
function SR(s){if(!(s>=61&&s<=2958465))throw B;return s;}
function fi(s){if(!isFinite(s))throw B;return s;}
function H(B,f,s){
for(let r=B[1];r<=B[3];r++)for(let c=B[0];c<=B[2];c++){
try{f(V(c,r));}catch(e){if(!s)throw e;if(s>1)f(null);}
}
}
function g(v){return Math.trunc(n(v));}
function L(v,a,t){
let p=-1;
for(const i in a){
const y=a[i];
if(y==null||typeof y!==typeof v)continue;
const d=c(y,v);
if(!t){if(!d)return+i;continue;}
if(d*t<=0)p=+i;else break;
}
return p;
}
function VR(a){
const v=e(a[0]);
if(v===undefined)throw C;
if(!a[1].box)throw A;
return[v,a[1].box];
}
function SM(m,a){
J(a,1);
let s=0,k=0,mn=Infinity,mx=-Infinity;
const ad=y=>{s+=y;k++;if(y<mn)mn=y;if(y>mx)mx=y;};
for(const x of a){if(x.box)H(x.box,v=>{if(typeof v==='number')ad(v);});else ad(n(e(x)));}
if(m==='average'&&!k)throw'#DIV/0!';
return m==='sum'?fi(s):m==='average'?fi(s/k):!k?0:fi(m==='min'?mn:mx);
}
function LR(a,l){
J(a,1,2);
const s=t(e(a[0])),nn=a.length===2?g(e(a[1])):1;
if(nn<0)throw A;
return l?s.slice(0,nn):s.slice(s.length-nn);
}
function YMD(a,w){
J(a,1,1);
const s=SR(Math.floor(n(e(a[0]))));
const dt=new Date(EP+s*864e5);
return[dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate()][w-1];
}
const F={
__proto__:null,
sum:a=>SM('sum',a),
average:a=>SM('average',a),
min:a=>SM('min',a),
max:a=>SM('max',a),
count(a){J(a,1);let k=0;const f=v=>{if(typeof v==='number'||typeof v==='boolean')k++;else if(typeof v==='string')try{n(v);k++}catch(e){}};for(const x of a){if(x.box)H(x.box,v=>{if(typeof v==='number')k++;},1);else try{f(e(x))}catch(e){}}return k;},
if(a){J(a,2,3);return b(e(a[0]))?e(a[1]):a.length===3?e(a[2]):false;},
vlookup(a){J(a,3,4);const[v,B]=VR(a),ci=g(e(a[2])),ax=a.length===4?b(e(a[3])):true;if(ci<1)throw A;if(ci>B[2]-B[0]+1)throw'#REF!';const o=[];H([B[0],B[1],B[0],B[3]],v=>o.push(v),2);const p=L(v,o,ax?1:0);if(p<0)throw C;return V(B[0]+ci-1,B[1]+p);},
index(a){J(a,2,3);if(!a[0].box)throw A;const B=a[0].box,h=B[3]-B[1]+1,w=B[2]-B[0]+1,x=g(e(a[1])),y=a.length===3?g(e(a[2])):0,s=a.length===2&&h===1&&w>1,r=s?1:x,c=s?x:a.length===3?y:1;if(r<1||c<1)throw A;if(r>h||c>w)throw'#REF!';return V(B[0]+c-1,B[1]+r-1);},
match(a){J(a,2,3);const[v,B]=VR(a),x=a.length===3?g(e(a[2])):1,t=x>0?1:x<0?-1:0;if(B[3]>B[1]&&B[2]>B[0])throw C;const o=[];H(B,v=>o.push(v),2);const p=L(v,o,t);if(p<0)throw C;return p+1;},
concat(a){J(a,1);let s='';for(const x of a){if(x.box)H(x.box,v=>{s+=t(v);});else s+=t(e(x));}return s;},
left:a=>LR(a,1),
right:a=>LR(a,0),
len(a){J(a,1,1);return t(e(a[0])).length;},
date(a){J(a,3,3);const[y,mo,d]=a.map(x=>g(e(x)));if(y<1900||y>9999)throw B;return SR((Date.UTC(y,mo-1,d)-EP)/864e5);},
year:a=>YMD(a,1),
month:a=>YMD(a,2),
day:a=>YMD(a,3)
};
function V(c,r){
const k=c+','+r,q=G[k];
if(!q||!q.f)return q?q.v:undefined;
if(q.y)throw'#CIRC!';
if('m' in q){if(q.b)throw q.m;return q.m;}
try{const v=e(q.a);q.m=v;return v;}
catch(e){q.m=e;q.b=1;throw e;}
}
function ld(tx){
G={};
for(const ln of tx.split('\n')){
if(!ln)continue;
const[ref,ct]=ln.split('\t');
if(ct===undefined)continue;
const c=ref.charCodeAt(0)-65,r=+ref.slice(1),k=c+','+r;
if(ct[0]==='='){S=ct.slice(1).replace(/"(?:""|[^"])*"| /g,m=>m===' '?'':m);i=0;Z=[];const cl={k:ref,c,r,f:1,a:D(0),g:Z};G[k]=cl;}
else G[k]={k:ref,c,r,v:ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct};
}
}
function gb(){
for(const cl of Object.values(G)){
if(!cl.f)continue;
const s=cl.c+','+cl.r,sn={},st=[...cl.g];
while(st.length){const x=st.pop();if(x===s){cl.y=1;break;}if(sn[x])continue;sn[x]=1;for(const y of G[x]?.g||[])st.push(y);}
}
}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of readdirSync(I).sort()){
try{
ld(readFileSync(I+'/'+id+'/workbook.txt','utf8'));
gb();
let o='';
for(const cl of Object.values(G)){
if(!cl.f)continue;
let v;
try{v=V(cl.c,cl.r);}catch(e){o+=cl.k+'\t'+e+'\n';continue;}
o+=cl.k+'\t'+(v===undefined?'0':typeof v==='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v))+'\n';
}
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',o);
}catch(e){}
}
