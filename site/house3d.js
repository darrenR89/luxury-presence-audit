(()=>{var bf=Object.defineProperty;var Tf=(i,e,t)=>e in i?bf(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Xe=(i,e,t)=>Tf(i,typeof e!="symbol"?e+"":e,t);var Ws="170";var Cf=0,lh=1,Rf=2;var Su=1,If=2,Vn=3,Bi=0,on=1,En=2,$n=0,_s=1,ch=2,hh=3,uh=4,Df=5,ts=100,_f=101,Pf=102,Uf=103,Lf=104,Of=200,Ff=201,Bf=202,Nf=203,sl=204,rl=205,kf=206,zf=207,Hf=208,Vf=209,Gf=210,Wf=211,Qf=212,qf=213,Jf=214,al=0,ol=1,ll=2,Ls=3,cl=4,hl=5,ul=6,fl=7,Mu=0,Xf=1,Yf=2,Fi=0,Cc=1,Rc=2,Ic=3,Dc=4,Zf=5,_c=6,Cr=7;var wu=300,Os=301,Fs=302,dl=303,pl=304,Za=306,gi=1e3,An=1001,ml=1002,zt=1003,Kf=1004;var Br=1005;var Nt=1006,wo=1007;var Oi=1008;var vi=1009,Eu=1010,Au=1011,pr=1012,Pc=1013,Gn=1014,dn=1015,Kt=1016,Uc=1017,Lc=1018,Ni=1020,bu=35902,Tu=1021,Cu=1022,Qt=1023,Ru=1024,Iu=1025,pi=1026,ki=1027,ls=1028,Oc=1029,Du=1030,Fc=1031;var Bc=1033,da=33776,pa=33777,ma=33778,ga=33779,gl=35840,vl=35841,xl=35842,yl=35843,Sl=36196,Ml=37492,wl=37496,El=37808,Al=37809,bl=37810,Tl=37811,Cl=37812,Rl=37813,Il=37814,Dl=37815,_l=37816,Pl=37817,Ul=37818,Ll=37819,Ol=37820,Fl=37821,va=36492,Bl=36494,Nl=36495,_u=36283,kl=36284,zl=36285,Hl=36286;var ya=2300,Vl=2301,Eo=2302,fh=2400,dh=2401,ph=2402;var jf=3200,$f=3201;var Pu=0,ed=1,Un="",xn="srgb",Mi="srgb-linear",Ka="linear",Pt="srgb";var ms=7680;var mh=519,td=512,nd=513,id=514,Uu=515,sd=516,rd=517,ad=518,od=519,gh=35044;var Sa="300 es",di=2e3,Ma=2001,zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xa=Math.PI/180,Gl=180/Math.PI;function Qs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function an(i,e,t){return Math.max(e,Math.min(t,i))}function ld(i,e){return(i%e+e)%e}function Ao(i,e,t){return(1-t)*i+t*e}function tr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pt=class i{constructor(e,t,n,s,r,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h)}set(e,t,n,s,r,a,o,l,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],f=n[7],d=n[2],m=n[5],x=n[8],y=s[0],g=s[3],p=s[6],I=s[1],A=s[4],E=s[7],H=s[2],L=s[5],B=s[8];return r[0]=a*y+o*I+l*H,r[3]=a*g+o*A+l*L,r[6]=a*p+o*E+l*B,r[1]=h*y+u*I+f*H,r[4]=h*g+u*A+f*L,r[7]=h*p+u*E+f*B,r[2]=d*y+m*I+x*H,r[5]=d*g+m*A+x*L,r[8]=d*p+m*E+x*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-n*r*u+n*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],f=u*a-o*h,d=o*l-u*r,m=h*r-a*l,x=t*f+n*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=f*y,e[1]=(s*h-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=m*y,e[7]=(n*l-h*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bo.makeScale(e,t)),this}rotate(e){return this.premultiply(bo.makeRotation(-e)),this}translate(e,t){return this.premultiply(bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bo=new pt;function Lu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){let i=wa("canvas");return i.style.display="block",i}var vh={};function lr(i){i in vh||(vh[i]=!0,console.warn(i))}function hd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ud(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function fd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ct={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Pt&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Pt&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Un?Ka:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xh=[.64,.33,.3,.6,.15,.06],yh=[.2126,.7152,.0722],Sh=[.3127,.329],Mh=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[Mi]:{primaries:xh,whitePoint:Sh,transfer:Ka,toXYZ:Mh,fromXYZ:wh,luminanceCoefficients:yh,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:xh,whitePoint:Sh,transfer:Pt,toXYZ:Mh,fromXYZ:wh,luminanceCoefficients:yh,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}});var gs,Wl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gs===void 0&&(gs=wa("canvas")),gs.width=e.width,gs.height=e.height;let n=gs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dd=0,Ea=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(To(s[a].image)):r.push(To(s[a]))}else r=To(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function To(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pd=0,bn=class i extends zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=Nt,a=Oi,o=Qt,l=vi,h=i.DEFAULT_ANISOTROPY,u=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Qs(),this.name="",this.source=new Ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=wu;bn.DEFAULT_ANISOTROPY=1;var Ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],u=l[4],f=l[8],d=l[1],m=l[5],x=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(h+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(h+1)/2,E=(m+1)/2,H=(p+1)/2,L=(u+d)/4,B=(f+y)/4,z=(x+g)/4;return A>E&&A>H?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=L/n,r=B/n):E>H?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=L/s,r=z/s):H<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(H),n=B/r,s=z/r),this.set(n,s,r,t),this}let I=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(I)<.001&&(I=1),this.x=(g-x)/I,this.y=(f-y)/I,this.z=(d-u)/I,this.w=Math.acos((h+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends zi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ea(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends Ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Aa=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],h=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],m=r[a+1],x=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=x,e[t+3]=y;return}if(f!==y||l!==d||h!==m||u!==x){let g=1-o,p=l*d+h*m+u*x+f*y,I=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let H=Math.sqrt(A),L=Math.atan2(H,p*I);g=Math.sin(g*L)/H,o=Math.sin(o*L)/H}let E=o*I;if(l=l*g+d*E,h=h*g+m*E,u=u*g+x*E,f=f*g+y*E,g===1-o){let H=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=H,h*=H,u*=H,f*=H}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a],d=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+u*f+l*m-h*d,e[t+1]=l*x+u*d+h*f-o*m,e[t+2]=h*x+u*m+o*d-l*f,e[t+3]=u*x-o*f-l*d-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*u*f+h*m*x,this._y=h*m*f-d*u*x,this._z=h*u*x+d*m*f,this._w=h*u*f-d*m*x;break;case"YXZ":this._x=d*u*f+h*m*x,this._y=h*m*f-d*u*x,this._z=h*u*x-d*m*f,this._w=h*u*f+d*m*x;break;case"ZXY":this._x=d*u*f-h*m*x,this._y=h*m*f+d*u*x,this._z=h*u*x+d*m*f,this._w=h*u*f-d*m*x;break;case"ZYX":this._x=d*u*f-h*m*x,this._y=h*m*f+d*u*x,this._z=h*u*x-d*m*f,this._w=h*u*f+d*m*x;break;case"YZX":this._x=d*u*f+h*m*x,this._y=h*m*f+d*u*x,this._z=h*u*x-d*m*f,this._w=h*u*f-d*m*x;break;case"XZY":this._x=d*u*f-h*m*x,this._y=h*m*f-d*u*x,this._z=h*u*x+d*m*f,this._w=h*u*f+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,u=t._w;return this._x=n*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-s*o,this._w=a*u-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,o),f=Math.sin((1-t)*u)/h,d=Math.sin(t*u)/h;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*h+a*f-o*u,this.y=n+l*u+o*h-r*f,this.z=s+l*f+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Co.copy(this).projectOnVector(e),this.sub(Co)}reflect(e){return this.sub(Co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Co=new U,Eh=new Wn,ei=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nr),kr.subVectors(this.max,nr),vs.subVectors(e.a,nr),xs.subVectors(e.b,nr),ys.subVectors(e.c,nr),Ri.subVectors(xs,vs),Ii.subVectors(ys,xs),Xi.subVectors(vs,ys);let t=[0,-Ri.z,Ri.y,0,-Ii.z,Ii.y,0,-Xi.z,Xi.y,Ri.z,0,-Ri.x,Ii.z,0,-Ii.x,Xi.z,0,-Xi.x,-Ri.y,Ri.x,0,-Ii.y,Ii.x,0,-Xi.y,Xi.x,0];return!Ro(t,vs,xs,ys,kr)||(t=[1,0,0,0,1,0,0,0,1],!Ro(t,vs,xs,ys,kr))?!1:(zr.crossVectors(Ri,Ii),t=[zr.x,zr.y,zr.z],Ro(t,vs,xs,ys,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ri=[new U,new U,new U,new U,new U,new U,new U,new U],kn=new U,Nr=new ei,vs=new U,xs=new U,ys=new U,Ri=new U,Ii=new U,Xi=new U,nr=new U,kr=new U,zr=new U,Yi=new U;function Ro(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yi.fromArray(i,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=e.dot(Yi),h=t.dot(Yi),u=n.dot(Yi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var md=new ei,ir=new U,Io=new U,Hi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):md.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(Io)),this.expandByPoint(ir.copy(e.center).sub(Io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new U,Do=new U,Hr=new U,Di=new U,_o=new U,Vr=new U,Po=new U,ba=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Do.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(Do);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Hr),o=Di.dot(this.direction),l=-Di.dot(Hr),h=Di.lengthSq(),u=Math.abs(1-a*a),f,d,m,x;if(u>0)if(f=a*l-o,d=a*o-l,x=r*u,f>=0)if(d>=-x)if(d<=x){let y=1/u;f*=y,d*=y,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+h}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+h;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+h;else d<=-x?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+h):d<=x?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+h):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+h);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Do).addScaledVector(Hr,d),m}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){_o.subVectors(t,e),Vr.subVectors(n,e),Po.crossVectors(_o,Vr);let a=this.direction.dot(Po),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,e);let l=o*this.direction.dot(Vr.crossVectors(Di,Vr));if(l<0)return null;let h=o*this.direction.dot(_o.cross(Di));if(h<0||l+h>a)return null;let u=-o*Di.dot(Po);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class i{constructor(e,t,n,s,r,a,o,l,h,u,f,d,m,x,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h,u,f,d,m,x,y,g)}set(e,t,n,s,r,a,o,l,h,u,f,d,m,x,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=u,p[10]=f,p[14]=d,p[3]=m,p[7]=x,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,m=a*f,x=o*u,y=o*f;t[0]=l*u,t[4]=-l*f,t[8]=h,t[1]=m+x*h,t[5]=d-y*h,t[9]=-o*l,t[2]=y-d*h,t[6]=x+m*h,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,m=l*f,x=h*u,y=h*f;t[0]=d+y*o,t[4]=x*o-m,t[8]=a*h,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=m*o-x,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,m=l*f,x=h*u,y=h*f;t[0]=d-y*o,t[4]=-a*f,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,m=a*f,x=o*u,y=o*f;t[0]=l*u,t[4]=x*h-m,t[8]=d*h+y,t[1]=l*f,t[5]=y*h+d,t[9]=m*h-x,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,m=a*h,x=o*l,y=o*h;t[0]=l*u,t[4]=y-d*f,t[8]=x*f+m,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=m*f+x,t[10]=d-y*f}else if(e.order==="XZY"){let d=a*l,m=a*h,x=o*l,y=o*h;t[0]=l*u,t[4]=-f,t[8]=h*u,t[1]=d*f+y,t[5]=a*u,t[9]=m*f-x,t[2]=x*f-m,t[6]=o*u,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gd,e,vd)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),_i.crossVectors(n,Cn),_i.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),_i.crossVectors(n,Cn)),_i.normalize(),Gr.crossVectors(Cn,_i),s[0]=_i.x,s[4]=Gr.x,s[8]=Cn.x,s[1]=_i.y,s[5]=Gr.y,s[9]=Cn.y,s[2]=_i.z,s[6]=Gr.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],f=n[5],d=n[9],m=n[13],x=n[2],y=n[6],g=n[10],p=n[14],I=n[3],A=n[7],E=n[11],H=n[15],L=s[0],B=s[4],z=s[8],C=s[12],T=s[1],F=s[5],K=s[9],X=s[13],te=s[2],he=s[6],ne=s[10],ve=s[14],ie=s[3],be=s[7],Y=s[11],Oe=s[15];return r[0]=a*L+o*T+l*te+h*ie,r[4]=a*B+o*F+l*he+h*be,r[8]=a*z+o*K+l*ne+h*Y,r[12]=a*C+o*X+l*ve+h*Oe,r[1]=u*L+f*T+d*te+m*ie,r[5]=u*B+f*F+d*he+m*be,r[9]=u*z+f*K+d*ne+m*Y,r[13]=u*C+f*X+d*ve+m*Oe,r[2]=x*L+y*T+g*te+p*ie,r[6]=x*B+y*F+g*he+p*be,r[10]=x*z+y*K+g*ne+p*Y,r[14]=x*C+y*X+g*ve+p*Oe,r[3]=I*L+A*T+E*te+H*ie,r[7]=I*B+A*F+E*he+H*be,r[11]=I*z+A*K+E*ne+H*Y,r[15]=I*C+A*X+E*ve+H*Oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],f=e[6],d=e[10],m=e[14],x=e[3],y=e[7],g=e[11],p=e[15];return x*(+r*l*f-s*h*f-r*o*d+n*h*d+s*o*m-n*l*m)+y*(+t*l*m-t*h*d+r*a*d-s*a*m+s*h*u-r*l*u)+g*(+t*h*f-t*o*m-r*a*f+n*a*m+r*o*u-n*h*u)+p*(-s*o*u-t*l*f+t*o*d+s*a*f-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],f=e[9],d=e[10],m=e[11],x=e[12],y=e[13],g=e[14],p=e[15],I=f*g*h-y*d*h+y*l*m-o*g*m-f*l*p+o*d*p,A=x*d*h-u*g*h-x*l*m+a*g*m+u*l*p-a*d*p,E=u*y*h-x*f*h+x*o*m-a*y*m-u*o*p+a*f*p,H=x*f*l-u*y*l-x*o*d+a*y*d+u*o*g-a*f*g,L=t*I+n*A+s*E+r*H;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return e[0]=I*B,e[1]=(y*d*r-f*g*r-y*s*m+n*g*m+f*s*p-n*d*p)*B,e[2]=(o*g*r-y*l*r+y*s*h-n*g*h-o*s*p+n*l*p)*B,e[3]=(f*l*r-o*d*r-f*s*h+n*d*h+o*s*m-n*l*m)*B,e[4]=A*B,e[5]=(u*g*r-x*d*r+x*s*m-t*g*m-u*s*p+t*d*p)*B,e[6]=(x*l*r-a*g*r-x*s*h+t*g*h+a*s*p-t*l*p)*B,e[7]=(a*d*r-u*l*r+u*s*h-t*d*h-a*s*m+t*l*m)*B,e[8]=E*B,e[9]=(x*f*r-u*y*r-x*n*m+t*y*m+u*n*p-t*f*p)*B,e[10]=(a*y*r-x*o*r+x*n*h-t*y*h-a*n*p+t*o*p)*B,e[11]=(u*o*r-a*f*r-u*n*h+t*f*h+a*n*m-t*o*m)*B,e[12]=H*B,e[13]=(u*y*s-x*f*s+x*n*d-t*y*d-u*n*g+t*f*g)*B,e[14]=(x*o*s-a*y*s-x*n*l+t*y*l+a*n*g-t*o*g)*B,e[15]=(a*f*s-u*o*s+u*n*l-t*f*l-a*n*d+t*o*d)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+n,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,u=a+a,f=o+o,d=r*h,m=r*u,x=r*f,y=a*u,g=a*f,p=o*f,I=l*h,A=l*u,E=l*f,H=n.x,L=n.y,B=n.z;return s[0]=(1-(y+p))*H,s[1]=(m+E)*H,s[2]=(x-A)*H,s[3]=0,s[4]=(m-E)*L,s[5]=(1-(d+p))*L,s[6]=(g+I)*L,s[7]=0,s[8]=(x+A)*B,s[9]=(g-I)*B,s[10]=(1-(d+y))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),a=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],zn.copy(this);let h=1/r,u=1/a,f=1/o;return zn.elements[0]*=h,zn.elements[1]*=h,zn.elements[2]*=h,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,t.setFromRotationMatrix(zn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=di){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(o===di)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ma)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=di){let l=this.elements,h=1/(t-e),u=1/(n-s),f=1/(a-r),d=(t+e)*h,m=(n+s)*u,x,y;if(o===di)x=(a+r)*f,y=-2*f;else if(o===Ma)x=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new U,zn=new ct,gd=new U(0,0,0),vd=new U(1,1,1),_i=new U,Gr=new U,Cn=new U,Ah=new ct,bh=new Wn,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bh.setFromEuler(this),this.setFromQuaternion(bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xd=0,Th=new U,Ms=new Wn,oi=new ct,Wr=new U,sr=new U,yd=new U,Sd=new Wn,Ch=new U(1,0,0),Rh=new U(0,1,0),Ih=new U(0,0,1),Dh={type:"added"},Md={type:"removed"},ws={type:"childadded",child:null},Uo={type:"childremoved",child:null},pn=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new In,n=new Wn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new pt}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Rh,e)}rotateZ(e){return this.rotateOnAxis(Ih,e)}translateOnAxis(e,t){return Th.copy(e).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Rh,e)}translateZ(e){return this.translateOnAxis(Ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(sr,Wr,this.up):oi.lookAt(Wr,sr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(oi),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),ws.child=e,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Md),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};pn.DEFAULT_UP=new U(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new U,li=new U,Lo=new U,ci=new U,Es=new U,As=new U,_h=new U,Oo=new U,Fo=new U,Bo=new U,No=new Ut,ko=new Ut,zo=new Ut,Li=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),li.subVectors(n,t),Lo.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(li),l=Hn.dot(Lo),h=li.dot(li),u=li.dot(Lo),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(h*l-o*u)*d,x=(a*u-o*l)*d;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return No.setScalar(0),ko.setScalar(0),zo.setScalar(0),No.fromBufferAttribute(e,t),ko.fromBufferAttribute(e,n),zo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(No,r.x),a.addScaledVector(ko,r.y),a.addScaledVector(zo,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),li.subVectors(e,t),Hn.cross(li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Hn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,n),As.subVectors(r,n),Oo.subVectors(e,n);let l=Es.dot(Oo),h=As.dot(Oo);if(l<=0&&h<=0)return t.copy(n);Fo.subVectors(e,s);let u=Es.dot(Fo),f=As.dot(Fo);if(u>=0&&f<=u)return t.copy(s);let d=l*f-u*h;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Es,a);Bo.subVectors(e,r);let m=Es.dot(Bo),x=As.dot(Bo);if(x>=0&&m<=x)return t.copy(r);let y=m*h-l*x;if(y<=0&&h>=0&&x<=0)return o=h/(h-x),t.copy(n).addScaledVector(As,o);let g=u*x-m*f;if(g<=0&&f-u>=0&&m-x>=0)return _h.subVectors(r,s),o=(f-u)/(f-u+(m-x)),t.copy(s).addScaledVector(_h,o);let p=1/(g+y+d);return a=y*p,o=d*p,t.copy(n).addScaledVector(Es,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Ho(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=ld(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ho(a,r,e+1/3),this.g=Ho(a,r,e),this.b=Ho(a,r,e-1/3)}return Ct.toWorkingColorSpace(this,s),this}setStyle(e,t=xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let n=Ou[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return Ct.fromWorkingColorSpace(un.copy(this),e),Math.round(an(un.r*255,0,255))*65536+Math.round(an(un.g*255,0,255))*256+Math.round(an(un.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=xn){Ct.fromWorkingColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Qr);let n=Ao(Pi.h,Qr.h,t),s=Ao(Pi.s,Qr.s,t),r=Ao(Pi.l,Qr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new $e;$e.NAMES=Ou;var wd=0,Vi=class extends zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Qs(),this.name="",this.blending=_s,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=rl,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sl&&(n.blendSrc=this.blendSrc),this.blendDst!==rl&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xi=class extends Vi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fi=Ed();function Ed(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;for(;!(h&8388608);)h<<=1,u-=8388608;h&=-8388609,u+=947912704,r[l]=h|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ad(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=an(i,-65504,65504),fi.floatView[0]=i;let e=fi.uint32View[0],t=e>>23&511;return fi.baseTable[t]+((e&8388607)>>fi.shiftTable[t])}function bd(i){let e=i>>10;return fi.uint32View[0]=fi.mantissaTable[fi.offsetTable[e]+(i&1023)]+fi.exponentTable[e],fi.floatView[0]}var Nc={toHalfFloat:Ad,fromHalfFloat:bd},$t=new U,qr=new Re,yn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gh&&(e.usage=this.usage),e}};var Ca=class extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ra=class extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Td=0,Pn=new ct,Vo=new pn,bs=new U,Rn=new ei,rr=new ei,rn=new U,Vt=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lu(e)?Ra:Ca)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Rn.min,rr.min),Rn.expandByPoint(rn),rn.addVectors(Rn.max,rr.max),Rn.expandByPoint(rn)):(Rn.expandByPoint(rr.min),Rn.expandByPoint(rr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)rn.fromBufferAttribute(o,h),l&&(bs.fromBufferAttribute(e,h),rn.add(bs)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new U,l[z]=new U;let h=new U,u=new U,f=new U,d=new Re,m=new Re,x=new Re,y=new U,g=new U;function p(z,C,T){h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,T),d.fromBufferAttribute(r,z),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,T),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(F),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(F),o[z].add(y),o[C].add(y),o[T].add(y),l[z].add(g),l[C].add(g),l[T].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let z=0,C=I.length;z<C;++z){let T=I[z],F=T.start,K=T.count;for(let X=F,te=F+K;X<te;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let A=new U,E=new U,H=new U,L=new U;function B(z){H.fromBufferAttribute(s,z),L.copy(H);let C=o[z];A.copy(C),A.sub(H.multiplyScalar(H.dot(C))).normalize(),E.crossVectors(L,C);let F=E.dot(l[z])<0?-1:1;a.setXYZW(z,A.x,A.y,A.z,F)}for(let z=0,C=I.length;z<C;++z){let T=I[z],F=T.start,K=T.count;for(let X=F,te=F+K;X<te;X+=3)B(e.getX(X+0)),B(e.getX(X+1)),B(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,h=new U,u=new U,f=new U;if(e)for(let d=0,m=e.count;d<m;d+=3){let x=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,g),o.add(u),l.add(u),h.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,l){let h=o.array,u=o.itemSize,f=o.normalized,d=new h.constructor(l.length*u),m=0,x=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*u;for(let p=0;p<u;p++)d[x++]=h[m++]}return new yn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let d=h[u],m=e(d,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,d=h.length;f<d;f++){let m=h[f];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ph=new ct,Zi=new ba,Jr=new Hi,Uh=new U,Xr=new U,Yr=new U,Zr=new U,Go=new U,Kr=new U,Lh=new U,jr=new U,At=class extends pn{constructor(e=new Vt,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Kr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=o[l],f=r[l];u!==0&&(Go.fromBufferAttribute(f,e),a?Kr.addScaledVector(Go,u):Kr.addScaledVector(Go.sub(t),u))}t.add(Kr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(Jr.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Jr,Uh)===null||Zi.origin.distanceToSquared(Uh)>(e.far-e.near)**2))&&(Ph.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Ph),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let g=d[x],p=a[g.materialIndex],I=Math.max(g.start,m.start),A=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let E=I,H=A;E<H;E+=3){let L=o.getX(E),B=o.getX(E+1),z=o.getX(E+2);s=$r(this,p,e,n,h,u,f,L,B,z),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let g=x,p=y;g<p;g+=3){let I=o.getX(g),A=o.getX(g+1),E=o.getX(g+2);s=$r(this,a,e,n,h,u,f,I,A,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let g=d[x],p=a[g.materialIndex],I=Math.max(g.start,m.start),A=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let E=I,H=A;E<H;E+=3){let L=E,B=E+1,z=E+2;s=$r(this,p,e,n,h,u,f,L,B,z),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=x,p=y;g<p;g+=3){let I=g,A=g+1,E=g+2;s=$r(this,a,e,n,h,u,f,I,A,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Cd(i,e,t,n,s,r,a,o){let l;if(e.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Bi,o),l===null)return null;jr.copy(o),jr.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(jr);return h<t.near||h>t.far?null:{distance:h,point:jr.clone(),object:i}}function $r(i,e,t,n,s,r,a,o,l,h){i.getVertexPosition(o,Xr),i.getVertexPosition(l,Yr),i.getVertexPosition(h,Zr);let u=Cd(i,e,t,n,Xr,Yr,Zr,Lh);if(u){let f=new U;Li.getBarycoord(Lh,Xr,Yr,Zr,f),s&&(u.uv=Li.getInterpolatedAttribute(s,o,l,h,f,new Re)),r&&(u.uv1=Li.getInterpolatedAttribute(r,o,l,h,f,new Re)),a&&(u.normal=Li.getInterpolatedAttribute(a,o,l,h,f,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new U,materialIndex:0};Li.getNormal(Xr,Yr,Zr,d.normal),u.face=d,u.barycoord=f}return u}var Qn=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],f=[],d=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2));function x(y,g,p,I,A,E,H,L,B,z,C){let T=E/B,F=H/z,K=E/2,X=H/2,te=L/2,he=B+1,ne=z+1,ve=0,ie=0,be=new U;for(let Y=0;Y<ne;Y++){let Oe=Y*F-X;for(let Ze=0;Ze<he;Ze++){let xt=Ze*T-K;be[y]=xt*I,be[g]=Oe*A,be[p]=te,h.push(be.x,be.y,be.z),be[y]=0,be[g]=0,be[p]=L>0?1:-1,u.push(be.x,be.y,be.z),f.push(Ze/B),f.push(1-Y/z),ve+=1}}for(let Y=0;Y<z;Y++)for(let Oe=0;Oe<B;Oe++){let Ze=d+Oe+he*Y,xt=d+Oe+he*(Y+1),re=d+(Oe+1)+he*(Y+1),ge=d+(Oe+1)+he*Y;l.push(Ze,xt,ge),l.push(xt,re,ge),ie+=6}o.addGroup(m,ie,C),m+=ie,d+=ve}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Rd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var Rr={clone:Bs,merge:vn},Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends Vi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=Rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ia=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new U,Oh=new Re,Fh=new Re,fn=class extends Ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,Fh),t.subVectors(Fh,Oh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ts=-90,Cs=1,Jl=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ts,Cs,e,t);s.layers=this.layers,this.add(s);let r=new fn(Ts,Cs,e,t);r.layers=this.layers,this.add(r);let a=new fn(Ts,Cs,e,t);a.layers=this.layers,this.add(a);let o=new fn(Ts,Cs,e,t);o.layers=this.layers,this.add(o);let l=new fn(Ts,Cs,e,t);l.layers=this.layers,this.add(l);let h=new fn(Ts,Cs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Da=class extends bn{constructor(e,t,n,s,r,a,o,l,h,u){e=e!==void 0?e:[],t=t!==void 0?t:Os,super(e,t,n,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xl=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:$n});r.uniforms.tEquirect.value=t;let a=new At(s,r),o=t.minFilter;return t.minFilter===Oi&&(t.minFilter=Nt),new Jl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Wo=new U,_d=new U,Pd=new pt,ui=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wo.subVectors(n,t).cross(_d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pd.getNormalMatrix(e),s=this.coplanarPoint(Wo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Hi,ea=new U,mr=class{constructor(e=new ui,t=new ui,n=new ui,s=new ui,r=new ui,a=new ui){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],x=s[9],y=s[10],g=s[11],p=s[12],I=s[13],A=s[14],E=s[15];if(n[0].setComponents(l-r,d-h,g-m,E-p).normalize(),n[1].setComponents(l+r,d+h,g+m,E+p).normalize(),n[2].setComponents(l+a,d+u,g+x,E+I).normalize(),n[3].setComponents(l-a,d-u,g-x,E-I).normalize(),n[4].setComponents(l-o,d-f,g-y,E-A).normalize(),t===di)n[5].setComponents(l+o,d+f,g+y,E+A).normalize();else if(t===Ma)n[5].setComponents(o,f,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ud(i){let e=new WeakMap;function t(o,l){let h=o.array,u=o.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),o.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,o),f.length===0)i.bufferSubData(h,0,u);else{f.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<f.length;m++){let x=f[d],y=f[m];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,f[d]=y)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){let y=f[m];i.bufferSubData(h,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var ti=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,u=l+1,f=e/o,d=t/l,m=[],x=[],y=[],g=[];for(let p=0;p<u;p++){let I=p*d-a;for(let A=0;A<h;A++){let E=A*f-r;x.push(E,-I,0),y.push(0,0,1),g.push(A/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let I=0;I<o;I++){let A=I+h*p,E=I+h*(p+1),H=I+1+h*(p+1),L=I+1+h*p;m.push(A,E,L),m.push(E,H,L)}this.setIndex(m),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,Fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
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
#endif`,Gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,Xd=`#ifdef USE_BUMPMAP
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rp=`vec3 transformedNormal = objectNormal;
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
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,Pp=`struct PhysicalMaterial {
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
}`,Up=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gp=`#if defined( USE_POINTS_UV )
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
#endif`,Wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n0=`#ifdef USE_NORMALMAP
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
#endif`,i0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,H0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,q0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,em=`#define NORMAL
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
}`,tm=`#define PHONG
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
}`,nm=`#define PHONG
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
}`,im=`#define STANDARD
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
}`,sm=`#define STANDARD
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
}`,rm=`#define TOON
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
}`,am=`#define TOON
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
}`,om=`uniform float size;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,um=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Ld,alphahash_pars_fragment:Od,alphamap_fragment:Fd,alphamap_pars_fragment:Bd,alphatest_fragment:Nd,alphatest_pars_fragment:kd,aomap_fragment:zd,aomap_pars_fragment:Hd,batching_pars_vertex:Vd,batching_vertex:Gd,begin_vertex:Wd,beginnormal_vertex:Qd,bsdfs:qd,iridescence_fragment:Jd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:Yd,clipping_planes_pars_fragment:Zd,clipping_planes_pars_vertex:Kd,clipping_planes_vertex:jd,color_fragment:$d,color_pars_fragment:ep,color_pars_vertex:tp,color_vertex:np,common:ip,cube_uv_reflection_fragment:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:ap,displacementmap_vertex:op,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:fp,envmap_common_pars_fragment:dp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Tp,envmap_vertex:gp,fog_vertex:vp,fog_pars_vertex:xp,fog_fragment:yp,fog_pars_fragment:Sp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:wp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:Ap,lights_pars_begin:bp,lights_toon_fragment:Cp,lights_toon_pars_fragment:Rp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Dp,lights_physical_fragment:_p,lights_physical_pars_fragment:Pp,lights_fragment_begin:Up,lights_fragment_maps:Lp,lights_fragment_end:Op,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:kp,map_fragment:zp,map_pars_fragment:Hp,map_particle_fragment:Vp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Wp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:qp,morphcolor_vertex:Jp,morphnormal_vertex:Xp,morphtarget_pars_vertex:Yp,morphtarget_vertex:Zp,normal_fragment_begin:Kp,normal_fragment_maps:jp,normal_pars_fragment:$p,normal_pars_vertex:e0,normal_vertex:t0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:a0,opaque_fragment:o0,packing:l0,premultiplied_alpha_fragment:c0,project_vertex:h0,dithering_fragment:u0,dithering_pars_fragment:f0,roughnessmap_fragment:d0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:v0,shadowmask_pars_fragment:x0,skinbase_vertex:y0,skinning_pars_vertex:S0,skinning_vertex:M0,skinnormal_vertex:w0,specularmap_fragment:E0,specularmap_pars_fragment:A0,tonemapping_fragment:b0,tonemapping_pars_fragment:T0,transmission_fragment:C0,transmission_pars_fragment:R0,uv_pars_fragment:I0,uv_pars_vertex:D0,uv_vertex:_0,worldpos_vertex:P0,background_vert:U0,background_frag:L0,backgroundCube_vert:O0,backgroundCube_frag:F0,cube_vert:B0,cube_frag:N0,depth_vert:k0,depth_frag:z0,distanceRGBA_vert:H0,distanceRGBA_frag:V0,equirect_vert:G0,equirect_frag:W0,linedashed_vert:Q0,linedashed_frag:q0,meshbasic_vert:J0,meshbasic_frag:X0,meshlambert_vert:Y0,meshlambert_frag:Z0,meshmatcap_vert:K0,meshmatcap_frag:j0,meshnormal_vert:$0,meshnormal_frag:em,meshphong_vert:tm,meshphong_frag:nm,meshphysical_vert:im,meshphysical_frag:sm,meshtoon_vert:rm,meshtoon_frag:am,points_vert:om,points_frag:lm,shadow_vert:cm,shadow_frag:hm,sprite_vert:um,sprite_frag:fm},_e={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},jn={basic:{uniforms:vn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:vn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new $e(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:vn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:vn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:vn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new $e(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:vn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:vn([_e.points,_e.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:vn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:vn([_e.common,_e.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:vn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:vn([_e.sprite,_e.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:vn([_e.common,_e.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:vn([_e.lights,_e.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};jn.physical={uniforms:vn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var ta={r:0,b:0,g:0},ji=new In,dm=new ct;function pm(i,e,t,n,s,r,a){let o=new $e(0),l=r===!0?0:1,h,u,f=null,d=0,m=null;function x(I){let A=I.isScene===!0?I.background:null;return A&&A.isTexture&&(A=(I.backgroundBlurriness>0?t:e).get(A)),A}function y(I){let A=!1,E=x(I);E===null?p(o,l):E&&E.isColor&&(p(E,1),A=!0);let H=i.xr.getEnvironmentBlendMode();H==="additive"?n.buffers.color.setClear(0,0,0,1,a):H==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(I,A){let E=x(A);E&&(E.isCubeTexture||E.mapping===Za)?(u===void 0&&(u=new At(new Qn(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Bs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(H,L,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ji.copy(A.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(dm.makeRotationFromEuler(ji)),u.material.toneMapped=Ct.getTransfer(E.colorSpace)!==Pt,(f!==E||d!==E.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=E,d=E.version,m=i.toneMapping),u.layers.enableAll(),I.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new At(new ti(2,2),new Ft({name:"BackgroundMaterial",uniforms:Bs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=Ct.getTransfer(E.colorSpace)!==Pt,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,d=E.version,m=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function p(I,A){I.getRGB(ta,Fu(i)),n.buffers.color.setClear(ta.r,ta.g,ta.b,A,a)}return{getClearColor:function(){return o},setClearColor:function(I,A=1){o.set(I),l=A,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,p(o,l)},render:y,addToRenderList:g}}function mm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(T,F,K,X,te){let he=!1,ne=f(X,K,F);r!==ne&&(r=ne,h(r.object)),he=m(T,X,K,te),he&&x(T,X,K,te),te!==null&&e.update(te,i.ELEMENT_ARRAY_BUFFER),(he||a)&&(a=!1,E(T,F,K,X),te!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function l(){return i.createVertexArray()}function h(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function f(T,F,K){let X=K.wireframe===!0,te=n[T.id];te===void 0&&(te={},n[T.id]=te);let he=te[F.id];he===void 0&&(he={},te[F.id]=he);let ne=he[X];return ne===void 0&&(ne=d(l()),he[X]=ne),ne}function d(T){let F=[],K=[],X=[];for(let te=0;te<t;te++)F[te]=0,K[te]=0,X[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:K,attributeDivisors:X,object:T,attributes:{},index:null}}function m(T,F,K,X){let te=r.attributes,he=F.attributes,ne=0,ve=K.getAttributes();for(let ie in ve)if(ve[ie].location>=0){let Y=te[ie],Oe=he[ie];if(Oe===void 0&&(ie==="instanceMatrix"&&T.instanceMatrix&&(Oe=T.instanceMatrix),ie==="instanceColor"&&T.instanceColor&&(Oe=T.instanceColor)),Y===void 0||Y.attribute!==Oe||Oe&&Y.data!==Oe.data)return!0;ne++}return r.attributesNum!==ne||r.index!==X}function x(T,F,K,X){let te={},he=F.attributes,ne=0,ve=K.getAttributes();for(let ie in ve)if(ve[ie].location>=0){let Y=he[ie];Y===void 0&&(ie==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),ie==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor));let Oe={};Oe.attribute=Y,Y&&Y.data&&(Oe.data=Y.data),te[ie]=Oe,ne++}r.attributes=te,r.attributesNum=ne,r.index=X}function y(){let T=r.newAttributes;for(let F=0,K=T.length;F<K;F++)T[F]=0}function g(T){p(T,0)}function p(T,F){let K=r.newAttributes,X=r.enabledAttributes,te=r.attributeDivisors;K[T]=1,X[T]===0&&(i.enableVertexAttribArray(T),X[T]=1),te[T]!==F&&(i.vertexAttribDivisor(T,F),te[T]=F)}function I(){let T=r.newAttributes,F=r.enabledAttributes;for(let K=0,X=F.length;K<X;K++)F[K]!==T[K]&&(i.disableVertexAttribArray(K),F[K]=0)}function A(T,F,K,X,te,he,ne){ne===!0?i.vertexAttribIPointer(T,F,K,te,he):i.vertexAttribPointer(T,F,K,X,te,he)}function E(T,F,K,X){y();let te=X.attributes,he=K.getAttributes(),ne=F.defaultAttributeValues;for(let ve in he){let ie=he[ve];if(ie.location>=0){let be=te[ve];if(be===void 0&&(ve==="instanceMatrix"&&T.instanceMatrix&&(be=T.instanceMatrix),ve==="instanceColor"&&T.instanceColor&&(be=T.instanceColor)),be!==void 0){let Y=be.normalized,Oe=be.itemSize,Ze=e.get(be);if(Ze===void 0)continue;let xt=Ze.buffer,re=Ze.type,ge=Ze.bytesPerElement,Ee=re===i.INT||re===i.UNSIGNED_INT||be.gpuType===Pc;if(be.isInterleavedBufferAttribute){let Me=be.data,Ge=Me.stride,je=be.offset;if(Me.isInstancedInterleavedBuffer){for(let at=0;at<ie.locationSize;at++)p(ie.location+at,Me.meshPerAttribute);T.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let at=0;at<ie.locationSize;at++)g(ie.location+at);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let at=0;at<ie.locationSize;at++)A(ie.location+at,Oe/ie.locationSize,re,Y,Ge*ge,(je+Oe/ie.locationSize*at)*ge,Ee)}else{if(be.isInstancedBufferAttribute){for(let Me=0;Me<ie.locationSize;Me++)p(ie.location+Me,be.meshPerAttribute);T.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Me=0;Me<ie.locationSize;Me++)g(ie.location+Me);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Me=0;Me<ie.locationSize;Me++)A(ie.location+Me,Oe/ie.locationSize,re,Y,Oe*ge,Oe/ie.locationSize*Me*ge,Ee)}}else if(ne!==void 0){let Y=ne[ve];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(ie.location,Y);break;case 3:i.vertexAttrib3fv(ie.location,Y);break;case 4:i.vertexAttrib4fv(ie.location,Y);break;default:i.vertexAttrib1fv(ie.location,Y)}}}}I()}function H(){z();for(let T in n){let F=n[T];for(let K in F){let X=F[K];for(let te in X)u(X[te].object),delete X[te];delete F[K]}delete n[T]}}function L(T){if(n[T.id]===void 0)return;let F=n[T.id];for(let K in F){let X=F[K];for(let te in X)u(X[te].object),delete X[te];delete F[K]}delete n[T.id]}function B(T){for(let F in n){let K=n[F];if(K[T.id]===void 0)continue;let X=K[T.id];for(let te in X)u(X[te].object),delete X[te];delete K[T.id]}}function z(){C(),a=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:C,dispose:H,releaseStatesOfGeometry:L,releaseStatesOfProgram:B,initAttributes:y,enableAttribute:g,disableUnusedAttributes:I}}function gm(i,e,t){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function a(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),t.update(u,n,f))}function o(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];t.update(m,n,1)}function l(h,u,f,d){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<h.length;x++)a(h[x],u[x],d[x]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,u,0,d,0,f);let x=0;for(let y=0;y<f;y++)x+=u[y]*d[y];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function vm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let B=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(B){return!(B!==Qt&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(B){let z=B===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==vi&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==dn&&!z)}function l(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=x>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:I,maxVaryings:A,maxFragmentUniforms:E,vertexTextures:H,maxSamples:L}}function xm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ui,o=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):h();else{let I=r?0:n,A=I*4,E=p.clippingState||null;l.value=E,E=u(x,d,A,m);for(let H=0;H!==A;++H)E[H]=t[H];p.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=I}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,m,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let p=m+y*4,I=d.matrixWorldInverse;o.getNormalMatrix(I),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,E=m;A!==y;++A,E+=4)a.copy(f[A]).applyMatrix4(I,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function ym(i){let e=new WeakMap;function t(a,o){return o===dl?a.mapping=Os:o===pl&&(a.mapping=Fs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===dl||o===pl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Xl(l.height);return h.fromEquirectangularTexture(i,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Gi=class extends Ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Is=4,Bh=[.125,.215,.35,.446,.526,.582],ns=20,Qo=new Gi,Nh=new $e,qo=null,Jo=0,Xo=0,Yo=!1,es=(1+Math.sqrt(5))/2,Rs=1/es,kh=[new U(-es,Rs,0),new U(es,Rs,0),new U(-Rs,0,es),new U(Rs,0,es),new U(0,es,-Rs),new U(0,es,Rs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],is=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){qo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qo,Jo,Xo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,na(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:Kt,format:Qt,colorSpace:Mi,depthBuffer:!1},s=zh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sm(r)),this._blurMaterial=Mm(r,e,t)}return s}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,Qo)}_sceneToCubeUV(e,t,n,s){let o=new fn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Nh),u.toneMapping=Fi,u.autoClear=!1;let m=new xi({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),x=new At(new Qn,m),y=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,y=!0):(m.color.copy(Nh),y=!0);for(let p=0;p<6;p++){let I=p%3;I===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):I===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let A=this._cubeSize;na(s,I*A,p>2?A:0,A,A),u.setRenderTarget(s),y&&u.render(x,o),u.render(e,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Os||e.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new At(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;na(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Qo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kh[(s-r-1)%kh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new At(this._lodPlanes[s],h),d=h.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ns-1),y=r/x,g=isFinite(r)?1+Math.floor(u*y):ns;g>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ns}`);let p=[],I=0;for(let B=0;B<ns;++B){let z=B/y,C=Math.exp(-z*z/2);p.push(C),B===0?I+=C:B<g&&(I+=2*C)}for(let B=0;B<p.length;B++)p[B]=p[B]/I;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:A}=this;d.dTheta.value=x,d.mipInt.value=A-n;let E=this._sizeLods[s],H=3*E*(s>A-Is?s-A+Is:0),L=4*(this._cubeSize-E);na(t,H,L,3*E,2*E),l.setRenderTarget(t),l.render(f,Qo)}};function Sm(i){let e=[],t=[],n=[],s=i,r=i-Is+1+Bh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Is?l=Bh[a-i+Is-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,x=6,y=3,g=2,p=1,I=new Float32Array(y*x*m),A=new Float32Array(g*x*m),E=new Float32Array(p*x*m);for(let L=0;L<m;L++){let B=L%3*2/3-1,z=L>2?0:-1,C=[B,z,0,B+2/3,z,0,B+2/3,z+1,0,B,z,0,B+2/3,z+1,0,B,z+1,0];I.set(C,y*x*L),A.set(d,g*x*L);let T=[L,L,L,L,L,L];E.set(T,p*x*L)}let H=new Vt;H.setAttribute("position",new yn(I,y)),H.setAttribute("uv",new yn(A,g)),H.setAttribute("faceIndex",new yn(E,p)),e.push(H),s>Is&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zh(i,e,t){let n=new Ht(i,e,t);return n.texture.mapping=Za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function na(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Mm(i,e,t){let n=new Float32Array(ns),s=new U(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kc(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Hh(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Vh(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}function wm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===dl||l===pl,u=l===Os||l===Fs;if(h||u){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new is(i)),f=h?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return h&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new is(i)),f=h?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Em(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Am(i,e,t,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let y=d.morphAttributes[x];for(let g=0,p=y.length;g<p;g++)e.remove(y[g])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let x in d)e.update(d[x],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let x in m){let y=m[x];for(let g=0,p=y.length;g<p;g++)e.update(y[g],i.ARRAY_BUFFER)}}function h(f){let d=[],m=f.index,x=f.attributes.position,y=0;if(m!==null){let I=m.array;y=m.version;for(let A=0,E=I.length;A<E;A+=3){let H=I[A+0],L=I[A+1],B=I[A+2];d.push(H,L,L,B,B,H)}}else if(x!==void 0){let I=x.array;y=x.version;for(let A=0,E=I.length/3-1;A<E;A+=3){let H=A+0,L=A+1,B=A+2;d.push(H,L,L,B,B,H)}}else return;let g=new(Lu(d)?Ra:Ca)(d,1);g.version=y;let p=r.get(f);p&&e.remove(p),r.set(f,g)}function u(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function bm(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*a),t.update(m,n,1)}function h(d,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,d*a,x),t.update(m,n,x))}function u(d,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];t.update(g,n,1)}function f(d,m,x,y){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)h(d[p]/a,m[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,y,0,x);let p=0;for(let I=0;I<x;I++)p+=m[I]*y[I];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Tm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cm(i,e,t){let n=new WeakMap,s=new Ut;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let C=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],A=0;m===!0&&(A=1),x===!0&&(A=2),y===!0&&(A=3);let E=o.attributes.position.count*A,H=1;E>e.maxTextureSize&&(H=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let L=new Float32Array(E*H*4*f),B=new Aa(L,E,H,f);B.type=dn,B.needsUpdate=!0;let z=A*4;for(let T=0;T<f;T++){let F=g[T],K=p[T],X=I[T],te=E*H*4*T;for(let he=0;he<F.count;he++){let ne=he*z;m===!0&&(s.fromBufferAttribute(F,he),L[te+ne+0]=s.x,L[te+ne+1]=s.y,L[te+ne+2]=s.z,L[te+ne+3]=0),x===!0&&(s.fromBufferAttribute(K,he),L[te+ne+4]=s.x,L[te+ne+5]=s.y,L[te+ne+6]=s.z,L[te+ne+7]=0),y===!0&&(s.fromBufferAttribute(X,he),L[te+ne+8]=s.x,L[te+ne+9]=s.y,L[te+ne+10]=s.z,L[te+ne+11]=X.itemSize===4?s.w:1)}}d={count:f,texture:B,size:new Re(E,H)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<h.length;y++)m+=h[y];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Rm(i,e,t,n){let s=new WeakMap;function r(l){let h=n.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var Wi=class extends bn{constructor(e,t,n,s,r,a,o,l,h,u=pi){if(u!==pi&&u!==ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===pi&&(n=Gn),n===void 0&&u===ki&&(n=Ni),super(null,s,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:zt,this.minFilter=l!==void 0?l:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Nu=new bn,Gh=new Wi(1,1),ku=new Aa,zu=new ql,Hu=new Da,Wh=[],Qh=[],qh=new Float32Array(16),Jh=new Float32Array(9),Xh=new Float32Array(4);function qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ja(i,e){let t=Qh[e];t===void 0&&(t=new Int32Array(e),Qh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Im(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function Um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Xh.set(n),i.uniformMatrix2fv(this.addr,!1,Xh),tn(t,n)}}function Lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Jh.set(n),i.uniformMatrix3fv(this.addr,!1,Jh),tn(t,n)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),tn(t,n)}}function Fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function Wm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gh.compareFunction=Uu,r=Gh):r=Nu,t.setTexture2D(e||r,s)}function Qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zu,s)}function qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hu,s)}function Jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ku,s)}function Xm(i){switch(i){case 5126:return Im;case 35664:return Dm;case 35665:return _m;case 35666:return Pm;case 35674:return Um;case 35675:return Lm;case 35676:return Om;case 5124:case 35670:return Fm;case 35667:case 35671:return Bm;case 35668:case 35672:return Nm;case 35669:case 35673:return km;case 5125:return zm;case 36294:return Hm;case 36295:return Vm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Jm}}function Ym(i,e){i.uniform1fv(this.addr,e)}function Zm(i,e){let t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function Km(i,e){let t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function jm(i,e){let t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function $m(i,e){let t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eg(i,e){let t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tg(i,e){let t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ng(i,e){i.uniform1iv(this.addr,e)}function ig(i,e){i.uniform2iv(this.addr,e)}function sg(i,e){i.uniform3iv(this.addr,e)}function rg(i,e){i.uniform4iv(this.addr,e)}function ag(i,e){i.uniform1uiv(this.addr,e)}function og(i,e){i.uniform2uiv(this.addr,e)}function lg(i,e){i.uniform3uiv(this.addr,e)}function cg(i,e){i.uniform4uiv(this.addr,e)}function hg(i,e,t){let n=this.cache,s=e.length,r=ja(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Nu,r[a])}function ug(i,e,t){let n=this.cache,s=e.length,r=ja(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zu,r[a])}function fg(i,e,t){let n=this.cache,s=e.length,r=ja(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Hu,r[a])}function dg(i,e,t){let n=this.cache,s=e.length,r=ja(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ku,r[a])}function pg(i){switch(i){case 5126:return Ym;case 35664:return Zm;case 35665:return Km;case 35666:return jm;case 35674:return $m;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return dg}}var Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xm(t.type)}},Zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pg(t.type)}},Kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Zo=/(\w+)(\])?(\[|\.)?/g;function Yh(i,e){i.seq.push(e),i.map[e.id]=e}function mg(i,e,t){let n=i.name,s=n.length;for(Zo.lastIndex=0;;){let r=Zo.exec(n),a=Zo.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Yh(t,h===void 0?new Yl(o,i,e):new Zl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Kl(o),Yh(t,f)),t=f}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);mg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Zh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gg=37297,vg=0;function xg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Kh=new pt;function yg(i){Ct._getMatrix(Kh,Ct.workingColorSpace,i);let e=`mat3( ${Kh.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case Ka:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+xg(i.getShaderSource(e),a)}else return s}function Sg(i,e){let t=yg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mg(i,e){let t;switch(e){case Cc:t="Linear";break;case Rc:t="Reinhard";break;case Ic:t="Cineon";break;case Dc:t="ACESFilmic";break;case _c:t="AgX";break;case Cr:t="Neutral";break;case Zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ia=new U;function wg(){Ct.getLuminanceCoefficients(ia);let i=ia.x.toFixed(4),e=ia.y.toFixed(4),t=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Ag(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function cr(i){return i!==""}function $h(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(i){return i.replace(Tg,Rg)}var Cg=new Map;function Rg(i,e){let t=gt[e];if(t===void 0){let n=Cg.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jl(t)}var Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(i){return i.replace(Ig,Dg)}function Dg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function _g(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Su?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===If?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function Pg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Os:case Fs:e="ENVMAP_TYPE_CUBE";break;case Za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ug(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fs:e="ENVMAP_MODE_REFRACTION";break}return e}function Lg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mu:e="ENVMAP_BLENDING_MULTIPLY";break;case Xf:e="ENVMAP_BLENDING_MIX";break;case Yf:e="ENVMAP_BLENDING_ADD";break}return e}function Og(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Fg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=_g(t),h=Pg(t),u=Ug(t),f=Lg(t),d=Og(t),m=Eg(t),x=Ag(r),y=s.createProgram(),g,p,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(cr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(cr).join(`
`),p.length>0&&(p+=`
`)):(g=[nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),p=[nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?gt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?Mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Sg("linearToOutputTexel",t.outputColorSpace),wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cr).join(`
`)),a=jl(a),a=$h(a,t),a=eu(a,t),o=jl(o),o=$h(o,t),o=eu(o,t),a=tu(a),o=tu(o),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=I+g+a,E=I+p+o,H=Zh(s,s.VERTEX_SHADER,A),L=Zh(s,s.FRAGMENT_SHADER,E);s.attachShader(y,H),s.attachShader(y,L),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function B(F){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(y).trim(),X=s.getShaderInfoLog(H).trim(),te=s.getShaderInfoLog(L).trim(),he=!0,ne=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(he=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,H,L);else{let ve=jh(s,H,"vertex"),ie=jh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+K+`
`+ve+`
`+ie)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(X===""||te==="")&&(ne=!1);ne&&(F.diagnostics={runnable:he,programLog:K,vertexShader:{log:X,prefix:g},fragmentShader:{log:te,prefix:p}})}s.deleteShader(H),s.deleteShader(L),z=new Us(s,y),C=bg(s,y)}let z;this.getUniforms=function(){return z===void 0&&B(this),z};let C;this.getAttributes=function(){return C===void 0&&B(this),C};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(y,gg)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vg++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=H,this.fragmentShader=L,this}var Bg=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ec(e),t.set(e,n)),n}},ec=class{constructor(e){this.id=Bg++,this.code=e,this.usedTimes=0}};function Ng(i,e,t,n,s,r,a){let o=new Ta,l=new $l,h=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(C){return h.add(C),C===0?"uv":`uv${C}`}function g(C,T,F,K,X){let te=K.fog,he=X.geometry,ne=C.isMeshStandardMaterial?K.environment:null,ve=(C.isMeshStandardMaterial?t:e).get(C.envMap||ne),ie=ve&&ve.mapping===Za?ve.image.height:null,be=x[C.type];C.precision!==null&&(m=s.getMaxPrecision(C.precision),m!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",m,"instead."));let Y=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Oe=Y!==void 0?Y.length:0,Ze=0;he.morphAttributes.position!==void 0&&(Ze=1),he.morphAttributes.normal!==void 0&&(Ze=2),he.morphAttributes.color!==void 0&&(Ze=3);let xt,re,ge,Ee;if(be){let bt=jn[be];xt=bt.vertexShader,re=bt.fragmentShader}else xt=C.vertexShader,re=C.fragmentShader,l.update(C),ge=l.getVertexShaderID(C),Ee=l.getFragmentShaderID(C);let Me=i.getRenderTarget(),Ge=i.state.buffers.depth.getReversed(),je=X.isInstancedMesh===!0,at=X.isBatchedMesh===!0,Mt=!!C.map,ke=!!C.matcap,Ke=!!ve,V=!!C.aoMap,we=!!C.lightMap,yt=!!C.bumpMap,rt=!!C.normalMap,qe=!!C.displacementMap,Lt=!!C.emissiveMap,Je=!!C.metalnessMap,D=!!C.roughnessMap,w=C.anisotropy>0,Q=C.clearcoat>0,le=C.dispersion>0,fe=C.iridescence>0,oe=C.sheen>0,He=C.transmission>0,Ce=w&&!!C.anisotropyMap,Pe=Q&&!!C.clearcoatMap,St=Q&&!!C.clearcoatNormalMap,Se=Q&&!!C.clearcoatRoughnessMap,Ne=fe&&!!C.iridescenceMap,Ue=fe&&!!C.iridescenceThicknessMap,Fe=oe&&!!C.sheenColorMap,Be=oe&&!!C.sheenRoughnessMap,tt=!!C.specularMap,Ve=!!C.specularColorMap,Ye=!!C.specularIntensityMap,k=He&&!!C.transmissionMap,j=He&&!!C.thicknessMap,ee=!!C.gradientMap,ce=!!C.alphaMap,De=C.alphaTest>0,Ie=!!C.alphaHash,it=!!C.extensions,Bt=Fi;C.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let jt={shaderID:be,shaderType:C.type,shaderName:C.name,vertexShader:xt,fragmentShader:re,defines:C.defines,customVertexShaderID:ge,customFragmentShaderID:Ee,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:m,batching:at,batchingColor:at&&X._colorsTexture!==null,instancing:je,instancingColor:je&&X.instanceColor!==null,instancingMorph:je&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Mi,alphaToCoverage:!!C.alphaToCoverage,map:Mt,matcap:ke,envMap:Ke,envMapMode:Ke&&ve.mapping,envMapCubeUVHeight:ie,aoMap:V,lightMap:we,bumpMap:yt,normalMap:rt,displacementMap:d&&qe,emissiveMap:Lt,normalMapObjectSpace:rt&&C.normalMapType===ed,normalMapTangentSpace:rt&&C.normalMapType===Pu,metalnessMap:Je,roughnessMap:D,anisotropy:w,anisotropyMap:Ce,clearcoat:Q,clearcoatMap:Pe,clearcoatNormalMap:St,clearcoatRoughnessMap:Se,dispersion:le,iridescence:fe,iridescenceMap:Ne,iridescenceThicknessMap:Ue,sheen:oe,sheenColorMap:Fe,sheenRoughnessMap:Be,specularMap:tt,specularColorMap:Ve,specularIntensityMap:Ye,transmission:He,transmissionMap:k,thicknessMap:j,gradientMap:ee,opaque:C.transparent===!1&&C.blending===_s&&C.alphaToCoverage===!1,alphaMap:ce,alphaTest:De,alphaHash:Ie,combine:C.combine,mapUv:Mt&&y(C.map.channel),aoMapUv:V&&y(C.aoMap.channel),lightMapUv:we&&y(C.lightMap.channel),bumpMapUv:yt&&y(C.bumpMap.channel),normalMapUv:rt&&y(C.normalMap.channel),displacementMapUv:qe&&y(C.displacementMap.channel),emissiveMapUv:Lt&&y(C.emissiveMap.channel),metalnessMapUv:Je&&y(C.metalnessMap.channel),roughnessMapUv:D&&y(C.roughnessMap.channel),anisotropyMapUv:Ce&&y(C.anisotropyMap.channel),clearcoatMapUv:Pe&&y(C.clearcoatMap.channel),clearcoatNormalMapUv:St&&y(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&y(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&y(C.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&y(C.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&y(C.sheenColorMap.channel),sheenRoughnessMapUv:Be&&y(C.sheenRoughnessMap.channel),specularMapUv:tt&&y(C.specularMap.channel),specularColorMapUv:Ve&&y(C.specularColorMap.channel),specularIntensityMapUv:Ye&&y(C.specularIntensityMap.channel),transmissionMapUv:k&&y(C.transmissionMap.channel),thicknessMapUv:j&&y(C.thicknessMap.channel),alphaMapUv:ce&&y(C.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(rt||w),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!he.attributes.uv&&(Mt||ce),fog:!!te,useFog:C.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ge,skinning:X.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:Oe,morphTextureStride:Ze,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Mt&&C.map.isVideoTexture===!0&&Ct.getTransfer(C.map.colorSpace)===Pt,decodeVideoTextureEmissive:Lt&&C.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(C.emissiveMap.colorSpace)===Pt,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===En,flipSided:C.side===on,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:it&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&C.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return jt.vertexUv1s=h.has(1),jt.vertexUv2s=h.has(2),jt.vertexUv3s=h.has(3),h.clear(),jt}function p(C){let T=[];if(C.shaderID?T.push(C.shaderID):(T.push(C.customVertexShaderID),T.push(C.customFragmentShaderID)),C.defines!==void 0)for(let F in C.defines)T.push(F),T.push(C.defines[F]);return C.isRawShaderMaterial===!1&&(I(T,C),A(T,C),T.push(i.outputColorSpace)),T.push(C.customProgramCacheKey),T.join()}function I(C,T){C.push(T.precision),C.push(T.outputColorSpace),C.push(T.envMapMode),C.push(T.envMapCubeUVHeight),C.push(T.mapUv),C.push(T.alphaMapUv),C.push(T.lightMapUv),C.push(T.aoMapUv),C.push(T.bumpMapUv),C.push(T.normalMapUv),C.push(T.displacementMapUv),C.push(T.emissiveMapUv),C.push(T.metalnessMapUv),C.push(T.roughnessMapUv),C.push(T.anisotropyMapUv),C.push(T.clearcoatMapUv),C.push(T.clearcoatNormalMapUv),C.push(T.clearcoatRoughnessMapUv),C.push(T.iridescenceMapUv),C.push(T.iridescenceThicknessMapUv),C.push(T.sheenColorMapUv),C.push(T.sheenRoughnessMapUv),C.push(T.specularMapUv),C.push(T.specularColorMapUv),C.push(T.specularIntensityMapUv),C.push(T.transmissionMapUv),C.push(T.thicknessMapUv),C.push(T.combine),C.push(T.fogExp2),C.push(T.sizeAttenuation),C.push(T.morphTargetsCount),C.push(T.morphAttributeCount),C.push(T.numDirLights),C.push(T.numPointLights),C.push(T.numSpotLights),C.push(T.numSpotLightMaps),C.push(T.numHemiLights),C.push(T.numRectAreaLights),C.push(T.numDirLightShadows),C.push(T.numPointLightShadows),C.push(T.numSpotLightShadows),C.push(T.numSpotLightShadowsWithMaps),C.push(T.numLightProbes),C.push(T.shadowMapType),C.push(T.toneMapping),C.push(T.numClippingPlanes),C.push(T.numClipIntersection),C.push(T.depthPacking)}function A(C,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),C.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),C.push(o.mask)}function E(C){let T=x[C.type],F;if(T){let K=jn[T];F=Rr.clone(K.uniforms)}else F=C.uniforms;return F}function H(C,T){let F;for(let K=0,X=u.length;K<X;K++){let te=u[K];if(te.cacheKey===T){F=te,++F.usedTimes;break}}return F===void 0&&(F=new Fg(i,T,C,r),u.push(F)),F}function L(C){if(--C.usedTimes===0){let T=u.indexOf(C);u[T]=u[u.length-1],u.pop(),C.destroy()}}function B(C){l.remove(C)}function z(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:E,acquireProgram:H,releaseProgram:L,releaseShaderCache:B,programs:u,dispose:z}}function kg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function iu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function su(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,d,m,x,y,g){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:m,groupOrder:x,renderOrder:f.renderOrder,z:y,group:g},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=m,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=y,p.group=g),e++,p}function o(f,d,m,x,y,g){let p=a(f,d,m,x,y,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function l(f,d,m,x,y,g){let p=a(f,d,m,x,y,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function h(f,d){t.length>1&&t.sort(f||zg),n.length>1&&n.sort(d||iu),s.length>1&&s.sort(d||iu)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:h}}function Hg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new su,i.set(n,[a])):s>=r.length?(a=new su,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new $e};break;case"SpotLight":t={position:new U,direction:new U,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wg=0;function Qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qg(i){let e=new Vg,t=Gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new U);let s=new U,r=new ct,a=new ct;function o(h){let u=0,f=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let m=0,x=0,y=0,g=0,p=0,I=0,A=0,E=0,H=0,L=0,B=0;h.sort(Qg);for(let C=0,T=h.length;C<T;C++){let F=h[C],K=F.color,X=F.intensity,te=F.distance,he=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=K.r*X,f+=K.g*X,d+=K.b*X;else if(F.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(F.sh.coefficients[ne],X);B++}else if(F.isDirectionalLight){let ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ve=F.shadow,ie=t.get(F);ie.shadowIntensity=ve.intensity,ie.shadowBias=ve.bias,ie.shadowNormalBias=ve.normalBias,ie.shadowRadius=ve.radius,ie.shadowMapSize=ve.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=he,n.directionalShadowMatrix[m]=F.shadow.matrix,I++}n.directional[m]=ne,m++}else if(F.isSpotLight){let ne=e.get(F);ne.position.setFromMatrixPosition(F.matrixWorld),ne.color.copy(K).multiplyScalar(X),ne.distance=te,ne.coneCos=Math.cos(F.angle),ne.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ne.decay=F.decay,n.spot[y]=ne;let ve=F.shadow;if(F.map&&(n.spotLightMap[H]=F.map,H++,ve.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[y]=ve.matrix,F.castShadow){let ie=t.get(F);ie.shadowIntensity=ve.intensity,ie.shadowBias=ve.bias,ie.shadowNormalBias=ve.normalBias,ie.shadowRadius=ve.radius,ie.shadowMapSize=ve.mapSize,n.spotShadow[y]=ie,n.spotShadowMap[y]=he,E++}y++}else if(F.isRectAreaLight){let ne=e.get(F);ne.color.copy(K).multiplyScalar(X),ne.halfWidth.set(F.width*.5,0,0),ne.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=ne,g++}else if(F.isPointLight){let ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),ne.distance=F.distance,ne.decay=F.decay,F.castShadow){let ve=F.shadow,ie=t.get(F);ie.shadowIntensity=ve.intensity,ie.shadowBias=ve.bias,ie.shadowNormalBias=ve.normalBias,ie.shadowRadius=ve.radius,ie.shadowMapSize=ve.mapSize,ie.shadowCameraNear=ve.camera.near,ie.shadowCameraFar=ve.camera.far,n.pointShadow[x]=ie,n.pointShadowMap[x]=he,n.pointShadowMatrix[x]=F.shadow.matrix,A++}n.point[x]=ne,x++}else if(F.isHemisphereLight){let ne=e.get(F);ne.skyColor.copy(F.color).multiplyScalar(X),ne.groundColor.copy(F.groundColor).multiplyScalar(X),n.hemi[p]=ne,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let z=n.hash;(z.directionalLength!==m||z.pointLength!==x||z.spotLength!==y||z.rectAreaLength!==g||z.hemiLength!==p||z.numDirectionalShadows!==I||z.numPointShadows!==A||z.numSpotShadows!==E||z.numSpotMaps!==H||z.numLightProbes!==B)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=E+H-L,n.spotLightMap.length=H,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=B,z.directionalLength=m,z.pointLength=x,z.spotLength=y,z.rectAreaLength=g,z.hemiLength=p,z.numDirectionalShadows=I,z.numPointShadows=A,z.numSpotShadows=E,z.numSpotMaps=H,z.numLightProbes=B,n.version=Wg++)}function l(h,u){let f=0,d=0,m=0,x=0,y=0,g=u.matrixWorldInverse;for(let p=0,I=h.length;p<I;p++){let A=h[p];if(A.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(A.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(A.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(g),d++}else if(A.isHemisphereLight){let E=n.hemi[y];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:n}}function ru(i){let e=new qg(i),t=[],n=[];function s(u){h.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Jg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ru(i),e.set(s,[o])):r>=a.length?(o=new ru(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var tc=class extends Vi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nc=class extends Vi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`;function Zg(i,e,t){let n=new mr,s=new Re,r=new Re,a=new Ut,o=new tc({depthPacking:$f}),l=new nc,h={},u=t.maxTextureSize,f={[Bi]:on,[on]:Bi,[En]:En},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Xg,fragmentShader:Yg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new Vt;x.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new At(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let p=this.type;this.render=function(L,B,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;let C=i.getRenderTarget(),T=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),K=i.state;K.setBlending($n),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let X=p!==Vn&&this.type===Vn,te=p===Vn&&this.type!==Vn;for(let he=0,ne=L.length;he<ne;he++){let ve=L[he],ie=ve.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",ve,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let be=ie.getFrameExtents();if(s.multiply(be),r.copy(ie.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/be.x),s.x=r.x*be.x,ie.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/be.y),s.y=r.y*be.y,ie.mapSize.y=r.y)),ie.map===null||X===!0||te===!0){let Oe=this.type!==Vn?{minFilter:zt,magFilter:zt}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Ht(s.x,s.y,Oe),ie.map.texture.name=ve.name+".shadowMap",ie.camera.updateProjectionMatrix()}i.setRenderTarget(ie.map),i.clear();let Y=ie.getViewportCount();for(let Oe=0;Oe<Y;Oe++){let Ze=ie.getViewport(Oe);a.set(r.x*Ze.x,r.y*Ze.y,r.x*Ze.z,r.y*Ze.w),K.viewport(a),ie.updateMatrices(ve,Oe),n=ie.getFrustum(),E(B,z,ie.camera,ve,this.type)}ie.isPointLightShadow!==!0&&this.type===Vn&&I(ie,z),ie.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(C,T,F)};function I(L,B){let z=e.update(y);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Ht(s.x,s.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(B,null,z,d,y,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(B,null,z,m,y,null)}function A(L,B,z,C){let T=null,F=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(F!==void 0)T=F;else if(T=z.isPointLight===!0?l:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let K=T.uuid,X=B.uuid,te=h[K];te===void 0&&(te={},h[K]=te);let he=te[X];he===void 0&&(he=T.clone(),te[X]=he,B.addEventListener("dispose",H)),T=he}if(T.visible=B.visible,T.wireframe=B.wireframe,C===Vn?T.side=B.shadowSide!==null?B.shadowSide:B.side:T.side=B.shadowSide!==null?B.shadowSide:f[B.side],T.alphaMap=B.alphaMap,T.alphaTest=B.alphaTest,T.map=B.map,T.clipShadows=B.clipShadows,T.clippingPlanes=B.clippingPlanes,T.clipIntersection=B.clipIntersection,T.displacementMap=B.displacementMap,T.displacementScale=B.displacementScale,T.displacementBias=B.displacementBias,T.wireframeLinewidth=B.wireframeLinewidth,T.linewidth=B.linewidth,z.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let K=i.properties.get(T);K.light=z}return T}function E(L,B,z,C,T){if(L.visible===!1)return;if(L.layers.test(B.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&T===Vn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);let X=e.update(L),te=L.material;if(Array.isArray(te)){let he=X.groups;for(let ne=0,ve=he.length;ne<ve;ne++){let ie=he[ne],be=te[ie.materialIndex];if(be&&be.visible){let Y=A(L,be,C,T);L.onBeforeShadow(i,L,B,z,X,Y,ie),i.renderBufferDirect(z,null,X,Y,L,ie),L.onAfterShadow(i,L,B,z,X,Y,ie)}}}else if(te.visible){let he=A(L,te,C,T);L.onBeforeShadow(i,L,B,z,X,he,null),i.renderBufferDirect(z,null,X,he,L,null),L.onAfterShadow(i,L,B,z,X,he,null)}}let K=L.children;for(let X=0,te=K.length;X<te;X++)E(K[X],B,z,C,T)}function H(L){L.target.removeEventListener("dispose",H);for(let z in h){let C=h[z],T=L.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}var Kg={[al]:ol,[ll]:ul,[cl]:fl,[Ls]:hl,[ol]:al,[ul]:ll,[fl]:cl,[hl]:Ls};function jg(i,e){function t(){let k=!1,j=new Ut,ee=null,ce=new Ut(0,0,0,0);return{setMask:function(De){ee!==De&&!k&&(i.colorMask(De,De,De,De),ee=De)},setLocked:function(De){k=De},setClear:function(De,Ie,it,Bt,jt){jt===!0&&(De*=Bt,Ie*=Bt,it*=Bt),j.set(De,Ie,it,Bt),ce.equals(j)===!1&&(i.clearColor(De,Ie,it,Bt),ce.copy(j))},reset:function(){k=!1,ee=null,ce.set(-1,0,0,0)}}}function n(){let k=!1,j=!1,ee=null,ce=null,De=null;return{setReversed:function(Ie){if(j!==Ie){let it=e.get("EXT_clip_control");j?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);let Bt=De;De=null,this.setClear(Bt)}j=Ie},getReversed:function(){return j},setTest:function(Ie){Ie?Me(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(Ie){ee!==Ie&&!k&&(i.depthMask(Ie),ee=Ie)},setFunc:function(Ie){if(j&&(Ie=Kg[Ie]),ce!==Ie){switch(Ie){case al:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Ie}},setLocked:function(Ie){k=Ie},setClear:function(Ie){De!==Ie&&(j&&(Ie=1-Ie),i.clearDepth(Ie),De=Ie)},reset:function(){k=!1,ee=null,ce=null,De=null,j=!1}}}function s(){let k=!1,j=null,ee=null,ce=null,De=null,Ie=null,it=null,Bt=null,jt=null;return{setTest:function(bt){k||(bt?Me(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(bt){j!==bt&&!k&&(i.stencilMask(bt),j=bt)},setFunc:function(bt,Sn,mn){(ee!==bt||ce!==Sn||De!==mn)&&(i.stencilFunc(bt,Sn,mn),ee=bt,ce=Sn,De=mn)},setOp:function(bt,Sn,mn){(Ie!==bt||it!==Sn||Bt!==mn)&&(i.stencilOp(bt,Sn,mn),Ie=bt,it=Sn,Bt=mn)},setLocked:function(bt){k=bt},setClear:function(bt){jt!==bt&&(i.clearStencil(bt),jt=bt)},reset:function(){k=!1,j=null,ee=null,ce=null,De=null,Ie=null,it=null,Bt=null,jt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,h=new WeakMap,u={},f={},d=new WeakMap,m=[],x=null,y=!1,g=null,p=null,I=null,A=null,E=null,H=null,L=null,B=new $e(0,0,0),z=0,C=!1,T=null,F=null,K=null,X=null,te=null,he=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,ve=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(ve=parseFloat(/^WebGL (\d)/.exec(ie)[1]),ne=ve>=1):ie.indexOf("OpenGL ES")!==-1&&(ve=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),ne=ve>=2);let be=null,Y={},Oe=i.getParameter(i.SCISSOR_BOX),Ze=i.getParameter(i.VIEWPORT),xt=new Ut().fromArray(Oe),re=new Ut().fromArray(Ze);function ge(k,j,ee,ce){let De=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(k,Ie),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let it=0;it<ee;it++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(j+it,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Ie}let Ee={};Ee[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(Ls),yt(!1),rt(lh),Me(i.CULL_FACE),V($n);function Me(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Ge(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function je(k,j){return f[k]!==j?(i.bindFramebuffer(k,j),f[k]=j,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=j),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=j),!0):!1}function at(k,j){let ee=m,ce=!1;if(k){ee=d.get(j),ee===void 0&&(ee=[],d.set(j,ee));let De=k.textures;if(ee.length!==De.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,it=De.length;Ie<it;Ie++)ee[Ie]=i.COLOR_ATTACHMENT0+Ie;ee.length=De.length,ce=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ee)}function Mt(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let ke={[ts]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};ke[Uf]=i.MIN,ke[Lf]=i.MAX;let Ke={[Of]:i.ZERO,[Ff]:i.ONE,[Bf]:i.SRC_COLOR,[sl]:i.SRC_ALPHA,[Gf]:i.SRC_ALPHA_SATURATE,[Hf]:i.DST_COLOR,[kf]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[rl]:i.ONE_MINUS_SRC_ALPHA,[Vf]:i.ONE_MINUS_DST_COLOR,[zf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[Qf]:i.ONE_MINUS_CONSTANT_COLOR,[qf]:i.CONSTANT_ALPHA,[Jf]:i.ONE_MINUS_CONSTANT_ALPHA};function V(k,j,ee,ce,De,Ie,it,Bt,jt,bt){if(k===$n){y===!0&&(Ge(i.BLEND),y=!1);return}if(y===!1&&(Me(i.BLEND),y=!0),k!==Df){if(k!==g||bt!==C){if((p!==ts||E!==ts)&&(i.blendEquation(i.FUNC_ADD),p=ts,E=ts),bt)switch(k){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}I=null,A=null,H=null,L=null,B.set(0,0,0),z=0,g=k,C=bt}return}De=De||j,Ie=Ie||ee,it=it||ce,(j!==p||De!==E)&&(i.blendEquationSeparate(ke[j],ke[De]),p=j,E=De),(ee!==I||ce!==A||Ie!==H||it!==L)&&(i.blendFuncSeparate(Ke[ee],Ke[ce],Ke[Ie],Ke[it]),I=ee,A=ce,H=Ie,L=it),(Bt.equals(B)===!1||jt!==z)&&(i.blendColor(Bt.r,Bt.g,Bt.b,jt),B.copy(Bt),z=jt),g=k,C=!1}function we(k,j){k.side===En?Ge(i.CULL_FACE):Me(i.CULL_FACE);let ee=k.side===on;j&&(ee=!ee),yt(ee),k.blending===_s&&k.transparent===!1?V($n):V(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let ce=k.stencilWrite;o.setTest(ce),ce&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Lt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(k){T!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),T=k)}function rt(k){k!==Cf?(Me(i.CULL_FACE),k!==F&&(k===lh?i.cullFace(i.BACK):k===Rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),F=k}function qe(k){k!==K&&(ne&&i.lineWidth(k),K=k)}function Lt(k,j,ee){k?(Me(i.POLYGON_OFFSET_FILL),(X!==j||te!==ee)&&(i.polygonOffset(j,ee),X=j,te=ee)):Ge(i.POLYGON_OFFSET_FILL)}function Je(k){k?Me(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function D(k){k===void 0&&(k=i.TEXTURE0+he-1),be!==k&&(i.activeTexture(k),be=k)}function w(k,j,ee){ee===void 0&&(be===null?ee=i.TEXTURE0+he-1:ee=be);let ce=Y[ee];ce===void 0&&(ce={type:void 0,texture:void 0},Y[ee]=ce),(ce.type!==k||ce.texture!==j)&&(be!==ee&&(i.activeTexture(ee),be=ee),i.bindTexture(k,j||Ee[k]),ce.type=k,ce.texture=j)}function Q(){let k=Y[be];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function le(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function He(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(k){xt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),xt.copy(k))}function Be(k){re.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),re.copy(k))}function tt(k,j){let ee=h.get(j);ee===void 0&&(ee=new WeakMap,h.set(j,ee));let ce=ee.get(k);ce===void 0&&(ce=i.getUniformBlockIndex(j,k.name),ee.set(k,ce))}function Ve(k,j){let ce=h.get(j).get(k);l.get(j)!==ce&&(i.uniformBlockBinding(j,ce,k.__bindingPointIndex),l.set(j,ce))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},be=null,Y={},f={},d=new WeakMap,m=[],x=null,y=!1,g=null,p=null,I=null,A=null,E=null,H=null,L=null,B=new $e(0,0,0),z=0,C=!1,T=null,F=null,K=null,X=null,te=null,xt.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Ge,bindFramebuffer:je,drawBuffers:at,useProgram:Mt,setBlending:V,setMaterial:we,setFlipSided:yt,setCullFace:rt,setLineWidth:qe,setPolygonOffset:Lt,setScissorTest:Je,activeTexture:D,bindTexture:w,unbindTexture:Q,compressedTexImage2D:le,compressedTexImage3D:fe,texImage2D:Ne,texImage3D:Ue,updateUBOMapping:tt,uniformBlockBinding:Ve,texStorage2D:St,texStorage3D:Se,texSubImage2D:oe,texSubImage3D:He,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Pe,scissor:Fe,viewport:Be,reset:Ye}}function au(i,e,t,n){let s=$g(n);switch(t){case Tu:return i*e;case Ru:return i*e;case Iu:return i*e*2;case ls:return i*e/s.components*s.byteLength;case Oc:return i*e/s.components*s.byteLength;case Du:return i*e*2/s.components*s.byteLength;case Fc:return i*e*2/s.components*s.byteLength;case Cu:return i*e*3/s.components*s.byteLength;case Qt:return i*e*4/s.components*s.byteLength;case Bc:return i*e*4/s.components*s.byteLength;case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case yl:return Math.max(i,16)*Math.max(e,8)/4;case gl:case xl:return Math.max(i,8)*Math.max(e,8)/2;case Sl:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case va:case Bl:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _u:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $g(i){switch(i){case vi:case Eu:return{byteLength:1,components:1};case pr:case Au:case Kt:return{byteLength:2,components:1};case Uc:case Lc:return{byteLength:2,components:4};case Gn:case Pc:case dn:return{byteLength:4,components:1};case bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function e1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Re,u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,w){return m?new OffscreenCanvas(D,w):wa("canvas")}function y(D,w,Q){let le=1,fe=Je(D);if((fe.width>Q||fe.height>Q)&&(le=Q/Math.max(fe.width,fe.height)),le<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let oe=Math.floor(le*fe.width),He=Math.floor(le*fe.height);f===void 0&&(f=x(oe,He));let Ce=w?x(oe,He):f;return Ce.width=oe,Ce.height=He,Ce.getContext("2d").drawImage(D,0,0,oe,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+oe+"x"+He+")."),Ce}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function I(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(D,w,Q,le,fe=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let oe=w;if(w===i.RED&&(Q===i.FLOAT&&(oe=i.R32F),Q===i.HALF_FLOAT&&(oe=i.R16F),Q===i.UNSIGNED_BYTE&&(oe=i.R8)),w===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.R8UI),Q===i.UNSIGNED_SHORT&&(oe=i.R16UI),Q===i.UNSIGNED_INT&&(oe=i.R32UI),Q===i.BYTE&&(oe=i.R8I),Q===i.SHORT&&(oe=i.R16I),Q===i.INT&&(oe=i.R32I)),w===i.RG&&(Q===i.FLOAT&&(oe=i.RG32F),Q===i.HALF_FLOAT&&(oe=i.RG16F),Q===i.UNSIGNED_BYTE&&(oe=i.RG8)),w===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.RG8UI),Q===i.UNSIGNED_SHORT&&(oe=i.RG16UI),Q===i.UNSIGNED_INT&&(oe=i.RG32UI),Q===i.BYTE&&(oe=i.RG8I),Q===i.SHORT&&(oe=i.RG16I),Q===i.INT&&(oe=i.RG32I)),w===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),Q===i.UNSIGNED_INT&&(oe=i.RGB32UI),Q===i.BYTE&&(oe=i.RGB8I),Q===i.SHORT&&(oe=i.RGB16I),Q===i.INT&&(oe=i.RGB32I)),w===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),Q===i.UNSIGNED_INT&&(oe=i.RGBA32UI),Q===i.BYTE&&(oe=i.RGBA8I),Q===i.SHORT&&(oe=i.RGBA16I),Q===i.INT&&(oe=i.RGBA32I)),w===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),w===i.RGBA){let He=fe?Ka:Ct.getTransfer(le);Q===i.FLOAT&&(oe=i.RGBA32F),Q===i.HALF_FLOAT&&(oe=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(oe=He===Pt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function E(D,w){let Q;return D?w===null||w===Gn||w===Ni?Q=i.DEPTH24_STENCIL8:w===dn?Q=i.DEPTH32F_STENCIL8:w===pr&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gn||w===Ni?Q=i.DEPTH_COMPONENT24:w===dn?Q=i.DEPTH_COMPONENT32F:w===pr&&(Q=i.DEPTH_COMPONENT16),Q}function H(D,w){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==zt&&D.minFilter!==Nt?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function L(D){let w=D.target;w.removeEventListener("dispose",L),z(w),w.isVideoTexture&&u.delete(w)}function B(D){let w=D.target;w.removeEventListener("dispose",B),T(w)}function z(D){let w=n.get(D);if(w.__webglInit===void 0)return;let Q=D.source,le=d.get(Q);if(le){let fe=le[w.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&C(D),Object.keys(le).length===0&&d.delete(Q)}n.remove(D)}function C(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let Q=D.source,le=d.get(Q);delete le[w.__cacheKey],a.memory.textures--}function T(D){let w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let fe=0;fe<w.__webglFramebuffer[le].length;fe++)i.deleteFramebuffer(w.__webglFramebuffer[le][fe]);else i.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)i.deleteFramebuffer(w.__webglFramebuffer[le]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Q=D.textures;for(let le=0,fe=Q.length;le<fe;le++){let oe=n.get(Q[le]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(Q[le])}n.remove(D)}let F=0;function K(){F=0}function X(){let D=F;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),F+=1,D}function te(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function he(D,w){let Q=n.get(D);if(D.isVideoTexture&&qe(D),D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){let le=D.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(Q,D,w);return}}t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+w)}function ne(D,w){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){re(Q,D,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+w)}function ve(D,w){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){re(Q,D,w);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+w)}function ie(D,w){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){ge(Q,D,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+w)}let be={[gi]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[ml]:i.MIRRORED_REPEAT},Y={[zt]:i.NEAREST,[Kf]:i.NEAREST_MIPMAP_NEAREST,[Br]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[wo]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},Oe={[td]:i.NEVER,[od]:i.ALWAYS,[nd]:i.LESS,[Uu]:i.LEQUAL,[id]:i.EQUAL,[ad]:i.GEQUAL,[sd]:i.GREATER,[rd]:i.NOTEQUAL};function Ze(D,w){if(w.type===dn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Nt||w.magFilter===wo||w.magFilter===Br||w.magFilter===Oi||w.minFilter===Nt||w.minFilter===wo||w.minFilter===Br||w.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,be[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,be[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,be[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Y[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Y[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Oe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===zt||w.minFilter!==Br&&w.minFilter!==Oi||w.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function xt(D,w){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",L));let le=w.source,fe=d.get(le);fe===void 0&&(fe={},d.set(le,fe));let oe=te(w);if(oe!==D.__cacheKey){fe[oe]===void 0&&(fe[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),fe[oe].usedTimes++;let He=fe[D.__cacheKey];He!==void 0&&(fe[D.__cacheKey].usedTimes--,He.usedTimes===0&&C(w)),D.__cacheKey=oe,D.__webglTexture=fe[oe].texture}return Q}function re(D,w,Q){let le=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=i.TEXTURE_3D);let fe=xt(D,w),oe=w.source;t.bindTexture(le,D.__webglTexture,i.TEXTURE0+Q);let He=n.get(oe);if(oe.version!==He.__version||fe===!0){t.activeTexture(i.TEXTURE0+Q);let Ce=Ct.getPrimaries(Ct.workingColorSpace),Pe=w.colorSpace===Un?null:Ct.getPrimaries(w.colorSpace),St=w.colorSpace===Un||Ce===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Se=y(w.image,!1,s.maxTextureSize);Se=Lt(w,Se);let Ne=r.convert(w.format,w.colorSpace),Ue=r.convert(w.type),Fe=A(w.internalFormat,Ne,Ue,w.colorSpace,w.isVideoTexture);Ze(le,w);let Be,tt=w.mipmaps,Ve=w.isVideoTexture!==!0,Ye=He.__version===void 0||fe===!0,k=oe.dataReady,j=H(w,Se);if(w.isDepthTexture)Fe=E(w.format===ki,w.type),Ye&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,Fe,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,Fe,Se.width,Se.height,0,Ne,Ue,null));else if(w.isDataTexture)if(tt.length>0){Ve&&Ye&&t.texStorage2D(i.TEXTURE_2D,j,Fe,tt[0].width,tt[0].height);for(let ee=0,ce=tt.length;ee<ce;ee++)Be=tt[ee],Ve?k&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Be.width,Be.height,Ne,Ue,Be.data):t.texImage2D(i.TEXTURE_2D,ee,Fe,Be.width,Be.height,0,Ne,Ue,Be.data);w.generateMipmaps=!1}else Ve?(Ye&&t.texStorage2D(i.TEXTURE_2D,j,Fe,Se.width,Se.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se.width,Se.height,Ne,Ue,Se.data)):t.texImage2D(i.TEXTURE_2D,0,Fe,Se.width,Se.height,0,Ne,Ue,Se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ve&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,Fe,tt[0].width,tt[0].height,Se.depth);for(let ee=0,ce=tt.length;ee<ce;ee++)if(Be=tt[ee],w.format!==Qt)if(Ne!==null)if(Ve){if(k)if(w.layerUpdates.size>0){let De=au(Be.width,Be.height,w.format,w.type);for(let Ie of w.layerUpdates){let it=Be.data.subarray(Ie*De/Be.data.BYTES_PER_ELEMENT,(Ie+1)*De/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Ie,Be.width,Be.height,1,Ne,it)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Be.width,Be.height,Se.depth,Ne,Be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Fe,Be.width,Be.height,Se.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Be.width,Be.height,Se.depth,Ne,Ue,Be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Fe,Be.width,Be.height,Se.depth,0,Ne,Ue,Be.data)}else{Ve&&Ye&&t.texStorage2D(i.TEXTURE_2D,j,Fe,tt[0].width,tt[0].height);for(let ee=0,ce=tt.length;ee<ce;ee++)Be=tt[ee],w.format!==Qt?Ne!==null?Ve?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,Be.width,Be.height,Ne,Be.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Fe,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?k&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Be.width,Be.height,Ne,Ue,Be.data):t.texImage2D(i.TEXTURE_2D,ee,Fe,Be.width,Be.height,0,Ne,Ue,Be.data)}else if(w.isDataArrayTexture)if(Ve){if(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,Fe,Se.width,Se.height,Se.depth),k)if(w.layerUpdates.size>0){let ee=au(Se.width,Se.height,w.format,w.type);for(let ce of w.layerUpdates){let De=Se.data.subarray(ce*ee/Se.data.BYTES_PER_ELEMENT,(ce+1)*ee/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,Se.width,Se.height,1,Ne,Ue,De)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ne,Ue,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,Se.width,Se.height,Se.depth,0,Ne,Ue,Se.data);else if(w.isData3DTexture)Ve?(Ye&&t.texStorage3D(i.TEXTURE_3D,j,Fe,Se.width,Se.height,Se.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ne,Ue,Se.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,Se.width,Se.height,Se.depth,0,Ne,Ue,Se.data);else if(w.isFramebufferTexture){if(Ye)if(Ve)t.texStorage2D(i.TEXTURE_2D,j,Fe,Se.width,Se.height);else{let ee=Se.width,ce=Se.height;for(let De=0;De<j;De++)t.texImage2D(i.TEXTURE_2D,De,Fe,ee,ce,0,Ne,Ue,null),ee>>=1,ce>>=1}}else if(tt.length>0){if(Ve&&Ye){let ee=Je(tt[0]);t.texStorage2D(i.TEXTURE_2D,j,Fe,ee.width,ee.height)}for(let ee=0,ce=tt.length;ee<ce;ee++)Be=tt[ee],Ve?k&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Ne,Ue,Be):t.texImage2D(i.TEXTURE_2D,ee,Fe,Ne,Ue,Be);w.generateMipmaps=!1}else if(Ve){if(Ye){let ee=Je(Se);t.texStorage2D(i.TEXTURE_2D,j,Fe,ee.width,ee.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Ue,Se)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Ne,Ue,Se);g(w)&&p(le),He.__version=oe.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ge(D,w,Q){if(w.image.length!==6)return;let le=xt(D,w),fe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Q);let oe=n.get(fe);if(fe.version!==oe.__version||le===!0){t.activeTexture(i.TEXTURE0+Q);let He=Ct.getPrimaries(Ct.workingColorSpace),Ce=w.colorSpace===Un?null:Ct.getPrimaries(w.colorSpace),Pe=w.colorSpace===Un||He===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let St=w.isCompressedTexture||w.image[0].isCompressedTexture,Se=w.image[0]&&w.image[0].isDataTexture,Ne=[];for(let ce=0;ce<6;ce++)!St&&!Se?Ne[ce]=y(w.image[ce],!0,s.maxCubemapSize):Ne[ce]=Se?w.image[ce].image:w.image[ce],Ne[ce]=Lt(w,Ne[ce]);let Ue=Ne[0],Fe=r.convert(w.format,w.colorSpace),Be=r.convert(w.type),tt=A(w.internalFormat,Fe,Be,w.colorSpace),Ve=w.isVideoTexture!==!0,Ye=oe.__version===void 0||le===!0,k=fe.dataReady,j=H(w,Ue);Ze(i.TEXTURE_CUBE_MAP,w);let ee;if(St){Ve&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,j,tt,Ue.width,Ue.height);for(let ce=0;ce<6;ce++){ee=Ne[ce].mipmaps;for(let De=0;De<ee.length;De++){let Ie=ee[De];w.format!==Qt?Fe!==null?Ve?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De,0,0,Ie.width,Ie.height,Fe,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De,tt,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De,0,0,Ie.width,Ie.height,Fe,Be,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De,tt,Ie.width,Ie.height,0,Fe,Be,Ie.data)}}}else{if(ee=w.mipmaps,Ve&&Ye){ee.length>0&&j++;let ce=Je(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,j,tt,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Se){Ve?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ne[ce].width,Ne[ce].height,Fe,Be,Ne[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,tt,Ne[ce].width,Ne[ce].height,0,Fe,Be,Ne[ce].data);for(let De=0;De<ee.length;De++){let it=ee[De].image[ce].image;Ve?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De+1,0,0,it.width,it.height,Fe,Be,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De+1,tt,it.width,it.height,0,Fe,Be,it.data)}}else{Ve?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Fe,Be,Ne[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,tt,Fe,Be,Ne[ce]);for(let De=0;De<ee.length;De++){let Ie=ee[De];Ve?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De+1,0,0,Fe,Be,Ie.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De+1,tt,Fe,Be,Ie.image[ce])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),oe.__version=fe.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Ee(D,w,Q,le,fe,oe){let He=r.convert(Q.format,Q.colorSpace),Ce=r.convert(Q.type),Pe=A(Q.internalFormat,He,Ce,Q.colorSpace),St=n.get(w),Se=n.get(Q);if(Se.__renderTarget=w,!St.__hasExternalTextures){let Ne=Math.max(1,w.width>>oe),Ue=Math.max(1,w.height>>oe);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,oe,Pe,Ne,Ue,w.depth,0,He,Ce,null):t.texImage2D(fe,oe,Pe,Ne,Ue,0,He,Ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),rt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,fe,Se.__webglTexture,0,yt(w)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,fe,Se.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(D,w,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let le=w.depthTexture,fe=le&&le.isDepthTexture?le.type:null,oe=E(w.stencilBuffer,fe),He=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=yt(w);rt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,oe,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,oe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,oe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,D)}else{let le=w.textures;for(let fe=0;fe<le.length;fe++){let oe=le[fe],He=r.convert(oe.format,oe.colorSpace),Ce=r.convert(oe.type),Pe=A(oe.internalFormat,He,Ce,oe.colorSpace),St=yt(w);Q&&rt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,Pe,w.width,w.height):rt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,Pe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(w.depthTexture);le.__renderTarget=w,(!le.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),he(w.depthTexture,0);let fe=le.__webglTexture,oe=yt(w);if(w.depthTexture.format===pi)rt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(w.depthTexture.format===ki)rt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function je(D){let w=n.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let le=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),le){let fe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,le.removeEventListener("dispose",fe)};le.addEventListener("dispose",fe),w.__depthDisposeCallback=fe}w.__boundDepthTexture=le}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Ge(w.__webglFramebuffer,D)}else if(Q){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]===void 0)w.__webglDepthbuffer[le]=i.createRenderbuffer(),Me(w.__webglDepthbuffer[le],D,!1);else{let fe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Me(w.__webglDepthbuffer,D,!1);else{let le=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(D,w,Q){let le=n.get(D);w!==void 0&&Ee(le.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&je(D)}function Mt(D){let w=D.texture,Q=n.get(D),le=n.get(w);D.addEventListener("dispose",B);let fe=D.textures,oe=D.isWebGLCubeRenderTarget===!0,He=fe.length>1;if(He||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=w.version,a.memory.textures++),oe){Q.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer[Ce]=[];for(let Pe=0;Pe<w.mipmaps.length;Pe++)Q.__webglFramebuffer[Ce][Pe]=i.createFramebuffer()}else Q.__webglFramebuffer[Ce]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Ce=0;Ce<w.mipmaps.length;Ce++)Q.__webglFramebuffer[Ce]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(He)for(let Ce=0,Pe=fe.length;Ce<Pe;Ce++){let St=n.get(fe[Ce]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&rt(D)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Ce=0;Ce<fe.length;Ce++){let Pe=fe[Ce];Q.__webglColorRenderbuffer[Ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Ce]);let St=r.convert(Pe.format,Pe.colorSpace),Se=r.convert(Pe.type),Ne=A(Pe.internalFormat,St,Se,Pe.colorSpace,D.isXRRenderTarget===!0),Ue=yt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Ne,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(Q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,w);for(let Ce=0;Ce<6;Ce++)if(w.mipmaps&&w.mipmaps.length>0)for(let Pe=0;Pe<w.mipmaps.length;Pe++)Ee(Q.__webglFramebuffer[Ce][Pe],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Pe);else Ee(Q.__webglFramebuffer[Ce],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);g(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Ce=0,Pe=fe.length;Ce<Pe;Ce++){let St=fe[Ce],Se=n.get(St);t.bindTexture(i.TEXTURE_2D,Se.__webglTexture),Ze(i.TEXTURE_2D,St),Ee(Q.__webglFramebuffer,D,St,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,0),g(St)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Ce=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ce=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,le.__webglTexture),Ze(Ce,w),w.mipmaps&&w.mipmaps.length>0)for(let Pe=0;Pe<w.mipmaps.length;Pe++)Ee(Q.__webglFramebuffer[Pe],D,w,i.COLOR_ATTACHMENT0,Ce,Pe);else Ee(Q.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,Ce,0);g(w)&&p(Ce),t.unbindTexture()}D.depthBuffer&&je(D)}function ke(D){let w=D.textures;for(let Q=0,le=w.length;Q<le;Q++){let fe=w[Q];if(g(fe)){let oe=I(D),He=n.get(fe).__webglTexture;t.bindTexture(oe,He),p(oe),t.unbindTexture()}}}let Ke=[],V=[];function we(D){if(D.samples>0){if(rt(D)===!1){let w=D.textures,Q=D.width,le=D.height,fe=i.COLOR_BUFFER_BIT,oe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(D),Ce=w.length>1;if(Ce)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),Ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[Pe]);let St=n.get(w[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,Q,le,0,0,Q,le,fe,i.NEAREST),l===!0&&(Ke.length=0,V.length=0,Ke.push(i.COLOR_ATTACHMENT0+Pe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ke.push(oe),V.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ce)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,He.__webglColorRenderbuffer[Pe]);let St=n.get(w[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,St,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function yt(D){return Math.min(s.maxSamples,D.samples)}function rt(D){let w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function qe(D){let w=a.render.frame;u.get(D)!==w&&(u.set(D,w),D.update())}function Lt(D,w){let Q=D.colorSpace,le=D.format,fe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==Mi&&Q!==Un&&(Ct.getTransfer(Q)===Pt?(le!==Qt||fe!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),w}function Je(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=K,this.setTexture2D=he,this.setTexture2DArray=ne,this.setTexture3D=ve,this.setTextureCube=ie,this.rebindTextures=at,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=rt}function t1(i,e){function t(n,s=Un){let r,a=Ct.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return i.BYTE;if(n===Au)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Kt)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Cu)return i.RGB;if(n===Qt)return i.RGBA;if(n===Ru)return i.LUMINANCE;if(n===Iu)return i.LUMINANCE_ALPHA;if(n===pi)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===ls)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===Du)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Bc)return i.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(a===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===vl||n===xl||n===yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===Ml||n===wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===Ml)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===El||n===Al||n===bl||n===Tl||n===Cl||n===Rl||n===Il||n===Dl||n===_l||n===Pl||n===Ul||n===Ll||n===Ol||n===Fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===va||n===Bl||n===Nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===va)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_u||n===kl||n===zl||n===Hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ic=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},n1={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),p=this._getHandJoint(h,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,x=.005;h.inputState.pinching&&d>m+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=m-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`,sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new bn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends zi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,f=null,d=null,m=null,x=null,y=new sc,g=t.getContextAttributes(),p=null,I=null,A=[],E=[],H=new Re,L=null,B=new fn;B.viewport=new Ut;let z=new fn;z.viewport=new Ut;let C=[B,z],T=new ic,F=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ge=A[re];return ge===void 0&&(ge=new hr,A[re]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(re){let ge=A[re];return ge===void 0&&(ge=new hr,A[re]=ge),ge.getGripSpace()},this.getHand=function(re){let ge=A[re];return ge===void 0&&(ge=new hr,A[re]=ge),ge.getHandSpace()};function X(re){let ge=E.indexOf(re.inputSource);if(ge===-1)return;let Ee=A[ge];Ee!==void 0&&(Ee.update(re.inputSource,re.frame,h||a),Ee.dispatchEvent({type:re.type,data:re.inputSource}))}function te(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",he);for(let re=0;re<A.length;re++){let ge=E[re];ge!==null&&(E[re]=null,A[re].disconnect(ge))}F=null,K=null,y.reset(),e.setRenderTarget(p),m=null,d=null,f=null,s=null,I=null,xt.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(H.width,H.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(re){h=re},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",te),s.addEventListener("inputsourceschange",he),g.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(H),s.renderState.layers===void 0){let ge={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),I=new Ht(m.framebufferWidth,m.framebufferHeight,{format:Qt,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ge=null,Ee=null,Me=null;g.depth&&(Me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=g.stencil?ki:pi,Ee=g.stencil?Ni:Gn);let Ge={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),I=new Ht(d.textureWidth,d.textureHeight,{format:Qt,type:vi,depthTexture:new Wi(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function he(re){for(let ge=0;ge<re.removed.length;ge++){let Ee=re.removed[ge],Me=E.indexOf(Ee);Me>=0&&(E[Me]=null,A[Me].disconnect(Ee))}for(let ge=0;ge<re.added.length;ge++){let Ee=re.added[ge],Me=E.indexOf(Ee);if(Me===-1){for(let je=0;je<A.length;je++)if(je>=E.length){E.push(Ee),Me=je;break}else if(E[je]===null){E[je]=Ee,Me=je;break}if(Me===-1)break}let Ge=A[Me];Ge&&Ge.connect(Ee)}}let ne=new U,ve=new U;function ie(re,ge,Ee){ne.setFromMatrixPosition(ge.matrixWorld),ve.setFromMatrixPosition(Ee.matrixWorld);let Me=ne.distanceTo(ve),Ge=ge.projectionMatrix.elements,je=Ee.projectionMatrix.elements,at=Ge[14]/(Ge[10]-1),Mt=Ge[14]/(Ge[10]+1),ke=(Ge[9]+1)/Ge[5],Ke=(Ge[9]-1)/Ge[5],V=(Ge[8]-1)/Ge[0],we=(je[8]+1)/je[0],yt=at*V,rt=at*we,qe=Me/(-V+we),Lt=qe*-V;if(ge.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(Lt),re.translateZ(qe),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Ge[10]===-1)re.projectionMatrix.copy(ge.projectionMatrix),re.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let Je=at+qe,D=Mt+qe,w=yt-Lt,Q=rt+(Me-Lt),le=ke*Mt/D*Je,fe=Ke*Mt/D*Je;re.projectionMatrix.makePerspective(w,Q,le,fe,Je,D),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function be(re,ge){ge===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ge.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let ge=re.near,Ee=re.far;y.texture!==null&&(y.depthNear>0&&(ge=y.depthNear),y.depthFar>0&&(Ee=y.depthFar)),T.near=z.near=B.near=ge,T.far=z.far=B.far=Ee,(F!==T.near||K!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),F=T.near,K=T.far),B.layers.mask=re.layers.mask|2,z.layers.mask=re.layers.mask|4,T.layers.mask=B.layers.mask|z.layers.mask;let Me=re.parent,Ge=T.cameras;be(T,Me);for(let je=0;je<Ge.length;je++)be(Ge[je],Me);Ge.length===2?ie(T,B,z):T.projectionMatrix.copy(B.projectionMatrix),Y(re,T,Me)};function Y(re,ge,Ee){Ee===null?re.matrix.copy(ge.matrixWorld):(re.matrix.copy(Ee.matrixWorld),re.matrix.invert(),re.matrix.multiply(ge.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ge.projectionMatrix),re.projectionMatrixInverse.copy(ge.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Gl*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(re){l=re,d!==null&&(d.fixedFoveation=re),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=re)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(T)};let Oe=null;function Ze(re,ge){if(u=ge.getViewerPose(h||a),x=ge,u!==null){let Ee=u.views;m!==null&&(e.setRenderTargetFramebuffer(I,m.framebuffer),e.setRenderTarget(I));let Me=!1;Ee.length!==T.cameras.length&&(T.cameras.length=0,Me=!0);for(let je=0;je<Ee.length;je++){let at=Ee[je],Mt=null;if(m!==null)Mt=m.getViewport(at);else{let Ke=f.getViewSubImage(d,at);Mt=Ke.viewport,je===0&&(e.setRenderTargetTextures(I,Ke.colorTexture,d.ignoreDepthValues?void 0:Ke.depthStencilTexture),e.setRenderTarget(I))}let ke=C[je];ke===void 0&&(ke=new fn,ke.layers.enable(je),ke.viewport=new Ut,C[je]=ke),ke.matrix.fromArray(at.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(at.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),je===0&&(T.matrix.copy(ke.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Me===!0&&T.cameras.push(ke)}let Ge=s.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")){let je=f.getDepthInformation(Ee[0]);je&&je.isValid&&je.texture&&y.init(e,je,s.renderState)}}for(let Ee=0;Ee<A.length;Ee++){let Me=E[Ee],Ge=A[Ee];Me!==null&&Ge!==void 0&&Ge.update(Me,ge,h||a)}Oe&&Oe(re,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),x=null}let xt=new Bu;xt.setAnimationLoop(Ze),this.setAnimationLoop=function(re){Oe=re},this.dispose=function(){}}},$i=new In,r1=new ct;function a1(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Fu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,I,A,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&m(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,I,A):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let I=e.get(p),A=I.envMap,E=I.envMapRotation;A&&(g.envMap.value=A,$i.copy(E),$i.x*=-1,$i.y*=-1,$i.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),g.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler($i)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,I,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*I,g.scale.value=A*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,I){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=I.texture,g.transmissionSamplerSize.value.set(I.width,I.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let I=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(I.matrixWorld),g.nearDistance.value=I.shadow.camera.near,g.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(I,A){let E=A.program;n.uniformBlockBinding(I,E)}function h(I,A){let E=s[I.id];E===void 0&&(x(I),E=u(I),s[I.id]=E,I.addEventListener("dispose",g));let H=A.program;n.updateUBOMapping(I,H);let L=e.render.frame;r[I.id]!==L&&(d(I),r[I.id]=L)}function u(I){let A=f();I.__bindingPointIndex=A;let E=i.createBuffer(),H=I.__size,L=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,H,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,E),E}function f(){for(let I=0;I<o;I++)if(a.indexOf(I)===-1)return a.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(I){let A=s[I.id],E=I.uniforms,H=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let L=0,B=E.length;L<B;L++){let z=Array.isArray(E[L])?E[L]:[E[L]];for(let C=0,T=z.length;C<T;C++){let F=z[C];if(m(F,L,C,H)===!0){let K=F.__offset,X=Array.isArray(F.value)?F.value:[F.value],te=0;for(let he=0;he<X.length;he++){let ne=X[he],ve=y(ne);typeof ne=="number"||typeof ne=="boolean"?(F.__data[0]=ne,i.bufferSubData(i.UNIFORM_BUFFER,K+te,F.__data)):ne.isMatrix3?(F.__data[0]=ne.elements[0],F.__data[1]=ne.elements[1],F.__data[2]=ne.elements[2],F.__data[3]=0,F.__data[4]=ne.elements[3],F.__data[5]=ne.elements[4],F.__data[6]=ne.elements[5],F.__data[7]=0,F.__data[8]=ne.elements[6],F.__data[9]=ne.elements[7],F.__data[10]=ne.elements[8],F.__data[11]=0):(ne.toArray(F.__data,te),te+=ve.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(I,A,E,H){let L=I.value,B=A+"_"+E;if(H[B]===void 0)return typeof L=="number"||typeof L=="boolean"?H[B]=L:H[B]=L.clone(),!0;{let z=H[B];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return H[B]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function x(I){let A=I.uniforms,E=0,H=16;for(let B=0,z=A.length;B<z;B++){let C=Array.isArray(A[B])?A[B]:[A[B]];for(let T=0,F=C.length;T<F;T++){let K=C[T],X=Array.isArray(K.value)?K.value:[K.value];for(let te=0,he=X.length;te<he;te++){let ne=X[te],ve=y(ne),ie=E%H,be=ie%ve.boundary,Y=ie+be;E+=be,Y!==0&&H-Y<ve.storage&&(E+=H-Y),K.__data=new Float32Array(ve.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=E,E+=ve.storage}}}let L=E%H;return L>0&&(E+=H-L),I.__size=E,I.__cache={},this}function y(I){let A={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(A.boundary=4,A.storage=4):I.isVector2?(A.boundary=8,A.storage=8):I.isVector3||I.isColor?(A.boundary=16,A.storage=12):I.isVector4?(A.boundary=16,A.storage=16):I.isMatrix3?(A.boundary=48,A.storage=48):I.isMatrix4?(A.boundary=64,A.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),A}function g(I){let A=I.target;A.removeEventListener("dispose",g);let E=a.indexOf(A.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let I in s)i.deleteBuffer(s[I]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}var _a=class{constructor(e={}){let{canvas:t=cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,I=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this.toneMapping=Fi,this.toneMappingExposure=1;let E=this,H=!1,L=0,B=0,z=null,C=-1,T=null,F=new Ut,K=new Ut,X=null,te=new $e(0),he=0,ne=t.width,ve=t.height,ie=1,be=null,Y=null,Oe=new Ut(0,0,ne,ve),Ze=new Ut(0,0,ne,ve),xt=!1,re=new mr,ge=!1,Ee=!1,Me=new ct,Ge=new ct,je=new U,at=new Ut,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ke(){return z===null?ie:1}let V=n;function we(c,v){return t.getContext(c,v)}try{let c={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ws}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),V===null){let v="webgl2";if(V=we(v,c),V===null)throw we(v)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(c){throw console.error("THREE.WebGLRenderer: "+c.message),c}let yt,rt,qe,Lt,Je,D,w,Q,le,fe,oe,He,Ce,Pe,St,Se,Ne,Ue,Fe,Be,tt,Ve,Ye,k;function j(){yt=new Em(V),yt.init(),Ve=new t1(V,yt),rt=new vm(V,yt,e,Ve),qe=new jg(V,yt),rt.reverseDepthBuffer&&d&&qe.buffers.depth.setReversed(!0),Lt=new Tm(V),Je=new kg,D=new e1(V,yt,qe,Je,rt,Ve,Lt),w=new ym(E),Q=new wm(E),le=new Ud(V),Ye=new mm(V,le),fe=new Am(V,le,Lt,Ye),oe=new Rm(V,fe,le,Lt),Fe=new Cm(V,rt,D),Se=new xm(Je),He=new Ng(E,w,Q,yt,rt,Ye,Se),Ce=new a1(E,Je),Pe=new Hg,St=new Jg(yt),Ue=new pm(E,w,Q,qe,oe,m,l),Ne=new Zg(E,oe,rt),k=new o1(V,Lt,rt,qe),Be=new gm(V,yt,Lt),tt=new bm(V,yt,Lt),Lt.programs=He.programs,E.capabilities=rt,E.extensions=yt,E.properties=Je,E.renderLists=Pe,E.shadowMap=Ne,E.state=qe,E.info=Lt}j();let ee=new rc(E,V);this.xr=ee,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let c=yt.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){let c=yt.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(c){c!==void 0&&(ie=c,this.setSize(ne,ve,!1))},this.getSize=function(c){return c.set(ne,ve)},this.setSize=function(c,v,M=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=c,ve=v,t.width=Math.floor(c*ie),t.height=Math.floor(v*ie),M===!0&&(t.style.width=c+"px",t.style.height=v+"px"),this.setViewport(0,0,c,v)},this.getDrawingBufferSize=function(c){return c.set(ne*ie,ve*ie).floor()},this.setDrawingBufferSize=function(c,v,M){ne=c,ve=v,ie=M,t.width=Math.floor(c*M),t.height=Math.floor(v*M),this.setViewport(0,0,c,v)},this.getCurrentViewport=function(c){return c.copy(F)},this.getViewport=function(c){return c.copy(Oe)},this.setViewport=function(c,v,M,b){c.isVector4?Oe.set(c.x,c.y,c.z,c.w):Oe.set(c,v,M,b),qe.viewport(F.copy(Oe).multiplyScalar(ie).round())},this.getScissor=function(c){return c.copy(Ze)},this.setScissor=function(c,v,M,b){c.isVector4?Ze.set(c.x,c.y,c.z,c.w):Ze.set(c,v,M,b),qe.scissor(K.copy(Ze).multiplyScalar(ie).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(c){qe.setScissorTest(xt=c)},this.setOpaqueSort=function(c){be=c},this.setTransparentSort=function(c){Y=c},this.getClearColor=function(c){return c.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(c=!0,v=!0,M=!0){let b=0;if(c){let R=!1;if(z!==null){let P=z.texture.format;R=P===Bc||P===Fc||P===Oc}if(R){let P=z.texture.type,G=P===vi||P===Gn||P===pr||P===Ni||P===Uc||P===Lc,Z=Ue.getClearColor(),W=Ue.getClearAlpha(),J=Z.r,q=Z.g,$=Z.b;G?(x[0]=J,x[1]=q,x[2]=$,x[3]=W,V.clearBufferuiv(V.COLOR,0,x)):(y[0]=J,y[1]=q,y[2]=$,y[3]=W,V.clearBufferiv(V.COLOR,0,y))}else b|=V.COLOR_BUFFER_BIT}v&&(b|=V.DEPTH_BUFFER_BIT),M&&(b|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Pe.dispose(),St.dispose(),Je.dispose(),w.dispose(),Q.dispose(),oe.dispose(),Ye.dispose(),k.dispose(),He.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",us),ee.removeEventListener("sessionend",fs),Yn.stop()};function ce(c){c.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;let c=Lt.autoReset,v=Ne.enabled,M=Ne.autoUpdate,b=Ne.needsUpdate,R=Ne.type;j(),Lt.autoReset=c,Ne.enabled=v,Ne.autoUpdate=M,Ne.needsUpdate=b,Ne.type=R}function Ie(c){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function it(c){let v=c.target;v.removeEventListener("dispose",it),Bt(v)}function Bt(c){jt(c),Je.remove(c)}function jt(c){let v=Je.get(c).programs;v!==void 0&&(v.forEach(function(M){He.releaseProgram(M)}),c.isShaderMaterial&&He.releaseShaderCache(c))}this.renderBufferDirect=function(c,v,M,b,R,P){v===null&&(v=Mt);let G=R.isMesh&&R.matrixWorld.determinant()<0,Z=qi(c,v,M,b,R);qe.setMaterial(b,G);let W=M.index,J=1;if(b.wireframe===!0){if(W=fe.getWireframeAttribute(M),W===void 0)return;J=2}let q=M.drawRange,$=M.attributes.position,de=q.start*J,me=(q.start+q.count)*J;P!==null&&(de=Math.max(de,P.start*J),me=Math.min(me,(P.start+P.count)*J)),W!==null?(de=Math.max(de,0),me=Math.min(me,W.count)):$!=null&&(de=Math.max(de,0),me=Math.min(me,$.count));let Te=me-de;if(Te<0||Te===1/0)return;Ye.setup(R,b,Z,M,W);let Ae,xe=Be;if(W!==null&&(Ae=le.get(W),xe=tt,xe.setIndex(Ae)),R.isMesh)b.wireframe===!0?(qe.setLineWidth(b.wireframeLinewidth*Ke()),xe.setMode(V.LINES)):xe.setMode(V.TRIANGLES);else if(R.isLine){let pe=b.linewidth;pe===void 0&&(pe=1),qe.setLineWidth(pe*Ke()),R.isLineSegments?xe.setMode(V.LINES):R.isLineLoop?xe.setMode(V.LINE_LOOP):xe.setMode(V.LINE_STRIP)}else R.isPoints?xe.setMode(V.POINTS):R.isSprite&&xe.setMode(V.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)xe.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))xe.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let pe=R._multiDrawStarts,ht=R._multiDrawCounts,We=R._multiDrawCount,ut=W?le.get(W).bytesPerElement:1,Et=Je.get(b).currentProgram.getUniforms();for(let et=0;et<We;et++)Et.setValue(V,"_gl_DrawID",et),xe.render(pe[et]/ut,ht[et])}else if(R.isInstancedMesh)xe.renderInstances(de,Te,R.count);else if(M.isInstancedBufferGeometry){let pe=M._maxInstanceCount!==void 0?M._maxInstanceCount:1/0,ht=Math.min(M.instanceCount,pe);xe.renderInstances(de,Te,ht)}else xe.render(de,Te)};function bt(c,v,M){c.transparent===!0&&c.side===En&&c.forceSinglePass===!1?(c.side=on,c.needsUpdate=!0,ni(c,v,M),c.side=Bi,c.needsUpdate=!0,ni(c,v,M),c.side=En):ni(c,v,M)}this.compile=function(c,v,M=null){M===null&&(M=c),p=St.get(M),p.init(v),A.push(p),M.traverseVisible(function(R){R.isLight&&R.layers.test(v.layers)&&(p.pushLight(R),R.castShadow&&p.pushShadow(R))}),c!==M&&c.traverseVisible(function(R){R.isLight&&R.layers.test(v.layers)&&(p.pushLight(R),R.castShadow&&p.pushShadow(R))}),p.setupLights();let b=new Set;return c.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let P=R.material;if(P)if(Array.isArray(P))for(let G=0;G<P.length;G++){let Z=P[G];bt(Z,M,R),b.add(Z)}else bt(P,M,R),b.add(P)}),A.pop(),p=null,b},this.compileAsync=function(c,v,M=null){let b=this.compile(c,v,M);return new Promise(R=>{function P(){if(b.forEach(function(G){Je.get(G).currentProgram.isReady()&&b.delete(G)}),b.size===0){R(c);return}setTimeout(P,10)}yt.get("KHR_parallel_shader_compile")!==null?P():setTimeout(P,10)})};let Sn=null;function mn(c){Sn&&Sn(c)}function us(){Yn.stop()}function fs(){Yn.start()}let Yn=new Bu;Yn.setAnimationLoop(mn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(c){Sn=c,ee.setAnimationLoop(c),c===null?Yn.stop():Yn.start()},ee.addEventListener("sessionstart",us),ee.addEventListener("sessionend",fs),this.render=function(c,v){if(v!==void 0&&v.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(v),v=ee.getCamera()),c.isScene===!0&&c.onBeforeRender(E,c,v,z),p=St.get(c,A.length),p.init(v),A.push(p),Ge.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),re.setFromProjectionMatrix(Ge),Ee=this.localClippingEnabled,ge=Se.init(this.clippingPlanes,Ee),g=Pe.get(c,I.length),g.init(),I.push(g),ee.enabled===!0&&ee.isPresenting===!0){let P=E.xr.getDepthSensingMesh();P!==null&&Ai(P,v,-1/0,E.sortObjects)}Ai(c,v,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(be,Y),ke=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,ke&&Ue.addToRenderList(g,c),this.info.render.frame++,ge===!0&&Se.beginShadows();let M=p.state.shadowsArray;Ne.render(M,c,v),ge===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let b=g.opaque,R=g.transmissive;if(p.setupLights(),v.isArrayCamera){let P=v.cameras;if(R.length>0)for(let G=0,Z=P.length;G<Z;G++){let W=P[G];bi(b,R,c,W)}ke&&Ue.render(c);for(let G=0,Z=P.length;G<Z;G++){let W=P[G];Zn(g,c,W,W.viewport)}}else R.length>0&&bi(b,R,c,v),ke&&Ue.render(c),Zn(g,c,v);z!==null&&(D.updateMultisampleRenderTarget(z),D.updateRenderTargetMipmap(z)),c.isScene===!0&&c.onAfterRender(E,c,v),Ye.resetDefaultState(),C=-1,T=null,A.pop(),A.length>0?(p=A[A.length-1],ge===!0&&Se.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,I.pop(),I.length>0?g=I[I.length-1]:g=null};function Ai(c,v,M,b){if(c.visible===!1)return;if(c.layers.test(v.layers)){if(c.isGroup)M=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(v);else if(c.isLight)p.pushLight(c),c.castShadow&&p.pushShadow(c);else if(c.isSprite){if(!c.frustumCulled||re.intersectsSprite(c)){b&&at.setFromMatrixPosition(c.matrixWorld).applyMatrix4(Ge);let G=oe.update(c),Z=c.material;Z.visible&&g.push(c,G,Z,M,at.z,null)}}else if((c.isMesh||c.isLine||c.isPoints)&&(!c.frustumCulled||re.intersectsObject(c))){let G=oe.update(c),Z=c.material;if(b&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),at.copy(c.boundingSphere.center)):(G.boundingSphere===null&&G.computeBoundingSphere(),at.copy(G.boundingSphere.center)),at.applyMatrix4(c.matrixWorld).applyMatrix4(Ge)),Array.isArray(Z)){let W=G.groups;for(let J=0,q=W.length;J<q;J++){let $=W[J],de=Z[$.materialIndex];de&&de.visible&&g.push(c,G,de,M,at.z,$)}}else Z.visible&&g.push(c,G,Z,M,at.z,null)}}let P=c.children;for(let G=0,Z=P.length;G<Z;G++)Ai(P[G],v,M,b)}function Zn(c,v,M,b){let R=c.opaque,P=c.transmissive,G=c.transparent;p.setupLightsView(M),ge===!0&&Se.setGlobalState(E.clippingPlanes,M),b&&qe.viewport(F.copy(b)),R.length>0&&Ti(R,v,M),P.length>0&&Ti(P,v,M),G.length>0&&Ti(G,v,M),qe.buffers.depth.setTest(!0),qe.buffers.depth.setMask(!0),qe.buffers.color.setMask(!0),qe.setPolygonOffset(!1)}function bi(c,v,M,b){if((M.isScene===!0?M.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[b.id]===void 0&&(p.state.transmissionRenderTarget[b.id]=new Ht(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?Kt:vi,minFilter:Oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let P=p.state.transmissionRenderTarget[b.id],G=b.viewport||F;P.setSize(G.z,G.w);let Z=E.getRenderTarget();E.setRenderTarget(P),E.getClearColor(te),he=E.getClearAlpha(),he<1&&E.setClearColor(16777215,.5),E.clear(),ke&&Ue.render(M);let W=E.toneMapping;E.toneMapping=Fi;let J=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),p.setupLightsView(b),ge===!0&&Se.setGlobalState(E.clippingPlanes,b),Ti(c,M,b),D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P),yt.has("WEBGL_multisampled_render_to_texture")===!1){let q=!1;for(let $=0,de=v.length;$<de;$++){let me=v[$],Te=me.object,Ae=me.geometry,xe=me.material,pe=me.group;if(xe.side===En&&Te.layers.test(b.layers)){let ht=xe.side;xe.side=on,xe.needsUpdate=!0,gn(Te,M,b,Ae,xe,pe),xe.side=ht,xe.needsUpdate=!0,q=!0}}q===!0&&(D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P))}E.setRenderTarget(Z),E.setClearColor(te,he),J!==void 0&&(b.viewport=J),E.toneMapping=W}function Ti(c,v,M){let b=v.isScene===!0?v.overrideMaterial:null;for(let R=0,P=c.length;R<P;R++){let G=c[R],Z=G.object,W=G.geometry,J=b===null?G.material:b,q=G.group;Z.layers.test(M.layers)&&gn(Z,v,M,W,J,q)}}function gn(c,v,M,b,R,P){c.onBeforeRender(E,v,M,b,R,P),c.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),R.onBeforeRender(E,v,M,b,c,P),R.transparent===!0&&R.side===En&&R.forceSinglePass===!1?(R.side=on,R.needsUpdate=!0,E.renderBufferDirect(M,v,b,R,c,P),R.side=Bi,R.needsUpdate=!0,E.renderBufferDirect(M,v,b,R,c,P),R.side=En):E.renderBufferDirect(M,v,b,R,c,P),c.onAfterRender(E,v,M,b,R,P)}function ni(c,v,M){v.isScene!==!0&&(v=Mt);let b=Je.get(c),R=p.state.lights,P=p.state.shadowsArray,G=R.state.version,Z=He.getParameters(c,R.state,P,v,M),W=He.getProgramCacheKey(Z),J=b.programs;b.environment=c.isMeshStandardMaterial?v.environment:null,b.fog=v.fog,b.envMap=(c.isMeshStandardMaterial?Q:w).get(c.envMap||b.environment),b.envMapRotation=b.environment!==null&&c.envMap===null?v.environmentRotation:c.envMapRotation,J===void 0&&(c.addEventListener("dispose",it),J=new Map,b.programs=J);let q=J.get(W);if(q!==void 0){if(b.currentProgram===q&&b.lightsStateVersion===G)return ii(c,Z),q}else Z.uniforms=He.getUniforms(c),c.onBeforeCompile(Z,E),q=He.acquireProgram(Z,W),J.set(W,q),b.uniforms=Z.uniforms;let $=b.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&($.clippingPlanes=Se.uniform),ii(c,Z),b.needsLights=Mn(c),b.lightsStateVersion=G,b.needsLights&&($.ambientLightColor.value=R.state.ambient,$.lightProbe.value=R.state.probe,$.directionalLights.value=R.state.directional,$.directionalLightShadows.value=R.state.directionalShadow,$.spotLights.value=R.state.spot,$.spotLightShadows.value=R.state.spotShadow,$.rectAreaLights.value=R.state.rectArea,$.ltc_1.value=R.state.rectAreaLTC1,$.ltc_2.value=R.state.rectAreaLTC2,$.pointLights.value=R.state.point,$.pointLightShadows.value=R.state.pointShadow,$.hemisphereLights.value=R.state.hemi,$.directionalShadowMap.value=R.state.directionalShadowMap,$.directionalShadowMatrix.value=R.state.directionalShadowMatrix,$.spotShadowMap.value=R.state.spotShadowMap,$.spotLightMatrix.value=R.state.spotLightMatrix,$.spotLightMap.value=R.state.spotLightMap,$.pointShadowMap.value=R.state.pointShadowMap,$.pointShadowMatrix.value=R.state.pointShadowMatrix),b.currentProgram=q,b.uniformsList=null,q}function Ci(c){if(c.uniformsList===null){let v=c.currentProgram.getUniforms();c.uniformsList=Us.seqWithValue(v.seq,c.uniforms)}return c.uniformsList}function ii(c,v){let M=Je.get(c);M.outputColorSpace=v.outputColorSpace,M.batching=v.batching,M.batchingColor=v.batchingColor,M.instancing=v.instancing,M.instancingColor=v.instancingColor,M.instancingMorph=v.instancingMorph,M.skinning=v.skinning,M.morphTargets=v.morphTargets,M.morphNormals=v.morphNormals,M.morphColors=v.morphColors,M.morphTargetsCount=v.morphTargetsCount,M.numClippingPlanes=v.numClippingPlanes,M.numIntersection=v.numClipIntersection,M.vertexAlphas=v.vertexAlphas,M.vertexTangents=v.vertexTangents,M.toneMapping=v.toneMapping}function qi(c,v,M,b,R){v.isScene!==!0&&(v=Mt),D.resetTextureUnits();let P=v.fog,G=b.isMeshStandardMaterial?v.environment:null,Z=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Mi,W=(b.isMeshStandardMaterial?Q:w).get(b.envMap||G),J=b.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,q=!!M.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),$=!!M.morphAttributes.position,de=!!M.morphAttributes.normal,me=!!M.morphAttributes.color,Te=Fi;b.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Te=E.toneMapping);let Ae=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,xe=Ae!==void 0?Ae.length:0,pe=Je.get(b),ht=p.state.lights;if(ge===!0&&(Ee===!0||c!==T)){let st=c===T&&b.id===C;Se.setState(b,c,st)}let We=!1;b.version===pe.__version?(pe.needsLights&&pe.lightsStateVersion!==ht.state.version||pe.outputColorSpace!==Z||R.isBatchedMesh&&pe.batching===!1||!R.isBatchedMesh&&pe.batching===!0||R.isBatchedMesh&&pe.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&pe.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&pe.instancing===!1||!R.isInstancedMesh&&pe.instancing===!0||R.isSkinnedMesh&&pe.skinning===!1||!R.isSkinnedMesh&&pe.skinning===!0||R.isInstancedMesh&&pe.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&pe.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&pe.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&pe.instancingMorph===!1&&R.morphTexture!==null||pe.envMap!==W||b.fog===!0&&pe.fog!==P||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==Se.numPlanes||pe.numIntersection!==Se.numIntersection)||pe.vertexAlphas!==J||pe.vertexTangents!==q||pe.morphTargets!==$||pe.morphNormals!==de||pe.morphColors!==me||pe.toneMapping!==Te||pe.morphTargetsCount!==xe)&&(We=!0):(We=!0,pe.__version=b.version);let ut=pe.currentProgram;We===!0&&(ut=ni(b,v,R));let Et=!1,et=!1,_t=!1,ot=ut.getUniforms(),It=pe.uniforms;if(qe.useProgram(ut.program)&&(Et=!0,et=!0,_t=!0),b.id!==C&&(C=b.id,et=!0),Et||T!==c){qe.buffers.depth.getReversed()?(Me.copy(c.projectionMatrix),ud(Me),fd(Me),ot.setValue(V,"projectionMatrix",Me)):ot.setValue(V,"projectionMatrix",c.projectionMatrix),ot.setValue(V,"viewMatrix",c.matrixWorldInverse);let Jt=ot.map.cameraPosition;Jt!==void 0&&Jt.setValue(V,je.setFromMatrixPosition(c.matrixWorld)),rt.logarithmicDepthBuffer&&ot.setValue(V,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&ot.setValue(V,"isOrthographic",c.isOrthographicCamera===!0),T!==c&&(T=c,et=!0,_t=!0)}if(R.isSkinnedMesh){ot.setOptional(V,R,"bindMatrix"),ot.setOptional(V,R,"bindMatrixInverse");let st=R.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),ot.setValue(V,"boneTexture",st.boneTexture,D))}R.isBatchedMesh&&(ot.setOptional(V,R,"batchingTexture"),ot.setValue(V,"batchingTexture",R._matricesTexture,D),ot.setOptional(V,R,"batchingIdTexture"),ot.setValue(V,"batchingIdTexture",R._indirectTexture,D),ot.setOptional(V,R,"batchingColorTexture"),R._colorsTexture!==null&&ot.setValue(V,"batchingColorTexture",R._colorsTexture,D));let ft=M.morphAttributes;if((ft.position!==void 0||ft.normal!==void 0||ft.color!==void 0)&&Fe.update(R,M,ut),(et||pe.receiveShadow!==R.receiveShadow)&&(pe.receiveShadow=R.receiveShadow,ot.setValue(V,"receiveShadow",R.receiveShadow)),b.isMeshGouraudMaterial&&b.envMap!==null&&(It.envMap.value=W,It.flipEnvMap.value=W.isCubeTexture&&W.isRenderTargetTexture===!1?-1:1),b.isMeshStandardMaterial&&b.envMap===null&&v.environment!==null&&(It.envMapIntensity.value=v.environmentIntensity),et&&(ot.setValue(V,"toneMappingExposure",E.toneMappingExposure),pe.needsLights&&_n(It,_t),P&&b.fog===!0&&Ce.refreshFogUniforms(It,P),Ce.refreshMaterialUniforms(It,b,ie,ve,p.state.transmissionRenderTarget[c.id]),Us.upload(V,Ci(pe),It,D)),b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(Us.upload(V,Ci(pe),It,D),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&ot.setValue(V,"center",R.center),ot.setValue(V,"modelViewMatrix",R.modelViewMatrix),ot.setValue(V,"normalMatrix",R.normalMatrix),ot.setValue(V,"modelMatrix",R.matrixWorld),b.isShaderMaterial||b.isRawShaderMaterial){let st=b.uniformsGroups;for(let Jt=0,cn=st.length;Jt<cn;Jt++){let sn=st[Jt];k.update(sn,ut),k.bind(sn,ut)}}return ut}function _n(c,v){c.ambientLightColor.needsUpdate=v,c.lightProbe.needsUpdate=v,c.directionalLights.needsUpdate=v,c.directionalLightShadows.needsUpdate=v,c.pointLights.needsUpdate=v,c.pointLightShadows.needsUpdate=v,c.spotLights.needsUpdate=v,c.spotLightShadows.needsUpdate=v,c.rectAreaLights.needsUpdate=v,c.hemisphereLights.needsUpdate=v}function Mn(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(c,v,M){Je.get(c.texture).__webglTexture=v,Je.get(c.depthTexture).__webglTexture=M;let b=Je.get(c);b.__hasExternalTextures=!0,b.__autoAllocateDepthBuffer=M===void 0,b.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),b.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(c,v){let M=Je.get(c);M.__webglFramebuffer=v,M.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(c,v=0,M=0){z=c,L=v,B=M;let b=!0,R=null,P=!1,G=!1;if(c){let W=Je.get(c);if(W.__useDefaultFramebuffer!==void 0)qe.bindFramebuffer(V.FRAMEBUFFER,null),b=!1;else if(W.__webglFramebuffer===void 0)D.setupRenderTarget(c);else if(W.__hasExternalTextures)D.rebindTextures(c,Je.get(c.texture).__webglTexture,Je.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){let $=c.depthTexture;if(W.__boundDepthTexture!==$){if($!==null&&Je.has($)&&(c.width!==$.image.width||c.height!==$.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(c)}}let J=c.texture;(J.isData3DTexture||J.isDataArrayTexture||J.isCompressedArrayTexture)&&(G=!0);let q=Je.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(q[v])?R=q[v][M]:R=q[v],P=!0):c.samples>0&&D.useMultisampledRTT(c)===!1?R=Je.get(c).__webglMultisampledFramebuffer:Array.isArray(q)?R=q[M]:R=q,F.copy(c.viewport),K.copy(c.scissor),X=c.scissorTest}else F.copy(Oe).multiplyScalar(ie).floor(),K.copy(Ze).multiplyScalar(ie).floor(),X=xt;if(qe.bindFramebuffer(V.FRAMEBUFFER,R)&&b&&qe.drawBuffers(c,R),qe.viewport(F),qe.scissor(K),qe.setScissorTest(X),P){let W=Je.get(c.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+v,W.__webglTexture,M)}else if(G){let W=Je.get(c.texture),J=v||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,W.__webglTexture,M||0,J)}C=-1},this.readRenderTargetPixels=function(c,v,M,b,R,P,G){if(!(c&&c.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Z=Je.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&G!==void 0&&(Z=Z[G]),Z){qe.bindFramebuffer(V.FRAMEBUFFER,Z);try{let W=c.texture,J=W.format,q=W.type;if(!rt.textureFormatReadable(J)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=c.width-b&&M>=0&&M<=c.height-R&&V.readPixels(v,M,b,R,Ve.convert(J),Ve.convert(q),P)}finally{let W=z!==null?Je.get(z).__webglFramebuffer:null;qe.bindFramebuffer(V.FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(c,v,M,b,R,P,G){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Z=Je.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&G!==void 0&&(Z=Z[G]),Z){let W=c.texture,J=W.format,q=W.type;if(!rt.textureFormatReadable(J))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(v>=0&&v<=c.width-b&&M>=0&&M<=c.height-R){qe.bindFramebuffer(V.FRAMEBUFFER,Z);let $=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,$),V.bufferData(V.PIXEL_PACK_BUFFER,P.byteLength,V.STREAM_READ),V.readPixels(v,M,b,R,Ve.convert(J),Ve.convert(q),0);let de=z!==null?Je.get(z).__webglFramebuffer:null;qe.bindFramebuffer(V.FRAMEBUFFER,de);let me=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await hd(V,me,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,$),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,P),V.deleteBuffer($),V.deleteSync(me),P}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(c,v=null,M=0){c.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),v=arguments[0]||null,c=arguments[1]);let b=Math.pow(2,-M),R=Math.floor(c.image.width*b),P=Math.floor(c.image.height*b),G=v!==null?v.x:0,Z=v!==null?v.y:0;D.setTexture2D(c,0),V.copyTexSubImage2D(V.TEXTURE_2D,M,0,0,G,Z,R,P),qe.unbindTexture()},this.copyTextureToTexture=function(c,v,M=null,b=null,R=0){c.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),b=arguments[0]||null,c=arguments[1],v=arguments[2],R=arguments[3]||0,M=null);let P,G,Z,W,J,q,$,de,me,Te=c.isCompressedTexture?c.mipmaps[R]:c.image;M!==null?(P=M.max.x-M.min.x,G=M.max.y-M.min.y,Z=M.isBox3?M.max.z-M.min.z:1,W=M.min.x,J=M.min.y,q=M.isBox3?M.min.z:0):(P=Te.width,G=Te.height,Z=Te.depth||1,W=0,J=0,q=0),b!==null?($=b.x,de=b.y,me=b.z):($=0,de=0,me=0);let Ae=Ve.convert(v.format),xe=Ve.convert(v.type),pe;v.isData3DTexture?(D.setTexture3D(v,0),pe=V.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(D.setTexture2DArray(v,0),pe=V.TEXTURE_2D_ARRAY):(D.setTexture2D(v,0),pe=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,v.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,v.unpackAlignment);let ht=V.getParameter(V.UNPACK_ROW_LENGTH),We=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ut=V.getParameter(V.UNPACK_SKIP_PIXELS),Et=V.getParameter(V.UNPACK_SKIP_ROWS),et=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Te.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Te.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,W),V.pixelStorei(V.UNPACK_SKIP_ROWS,J),V.pixelStorei(V.UNPACK_SKIP_IMAGES,q);let _t=c.isDataArrayTexture||c.isData3DTexture,ot=v.isDataArrayTexture||v.isData3DTexture;if(c.isRenderTargetTexture||c.isDepthTexture){let It=Je.get(c),ft=Je.get(v),st=Je.get(It.__renderTarget),Jt=Je.get(ft.__renderTarget);qe.bindFramebuffer(V.READ_FRAMEBUFFER,st.__webglFramebuffer),qe.bindFramebuffer(V.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let cn=0;cn<Z;cn++)_t&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Je.get(c).__webglTexture,R,q+cn),c.isDepthTexture?(ot&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Je.get(v).__webglTexture,R,me+cn),V.blitFramebuffer(W,J,P,G,$,de,P,G,V.DEPTH_BUFFER_BIT,V.NEAREST)):ot?V.copyTexSubImage3D(pe,R,$,de,me+cn,W,J,P,G):V.copyTexSubImage2D(pe,R,$,de,me+cn,W,J,P,G);qe.bindFramebuffer(V.READ_FRAMEBUFFER,null),qe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ot?c.isDataTexture||c.isData3DTexture?V.texSubImage3D(pe,R,$,de,me,P,G,Z,Ae,xe,Te.data):v.isCompressedArrayTexture?V.compressedTexSubImage3D(pe,R,$,de,me,P,G,Z,Ae,Te.data):V.texSubImage3D(pe,R,$,de,me,P,G,Z,Ae,xe,Te):c.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,R,$,de,P,G,Ae,xe,Te.data):c.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,R,$,de,Te.width,Te.height,Ae,Te.data):V.texSubImage2D(V.TEXTURE_2D,R,$,de,P,G,Ae,xe,Te);V.pixelStorei(V.UNPACK_ROW_LENGTH,ht),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,We),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ut),V.pixelStorei(V.UNPACK_SKIP_ROWS,Et),V.pixelStorei(V.UNPACK_SKIP_IMAGES,et),R===0&&v.generateMipmaps&&V.generateMipmap(pe),qe.unbindTexture()},this.copyTextureToTexture3D=function(c,v,M=null,b=null,R=0){return c.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),M=arguments[0]||null,b=arguments[1]||null,c=arguments[2],v=arguments[3],R=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(c,v,M,b,R)},this.initRenderTarget=function(c){Je.get(c).__webglFramebuffer===void 0&&D.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?D.setTextureCube(c,0):c.isData3DTexture?D.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?D.setTexture2DArray(c,0):D.setTexture2D(c,0),qe.unbindTexture()},this.resetState=function(){L=0,B=0,z=null,qe.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var gr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var vr=class extends bn{constructor(e=null,t=1,n=1,s,r,a,o,l,h=zt,u=zt,f,d){super(null,a,o,l,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class extends Vi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pa=new U,Ua=new U,ou=new ct,ar=new ba,sa=new Hi,Ko=new U,lu=new U,ac=class extends pn{constructor(e=new Vt,t=new yi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pa.fromBufferAttribute(t,s-1),Ua.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pa.distanceTo(Ua);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,e.ray.intersectsSphere(sa)===!1)return;ou.copy(s).invert(),ar.copy(e.ray).applyMatrix4(ou);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let y=m,g=x-1;y<g;y+=h){let p=u.getX(y),I=u.getX(y+1),A=ra(this,e,ar,l,p,I);A&&t.push(A)}if(this.isLineLoop){let y=u.getX(x-1),g=u.getX(m),p=ra(this,e,ar,l,y,g);p&&t.push(p)}}else{let m=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let y=m,g=x-1;y<g;y+=h){let p=ra(this,e,ar,l,y,y+1);p&&t.push(p)}if(this.isLineLoop){let y=ra(this,e,ar,l,x-1,m);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ra(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Pa.fromBufferAttribute(a,s),Ua.fromBufferAttribute(a,r),t.distanceSqToSegment(Pa,Ua,Ko,lu)>n)return;Ko.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ko);if(!(l<e.near||l>e.far))return{distance:l,point:lu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var cu=new U,hu=new U,Si=class extends ac{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cu.fromBufferAttribute(t,s),hu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cu.distanceTo(hu);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xr=class extends bn{constructor(e,t,n,s,r,a,o,l,h){super(e,t,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,m=(a-u)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],a=[],o=new U,l=new ct;for(let m=0;m<=e;m++){let x=m/e;s[m]=this.getTangentAt(x,new U)}r[0]=new U,a[0]=new U;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(an(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,x))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(an(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],m*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yr=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,m=h-this.aY;l=d*u-m*f+this.aX,h=d*f+m*u+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oc=class extends yr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,f){let d=(a-r)/h-(o-r)/(h+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,m*=u,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var aa=new U,jo=new zc,$o=new zc,el=new zc,ss=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(aa.subVectors(s[0],s[1]).add(s[0]),h=aa);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=aa),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(f),m),y=Math.pow(f.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(u),m);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),jo.initNonuniformCatmullRom(h.x,f.x,d.x,u.x,x,y,g),$o.initNonuniformCatmullRom(h.y,f.y,d.y,u.y,x,y,g),el.initNonuniformCatmullRom(h.z,f.z,d.z,u.z,x,y,g)}else this.curveType==="catmullrom"&&(jo.initCatmullRom(h.x,f.x,d.x,u.x,this.tension),$o.initCatmullRom(h.y,f.y,d.y,u.y,this.tension),el.initCatmullRom(h.z,f.z,d.z,u.z,this.tension));return n.set(jo.calc(l),$o.calc(l),el.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function l1(i,e){let t=1-i;return t*t*e}function c1(i,e){return 2*(1-i)*i*e}function h1(i,e){return i*i*e}function ur(i,e,t,n){return l1(i,e)+c1(i,t)+h1(i,n)}function u1(i,e){let t=1-i;return t*t*t*e}function f1(i,e){let t=1-i;return 3*t*t*i*e}function d1(i,e){return 3*(1-i)*i*i*e}function p1(i,e){return i*i*i*e}function fr(i,e,t,n,s){return u1(i,e)+f1(i,t)+d1(i,n)+p1(i,s)}var La=class extends Ln{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(e,s.x,r.x,a.x,o.x),fr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends Ln{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(e,s.x,r.x,a.x,o.x),fr(e,s.y,r.y,a.y,o.y),fr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends Ln{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Ln{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Ln{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ur(e,s.x,r.x,a.x),ur(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Ln{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ur(e,s.x,r.x,a.x),ur(e,s.y,r.y,a.y),ur(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(uu(o,l.x,h.x,u.x,f.x),uu(o,l.y,h.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},hc=Object.freeze({__proto__:null,ArcCurve:oc,CatmullRomCurve3:ss,CubicBezierCurve:La,CubicBezierCurve3:lc,EllipseCurve:yr,LineCurve:Oa,LineCurve3:cc,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Ba,SplineCurve:Na}),uc=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let u=l[h];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hc[s.type]().fromJSON(s))}return this}},Ns=class extends uc{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Oa(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fa(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new La(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let h=new yr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ks=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],m=[],x=0,y=[],g=n/2,p=0;I(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(m,2));function I(){let E=new U,H=new U,L=0,B=(t-e)/n;for(let z=0;z<=r;z++){let C=[],T=z/r,F=T*(t-e)+e;for(let K=0;K<=s;K++){let X=K/s,te=X*l+o,he=Math.sin(te),ne=Math.cos(te);H.x=F*he,H.y=-T*n+g,H.z=F*ne,f.push(H.x,H.y,H.z),E.set(he,B,ne).normalize(),d.push(E.x,E.y,E.z),m.push(X,1-T),C.push(x++)}y.push(C)}for(let z=0;z<s;z++)for(let C=0;C<r;C++){let T=y[C][z],F=y[C+1][z],K=y[C+1][z+1],X=y[C][z+1];(e>0||C!==0)&&(u.push(T,F,X),L+=3),(t>0||C!==r-1)&&(u.push(F,K,X),L+=3)}h.addGroup(p,L,0),p+=L}function A(E){let H=x,L=new Re,B=new U,z=0,C=E===!0?e:t,T=E===!0?1:-1;for(let K=1;K<=s;K++)f.push(0,g*T,0),d.push(0,T,0),m.push(.5,.5),x++;let F=x;for(let K=0;K<=s;K++){let te=K/s*l+o,he=Math.cos(te),ne=Math.sin(te);B.x=C*ne,B.y=g*T,B.z=C*he,f.push(B.x,B.y,B.z),d.push(0,T,0),L.x=he*.5+.5,L.y=ne*.5*T+.5,m.push(L.x,L.y),x++}for(let K=0;K<s;K++){let X=H+K,te=F+K;E===!0?u.push(te,te+1,X):u.push(te+1,te,X),z+=3}h.addGroup(p,z,E===!0?1:2),p+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var oa=new U,la=new U,tl=new U,ca=new Li,zs=class extends Vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(xa*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],u=["a","b","c"],f=new Array(3),d={},m=[];for(let x=0;x<l;x+=3){a?(h[0]=a.getX(x),h[1]=a.getX(x+1),h[2]=a.getX(x+2)):(h[0]=x,h[1]=x+1,h[2]=x+2);let{a:y,b:g,c:p}=ca;if(y.fromBufferAttribute(o,h[0]),g.fromBufferAttribute(o,h[1]),p.fromBufferAttribute(o,h[2]),ca.getNormal(tl),f[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let I=0;I<3;I++){let A=(I+1)%3,E=f[I],H=f[A],L=ca[u[I]],B=ca[u[A]],z=`${E}_${H}`,C=`${H}_${E}`;C in d&&d[C]?(tl.dot(d[C].normal)<=r&&(m.push(L.x,L.y,L.z),m.push(B.x,B.y,B.z)),d[C]=null):z in d||(d[z]={index0:h[I],index1:h[A],normal:tl.clone()})}}for(let x in d)if(d[x]){let{index0:y,index1:g}=d[x];oa.fromBufferAttribute(o,y),la.fromBufferAttribute(o,g),m.push(oa.x,oa.y,oa.z),m.push(la.x,la.y,la.z)}this.setAttribute("position",new lt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Sr=class extends Ns{constructor(e){super(e),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ns().fromJSON(s))}return this}},m1={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Vu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h,u,f,d,m;if(n&&(r=S1(i,e,r,t)),i.length>80*t){o=h=i[0],l=u=i[1];for(let x=t;x<s;x+=t)f=i[x],d=i[x+1],f<o&&(o=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d);m=Math.max(h-o,u-l),m=m!==0?32767/m:0}return Mr(r,a,t,o,l,m,0),a}};function Vu(i,e,t,n,s){let r,a;if(s===_1(i,e,t,n)>0)for(r=e;r<t;r+=n)a=fu(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=fu(r,i[r],i[r+1],a);return a&&$a(a,a.next)&&(Er(a),a=a.next),a}function rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($a(t,t.next)||Wt(t.prev,t,t.next)===0)){if(Er(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Mr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&b1(i,n,s,r);let o=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,r?v1(i,n,s,r):g1(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(h.i/t|0),Er(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=x1(rs(i),e,t),Mr(i,e,t,n,s,r,2)):a===2&&y1(i,e,t,n,s,r):Mr(rs(i),e,t,n,s,r,1);break}}}function g1(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,h=n.y,u=s<r?s<a?s:a:r<a?r:a,f=o<l?o<h?o:h:l<h?l:h,d=s>r?s>a?s:a:r>a?r:a,m=o>l?o>h?o:h:l>h?l:h,x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=d&&x.y>=f&&x.y<=m&&Ds(s,o,r,l,a,h,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function v1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Wt(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,u=s.y,f=r.y,d=a.y,m=o<l?o<h?o:h:l<h?l:h,x=u<f?u<d?u:d:f<d?f:d,y=o>l?o>h?o:h:l>h?l:h,g=u>f?u>d?u:d:f>d?f:d,p=fc(m,x,e,t,n),I=fc(y,g,e,t,n),A=i.prevZ,E=i.nextZ;for(;A&&A.z>=p&&E&&E.z<=I;){if(A.x>=m&&A.x<=y&&A.y>=x&&A.y<=g&&A!==s&&A!==a&&Ds(o,u,l,f,h,d,A.x,A.y)&&Wt(A.prev,A,A.next)>=0||(A=A.prevZ,E.x>=m&&E.x<=y&&E.y>=x&&E.y<=g&&E!==s&&E!==a&&Ds(o,u,l,f,h,d,E.x,E.y)&&Wt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;A&&A.z>=p;){if(A.x>=m&&A.x<=y&&A.y>=x&&A.y<=g&&A!==s&&A!==a&&Ds(o,u,l,f,h,d,A.x,A.y)&&Wt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;E&&E.z<=I;){if(E.x>=m&&E.x<=y&&E.y>=x&&E.y<=g&&E!==s&&E!==a&&Ds(o,u,l,f,h,d,E.x,E.y)&&Wt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function x1(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!$a(s,r)&&Gu(s,n,n.next,r)&&wr(s,r)&&wr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Er(n),Er(n.next),n=i=r),n=n.next}while(n!==i);return rs(n)}function y1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&R1(a,o)){let l=Wu(a,o);a=rs(a,a.next),l=rs(l,l.next),Mr(a,e,t,n,s,r,0),Mr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function S1(i,e,t,n){let s=[],r,a,o,l,h;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,h=Vu(i,o,l,n,!1),h===h.next&&(h.steiner=!0),s.push(C1(h));for(s.sort(M1),r=0;r<s.length;r++)t=w1(s[r],t);return t}function M1(i,e){return i.x-e.x}function w1(i,e){let t=E1(i,e);if(!t)return e;let n=Wu(t,i);return rs(n,n.next),rs(t,t.next)}function E1(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,h=s.y,u=1/0,f;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ds(a<h?r:n,a,l,h,a<h?n:r,a,t.x,t.y)&&(f=Math.abs(a-t.y)/(r-t.x),wr(t,i)&&(f<u||f===u&&(t.x>s.x||t.x===s.x&&A1(s,t)))&&(s=t,u=f)),t=t.next;while(t!==o);return s}function A1(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function b1(i,e,t,n){let s=i;do s.z===0&&(s.z=fc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,T1(s)}function T1(i){let e,t,n,s,r,a,o,l,h=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<h&&(o++,n=n.nextZ,!!n);e++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,h*=2}while(a>1);return i}function fc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function C1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ds(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function R1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!I1(i,e)&&(wr(i,e)&&wr(e,i)&&D1(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||$a(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $a(i,e){return i.x===e.x&&i.y===e.y}function Gu(i,e,t,n){let s=ua(Wt(i,e,t)),r=ua(Wt(i,e,n)),a=ua(Wt(t,n,i)),o=ua(Wt(t,n,e));return!!(s!==r&&a!==o||s===0&&ha(i,t,e)||r===0&&ha(i,n,e)||a===0&&ha(t,i,n)||o===0&&ha(t,e,n))}function ha(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ua(i){return i>0?1:i<0?-1:0}function I1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wr(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function D1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wu(i,e){let t=new dc(i.i,i.x,i.y),n=new dc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fu(i,e,t,n){let s=new dc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var dr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];du(e),pu(n,e);let a=e.length;t.forEach(du);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,pu(n,t[l]);let o=m1.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function du(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function pu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ka=class i extends Vt{constructor(e=new Sr([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let u=0;u<e.length;u++)h(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(r,3)),this.setAttribute("uv",new lt(a,2));function h(u){let f=s.length/3,d=u.extractPoints(t),m=d.shape,x=d.holes;dr.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=x.length;g<p;g++){let I=x[g];dr.isClockWise(I)===!0&&(x[g]=I.reverse())}let y=dr.triangulateShape(m,x);for(let g=0,p=x.length;g<p;g++){let I=x[g];m=m.concat(I)}for(let g=0,p=m.length;g<p;g++){let I=m[g];s.push(I.x,I.y,0),r.push(0,0,1),a.push(I.x,I.y)}for(let g=0,p=y.length;g<p;g++){let I=y[g],A=I[0]+f,E=I[1]+f,H=I[2]+f;n.push(A,E,H),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return P1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function P1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Hs=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,u=[],f=new U,d=new U,m=[],x=[],y=[],g=[];for(let p=0;p<=n;p++){let I=[],A=p/n,E=0;p===0&&a===0?E=.5/t:p===n&&l===Math.PI&&(E=-.5/t);for(let H=0;H<=t;H++){let L=H/t;f.x=-e*Math.cos(s+L*r)*Math.sin(a+A*o),f.y=e*Math.cos(a+A*o),f.z=e*Math.sin(s+L*r)*Math.sin(a+A*o),x.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),g.push(L+E,1-A),I.push(h++)}u.push(I)}for(let p=0;p<n;p++)for(let I=0;I<t;I++){let A=u[p][I+1],E=u[p][I],H=u[p+1][I],L=u[p+1][I+1];(p!==0||a>0)&&m.push(A,E,L),(p!==n-1||l<Math.PI)&&m.push(E,H,L)}this.setIndex(m),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var za=class i extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],h=[],u=new U,f=new U,d=new U;for(let m=0;m<=n;m++)for(let x=0;x<=s;x++){let y=x/s*r,g=m/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),o.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),h.push(x/s),h.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=s;x++){let y=(s+1)*m+x-1,g=(s+1)*(m-1)+x-1,p=(s+1)*(m-1)+x,I=(s+1)*m+x;a.push(y,g,I),a.push(g,p,I)}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ha=class i extends Vt{constructor(e=new Ba(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,h=new Re,u=new U,f=[],d=[],m=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(m,2));function y(){for(let A=0;A<t;A++)g(A);g(r===!1?t:0),I(),p()}function g(A){u=e.getPointAt(A/t,u);let E=a.normals[A],H=a.binormals[A];for(let L=0;L<=s;L++){let B=L/s*Math.PI*2,z=Math.sin(B),C=-Math.cos(B);l.x=C*E.x+z*H.x,l.y=C*E.y+z*H.y,l.z=C*E.z+z*H.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let A=1;A<=t;A++)for(let E=1;E<=s;E++){let H=(s+1)*(A-1)+(E-1),L=(s+1)*A+(E-1),B=(s+1)*A+E,z=(s+1)*(A-1)+E;x.push(H,L,z),x.push(L,B,z)}}function I(){for(let A=0;A<=t;A++)for(let E=0;E<=s;E++)h.x=A/t,h.y=E/s,m.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new hc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Va=class extends Ft{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},vt=class extends Vi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vs=class extends vt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function fa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function U1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pc=class extends Gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:r=e,o=2*t-n;break;case ph:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:a=e,l=2*n-t;break;case ph:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),y=x*x,g=y*x,p=-d*g+2*d*y-d*x,I=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*x+1,A=(-1-m)*g+(1.5+m)*y+.5*x,E=m*g-m*y;for(let H=0;H!==o;++H)r[H]=p*a[u+H]+I*a[h+H]+A*a[l+H]+E*a[f+H];return r}},mc=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==o;++d)r[d]=a[h+d]*f+a[l+d]*u;return r}},gc=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(t,this.TimeBufferType),this.values=fa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Vl:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Vl;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&U1(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,m=f+n;for(let x=0;x!==n;++x){let y=t[f+x];if(y!==t[d+x]||y!==t[m+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Vl;var as=class extends qn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ya;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends qn{};vc.prototype.ValueTypeName="color";var xc=class extends qn{};xc.prototype.ValueTypeName="number";var yc=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),h=e*o;for(let u=h+o;h!==u;h+=4)Wn.slerpFlat(r,0,a,h-o,a,h,l);return r}},Ga=class extends qn{InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends qn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ya;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends qn{};Sc.prototype.ValueTypeName="vector";var mu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Mc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let m=h[f],x=h[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}},L1=new Mc,Ar=class{constructor(e){this.manager=e!==void 0?e:L1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var hi={},wc=class extends Error{constructor(e,t){super(e),this.response=t}},Ec=class extends Ar{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=mu.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(hi[e]!==void 0){hi[e].push({onLoad:t,onProgress:n,onError:s});return}hi[e]=[],hi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let u=hi[e],f=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),m=d?parseInt(d):0,x=m!==0,y=0,g=new ReadableStream({start(p){I();function I(){f.read().then(({done:A,value:E})=>{if(A)p.close();else{y+=E.byteLength;let H=new ProgressEvent("progress",{lengthComputable:x,loaded:y,total:m});for(let L=0,B=u.length;L<B;L++){let z=u[L];z.onProgress&&z.onProgress(H)}p.enqueue(E),I()}},A=>{p.error(A)})}}});return new Response(g)}else throw new wc(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return h.json();default:if(o===void 0)return h.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(d);return h.arrayBuffer().then(x=>m.decode(x))}}}).then(h=>{mu.add(e,h);let u=hi[e];delete hi[e];for(let f=0,d=u.length;f<d;f++){let m=u[f];m.onLoad&&m.onLoad(h)}}).catch(h=>{let u=hi[e];if(u===void 0)throw this.manager.itemError(e),h;delete hi[e];for(let f=0,d=u.length;f<d;f++){let m=u[f];m.onError&&m.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Wa=class extends Ar{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new vr,o=new Ec(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let h;try{h=r.parse(l)}catch(u){if(s!==void 0)s(u);else{console.error(u);return}}h.image!==void 0?a.image=h.image:h.data!==void 0&&(a.image.width=h.width,a.image.height=h.height,a.image.data=h.data),a.wrapS=h.wrapS!==void 0?h.wrapS:An,a.wrapT=h.wrapT!==void 0?h.wrapT:An,a.magFilter=h.magFilter!==void 0?h.magFilter:Nt,a.minFilter=h.minFilter!==void 0?h.minFilter:Nt,a.anisotropy=h.anisotropy!==void 0?h.anisotropy:1,h.colorSpace!==void 0&&(a.colorSpace=h.colorSpace),h.flipY!==void 0&&(a.flipY=h.flipY),h.format!==void 0&&(a.format=h.format),h.type!==void 0&&(a.type=h.type),h.mipmaps!==void 0&&(a.mipmaps=h.mipmaps,a.minFilter=Oi),h.mipmapCount===1&&(a.minFilter=Nt),h.generateMipmaps!==void 0&&(a.generateMipmaps=h.generateMipmaps),a.needsUpdate=!0,t&&t(a,h)},n,s),a}};var br=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qa=class extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nl=new ct,gu=new U,vu=new U,qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(gu),vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vu),t.updateMatrixWorld(),nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var xu=new ct,or=new U,il=new U,Ac=class extends qa{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),or.setFromMatrixPosition(e.matrixWorld),n.position.copy(or),il.copy(n.position),il.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(il),n.updateMatrixWorld(),s.makeTranslation(-or.x,-or.y,-or.z),xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xu)}},Ja=class extends br{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ac}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},bc=class extends qa{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new bc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=yu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function yu(){return performance.now()}var Hc="\\[\\]\\.:\\/",O1=new RegExp("["+Hc+"]","g"),Vc="[^"+Hc+"]",F1="[^"+Hc.replace("\\.","")+"]",B1=/((?:WC+[\/:])*)/.source.replace("WC",Vc),N1=/(WCOD+)?/.source.replace("WCOD",F1),k1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),z1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),H1=new RegExp("^"+B1+N1+k1+z1+"$"),V1=["material","materials","bones","map"],Tc=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O1,"")}static parseTrackName(e){let t=H1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);V1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Tc;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gv=new Float32Array(1);var Ya=class extends Si{constructor(e=10,t=10,n=4473924,s=8947848){n=new $e(n),s=new $e(s);let r=t/2,a=e/t,o=e/2,l=[],h=[];for(let d=0,m=0,x=-o;d<=t;d++,x+=a){l.push(-o,0,x,o,0,x),l.push(x,0,-o,x,0,o);let y=d===r?n:s;y.toArray(h,m),m+=3,y.toArray(h,m),m+=3,y.toArray(h,m),m+=3,y.toArray(h,m),m+=3}let u=new Vt;u.setAttribute("position",new lt(l,3)),u.setAttribute("color",new lt(h,3));let f=new yi({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ws}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ws);var W1="1.1.18";function qu(i,e,t){return Math.max(i,Math.min(e,t))}function Q1(i,e,t){return(1-t)*i+t*e}function q1(i,e,t,n){return Q1(i,e,1-Math.exp(-t*n))}function J1(i,e){return(i%e+e)%e}var X1=class{constructor(){Xe(this,"isRunning",!1);Xe(this,"value",0);Xe(this,"from",0);Xe(this,"to",0);Xe(this,"currentTime",0);Xe(this,"lerp");Xe(this,"duration");Xe(this,"easing");Xe(this,"onUpdate")}advance(i){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=i;let t=qu(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=q1(this.value,this.to,this.lerp*60,i),Math.round(this.value)===this.to&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(i,e,{lerp:t,duration:n,easing:s,onStart:r,onUpdate:a}){this.from=this.value=i,this.to=e,this.lerp=t,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=a}};function Y1(i,e){let t;return function(...n){let s=this;clearTimeout(t),t=setTimeout(()=>{t=void 0,i.apply(s,n)},e)}}var Z1=class{constructor(i,e,{autoResize:t=!0,debounce:n=250}={}){Xe(this,"width",0);Xe(this,"height",0);Xe(this,"scrollHeight",0);Xe(this,"scrollWidth",0);Xe(this,"debouncedResize");Xe(this,"wrapperResizeObserver");Xe(this,"contentResizeObserver");Xe(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Xe(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Xe(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=i,this.content=e,t&&(this.debouncedResize=Y1(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Ju=class{constructor(){Xe(this,"events",{})}emit(i,...e){let t=this.events[i]||[];for(let n=0,s=t.length;n<s;n++)t[n]?.(...e)}on(i,e){return this.events[i]?.push(e)||(this.events[i]=[e]),()=>{this.events[i]=this.events[i]?.filter(t=>e!==t)}}off(i,e){this.events[i]=this.events[i]?.filter(t=>e!==t)}destroy(){this.events={}}},Qu=100/6,Qi={passive:!1},K1=class{constructor(i,e={wheelMultiplier:1,touchMultiplier:1}){Xe(this,"touchStart",{x:0,y:0});Xe(this,"lastDelta",{x:0,y:0});Xe(this,"window",{width:0,height:0});Xe(this,"emitter",new Ju);Xe(this,"onTouchStart",i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})});Xe(this,"onTouchMove",i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i,n=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})});Xe(this,"onTouchEnd",i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})});Xe(this,"onWheel",i=>{let{deltaX:e,deltaY:t,deltaMode:n}=i,s=n===1?Qu:n===2?this.window.width:1,r=n===1?Qu:n===2?this.window.height:1;e*=s,t*=r,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:i})});Xe(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=i,this.options=e,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Qi),this.element.addEventListener("touchstart",this.onTouchStart,Qi),this.element.addEventListener("touchmove",this.onTouchMove,Qi),this.element.addEventListener("touchend",this.onTouchEnd,Qi)}on(i,e){return this.emitter.on(i,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,Qi),this.element.removeEventListener("touchstart",this.onTouchStart,Qi),this.element.removeEventListener("touchmove",this.onTouchMove,Qi),this.element.removeEventListener("touchend",this.onTouchEnd,Qi)}},Xu=class{constructor({wrapper:i=window,content:e=document.documentElement,eventsTarget:t=i,smoothWheel:n=!0,syncTouch:s=!1,syncTouchLerp:r=.075,touchInertiaMultiplier:a=35,duration:o,easing:l=H=>Math.min(1,1.001-Math.pow(2,-10*H)),lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:d="vertical",touchMultiplier:m=1,wheelMultiplier:x=1,autoResize:y=!0,prevent:g,virtualScroll:p,overscroll:I=!0,autoRaf:A=!1,__experimental__naiveDimensions:E=!1}={}){Xe(this,"_isScrolling",!1);Xe(this,"_isStopped",!1);Xe(this,"_isLocked",!1);Xe(this,"_preventNextNativeScrollEvent",!1);Xe(this,"_resetVelocityTimeout",null);Xe(this,"__rafID",null);Xe(this,"isTouching");Xe(this,"time",0);Xe(this,"userData",{});Xe(this,"lastVelocity",0);Xe(this,"velocity",0);Xe(this,"direction",0);Xe(this,"options");Xe(this,"targetScroll");Xe(this,"animatedScroll");Xe(this,"animate",new X1);Xe(this,"emitter",new Ju);Xe(this,"dimensions");Xe(this,"virtualScroll");Xe(this,"onPointerDown",i=>{i.button===1&&this.reset()});Xe(this,"onVirtualScroll",i=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(i)===!1)return;let{deltaX:e,deltaY:t,event:n}=i;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:t,event:n}),n.ctrlKey||n.lenisStopPropagation)return;let s=n.type.includes("touch"),r=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";let a=e===0&&t===0;if(this.options.syncTouch&&s&&n.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.reset();return}let l=this.options.gestureOrientation==="vertical"&&t===0||this.options.gestureOrientation==="horizontal"&&e===0;if(a||l)return;let h=n.composedPath();h=h.slice(0,h.indexOf(this.rootElement));let u=this.options.prevent;if(h.find(g=>g instanceof HTMLElement&&(typeof u=="function"&&u?.(g)||g.hasAttribute?.("data-lenis-prevent")||s&&g.hasAttribute?.("data-lenis-prevent-touch")||r&&g.hasAttribute?.("data-lenis-prevent-wheel"))))return;if(this.isStopped||this.isLocked){n.preventDefault();return}if(!(this.options.syncTouch&&s||this.options.smoothWheel&&r)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let d=t;this.options.gestureOrientation==="both"?d=Math.abs(t)>Math.abs(e)?t:e:this.options.gestureOrientation==="horizontal"&&(d=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&t>0||this.animatedScroll===this.limit&&t<0))&&(n.lenisStopPropagation=!0),n.preventDefault();let m=s&&this.options.syncTouch,y=s&&n.type==="touchend"&&Math.abs(d)>5;y&&(d=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+d,{programmatic:!1,...m?{lerp:y?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Xe(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let i=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-i,this.direction=Math.sign(this.animatedScroll-i),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});Xe(this,"raf",i=>{let e=i-(this.time||i);this.time=i,this.animate.advance(e*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))});window.lenisVersion=W1,(!i||i===document.documentElement||i===document.body)&&(i=window),this.options={wrapper:i,content:e,eventsTarget:t,smoothWheel:n,syncTouch:s,syncTouchLerp:r,touchInertiaMultiplier:a,duration:o,easing:l,lerp:h,infinite:u,gestureOrientation:d,orientation:f,touchMultiplier:m,wheelMultiplier:x,autoResize:y,prevent:g,virtualScroll:p,overscroll:I,autoRaf:A,__experimental__naiveDimensions:E},this.dimensions=new Z1(i,e,{autoResize:y}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new K1(t,{touchMultiplier:m,wheelMultiplier:x}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(i,e){return this.emitter.on(i,e)}off(i,e){return this.emitter.off(i,e)}setScroll(i){this.isHorizontal?this.rootElement.scrollLeft=i:this.rootElement.scrollTop=i}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.reset(),this.isStopped=!1)}stop(){this.isStopped||(this.reset(),this.isStopped=!0)}scrollTo(i,{offset:e=0,immediate:t=!1,lock:n=!1,duration:s=this.options.duration,easing:r=this.options.easing,lerp:a=this.options.lerp,onStart:o,onComplete:l,force:h=!1,programmatic:u=!0,userData:f}={}){if(!((this.isStopped||this.isLocked)&&!h)){if(typeof i=="string"&&["top","left","start"].includes(i))i=0;else if(typeof i=="string"&&["bottom","right","end"].includes(i))i=this.limit;else{let d;if(typeof i=="string"?d=document.querySelector(i):i instanceof HTMLElement&&i?.nodeType&&(d=i),d){if(this.options.wrapper!==window){let x=this.rootElement.getBoundingClientRect();e-=this.isHorizontal?x.left:x.top}let m=d.getBoundingClientRect();i=(this.isHorizontal?m.left:m.top)+this.animatedScroll}}if(typeof i=="number"){if(i+=e,i=Math.round(i),this.options.infinite?u&&(this.targetScroll=this.animatedScroll=this.scroll):i=qu(0,i,this.limit),i===this.targetScroll){o?.(this),l?.(this);return}if(this.userData=f??{},t){this.animatedScroll=this.targetScroll=i,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={};return}u||(this.targetScroll=i),this.animate.fromTo(this.animatedScroll,i,{duration:s,easing:r,lerp:a,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",o?.(this)},onUpdate:(d,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=d-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=d,this.setScroll(this.scroll),u&&(this.targetScroll=d),m||this.emit(),m&&(this.reset(),this.emit(),l?.(this),this.userData={},this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?J1(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(i){this._isScrolling!==i&&(this._isScrolling=i,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(i){this._isStopped!==i&&(this._isStopped=i,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(i){this._isLocked!==i&&(this._isLocked=i,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let i="lenis";return this.isStopped&&(i+=" lenis-stopped"),this.isLocked&&(i+=" lenis-locked"),this.isScrolling&&(i+=" lenis-scrolling"),this.isScrolling==="smooth"&&(i+=" lenis-smooth"),i}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};var Ir=new U;function On(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ir.copy(e),Ir[n]=0,Ir.normalize();let h=.5*a/(a+o),u=1-Ir.angleTo(i)/l;return Math.sign(Ir[t])===1?u*h:o/(a+o)+h+h*(1-u)}var eo=class extends Qn{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new U,l=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new U,y=.5/s;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(o.fromArray(u,g),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),u[g+0]=h.x*Math.sign(o.x)+l.x*r,u[g+1]=h.y*Math.sign(o.y)+l.y*r,u[g+2]=h.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/m)){case 0:x.set(1,0,0),d[p+0]=On(x,l,"z","y",r,n),d[p+1]=1-On(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[p+0]=1-On(x,l,"z","y",r,n),d[p+1]=1-On(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[p+0]=1-On(x,l,"x","z",r,e),d[p+1]=On(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[p+0]=1-On(x,l,"x","z",r,e),d[p+1]=1-On(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[p+0]=1-On(x,l,"x","y",r,e),d[p+1]=1-On(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[p+0]=On(x,l,"x","y",r,e),d[p+1]=1-On(x,l,"y","x",r,t);break}}};var Fn=Uint8Array,Js=Uint16Array,j1=Int32Array,Yu=new Fn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Zu=new Fn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),$1=new Fn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ku=function(i,e){for(var t=new Js(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new j1(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},ju=Ku(Yu,2),$u=ju.b,ev=ju.r;$u[28]=258,ev[258]=28;var ef=Ku(Zu,0),tv=ef.b,$v=ef.r,Qc=new Js(32768);for(Dt=0;Dt<32768;++Dt)wi=(Dt&43690)>>1|(Dt&21845)<<1,wi=(wi&52428)>>2|(wi&13107)<<2,wi=(wi&61680)>>4|(wi&3855)<<4,Qc[Dt]=((wi&65280)>>8|(wi&255)<<8)>>1;var wi,Dt,Dr=function(i,e,t){for(var n=i.length,s=0,r=new Js(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Js(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Js(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var h=s<<4|i[s],u=e-i[s],f=a[i[s]-1]++<<u,d=f|(1<<u)-1;f<=d;++f)o[Qc[f]>>l]=h}else for(o=new Js(n),s=0;s<n;++s)i[s]&&(o[s]=Qc[a[i[s]-1]++]>>15-i[s]);return o},_r=new Fn(288);for(Dt=0;Dt<144;++Dt)_r[Dt]=8;var Dt;for(Dt=144;Dt<256;++Dt)_r[Dt]=9;var Dt;for(Dt=256;Dt<280;++Dt)_r[Dt]=7;var Dt;for(Dt=280;Dt<288;++Dt)_r[Dt]=8;var Dt,tf=new Fn(32);for(Dt=0;Dt<32;++Dt)tf[Dt]=5;var Dt;var nv=Dr(_r,9,1);var iv=Dr(tf,5,1),Gc=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Jn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Wc=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},sv=function(i){return(i+7)/8|0},rv=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Fn(i.subarray(e,t))};var av=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Xn=function(i,e,t){var n=new Error(e||av[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Xn),!t)throw n;return n},ov=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Fn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Fn(s*3));var h=function(Mt){var ke=t.length;if(Mt>ke){var Ke=new Fn(Math.max(ke*2,Mt));Ke.set(t),t=Ke}},u=e.f||0,f=e.p||0,d=e.b||0,m=e.l,x=e.d,y=e.m,g=e.n,p=s*8;do{if(!m){u=Jn(i,f,1);var I=Jn(i,f+1,3);if(f+=3,I)if(I==1)m=nv,x=iv,y=9,g=5;else if(I==2){var L=Jn(i,f,31)+257,B=Jn(i,f+10,15)+4,z=L+Jn(i,f+5,31)+1;f+=14;for(var C=new Fn(z),T=new Fn(19),F=0;F<B;++F)T[$1[F]]=Jn(i,f+F*3,7);f+=B*3;for(var K=Gc(T),X=(1<<K)-1,te=Dr(T,K,1),F=0;F<z;){var he=te[Jn(i,f,X)];f+=he&15;var A=he>>4;if(A<16)C[F++]=A;else{var ne=0,ve=0;for(A==16?(ve=3+Jn(i,f,3),f+=2,ne=C[F-1]):A==17?(ve=3+Jn(i,f,7),f+=3):A==18&&(ve=11+Jn(i,f,127),f+=7);ve--;)C[F++]=ne}}var ie=C.subarray(0,L),be=C.subarray(L);y=Gc(ie),g=Gc(be),m=Dr(ie,y,1),x=Dr(be,g,1)}else Xn(1);else{var A=sv(f)+4,E=i[A-4]|i[A-3]<<8,H=A+E;if(H>s){l&&Xn(0);break}o&&h(d+E),t.set(i.subarray(A,H),d),e.b=d+=E,e.p=f=H*8,e.f=u;continue}if(f>p){l&&Xn(0);break}}o&&h(d+131072);for(var Y=(1<<y)-1,Oe=(1<<g)-1,Ze=f;;Ze=f){var ne=m[Wc(i,f)&Y],xt=ne>>4;if(f+=ne&15,f>p){l&&Xn(0);break}if(ne||Xn(2),xt<256)t[d++]=xt;else if(xt==256){Ze=f,m=null;break}else{var re=xt-254;if(xt>264){var F=xt-257,ge=Yu[F];re=Jn(i,f,(1<<ge)-1)+$u[F],f+=ge}var Ee=x[Wc(i,f)&Oe],Me=Ee>>4;Ee||Xn(3),f+=Ee&15;var be=tv[Me];if(Me>3){var ge=Zu[Me];be+=Wc(i,f)&(1<<ge)-1,f+=ge}if(f>p){l&&Xn(0);break}o&&h(d+131072);var Ge=d+re;if(d<be){var je=r-be,at=Math.min(be,Ge);for(je+d<0&&Xn(3);d<at;++d)t[d]=n[je+d]}for(;d<Ge;++d)t[d]=t[d-be]}}e.l=m,e.p=Ze,e.b=d,e.f=u,m&&(u=1,e.m=y,e.d=x,e.n=g)}while(!u);return d!=t.length&&a?rv(t,0,d):t.subarray(0,d)};var lv=new Fn(0);var cv=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Xn(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&Xn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Pr(i,e){return ov(i.subarray(cv(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var hv=typeof TextDecoder<"u"&&new TextDecoder,uv=0;try{hv.decode(lv,{stream:!0}),uv=1}catch{}var to=class extends Wa{constructor(e){super(e),this.type=Kt}parse(e){let C=Math.pow(2.7182818,2.2);function T(c,v){let M=0;for(let R=0;R<65536;++R)(R==0||c[R>>3]&1<<(R&7))&&(v[M++]=R);let b=M-1;for(;M<65536;)v[M++]=0;return b}function F(c){for(let v=0;v<16384;v++)c[v]={},c[v].len=0,c[v].lit=0,c[v].p=null}let K={l:0,c:0,lc:0};function X(c,v,M,b,R){for(;M<c;)v=v<<8|Be(b,R),M+=8;M-=c,K.l=v>>M&(1<<c)-1,K.c=v,K.lc=M}let te=new Array(59);function he(c){for(let M=0;M<=58;++M)te[M]=0;for(let M=0;M<65537;++M)te[c[M]]+=1;let v=0;for(let M=58;M>0;--M){let b=v+te[M]>>1;te[M]=v,v=b}for(let M=0;M<65537;++M){let b=c[M];b>0&&(c[M]=b|te[b]++<<6)}}function ne(c,v,M,b,R,P){let G=v,Z=0,W=0;for(;b<=R;b++){if(G.value-v.value>M)return!1;X(6,Z,W,c,G);let J=K.l;if(Z=K.c,W=K.lc,P[b]=J,J==63){if(G.value-v.value>M)throw new Error("Something wrong with hufUnpackEncTable");X(8,Z,W,c,G);let q=K.l+6;if(Z=K.c,W=K.lc,b+q>R+1)throw new Error("Something wrong with hufUnpackEncTable");for(;q--;)P[b++]=0;b--}else if(J>=59){let q=J-59+2;if(b+q>R+1)throw new Error("Something wrong with hufUnpackEncTable");for(;q--;)P[b++]=0;b--}}he(P)}function ve(c){return c&63}function ie(c){return c>>6}function be(c,v,M,b){for(;v<=M;v++){let R=ie(c[v]),P=ve(c[v]);if(R>>P)throw new Error("Invalid table entry");if(P>14){let G=b[R>>P-14];if(G.len)throw new Error("Invalid table entry");if(G.lit++,G.p){let Z=G.p;G.p=new Array(G.lit);for(let W=0;W<G.lit-1;++W)G.p[W]=Z[W]}else G.p=new Array(1);G.p[G.lit-1]=v}else if(P){let G=0;for(let Z=1<<14-P;Z>0;Z--){let W=b[(R<<14-P)+G];if(W.len||W.p)throw new Error("Invalid table entry");W.len=P,W.lit=v,G++}}}return!0}let Y={c:0,lc:0};function Oe(c,v,M,b){c=c<<8|Be(M,b),v+=8,Y.c=c,Y.lc=v}let Ze={c:0,lc:0};function xt(c,v,M,b,R,P,G,Z,W){if(c==v){b<8&&(Oe(M,b,R,P),M=Y.c,b=Y.lc),b-=8;let J=M>>b;if(J=new Uint8Array([J])[0],Z.value+J>W)return!1;let q=G[Z.value-1];for(;J-- >0;)G[Z.value++]=q}else if(Z.value<W)G[Z.value++]=c;else return!1;Ze.c=M,Ze.lc=b}function re(c){return c&65535}function ge(c){let v=re(c);return v>32767?v-65536:v}let Ee={a:0,b:0};function Me(c,v){let M=ge(c),R=ge(v),P=M+(R&1)+(R>>1),G=P,Z=P-R;Ee.a=G,Ee.b=Z}function Ge(c,v){let M=re(c),b=re(v),R=M-(b>>1)&65535,P=b+R-32768&65535;Ee.a=P,Ee.b=R}function je(c,v,M,b,R,P,G){let Z=G<16384,W=M>R?R:M,J=1,q,$;for(;J<=W;)J<<=1;for(J>>=1,q=J,J>>=1;J>=1;){$=0;let de=$+P*(R-q),me=P*J,Te=P*q,Ae=b*J,xe=b*q,pe,ht,We,ut;for(;$<=de;$+=Te){let Et=$,et=$+b*(M-q);for(;Et<=et;Et+=xe){let _t=Et+Ae,ot=Et+me,It=ot+Ae;Z?(Me(c[Et+v],c[ot+v]),pe=Ee.a,We=Ee.b,Me(c[_t+v],c[It+v]),ht=Ee.a,ut=Ee.b,Me(pe,ht),c[Et+v]=Ee.a,c[_t+v]=Ee.b,Me(We,ut),c[ot+v]=Ee.a,c[It+v]=Ee.b):(Ge(c[Et+v],c[ot+v]),pe=Ee.a,We=Ee.b,Ge(c[_t+v],c[It+v]),ht=Ee.a,ut=Ee.b,Ge(pe,ht),c[Et+v]=Ee.a,c[_t+v]=Ee.b,Ge(We,ut),c[ot+v]=Ee.a,c[It+v]=Ee.b)}if(M&J){let _t=Et+me;Z?Me(c[Et+v],c[_t+v]):Ge(c[Et+v],c[_t+v]),pe=Ee.a,c[_t+v]=Ee.b,c[Et+v]=pe}}if(R&J){let Et=$,et=$+b*(M-q);for(;Et<=et;Et+=xe){let _t=Et+Ae;Z?Me(c[Et+v],c[_t+v]):Ge(c[Et+v],c[_t+v]),pe=Ee.a,c[_t+v]=Ee.b,c[Et+v]=pe}}q=J,J>>=1}return $}function at(c,v,M,b,R,P,G,Z,W){let J=0,q=0,$=G,de=Math.trunc(b.value+(R+7)/8);for(;b.value<de;)for(Oe(J,q,M,b),J=Y.c,q=Y.lc;q>=14;){let Te=J>>q-14&16383,Ae=v[Te];if(Ae.len)q-=Ae.len,xt(Ae.lit,P,J,q,M,b,Z,W,$),J=Ze.c,q=Ze.lc;else{if(!Ae.p)throw new Error("hufDecode issues");let xe;for(xe=0;xe<Ae.lit;xe++){let pe=ve(c[Ae.p[xe]]);for(;q<pe&&b.value<de;)Oe(J,q,M,b),J=Y.c,q=Y.lc;if(q>=pe&&ie(c[Ae.p[xe]])==(J>>q-pe&(1<<pe)-1)){q-=pe,xt(Ae.p[xe],P,J,q,M,b,Z,W,$),J=Ze.c,q=Ze.lc;break}}if(xe==Ae.lit)throw new Error("hufDecode issues")}}let me=8-R&7;for(J>>=me,q-=me;q>0;){let Te=v[J<<14-q&16383];if(Te.len)q-=Te.len,xt(Te.lit,P,J,q,M,b,Z,W,$),J=Ze.c,q=Ze.lc;else throw new Error("hufDecode issues")}return!0}function Mt(c,v,M,b,R,P){let G={value:0},Z=M.value,W=Fe(v,M),J=Fe(v,M);M.value+=4;let q=Fe(v,M);if(M.value+=4,W<0||W>=65537||J<0||J>=65537)throw new Error("Something wrong with HUF_ENCSIZE");let $=new Array(65537),de=new Array(16384);F(de);let me=b-(M.value-Z);if(ne(c,M,me,W,J,$),q>8*(b-(M.value-Z)))throw new Error("Something wrong with hufUncompress");be($,W,J,de),at($,de,c,M,q,J,P,R,G)}function ke(c,v,M){for(let b=0;b<M;++b)v[b]=c[v[b]]}function Ke(c){for(let v=1;v<c.length;v++){let M=c[v-1]+c[v]-128;c[v]=M}}function V(c,v){let M=0,b=Math.floor((c.length+1)/2),R=0,P=c.length-1;for(;!(R>P||(v[R++]=c[M++],R>P));)v[R++]=c[b++]}function we(c){let v=c.byteLength,M=new Array,b=0,R=new DataView(c);for(;v>0;){let P=R.getInt8(b++);if(P<0){let G=-P;v-=G+1;for(let Z=0;Z<G;Z++)M.push(R.getUint8(b++))}else{let G=P;v-=2;let Z=R.getUint8(b++);for(let W=0;W<G+1;W++)M.push(Z)}}return M}function yt(c,v,M,b,R,P){let G=new DataView(P.buffer),Z=M[c.idx[0]].width,W=M[c.idx[0]].height,J=3,q=Math.floor(Z/8),$=Math.ceil(Z/8),de=Math.ceil(W/8),me=Z-($-1)*8,Te=W-(de-1)*8,Ae={value:0},xe=new Array(J),pe=new Array(J),ht=new Array(J),We=new Array(J),ut=new Array(J);for(let et=0;et<J;++et)ut[et]=v[c.idx[et]],xe[et]=et<1?0:xe[et-1]+$*de,pe[et]=new Float32Array(64),ht[et]=new Uint16Array(64),We[et]=new Uint16Array($*64);for(let et=0;et<de;++et){let _t=8;et==de-1&&(_t=Te);let ot=8;for(let ft=0;ft<$;++ft){ft==$-1&&(ot=me);for(let st=0;st<J;++st)ht[st].fill(0),ht[st][0]=R[xe[st]++],rt(Ae,b,ht[st]),qe(ht[st],pe[st]),Lt(pe[st]);J==3&&Je(pe);for(let st=0;st<J;++st)D(pe[st],We[st],ft*64)}let It=0;for(let ft=0;ft<J;++ft){let st=M[c.idx[ft]].type;for(let Jt=8*et;Jt<8*et+_t;++Jt){It=ut[ft][Jt];for(let cn=0;cn<q;++cn){let sn=cn*64+(Jt&7)*8;G.setUint16(It+0*2*st,We[ft][sn+0],!0),G.setUint16(It+1*2*st,We[ft][sn+1],!0),G.setUint16(It+2*2*st,We[ft][sn+2],!0),G.setUint16(It+3*2*st,We[ft][sn+3],!0),G.setUint16(It+4*2*st,We[ft][sn+4],!0),G.setUint16(It+5*2*st,We[ft][sn+5],!0),G.setUint16(It+6*2*st,We[ft][sn+6],!0),G.setUint16(It+7*2*st,We[ft][sn+7],!0),It+=8*2*st}}if(q!=$)for(let Jt=8*et;Jt<8*et+_t;++Jt){let cn=ut[ft][Jt]+8*q*2*st,sn=q*64+(Jt&7)*8;for(let Kn=0;Kn<ot;++Kn)G.setUint16(cn+Kn*2*st,We[ft][sn+Kn],!0)}}}let Et=new Uint16Array(Z);G=new DataView(P.buffer);for(let et=0;et<J;++et){M[c.idx[et]].decoded=!0;let _t=M[c.idx[et]].type;if(M[et].type==2)for(let ot=0;ot<W;++ot){let It=ut[et][ot];for(let ft=0;ft<Z;++ft)Et[ft]=G.getUint16(It+ft*2*_t,!0);for(let ft=0;ft<Z;++ft)G.setFloat32(It+ft*2*_t,j(Et[ft]),!0)}}}function rt(c,v,M){let b,R=1;for(;R<64;)b=v[c.value],b==65280?R=64:b>>8==255?R+=b&255:(M[R]=b,R++),c.value++}function qe(c,v){v[0]=j(c[0]),v[1]=j(c[1]),v[2]=j(c[5]),v[3]=j(c[6]),v[4]=j(c[14]),v[5]=j(c[15]),v[6]=j(c[27]),v[7]=j(c[28]),v[8]=j(c[2]),v[9]=j(c[4]),v[10]=j(c[7]),v[11]=j(c[13]),v[12]=j(c[16]),v[13]=j(c[26]),v[14]=j(c[29]),v[15]=j(c[42]),v[16]=j(c[3]),v[17]=j(c[8]),v[18]=j(c[12]),v[19]=j(c[17]),v[20]=j(c[25]),v[21]=j(c[30]),v[22]=j(c[41]),v[23]=j(c[43]),v[24]=j(c[9]),v[25]=j(c[11]),v[26]=j(c[18]),v[27]=j(c[24]),v[28]=j(c[31]),v[29]=j(c[40]),v[30]=j(c[44]),v[31]=j(c[53]),v[32]=j(c[10]),v[33]=j(c[19]),v[34]=j(c[23]),v[35]=j(c[32]),v[36]=j(c[39]),v[37]=j(c[45]),v[38]=j(c[52]),v[39]=j(c[54]),v[40]=j(c[20]),v[41]=j(c[22]),v[42]=j(c[33]),v[43]=j(c[38]),v[44]=j(c[46]),v[45]=j(c[51]),v[46]=j(c[55]),v[47]=j(c[60]),v[48]=j(c[21]),v[49]=j(c[34]),v[50]=j(c[37]),v[51]=j(c[47]),v[52]=j(c[50]),v[53]=j(c[56]),v[54]=j(c[59]),v[55]=j(c[61]),v[56]=j(c[35]),v[57]=j(c[36]),v[58]=j(c[48]),v[59]=j(c[49]),v[60]=j(c[57]),v[61]=j(c[58]),v[62]=j(c[62]),v[63]=j(c[63])}function Lt(c){let v=.5*Math.cos(.7853975),M=.5*Math.cos(3.14159/16),b=.5*Math.cos(3.14159/8),R=.5*Math.cos(3*3.14159/16),P=.5*Math.cos(5*3.14159/16),G=.5*Math.cos(3*3.14159/8),Z=.5*Math.cos(7*3.14159/16),W=new Array(4),J=new Array(4),q=new Array(4),$=new Array(4);for(let de=0;de<8;++de){let me=de*8;W[0]=b*c[me+2],W[1]=G*c[me+2],W[2]=b*c[me+6],W[3]=G*c[me+6],J[0]=M*c[me+1]+R*c[me+3]+P*c[me+5]+Z*c[me+7],J[1]=R*c[me+1]-Z*c[me+3]-M*c[me+5]-P*c[me+7],J[2]=P*c[me+1]-M*c[me+3]+Z*c[me+5]+R*c[me+7],J[3]=Z*c[me+1]-P*c[me+3]+R*c[me+5]-M*c[me+7],q[0]=v*(c[me+0]+c[me+4]),q[3]=v*(c[me+0]-c[me+4]),q[1]=W[0]+W[3],q[2]=W[1]-W[2],$[0]=q[0]+q[1],$[1]=q[3]+q[2],$[2]=q[3]-q[2],$[3]=q[0]-q[1],c[me+0]=$[0]+J[0],c[me+1]=$[1]+J[1],c[me+2]=$[2]+J[2],c[me+3]=$[3]+J[3],c[me+4]=$[3]-J[3],c[me+5]=$[2]-J[2],c[me+6]=$[1]-J[1],c[me+7]=$[0]-J[0]}for(let de=0;de<8;++de)W[0]=b*c[16+de],W[1]=G*c[16+de],W[2]=b*c[48+de],W[3]=G*c[48+de],J[0]=M*c[8+de]+R*c[24+de]+P*c[40+de]+Z*c[56+de],J[1]=R*c[8+de]-Z*c[24+de]-M*c[40+de]-P*c[56+de],J[2]=P*c[8+de]-M*c[24+de]+Z*c[40+de]+R*c[56+de],J[3]=Z*c[8+de]-P*c[24+de]+R*c[40+de]-M*c[56+de],q[0]=v*(c[de]+c[32+de]),q[3]=v*(c[de]-c[32+de]),q[1]=W[0]+W[3],q[2]=W[1]-W[2],$[0]=q[0]+q[1],$[1]=q[3]+q[2],$[2]=q[3]-q[2],$[3]=q[0]-q[1],c[0+de]=$[0]+J[0],c[8+de]=$[1]+J[1],c[16+de]=$[2]+J[2],c[24+de]=$[3]+J[3],c[32+de]=$[3]-J[3],c[40+de]=$[2]-J[2],c[48+de]=$[1]-J[1],c[56+de]=$[0]-J[0]}function Je(c){for(let v=0;v<64;++v){let M=c[0][v],b=c[1][v],R=c[2][v];c[0][v]=M+1.5747*R,c[1][v]=M-.1873*b-.4682*R,c[2][v]=M+1.8556*b}}function D(c,v,M){for(let b=0;b<64;++b)v[M+b]=Nc.toHalfFloat(w(c[b]))}function w(c){return c<=1?Math.sign(c)*Math.pow(Math.abs(c),2.2):Math.sign(c)*Math.pow(C,Math.abs(c)-1)}function Q(c){return new DataView(c.array.buffer,c.offset.value,c.size)}function le(c){let v=c.viewer.buffer.slice(c.offset.value,c.offset.value+c.size),M=new Uint8Array(we(v)),b=new Uint8Array(M.length);return Ke(M),V(M,b),new DataView(b.buffer)}function fe(c){let v=c.array.slice(c.offset.value,c.offset.value+c.size),M=Pr(v),b=new Uint8Array(M.length);return Ke(M),V(M,b),new DataView(b.buffer)}function oe(c){let v=c.viewer,M={value:c.offset.value},b=new Uint16Array(c.columns*c.lines*(c.inputChannels.length*c.type)),R=new Uint8Array(8192),P=0,G=new Array(c.inputChannels.length);for(let Te=0,Ae=c.inputChannels.length;Te<Ae;Te++)G[Te]={},G[Te].start=P,G[Te].end=G[Te].start,G[Te].nx=c.columns,G[Te].ny=c.lines,G[Te].size=c.type,P+=G[Te].nx*G[Te].ny*G[Te].size;let Z=ee(v,M),W=ee(v,M);if(W>=8192)throw new Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(Z<=W)for(let Te=0;Te<W-Z+1;Te++)R[Te+Z]=tt(v,M);let J=new Uint16Array(65536),q=T(R,J),$=Fe(v,M);Mt(c.array,v,M,$,b,P);for(let Te=0;Te<c.inputChannels.length;++Te){let Ae=G[Te];for(let xe=0;xe<G[Te].size;++xe)je(b,Ae.start+xe,Ae.nx,Ae.size,Ae.ny,Ae.nx*Ae.size,q)}ke(J,b,P);let de=0,me=new Uint8Array(b.buffer.byteLength);for(let Te=0;Te<c.lines;Te++)for(let Ae=0;Ae<c.inputChannels.length;Ae++){let xe=G[Ae],pe=xe.nx*xe.size,ht=new Uint8Array(b.buffer,xe.end*2,pe*2);me.set(ht,de),de+=pe*2,xe.end+=pe}return new DataView(me.buffer)}function He(c){let v=c.array.slice(c.offset.value,c.offset.value+c.size),M=Pr(v),b=c.inputChannels.length*c.lines*c.columns*c.totalBytes,R=new ArrayBuffer(b),P=new DataView(R),G=0,Z=0,W=new Array(4);for(let J=0;J<c.lines;J++)for(let q=0;q<c.inputChannels.length;q++){let $=0;switch(c.inputChannels[q].pixelType){case 1:W[0]=G,W[1]=W[0]+c.columns,G=W[1]+c.columns;for(let me=0;me<c.columns;++me){let Te=M[W[0]++]<<8|M[W[1]++];$+=Te,P.setUint16(Z,$,!0),Z+=2}break;case 2:W[0]=G,W[1]=W[0]+c.columns,W[2]=W[1]+c.columns,G=W[2]+c.columns;for(let me=0;me<c.columns;++me){let Te=M[W[0]++]<<24|M[W[1]++]<<16|M[W[2]++]<<8;$+=Te,P.setUint32(Z,$,!0),Z+=4}break}}return P}function Ce(c){let v=c.viewer,M={value:c.offset.value},b=new Uint8Array(c.columns*c.lines*(c.inputChannels.length*c.type*2)),R={version:Ve(v,M),unknownUncompressedSize:Ve(v,M),unknownCompressedSize:Ve(v,M),acCompressedSize:Ve(v,M),dcCompressedSize:Ve(v,M),rleCompressedSize:Ve(v,M),rleUncompressedSize:Ve(v,M),rleRawSize:Ve(v,M),totalAcUncompressedCount:Ve(v,M),totalDcUncompressedCount:Ve(v,M),acCompression:Ve(v,M)};if(R.version<2)throw new Error("EXRLoader.parse: "+_n.compression+" version "+R.version+" is unsupported");let P=new Array,G=ee(v,M)-2;for(;G>0;){let Ae=Pe(v.buffer,M),xe=tt(v,M),pe=xe>>2&3,ht=(xe>>4)-1,We=new Int8Array([ht])[0],ut=tt(v,M);P.push({name:Ae,index:We,type:ut,compression:pe}),G-=Ae.length+3}let Z=_n.channels,W=new Array(c.inputChannels.length);for(let Ae=0;Ae<c.inputChannels.length;++Ae){let xe=W[Ae]={},pe=Z[Ae];xe.name=pe.name,xe.compression=0,xe.decoded=!1,xe.type=pe.pixelType,xe.pLinear=pe.pLinear,xe.width=c.columns,xe.height=c.lines}let J={idx:new Array(3)};for(let Ae=0;Ae<c.inputChannels.length;++Ae){let xe=W[Ae];for(let pe=0;pe<P.length;++pe){let ht=P[pe];xe.name==ht.name&&(xe.compression=ht.compression,ht.index>=0&&(J.idx[ht.index]=Ae),xe.offset=Ae)}}let q,$,de;if(R.acCompressedSize>0)switch(R.acCompression){case 0:q=new Uint16Array(R.totalAcUncompressedCount),Mt(c.array,v,M,R.acCompressedSize,q,R.totalAcUncompressedCount);break;case 1:let Ae=c.array.slice(M.value,M.value+R.totalAcUncompressedCount),xe=Pr(Ae);q=new Uint16Array(xe.buffer),M.value+=R.totalAcUncompressedCount;break}if(R.dcCompressedSize>0){let Ae={array:c.array,offset:M,size:R.dcCompressedSize};$=new Uint16Array(fe(Ae).buffer),M.value+=R.dcCompressedSize}if(R.rleRawSize>0){let Ae=c.array.slice(M.value,M.value+R.rleCompressedSize),xe=Pr(Ae);de=we(xe.buffer),M.value+=R.rleCompressedSize}let me=0,Te=new Array(W.length);for(let Ae=0;Ae<Te.length;++Ae)Te[Ae]=new Array;for(let Ae=0;Ae<c.lines;++Ae)for(let xe=0;xe<W.length;++xe)Te[xe].push(me),me+=W[xe].width*c.type*2;yt(J,Te,W,q,$,b);for(let Ae=0;Ae<W.length;++Ae){let xe=W[Ae];if(!xe.decoded)switch(xe.compression){case 2:let pe=0,ht=0;for(let We=0;We<c.lines;++We){let ut=Te[Ae][pe];for(let Et=0;Et<xe.width;++Et){for(let et=0;et<2*xe.type;++et)b[ut++]=de[ht+et*xe.width*xe.height];ht++}pe++}break;case 1:default:throw new Error("EXRLoader.parse: unsupported channel compression")}}return new DataView(b.buffer)}function Pe(c,v){let M=new Uint8Array(c),b=0;for(;M[v.value+b]!=0;)b+=1;let R=new TextDecoder().decode(M.slice(v.value,v.value+b));return v.value=v.value+b+1,R}function St(c,v,M){let b=new TextDecoder().decode(new Uint8Array(c).slice(v.value,v.value+M));return v.value=v.value+M,b}function Se(c,v){let M=Ue(c,v),b=Fe(c,v);return[M,b]}function Ne(c,v){let M=Fe(c,v),b=Fe(c,v);return[M,b]}function Ue(c,v){let M=c.getInt32(v.value,!0);return v.value=v.value+4,M}function Fe(c,v){let M=c.getUint32(v.value,!0);return v.value=v.value+4,M}function Be(c,v){let M=c[v.value];return v.value=v.value+1,M}function tt(c,v){let M=c.getUint8(v.value);return v.value=v.value+1,M}let Ve=function(c,v){let M;return"getBigInt64"in DataView.prototype?M=Number(c.getBigInt64(v.value,!0)):M=c.getUint32(v.value+4,!0)+Number(c.getUint32(v.value,!0)<<32),v.value+=8,M};function Ye(c,v){let M=c.getFloat32(v.value,!0);return v.value+=4,M}function k(c,v){return Nc.toHalfFloat(Ye(c,v))}function j(c){let v=(c&31744)>>10,M=c&1023;return(c>>15?-1:1)*(v?v===31?M?NaN:1/0:Math.pow(2,v-15)*(1+M/1024):6103515625e-14*(M/1024))}function ee(c,v){let M=c.getUint16(v.value,!0);return v.value+=2,M}function ce(c,v){return j(ee(c,v))}function De(c,v,M,b){let R=M.value,P=[];for(;M.value<R+b-1;){let G=Pe(v,M),Z=Ue(c,M),W=tt(c,M);M.value+=3;let J=Ue(c,M),q=Ue(c,M);P.push({name:G,pixelType:Z,pLinear:W,xSampling:J,ySampling:q})}return M.value+=1,P}function Ie(c,v){let M=Ye(c,v),b=Ye(c,v),R=Ye(c,v),P=Ye(c,v),G=Ye(c,v),Z=Ye(c,v),W=Ye(c,v),J=Ye(c,v);return{redX:M,redY:b,greenX:R,greenY:P,blueX:G,blueY:Z,whiteX:W,whiteY:J}}function it(c,v){let M=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],b=tt(c,v);return M[b]}function Bt(c,v){let M=Ue(c,v),b=Ue(c,v),R=Ue(c,v),P=Ue(c,v);return{xMin:M,yMin:b,xMax:R,yMax:P}}function jt(c,v){let M=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],b=tt(c,v);return M[b]}function bt(c,v){let M=["ENVMAP_LATLONG","ENVMAP_CUBE"],b=tt(c,v);return M[b]}function Sn(c,v){let M=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],b=["ROUND_DOWN","ROUND_UP"],R=Fe(c,v),P=Fe(c,v),G=tt(c,v);return{xSize:R,ySize:P,levelMode:M[G&15],roundingMode:b[G>>4]}}function mn(c,v){let M=Ye(c,v),b=Ye(c,v);return[M,b]}function us(c,v){let M=Ye(c,v),b=Ye(c,v),R=Ye(c,v);return[M,b,R]}function fs(c,v,M,b,R){if(b==="string"||b==="stringvector"||b==="iccProfile")return St(v,M,R);if(b==="chlist")return De(c,v,M,R);if(b==="chromaticities")return Ie(c,M);if(b==="compression")return it(c,M);if(b==="box2i")return Bt(c,M);if(b==="envmap")return bt(c,M);if(b==="tiledesc")return Sn(c,M);if(b==="lineOrder")return jt(c,M);if(b==="float")return Ye(c,M);if(b==="v2f")return mn(c,M);if(b==="v3f")return us(c,M);if(b==="int")return Ue(c,M);if(b==="rational")return Se(c,M);if(b==="timecode")return Ne(c,M);if(b==="preview")return M.value+=R,"skipped";M.value+=R}function Yn(c,v){let M=Math.log2(c);return v=="ROUND_DOWN"?Math.floor(M):Math.ceil(M)}function Ai(c,v,M){let b=0;switch(c.levelMode){case"ONE_LEVEL":b=1;break;case"MIPMAP_LEVELS":b=Yn(Math.max(v,M),c.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return b}function Zn(c,v,M,b){let R=new Array(c);for(let P=0;P<c;P++){let G=1<<P,Z=v/G|0;b=="ROUND_UP"&&Z*G<v&&(Z+=1);let W=Math.max(Z,1);R[P]=(W+M-1)/M|0}return R}function bi(){let c=this,v=c.offset,M={value:0};for(let b=0;b<c.tileCount;b++){let R=Ue(c.viewer,v),P=Ue(c.viewer,v);v.value+=8,c.size=Fe(c.viewer,v);let G=R*c.blockWidth,Z=P*c.blockHeight;c.columns=G+c.blockWidth>c.width?c.width-G:c.blockWidth,c.lines=Z+c.blockHeight>c.height?c.height-Z:c.blockHeight;let W=c.columns*c.totalBytes,q=c.size<c.lines*W?c.uncompress(c):Q(c);v.value+=c.size;for(let $=0;$<c.lines;$++){let de=$*c.columns*c.totalBytes;for(let me=0;me<c.inputChannels.length;me++){let Te=_n.channels[me].name,Ae=c.channelByteOffsets[Te]*c.columns,xe=c.decodeChannels[Te];if(xe===void 0)continue;M.value=de+Ae;let pe=(c.height-(1+Z+$))*c.outLineWidth;for(let ht=0;ht<c.columns;ht++){let We=pe+(ht+G)*c.outputChannels+xe;c.byteArray[We]=c.getter(q,M)}}}}}function Ti(){let c=this,v=c.offset,M={value:0};for(let b=0;b<c.height/c.blockHeight;b++){let R=Ue(c.viewer,v)-_n.dataWindow.yMin;c.size=Fe(c.viewer,v),c.lines=R+c.blockHeight>c.height?c.height-R:c.blockHeight;let P=c.columns*c.totalBytes,Z=c.size<c.lines*P?c.uncompress(c):Q(c);v.value+=c.size;for(let W=0;W<c.blockHeight;W++){let J=b*c.blockHeight,q=W+c.scanOrder(J);if(q>=c.height)continue;let $=W*P,de=(c.height-1-q)*c.outLineWidth;for(let me=0;me<c.inputChannels.length;me++){let Te=_n.channels[me].name,Ae=c.channelByteOffsets[Te]*c.columns,xe=c.decodeChannels[Te];if(xe!==void 0){M.value=$+Ae;for(let pe=0;pe<c.columns;pe++){let ht=de+pe*c.outputChannels+xe;c.byteArray[ht]=c.getter(Z,M)}}}}}}function gn(c,v,M){let b={};if(c.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");b.version=c.getUint8(4);let R=c.getUint8(5);b.spec={singleTile:!!(R&2),longName:!!(R&4),deepFormat:!!(R&8),multiPart:!!(R&16)},M.value=8;let P=!0;for(;P;){let G=Pe(v,M);if(G==0)P=!1;else{let Z=Pe(v,M),W=Fe(c,M),J=fs(c,v,M,Z,W);J===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${Z}'.`):b[G]=J}}if(R&-7)throw console.error("THREE.EXRHeader:",b),new Error("THREE.EXRLoader: Provided file is currently unsupported.");return b}function ni(c,v,M,b,R){let P={size:0,viewer:v,array:M,offset:b,width:c.dataWindow.xMax-c.dataWindow.xMin+1,height:c.dataWindow.yMax-c.dataWindow.yMin+1,inputChannels:c.channels,channelByteOffsets:{},scanOrder:null,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:Mi};switch(c.compression){case"NO_COMPRESSION":P.blockHeight=1,P.uncompress=Q;break;case"RLE_COMPRESSION":P.blockHeight=1,P.uncompress=le;break;case"ZIPS_COMPRESSION":P.blockHeight=1,P.uncompress=fe;break;case"ZIP_COMPRESSION":P.blockHeight=16,P.uncompress=fe;break;case"PIZ_COMPRESSION":P.blockHeight=32,P.uncompress=oe;break;case"PXR24_COMPRESSION":P.blockHeight=16,P.uncompress=He;break;case"DWAA_COMPRESSION":P.blockHeight=32,P.uncompress=Ce;break;case"DWAB_COMPRESSION":P.blockHeight=256,P.uncompress=Ce;break;default:throw new Error("EXRLoader.parse: "+c.compression+" is unsupported")}let G={};for(let q of c.channels)switch(q.name){case"Y":case"R":case"G":case"B":case"A":G[q.name]=!0,P.type=q.pixelType}let Z=!1;if(G.R&&G.G&&G.B)Z=!G.A,P.outputChannels=4,P.decodeChannels={R:0,G:1,B:2,A:3};else if(G.Y)P.outputChannels=1,P.decodeChannels={Y:0};else throw new Error("EXRLoader.parse: file contains unsupported data channels.");if(P.type==1)switch(R){case dn:P.getter=ce;break;case Kt:P.getter=ee;break}else if(P.type==2)switch(R){case dn:P.getter=Ye;break;case Kt:P.getter=k}else throw new Error("EXRLoader.parse: unsupported pixelType "+P.type+" for "+c.compression+".");P.columns=P.width;let W=P.width*P.height*P.outputChannels;switch(R){case dn:P.byteArray=new Float32Array(W),Z&&P.byteArray.fill(1,0,W);break;case Kt:P.byteArray=new Uint16Array(W),Z&&P.byteArray.fill(15360,0,W);break;default:console.error("THREE.EXRLoader: unsupported type: ",R);break}let J=0;for(let q of c.channels)P.decodeChannels[q.name]!==void 0&&(P.channelByteOffsets[q.name]=J),J+=q.pixelType*2;if(P.totalBytes=J,P.outLineWidth=P.width*P.outputChannels,c.lineOrder==="INCREASING_Y"?P.scanOrder=q=>q:P.scanOrder=q=>P.height-1-q,P.outputChannels==4?(P.format=Qt,P.colorSpace=Mi):(P.format=ls,P.colorSpace=Un),c.spec.singleTile){P.blockHeight=c.tiles.ySize,P.blockWidth=c.tiles.xSize;let q=Ai(c.tiles,P.width,P.height),$=Zn(q,P.width,c.tiles.xSize,c.tiles.roundingMode),de=Zn(q,P.height,c.tiles.ySize,c.tiles.roundingMode);P.tileCount=$[0]*de[0];for(let me=0;me<q;me++)for(let Te=0;Te<de[me];Te++)for(let Ae=0;Ae<$[me];Ae++)Ve(v,b);P.decode=bi.bind(P)}else{P.blockWidth=P.width;let q=Math.ceil(P.height/P.blockHeight);for(let $=0;$<q;$++)Ve(v,b);P.decode=Ti.bind(P)}return P}let Ci={value:0},ii=new DataView(e),qi=new Uint8Array(e),_n=gn(ii,e,Ci),Mn=ni(_n,ii,qi,Ci,this.type);return Mn.decode(),{header:_n,width:Mn.width,height:Mn.height,data:Mn.byteArray,format:Mn.format,colorSpace:Mn.colorSpace,type:this.type}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(a,o){a.colorSpace=o.colorSpace,a.minFilter=Nt,a.magFilter=Nt,a.generateMipmaps=!1,a.flipY=!1,t&&t(a,o)}return super.load(e,r,n,s)}};var nf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dv=new Gi(-1,1,1,-1,0,1),qc=class extends Vt{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},pv=new qc,Xs=class{constructor(e){this._mesh=new At(pv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ys=class extends Dn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Rr.clone(e.uniforms),this.material=new Ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Xs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ur=class extends Dn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},no=class extends Dn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var io=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Re);this._width=n.width,this._height=n.height,t=new Ht(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ys(nf),this.copyPass.material.blending=$n,this.clock=new Xa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ur!==void 0&&(a instanceof Ur?n=!0:a instanceof no&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var so=class extends Dn{constructor(){super();let e=sf;this.uniforms=Rr.clone(e.uniforms),this.material=new Va({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Xs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Cc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ic?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Cr&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ro=class extends Dn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $e}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};function qt(i){return i&&i.__esModule?i.default:i}var Xc=class extends Vt{constructor(){super();Xe(this,"boundingSphere",new Hi);this.setAttribute("position",new yn(new Float32Array([-1,-1,3,-1,-1,3]),2)),this.setAttribute("uv",new yn(new Float32Array([0,0,2,0,0,2]),2))}computeBoundingSphere(){}},mv=new Xc,gv=new Gi,Ei=class{constructor(e){this._mesh=new At(mv,e),this._mesh.frustumCulled=!1}render(e){e.render(this._mesh,gv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}dispose(){this._mesh.material.dispose(),this._mesh.geometry.dispose()}},Zs=6,vv=4,xv={uniforms:{sceneDepth:{value:null},levels:{value:[]},baseSize:{value:new Re}},depthWrite:!1,depthTest:!1,vertexShader:`
    void main() {
        gl_Position = vec4(position, 1.0);
    }`,fragmentShader:`
    #define DEPTH_MIP_LEVELS ${Zs}
    uniform highp sampler2D sceneDepth;
    uniform vec4 levels[DEPTH_MIP_LEVELS];
    uniform vec2 baseSize;
    void main() {
        ivec2 atlasTexel = ivec2(gl_FragCoord.xy);
        float depth = 0.0;
        for (int level = DEPTH_MIP_LEVELS - 1; level >= 0; level--) {
            ivec2 texel = atlasTexel - ivec2(levels[level].xy);
            if (any(lessThan(texel, ivec2(0))) || any(greaterThanEqual(texel, ivec2(levels[level].zw)))) {
                continue;
            }
            // Level k + 1 texel (x, y) keeps level k texel (2x + (y & 1 ^ 1), 2y + (x & 1 ^ 1)).
            for (int below = level - 1; below >= -1; below--) {
                ivec2 belowSize = below < 0 ? ivec2(baseSize) : ivec2(levels[max(below, 0)].zw);
                texel = min(2 * texel + ivec2((texel.y & 1) ^ 1, (texel.x & 1) ^ 1), belowSize - 1);
            }
            depth = texelFetch(sceneDepth, texel, 0).x;
            break;
        }
        gl_FragColor = vec4(depth, 0.0, 0.0, 1.0);
    }`},Yc=class{constructor(){this.levels=Array.from({length:Zs},()=>new Ut),this.baseSize=new Re,this.target=null,this.quad=new Ei(new Ft(xv))}resize(e,t){if(e=Math.max(1,Math.floor(e)),t=Math.max(1,Math.floor(t)),this.target&&this.baseSize.x===e&&this.baseSize.y===t)return;this.baseSize.set(e,t);let n=e,s=t,r=0;for(let l=0;l<Zs;l++)n=Math.max(1,n>>1),s=Math.max(1,s>>1),l===0?this.levels[l].set(0,0,n,s):(this.levels[l].set(r,this.levels[0].w,n,s),r+=n);let a=Math.max(this.levels[0].z,r),o=this.levels[0].w+(Zs>1?this.levels[1].w:0);this.target?.dispose(),this.target=new Ht(a,o,{type:dn,format:ls,minFilter:zt,magFilter:zt,depthBuffer:!1,generateMipmaps:!1})}update(e,t,n,s){this.resize(n,s);let r=this.quad.material.uniforms;r.sceneDepth.value=t,r.levels.value=this.levels,r.baseSize.value=this.baseSize,e.setRenderTarget(this.target),this.quad.render(e)}dispose(){this.target?.dispose(),this.target=null,this.quad.dispose()}},yv={uniforms:{sceneDiffuse:{value:null},sceneDepth:{value:null},sceneNormal:{value:null},projMat:{value:new ct},viewMat:{value:new ct},projViewMat:{value:new ct},projectionMatrixInv:{value:new ct},viewMatrixInv:{value:new ct},cameraPos:{value:new U},resolution:{value:new Re},biasAdjustment:{value:new Re},time:{value:0},samples:{value:[]},bluenoise:{value:null},distanceFalloff:{value:1},radius:{value:5},near:{value:.1},far:{value:1e3},ortho:{value:!1},screenSpaceRadius:{value:!1},frame:{value:0},depthMipAtlas:{value:null},depthMipLevels:{value:[]}},depthWrite:!1,depthTest:!1,vertexShader:`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1);
}`,fragmentShader:`
    #define SAMPLES 16
    #define FSAMPLES 16.0
uniform sampler2D sceneDiffuse;
uniform highp sampler2D sceneNormal;
uniform highp sampler2D sceneDepth;
uniform mat4 projectionMatrixInv;
uniform mat4 viewMatrixInv;
uniform mat4 projMat;
uniform mat4 viewMat;
uniform mat4 projViewMat;
uniform vec3 cameraPos;
uniform vec2 resolution;
uniform vec2 biasAdjustment;
uniform float time;
uniform vec3[SAMPLES] samples;
uniform float radius;
uniform float distanceFalloff;
uniform float near;
uniform float far;
uniform float frame;
uniform bool ortho;
uniform bool screenSpaceRadius;
uniform sampler2D bluenoise;
#ifdef DEPTH_MIP
uniform highp sampler2D depthMipAtlas;
uniform vec4 depthMipLevels[${Zs}];
#endif
    varying vec2 vUv;
    highp float linearize_depth(highp float d, highp float zNear,highp float zFar)
    {
        return (zFar * zNear) / (zFar - d * (zFar - zNear));
    }
    highp float linearize_depth_ortho(highp float d, highp float nearZ, highp float farZ) {
      return nearZ + (farZ - nearZ) * d;
    }
    highp float linearize_depth_log(highp float d, highp float nearZ,highp float farZ) {
      float depth = pow(2.0, d * log2(farZ + 1.0)) - 1.0;
      float a = farZ / (farZ - nearZ);
      float b = farZ * nearZ / (nearZ - farZ);
      float linDepth = a + b / depth;
      /*return ortho ? linearize_depth_ortho(
        linDepth,
        nearZ,
        farZ
      ) :linearize_depth(linDepth, nearZ, farZ);*/
       #ifdef ORTHO

       return linearize_depth_ortho(d, nearZ, farZ);

        #else
        return linearize_depth(linDepth, nearZ, farZ);
        #endif
    }

    vec3 getWorldPosLog(vec3 posS) {
      vec2 uv = posS.xy;
      float z = posS.z;
      float nearZ =near;
      float farZ = far;
      float depth = pow(2.0, z * log2(farZ + 1.0)) - 1.0;
      float a = farZ / (farZ - nearZ);
      float b = farZ * nearZ / (nearZ - farZ);
      float linDepth = a + b / depth;
      vec4 clipVec = vec4(uv, linDepth, 1.0) * 2.0 - 1.0;
      vec4 wpos = projectionMatrixInv * clipVec;
      return wpos.xyz / wpos.w;
    }
    float depthToClipZ(float depth) {
      #ifdef REVERSEDEPTH
        return depth;
      #else
        return depth * 2.0 - 1.0;
      #endif
    }
    bool isBackgroundDepth(float depth) {
      #ifdef REVERSEDEPTH
        return depth == 0.0;
      #else
        return depth == 1.0;
      #endif
    }
    vec3 getWorldPos(float depth, vec2 coord) {
      #ifdef LOGDEPTH
        #ifndef ORTHO
          return getWorldPosLog(vec3(coord, depth));
        #endif
      #endif
      #ifdef ORTHO
        float z = depthToClipZ(depth);
        vec4 clipSpacePosition = vec4(coord * 2. - 1., z, 1.);
        vec4 viewSpacePosition = projectionMatrixInv * clipSpacePosition;
        viewSpacePosition.xyz /= viewSpacePosition.w;
        return viewSpacePosition.xyz;
      #else
        vec2 ndc = coord * 2. - 1.;
        float ndcZ = depthToClipZ(depth);
        mat4 Q = projectionMatrixInv;
        vec3 view = vec3(Q[0][0] * ndc.x + Q[3][0], Q[1][1] * ndc.y + Q[3][1], Q[3][2]);
        float invW = 1. / (Q[2][3] * ndcZ + Q[3][3]);
        return view * invW;
      #endif
  }

  vec3 computeNormal(vec3 worldPos, vec2 vUv) {
    ivec2 p = ivec2(vUv * resolution);
    float c0 = texelFetch(sceneDepth, p, 0).x;
    float l2 = texelFetch(sceneDepth, p - ivec2(2, 0), 0).x;
    float l1 = texelFetch(sceneDepth, p - ivec2(1, 0), 0).x;
    float r1 = texelFetch(sceneDepth, p + ivec2(1, 0), 0).x;
    float r2 = texelFetch(sceneDepth, p + ivec2(2, 0), 0).x;
    float b2 = texelFetch(sceneDepth, p - ivec2(0, 2), 0).x;
    float b1 = texelFetch(sceneDepth, p - ivec2(0, 1), 0).x;
    float t1 = texelFetch(sceneDepth, p + ivec2(0, 1), 0).x;
    float t2 = texelFetch(sceneDepth, p + ivec2(0, 2), 0).x;

    float dl = abs((2.0 * l1 - l2) - c0);
    float dr = abs((2.0 * r1 - r2) - c0);
    float db = abs((2.0 * b1 - b2) - c0);
    float dt = abs((2.0 * t1 - t2) - c0);

    vec3 ce = getWorldPos(c0, vUv).xyz;

    vec3 dpdx = (dl < dr) ? ce - getWorldPos(l1, (vUv - vec2(1.0 / resolution.x, 0.0))).xyz
                          : -ce + getWorldPos(r1, (vUv + vec2(1.0 / resolution.x, 0.0))).xyz;
    vec3 dpdy = (db < dt) ? ce - getWorldPos(b1, (vUv - vec2(0.0, 1.0 / resolution.y))).xyz
                          : -ce + getWorldPos(t1, (vUv + vec2(0.0, 1.0 / resolution.y))).xyz;

    return normalize(cross(dpdx, dpdy));
}

mat3 makeRotationZ(float theta) {
	float c = cos(theta);
	float s = sin(theta);
	return mat3(c, - s, 0,
			s,  c, 0,
			0,  0, 1);
  }

void main() {
      vec4 diffuse = texture2D(sceneDiffuse, vUv);
      float depth = texture2D(sceneDepth, vUv).x;
      if (isBackgroundDepth(depth)) {
        gl_FragColor = vec4(vec3(1.0), 1.0);
        return;
      }
      vec3 worldPos = getWorldPos(depth, vUv);
      #ifdef HALFRES
        vec3 normal = texture2D(sceneNormal, vUv).rgb;
      #else
        vec3 normal = computeNormal(worldPos, vUv);
      #endif
      vec4 noise = texture2D(bluenoise, gl_FragCoord.xy / 128.0);
      vec2 harmoniousNumbers = vec2(
        1.618033988749895,
        1.324717957244746
      );
      noise.rg += harmoniousNumbers * frame;
      noise.rg = fract(noise.rg);
        vec3 helperVec = vec3(0.0, 1.0, 0.0);
        if (dot(helperVec, normal) > 0.99) {
          helperVec = vec3(1.0, 0.0, 0.0);
        }
        vec3 tangent = normalize(cross(helperVec, normal));
        vec3 bitangent = cross(normal, tangent);
        mediump mat3 tbn = mat3(tangent, bitangent, normal) *  makeRotationZ( noise.r * 3.1415962 * 2.0) ;

      mediump float occluded = 0.0;
      mediump float totalWeight = 0.0;
      float radiusToUse = screenSpaceRadius ? distance(
        worldPos,
        getWorldPos(depth, vUv +
          vec2(radius, 0.0) / resolution)
      ) : radius;
      float distanceFalloffToUse =screenSpaceRadius ?
          radiusToUse * distanceFalloff
      : radiusToUse * distanceFalloff * 0.2;
      float bias = (min(
        0.1,
        distanceFalloffToUse * 0.1
      ) / near) * fwidth(length(worldPos)) / radiusToUse;
      bias = biasAdjustment.x + biasAdjustment.y * bias;
      mediump float offsetMove = noise.g;
      mediump float offsetMoveInv = 1.0 / FSAMPLES;
      float farTimesNear = far * near;
      float farMinusNear = far - near;
      
      for(int i = 0; i < SAMPLES; i++) {
        mediump vec3 sampleDirection = tbn * samples[i];

        float moveAmt = fract(offsetMove);
        offsetMove += offsetMoveInv;
        vec3 samplePos = worldPos + radiusToUse * moveAmt * sampleDirection;
        vec4 offset = projMat * vec4(samplePos, 1.0);
        offset.xyz /= offset.w;
        offset.xy = offset.xy * 0.5 + 0.5;
        #ifndef REVERSEDEPTH
        offset.z = offset.z * 0.5 + 0.5;
        #endif
        
        // Every sample reads depth (clamped on screen) and off-screen ones are dropped with a
        // select, not a branch, so the compiler can issue all depth reads up front.
        bool insideScreen = all(greaterThan(offset.xyz * (1.0 - offset.xyz), vec3(0.0)));
        {
          vec2 sampleUv = clamp(offset.xy, 0.0, 1.0);
          #ifdef DEPTH_MIP
          // Far samples read a coarser depth level (see DepthMipAtlas.js) to stay in cache.
          vec2 screenDelta = (offset.xy - vUv) * resolution;
          int mipLevel = int(clamp(
            floor(0.5 * log2(max(dot(screenDelta, screenDelta), 1.0))) - ${vv}.0,
            0.0,
            ${Zs}.0
          ));
          float sampleDepth;
          if (mipLevel == 0) {
            sampleDepth = textureLod(sceneDepth, sampleUv, 0.0).x;
          } else {
            vec4 level = depthMipLevels[mipLevel - 1];
            ivec2 texel = min(ivec2(sampleUv * level.zw), ivec2(level.zw) - 1);
            sampleDepth = texelFetch(depthMipAtlas, ivec2(level.xy) + texel, 0).x;
          }
          #else
          float sampleDepth = textureLod(sceneDepth, sampleUv, 0.0).x;
          #endif

          /*#ifdef LOGDEPTH
          float distSample = linearize_depth_log(sampleDepth, near, far);
      #else
          #ifdef ORTHO
              float distSample = near + farMinusNear * sampleDepth;
          #else
              float distSample = (farTimesNear) / (far - sampleDepth * farMinusNear);
          #endif
      #endif*/
      #ifdef REVERSEDEPTH
          float distSample = -getWorldPos(sampleDepth, offset.xy).z;
      #else
        #ifdef ORTHO
          float distSample = near + sampleDepth * farMinusNear;
        #else
          #ifdef LOGDEPTH
              float distSample = linearize_depth_log(sampleDepth, near, far);
          #else
              float distSample = (farTimesNear) / (far - sampleDepth * farMinusNear);
          #endif
        #endif
      #endif
      
      #ifdef REVERSEDEPTH
          float distWorld = -samplePos.z;
      #else
        #ifdef ORTHO
          float distWorld = near + offset.z * farMinusNear;
        #else
          float distWorld = (farTimesNear) / (far - offset.z * farMinusNear);
        #endif
      #endif
          
          mediump float rangeCheck = smoothstep(0.0, 1.0, distanceFalloffToUse / (abs(distSample - distWorld)));
          vec2 diff = gl_FragCoord.xy - floor(offset.xy * resolution);
          occluded += insideScreen ? rangeCheck * float(distSample != distWorld) * float(sampleDepth != depth) * step(distSample + bias, distWorld) * step(
            1.0,
            dot(diff, diff)
          ) : 0.0;
          
          totalWeight += insideScreen ? 1.0 : 0.0;
        }
      }
      float occ = clamp(1.0 - occluded / (totalWeight == 0.0 ? 1.0 : totalWeight), 0.0, 1.0);
      gl_FragColor = vec4(occ, 0.5 + 0.5 * normal);
}`},Sv={uniforms:{sceneDiffuse:{value:null},sceneDepth:{value:null},tDiffuse:{value:null},transparencyDWFalse:{value:null},transparencyDWTrue:{value:null},transparencyDWTrueDepth:{value:null},transparencyAware:{value:!1},projMat:{value:new ct},viewMat:{value:new ct},projectionMatrixInv:{value:new ct},resolution:{value:new Re},color:{value:new U(0,0,0)},blueNoise:{value:null},downsampledDepth:{value:null},time:{value:0},intensity:{value:5},renderMode:{value:0},gammaCorrection:{value:!1},ortho:{value:!1},near:{value:.1},far:{value:1e3},screenSpaceRadius:{value:!1},radius:{value:0},distanceFalloff:{value:1},fog:{value:!1},fogExp:{value:!1},fogDensity:{value:0},fogNear:{value:1/0},fogFar:{value:1/0},colorMultiply:{value:!0},aoTones:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:`
		varying vec2 vUv;
		void main() {
			vUv = uv;
			gl_Position = vec4(position, 1);
		}`,fragmentShader:`
		uniform sampler2D sceneDiffuse;
    uniform highp sampler2D sceneDepth;
    uniform highp sampler2D downsampledDepth;
    uniform highp sampler2D transparencyDWFalse;
    uniform highp sampler2D transparencyDWTrue;
    uniform highp sampler2D transparencyDWTrueDepth;
    uniform sampler2D tDiffuse;
    uniform sampler2D blueNoise;
    uniform vec2 resolution;
    uniform vec3 color;
    uniform mat4 projectionMatrixInv;
    uniform float intensity;
    uniform float renderMode;
    uniform float near;
    uniform float far;
    uniform float aoTones;
    uniform bool gammaCorrection;
    uniform bool ortho;
    uniform bool screenSpaceRadius;
    uniform bool fog;
    uniform bool fogExp;
    uniform bool colorMultiply;
    uniform bool transparencyAware;
    uniform float fogDensity;
    uniform float fogNear;
    uniform float fogFar;
    uniform float radius;
    uniform float distanceFalloff;
    varying vec2 vUv;
    highp float linearize_depth(highp float d, highp float zNear,highp float zFar)
    {
        return (zFar * zNear) / (zFar - d * (zFar - zNear));
    }
    highp float linearize_depth_ortho(highp float d, highp float nearZ, highp float farZ) {
      return nearZ + (farZ - nearZ) * d;
    }
    highp float linearize_depth_log(highp float d, highp float nearZ,highp float farZ) {
      float depth = pow(2.0, d * log2(farZ + 1.0)) - 1.0;
      float a = farZ / (farZ - nearZ);
      float b = farZ * nearZ / (nearZ - farZ);
      float linDepth = a + b / depth;
      return ortho ? linearize_depth_ortho(
        linDepth,
        nearZ,
        farZ
      ) :linearize_depth(linDepth, nearZ, farZ);
    }
    vec3 getWorldPosLog(vec3 posS) {
        vec2 uv = posS.xy;
        float z = posS.z;
        float nearZ =near;
        float farZ = far;
        float depth = pow(2.0, z * log2(farZ + 1.0)) - 1.0;
        float a = farZ / (farZ - nearZ);
        float b = farZ * nearZ / (nearZ - farZ);
        float linDepth = a + b / depth;
        vec4 clipVec = vec4(uv, linDepth, 1.0) * 2.0 - 1.0;
        vec4 wpos = projectionMatrixInv * clipVec;
        return wpos.xyz / wpos.w;
      }
      float depthToClipZ(float depth) {
        #ifdef REVERSEDEPTH
          return depth;
        #else
          return depth * 2.0 - 1.0;
        #endif
      }
      bool isBackgroundDepth(float depth) {
        #ifdef REVERSEDEPTH
          return depth == 0.0;
        #else
          return depth == 1.0;
        #endif
      }
      vec3 getWorldPos(float depth, vec2 coord) {
        #ifdef LOGDEPTH
          #ifndef ORTHO
            return getWorldPosLog(vec3(coord, depth));
          #endif
        #endif
      //  }
        #ifdef ORTHO
          float z = depthToClipZ(depth);
          vec4 clipSpacePosition = vec4(coord * 2. - 1., z, 1.);
          vec4 viewSpacePosition = projectionMatrixInv * clipSpacePosition;
          viewSpacePosition.xyz /= viewSpacePosition.w;
          return viewSpacePosition.xyz;
        #else
          vec2 ndc = coord * 2. - 1.;
          float ndcZ = depthToClipZ(depth);
          mat4 Q = projectionMatrixInv;
          vec3 view = vec3(Q[0][0] * ndc.x + Q[3][0], Q[1][1] * ndc.y + Q[3][1], Q[3][2]);
          float invW = 1. / (Q[2][3] * ndcZ + Q[3][3]);
          return view * invW;
        #endif
    }
  
    vec3 computeNormal(vec3 worldPos, vec2 vUv) {
      ivec2 p = ivec2(vUv * resolution);
      float c0 = texelFetch(sceneDepth, p, 0).x;
      float l2 = texelFetch(sceneDepth, p - ivec2(2, 0), 0).x;
      float l1 = texelFetch(sceneDepth, p - ivec2(1, 0), 0).x;
      float r1 = texelFetch(sceneDepth, p + ivec2(1, 0), 0).x;
      float r2 = texelFetch(sceneDepth, p + ivec2(2, 0), 0).x;
      float b2 = texelFetch(sceneDepth, p - ivec2(0, 2), 0).x;
      float b1 = texelFetch(sceneDepth, p - ivec2(0, 1), 0).x;
      float t1 = texelFetch(sceneDepth, p + ivec2(0, 1), 0).x;
      float t2 = texelFetch(sceneDepth, p + ivec2(0, 2), 0).x;
  
      float dl = abs((2.0 * l1 - l2) - c0);
      float dr = abs((2.0 * r1 - r2) - c0);
      float db = abs((2.0 * b1 - b2) - c0);
      float dt = abs((2.0 * t1 - t2) - c0);
  
      vec3 ce = getWorldPos(c0, vUv).xyz;
  
      vec3 dpdx = (dl < dr) ? ce - getWorldPos(l1, (vUv - vec2(1.0 / resolution.x, 0.0))).xyz
                            : -ce + getWorldPos(r1, (vUv + vec2(1.0 / resolution.x, 0.0))).xyz;
      vec3 dpdy = (db < dt) ? ce - getWorldPos(b1, (vUv - vec2(0.0, 1.0 / resolution.y))).xyz
                            : -ce + getWorldPos(t1, (vUv + vec2(0.0, 1.0 / resolution.y))).xyz;
  
      return normalize(cross(dpdx, dpdy));
  }

#ifdef NEURAL_UPSAMPLE
    __N8AO_NEURAL_UPSAMPLE__
#endif
    #include <common>
    #include <dithering_pars_fragment>
    void main() {
        //vec4 texel = texture2D(tDiffuse, vUv);//vec3(0.0);
        vec4 sceneTexel = texture2D(sceneDiffuse, vUv);
        float depth = texture2D(sceneDepth, vUv).x;
        #ifdef HALFRES 
        vec4 texel = vec4(0.0);
        if (isBackgroundDepth(depth)) {
            texel = vec4(1.0, 0.0, 0.0, 1.0);
        } else {
        vec3 worldPos = getWorldPos(depth, vUv);
        vec3 normal = computeNormal(getWorldPos(depth, vUv), vUv);
       // vec4 texel = texture2D(tDiffuse, vUv);
       // Find closest depth;
       float totalWeight = 0.0;
       float radiusToUse = screenSpaceRadius ? distance(
        worldPos,
        getWorldPos(depth, vUv +
          vec2(radius, 0.0) / resolution)
      ) : radius;
      float distanceFalloffToUse =screenSpaceRadius ?
          radiusToUse * distanceFalloff
      : distanceFalloff;
#ifdef NEURAL_UPSAMPLE
        texel = vec4(neuralUpsample(worldPos, normal), 0.0, 0.0, 1.0);
#else
        ivec2 halfSize = textureSize(tDiffuse, 0);
        ivec2 base = min(ivec2(vUv * resolution * 0.5), halfSize - 1);
        for(int x = -1; x <= 1; x++) {
            for(int y = -1; y <= 1; y++) {
                ivec2 p = clamp(base + ivec2(x, y), ivec2(0), halfSize - 1);
                // Half-res depth and normals describe the half-res pixel's center.
                vec2 pUv = (vec2(p) + 0.5) / vec2(halfSize);
                float sampleDepth = texelFetch(downsampledDepth,p, 0).x;
                vec4 sampleInfo = texelFetch(tDiffuse, p, 0);
                // The AO target keeps only the normal's x and y (its alpha is the accumulation
                // weight), so z is rebuilt facing the camera.
                vec2 normalXY = sampleInfo.gb * 2.0 - 1.0;
                vec3 normalSample = vec3(normalXY, sqrt(max(1.0 - dot(normalXY, normalXY), 0.0)));
                vec3 worldPosSample = getWorldPos(sampleDepth, pUv);
                float tangentPlaneDist = abs(dot(worldPosSample - worldPos, normal));
                float rangeCheck = exp(-1.0 * tangentPlaneDist * (1.0 / distanceFalloffToUse)) * max(dot(normal, normalSample), 0.0);
                float weight = rangeCheck;
                totalWeight += weight;
                texel += sampleInfo * weight;
            }
        }
        if (totalWeight == 0.0) {
            texel = texture2D(tDiffuse, vUv);
        } else {
            texel /= totalWeight;
        }
#endif
    }
        #else
        vec4 texel = texture2D(tDiffuse, vUv);
        #endif

        #ifdef LOGDEPTH
        texel.r = clamp(texel.r, 0.0, 1.0);
        if (texel.r == 0.0) {
          texel.r = 1.0;
        }
        #endif
     
        float finalAo = pow(texel.r, intensity);
        if (aoTones > 0.0) {
            finalAo = ceil(finalAo * aoTones) / aoTones;
        }
        float fogFactor = 0.0;
        if (fog) {
            float fogDepth = -getWorldPos(depth, vUv).z;
            if (fogExp) {
                fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
            } else {
                fogFactor = smoothstep( fogNear, fogFar, fogDepth );
            }
        }
        if (transparencyAware) {
            float transparencyDWOff = texture2D(transparencyDWFalse, vUv).a;
            float transparencyDWOn = texture2D(transparencyDWTrue, vUv).a;
            float adjustmentFactorOff = transparencyDWOff;
            float depthSample = texture2D(sceneDepth, vUv).r;
            float trueDepthSample = texture2D(transparencyDWTrueDepth, vUv).r;
            float adjustmentFactorOn = (1.0 - transparencyDWOn) * (
                trueDepthSample == depthSample ? 1.0 : 0.0
            );
            float adjustmentFactor = max(adjustmentFactorOff, adjustmentFactorOn);
            finalAo = mix(finalAo, 1.0, adjustmentFactor);
        }
        finalAo = mix(finalAo, 1.0, fogFactor);
        vec3 aoApplied = color * mix(vec3(1.0), sceneTexel.rgb, float(colorMultiply));
        if (renderMode == 0.0) {
            gl_FragColor = vec4( mix(sceneTexel.rgb, aoApplied, 1.0 - finalAo), sceneTexel.a);
        } else if (renderMode == 1.0) {
            gl_FragColor = vec4( mix(vec3(1.0), aoApplied, 1.0 - finalAo), sceneTexel.a);
        } else if (renderMode == 2.0) {
            gl_FragColor = vec4( sceneTexel.rgb, sceneTexel.a);
        } else if (renderMode == 3.0) {
            if (vUv.x < 0.5) {
                gl_FragColor = vec4( sceneTexel.rgb, sceneTexel.a);
            } else if (abs(vUv.x - 0.5) < 1.0 / resolution.x) {
                gl_FragColor = vec4(1.0);
            } else {
                gl_FragColor = vec4( mix(sceneTexel.rgb, aoApplied, 1.0 - finalAo), sceneTexel.a);
            }
        } else if (renderMode == 4.0) {
            if (vUv.x < 0.5) {
                gl_FragColor = vec4( sceneTexel.rgb, sceneTexel.a);
            } else if (abs(vUv.x - 0.5) < 1.0 / resolution.x) {
                gl_FragColor = vec4(1.0);
            } else {
                gl_FragColor = vec4( mix(vec3(1.0), aoApplied, 1.0 - finalAo), sceneTexel.a);
            }
        }
        #include <dithering_fragment>
        if (gammaCorrection) {
            gl_FragColor = sRGBTransferOETF(gl_FragColor);
        }
    }
    `},Mv={uniforms:{sceneDiffuse:{value:null},sceneDepth:{value:null},tDiffuse:{value:null},projMat:{value:new ct},viewMat:{value:new ct},projectionMatrixInv:{value:new ct},viewMatrixInv:{value:new ct},cameraPos:{value:new U},resolution:{value:new Re},time:{value:0},r:{value:5},blueNoise:{value:null},radius:{value:12},worldRadius:{value:5},index:{value:0},poissonDisk:{value:[]},distanceFalloff:{value:1},near:{value:.1},far:{value:1e3},screenSpaceRadius:{value:!1}},depthWrite:!1,depthTest:!1,vertexShader:`
		varying vec2 vUv;
		void main() {
			vUv = uv;
			gl_Position = vec4(position, 1.0);
		}`,fragmentShader:`
		uniform sampler2D sceneDiffuse;
    uniform highp sampler2D sceneDepth;
    uniform sampler2D tDiffuse;
    uniform sampler2D blueNoise;
    uniform mat4 projectionMatrixInv;
    uniform mat4 viewMatrixInv;
    uniform vec2 resolution;
    uniform float r;
    uniform float radius;
     uniform float worldRadius;
    uniform float index;
     uniform float near;
     uniform float far;
     uniform float distanceFalloff;
    uniform bool screenSpaceRadius;
    varying vec2 vUv;

    highp float linearize_depth(highp float d, highp float zNear,highp float zFar)
    {
        highp float z_n = 2.0 * d - 1.0;
        return 2.0 * zNear * zFar / (zFar + zNear - z_n * (zFar - zNear));
    }
    highp float linearize_depth_log(highp float d, highp float nearZ,highp float farZ) {
     float depth = pow(2.0, d * log2(farZ + 1.0)) - 1.0;
     float a = farZ / (farZ - nearZ);
     float b = farZ * nearZ / (nearZ - farZ);
     float linDepth = a + b / depth;
     return linearize_depth(linDepth, nearZ, farZ);
   }
   highp float linearize_depth_ortho(highp float d, highp float nearZ, highp float farZ) {
     return nearZ + (farZ - nearZ) * d;
   }
   float depthToClipZ(float depth) {
     #ifdef REVERSEDEPTH
       return depth;
     #else
       return depth * 2.0 - 1.0;
     #endif
   }
   bool isBackgroundDepth(float depth) {
     #ifdef REVERSEDEPTH
       return depth == 0.0;
     #else
       return depth == 1.0;
     #endif
   }
   vec3 getWorldPosLog(vec3 posS) {
     vec2 uv = posS.xy;
     float z = posS.z;
     float nearZ =near;
     float farZ = far;
     float depth = pow(2.0, z * log2(farZ + 1.0)) - 1.0;
     float a = farZ / (farZ - nearZ);
     float b = farZ * nearZ / (nearZ - farZ);
     float linDepth = a + b / depth;
     vec4 clipVec = vec4(uv, linDepth, 1.0) * 2.0 - 1.0;
     vec4 wpos = projectionMatrixInv * clipVec;
     return wpos.xyz / wpos.w;
   }
    vec3 getWorldPos(float depth, vec2 coord) {
     #ifdef LOGDEPTH
      #ifndef ORTHO
          return getWorldPosLog(vec3(coord, depth));
      #endif
     #endif
        
        #ifdef ORTHO
          float z = depthToClipZ(depth);
          vec4 clipSpacePosition = vec4(coord * 2. - 1., z, 1.);
          vec4 viewSpacePosition = projectionMatrixInv * clipSpacePosition;
          viewSpacePosition.xyz /= viewSpacePosition.w;
          return viewSpacePosition.xyz;
        #else
          vec2 ndc = coord * 2. - 1.;
          float ndcZ = depthToClipZ(depth);
          mat4 Q = projectionMatrixInv;
          vec3 view = vec3(Q[0][0] * ndc.x + Q[3][0], Q[1][1] * ndc.y + Q[3][1], Q[3][2]);
          float invW = 1.0 / (Q[2][3] * ndcZ + Q[3][3]);
          return view * invW;
        #endif
    }

#ifdef NEURAL_DENOISE
    __N8AO_NEURAL_DENOISE__

    vec3 neuralSafeNormalize(vec3 value, vec3 fallback) {
        float lengthSquared = dot(value, value);
        return lengthSquared > 1e-12 ? value * inversesqrt(lengthSquared) : fallback;
    }

    mat3 neuralLocalFrame(vec3 inputNormal) {
        vec3 frameNormal = neuralSafeNormalize(inputNormal, vec3(0.0, 0.0, 1.0));
        vec3 helper = abs(frameNormal.z) < 0.999
            ? vec3(0.0, 0.0, 1.0)
            : vec3(0.0, 1.0, 0.0);
        vec3 tangent = neuralSafeNormalize(
            cross(helper, frameNormal),
            vec3(1.0, 0.0, 0.0)
        );
        vec3 bitangent = cross(frameNormal, tangent);
        return transpose(mat3(tangent, bitangent, frameNormal));
    }
#endif

    #include <common>
    #define NUM_SAMPLES __N8AO_DENOISE_SAMPLES__
    uniform vec2 poissonDisk[NUM_SAMPLES];
    void main() {
        const float pi = 3.14159;
        vec2 texelSize = vec2(1.0 / resolution.x, 1.0 / resolution.y);
        vec2 uv = vUv;
        vec4 data = texture2D(tDiffuse, vUv);
        float occlusion = data.r;
        float baseOcc = data.r;
        vec3 normal = data.gba * 2.0 - 1.0;
        float count = 1.0;
        float d = texture2D(sceneDepth, vUv).x;
        if (isBackgroundDepth(d)) {
          gl_FragColor = data;
          return;
        }
        vec3 worldPos = getWorldPos(d, vUv);
        float size = radius;
        float angle;
#ifdef NEURAL_DENOISE
        // The neural material is only bound for denoise iteration two.
        angle = texture2D(blueNoise, gl_FragCoord.xy / 128.0).z * PI2;
#else
        if (index == 0.0) {
             angle = texture2D(blueNoise, gl_FragCoord.xy / 128.0).w * PI2;
        } else if (index == 1.0) {
             angle = texture2D(blueNoise, gl_FragCoord.xy / 128.0).z * PI2;
        } else if (index == 2.0) {
             angle = texture2D(blueNoise, gl_FragCoord.xy / 128.0).y * PI2;
        } else {
             angle = texture2D(blueNoise, gl_FragCoord.xy / 128.0).x * PI2;
        }
#endif

        mat2 rotationMatrix = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
        float radiusToUse = screenSpaceRadius ? distance(
          worldPos,
          getWorldPos(d, vUv +
            vec2(worldRadius, 0.0) / resolution)
        ) : worldRadius;
        float distanceFalloffToUse =screenSpaceRadius ?
        radiusToUse * distanceFalloff
    : radiusToUse * distanceFalloff * 0.2;

        float invDistance = (1.0 / distanceFalloffToUse);
#ifdef NEURAL_DENOISE
        vec3 neuralNormal = neuralSafeNormalize(normal, vec3(0.0, 0.0, 1.0));
        float neuralInverseRadius = 1.0 / max(radiusToUse, 1e-6);
        float neuralInverseDistance = 1.0 / max(distanceFalloffToUse, 1e-6);
        // View direction in the center's tangent frame, as in training.
        vec3 neuralView = neuralLocalFrame(normal)
            * neuralSafeNormalize(-worldPos, vec3(0.0, 0.0, 1.0));
        float neuralLogRadius = log(max(worldRadius, 1e-6));
        float neuralLogFalloff = log(max(distanceFalloff, 1e-6));
        // Queries come from the center's first-pass AO, which is known before the tap loop.
        float neuralToken[NEURAL_TOKEN_WIDTH];
        neuralEncodeCenter(float[6](
            baseOcc,
            neuralLogRadius,
            neuralLogFalloff,
            neuralView.x,
            neuralView.y,
            neuralView.z
        ), neuralToken);
        float neuralQueries[NEURAL_QUERY_WIDTH];
        neuralMakeQueries(neuralToken, neuralQueries);
        float neuralSummary[NEURAL_QUERY_WIDTH] = NEURAL_ZERO_SUMMARY;
        float neuralDenominator[NEURAL_QUERY_COUNT] = NEURAL_ZERO_DENOMINATOR;
#endif
        for(int i = 0; i < NUM_SAMPLES; i++) {
            vec2 offset = (rotationMatrix * poissonDisk[i]) * texelSize * size;
            vec4 dataSample = texture2D(tDiffuse, uv + offset);
            float occSample = dataSample.r;
            vec3 normalSample = dataSample.gba * 2.0 - 1.0;
            float dSample = texture2D(sceneDepth, uv + offset).x;
            vec3 worldPosSample = getWorldPos(dSample, uv + offset);
            float tangentPlaneDist = abs(dot(worldPosSample - worldPos, normal));
            float rangeCheck = float(!isBackgroundDepth(dSample)) * exp(-1.0 * tangentPlaneDist * invDistance ) * max(dot(normal, normalSample), 0.0);
            occlusion += occSample * rangeCheck;
            count += rangeCheck;
#ifdef NEURAL_DENOISE
            if (!isBackgroundDepth(dSample)) {
                vec3 neuralDelta = worldPosSample - worldPos;
                float neuralHeight = dot(neuralDelta, neuralNormal);
                neuralEncodeTap(float[5](
                    sqrt(max(dot(neuralDelta, neuralDelta) - neuralHeight * neuralHeight, 0.0))
                        * neuralInverseRadius,
                    neuralHeight * neuralInverseRadius,
                    dot(neuralSafeNormalize(normalSample, vec3(0.0, 0.0, 1.0)), neuralNormal),
                    occSample,
                    tangentPlaneDist * neuralInverseDistance
                ), neuralToken);
                neuralAttend(neuralToken, neuralQueries, neuralSummary, neuralDenominator);
            }
#endif
        }
        if (count > 0.0) {
          occlusion /= count;
        }
        occlusion = clamp(occlusion, 0.0, 1.0);
        if (occlusion == 0.0) {
          occlusion = 1.0;
        }
#ifdef NEURAL_DENOISE
        // The center token sees the final bilateral AO and is attended to last.
        neuralEncodeCenter(float[6](
            occlusion,
            neuralLogRadius,
            neuralLogFalloff,
            neuralView.x,
            neuralView.y,
            neuralView.z
        ), neuralToken);
        neuralAttend(neuralToken, neuralQueries, neuralSummary, neuralDenominator);
        occlusion = clamp(occlusion + neuralHead(neuralSummary, neuralDenominator), 0.0, 1.0);
#endif
        gl_FragColor = vec4(occlusion, 0.5 + 0.5 * normal);
    }
    `},uf={};uf=JSON.parse('{"architecture":"attention-v3-pilot","attention":"softmax","dynamicQueries":true,"formatVersion":5,"globalBias":[0.43783164,0.390473098,-0.366750836,0.457545847,1.24783957,0.00699784793],"globalFeatureInverseStandardDeviation":[10.7762499,1.88629949,1.64968634,3.29934478,3.21772695,4.03633451],"globalFeatureMean":[0.919787943,-0.511195958,0.0420053862,-0.00501916651,0.605369925,0.619415224],"globalWeights":[-0.498237908,0.00670673652,0.00152060343,0.00128561188,0.00402788538,0.00678816251,-0.0771772712,-0.0279826578,0.0977897272,0.00205942709,-0.0353725255,-0.182206243,0.190576792,-0.0336237699,-0.00070780341,0.0742666349,0.173491925,0.145801112,-0.329374939,-0.0119222291,-0.0662056282,0.0013825919,0.00677041663,0.0263287611,0.0992663652,0.0201859679,0.0383115783,-0.000026359543,-0.00154593715,-0.0176638458,0.0704428256,0.0043666712,0.0124633005,-0.0001957161,0.0172951035,0.0125593673],"headBias":[-0.18811132,0.0948965773,-0.150786236,-0.428572297,-0.00361282472,-0.0960760415],"headWeights":[-0.349779695,-0.677614272,-3.78093934,1.48417652,1.78316295,0.60994488,-0.288706988,0.444337457,-3.04828668,0.999919236,0.297454536,2.67425728,1.08167505,-0.211544037,1.94777036,-2.04720473,-1.61533034,-1.81531906,-0.268871456,-1.20682883,0.586696744,0.227941558,1.23713028,-0.84190625,0.180674821,0.381884187,0.599859357,0.418890119,-0.745973527,0.140275851,0.912337899,-0.469980091,-1.29117024,-0.33387661,-0.44176051,-0.569980681,-0.0321310423,-0.940412164,1.12141001,0.311931401,-0.0938786566,-0.372619629,-0.846192956,1.06840897,0.411292642,-0.28959462,0.549422562,0.665704966,-1.43473649,-0.926213086,-3.85320234,2.13647246,4.16946936,2.28430319,0.588012576,0.62458235,0.94133085,-0.169601411,0.492336214,-0.474020123,1.69022059,-0.638055801,-1.68348992,-1.15128028,-2.47793055,-1.34734607,0.529119134,-1.73358035,0.523224115,-0.403759301,3.13058639,0.303418279,-0.56067276,-1.78167748,-2.9246037,1.78488731,2.90296459,0.368824869,0.331644475,0.83219707,-0.573884368,-0.00551610626,-0.354529232,1.12002647,0.302889019,0.321854949,-2.37430382,-0.667644799,-1.48869014,-0.385823399,0.0377837978,-1.04985082,1.54539227,0.000523873721,2.00845528,-0.349108458,-0.870733619,-0.272413194,-1.36521316,1.2990303,1.95638001,-0.188038722,2.37597728,-0.85083878,4.10536909,-2.24729896,-2.61444163,-2.2991221,0.985709906,-0.822150469,1.76610732,0.471102774,-0.672168076,2.13004088,-2.19398046,1.77379632,-2.80547023,0.770871639,0.179960966,0.744262457,-0.174077839,-2.23472333,-0.768576086,1.2851423,0.0923231766,3.01212621,-3.76283717,0.036338076,-1.36663747,1.42400813,-0.524636805,1.24904919,3.52172256,0.470047891,4.02753925,-2.8899672,-0.43113178,-1.76285839,1.62054408,0.93694371,-0.310192972,-0.37270534,-0.217828333,-1.79468119],"headWidth":6,"keyProjectionWeights":[-3.33902812,-0.536267698,2.01714158,1.52569818,0.234675318,-0.0199190751,-0.522996366,0.777009666,-2.96427703,-1.68269777,-1.74668443,-1.21742725,-0.149665803,-0.253768742,-0.130375057,-2.44589424,2.78267646,0.564957738,-0.106041111,1.34391129,2.39121079,-1.09815037,-0.0162310768,-0.94102025,0.592346966,-0.877611339,0.822100461,-0.396209598,1.37087905,0.662701786,-0.33238855,1.07927334,1.17617404,2.15566349,0.447210789,-1.01478684],"name":"frame-invariant-w6-10m","outputBias":-0.000645435241,"outputWeights":[-0.372818261,-0.117125496,-0.0229131225,0.205260545,0.0575807579,0.0352538787],"queryCount":4,"queryFromFirstPassAO":true,"queryProjectionWeights":[0.975692391,-0.855476856,-2.6112597,-1.33616245,0.3828471,3.75650811,-3.08311939,-0.183637097,0.799926639,5.05472469,-0.380684286,1.42757761,-0.550761044,-0.420882851,-2.77289224,0.530017316,0.332260936,6.08533239,-0.96134764,-0.0830586925,-3.43319321,1.98897922,0.527699769,10.3556395,3.0345726,-3.55960488,-1.13525546,-3.76720428,1.21770573,12.4426403,-2.60355425,-2.64093018,0.656545401,4.99599934,1.86864853,-6.22469091,-1.83889711,-0.437748134,0.187218606,4.74110746,2.51226878,8.91660213,-3.11046505,-0.588799357,-0.207253695,2.83699632,0.271253496,18.6212864,1.72839391,-1.38337183,1.96843684,-2.33901262,2.90269828,-1.4839524,-1.8591361,2.04251933,1.77161074,5.4193306,-1.36599183,-3.14757466,-0.182765603,1.29674315,-1.05521429,2.25401402,-0.206811205,-0.963144422,5.71507502,-5.14344263,-0.273849398,-4.3076787,6.69000673,3.99203897,0.315123528,-1.32465971,-3.10114861,-0.0378758125,1.19637573,4.44451952,-3.18032098,1.86546385,-2.12358069,4.2800293,-0.502741039,2.31843925,-6.06618166,2.66684651,4.63418913,9.45241642,-1.13186729,-1.45928359,4.54390574,-3.34962153,4.75198603,-6.77375507,2.47302985,12.7788935,3.34261918,-0.862356305,-1.74229538,-4.1722517,1.20036793,11.4210844,-0.552534938,0.389627963,3.99119306,2.24200583,-0.331534415,-5.28202963,0.189935967,0.173227698,2.12633395,0.24529539,-0.0643746853,3.959975,2.03217721,-1.84745824,0.705346525,-1.83792317,0.959801376,-2.78693771,1.99272621,-1.12983501,1.57759488,-5.68606377,0.390426129,1.56775129,-4.77044725,1.86877048,-1.27339029,8.22656536,-2.00721741,4.65022182,-0.240057006,-1.57647789,0.402640164,1.49630237,1.89653265,-2.45852304,1.37989998,-3.74320769,2.44625449,-2.83335567,6.08127356,-1.23896909],"summaryQueries":[0.105387516,0.454028875,-0.430081159,-0.00702179037,0.264354616,-0.228132203,-0.205108106,-0.776229739,-0.466881812,-0.23857826,0.0964843929,-0.13933751,-0.360518366,-0.146551028,0.245282218,0.021966394,0.156582892,-0.213874325,-0.596480668,-0.122390099,0.559692681,-0.455402851,-0.391503394,0.411942124],"supportedAOSamples":[4,64],"supportedDenoiseSamples":[2,16],"tapCountFeature":false,"tapEncoder":"linear-relu","tapFeatureInverseStandardDeviation":[0.804488063,0.790003598,2.48642254,10.2363062,0.122284018],"tapFeatureMean":[0.467297286,0.156966567,0.804100096,0.919606507,1.74726188],"tapFeatureVersion":5,"tapInputBias":[0.0971546993,-0.196101248,-0.284570098,-0.523338139,0.00586045114,0.0224223025],"tapInputWeights":[0.00661610765,-0.472614795,-0.0546437837,-0.533988655,-1.52223134,-3.41688681,10.5672903,-0.0541227944,0.0142248608,-3.16285706,-0.262887836,-0.757909834,0.036780443,-0.0345010608,-2.91157413,-0.578761101,0.264023542,0.585413754,-0.157820433,-1.02857625,0.0244998131,0.0972569212,0.384179115,0.0317516029,-1.87528634,-2.34754252,11.6873474,-0.0754929557,-0.0365382731,-3.03491616],"tokenWidth":6,"valueProjectionWeights":[1.72991586,0.549711049,-3.3594563,-2.85523748,0.253419191,-1.82095242,1.27579415,0.107942834,-2.52012038,-1.24624097,-0.0739918947,1.59550142,0.0109700505,-0.268934995,0.866448998,0.158989862,0.0336840302,1.64906037,0.925075948,0.61349386,-3.0673039,-2.29413342,0.776243091,-0.186843738,0.648555934,-0.561347127,0.0298922714,-0.641319573,0.356067508,1.07836664,-0.447507739,-0.293157369,0.91070205,0.472602487,-1.01833785,0.504232585],"viewFeatures":true}');var ff={};ff=JSON.parse('{"aoCountFeature":true,"architecture":"attention-v3-pilot","attention":"softmax","dynamicQueries":true,"formatVersion":5,"globalBias":[-0.23487520217895508,0.48950883746147156,-0.30546849966049194,0.3173615634441376,0.40140286087989807,0.13670527935028076],"globalFeatureInverseStandardDeviation":[10.773446083068848,1.9641679525375366,1.6521402597427368,3.2980902194976807,3.2336764335632324,4.083446502685547,2.738823413848877],"globalFeatureMean":[0.9217362403869629,-0.4923144578933716,0.025043003261089325,-0.005237828008830547,0.6033159494400024,0.6232529282569885,2.4497241973876953],"globalWeights":[0.0254850871860981,-0.005317260976880789,-0.007180850952863693,-0.011134599335491657,0.16255147755146027,0.09508438408374786,-0.03838718682527542,-0.3525480031967163,-0.0013057778123766184,-0.16403229534626007,-0.0007288795313797891,0.037009816616773605,-0.009373570792376995,-0.01332339271903038,0.014168626628816128,-0.017612656578421593,-0.03153218328952789,-0.06766011565923691,0.0719003677368164,0.15814851224422455,0.0037323313299566507,-0.07866669446229935,0.06905446946620941,0.19048629701137543,0.02467098832130432,0.16497652232646942,-0.14165738224983215,0.09195740520954132,-0.35943859815597534,0.008146993815898895,0.0015961445169523358,0.0015487642958760262,0.01159310806542635,0.06655143946409225,0.005057391710579395,0.018260549753904343,0.033460550010204315,0.02979891747236252,0.0037130878772586584,0.04297925531864166,0.17526447772979736,0.009302761405706406],"headBias":[-0.49185827374458313,0.01934732310473919,0.0871024876832962,-0.21218806505203247,-0.602699875831604,-0.12136935442686081],"headWeights":[1.1111266613006592,-0.22586572170257568,0.7198730707168579,-1.0440499782562256,0.6581113338470459,-0.5818682909011841,-0.6787620186805725,-0.23400487005710602,1.6469072103500366,0.49851536750793457,-0.30568569898605347,-0.9663941264152527,0.5640100836753845,0.6568309664726257,-1.4944493770599365,-0.6121277809143066,0.026223815977573395,1.0962004661560059,-0.2954123020172119,-0.7416629195213318,-1.0015654563903809,0.1011672243475914,-0.2750880718231201,0.18900208175182343,1.8824331760406494,-0.26637592911720276,1.5055253505706787,-1.4948325157165527,0.7318506240844727,0.6958283185958862,-2.680665969848633,0.649141788482666,-0.4300307631492615,2.736664295196533,-2.1459434032440186,-0.18622294068336487,-0.15705765783786774,0.1756553202867508,-0.8836584687232971,-1.3167157173156738,0.48064854741096497,0.24636563658714294,0.8171942830085754,-0.96866375207901,-0.12311527878046036,0.08907859772443771,1.195731520652771,-0.6010469794273376,-0.31442177295684814,0.06256319582462311,-1.1403552293777466,1.0083950757980347,-0.576816201210022,-0.25378674268722534,0.6654301285743713,0.16491831839084625,-0.6477665305137634,-0.08394690603017807,-1.187951922416687,2.8633618354797363,-1.0537290573120117,-0.6821820735931396,-0.27677592635154724,-0.4933861494064331,0.21415925025939941,-0.6251292824745178,1.0035784244537354,0.8126304745674133,1.3597149848937988,-0.7649092674255371,1.516508936882019,-1.4109125137329102,-0.7758139967918396,-0.0921848714351654,-0.44705119729042053,0.5487695932388306,-0.3681693375110626,-0.3481566309928894,-3.7185323238372803,1.2142832279205322,-0.9279266595840454,2.0219886302948,0.7140060663223267,2.4866034984588623,2.372790575027466,-0.6958968639373779,0.3724961578845978,-0.9226368069648743,-1.1621181964874268,-1.0456132888793945,-0.3726767897605896,-0.6010353565216064,-0.5882084369659424,0.04617524892091751,-1.1128591299057007,-0.7252252697944641,0.13949793577194214,0.21132798492908478,-0.0711992084980011,-0.9696488380432129,0.810234785079956,-0.2613503932952881,-1.744551420211792,-1.3586777448654175,0.23254269361495972,2.1415467262268066,-1.0351390838623047,1.022532343864441,1.313363790512085,0.4526016414165497,-0.748141348361969,-1.034693956375122,0.25396692752838135,-0.07268429547548294,0.5651341676712036,0.349802166223526,0.82906174659729,-0.6540957689285278,1.0928452014923096,-0.6196309924125671,-2.2302732467651367,0.3302135467529297,-2.3436026573181152,2.132598876953125,-0.9235839247703552,-0.6759827136993408,2.1004369258880615,-1.3787437677383423,1.6141383647918701,-3.3350090980529785,3.1086294651031494,0.2884121239185333,0.6482406854629517,-0.13405828177928925,0.6876323819160461,1.7825440168380737,-0.6432068943977356,-0.7366701364517212,0.15928620100021362,1.4169843196868896,0.14321061968803406,-0.9000707268714905,-1.8254214525222778,0.9403988122940063],"headWidth":6,"keyProjectionWeights":[1.968758225440979,0.06029555946588516,1.6496589183807373,0.1969003528356552,0.5812652707099915,-0.49263983964920044,-1.4162286520004272,0.6467267870903015,0.9389017820358276,-0.5666568279266357,0.09210626035928726,0.0154453469440341,1.9790271520614624,-0.6524197459220886,0.3852829337120056,-1.0139862298965454,1.4543485641479492,-1.4742259979248047,0.8402373790740967,-1.6299901008605957,0.5867784023284912,0.180627703666687,0.055871233344078064,-0.4523128867149353,-0.5280774235725403,1.2441636323928833,-1.3873804807662964,0.446940541267395,-1.6125956773757935,0.6829583644866943,-0.19958287477493286,0.5077139139175415,1.8004628419876099,-1.0888164043426514,-2.082960844039917,1.764892339706421],"name":"low-end-ao4-8-taps2-8-w6-10m","outputBias":-0.00394976744428277,"outputWeights":[0.09832457453012466,-0.1482764333486557,-0.08873635530471802,-0.403469443321228,-0.07190576940774918,0.09040576219558716],"queryCount":4,"queryFromFirstPassAO":true,"queryProjectionWeights":[-0.7426049709320068,-0.5719303488731384,-3.193450927734375,-0.9577654600143433,0.40415704250335693,-6.56830358505249,-1.1922619342803955,2.4809250831604004,1.2940878868103027,3.264608383178711,-3.5458452701568604,1.3190993070602417,0.7067117691040039,0.32265281677246094,3.1459200382232666,-2.2284884452819824,1.82660710811615,-2.1711184978485107,-2.0983083248138428,-1.545684814453125,-0.24569042026996613,0.03336392343044281,-0.7557753324508667,-4.336874008178711,0.7772427201271057,1.1340705156326294,0.39808061718940735,-0.6557901501655579,-0.717821478843689,0.36376991868019104,-4.532812595367432,2.2300631999969482,-2.299959421157837,-0.1159333810210228,-1.139514684677124,2.038274049758911,-2.1567769050598145,-1.2255606651306152,-2.2613525390625,-0.06955213844776154,0.686713695526123,-2.4105632305145264,1.5480830669403076,0.08907312154769897,2.8444554805755615,0.7416970729827881,-0.2882023751735687,-0.07773427665233612,1.5392664670944214,1.045050024986267,1.26668119430542,-0.4849325120449066,0.35273799300193787,-0.03617783635854721,-0.13010932505130768,-1.1637448072433472,0.429253488779068,0.06385817378759384,0.2689800560474396,-1.339846134185791,-0.4639604985713959,1.805208683013916,0.8485044836997986,0.4042709171772003,-2.134558916091919,0.14060381054878235,0.7928856015205383,-0.014814537018537521,-0.7591497898101807,-0.09340336173772812,0.33959105610847473,0.3742930293083191,-1.9727059602737427,-0.8598183393478394,-1.752785086631775,0.2700415551662445,1.018426537513733,-2.5465080738067627,0.39994364976882935,-0.2866238057613373,1.853872537612915,-0.18617753684520721,0.3271365165710449,-0.4264972507953644,0.15499892830848694,0.7698414325714111,-2.9017550945281982,-0.3716241717338562,-0.46667245030403137,0.051073987036943436,0.25917312502861023,-0.4696865975856781,-1.3365131616592407,0.13455919921398163,0.09333230555057526,-0.7994267344474792,-1.4478063583374023,1.7429078817367554,0.47980016469955444,0.34636157751083374,-1.822554588317871,-1.5870182514190674,-0.9792371988296509,-0.2771056294441223,-3.4887828826904297,0.16184262931346893,0.11151053011417389,0.016441740095615387,0.4298795163631439,-0.012944431975483894,-2.3875114917755127,0.1880328208208084,-0.6474562883377075,-2.384657621383667,0.10586823523044586,0.09706966578960419,2.174907922744751,0.2628093659877777,-0.39121437072753906,0.8147315382957458,-0.21277876198291779,-0.3848346173763275,2.1808743476867676,-0.6166099309921265,1.595718502998352,0.0595792680978775,-0.6556687951087952,-1.1998558044433594,-1.393308401107788,0.17007943987846375,0.4996064305305481,0.14873987436294556,0.3305904269218445,0.3763549327850342,2.4247405529022217,-0.1099848523736,-0.4249989688396454,-1.2989078760147095,-0.6244494318962097,-0.6966514587402344,-3.378746509552002,-0.09526723623275757,0.9617002606391907,0.18756191432476044],"summaryQueries":[-1.3059139251708984,0.4513107240200043,-2.322615385055542,-0.4083015024662018,0.5291218757629395,-0.4556257128715515,-1.1942349672317505,0.32890892028808594,-0.21246710419654846,0.02615520730614662,0.20038092136383057,-0.6428561210632324,-0.34424054622650146,-0.26338937878608704,-0.0962071642279625,-0.018075427040457726,1.3589818477630615,-0.06518024206161499,-0.22449712455272675,0.1584227979183197,-0.4284190237522125,-0.6464412808418274,-0.17804966866970062,-0.6673154830932617],"supportedAOSamples":[4,8],"supportedDenoiseSamples":[2,8],"tapCountFeature":false,"tapEncoder":"linear-relu","tapFeatureInverseStandardDeviation":[0.8376936316490173,0.8167747855186462,2.484034538269043,10.07677173614502,0.11785588413476944],"tapFeatureMean":[0.46911320090293884,0.15568889677524567,0.8032788038253784,0.9206308126449585,1.809395432472229],"tapFeatureVersion":5,"tapInputBias":[0.5654292702674866,0.7262413501739502,-1.026995301246643,-0.14545153081417084,0.08620049804449081,-0.32537832856178284],"tapInputWeights":[0.017292853444814682,0.769314169883728,-0.2591651678085327,-0.15575125813484192,0.7818280458450317,-0.8210893869400024,0.4458440840244293,-0.06454126536846161,0.030049528926610947,-0.8847028017044067,-0.10588371008634567,-7.126821517944336,0.036367520689964294,0.034571573138237,-1.8666346073150635,-2.680792808532715,2.527808666229248,0.06735005229711533,-0.004615016747266054,1.3495070934295654,-0.0020523848943412304,-2.1540005207061768,-0.04858970269560814,-0.7296149730682373,-1.3557016849517822,-1.03042733669281,-0.8479847311973572,-0.07003267109394073,-0.9329867959022522,-2.451733350753784],"tokenWidth":6,"valueProjectionWeights":[0.8635621070861816,-0.3634067177772522,1.4282466173171997,-0.16784507036209106,0.8722880482673645,-0.7474117279052734,-1.572554349899292,0.011807848699390888,0.14296934008598328,0.8244637250900269,-0.1024855449795723,0.3010793924331665,0.21295760571956635,-0.36780381202697754,1.778749942779541,0.27103766798973083,-0.1235288754105568,0.37399497628211975,1.1257693767547607,-0.9169410467147827,3.380439043045044,0.12439541518688202,-0.1989397555589676,-0.15462400019168854,1.5927190780639648,0.41355714201927185,-0.569654643535614,0.8420050144195557,-0.8163355588912964,0.333870530128479,1.0588184595108032,-1.1987265348434448,0.4775378108024597,-0.05230499058961868,1.1195310354232788,-0.7227171063423157],"viewFeatures":true}');var df={};df=JSON.parse('{"aoCountFeature":false,"architecture":"attention-v3-pilot","attention":"softmax","dynamicQueries":true,"formatVersion":5,"globalBias":[0.3415367603302002,0.4082188010215759,-0.16684558987617493,-0.09623096138238907,0.40162110328674316,0.6870759725570679],"globalFeatureInverseStandardDeviation":[14.32778263092041,1.884121298789978,1.652080774307251,3.365184783935547,3.1075286865234375,4.699100494384766],"globalFeatureMean":[0.9555400013923645,-0.5114423036575317,0.04568067193031311,0.001569038606248796,0.5547776818275452,0.6745914220809937],"globalWeights":[-0.22830034792423248,-0.051094744354486465,-0.344512015581131,0.007089327555149794,-0.043348051607608795,-0.09276396036148071,-0.05486375093460083,0.18106424808502197,0.1694583147764206,-0.023197153583168983,0.09547806531190872,0.05922706425189972,-0.15566955506801605,0.0845736637711525,0.11941134184598923,-0.01296475250273943,-0.09078185260295868,-0.4673057794570923,-0.07078322023153305,0.03164277970790863,0.02300436422228813,0.007936311885714531,0.031124748289585114,0.6225715279579163,0.1750756949186325,0.10866374522447586,0.08524356782436371,0.00658439751714468,-0.0668456107378006,-0.13015305995941162,0.3342185914516449,0.1907544583082199,0.20439626276493073,-0.018428325653076172,0.18159537017345428,0.22900885343551636],"halfResolution":true,"headBias":[-0.11416810005903244,0.07964055985212326,-0.06806863099336624,0.0038501343224197626,0.040354009717702866,0.06674038618803024],"headWeights":[-0.4640994369983673,0.018926702439785004,-0.13533449172973633,-0.22938643395900726,0.009525771252810955,-0.3001689016819,0.02202548086643219,0.2453767955303192,0.2933403551578522,0.24952922761440277,-0.7516289949417114,-0.01392917800694704,0.9657450914382935,1.0238590240478516,-0.36432692408561707,-0.06545613706111908,-0.16991490125656128,-0.4894498586654663,-0.3495199680328369,-0.6644460558891296,0.053451452404260635,-0.14739912748336792,0.14740459620952606,1.1581701040267944,-0.9495205879211426,0.30856919288635254,-0.8731852769851685,-0.5671781897544861,0.13287201523780823,-0.2512269616127014,1.2776426076889038,-0.07583127170801163,0.8658038973808289,0.6850570440292358,-0.47873616218566895,0.5940101146697998,-0.3332737684249878,0.5447549819946289,-0.559345543384552,-0.4433456063270569,-0.08191245049238205,-0.4857386350631714,0.235487699508667,-0.7909494042396545,0.661185622215271,-0.09463835507631302,0.4860266149044037,0.06314943730831146,-0.9830819964408875,0.06097106263041496,-0.3883771300315857,-1.0524128675460815,-0.0041238171979784966,-0.5205481052398682,-0.12415190041065216,0.1452372521162033,0.023789944127202034,1.2265452146530151,-0.43104827404022217,-0.2516288161277771,0.15755632519721985,0.11786606907844543,0.20667603611946106,-1.383582353591919,-0.1548992246389389,-0.26000967621803284,0.9690282940864563,-0.5563746094703674,0.43293341994285583,0.9071518778800964,0.69586580991745,0.49070027470588684,0.7428987622261047,-0.08652815222740173,0.7734517455101013,0.4622238278388977,-0.40358197689056396,-0.156002014875412,-0.7825685739517212,-0.23884020745754242,-0.5168832540512085,-0.5263991355895996,0.47761040925979614,0.6888848543167114,1.8525972366333008,0.40238267183303833,-0.10582409799098969,-1.480552315711975,1.047361135482788,-0.19110719859600067,-1.2935211658477783,0.14398373663425446,-0.24178177118301392,0.9450215101242065,-1.0469677448272705,-0.36496612429618835,0.15291893482208252,-0.23055820167064667,0.32076141238212585,-0.0033461370039731264,0.08584912866353989,-0.028479479253292084,-0.7471737265586853,-0.05064994469285011,0.3379823863506317,-0.25828948616981506,-0.6537284851074219,-0.694736123085022,0.4832485318183899,0.840389609336853,-0.45775526762008667,0.10633621364831924,-0.06729532778263092,-0.48524561524391174,0.08653950691223145,-0.44572219252586365,-0.10908707976341248,-0.03414439037442207,0.4199244976043701,1.0342738628387451,0.7314791679382324,-0.13269861042499542,0.4169081747531891,0.5329394340515137,0.0542592778801918,0.1498338282108307,-1.1465983390808105,0.09329517930746078,-0.9296138286590576,-1.5018470287322998,0.35964053869247437,-0.13306088745594025,0.21683169901371002,0.001978742890059948,-0.003005517413839698,0.08595708012580872,0.10927268117666245,0.14567796885967255,0.4596860706806183,-0.017128631472587585,0.4522404074668884,0.40431687235832214,-0.2267376035451889,-0.15480786561965942],"headWidth":6,"keyProjectionWeights":[1.0743968486785889,-0.31522753834724426,-0.13789422810077667,-0.6588653326034546,-0.07561295479536057,-0.9335454702377319,-0.01487213745713234,-1.3802809715270996,0.8195410370826721,1.102952241897583,-0.8498378396034241,0.706190288066864,-1.966288447380066,1.1210136413574219,-0.5516120791435242,-1.0897433757781982,1.0223802328109741,-1.3140889406204224,0.20167534053325653,0.9976780414581299,0.4491519331932068,-0.40820834040641785,0.8151915669441223,-0.7031775116920471,-0.23721280694007874,0.008917578496038914,-1.076572060585022,0.03306635841727257,-0.2085762768983841,-0.43795111775398254,0.09096845239400864,0.8193746209144592,0.09645097702741623,-0.5284878015518188,-0.6070249676704407,0.952181339263916],"name":"halfres-r24-w6-10m","outputBias":-0.001141887973062694,"outputWeights":[-0.08033348619937897,-0.11312445253133774,0.05444560572504997,0.05276890844106674,-0.06606808304786682,0.07891061902046204],"queryCount":4,"queryFromFirstPassAO":true,"queryProjectionWeights":[-0.8364990949630737,-3.0233566761016846,-0.3442854583263397,-1.083615779876709,1.6908210515975952,-0.9886903166770935,1.1950870752334595,0.6742460131645203,-0.6858260035514832,1.6143404245376587,3.0980851650238037,4.898868560791016,0.5032519102096558,-2.0328736305236816,0.0007768122013658285,-0.1973840743303299,2.993817090988159,-0.18793244659900665,-0.6154602766036987,-1.5944818258285522,0.3907843828201294,2.5655364990234375,-1.063948631286621,1.5036771297454834,-1.1844741106033325,-1.8838146924972534,0.6615119576454163,0.5850620269775391,-3.0083751678466797,0.9452061057090759,1.6498812437057495,-0.04793442785739899,-0.6147639155387878,-4.572556018829346,5.464226722717285,1.0062377452850342,0.6215742826461792,-0.7856212854385376,0.41761279106140137,0.1742991805076599,-1.1416757106781006,0.5232507586479187,1.8533458709716797,-0.46134254336357117,-0.436107337474823,0.508152186870575,2.248513698577881,1.1985458135604858,0.44868004322052,-0.4089008867740631,0.447164386510849,0.03767639771103859,0.8541422486305237,0.5278031826019287,0.561639130115509,-1.3058439493179321,0.24192160367965698,0.24033910036087036,0.5725159645080566,1.3959643840789795,-1.3122018575668335,0.684934675693512,0.3693007230758667,-0.02337006852030754,-0.002009764313697815,0.2245292216539383,1.8006508350372314,-0.9181729555130005,0.7256668210029602,-0.5521589517593384,-0.770067572593689,0.5162780284881592,-0.0628119558095932,-0.3567149341106415,0.4567009210586548,-0.09375373274087906,-1.1909592151641846,0.2829681932926178,0.3646962642669678,-0.35244184732437134,-0.7048134803771973,0.274361789226532,1.7396624088287354,0.9223706126213074,-0.07499420642852783,-0.06437613070011139,0.07612618058919907,-0.35587361454963684,-0.9122102856636047,0.38134026527404785,0.00507856672629714,-0.47192129492759705,-0.17764882743358612,-0.5668477416038513,1.3999978303909302,0.4975797235965729,-0.2864972651004791,0.28085026144981384,0.1488514244556427,-0.5350532531738281,-0.4610328674316406,0.3033447265625,1.2363266944885254,-0.5562520027160645,-0.666741132736206,-0.12524576485157013,0.530405580997467,0.3076270520687103,-0.25928106904029846,0.20386068522930145,0.11411076039075851,0.356564998626709,-1.474789023399353,-0.0022542462684214115,0.769967794418335,-0.21853111684322357,-0.16907602548599243,1.2655582427978516,2.348046064376831,0.9514631628990173,-0.002333088079467416,0.2552780508995056,0.07524729520082474,0.3060106039047241,-1.007356882095337,0.39073076844215393,-0.3431692123413086,-0.7208309769630432,-0.07652191072702408,0.8514524698257446,1.5842790603637695,0.7932853102684021,-0.49217814207077026,0.11068519949913025,0.4871797263622284,0.05158176273107529,1.0105245113372803,0.7907965779304504,-0.16744866967201233,0.20696884393692017,-1.7004191875457764,0.5724795460700989,-0.28956687450408936,-0.38299575448036194],"summaryQueries":[-0.6831215620040894,0.6311867833137512,-0.8240194320678711,-0.21020881831645966,0.37452322244644165,0.7811359763145447,-0.8128119111061096,-0.037001919001340866,0.6393308043479919,-0.30988550186157227,-0.293872594833374,-0.6090259552001953,-0.42756932973861694,0.12270799279212952,0.09413067996501923,0.13644303381443024,0.6673937439918518,-0.06420466303825378,-0.04550953954458237,0.7849200963973999,0.11615078151226044,-0.8335475325584412,-0.18970483541488647,-0.8479589223861694],"supportedAOSamples":[4,64],"supportedDenoiseSamples":[2,16],"tapCountFeature":false,"tapEncoder":"linear-relu","tapFeatureInverseStandardDeviation":[1.129726529121399,1.0906636714935303,3.25871205329895,13.365403175354004,0.169048473238945],"tapFeatureMean":[0.393989235162735,0.02706373855471611,0.8846182823181152,0.9539855718612671,0.9779379367828369],"tapFeatureVersion":5,"tapInputBias":[-0.05968135967850685,0.40128645300865173,0.3676106631755829,0.43632081151008606,0.2667112648487091,-0.28360697627067566],"tapInputWeights":[0.1367875188589096,-0.11661709100008011,-0.3707384467124939,-0.08733858168125153,1.951775312423706,-2.295248031616211,3.7642486095428467,-0.14622488617897034,0.2124585211277008,-1.09938383102417,0.27411553263664246,-0.9121370315551758,0.2122669517993927,0.15696923434734344,-4.478344917297363,-3.043544054031372,1.72374427318573,-0.17449459433555603,0.22755563259124756,-1.3451639413833618,0.16430269181728363,-0.37391841411590576,-0.014916449785232544,-0.625052809715271,-1.0245423316955566,-0.9597188234329224,1.5213099718093872,0.1632615476846695,-0.42775213718414307,-0.5722843408584595],"tokenWidth":6,"valueProjectionWeights":[-0.5791106224060059,-0.5383517742156982,-0.42644476890563965,0.8547752499580383,0.13658058643341064,-0.6452930569648743,-0.34030798077583313,0.16021066904067993,-1.0805267095565796,0.5308062434196472,0.2891160547733307,-0.295070081949234,-0.30386441946029663,0.5528252124786377,0.3455732464790344,-0.6142981648445129,-0.011208402924239635,-0.3313365876674652,1.2750017642974854,-0.15464529395103455,0.45798465609550476,0.015851326286792755,-1.2394341230392456,1.51675283908844,0.7760326862335205,-1.568787693977356,0.698053240776062,0.8221307992935181,-0.3420703709125519,0.5127549171447754,-0.6207800507545471,0.027017507702112198,0.4534338414669037,-0.22769692540168762,-0.43250134587287903,0.6465526223182678],"viewFeatures":true}');var pf={};pf=JSON.parse('{"aoCountFeature":true,"architecture":"attention-v3-pilot","attention":"softmax","dynamicQueries":true,"formatVersion":5,"globalBias":[-0.3198130428791046,0.4621964693069458,0.11979507654905319,-0.3362836241722107,-0.03246693313121796,0.36117494106292725],"globalFeatureInverseStandardDeviation":[13.75318431854248,1.9015464782714844,1.5972281694412231,3.3482253551483154,3.1128716468811035,4.714102745056152,2.82527494430542],"globalFeatureMean":[0.9555054903030396,-0.5014526844024658,0.02391631156206131,0.002844449831172824,0.5547052025794983,0.6744586825370789,2.4688093662261963],"globalWeights":[-0.011659174226224422,0.03575826436281204,0.0659068375825882,-0.005945529788732529,0.09485199302434921,0.7067717909812927,-0.013656503520905972,0.10924661159515381,-0.0021182671189308167,0.0011400303337723017,-0.0005970761412754655,-0.014494558796286583,-0.05558965355157852,-0.009519142098724842,0.13093283772468567,-0.0008799858624115586,-0.06892896443605423,0.006082552019506693,-0.021069327369332314,-0.008815400302410126,-0.031907256692647934,1.0449752807617188,-0.06077992171049118,0.018840966746211052,-0.0030590512324124575,-0.02545272558927536,-0.06604462116956711,-0.01738095097243786,-0.3082149922847748,-0.12470187246799469,-0.3938072621822357,-0.006867499090731144,-0.0894615650177002,-0.1576204150915146,-0.06304008513689041,-0.02727997489273548,-0.09531105309724808,0.16344937682151794,-0.0011814470635727048,-0.11285676062107086,-0.20248013734817505,0.007925343699753284],"halfResolution":true,"headBias":[-0.005491150077432394,0.09067370742559433,0.38472336530685425,0.3219999670982361,-0.3463800251483917,0.1648607850074768],"headWeights":[0.12697002291679382,1.486151933670044,-0.6321180462837219,1.0358647108078003,0.19681382179260254,1.0987634658813477,-2.400468349456787,2.185788869857788,0.3948235809803009,-0.07627931237220764,1.1911675930023193,2.200221300125122,0.6626771092414856,-0.37286797165870667,-1.6102510690689087,0.040450505912303925,-0.7545972466468811,-2.2289867401123047,1.1527806520462036,-0.26928940415382385,0.6136049032211304,-1.1754579544067383,-0.4376399517059326,-0.5459316372871399,0.0010903991060331464,0.6588382124900818,-0.34718120098114014,-0.37239518761634827,0.024124285206198692,0.6609070301055908,-0.710561990737915,0.21747325360774994,0.6900713443756104,0.4795707166194916,0.3859097361564636,0.06570284813642502,0.3022500276565552,0.011044642888009548,-0.07519306242465973,-0.217575803399086,-0.7890531420707703,-0.7999507188796997,0.5893385410308838,-0.840714693069458,-0.12399818748235703,0.07027088850736618,0.12362434715032578,0.1724563091993332,-0.16638433933258057,0.479497492313385,-0.1266680806875229,0.07807710021734238,0.19778770208358765,0.9826390147209167,0.0045632487162947655,-0.9945358037948608,0.4166831076145172,-0.6617562174797058,0.435362845659256,-0.4251214265823364,0.042026881128549576,1.0004266500473022,-0.42482319474220276,0.10521756112575531,-0.6241959929466248,-0.08027149736881256,-0.029701415449380875,-0.001538985874503851,-0.032443657517433167,0.20462368428707123,0.01400839164853096,-0.07756165415048599,-0.35733434557914734,-0.07182656973600388,-0.03510478883981705,-0.03367917984724045,-0.6418298482894897,-0.16706225275993347,0.009849101305007935,0.7374500632286072,-1.7371770143508911,-0.9573900103569031,-1.595025897026062,-0.32510197162628174,0.21796202659606934,-0.061913639307022095,-0.04327717050909996,0.4143458902835846,1.2904736995697021,0.38356146216392517,-0.568250834941864,0.1093679741024971,0.6875637173652649,-0.020610814914107323,0.5238576531410217,0.7289501428604126,-0.09038779139518738,0.7243658900260925,-0.5790347456932068,-0.05818081647157669,-0.21121671795845032,0.2240002304315567,-0.5271614193916321,-0.6503554582595825,0.13784991204738617,0.083452507853508,0.20016145706176758,0.17993955314159393,0.08826418966054916,0.4003436863422394,-0.104472815990448,-0.17553770542144775,-0.38760995864868164,0.03262068331241608,0.8973648548126221,-0.4956895112991333,0.23113630712032318,0.2059357762336731,0.16896586120128632,-0.4677483141422272,0.21322685480117798,-0.19283628463745117,0.4886004626750946,0.2877121567726135,0.229716956615448,-0.4374759793281555,0.43165263533592224,-0.14368227124214172,-0.8074246048927307,0.03832073509693146,0.8028852343559265,-0.4065983295440674,-0.9018722772598267,0.5889996290206909,1.1141420602798462,-0.8406279683113098,-0.581637442111969,1.268032431602478,0.21262231469154358,-0.0448884479701519,-0.5887182354927063,0.20177946984767914,-0.4357456862926483,-0.7045614123344421],"headWidth":6,"keyProjectionWeights":[0.3196025788784027,0.41115787625312805,0.5520728826522827,1.5160213708877563,-0.1650206744670868,-0.6802523136138916,-0.6249227523803711,-0.8044249415397644,0.8723970651626587,-0.1537444293498993,0.978257954120636,0.5356707572937012,0.38293805718421936,-0.7429642081260681,-0.14657729864120483,-0.8046625256538391,0.5713147521018982,-1.272758960723877,-0.8102282881736755,0.2579136788845062,1.8006619215011597,-3.361179828643799,-0.12005804479122162,-0.5009894967079163,-1.1810256242752075,-0.3583584427833557,-0.0739733874797821,0.15955999493598938,0.40309274196624756,-0.37445375323295593,0.3187107741832733,0.6644556522369385,-0.07355386018753052,-1.1062809228897095,0.08947483450174332,0.08639319241046906],"name":"halfres-lowend-ao4-8-taps2-8-r24-w6-10m","outputBias":-0.008064254187047482,"outputWeights":[0.05921441689133644,-0.11912118643522263,0.12144560366868973,0.07663485407829285,-0.15401549637317657,0.08530080318450928],"queryCount":4,"queryFromFirstPassAO":true,"queryProjectionWeights":[0.9439855813980103,0.2634672522544861,-2.798868179321289,1.28986394405365,0.015298767015337944,-1.0957112312316895,0.22253455221652985,-0.9855132102966309,-0.11677511036396027,-0.7050121426582336,-0.5463969111442566,0.36258527636528015,0.404987096786499,0.8095003366470337,-0.3161497712135315,1.5516482591629028,0.3189839720726013,-0.519627571105957,-0.43169212341308594,-2.062901020050049,2.0220491886138916,-2.6193349361419678,-0.5738628506660461,-0.007839156314730644,0.20730368793010712,0.3266517221927643,1.0123913288116455,1.2757887840270996,0.7285013794898987,-1.5216072797775269,-0.18242749571800232,-0.1601787954568863,-0.3352344334125519,1.1276977062225342,0.22801077365875244,-0.19539566338062286,-0.14803293347358704,-2.357962131500244,-2.9891157150268555,0.5116599202156067,-0.505539059638977,-0.28880056738853455,0.14494404196739197,-0.9457935690879822,-2.6363792419433594,-0.03499924764037132,-0.20277877151966095,-0.40832045674324036,0.7324828505516052,0.5909420251846313,0.05086839199066162,0.7301332354545593,0.4303695857524872,0.016722282394766808,-0.8610791563987732,-1.8339946269989014,1.310667634010315,-1.5207628011703491,-0.009985758922994137,0.4485096335411072,-0.04359700158238411,-0.6340705156326294,2.8351168632507324,-0.012090243399143219,0.48313698172569275,-0.5672005414962769,0.2623421251773834,-1.9412641525268555,-4.415369033813477,1.308350920677185,0.34898725152015686,-1.304937720298767,-0.7426295876502991,0.9071046113967896,1.6402188539505005,-0.8991245031356812,-0.5255399346351624,0.2967768609523773,0.17994362115859985,1.6290701627731323,-1.4749226570129395,-0.3682224154472351,0.053420890122652054,-0.5845384001731873,0.8563029170036316,-1.2358616590499878,-0.5046566724777222,0.7880385518074036,0.25138530135154724,0.05738065391778946,-0.46602511405944824,-0.43377381563186646,0.24630382657051086,-0.9830443859100342,0.1665915995836258,0.6318179965019226,-0.5698667168617249,-1.0392647981643677,1.8079851865768433,0.24400252103805542,0.3969854414463043,0.0694936141371727,-0.2979617416858673,-0.1347111314535141,0.014600541442632675,0.20383712649345398,0.4279293417930603,-0.056503064930438995,-0.12996114790439606,-1.782130241394043,-0.10443630814552307,1.2110345363616943,-0.0820847675204277,-0.36476296186447144,0.39254459738731384,0.09328363090753555,-2.6527786254882812,0.05625227466225624,0.027634616941213608,-1.1020320653915405,0.29280638694763184,0.6204910278320312,-1.8372011184692383,0.5345343947410583,0.11145419627428055,0.40972527861595154,0.26381367444992065,0.40174195170402527,0.5196073651313782,-1.3149847984313965,0.133244127035141,-0.14544466137886047,0.18221737444400787,-0.2907179594039917,2.59808611869812,1.2028559446334839,0.16173136234283447,-0.04112636297941208,-0.577499508857727,-0.349185585975647,0.9895521998405457,0.07286140322685242,0.13262540102005005,0.728203296661377],"summaryQueries":[-0.6004841923713684,0.4441118538379669,-0.5248870849609375,-0.4831331670284271,0.3529265820980072,0.4784294664859772,-0.26624274253845215,0.47364991903305054,0.20335544645786285,-0.34292635321617126,0.2609531283378601,-0.9677605628967285,-0.5737055540084839,0.28534114360809326,0.161922886967659,0.3595702052116394,0.8298744559288025,-0.25901392102241516,-0.26474785804748535,0.6882280111312866,0.2539561688899994,-0.7672181725502014,-0.335147887468338,-0.7452542185783386],"supportedAOSamples":[4,8],"supportedDenoiseSamples":[2,8],"tapCountFeature":false,"tapEncoder":"linear-relu","tapFeatureInverseStandardDeviation":[1.1515717506408691,1.0871944427490234,3.143930435180664,12.819302558898926,0.16889989376068115],"tapFeatureMean":[0.4169483482837677,0.027962181717157364,0.8749999403953552,0.9536586403846741,1.0255751609802246],"tapFeatureVersion":5,"tapInputBias":[0.19159507751464844,0.6269030570983887,0.6338620781898499,0.5564900636672974,0.35316258668899536,-0.2602163851261139],"tapInputWeights":[0.896274209022522,-6.723811626434326,-0.5586385726928711,0.18324045836925507,1.0927767753601074,0.07140769809484482,5.00568151473999,-0.27998945116996765,-0.13933396339416504,1.2269103527069092,0.6970008611679077,-5.501674175262451,0.18685966730117798,0.044365085661411285,-1.9498289823532104,0.12290377169847488,-0.9575690627098083,0.41391539573669434,0.32891175150871277,-1.7544350624084473,-3.2326886653900146,5.646435737609863,-0.16970933973789215,-0.040028393268585205,-1.3030297756195068,-5.924145221710205,-0.22688867151737213,-0.05720207467675209,0.27684393525123596,-2.4887847900390625],"tokenWidth":6,"valueProjectionWeights":[-0.17890113592147827,0.035887137055397034,-0.6631529331207275,0.7090420126914978,0.5978066325187683,-0.21369442343711853,-0.248879536986351,-0.4442882537841797,-0.3240104913711548,-0.08670275658369064,0.12696222960948944,0.08949488401412964,-0.6833963990211487,0.1935519278049469,1.2395929098129272,-0.8060399889945984,-0.37402594089508057,-0.0259151142090559,-0.17773492634296417,0.5507774949073792,-0.18875859677791595,0.38419610261917114,-0.5286281704902649,0.39932018518447876,0.47954198718070984,-0.21882106363773346,-0.3402658998966217,0.9642471075057983,-0.10009662806987762,-0.1036665216088295,-0.06740610301494598,0.10254493355751038,-0.5368606448173523,0.5164257884025574,-0.0014515522634610534,-0.30093300342559814],"viewFeatures":true}');var js=[qt(ff),qt(uf),qt(pf),qt(df)],Or=5,Zc=6,wv=i=>{let e=i.tokenWidth,t=i.queryCount*e,n=Zc+(i.aoCountFeature?1:0);return[["tapInputWeights",e*Or],["tapInputBias",e],["tapFeatureMean",Or],["tapFeatureInverseStandardDeviation",Or],["globalWeights",e*n],["globalBias",e],["globalFeatureMean",n],["globalFeatureInverseStandardDeviation",n],["summaryQueries",t],["queryProjectionWeights",t*e],["keyProjectionWeights",e*e],["valueProjectionWeights",e*e],["headWeights",i.headWidth*t],["headBias",i.headWidth],["outputWeights",i.headWidth]]},rf=i=>i?.length===2&&i.every(Number.isInteger)&&i[0]>=1&&i[0]<=i[1];for(let i of js)if(i.architecture!=="attention-v3-pilot"||i.formatVersion!==5||i.halfResolution!==void 0&&typeof i.halfResolution!="boolean"||!rf(i.supportedAOSamples)||!rf(i.supportedDenoiseSamples)||i.supportedDenoiseSamples[1]>16||!i.dynamicQueries||!i.queryFromFirstPassAO||!i.viewFeatures||i.tapCountFeature||i.tapFeatureVersion!==5||i.tapEncoder!=="linear-relu"||i.attention!=="softmax"||![i.tokenWidth,i.queryCount,i.headWidth].every(e=>Number.isInteger(e)&&e>0)||!Number.isFinite(i.outputBias)||wv(i).some(([e,t])=>i[e]?.length!==t||i[e].some(n=>!Number.isFinite(n))))throw new Error(`The bundled N8AO neural denoise model ${i.name} has an unsupported layout.`);var af=([i,e],t)=>t>=i&&t<=e,mf=(i,e,t=!1)=>js.find(n=>!!n.halfResolution==!!t&&af(n.supportedAOSamples,i)&&af(n.supportedDenoiseSamples,e))??null,gf=i=>{if(!Number.isFinite(i))throw new Error("The bundled N8AO neural model contains a non-finite value.");if(i===0)return"0.0";let e=Math.fround(i).toPrecision(9).replace(/\.?0+(e|$)/,"$1");return/[.eE]/.test(e)?e:`${e}.0`},lo=(i,e)=>i===0?null:`${gf(i)} * ${e}`,co=i=>i===0?null:gf(i),ho=i=>i.filter(Boolean).join(" + ")||"0.0",Tn=i=>Array.from({length:i},(e,t)=>t),of=(i,e,t,n,s,r,a=[])=>{let o=r+a.length;return Tn(s).map(l=>{let h=e[l],u=Tn(o).map(f=>{let d=i[l*o+f]*n[f];return h-=d*t[f],d});return a.forEach((f,d)=>{h+=u[r+d]*f}),{offset:h,coefficients:u.slice(0,r)}})},lf=(i,e,t)=>`
    void ${i}(float raw[${t}], out float token[NEURAL_TOKEN_WIDTH]) {
${e.map(({offset:n,coefficients:s},r)=>`        token[${r}] = max(${ho([co(n),...s.map((a,o)=>lo(a,`raw[${o}]`))])}, 0.0);`).join(`
`)}
    }
`,cf=i=>`float[${i}](${new Array(i).fill("0.0").join(", ")})`,Ev=(i,e)=>{let t=i.tokenWidth,n=i.queryCount,s=i.headWidth,r=n*t,a=lf("neuralEncodeTap",of(i.tapInputWeights,i.tapInputBias,i.tapFeatureMean,i.tapFeatureInverseStandardDeviation,t,Or),Or),o=lf("neuralEncodeCenter",of(i.globalWeights,i.globalBias,i.globalFeatureMean,i.globalFeatureInverseStandardDeviation,t,Zc,i.aoCountFeature?[Math.log2(e)]:[]),Zc),l=1/Math.sqrt(t),h=(p,I)=>i.keyProjectionWeights[p*t+I],u=(p,I)=>i.valueProjectionWeights[p*t+I],f=(p,I)=>{let A=Math.floor(p/t),E=p%t;return l*Tn(t).reduce((H,L)=>H+h(L,E)*i.queryProjectionWeights[(A*t+L)*t+I],0)},d=p=>{let I=Math.floor(p/t),A=p%t;return l*Tn(t).reduce((E,H)=>E+h(H,A)*i.summaryQueries[I*t+H],0)},m=(p,I)=>{let A=Math.floor(I/t),E=I%t;return Tn(t).reduce((H,L)=>H+i.headWeights[p*r+A*t+L]*u(L,E),0)},x=`
    void neuralMakeQueries(float token[NEURAL_TOKEN_WIDTH], out float queries[NEURAL_QUERY_WIDTH]) {
${Tn(r).map(p=>`        queries[${p}] = ${ho([co(d(p)),...Tn(t).map(I=>lo(f(p,I),`token[${I}]`))])};`).join(`
`)}
    }
`,y=`
    void neuralAttend(
        float token[NEURAL_TOKEN_WIDTH],
        float queries[NEURAL_QUERY_WIDTH],
        inout float summary[NEURAL_QUERY_WIDTH],
        inout float denominator[NEURAL_QUERY_COUNT]
    ) {
        float weight;
${Tn(n).map(p=>[`        weight = exp(min(${Tn(t).map(I=>`queries[${p*t+I}] * token[${I}]`).join(" + ")}, 60.0));`,`        denominator[${p}] += weight;`,...Tn(t).map(I=>`        summary[${p*t+I}] += weight * token[${I}];`)].join(`
`)).join(`
`)}
    }
`,g=`
    float neuralHead(float summary[NEURAL_QUERY_WIDTH], float denominator[NEURAL_QUERY_COUNT]) {
${Tn(n).map(p=>`        float inverseDenominator${p} = 1.0 / max(denominator[${p}], 1e-12);`).join(`
`)}
${Tn(s).map(p=>`        float head${p} = max(${ho([co(i.headBias[p]),...Tn(r).map(I=>lo(m(p,I),`summary[${I}] * inverseDenominator${Math.floor(I/t)}`))])}, 0.0);`).join(`
`)}
        return ${ho([co(i.outputBias),...Tn(s).map(p=>lo(i.outputWeights[p],`head${p}`))])};
    }
`;return[`
    #define NEURAL_TOKEN_WIDTH ${t}
    #define NEURAL_QUERY_COUNT ${n}
    #define NEURAL_QUERY_WIDTH ${r}
    #define NEURAL_ZERO_SUMMARY ${cf(r)}
    #define NEURAL_ZERO_DENOMINATOR ${cf(n)}
`,a,o,x,y,g].join(`
`)},Jc=new Map,Av=(i,e,t=!1)=>{let n=mf(i,e,t);if(!n)return null;let s=`${n.name}:${n.aoCountFeature?i:""}`;return Jc.has(s)||Jc.set(s,Ev(n,i)),Jc.get(s)};var bv=[Math.min(...js.map(i=>i.supportedAOSamples[0])),Math.max(...js.map(i=>i.supportedAOSamples[1]))],Tv=[Math.min(...js.map(i=>i.supportedDenoiseSamples[0])),Math.max(...js.map(i=>i.supportedDenoiseSamples[1]))],uo={aoSamples:{range:bv,fallback:16},denoiseSamples:{range:Tv,fallback:8},denoiseRadius:{range:[12,12],fallback:12},denoiseIterations:{range:[2,2],fallback:2}},vf=(i,e)=>{let[t,n]=uo[i].range;return e>=t&&e<=n},Cv=(i,e)=>{if(!(i in uo)||vf(i,e))return null;let[t,n]=uo[i].range,s=t===n?`stays ${t}`:`is ${t}-${n}`;return`[N8AO] ${i} ${s} while neuralDenoise is on, so ${e} was ignored. Turn neuralDenoise off to change it.`},Rv=i=>{let e={};for(let[t,{fallback:n}]of Object.entries(uo))vf(t,i[t])||(e[t]={from:i[t],to:n},i[t]=n);return e},Iv=(i,e)=>{for(let[t,{from:n,to:s}]of Object.entries(e))i[t]===s&&(i[t]=n)},hf=!1,Dv=i=>{!i&&!hf&&(console.warn("[N8AO] depthAwareUpsampling is always on; setting it to false does nothing."),hf=!0)},_v=i=>{let e=i.configuration,t=i.shouldUseNeuralDenoise(),n=e.denoiseIterations;return Object.freeze({aoSamples:e.aoSamples,resolution:e.halfRes?"half":"full",denoiser:n<=0?"none":t?"neural":"bilateral",neuralModel:t?mf(e.aoSamples,e.denoiseSamples,e.halfRes).name:null,denoiseSamples:e.denoiseSamples,denoiseIterations:n,denoiseRadius:e.denoiseRadius*(e.halfRes&&t?2:1),upsampling:e.halfRes?t?"learned":"depth-aware":"none",depthMips:i.depthMipsSupported})},nn={};nn=JSON.parse('{"architecture":"upsample-attention","featureInverseStandardDeviation":[2.15287184715271,2.1782360076904297,1.764146089553833,2.1500561237335205,1.5223102569580078,1.5223102569580078],"featureMean":[0.2157563716173172,-0.009060523472726345,0.4620492160320282,0.2185668796300888,-0.00004641203850042075,-0.00017390046559739858],"features":["neighbour AO","signed log1p height / half-res pixel","log1p in-plane distance / half-res pixel","normal agreement (neighbour z rebuilt from x, y)","screen offset x (half-res pixels)","screen offset y (half-res pixels, image-down)"],"formatVersion":1,"headBias":[-0.49836212396621704,-0.43638864159584045,-0.3448403477668762,0.0033751260489225388],"headWeights":[-0.23859690129756927,-0.2528063654899597,0.22717684507369995,0.08138161152601242,-0.062013860791921616,-0.01890455186367035,0.2710539996623993,-0.27808088064193726,0.3076658844947815,-1.5691200494766235,0.026774078607559204,0.38608577847480774,-0.5885924100875854,-0.40551555156707764,-0.17834876477718353,-0.5946246981620789],"headWidth":4,"logitBias":0.08565108478069305,"logitWeights":[-3.3090972900390625,-1.2691282033920288,-1.1384304761886597,-1.8641293048858643],"name":"upsample-attn-4-4-rebuilt-z-9.6m","outputBias":0.0016174089396372437,"outputWeights":[0.04738158732652664,-0.06951392441987991,-0.3849789500236511,-0.11321425437927246],"tokenBias":[2.5444843769073486,1.410379409790039,0.4129602015018463,-0.38071635365486145],"tokenWeights":[0.3278087079524994,0.14286136627197266,0.2755000591278076,-1.5989429950714111,-0.02162809856235981,0.01151680201292038,-0.4501010775566101,-0.6712762117385864,0.30405083298683167,-0.4180987775325775,0.05493999272584915,-0.054325446486473083,0.28790152072906494,0.27217385172843933,-0.9258096814155579,-0.31214186549186707,0.06527978926897049,0.08434554189443588,0.8333116769790649,-0.9605820178985596,-0.5541027188301086,-0.638063371181488,-0.0674639567732811,0.020165318623185158],"tokenWidth":4,"trainedOn":"600 scenes at half resolution, 4-64 AO samples, 2-16 denoise samples, shipped neural denoisers"}');var hs=6,Bn=qt(nn).tokenWidth,Ks=qt(nn).headWidth,Pv=[["featureMean",hs],["featureInverseStandardDeviation",hs],["tokenWeights",Bn*hs],["tokenBias",Bn],["logitWeights",Bn],["headWeights",Ks*Bn],["headBias",Ks],["outputWeights",Ks]];if(qt(nn).architecture!=="upsample-attention"||qt(nn).formatVersion!==1||![Bn,Ks].every(i=>Number.isInteger(i)&&i>0)||!Number.isFinite(qt(nn).logitBias)||!Number.isFinite(qt(nn).outputBias)||Pv.some(([i,e])=>qt(nn)[i]?.length!==e||qt(nn)[i].some(t=>!Number.isFinite(t))))throw new Error("The bundled N8AO neural upsample model has an unsupported layout.");var Lr=i=>{if(i===0)return"0.0";let e=Math.fround(i).toPrecision(9).replace(/\.?0+(e|$)/,"$1");return/[.eE]/.test(e)?e:`${e}.0`},ao=(i,e)=>i===0?null:`${Lr(i)} * ${e}`,oo=i=>i.filter(Boolean).join(" + ")||"0.0",cs=i=>Array.from({length:i},(e,t)=>t),Uv=cs(Bn).map(i=>{let e=qt(nn).tokenBias[i],t=cs(hs).map(n=>{let s=qt(nn).tokenWeights[i*hs+n]*qt(nn).featureInverseStandardDeviation[n];return e-=s*qt(nn).featureMean[n],s});return{offset:e,coefficients:t}}),Lv=i=>`float[${i}](${new Array(i).fill("0.0").join(", ")})`,Ov=`
    float neuralUpsample(vec3 worldPos, vec3 normal) {
        ivec2 halfSize = textureSize(tDiffuse, 0);
        vec2 pixelCenter = vUv * resolution * 0.5;
        ivec2 base = min(ivec2(pixelCenter), halfSize - 1);
        // View-space width of one half-res pixel at this depth.
        float footprint = max(2.0 * abs(worldPos.z) * projectionMatrixInv[1][1] / float(halfSize.y), 1e-6);
        float total = 0.0;
        float blendedAO = 0.0;
        float summary[${Bn}] = ${Lv(Bn)};
        for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
                ivec2 p = clamp(base + ivec2(x, y), ivec2(0), halfSize - 1);
                vec4 sampleInfo = texelFetch(tDiffuse, p, 0);
                vec3 delta = getWorldPos(texelFetch(downsampledDepth, p, 0).x, (vec2(p) + 0.5) / vec2(halfSize))
                    - worldPos;
                float height = dot(delta, normal) / footprint;
                float inPlane = sqrt(max(dot(delta, delta) / (footprint * footprint) - height * height, 0.0));
                vec2 screen = vec2(p) + 0.5 - pixelCenter;
                vec2 normalXY = sampleInfo.gb * 2.0 - 1.0;
                vec3 sampleNormal = vec3(normalXY, sqrt(max(1.0 - dot(normalXY, normalXY), 0.0)));
                float f[${hs}] = float[${hs}](
                    sampleInfo.r,
                    sign(height) * log(1.0 + abs(height)),
                    log(1.0 + inPlane),
                    dot(normal, sampleNormal),
                    screen.x,
                    -screen.y
                );
${Uv.map(({offset:i,coefficients:e},t)=>`                float token${t} = max(${oo([Lr(i),...e.map((n,s)=>ao(n,`f[${s}]`))])}, 0.0);`).join(`
`)}
                // Logits stay small, so the softmax needs no running maximum; the clamp only
                // guards against overflow.
                float weight = exp(clamp(${oo([Lr(qt(nn).logitBias),...cs(Bn).map(i=>ao(qt(nn).logitWeights[i],`token${i}`))])}, -60.0, 60.0));
                total += weight;
                blendedAO += weight * sampleInfo.r;
${cs(Bn).map(i=>`                summary[${i}] += weight * token${i};`).join(`
`)}
            }
        }
        float inverseTotal = 1.0 / total;
${cs(Ks).map(i=>`        float head${i} = max(${oo([Lr(qt(nn).headBias[i]),...cs(Bn).map(e=>ao(qt(nn).headWeights[i*Bn+e],`summary[${e}] * inverseTotal`))])}, 0.0);`).join(`
`)}
        return clamp(blendedAO * inverseTotal + ${oo([Lr(qt(nn).outputBias),...cs(Ks).map(i=>ao(qt(nn).outputWeights[i],`head${i}`))])}, 0.0, 1.0);
    }
`,Fv={uniforms:{sceneDepth:{value:null},resolution:{value:new Re},near:{value:.1},far:{value:1e3},viewMatrixInv:{value:new ct},projectionMatrixInv:{value:new ct},projMat:{value:new ct},logDepth:{value:!1},ortho:{value:!1}},depthWrite:!1,depthTest:!1,vertexShader:`
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = vec4(position, 1);
    }`,fragmentShader:`
    uniform highp sampler2D sceneDepth;
    uniform vec2 resolution;
    uniform float near;
    uniform float far;
    uniform bool logDepth;
    uniform bool ortho;
    uniform mat4 viewMatrixInv;
    uniform mat4 projectionMatrixInv;
    uniform mat4 projMat;
    varying vec2 vUv;
    layout(location = 1) out vec4 gNormal;
    vec3 getWorldPosLog(vec3 posS) {
        vec2 uv = posS.xy;
        float z = posS.z;
        float nearZ =near;
        float farZ = far;
        float depth = pow(2.0, z * log2(farZ + 1.0)) - 1.0;
        float a = farZ / (farZ - nearZ);
        float b = farZ * nearZ / (nearZ - farZ);
        float linDepth = a + b / depth;
        vec4 clipVec = vec4(uv, linDepth, 1.0) * 2.0 - 1.0;
        vec4 wpos = projectionMatrixInv * clipVec;
        return wpos.xyz / wpos.w;
      }
      vec3 getWorldPos(float depth, vec2 coord) {
        if (logDepth && !ortho) {
          return getWorldPosLog(vec3(coord, depth));
        }
        if (ortho) {
          #ifdef REVERSEDEPTH
          float z = depth;
          #else
          float z = depth * 2. - 1.;
          #endif
          vec4 clipSpacePosition = vec4(coord * 2. - 1., z, 1.);
          vec4 viewSpacePosition = projectionMatrixInv * clipSpacePosition;
          viewSpacePosition.xyz /= viewSpacePosition.w;
          return viewSpacePosition.xyz;
        }
        vec2 ndc = coord * 2. - 1.;
        #ifdef REVERSEDEPTH
        float ndcZ = depth;
        #else
        float ndcZ = depth * 2. - 1.;
        #endif
        mat4 Q = projectionMatrixInv;
        vec3 view = vec3(Q[0][0] * ndc.x + Q[3][0], Q[1][1] * ndc.y + Q[3][1], Q[3][2]);
        float invW = 1. / (Q[2][3] * ndcZ + Q[3][3]);
        return view * invW;
    }
  
    vec3 computeNormal(vec3 worldPos, vec2 vUv) {
      ivec2 p = ivec2(vUv * resolution);
      float c0 = texelFetch(sceneDepth, p, 0).x;
      float l2 = texelFetch(sceneDepth, p - ivec2(2, 0), 0).x;
      float l1 = texelFetch(sceneDepth, p - ivec2(1, 0), 0).x;
      float r1 = texelFetch(sceneDepth, p + ivec2(1, 0), 0).x;
      float r2 = texelFetch(sceneDepth, p + ivec2(2, 0), 0).x;
      float b2 = texelFetch(sceneDepth, p - ivec2(0, 2), 0).x;
      float b1 = texelFetch(sceneDepth, p - ivec2(0, 1), 0).x;
      float t1 = texelFetch(sceneDepth, p + ivec2(0, 1), 0).x;
      float t2 = texelFetch(sceneDepth, p + ivec2(0, 2), 0).x;
  
      float dl = abs((2.0 * l1 - l2) - c0);
      float dr = abs((2.0 * r1 - r2) - c0);
      float db = abs((2.0 * b1 - b2) - c0);
      float dt = abs((2.0 * t1 - t2) - c0);
  
      vec3 ce = getWorldPos(c0, vUv).xyz;
  
      vec3 dpdx = (dl < dr) ? ce - getWorldPos(l1, (vUv - vec2(1.0 / resolution.x, 0.0))).xyz
                            : -ce + getWorldPos(r1, (vUv + vec2(1.0 / resolution.x, 0.0))).xyz;
      vec3 dpdy = (db < dt) ? ce - getWorldPos(b1, (vUv - vec2(0.0, 1.0 / resolution.y))).xyz
                            : -ce + getWorldPos(t1, (vUv + vec2(0.0, 1.0 / resolution.y))).xyz;
  
      return normalize(cross(dpdx, dpdy));
  }
    bool isBackgroundDepth(float depth) {
      #ifdef REVERSEDEPTH
        return depth == 0.0;
      #else
        return depth == 1.0;
      #endif
    }
    // Later passes rebuild each half-res pixel's position at the pixel's center, but the chosen
    // depth belongs to one of its four full-res samples. On sloped surfaces that puts the position
    // in front of or behind the surface, so the depth is moved along the sample's tangent plane to
    // the center.
    float depthAtCenter(float depth, vec3 position, vec3 normal) {
        if (isBackgroundDepth(depth)) {
            return depth;
        }
        // The center's view ray, through the point at the same depth.
        vec3 center = getWorldPos(depth, vUv);
        vec3 origin = ortho ? center : vec3(0.0);
        vec3 direction = ortho ? vec3(0.0, 0.0, -1.0) : center;
        float facing = dot(direction, normal);
        if (abs(facing) < 1e-6 * length(direction)) {
            return depth;
        }
        vec3 onPlane = origin + direction * (dot(position - origin, normal) / facing);
        // Near grazing angles the plane runs almost along the ray; keep the sample there.
        if (distance(onPlane, center) > 4.0 * distance(position, center)) {
            return depth;
        }
        float centerDepth;
        if (logDepth && !ortho) {
            centerDepth = log2(1.0 - onPlane.z) / log2(far + 1.0);
        } else {
            vec4 clip = projMat * vec4(onPlane, 1.0);
            #ifdef REVERSEDEPTH
            centerDepth = clip.z / clip.w;
            #else
            centerDepth = clip.z / clip.w * 0.5 + 0.5;
            #endif
        }
        // Never move a surface onto or past the near and far planes.
        return centerDepth > 0.0 && centerDepth < 1.0 ? centerDepth : depth;
    }
    void main() {
        vec2 uv = vUv - vec2(0.5) / resolution;
        vec2 pixelSize = vec2(1.0) / resolution;
        highp vec2[4] uvSamples;
        uvSamples[0] = uv;
        uvSamples[1] = uv + vec2(pixelSize.x, 0.0);
        uvSamples[2] = uv + vec2(0.0, pixelSize.y);
        uvSamples[3] = uv + pixelSize;
        float depth00 = texture2D(sceneDepth, uvSamples[0]).r;
        float depth10 = texture2D(sceneDepth, uvSamples[1]).r;
        float depth01 = texture2D(sceneDepth, uvSamples[2]).r;
        float depth11 = texture2D(sceneDepth, uvSamples[3]).r;
        float minDepth = min(min(depth00, depth10), min(depth01, depth11));
        float maxDepth = max(max(depth00, depth10), max(depth01, depth11));
        float targetDepth = minDepth;
        // Checkerboard pattern to avoid artifacts
        if (mod(gl_FragCoord.x + gl_FragCoord.y, 2.0) > 0.5) { 
            targetDepth = maxDepth;
        }
        int chosenIndex = 0;
        float[4] samples;
        samples[0] = depth00;
        samples[1] = depth10;
        samples[2] = depth01;
        samples[3] = depth11;
        for(int i = 0; i < 4; ++i) {
            if (samples[i] == targetDepth) {
                chosenIndex = i;
                break;
            }
        }
        vec3 chosenPos = getWorldPos(samples[chosenIndex], uvSamples[chosenIndex]);
        vec3 chosenNormal = computeNormal(chosenPos, uvSamples[chosenIndex]);
        gl_FragColor = vec4(depthAtCenter(samples[chosenIndex], chosenPos, chosenNormal), 0.0, 0.0, 1.0);
        gNormal = vec4(chosenNormal, 0.0);
    }`},Bv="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",Nv=Uint8Array.from(atob(Bv),i=>i.charCodeAt(0)),kv=Nv,zv=parseInt(Ws.replace(/\D+/g,"")),Hv=zv>=162?class extends Ht{constructor(i=1,e=1,t=1,n={}){super(i,e,{...n,count:t}),this.isWebGLMultipleRenderTargets=!0}}:class extends Ht{constructor(i=1,e=1,t=1,n={}){super(i,e,n),this.isWebGLMultipleRenderTargets=!0;let s=this.texture;this.texture=[];for(let r=0;r<t;r++)this.texture[r]=s.clone(),this.texture[r].isRenderTargetTexture=!0}setSize(i,e,t=1){if(this.width!==i||this.height!==e||this.depth!==t){this.width=i,this.height=e,this.depth=t;for(let n=0,s=this.texture.length;n<s;n++)this.texture[n].image.width=i,this.texture[n].image.height=e,this.texture[n].image.depth=t;this.dispose()}this.viewport.set(0,0,i,e),this.scissor.set(0,0,i,e)}copy(i){this.dispose(),this.width=i.width,this.height=i.height,this.depth=i.depth,this.scissor.copy(i.scissor),this.scissorTest=i.scissorTest,this.viewport.copy(i.viewport),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,i.depthTexture!==null&&(this.depthTexture=i.depthTexture.clone()),this.texture.length=0;for(let e=0,t=i.texture.length;e<t;e++)this.texture[e]=i.texture[e].clone(),this.texture[e].isRenderTargetTexture=!0;return this}};function xf(i,e,t){if(e.getQueryParameter(i,e.QUERY_RESULT_AVAILABLE)){let r=e.getQueryParameter(i,e.QUERY_RESULT)/1e6;t.lastTime=t.lastTime===0?r:t.timeRollingAverage*t.lastTime+(1-t.timeRollingAverage)*r}else setTimeout(()=>{xf(i,e,t)},1)}var ln={Default:1,Log:2,Reverse:3},fo=class extends Dn{constructor(e,t,n=512,s=512){super(),this.width=Math.floor(n),this.height=Math.floor(s),this.clear=!0,this._neuralReplaced={},this.camera=t,this.scene=e,this.configuration=new Proxy({aoSamples:16,aoRadius:5,aoTones:0,denoiseSamples:8,denoiseRadius:12,distanceFalloff:1,intensity:5,denoiseIterations:2,renderMode:0,biasOffset:0,biasMultiplier:0,color:new $e(0,0,0),gammaCorrection:!0,depthBufferType:ln.Default,screenSpaceRadius:!1,halfRes:!1,depthAwareUpsampling:!0,autoRenderBeauty:!0,colorMultiply:!0,transparencyAware:!1,stencil:!1,accumulate:!1,neuralDenoise:!1},{set:(r,a,o)=>{if(a==="depthAwareUpsampling")return Dv(o),!0;let l=r.neuralDenoise?Cv(a,o):null;if(l)return console.error(l),!0;let h=r[a];if(r[a]=o,o.equals?o.equals(h)||this.firstFrame():h!==o&&this.firstFrame(),a==="aoSamples"&&h!==o&&(this.configureAOPass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),r.neuralDenoise&&this.configureDenoisePass(this.configuration.depthBufferType,this.camera.isOrthographicCamera)),a==="denoiseSamples"&&h!==o&&this.configureDenoisePass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),a==="neuralDenoise"&&h!==o){let u=r.aoSamples;o?this._neuralReplaced=Rv(r):(Iv(r,this._neuralReplaced),this._neuralReplaced={}),r.aoSamples!==u&&this.configureAOPass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configureDenoisePass(this.configuration.depthBufferType,this.camera.isOrthographicCamera)}return a==="halfRes"&&h!==o&&(this.configureAOPass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),r.neuralDenoise&&this.configureDenoisePass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configureHalfResTargets(),this.configureEffectCompositer(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.setSize(this.width,this.height)),a==="transparencyAware"&&h!==o&&(this.autoDetectTransparency=!1,this.configureTransparencyTarget()),a==="stencil"&&h!==o&&(this.beautyRenderTarget.dispose(),this.beautyRenderTarget=new Ht(this.width,this.height,{minFilter:Nt,magFilter:zt,type:Kt,format:Qt,stencilBuffer:o}),this.beautyRenderTarget.depthTexture=new Wi(this.width,this.height,o?Ni:Gn),this.beautyRenderTarget.depthTexture.format=o?ki:pi),!0}}),this.depthMipsSupported=!0,this.depthMipAtlas=new Yc,this.samples=[],this.samplesDenoise=[],this.autoDetectTransparency=!0,this.frame=0,this.lastViewMatrix=new ct,this.lastProjectionMatrix=new ct,this.beautyRenderTarget=new Ht(this.width,this.height,{minFilter:Nt,magFilter:zt,type:Kt,format:Qt,stencilBuffer:!1}),this.beautyRenderTarget.depthTexture=new Wi(this.width,this.height,Gn),this.beautyRenderTarget.depthTexture.format=pi,this.configureEffectCompositer(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configureSampleDependentPasses(),this.configureHalfResTargets(),this.detectTransparency(),this.configureTransparencyTarget(),this.writeTargetInternal=new Ht(this.width,this.height,{minFilter:Nt,magFilter:Nt,depthBuffer:!1,format:Qt}),this.readTargetInternal=new Ht(this.width,this.height,{minFilter:Nt,magFilter:Nt,depthBuffer:!1,format:Qt}),this.accumulationRenderTarget=new Ht(this.width,this.height,{minFilter:Nt,magFilter:Nt,depthBuffer:!1,format:Qt,type:Kt,stencilBuffer:!1,depthBuffer:!1,alpha:!0}),this.bluenoise=new vr(kv,128,128),this.accumulationQuad=new Ei(new Ft({uniforms:{frame:{value:0},tDiffuse:{value:null}},transparent:!0,opacity:1,vertexShader:`
             varying vec2 vUv;
             void main() {
                 vUv = uv;
                 gl_Position = vec4(position, 1);
             }`,fragmentShader:`
             uniform sampler2D tDiffuse;
             uniform float frame;
                varying vec2 vUv;
                void main() {
                    vec4 color = texture2D(tDiffuse, vUv);
                    gl_FragColor = vec4(color.rgb, 1.0 / (frame + 1.0));
                }
                `})),this.bluenoise.colorSpace=Un,this.bluenoise.wrapS=gi,this.bluenoise.wrapT=gi,this.bluenoise.minFilter=zt,this.bluenoise.magFilter=zt,this.bluenoise.needsUpdate=!0,this.lastTime=0,this.timeRollingAverage=.99,this._r=new Re,this._c=new $e}configureDepthDownsample(){let e={...Fv};this.configuration.depthBufferType===ln.Reverse&&(e.fragmentShader=`#define REVERSEDEPTH
`+e.fragmentShader),this.depthDownsampleQuad?.dispose(),this.depthDownsampleQuad=new Ei(new Ft(e))}configureHalfResTargets(){this.firstFrame(),this.configuration.halfRes?(this.depthDownsampleTarget=new Hv(Math.floor(this.width/2),Math.floor(this.height/2),2),Ws<=161&&(this.depthDownsampleTarget.textures=this.depthDownsampleTarget.texture),this.depthDownsampleTarget.textures[0].format=ls,this.depthDownsampleTarget.textures[0].type=dn,this.depthDownsampleTarget.textures[0].minFilter=zt,this.depthDownsampleTarget.textures[0].magFilter=zt,this.depthDownsampleTarget.textures[0].depthBuffer=!1,this.depthDownsampleTarget.textures[1].format=Qt,this.depthDownsampleTarget.textures[1].type=Kt,this.depthDownsampleTarget.textures[1].minFilter=zt,this.depthDownsampleTarget.textures[1].magFilter=zt,this.depthDownsampleTarget.textures[1].depthBuffer=!1,this.configureDepthDownsample()):(this.depthDownsampleTarget&&(this.depthDownsampleTarget.dispose(),this.depthDownsampleTarget=null),this.depthDownsampleQuad&&(this.depthDownsampleQuad.dispose(),this.depthDownsampleQuad=null))}detectTransparency(){if(this.autoDetectTransparency){let e=!1;this.scene.traverse(t=>{t.material&&t.material.transparent&&(e=!0)}),this.configuration.transparencyAware=e}}configureTransparencyTarget(){this.configuration.transparencyAware?(this.transparencyRenderTargetDWFalse=new Ht(this.width,this.height,{minFilter:Nt,magFilter:zt,type:Kt,format:Qt}),this.transparencyRenderTargetDWTrue=new Ht(this.width,this.height,{minFilter:Nt,magFilter:zt,type:Kt,format:Qt}),this.transparencyRenderTargetDWTrue.depthTexture=new Wi(this.width,this.height,Gn),this.depthCopyPass=new Ei(new Ft({uniforms:{depthTexture:{value:this.depthTexture},reverseDepthBuffer:{value:this.configuration.depthBufferType===ln.Reverse}},vertexShader:`
                        varying vec2 vUv;
                        void main() {
                            vUv = uv;
                            gl_Position = vec4(position, 1);
                        }`,fragmentShader:`
                        uniform sampler2D depthTexture;
                        uniform bool reverseDepthBuffer;
                        varying vec2 vUv;
                        void main() {
                            if (reverseDepthBuffer) {
                           float d = 1.0 - texture2D(depthTexture, vUv).r;
                       
                           d += 0.00001;
                           gl_FragDepth = 1.0 - d;
                        } else {
                            float d = texture2D(depthTexture, vUv).r;
                            d += 0.00001;
                            gl_FragDepth = d;
                        }
                           gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
                        }
                        `}))):(this.transparencyRenderTargetDWFalse&&(this.transparencyRenderTargetDWFalse.dispose(),this.transparencyRenderTargetDWFalse=null),this.transparencyRenderTargetDWTrue&&(this.transparencyRenderTargetDWTrue.dispose(),this.transparencyRenderTargetDWTrue=null),this.depthCopyPass&&(this.depthCopyPass.dispose(),this.depthCopyPass=null))}renderTransparency(e){let t=this.scene.background,n=e.getClearColor(new $e),s=e.getClearAlpha(),r=new Map,a=e.autoClearDepth;this.scene.traverse(o=>{r.set(o,o.visible)}),this.scene.background=null,e.autoClearDepth=!1,e.setClearColor(new $e(0,0,0),0),this.depthCopyPass.material.uniforms.depthTexture.value=this.beautyRenderTarget.depthTexture,this.depthCopyPass.material.uniforms.reverseDepthBuffer.value=this.configuration.depthBufferType===ln.Reverse,e.setRenderTarget(this.transparencyRenderTargetDWFalse),this.scene.traverse(o=>{o.material&&(o.visible=r.get(o)&&(o.material.transparent&&!o.material.depthWrite&&!o.userData.treatAsOpaque||!!o.userData.cannotReceiveAO))}),e.clear(!0,!0,!0),this.depthCopyPass.render(e),e.render(this.scene,this.camera),e.setRenderTarget(this.transparencyRenderTargetDWTrue),this.scene.traverse(o=>{o.material&&(o.visible=r.get(o)&&o.material.transparent&&o.material.depthWrite&&!o.userData.treatAsOpaque)}),e.clear(!0,!0,!0),this.depthCopyPass.render(e),e.render(this.scene,this.camera),this.scene.traverse(o=>{o.visible=r.get(o)}),e.setClearColor(n,s),this.scene.background=t,e.autoClearDepth=a}configureSampleDependentPasses(){this.firstFrame(),this.configureAOPass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configureDenoisePass(this.configuration.depthBufferType,this.camera.isOrthographicCamera)}configureAOPass(e=ln.Default,t=!1){this.firstFrame(),this.samples=this.generateHemisphereSamples(this.configuration.aoSamples);let n={...yv};n.fragmentShader=n.fragmentShader.replace("16",this.configuration.aoSamples).replace("16.0",this.configuration.aoSamples+".0"),e===ln.Log?n.fragmentShader=`#define LOGDEPTH
`+n.fragmentShader:e===ln.Reverse&&(n.fragmentShader=`#define REVERSEDEPTH
`+n.fragmentShader),t&&(n.fragmentShader=`#define ORTHO
`+n.fragmentShader),this.configuration.halfRes&&(n.fragmentShader=`#define HALFRES
`+n.fragmentShader),this.depthMipsSupported&&(n.fragmentShader=`#define DEPTH_MIP
`+n.fragmentShader),this.effectShaderQuad?(this.effectShaderQuad.material.dispose(),this.effectShaderQuad.material=new Ft(n)):this.effectShaderQuad=new Ei(new Ft(n))}configureDenoisePass(e=ln.Default,t=!1){this.firstFrame(),this.samplesDenoise=this.generateDenoiseSamples(this.configuration.denoiseSamples,11);let n={...Mv};n.fragmentShader=n.fragmentShader.replace("__N8AO_DENOISE_SAMPLES__",this.configuration.denoiseSamples);let s=this.configuration.neuralDenoise?Av(this.configuration.aoSamples,this.configuration.denoiseSamples,this.configuration.halfRes):null;e===ln.Log?n.fragmentShader=`#define LOGDEPTH
`+n.fragmentShader:e===ln.Reverse&&(n.fragmentShader=`#define REVERSEDEPTH
`+n.fragmentShader),t&&(n.fragmentShader=`#define ORTHO
`+n.fragmentShader),this.standardDenoiseMaterial&&this.standardDenoiseMaterial.dispose(),this.neuralDenoiseMaterial&&this.neuralDenoiseMaterial.dispose(),this.standardDenoiseMaterial=new Ft({...n,fragmentShader:n.fragmentShader.replace("__N8AO_NEURAL_DENOISE__","")}),this.neuralDenoiseMaterial=s?new Ft({...n,glslVersion:Sa,fragmentShader:`#define NEURAL_DENOISE
layout(location = 0) out highp vec4 neuralFragColor;
#define gl_FragColor neuralFragColor
`+n.fragmentShader.replace("__N8AO_NEURAL_DENOISE__",s)}):null,this.poissonBlurQuad?this.poissonBlurQuad.material=this.standardDenoiseMaterial:this.poissonBlurQuad=new Ei(this.standardDenoiseMaterial)}shouldUseNeuralDenoise(){return!!this.configuration.neuralDenoise&&this.neuralDenoiseMaterial!==null}get effectiveConfiguration(){return _v(this)}configureEffectCompositer(e=ln.Default,t=!1){this.firstFrame();let n={...Sv};e===ln.Log?n.fragmentShader=`#define LOGDEPTH
`+n.fragmentShader:e===ln.Reverse&&(n.fragmentShader=`#define REVERSEDEPTH
`+n.fragmentShader),t&&(n.fragmentShader=`#define ORTHO
`+n.fragmentShader),this.configuration.halfRes&&(n.fragmentShader=`#define HALFRES
`+n.fragmentShader),this.standardCompositerMaterial?.dispose(),this.neuralCompositerMaterial?.dispose(),this.standardCompositerMaterial=new Ft({...n,fragmentShader:n.fragmentShader.replace("__N8AO_NEURAL_UPSAMPLE__","")}),this.neuralCompositerMaterial=this.configuration.halfRes?new Ft({...n,fragmentShader:`#define NEURAL_UPSAMPLE
`+n.fragmentShader.replace("__N8AO_NEURAL_UPSAMPLE__",Ov)}):null,this.effectCompositerQuad?this.effectCompositerQuad.material=this.standardCompositerMaterial:this.effectCompositerQuad=new Ei(this.standardCompositerMaterial)}generateHemisphereSamples(e){let t=[];for(let n=0;n<e;n++){let s=2.399963*n,r=Math.sqrt(n+.5)/Math.sqrt(e),a=r*Math.cos(s),o=r*Math.sin(s),l=Math.sqrt(1-(a*a+o*o));t.push(new U(a,o,l))}return t}generateDenoiseSamples(e,t){let n=2*Math.PI*t/e,s=1/e,r=s,a=[],o=s,l=0;for(let h=0;h<e;h++)a.push(new Re(Math.cos(l),Math.sin(l)).multiplyScalar(Math.pow(o,.75))),o+=r,l+=n;return a}setSize(e,t){this.firstFrame(),this.width=Math.floor(e),this.height=Math.floor(t);let n=this.configuration.halfRes?Math.floor(this.width/2):this.width,s=this.configuration.halfRes?Math.floor(this.height/2):this.height;this.beautyRenderTarget.setSize(this.width,this.height),this.writeTargetInternal.setSize(n,s),this.readTargetInternal.setSize(n,s),this.accumulationRenderTarget.setSize(n,s),this.configuration.halfRes&&this.depthDownsampleTarget.setSize(n,s),this.configuration.transparencyAware&&(this.transparencyRenderTargetDWFalse.setSize(this.width,this.height),this.transparencyRenderTargetDWTrue.setSize(this.width,this.height))}firstFrame(){this.needsFrame=!0}render(e,t,n,s,r){let o=e.capabilities.reversedDepthBuffer===!0||e.capabilities.reverseDepthBuffer===!0?ln.Reverse:e.capabilities.logarithmicDepthBuffer?ln.Log:ln.Default;this.configuration.depthBufferType!==o&&(this.configuration.depthBufferType=o,this.configureAOPass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configureDenoisePass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configureEffectCompositer(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configuration.halfRes&&this.configureDepthDownsample());let l=e.extensions.has("EXT_color_buffer_float");this.depthMipsSupported!==l&&(this.depthMipsSupported=l,this.configureAOPass(this.configuration.depthBufferType,this.camera.isOrthographicCamera)),this.detectTransparency(),this.camera.updateMatrixWorld(),this.lastViewMatrix.equals(this.camera.matrixWorldInverse)&&this.lastProjectionMatrix.equals(this.camera.projectionMatrix)&&this.configuration.accumulate&&!this.needsFrame?this.frame++:(this.configuration.accumulate&&(e.setRenderTarget(this.accumulationRenderTarget),e.clear(!0,!0,!0)),this.frame=0,this.needsFrame=!1),this.lastViewMatrix.copy(this.camera.matrixWorldInverse),this.lastProjectionMatrix.copy(this.camera.projectionMatrix);let h,u,f;this.debugMode&&(h=e.getContext(),u=h.getExtension("EXT_disjoint_timer_query_webgl2"),u===null&&(console.error("EXT_disjoint_timer_query_webgl2 not available, disabling debug mode."),this.debugMode=!1)),this.configuration.autoRenderBeauty&&(e.setRenderTarget(this.beautyRenderTarget),e.render(this.scene,this.camera),this.configuration.transparencyAware&&this.renderTransparency(e)),this.debugMode&&(f=h.createQuery(),h.beginQuery(u.TIME_ELAPSED_EXT,f));let d=e.xr.enabled;e.xr.enabled=!1,this._r.set(this.width,this.height);let m=this.configuration.aoRadius;if(this.configuration.halfRes&&this.configuration.screenSpaceRadius&&(m*=.5),this.frame<1024/this.configuration.aoSamples){if(this.configuration.halfRes&&(e.setRenderTarget(this.depthDownsampleTarget),this.depthDownsampleQuad.material.uniforms.sceneDepth.value=this.beautyRenderTarget.depthTexture,this.depthDownsampleQuad.material.uniforms.resolution.value=this._r,this.depthDownsampleQuad.material.uniforms.near.value=this.camera.near,this.depthDownsampleQuad.material.uniforms.far.value=this.camera.far,this.depthDownsampleQuad.material.uniforms.projectionMatrixInv.value=this.camera.projectionMatrixInverse,this.depthDownsampleQuad.material.uniforms.projMat.value=this.camera.projectionMatrix,this.depthDownsampleQuad.material.uniforms.viewMatrixInv.value=this.camera.matrixWorld,this.depthDownsampleQuad.material.uniforms.logDepth.value=this.configuration.depthBufferType===ln.Log,this.depthDownsampleQuad.material.uniforms.ortho.value=this.camera.isOrthographicCamera,this.depthDownsampleQuad.render(e)),this.depthMipsSupported){let y=this.configuration.halfRes?this.depthDownsampleTarget.textures[0]:this.beautyRenderTarget.depthTexture,g=this.configuration.halfRes?Math.floor(this._r.x/2):this._r.x,p=this.configuration.halfRes?Math.floor(this._r.y/2):this._r.y;this.depthMipAtlas.update(e,y,g,p),this.effectShaderQuad.material.uniforms.depthMipAtlas.value=this.depthMipAtlas.target.texture,this.effectShaderQuad.material.uniforms.depthMipLevels.value=this.depthMipAtlas.levels}this.effectShaderQuad.material.uniforms.sceneDiffuse.value=this.beautyRenderTarget.texture,this.effectShaderQuad.material.uniforms.sceneDepth.value=this.configuration.halfRes?this.depthDownsampleTarget.textures[0]:this.beautyRenderTarget.depthTexture,this.effectShaderQuad.material.uniforms.sceneNormal.value=this.configuration.halfRes?this.depthDownsampleTarget.textures[1]:null,this.effectShaderQuad.material.uniforms.projMat.value=this.camera.projectionMatrix,this.effectShaderQuad.material.uniforms.viewMat.value=this.camera.matrixWorldInverse,this.effectShaderQuad.material.uniforms.projViewMat.value=this.camera.projectionMatrix.clone().multiply(this.camera.matrixWorldInverse.clone()),this.effectShaderQuad.material.uniforms.projectionMatrixInv.value=this.camera.projectionMatrixInverse,this.effectShaderQuad.material.uniforms.viewMatrixInv.value=this.camera.matrixWorld,this.effectShaderQuad.material.uniforms.cameraPos.value=this.camera.getWorldPosition(new U),this.effectShaderQuad.material.uniforms.biasAdjustment.value=new Re(this.configuration.biasOffset,this.configuration.biasMultiplier),this.effectShaderQuad.material.uniforms.resolution.value=this.configuration.halfRes?this._r.clone().multiplyScalar(.5).floor():this._r,this.effectShaderQuad.material.uniforms.time.value=performance.now()/1e3,this.effectShaderQuad.material.uniforms.samples.value=this.samples,this.effectShaderQuad.material.uniforms.bluenoise.value=this.bluenoise,this.effectShaderQuad.material.uniforms.radius.value=m,this.effectShaderQuad.material.uniforms.distanceFalloff.value=this.configuration.distanceFalloff,this.effectShaderQuad.material.uniforms.near.value=this.camera.near,this.effectShaderQuad.material.uniforms.far.value=this.camera.far,this.effectShaderQuad.material.uniforms.ortho.value=this.camera.isOrthographicCamera,this.effectShaderQuad.material.uniforms.screenSpaceRadius.value=this.configuration.screenSpaceRadius,this.effectShaderQuad.material.uniforms.frame.value=this.frame,e.setRenderTarget(this.writeTargetInternal),this.effectShaderQuad.render(e);let x=this.shouldUseNeuralDenoise();for(let y=0;y<this.configuration.denoiseIterations;y++)[this.writeTargetInternal,this.readTargetInternal]=[this.readTargetInternal,this.writeTargetInternal],this.poissonBlurQuad.material=x&&y===1?this.neuralDenoiseMaterial:this.standardDenoiseMaterial,this.poissonBlurQuad.material.uniforms.tDiffuse.value=this.readTargetInternal.texture,this.poissonBlurQuad.material.uniforms.sceneDepth.value=this.configuration.halfRes?this.depthDownsampleTarget.textures[0]:this.beautyRenderTarget.depthTexture,this.poissonBlurQuad.material.uniforms.projMat.value=this.camera.projectionMatrix,this.poissonBlurQuad.material.uniforms.viewMat.value=this.camera.matrixWorldInverse,this.poissonBlurQuad.material.uniforms.projectionMatrixInv.value=this.camera.projectionMatrixInverse,this.poissonBlurQuad.material.uniforms.viewMatrixInv.value=this.camera.matrixWorld,this.poissonBlurQuad.material.uniforms.cameraPos.value=this.camera.getWorldPosition(new U),this.poissonBlurQuad.material.uniforms.resolution.value=this.configuration.halfRes?this._r.clone().multiplyScalar(.5).floor():this._r,this.poissonBlurQuad.material.uniforms.time.value=performance.now()/1e3,this.poissonBlurQuad.material.uniforms.blueNoise.value=this.bluenoise,this.poissonBlurQuad.material.uniforms.radius.value=this.configuration.denoiseRadius*(this.configuration.halfRes&&!x?.5:1),this.poissonBlurQuad.material.uniforms.worldRadius.value=m,this.poissonBlurQuad.material.uniforms.distanceFalloff.value=this.configuration.distanceFalloff,this.poissonBlurQuad.material.uniforms.index.value=y,this.poissonBlurQuad.material.uniforms.poissonDisk.value=this.samplesDenoise,this.poissonBlurQuad.material.uniforms.near.value=this.camera.near,this.poissonBlurQuad.material.uniforms.far.value=this.camera.far,this.poissonBlurQuad.material.uniforms.screenSpaceRadius.value=this.configuration.screenSpaceRadius,e.setRenderTarget(this.writeTargetInternal),this.poissonBlurQuad.render(e);if(this.configuration.accumulate){e.setRenderTarget(this.accumulationRenderTarget);let y=e.autoClear;e.autoClear=!1,this.accumulationQuad.material.uniforms.tDiffuse.value=this.writeTargetInternal.texture,this.accumulationQuad.material.uniforms.frame.value=this.frame,this.accumulationQuad.render(e),e.autoClear=y}}this.effectCompositerQuad.material=this.neuralCompositerMaterial&&this.shouldUseNeuralDenoise()?this.neuralCompositerMaterial:this.standardCompositerMaterial,this.configuration.transparencyAware&&(this.effectCompositerQuad.material.uniforms.transparencyDWFalse.value=this.transparencyRenderTargetDWFalse.texture,this.effectCompositerQuad.material.uniforms.transparencyDWTrue.value=this.transparencyRenderTargetDWTrue.texture,this.effectCompositerQuad.material.uniforms.transparencyDWTrueDepth.value=this.transparencyRenderTargetDWTrue.depthTexture,this.effectCompositerQuad.material.uniforms.transparencyAware.value=!0),this.effectCompositerQuad.material.uniforms.sceneDiffuse.value=this.beautyRenderTarget.texture,this.effectCompositerQuad.material.uniforms.sceneDepth.value=this.beautyRenderTarget.depthTexture,this.effectCompositerQuad.material.uniforms.aoTones.value=this.configuration.aoTones,this.effectCompositerQuad.material.uniforms.near.value=this.camera.near,this.effectCompositerQuad.material.uniforms.far.value=this.camera.far,this.effectCompositerQuad.material.uniforms.projectionMatrixInv.value=this.camera.projectionMatrixInverse,this.effectCompositerQuad.material.uniforms.ortho.value=this.camera.isOrthographicCamera,this.effectCompositerQuad.material.uniforms.downsampledDepth.value=this.configuration.halfRes?this.depthDownsampleTarget.textures[0]:this.beautyRenderTarget.depthTexture,this.effectCompositerQuad.material.uniforms.resolution.value=this._r,this.effectCompositerQuad.material.uniforms.blueNoise.value=this.bluenoise,this.effectCompositerQuad.material.uniforms.intensity.value=this.configuration.intensity,this.effectCompositerQuad.material.uniforms.renderMode.value=this.configuration.renderMode,this.effectCompositerQuad.material.uniforms.screenSpaceRadius.value=this.configuration.screenSpaceRadius,this.effectCompositerQuad.material.uniforms.radius.value=m,this.effectCompositerQuad.material.uniforms.distanceFalloff.value=this.configuration.distanceFalloff,this.effectCompositerQuad.material.uniforms.gammaCorrection.value=this.configuration.gammaCorrection,this.effectCompositerQuad.material.uniforms.tDiffuse.value=this.configuration.accumulate?this.accumulationRenderTarget.texture:this.writeTargetInternal.texture,this.effectCompositerQuad.material.uniforms.color.value=this._c.copy(this.configuration.color).convertSRGBToLinear(),this.effectCompositerQuad.material.uniforms.colorMultiply.value=this.configuration.colorMultiply,this.effectCompositerQuad.material.uniforms.fog.value=!!this.scene.fog,this.scene.fog&&(this.scene.fog.isFog?(this.effectCompositerQuad.material.uniforms.fogExp.value=!1,this.effectCompositerQuad.material.uniforms.fogNear.value=this.scene.fog.near,this.effectCompositerQuad.material.uniforms.fogFar.value=this.scene.fog.far):this.scene.fog.isFogExp2?(this.effectCompositerQuad.material.uniforms.fogExp.value=!0,this.effectCompositerQuad.material.uniforms.fogDensity.value=this.scene.fog.density):console.error(`Unsupported fog type ${this.scene.fog.constructor.name} in SSAOPass.`)),e.setRenderTarget(this.renderToScreen?null:t),this.effectCompositerQuad.render(e),this.debugMode&&(h.endQuery(u.TIME_ELAPSED_EXT),xf(f,h,this)),e.xr.enabled=d}enableDebugMode(){this.debugMode=!0}disableDebugMode(){this.debugMode=!1}setDisplayMode(e){this.configuration.renderMode=["Combined","AO","No AO","Split","Split AO"].indexOf(e)}setQualityMode(e){e==="Performance"?(this.configuration.neuralDenoise=!1,this.configuration.aoSamples=8,this.configuration.denoiseSamples=4,this.configuration.denoiseRadius=12,this.configuration.denoiseIterations=2):e==="Low"?(this.configuration.neuralDenoise=!1,this.configuration.aoSamples=16,this.configuration.denoiseSamples=4,this.configuration.denoiseRadius=12,this.configuration.denoiseIterations=2):e==="Medium"?(this.configuration.neuralDenoise=!1,this.configuration.aoSamples=16,this.configuration.denoiseSamples=8,this.configuration.denoiseRadius=12,this.configuration.denoiseIterations=2):e==="High"?(this.configuration.neuralDenoise=!1,this.configuration.aoSamples=64,this.configuration.denoiseSamples=8,this.configuration.denoiseRadius=6,this.configuration.denoiseIterations=2):e==="Ultra"?(this.configuration.neuralDenoise=!1,this.configuration.aoSamples=64,this.configuration.denoiseSamples=16,this.configuration.denoiseRadius=6,this.configuration.denoiseIterations=2):["Neural-Performance","Neural-Low","Neural-Medium","Neural-High"].includes(e)&&(this.configuration.neuralDenoise=!0,[this.configuration.aoSamples,this.configuration.denoiseSamples]={"Neural-Performance":[8,4],"Neural-Low":[16,4],"Neural-Medium":[16,8],"Neural-High":[16,16]}[e])}};var yf="data:application/exr;base64,di8xAQIAAABjaGFubmVscwBjaGxpc3QANwAAAEIAAQAAAAAAAAABAAAAAQAAAEcAAQAAAAAAAAABAAAAAQAAAFIAAQAAAAAAAAABAAAAAQAAAABjb21wcmVzc2lvbgBjb21wcmVzc2lvbgABAAAACWRhdGFXaW5kb3cAYm94MmkAEAAAAAAAAAAAAAAA/wEAAP8AAABkaXNwbGF5V2luZG93AGJveDJpABAAAAAAAAAAAAAAAP8BAAD/AAAAbGluZU9yZGVyAGxpbmVPcmRlcgABAAAAAHBpeGVsQXNwZWN0UmF0aW8AZmxvYXQABAAAAAAAgD9zY3JlZW5XaW5kb3dDZW50ZXIAdjJmAAgAAAAAAAAAAAAAAHNjcmVlbldpbmRvd1dpZHRoAGZsb2F0AAQAAAAAAIA/AEEBAAAAAAAAAAAAAKSjAQACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADrhAEAAAAAAFMeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvesBAAAAAAAAGAAAAAAAAAAAAAAAAAAADgBSABQBRwAkAUIANAEAAAAAHv8AACYOAACDtQsAAAAAAA////////////////////////////////////64X////////qH////Q3///9BP/kn/5H/+T//kX95K/eR/3k795H/eSv3kj95P/eRPzkv85I/OT/zkf85L/OSfzk/85G/OS/zkn85P/OSPzkz85K/OUfzkb8ZM/GSfxk/8ZI/GTPxkr8ZQ/GR/xkz8ZK/OSfxkz8ZK/GUfxkf8ZM/GSvxlH8ZJ/GTfxkv8ZR/GSPxk38ZK/OSfxk38ZL/GUPxkf8JN/CS/wlD8JK/CTfwkv8ZJ/CTfwkv8JR/CSvwk38JL/GSPwk78JL/GSvwk38JM/GSfwk78JL/GSvwk78JM/GSfwk38JM/CUfwkr8JO/CTPwlH8JK/CTvwkv8ZL/CTvwkz8ZJ/CTvwkz8ZL/CT/wkz8JR/CSvwk38JM/GS/wk78JM/CUfwkr8BN/ATPwkz8BO/ATfwFD8BK/ATvwEz8JL/ATvwE38JK/AT/wEz8BR/AS/wE/8BN/CSvwFD8BM/AUfwEv8BP/ATPwkv8BP/ATfwkz8BP/ATfwkv8BP/ATfwkz8BP/ATvwkv8BP/ATfwFH8BM/AT/wE38JL/AT/wE38JM/AT/wE38JL/AUPwE78JM/AT/wE38JL/AUPwE38JM/AT/wE78JL/AUPwE38JN/AUPwE38BR/ATPwE/8BO/CTPwFH8BO/CTPwFD8BN/CTPwE/8BO/CTPwE/8BO/CTfwE/8BP/CTPwE/8BN/AUfwEz8BP/ATvwkz8BP/ATvwk38BP/ATvwkzw7w78BN8P8N/ATPEPDfwE3xHw/8BM8P8O/ATfEPDvwEzxDw78BN8O8O/ATPEPDfwE3xHw7xHw3xDw/xHw3xD8FN8R8O8R8N8P8P/ATfD/D/wE38BP/ATfwE78BN8P8O/ATfEPD/EfDfEPDvwE38BP/ATfD/D/wE38BO/ATfEfD/wE3xDw78BO/AT/wE7xHw78BP8R8P/ATfDvDvwE78BP/ATvEfDvwE7w/8FO8P8P8R8O8Q8R/ATfEfDvwE38BP/ATfEfEfwE78BQ8R8N8R8P/ATvEPD/wE7xDw78BO8R8Q/ATvEPEPwE7xDw/8BO8R8O/ATvEPD/wE3xHxH8BO/AUPwE/xHw/8BP8R8P/ATvEfEfwE/8BQ/ATvEfEfwE/8BR/ATvEPEfwFH8BQ/AT/wFD8BP8R8R/ATvwFD8BQ/AUPwE/xHw/8BP/AT/wE/xHxD8BP/AT/wE/w/w/xDw4BABDxEBH44BEBDw8BEA/w7w/xABEBDw0BEBHw/5EA8BEBHw8BEBHxEBEBDw8BAA/w/xDxDw/w8BH8BRAP8RARAR8PARAQ8Q8R8RAQAQ8O8Q8P/AUPEfD/wE8BEBDxDxHw8BABHw/w/w7xHxABABHw8BEBDw/w/xABEBDw/xDw8BEBDxABABH8FR/AUfEPEPwFD8BRARAQ8RARAQ+R/A0PEfEfwVDxHxABEBHw/xDxDw/w/xHxHxHxEBH5HxDxEBH5D8BR8R8P/ATwEfkPEPEfwVHxDxHxDxDxDxDxHxHxABH8BRAP8QARAR8QAR/B0fEfkfj/wFABH5HxDw/8BP8P8R/AUPEfkPwdHxHxHxHxD8JR8R8R8P8Q/AUfwFABH5HxDxD8BR8R/AUfEQEfj/wE8BEBHxD8BQ/AUPEPwFHxABEBH5EBHxABEBH8BR8R/AUPwVHxH8BRAR+R8R+R+Q8R/CT/wVEBABH8NR/AUfxFH8BRARAQARAQ/AUfEPEQEAEQEfkAEfkPkfEQEADwEfkfj/wFHxEBEBHxHxHxH5H5H5HxH5EBH5EBH4/xHxDxHxEBD8BQ+QAP+QAQAR8Q/AUfwFEBABEBH5HxEBH8PR8R+R/AUfkfEfwdH8HRARAQ8Q/AUfwFEBEBD8NRAQ/B0fwNH8DR8R8R8RAR+R8R8R/CUfkQEQEfwdH8BR/AUQEfkfwlDxHxD8DR/A0fwNEBH8BQ/B0fwlEBEBH5H8BR/A0fkfw1H8PR8RAR/BUfw1H8FR+R/DUfwFH5H5H8FR8QAQ+R/AUfw9H8NR/BUfkfxVH8DRAR8R8R8RAR8R/A0fwtH5H9PR/EUfwlH8FRR/AkfUfUfUQEfwpH8JR/DEfwJHxH8FR/CUfUfwNH1FH8AR/CEUfwRHtH8jR/CUe0fxtH8UR/UEfwlH8IR/RkfwlH8KR/DEfxpHxH8DR/dEfzVFH9FR/F0QEfwBH8DR9R/GUf0FH8FR9R/jkfEf2dH8aR/hEfxpH///D0f0pH///TEf4pH8LR///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////yAX////////qH////Q3///9BP/kn/5H/+Tv/kX95K/eSP3k795H/eSv3kj95O/eRPzkv85I/OT/zkf85L/OSfzk/85G/OTPzkn95I/OTPzkr85Q/ORvxkz8ZJ/GUPxkj8ZM/GSvzkf8ZM/GSvxlD8ZJ/GTfxkr8ZQ/GR/xk38ZK/OSfxk38ZL/GUfxkj8ZN/GS/zkr8ZM/GS/zkf8JO/CS/wlH8JJ/CTfwkv8ZI/CTfwkv8JR/CSvwk38JL/CUPwkj8JN/CS/wlH8JK/CTfwkv8ZJ/CTvwkv8JR/CSvwk78JL/GSfwk78JL/GS/wk38JM/GSvwk78JL/CT/wkv8JO/CTPxkn8JO/CTPxkv8JO/CTPxkr8JO/CTPxkv8JP/CTPxkr8BO/ATPwkv8BO/ATPwkr8BP/ATfwkv8BO/ATfwFH8BK/ATfwEz8JL/AT/wE38JL/ATvwEz8JL/ATvwE38JK/AT/wE38JM/AT/wE38JL/AT/wE38JM/AT/wE38JL/ATvwE38JM/AT/wE38JM/AT/wE78BQ/ATPwE78BO/CS/wE78BN/CTPwE78BN/AUPwEv8BP/ATfwkz8BO/ATvwkz8BP/ATfwkz8BQ/ATvwkz8BR/ATfwk38BP/AT/wkz8BQ/ATvwkz8BQ/ATfwkz8BQ/ATvwkz8BP/ATvwk38BQ/ATvwk38BR/ATfwkz8BP/ATfwk38BP/ATvwkzw7w38BN8P8O/ATPD/DvwE3w/w/xHw3xDw38BN8Q8P/ATfEPDvwE7xHw78BM8P8O/ATvD/D/wE3xHw38BP8P8P/ATfEfDvwE3w/w/8BN8R8O/ATfEfwU3xDw/8BO8Q8P/ATfEPDvwE78BO/ATfEfDvwE7w/w/8BN/AT/wE78BQ/ATPEfDvwE7xDw/8BO8R8Q/ATfEPD/wE3xHxD8BP/AT/wE38BQ/ATvEPwU7xHw78BP/AT/wE7xHw78BO8Q8R/ATvEPD/wE/8BQ/ATvEfDvwE/xDw/8BO8P8P/AT/EfD/wE7xHw/8BO/AUPwE78BP/AT/wFH8BN8P8P/AT/EfEPwE78JR/AUfwE78BP/AT/D/EPwE/xHw/8BO/AUfwE/8BP/AT/wE/xHw/xDxH8BP8R/BTvD/EfwE/8BR/AUfEfEPwE/8BP/AT/wE78BO/AUfwE4BEA/xHxDw/w/w8BABDw8BEA/w4BAA/w7w/xEBEBHw4BABDw8BH48BEA/xDxDw8BD5ABH5Dw7xHw/8BQ8R/AT/EfDwEAEPEPwE/8BQ8R+RAQ8PAR/A0fEAEQEPwk/w/xDw/xDxABEBH8FQARAR8Q8R8Q8R8Q8R8O+RAP8R8Q/AT/wE/xHxHxHw/8BP8R8Q8R8R/AUPwE/w/8FQAR+R/AUAEfkPwFDxDxD8BQ8P/AUfDwEPj/wFDw/xHxH8BP8R8Q8RAR+P/AUPwVDxEBEA/xEBH5D8BPAR+OAR+R/AUfwFD8FR8QAR/A0fEfEPEPEfEfwFDxHxHxDxEBEBHw8BHxEBDxHxH8BP/AUfEPwdH8DQ8QARAR8Q/CUPwFDxH8BR8R/CUfwlH8BP8R/BT/wlD8BR/A0fkfEfwVD8FR/BUAEfkfwFEBEBHxD8BR8R/AUPEfEfDwEfkPwFH8LRAR8RAQ8RAQAR+R/AT/wNDxH5HxEBHxH8DR/AUfwFDxD8BR/B0fkfEfwFDxH8BQAR8RAR/AUfkfEAEQEQEfkfkfEQEPkQEfkfEfwFHxHxD8FP/AUfEPEAEfwc8BEBH8HRAR/AUfwFHxEBH5EBH8PRAQAR+R+R/AUfwdEBD8BR8R/AUfEfwlD8FR8R/AUfwVH8BR8R8Q8R/AUQEfwFEBH8JR/BUfwFH5HxD8DR8RARAP/AUfEQEQEfEfkQEfEfD/EfwFH8JR8RAR+R/AUQEAEfkfEfxVH8HR/AUfwFH8bR/AUQEPj/wNEBH8DR/AUfxlEBH8RR/A0fEQEfkPkQEfwFEBH8BQ+R+R/C0fwFH8BR+R/C0PwFH5H8XR/BUe0O0UQEQEe0PkfEfwhFH8ARR9RR8R/AEfkQEUfwtH8OR7R/BUe0fwpHxEBH8GR7R9R/BEfwdH8HQ/DUe0fwJHtH80R/BkfwBH8pR/EEfx9H8KR/AEfwRH9CR/FEfxVH8DR/BkfwZEBD8BR/BEfUUfytH8gR/DUfz1H8wR8R/GkfyVH8VR/gkfxRH8HR7R7R/IEf6ZH///nkfxdH81R///2VH8MR/bkf//tH/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////aRQBRhyCCCSSSiyzDjjzj0DkDkEUAEEUAdgJAAcYK62VJuAeUBoEhWvWR3MAfAMLfVHTuwcbDSnf2SEHQGwNWOo+Mpv4HUGMoe87pKA2gQ988wdEno72ArakpASmAObRIYuLIIOAx5/fnpzlQHbEWRbKjRw0kYKuy4OwI4fd8TjMsKi9YPb9yRJA0oy1ndyikm47ZFbcmQEfAOEqDvjIxgRmBkTi+/xrCIBBIJ0qj6O12BU6yVbk4R4ald3UDKcUUy9kVrpOHoKqLvjx0L8KbVSUgI2AEQCo4Y2FgCCQAmCXU+oQegIYMmD9a6c7quO9/SncuI4ooGzIZFlFNIzI8BoBfJM6eOSPwO2aFZnqSsEIAWBY9TxEAfsE5HQxQ18+DKHQI0Uve47ojnCuEj4ixwpvRhVvO9YU2PeVLB3CkTw7nrGInb9uI91JYBHhiYojE0D+DJBc6i6CGoYoCGkbQnOTVMsfalxD+k3cYi8pKuy5SPpmz5NeDPwkJ4EHhHRb+UQgPSGBUczvtA1xFMQjhzVfSl9+FO5PC1uEJ4laKbragKy5JxQw7oTVWVNuRQBB4HgcfxOFWFAC6JvyvhZGi1LF6ijnKxJrXyR4Q5CdCadJtFN2isyWBpM89NAa2VMuEgjACMQP+FUf0SBWC4hhQtDOHiaI2XP9HWRndOkCFATBLHumQdlhSNZ5Ds1JMBIYEGHyVyBEF7CCMb8765qQzhS+EDuLDOyPg4iJlfOQtKmScO4Zrbu1ZUqQ2gSECAgqBceOIkwXYFGMUievGtUIx4v5R3m3dlXZHguRfzPVMM/DvJJg1RuqE8as7dIcwEyAyIIZzEfBnBNwTzcQ56McIZrr40U6V5N0j4jiIYwd6YZKsJYKVUfrwpTcicAmwDjC8wnZPAO6CaMqH14ZZqJ8jrlV7DW64qXJwX6SDeMaVcknHobaPeGEu4SG4BOQMsPx+ZhloxMBBTa0VePpIOxFNVG0dWv12thJwOxKty2aKmCtyWD0N4+bpRcMkLICdgOiXExCuCqhWhaoy1Oop6cncvNtX7jmP1gjbfqXDFImOmfhH4d6HbknAaUcah3Qe/DurkCQgJuBagNQfXMxZHYMeB7Z5Fg19ELKethHs60k2rKbEjMMFIVt4/SpnyVhHlRk2mx9FOpDKAlQUiu12ScLYXRwQI07qNEEHKRUjWHMPaM2Zt2lTbkYiPLj0Jj5RtHeX4SQjyGWmPeGVeSBEAJEDCU4gePVhHBCGSdbSET4xk68o6vEvN/khrAnPHzp3G4ncLjQrXSQhrwxNNQghR27akIwEIgX0I0YvscQOKhEQJBQ5/QvHUdDBeKjMW17+3tlNq7kpAmZNQzg9j6d07JIR2FmMz0VPed5kjMBEgDDkIxegZBmAdZW5PHn6irFUMqOyozqv34HVygIdWmnDpNKlxlx1IR504GtlSIrISDPAR4A2AhGYloowZoIOMJKQTrEMQ4UayD8OaxxGtX8yR4Lc3iemhF9rCnfoe99S4oUp+bjFWvWFOGD2+skyAkwBuHvQRF0ECBkCVPxzn+Zrmyx9/CnrF77OtkeC4OIQniVTRUeK3JHhRB8PTPHybeQO71wrKkZAJOAbkWV4GhOBAwYpAqm8LCJRRN2aKdWvKAIsOcE3cfS6U826FZCR8FZS8ffMJrym6tFa6QRkBNAAvwuLMlJOA/AnhNvLH+MeIURys1eU61UrSSQATkNBRD0fSW871kVrryRiEZD++Z5O1uHdW4Vu1IdgE7gDNJBioKxaCgBPxQJ0WTUYWiJJBfdFPFY8fSpd7I+GGUotpy1h/gdR3BWXKISAQD4d1RayB3VuFZshzAT6AMgvJXIIeglALesG6Me9CjZXLyGpjA5rxmyuVd9yHwFGFBCcE6G3uKeQlAFhIvT8+ePs/DqEgvQE6AY0OhQWngtRFAvxPIDWVVqlxJjQaL92N1me2vvqRmCNGweIQPKDRd/cdXorYSQD0FLGvE+i30d68e3epBeAJDDIBaBZXJgVojQj1ITTHuXPiXHoaUu79bqdNbISAiGbTTi1ZTp+wFZCVhqLmbumei0qbQrakBNwD2hoBviw5kQAJQKkyYdD1Fqx5ESrRH8O8XVzyRmMR8fzcYqrcU72SE3rZuevhU2hWukMYM0UjdCfUEskCZS4nr50RmaW1r4HLs7F7ZV2RkLiB8J0pqMnjdDK8MvHSiCAXi30HEuT0YgKUNvwS5uXkP4VFWryBoJFCecENRidvrcHt0kwQ5C+E453ned0hhAgBSUXn04vibIY4H8r46CQcUiqbimxuyUFsSuEzF+Udw+SPjYhMYTqNQKjpFoUMUBk6pmahN4HLvWSynuW5KhryDp1ItBgQ0dce7tM+eWum90kyZCc5JxJimnDukWgPAGiYrdM5wOYIHyyKE5yXTxOakWAugoMbwSJiVED5cxQnMCrCXzO6SoKAZA1RYwyEqcEIhPP18jhoaMX6o5z1sLzuk9+GSbnkFRiVMkYko+LE0xjH0U4SBegD5gpoQtANicDcgc0Qw0RFqsgpLNtlWpd6bh32kvfpTvZIwsBNE51Ywk3XYdQ9D3CQZQnyIXQg5S1PDpzvkgNaAm0AaQZFjcZieA9jSpCk8ep0hhdk+2J23ne0b6lXwqbIPIYobDPpx4uu/hzFoVtfJGQqhAixDHYzuHbroVkNkUgJHAHICGEpSPw/BLg5w2YIvjs0YRAiMteMHHWtCpHvZIAf4RhPOBjhdZT1nBWXKISkYa8PVbEp5dD3myGACRwBiigUOH4xKhSvUp23uFCUBGmFlPOwsN9KlyTAU8FVPtmJquU7tkVme5QCUh757wP3s4HW3JoBPIAmRaqG2YGBuQDlOkDsGi2iowyInR72VAU0InCbsJznlNHorWnS4cpCPZM8v8cdsh2r5IbwFAACeIQZvIKgHGiXh4TdhOBfxEosid1ViJ2R8IEbpz3TdYVUcRWtSTBzo4Jmy4qsh2sS0BQIDZFgrwM1wf4lRLrubpQYAwA0tZuHNXdCO2XCBk9t2DldHeJNFaqlQc5B7m0mYU2g7WJF4CggG01OhPqwUcOws5jlU/C8Uwhzeo/Dm5jQx8kSQSw3WnygjKjGitalQLQLKdaXslRkO1iQWgCeAA+inp41C+BbAPcYoDF3xCoXEGM5teFPfqSRiBTDdBDnucF5V2hWRyQ+CTFyedchtFSNCtuQN8BN4AVxSjYgRQABcBzy8rUJ6p6kcUgzFvqjnNfW77KuyUBkk9Ce8KN0eFN2ityVBJBZyHrEjRU2xW1ICggSCBkhVIF04kyEG2NMTOn5E+ORH1V7+HZFY35I0B2FEshDvZX07dH0PeZIWAj5DMW4omXlSskFoAfsAQg8iveFoTYXEafa+U8nCEHhHnw5qemF0VdkJARYobTNlvid0zYrdkhDXF9O3Dcop3orakDeAhgBjA3cs+SAXIaVSZTnp7oqoo8nA5hSu2PUjMK8ToePCChHs3FPB7rJPDQIhlkz7NTgdwcPcKkMAcoJUUTyBOLw8hXEx218e4tWMGnyimxuyiQzYWG4rqaKb4SPjiXGNTPs2VIVIWTYMI1w8+w0wqnGLbugibXcSpWywgKqbgi0qOk4bV24OZqRBGQZxvhVFw4kRnMnBzrJtxhIkn2XumnQxcU3Ql2n427XeB3CSEEdXUnz0bRYofjp1FDD5UJcyg5tNDul9cmnlJ5RBIj7vCEERk5x3Ujyk6hLBqgthkPktDFs+ehDivGjvJ1KtTwl4uPOh3eEjICeFj3d3hhUxt0nGOQl1HPO7pKRHveexzoxopxkeTwhLI4enCRLC3QB3gmmpi6DjmslToZKGpoObTyGwQR8r8KeSjKECnsJU/wbhLqHOWwkJw1D8FXeEo4HMuGBE93hikSo3WlunHMPqvV7kVlpnsPV3und1mj3UlBqhK3TMd73HW5VSE8B2QK4INQZlY5AxIP8Pur+HZRGwdYjkbNnerslK9sp7ckIwrDKpvSq4nbkbUBWXIxOBce2nHBijuDS4rdkPAETgMsNKCKgNIGZAs5Hs+3BkngwQYRcvR3jOlL3bjvdlYWYnDJtAMSyJTSNCtuRiUgaz205PSPO8asVjskGgAgoAVwyNEsKUS4B0QGZSkwgv6hlEqA9IPteCGjvNHn3pTvdkgC5HeNdO8K04yoHSRkVtSTjyIFBN2DmkKjT5BmA9hAC2P3i0kBIVQplWP9QQB+EObKpxKdpJ2VdlQ2GWJumxnvO8iHbkh8vTvDnizIuO6DtfIZgMQB1QkQRIx4N4ChmIxg1SXngXYJsMJKr5Cni3ZjIv2aO9nsjInB4Fh7vHfsTq44K2EnBTmMU1c9UO47v1Q91OEgcoDegHQT49WIsN8LoLR8ac4uosB8jCw0udR+sI0jRV37KImBdcm9YvHTnJqYyKyIS/VJ0KjoQJJg8qQkOwGZAQWJnGegAL8L+rs36MV2RHqjW+9bT7tlYz69yochfPu6bCHOB3ssIpMjUIGKqJ3S2qkVgZoCOheLIj+ID7MEM/S3S8MXsKL7jm2vt+5Jh0IhJWl5V2R8P5oehCHNNhR24BTVSDSAagCORDoTwtBngvioOJh9ZMzaGBXauznPedqdlO5Ubh7GqedjoslgezRA3BmGSBogpoEXltJ0JmGqG2Qk/z5HFzNl+RgdV2bVQoqbLFZDTzyqoqU26TyESj62PhIIkEEAOoDgfiguHgF42NzyKguE2qLX5hTX29dKiWFOom6HsqPkmIBKdOj5+EkgSUA54WF4hNhRhymi5+HhpaOoqiivZi6jmFbTXhLB+X6tqypcpmiH1OEJuOtjIaQH0A+6gSiRKKIiqicojtLxMS4UhwOrSGed3ymGGGPp3f2SgXhb9Qw/neU79CthI+TCXVOrEHycDmOQFa6RNDqKRECkXcC3FAmEIx0t7KJGyINkcn1H029nqxUsawVGPsoEJE3BC+sKtCsuVDYZOqjxk714Az0JGAHwC+BsdwrksHUyURsuM6UpEjPYUnWVM4334ScHp+U6GZ3y7RifpuvhTdKwIZJBEMupLwAZ2OhXTlpNtlFkYHe392UCIiTu9RNJUaqU/c5916OtkUADtE0X1R7h7BSiOMxZ4zzTVUrVPs63v7A9wkVmAsp3cfdr4dO7qkNQQ5k8tXqvRVdIEMAjgXRiU0pDQC+GEcO6/tlvCxaVLv9Qnr/Wax2io0xLAQ8rjU6wO10niV1+dPnrwkDcAQADpCMhmLwIIXpBGN9xRImekBMyc09+Z6c3vKKrao7v7IzCu6GvmTz4dKe4VjpWORjGB/MQ+inYduSB/AfcHIBpSMLROYYGFQmUoXZmRGhWl74ejm2WL2pBll6a4wp1FWEisbcT03CSIDfkgcV0zy0ghUKTKNeuiLEEbUFS9uUQooVNyapH2cypuhIURoThOoVCgXApk6N84RfFE9e3lN22v9liGjzcJckmON167pBLxtHAXBZUpxKENg3TW/Mf2t3wop58kfQUezpqm6TumdD4ny5Av4H0HEEneq1gKwZReXH9RzGTEmM1nqjutlZA6nKPJox8JDWNePh3fH1IGHARQJ4MNSNxajShbkvF8yvvfptHO46r79KbpFoyHzN1Ynjs4LakNYREakEJuyRKASCHEUlJijH4xiD3YqO99cQDKFiips97pHwRO3zxMowqZJMEUUcfNvkEMAecCMwIcZPEAAHQAUUQToWjRD2VAkxBC+cWXUvDwnHquqtj63CdnVSVoSOL9eKs27B3HZF0RwV+FEEu6mJ08e8OqksAEiAfRWmXSBPQUMmgVk3Jyh7yEXCiJ6QY0Kqo/e5pGraKOpex4XH3rLV/e5u5HxOghzpmJcrpUd3WRKru+ScvNz5jlEst6+ZN0826FZgrISDPAyYBsQviYLo3xJgPcN5pOzVuJGBxWrHGJ0uzhh0iSFwOyj9lRQIrMz+dqzrPY9udngPdS5crQesqK+wOX/RW1OirnhIBtQMuBHoDxBFg/riOAtwWA0g3DU3SI8FQLbAqChEYEees1YjNV9OLzo7g7W9Z7R1shNlILZH8iyTtjtVCHvIXfw6pa+QegACChG5O7rl1dCc677EqVIAQIA7gIBAnwg2CgDJgGfEupZVLlqjiJGEZ1fVi7ttwRs9XxmYYu27netbrezuQ6Bvi+YmWIC8ifKpbsNr1AqV9yQfBEDc9D8G012jqnVnwVj5B9AEGLIWCTEZHBhRVkF2057Sku1lL2jrfpFKPVLsnTPaKdyoeqhngoRr4d53YPe3LAAEJ/Xp5poM+7JCgAEfQKuTS3B5BeAXAUZhcfjQuwDjCao+aW27K6lcOS9qdnV+zq5FYSBAK9Y62F7jA6tgVq8jILJRmTju685dPRW7IEPAaIBlQfJRsNkVILYOoW71zRDCrFAE/DmxFHfs7uy8djgpW1p1aNJv2UQ2BLmqCFkAt6mB1a649wv2PcJQBskNjPFlT0R1X3Q7dHt0gK6J8IQTRAFyEEdFMH4NZLdPXRCVSXEneNVOvUVVGCX0daVdkJMM0b3GOYTLhcTmvjnFV32MkZALYH5rqPtHdYPcPdSIdDEhQPjTJYYzccu2qknJuZDukPhZ7pwPSFOErByBgBVjgGoCtk2CQQCVfWjUmLh+ODhQ+7d8h7RkdIsVs6dXbG7IsGoSLRkfssnkYtunt2Vc3KqRk5CifBQobfR1W6VXPrJAQYAmEEyAWEUomgcYJ0BaAPmC/NDFrLBOFOQQUUpBdhb3tx9/UhuE8ViNaWO+XtW5IR2rV+5sbPZDADpZaK0CknGxDLfFavaumdKq9ReVdkJIUz1zLLRkNXvpbuMe7KuituQOgBLID2Ac8IsyDRCpCyDdBOwqCwu00UFAOEMcwXq2bj66TWLa+6z7ns11Xs7tvfELkwRv6bPSpQcutrZD4dlgZbaY/rDzu7Fa6QD3AHvBfh3G0bjYTYL6DsHK1VaiaKCUmpRFnBqXRW0qSMLFaybjm92zq5F4vpCA+n2j1D6W1OG047r5ImDcGYZZicyNKw6g3cCo6hWQkB5A3AMiBvwVASg4gFiCSiaiOhN+xWKiADGBwo12VOLcYYaVNMI6bhO/fuQtEw2LfR5edPO7uRKejiedzNz3Yd7grckEeEWA24VUVbIzCcBwBJFFVHlpaHWHWlKCNiBy/7pH1rLO9+7KzYnjVz/T5tHd36kNZaLvqHfC4YdZPB7oVrpBHw2AGoBvmg2nA8GwKaGCH6/mKVREBYEjS/u1sMRrErDD8BCVysmLDKb0PVbA7qRiK4UyGvifF6qQNgA5wA1QcYmywPaAGJACEKYc4660Qfl+YMz3wbqKowGTV6nh1skxBCLmL/HsKqo5g3QrN8JUTSIV5OtsqXOh7v1ICvARABkgVQuIZWFYFoEBElFTaFQQCCRQsl1Vqbx1ZW2rZYSXCboHOyNOrFeaZR2aO8jKxsIMT0z8LKlzdIHSA9ADJjmQSCOI1hAASs35jl9QWqi9JZrdY3kV7tXt57Oblqk1bpzLNFPJOGssPU5N0NyCABKABTFEKUWWA1REoyMTfVeK4ziEIq5CfN83v8Ti9nC9Ot9yZMzd6bwtR40dbCArKkLBiQsc7p3+oHVSIJEAbNEiMRusU5IGcWazp0VLEpHRxfa2vrTh1R3eyPDYJdNDnvfiU44K25ZQtVOHUD3QrckKQvBSQbI0GgcIhQXoRbQiSs05BsnOaRk9HrJywvRgsa7OnVsbunVyLDRUoMaQxRTiDPQ7pKMLXn/E/s6kG2DKhfB9CIvsaB1B3BrFilP6IZakC8A9Gjqazz1OyGRwwljDU9dO9YZ291bskAsGUD0zH48pssCszZDWaCxXdT4fPA6X3wKtSDJAhI1ClCIHxfKwKWDEk4SiGFQxQXgWUOQkCEXOXe1gciQwWNTqezgk+yMSAhx3xO0v3HbV5hVuTxsMvnPPXZKi+UPcMkGyAh0UgFaAdEiiMGMHOE9NxTib164xiNIo0iJYKCz5vY6lGkNzhI00v2u9j7PZs7VyQhUD8bKxRmL99Ldz5AqwkoEmJAO+U/v12Y3TvDuFZkgF6JwCLgP8WlgbYI+AFQWge4Xg4ktgtLx2BkwmQYwZI7mmtZfyK4YrGnAqWru4x37aSbV3usTu5E4SQWgvw5WS1dbpzSNEy08px2p3RTzJFzAnRwdzG2MuzmLTN3Ap1bexKdOkBYgG1AOmCGj6CwDzgx4JGL7xbNbXcYBk0E8J6JPN97trlHRHJS9bte2l+0l052RMHoKtRN4tpN34c70dlSFYz4lN3d4SLArAiSD4nNGXv9HN0zgrL9FR0JAkoC1AuAjgJWH0gDaUEBNQIl13tGw4DuwUIs0tzdSK0n29O7O7kNoniEGXkefv0dOdfoq5WSH5FaRH3Hsj4lPQ7akDfHixoRlhaaFZWOA2oHejFm2EjCIpuYoe9+yJXwlx5Jqb6KeD3kix/LK56FfJFgTbCSfPUfX9vW053sVjtlxZ8G4Z4S+4eWukhCYKN7oH8QwKuQHvJdiWCRyHh3TqWhI2hIgSeeYhqjtDGQ+Dy92S5niaEhIinUZWQ6gtPZ4Lcpl4rLlSKm3SwyPc93OdKIK0oManGLCZxzlKRWO2R4so9CdSwyzpp5LRQCwmqEE/vCnlZLlk4TdJOY1CcPk4SBhQM8GKFUMpuTgl5QGYYwbRiimTVgpQ52hEi/dZD2/5rKu7qvkVtzs52QvWqUa+haQbHTmrYrYSG0ay16GOMxunrc+7lyAP4BGQDdgXkhCdVA3QW8HkEuDiInJuE0iiDJ4T4ei9Jq/h2EdNEgZ0gzNZ2XVNjjzf21rO/ZBYhVhpKqenGxEyxed3r7y64wOs9eO6VbkUBMAhbHTnl1F7q2He5nSm5urqQB5AEkgxQGsHUTyMIUABkEqDH1EODRalFWXiIF+1I4MZkPfWJB6HopLF9gtuG+ztiQfgbQtFod3uNCW0zA5rs73FWruRNCLEwljVlLvXujp126GD3sCrkgHXA8ABzQPkCpxJQ8idJCggKDOMeoLyGl6SDtw5pdli7o6u53KhqIiN3PlaGPo7zJdCNzMZmO/HHdXIK8C7AbYPBiiCKBMTXs9TtKdhhg9QjT+B3bXhhUuQ1LHx+Ui+VI+LlIMdijPnyeHcJA+QCGimaJaQQK4JSXDEJdEvZN4u4L5Dey9iC17Pud/Tq7nstHdd9casUzpt3h8khF4zTQ7qf3QcdukCKgOaKQYhYDuLKkEkWGzRbVQMUbBfWWhw7up3UjEIwvjumpl/o7yR9KZOh66HwkqAcceAcpafUE0IGbkJe68IqKI9R6J5zm+26dI+GiWGLbzOipGSZIoe6eIe4p1JUA1gfg+RTLjcDbRLqYU2ixHfiVHVJAJY8NXd6yWB4yltSHMBqQriVUXwEGvXg5t3LqFbUj43Jk84OyWITp0h2AbgQiwxMc5HRH/nyHc4gh23IfDbBzpwyUSv4tfIfACsGVEHlRBxIIEVC17oi74/CrcuNtJod3yR66gebfIIkBlyGYp4uMQwCObFkG4doizzDp069uk9pAtxRAqZJOizJwdIUwDhhfCaoxLBwAWsQzSj1PCW5dE+9O9v39gVNkfJnPTTHyXtSToqbhiGRLAGwCOqjE/QUwQoL8YlFP7q0hjE57XjBbm63Xw7uXJqc82na0pwk4trE3TJkNSCPgEQESCwK8WMiMirw9NQhLkShm1z51Xu/fyjq5HjhAVu7vrvCTgp6MVqGRPAIfwqBXpEMIPFez7puehtJHNTlSFywTlp8+JmZH0h1cgzwCCgtBEJwvME8AEIbFsDkY9AQ1URBmxckUvzJuhbPu+y3lN3Jw6BRJ/nPtX4UdZJOkMq5+CdFD0tdN0gLUASMEZA1xkuLoG3B2CnEEhV53LtF4fkkS99nMWmmta2obk17dbGtw+rbkTR5pg/hjam9yjrO6EiAICCmM433UdOqQS4AmIFvGAiUKYXQRsehxGE0VxF1ERGSIwUDaM3N7lrkjpLv74Tav6wvfd92eyDwHLOPtOZ3Ue7wb0VuZ8loCovjXUHn5lAz1VIK8AjAPoEZHaJeBNALEKs1EujyPgwWEilfjdt5vYSke50VbkpCPnxIFnTqDW+/DrRW5knhVdBHoD6+ww5r0Ha6SgAeARwjmCiIfQLgEfosLUWTM8C5VL97rpbX1Hf1ultz2WDwQjFP6xWiKm1LkVk+fbY1xTuQBaQA3ChAqKtSSjQMQbSPpbGKB9E4QDKTX4cunq8gpSYua18Q67Dt0JKCBlwbr1A6hIF8FQSgR8PZMUm5E0sq0Ee729191OKdyGssdWTdKJj0FeEgoIIFBF0wZixISjU0LVAs1vUofXZzuKd4Ky5Hxa1O50D1SMWn+Hd8kB8AH9BFh5Fgby1GMw5jrSj69+OFtrH54FO/cgpApjKs8E298hINP9c9CswCSakIME5J4UMUOiuXAkwhTAvf9NTU1HYoIyLTCR+T1W0iXY1Vl2dXPZRMnkF/TwNPkTqq8Q7XSwasM0/pyGh7qQATwHKBMAN4H8rIQ1iaBF3hGE99k+4il5eJ4jqt1tGRUe4v1atYzPJ39OrncicOxovk3fO863wvDvJC0XojNzqxRXhhy+cHCsdngd5IAHYBGwgw2iOQCTXAMKRweobw2vZLEgjSOGAE+GIclDLd4w0URpKNpb7LO3fthJq3L3Z3I2CSGqEz59yTWURyp7LGvKl7OEi4ETYUlc1BN79i268X34U8y5YASgFqCqWJzY3A+QSUaB3HMuiyMzBgIMOgVKUTaMup+3ykUB37Wo7+43aTq+x3FO+SQWu8P96BJWvfCe/cXv0d1dQbhI+DigfnDDXv3G3d97nw73BWukALYAg4BjATwWQvAkQGfBewfhRBuGqt6gdyQHID3F8eWhPJY3TG5BKcDNer7BHValaVK/e7bDU7+yFEEoF9rGUT2Gvvqd6uz794dVt6VMkCGBcE4thZKg1fQrcrb+/Cm/bOXNukCRAVIcwfwf0QIgIETJFD+MJcjXYswGUY2EhDhBedfdY+Tudzv3bXu1t3chuAKrbUYKDG8yMFsd2cJFxeZEBA579m86u/TpCgFDwqXxZHEb4mZj3euhxQpyMTl/ev6Z9SPmp8xh6P1JOQMP93zJGwDxJXjV7gqjzLE8UKHC03YSGpAid2w1rtKe3eycZHj3gmgVYPhjpY/G3eJVhInAuIToGqsYDMGQN4djdGnT6/h+JyRJqS7+N1Fo5323f3Vtyo1IpiK+HzNFdxOdqMfksLSdSeoXu7RzXp3cVISEOG9wjDmFAoy0vJZORRcos0HMYyMr1Dpzt5bt96U7uRLJtooZ12dp8Dl+7UiwuUKO7sr1kTrbuEg/htAsBcmRoBBPEINgu365nbKdovUPs6YffuynclBNIEPnUbrolN0ZUxvhR9936Osm4qOkXhOg0kZafUG5dZAe904ctU9mqkoCIIazufvyVELE9eCe+6QHfANQD0B+g8w2hOhIA7BEgmuEAYTZchBzBtDkRrGEZlkUewYWaRTg4S8oakbaswvfrXuQNVOyqNUSGy7Vc9r4vbt+bR3Gqh7OXeMhJn1y4WdUGbVo503u+50U6zJ5CQCKgEiAugOYKEDCAU8AFoCDQ5AIGB1iqKDI4hKBMgcseLoME0gkv1zAMkuMGmjgRwiUu317SmG6j93etNN7fC2EIFEoIRcyNwzsEVm7p92kt1bXw5Zzuqt06xvJFESzMWmUJaUWlbCiM81rc973HN18ybzmpAuYCVwIFCxODMYhGAPqF0UHkFFNUyIAOIeBzIyR8G7R376xYzOlu6wvs4N37kPwtBc1/jEuZo7hVOjLCeS353v186WwnHAZupBOgEtAPmfHB5CZBdUgR8oE1RSJ4yDOyPRQHM2NdbgwXo0qW1cdOraY+yH40Fzedfvo5zfVOo7yEIS0cd9UmMchh1R1khPgQiBGoBkjJSUA9A6AlwPkHaZrvo3DiCeFI2B5jKlYVb7YaXZHnmHNt3u3V0aTda33kiwKUwCkdSA+Yr6zS20TupzCnVeEjMSJMim6iD86GjnZ1VFTBWOkAtoBIgE0gGaC7EAByAGCCYDsEzBHQWAtLhzCzIpECtJ3LjYY1dzYWc3HY4MEjRg13zYaMFivtLWPut2NwLGF0HszMS4nRtdTc7zwWu1zcK9V8z4d426RBAAMJ4cCumRZuOoYHLu+eFTZAuYBJgJFCCJUJHAgQCojwLiIbk+0zawaRU2jVW3W6wrMB5WL3p1bPYa29+2vJGCwhbmvxOQlVKDt+2K18mQQ0dB+n6BlH6O8oO2Eg0gB0gRqCjDwTKCzCDkUX3JzWPstE+GoHQkiTlsepSJFZHKWsHe6yxcnBpEYMtDXxVpTd7DtdJMLqofR7sLXfDt290gGkBMgIlByNIyEEkACSG8uJMXiWuw0OqIKEi0X69wr60kS0Ya06zq9YudyNhtIpme6crV1PFtdcVmSKx+TR82mLZvO9DtdIAJARIDqGi4tA1xxB6iiGJSQS29G42HMnKzRJaL57+sHDNsI1Tblt3enOyNExcfzE59T9KdD3lSDvRLTOr5fqQKyGCByAHYBsiXGUG8E2NQeBQVpNRJCjAcsu0Zrt52Gfa6Qo61d77+2xd77+T2Qd2SAhTvioQ/XuW0cwOnSMRYUJ34fPqOhiVXCthJKA14COAaQdQmRkDBAjABgQ6jYrRqjgwRh1kxWMxhtnCrpGBGJWCOI0dQ5FRv0m1fWaM3thr600rSMX1fwcwbiYsenMyKrXO7q4t0t3Mjve6inGT0gkuo5XRMuJ1HNyeHVd/dIIyAKkBLAAIxoCABNgkUQF4CSEAF8JyUZwusB2gySpYKpxS0n6RdRPJBGWJRUs8j69lUbq+xbFpb6vtbbVysUA0jbrRAuKtFFivqn6x7v03jezy54to6ybpKRhKCJDbKZ7ChCy3fcy7Nb1bTm9OsW1IAV4BAgJCEeFuFgB+EQHeAboOoOUdyGvaQIUDEogX8UxFafrVpGSMPAbXJBRSLspNxplrdWJTcitJNYY+tbbDQ6As4iD4ZepVBBKN29uJqx16g27w+PrxvTuvb8fi3J024GoFuJ0akT1ZYqS+K167P3fE73MfF51DPDJACQAuIEWhdE5cxAOUD7AatIlSpFUYaAvIL2bNDmysydJUYzJA6BGCJsvI+3dr9GUVl7rW3O77GtaJopCBNLzhVGhR+5i1WjnfpbCG9eO+ETqF+EheEAbrqJiVeRcujlhn3p1Xv66qoVkJCIUgLiBQi8LIUQ6CFB7iJNhjiyOQxDiKshBA2B3GQ2aR1zekY8sMXute69q9SrJ71/u/bu9tSTDdox1Ch01ZpRO9cx1fva8J1Nc5cc19qQroi8gIECjevfqeTZix8op7BbA7rJGoCHwBSKRRClEQTgDigLyLYpwvigkGANsQLIS9g3OBlVq1jBFRqWrphXTJg0saXR8eTDVgzMbv1oosWu1q6AaB2PoLUHxkNstTfy4Vd38r18OdflYdXrr1bXuWBpjJkYoYDmXdQhj7jOO5PPA6q8rHHW39tbDxkFoDCBVAaQYBZKAiAjKQehiauoohPCJasUJgaXODvtm5H1Ukhc6itZkZFZkPzHoSVcV1BzbM7iVH73QkhUFZmf8b29ec4iz7RUhfhJgNwuG584KTGNHOR+2PeSfGNQllH4O8HSFknEA0BoJsfVJ3JnN5lfJD4lYeWwkmFik04SIAUZAM03w96cdQd87h7hI+1BbCEsK3QlQuevXK4xruOX5J5K5Jc3CScO86hN8qCiViv4d8U+FOE4SPqD+STn+6HdJ1CZg70gRKMPHOZDJU5A3Dwkndng26RigDPieTOJVtwOak4Ggfc3Uop8dN0hrFpnKw8LCDXmKZbjkX3uKu3I86vCeThKCfINwkBAYAYGQPqDuFMGIOAT4JQGELo9DKpEI0bCGXSKzQYK2G7ZwMbBs0wukKK+x+9prVVzp16xIYROHwQsloWXpFzSN79ns6KdRx1Z8edOkTiJxJCxiExa2/ld0392FWoepAgYAoIcABaA5g2wjg0gHHCYBKQ9lJqKxclhNtaRFE1ZZr7rBuMKUdeR76+/V7ZRqmvt+5sXPb4ew7BZK0VoGUvYUVOodee2U6307CrdSaAn8E+pzG1X1xzjLeisgPeSCoAKOHSBLqLBPjqAXAQZs8sTqDTSOXJdNieo9P+1dJCNbSNWzu/J2yss71bfwF5BoqYdBV6d7Cd0VIaK10nBfs3Xjiih7yIrXSMACahMgfQZlkULIMIOMFm6FD72KcRFDCkhq28q1ZSvbO2ffs62VAaoXma5iYql7Ke/BWVJwzky0/Pny7d9Az2isdIbgCSAxYE0EAwgDZAZQJaKIbadpmQmWCGlVWRWEeTzVdsrFm7O3LWJIRUC/uTsnsFTZJwbIQ4rh0ydJEqVIFbAbsEwHYTaMdRf04FwSiPMTxNDQnsmz1L9zIZeI2p3dnd7PVu3JEKUm2hxCodcagdP7yrCRkMJATxdh/O6BUwqukE7LiIAwI0qwkJRNBiHEZhn66hQqeMyNo1XXSV729thK2r1u/vZndyFzICa2kSB2v3TrcWwKet1ImHsIaHqMx8bo6t3we6kEjAPYAGEN4XxxLTKASgmhFRbUXakYEohF+L6n6+ceuywrSdm/pyuvO+6e/fsi4LMcxZMaw/jHecxhHPpVyskpKAuqX5UPvidud6FY6QD1Af0AOKk3MaN0Q8CLM2a+4OYawWjKNJR1WNF/V7UJxb1oq3IWyGJVC/nsy97jl8QZt0hIgOgwnbp2UU3SD2DDABTCPNIBcCqBbxlKzEbM7y01JusMMM4dXsdFZf2VFatDXhFFCWKS1NBuLeSAVwALoWYHINBbLBEgcEHyRiATI31Cs4Hcvf7vVtWx9+6ydXIbxNmSRBkTFG1p3d5kg8BRvDKJPP0yu873e+QPMAcIiRKl6I0XA44hBSGosqXxNVAhSEQyiRKXbdU41D39+1t+925GoGo0rjCopWbqDddmd5JcKyjE/8o1uOLYe5xkGuANELMsFlcXMUoRyLfHv5okSl5FJz3nMGb2d9x2vsiwFkMYpoR9e8Osz7UlAg0x+dePiU3OqRwAOoLXRfG0mlwmitSOHPwiWkRkuq9bpu8ZbvdW3JCHIY1tH43N5zjhWuknCvgmfDKi74cubdJWAMcLoCfAiA5iqA2w7CEB0DSSF1JNHMTwbG2RBmGJhdvNKIntmkSMTy7+7vv7t23uy4bqdrUC6O9a3W33c4bp3dt5CXBspxYen1kxfaF7eZrd0d5kjQF7AFGCVCfFtIN4nxjCNpY5d4KMQ6FYbjSq+4+mDUvN8IszZffk96S2ux61vZaHkFXJpWnx9YvE5vfVbR3k4yPtC+vGqzPtHO22+QKUBSAMUAXcRSMVYYwzEcTqNTDLQMjcIJW+1M45faIqs3So1zZeG3Gesfdva97d7I4JonRfJXLCWpx53W0VY1WQ9SD1YfCbdKCx5UypuKdZCp5IPYFzDGLxZLUJWF8IXE5a+6RKWSOwpjN9+n+G7e+M3SGoc1Q1JsTY1s8OthJALZa8fOPVdlSpDgCgDEfEgmPJxiGFOLZZPGGKGAvt5dRzbFWxfu5JyfuHpnt34c592cCrkh8LL4Jue769Hb5DcD1MLQQKySjX9n65+n4hf31VLar427ulioyxN03jKkR89M96kUANmAxJGA0DQIoqBkALoRRVJUJqoVEgnAwYP8vHkveknZq5WlZHq1hfrC3V1V3tnNyPEEclF+NF6yKLFudIqy8O6nfdh3CXG0iIFHQYTUla5a7tMfB73wKbpBEQtkInQqSw2BokofqzA4LqNDApJTRGOSVWuzdawbGCy+rSq797bLDTGtX7y9uXUHrMuPk9eooW9vHQfFx1WvnUaO3SPzUPdE/ni+LbtqcaKb9bqQH2AHYFiB0wVkUARhoDcCjwSYmVMWlCgpMYqUVu5GO33pewx7nk727s6053g1BVxF20JY5HXp83TvBWxkTBleGUYxUU1H5kFu14SAOIARNohA4RMDieYFCPIvsdTGJqYC+rpUpt9T1y6VG0raZKd3undyShwIhuMXoE0X2oOajgrISG8ZdLEMM9Yocd1IF4AHeBUxeFMuIZEDrHRQGkUiWyQC9EOwfDciMKmvuXt6qN2F0rG/Z3q7TS+yeOikyQQUczmho5vHCsdOEoi8Vn4+oPnkDnG3QkA7wBBgC9BLgk5iGAEKAp54TwtPjsGFAzEe3GCn3vtVdlBndutR5421Dse796c3JCBnWC0szWmvTjnN0VlSGoXyUZ7ywgL/cOqeCE3SAoABMAItEUQlIqh+AuIXYbAVmI6U6u8OMvZHZqPv71JglIzV6UPe/Ltdi99tTvbb2RLDjCpT45eIk8vTu873He5jp1JENImE5+jOkdqHne14FOnrc7pBuACwAOyBOjYcRcBFwLQDHBXCHDJFBuigSCPZHkjKhf22fbSuxkRpWmtub9vrPbX3b33O72QsCXGHaenM1TEVDNTv7C8+HVfPksIix3jTyFvciyeVTsdh3ndS2pAOANoaIO0CdIxAChC8CXibDni9JpbYbwjhUCoHNdr79ea2rI66RhpVu1v36k93v2bX29vgqoUQ/UqMUOU29EdVt2K2E3SGESKlEfcf6JmKk6jcdkBdQZgDmEwoEAjk4C6BNrGAbC5zCUeEojw2jAvNDd75s1q6wZkpgwk3v3bZ5R37N1rdkETGAv78MXrGPlQnl7tt0dOnsIlV8i8cVabKfEv30c7VxqcCpVUVYSBGANQHQcExARA2wyRPA3nYwupRFEnG5h0jVKd9zUpLaZ1jW83WLVtaxfs52dqyCwhf4rqrUzg3bnx8Spi2ArISFoMolmKdz9Yx7bp78fAq0Hbkh1QiTY5XokAzRdYszUOtCoxlir2ON1db93w3ZDUYn5wPOqGFSEqcngecmz1Ug2WC5QQNGw0KzUnQQ3GKh5dcGchT6njd+5JlMaz1Wd8uhrK6bHZh26Q/C+C1A0IvIQipCCtD1yCzjSJ+ksZNMGvl772dqmGFd39W6tZb2eyJZsyWp8QxU58O9+ish6kPxaH5Lf40hd6OoX6kyGGpGISG0XxRD9FkZoEPjqmrKm7JkckyevCOeEJFgenoJ09upBlGWkcV8MjJQ/mb4N6hyD/hUqWm8fCdZJCFNXc6dSLgY8biQJGNnjWd3D1je6VbkpEqYuqeSPpD+Enpqpt0g0QPWGsUCQTiCFkfIotAqShK1RgOCxE1SVAs9zRxNrY3tdH97+z7nvuVCYRPM39n57+T11Nx71uelrvkiSHrcuND/3W+539nC/h1DukAnAFIAR2DhBHQOiB2QmoEVAWwTIATSkSyiORIB3hdgWZYUhDAogxQZ7KOxVm+iJVDwbMXbVF+jysVFLe1vtKuYMTYsH8EcDDNmRbBqkQwWLlBC6qxS0bXem2rYdfuaq/k6++6qynsgk4Vop0ZYpVCVVsGpD3YzsuYzrpKbx/35fw6vxzI+BzCQAQQBAAfwA5YLGMKQC0h1hqAewN4QpMVLCelIwZBwYDMMfv7bDXSqxG2R0Yzq83NS6cDr9V3TmOkv7rHEoKMP4Nsf8liXq0q++nVus1kIlXfkdctzufOirDlowjgcKOgL71VtN499wnR1Ft/t1HeFSpAESAJ2BEQIFCd0EmBBgSsMIDCA/iOKBZiwMEjAm40CoCYB0i/r96Q2GY4I5QSCJEVf2r7XFRaodWJ3qUj7fveEgA7o0DCu9gK+uUVe23va1dhjDl2/b7LJTXnZ1shBg/CgJKPUnEeRV7xunXTOs0dVPfdHWQ2eLcfWSBfgB/gEvAG+KgEzDAA6AMkCfgYcGRJ4w0UhgE+DEKjYdQ3RVaxrkvOB1KSUL8eUoZOrFdzI5gqKIj0azWN0wStMXu9GEmCbCpXVEwPZFaNyH874Wk9r2i8J5O71pfFVOW7r7ZOazPkjQZAvArhIImCcTrSGr7+fFPZ3NnBbuLsMvYO78bOcbqQELAgkAlwAuAKqIkJiAXYRQF2Ah8N0TwjBiHcHcDxBLgUgRYM0DBDuIcU1YqJA7LiLN7OEo0WO/uelEeNI6y2mV7WdhjbkMYgAXENImKS1IoWDGvbOW0yqNtIyN+3Otv7c9Z9nNX9vFtyJ4mQcpFRIVBkhSHDMXzu2EdmzPvZ5TbM7sp7PaOXyUgI6A5QH6DAGYVYF3AbwaQA8AWBYaGpcIcjBKw3BVRBihkEexrKMZl7DJIyUwCAiLSMr0xDsJLa6Vj2wlte/slwsUQf4+ycJ7ThVVT2Nrr9jVM3fJszxrSnsDvJKRNGZOrmKIvshrxjnc/w2DVWtulr16OsnZ3UgR4FzBkwXIPyNQCqD0JxEWk5j4TSYUiKRWDZFHb+VqXpPf2269s61PbW3I9hYgyB59dx3UnCuZQfXhhUg3ki4AEQoxTFhlgpwmyYULRLdz6eBNGBG+179d3tExHNvd9Td937JCaeq9Orulgd+n+Q+SKIGOBvtEUxQsFYwx0lIc+tUkfVJ2W4dnsMOt32SBmCZN8zISMSzwd6pD4SChANgBzhMEMTQwhjgPiWhhxHLqVy1lKNCV5PSXlwurSY0zs2b2e9V7+nVyLVRAencnULu30cwzPUgVAgqU5/K5nl+By5bUgPiAMkBC4PRCKAUYJsBCoPMDjFumpPJqILgKCiFQGO0wRV0eNdiw6RFrFkzdrX6wxqwkMJZ7erGmGL3eLYBVgq1HPoDVLq8DnWPWlW9W0U88DmpEsXhwfDMs18axunb4j3h1A5yQA+wSIU6oGHDRDGANoB0QLUBfggBcDyWByD0Bwg7BAJQnQcwigmpG1HtmAJ4KUejgdUmNa7dZSarJCVKrYY2aQ499HoRsbUCEW6aIqNUsNezV2jYzr3qKK3Gqr23S2E45A7qQxLqIk3j8nGi6ReN7illme+vT51129nDFtTqpHwEGADnFABiRfAZIGPAN0B5gDKhIwwRKpWBFAe9YBjUmk4tpKk+jIj2IP0ZwfIiR3EWR2n4vqziJ1Ycfbtrs23Z8ZQ2rOOcF4wpUq7NZ2UvONnnzJx30p7ULZxa59b7fLhFCQ4iYRFRsbE7LhNdrpLz36bqnY7sQ26gtjt/Sm50gGhAR6BdhkNhzDFByh4APEB7REJa1HEOwKAGGEFBRyQiYXuLJgRgg4QYR+pCKXkdIvMwtUs21aybGnGrrL1VZOAAYOYkqpkyokJdbh2GOqNs05zFStnv3cxvJ1fc86x0kYpRcSJuie83V2cstaux6OXe2LraujuGlXJAGlAPwBuAYsCgl5aBcQGjD0OhKCOiLVWyhA+oMaG0GIOwPgebcbaRXj0I0MckBMiQEqSsG9kU31oRYdSVplLrSXq2Fd2q4ggFVJaTfEmjlFDiHVqRHeWpedXu9+3Ovld23k4ThIS4p0Bq/HlovX3ZfdNU1vy4ndXO9OYN5Ry6QH6AYUA74BdQVE14EOgR0RQxAg6VllpIBXwT8HbohwyRk02f4k/fY7Du0UWlarwZSMLFivdtjaOtvozwfw9P+C4YfGsd6g0zv1rCo63O7pExCajanzqidDrraXt/tFZzDurwbw6yQAlATQANoGICRkJQCcJAmYR8OYY5mpaC+miMdmhgWKvvZ0X0hS1UqSb2vkfqW7aS7e79b33zYkmgRB+US1E6ybvbbirUgpkC4s45MiQunU4ffQCm3SAvABzAm4cAGwGcJqG6CmALcEjHYLgw4zBWm5oagxwQFYajJbVsrsHC4J+DFBfjQbtTul1TSwRZxqu53s7nfVDOh6+kAgGxsxe592q6RqcTquTkbW0U37Ug8G6dMy8lqS5Izt133m9lFNx1Do2mHFV0gUoBDwATgWIgWRQOaBVQ4AK+J0wSpDQczHm5RHlKJV3ubWhgo9JFtDv725sEdodUZxv27+tN7o4g6xLEDIpxcJ1mvxu71el8OnfdrfVHe1fo6fIuBXhZj3vNUfXo529+lS7xxVfHSnGQJ4EnAX8DtCFF8UgQIF4JAoEYl0TGohgNlmjOPKPWp1ZebDQO/SnC6y9mvqNe2p6t3ZKy8c0pjlhDkmv9Ldff1FA6ytv5Xo7zvkwGeRFSCk5AaucFr4w974HNe9W4dv8ZBPh4B+AWPl9BLxQG4yJxJoeyXXEitbuo1uKve9eGI7W6zf33efW7kDTFwcDeo4Ld3tPbyercOaW5OEgzhvYSZR8bM28xtzvRVgdukD8A7oF8BghPPC2BJwYcHaEdDaihVqEIikhSL+KaNpXeCzeSN2zf0kWtfWLbrdv7d/eqMBzL0PJRqQ2rRTdPe+dzxup66dThJc3BpGpj7IBMvdOb+esnTcJuyWhcYjrxUISyqbhU67/BxThJApxM26UefdCVjJZnmIKPvfjoNwyE6KrpB3EgmPN5CRiec2mlQiRqGtN6uFxTLcpD6jhUqQ+JTu6eSwfHOSDwDmQmLe34ZBa7ofUuGUc1CWFeQk8L8PDqmhLOegth8dKmZJxYdU01ZJkHQ9Qe6GIsxigz14eAdrpUSnHmz0sQpk7cJEAMRhQVpytSFIhMV9rHqLy3wfF+NwrKk40genCsnkugc53dCUQLeF8bmbzFQIUsRRPqL1/LlDLDkO23cb6+379+C2zmEj4lSYgPc9SkqQlEuXxM2hnCRiBfwR0cYP45Fw6KH9Dl5dDsUbXi/Dq7VyeJk1QtoY2VLsVtSJIuD8xbx0CpsZDyboxhEIOgkuSkZWyHpKraXgOBO5eQ9atjYrrq1f2bDGs+71lvb+zuezvlkOY6hfnz1m14eq+RKdVLYd6CKf06dUtyQBjgJGADWBiQW4OcChgfkkLpwWkYVSsZ1wggZAYA7B1JQ3jZzW2xa4qygHJxkXMLR12dKPI6y93JpL9/ZEEEXDMDLLVzIvVM1eet7TO2vt0d3bHyEDq/tzc3kiUO665moPkxe8jOFe7f9rZwOdxmdOOs9RkD6AS4AQgGSHMK8QYTUC3BQQAfCmnhsOBSYDAGXjQSJm1Xfsd+KYjtCpa11sK9SMCPVtL9lq7YWWkaa0xBtgr4tntTi0OaMcUJzbW7e6U6977KjM8OqkeHQQQZUUNNF7LGHOX3xcPeX8KlyF4NMAaABrQdCwZAFkA4YPcDyq4iI0pUgEYMxgOwbQWSRxF7VmA7i+YEUkFEvZWfbvo7I7SxLt7e+92/tshsB8ZrSaXakQ/fcPrU735je381mp0dZr3RljgQ0mIO8WWu1Hv+Tq5686uM6squdCQbAAzgAvAPeG+qBHAeQ/DhB3hpkgX12jgUMBFDurDIs4jDGdS6PPu1ZeUbbvpOvPZ72L+sbI+CtCTF1FTLVLsoYwm+3bbmu85h7brKKeSTg0mDTfd1t45bnvPZ27wbyQF9AIsEKD4GYXChCWAdUDgGwtFr0SI2GIRoqsGQYVLPq9u8WHBH+3fvbndsdX97r+39kbh0Gor1ArLiGv4raxq/pVu9FZGSMQyLJxZa3vW57h6KuY6QPIIYBWQUQCcC+GKF4Sw1DISYWFby01Io8spBSKo3H53m6u1fS4sa7nX9V392ezteTQmzY2JSdol1b71bW39RUd07u++jupWLpcFHfDvf2EXnNb60pwg3UgdqATgNJhAoCJiSKKDjen1pQNInjhGPDiKvGqnBgUK6Nj7ttfYa3trWL9t7xu0sUZ3IX3OlrN3i/07y/kFrhW5Ign9fVQiY7PFqLY/fRT304GddJWoYThSEtW8xvpCDbTJoqP14sLokb4aa6y1U7XpH3Z2t3b7C3fcqjni562Oep0tyeN1Nx1i2jnJQ7sPQxbU4FWm4FSpAJCAj4BpBZBXCEAwGBCAN+B5g6QwhUmCoURGB5BKxmsH6OohNS9ZFgdRUiNFUPQ0LJwaRr6Mw7kjlEwaaVfelVsdhkR40DkFGiibaqREJc1ud1qPea3vz03bS6+2d4/fezpvKnDijKIuGSikaBfWdRRqe2zfXyzvV92oHdZU3SJ4BZAmgLMHYJYUASMCvCnXAopqsVGhGEaIYVBRZsjkXYw6Uu1UwzZtTJFSVbGtEXpb31s157KCEreHmnoGZ6c7j6nkoRMU5nCOL+kJy+sAkt0gBahPwUgJ2EcEKF6IAGRBkgMCHIMxQXNBmC3IpsKYehGi+J5nZsFEvmrSG6P2zGucX0qz39+6wque8UBYTSAvqni6kWLxqe/fd7lnNt1l58O8o7hIX1LBlqG4sso1DoTf7+bbsWuxvPlFWEgP4DLiaAEkAvgcwDyBmggYHGKMF0CsJxeNBgrQ9oOwN0ohyMVTViNHMMkjlK+RqazXaPJwbskfjMx2NV32mkaVoXSxcTg32XYFVq5dB/3Pl9hd1nO2zC56dXd/Pp3VQj2hrMUpBUEo8T71moOfN29nfpzeX8m863Nbo7hIrASkAf4OsNApA2RDAQCCaCMEAOUVdDEaBHwFnXa0i6w+GzI5uRbvw1dzd2zu+992r+3I8F2Fkhqo4RNjj24e2tr4d47xlw1ihFPj6Jvf8Ol7wVlSBNQJBBAIoQT4yEeG4AaIFDBdA6BgeUcHcNwZwgZgNIdgx6ktm2EpuRliowX3WmtX1copWNVtd1sJNu7360IwYz5rwyrF9lFc69XjW6jidYtwqW3R06RaOyyJA5YYk6tw5zr3bVHVfG4FPG8kAekG8AWsJSC1BIgOODxWBoHAGxFKUScUR0KQ8aukKI5GzTWsqjZXHsnFsq1f37Pd923cheMSxEV2iJNU5e69OfbdVRy5a6RNDun2MTN1eMcbyGghOEgHCAQgAiADLBMVIwBWmoqVgYqpYiVrBCkQJ0cDGMZrVt0iaB0lEiipC9Vsw77+9ISEn27nuyEyRwrRND/uNET473Tdmr1mUd1s715UyReTRLJRrcoFlTtXHPDK+xop1jm7KroSA5wCgwECAKyJYoc3BPwGgGgG4rHRZgWSAoBgBwjwKowStR9JUpRWMDySBpKLSRvWlS4ikts79u2GGPd8fhjBYmSeqdizM9TyZr7vMOcdOvtFTZDWG4CqIXRniOjmvBj5grbKtSAHoAgMDoARuCjrhIgH8EKAwxqOJRUXBGwECHcpBfjujR4Q19a03ESPLSte5tNPYvpCjbO7n33aSe6GwDcCmGQlVFKoWWds32rKm1PRWOkSB1JhuV5SvpN8Dm5saVLboqOkE7ADGEACbhiE8Ec0YA9HxEm7Goly0irl6stL4bv3dS7c7+7v36ze/d+7v37IgCaVEEMyiXBPDqabz78r4d5IzF0tEiiwsqdIcOa9QkF2AHUH4EDCsIAzg8QeAN8RAfi0hMEJQuRxjRl9Kuxm7TRrt3rTLW7sd3da3d8J7uyJgmSYNyiGjY1u54QbzG6OnSIBDIBa/oF7tCd1UhJAAsoO731FILKZFc4WWPID6RWU393uSdV8hN0JPuFQkUgLCwN5cSkZmYFxLXZLOWqUKgtvLiWnN7O57Z1bdyPDcmQZ07lEHQdJyHkmvWVIHsBeASEMfYhmkgLcYiMN/fl2pIYfC5jlq+Z9xdiNr3t3ut7d7PZDgJZobK5/VMY0dZAe4SRoyAP54hQvfh06Q6AiZkiqtH4ZzKK6rupcsQ3T8Kebf0qXJOzUPA9h+cJPe53dCskCpjCGaqUKETK5aSy6PdUHkxCv3mb5wqLmftz1x1fuWqaPumez1khYf8xt3hUicDdFkSBW9fRdScglvuJARLlq/st916uN1q879rb9t3JSNievibxz5CSFCgyqdj51UjcQpDID06B5b4XPHdBz/x/o5r0tqSkMxPOEPkiuz/d6qpCbDuP0IEoTokCGnivVd9V4N13LakpDLTtpshIrQ0ec6QmSti1EcT+nTzumnruoqQhI0axy2EitCe7pudIUtC/FMoeNSFAor1ONQh8rwkpG7Kc3kisrxP6p0gVwSgwkJBytAjwyMTNP6dAuLn70PpbHYZtukSleVDOniVYSK7hU3U+QcIRgoPQcgjIcRLVMVHpQWtFtsZ0S3Hfb3ZwkpVoYfBW5IsRObzHSA6wYIEwBgQbwaQYILyIYjBLwcQ6oewJ8RI9IHjoNBvbttn2OYxq7ZSG13t3trqraY+3c7m6QUgKuNwNcloVReq1G0inl6vnvbgdXreUU3SJRECkEkiiLKpezRfW9vX/bgd49t0ghAA2wM0EIA2yIOoHKAxQX4OEI9x00otDuML1VpXq2d3fbxnSdISDBJf2DmGCOlSLsLbYkJEDkirGwu4U5NHRlpj379735no6jufN3DnM3Y/JHgyAtLU0TEQvvtmt++NR108O7fOynXdIBFgCXgLaASkFACEgcwzAWcOYDrjIB3QlpsDpEIFUMIczI0DOIxYR2EpPKJPKA8lAZhVrFyKkRnBD66XkdZ9aWLpGlZItkw5uArYIkTgX02JzFnCMX1AwsW0zvR9lnXsw27ql71ip5lxnv17b/Dv2e+wHUHMsBGi0uMnl+qkKvdpd+NZdvy/UIzjtswhOouh7cc4tvwf4AM2B6wKwAisAvoMuDFhLxkUiMBPwmAMQG4E4CyBTCaBwtDqSJWA6FTA6rpRUG7TTTQ7khKsxW0R7WJUu3fYu2GJ7fUDhoN4XCKRLNaNVbCRdGys7DmPvYd7+3dTdccm776zFsJQIPN1JqTSUv0S6lnWbR0z9qr3Ju+Ytz18OanBbCQ8ATEIOAFACjWkArgXgJuBS3hVFr7GJCFwI4kF6kuu56if9XXRq2dbh736zpzckQ5mhsZOiyS2WoYc7uaPcJGRBRMTPlaK7ccuuu4qQkAbIA+AHtDDCrECIAC0AmwqQnocJSToyFopi8HCUcGkjKyc1Rfem0WGNa7vsd2drWGGd33c95gjFpmGJxuVWuhf4TvNutz1PJBmxM0Hd0SHcyJy9/gBJjpBIQQIAlAEjCwE+KsPxAArYpdeWKVJIEOuJ7Bjvtbf1gvWLnA69WwzPPfthjWt2/bFyICERI2bSF2tWdQbiPdVIzMRKFb4p8bxa5bZTqQAjQDqgI5CJ4QRUggAHsIojA3DNSjckI4P4kD0Ohs1bU8vWdWTaX9zhe/fd33fdkbCyFagh3kQ13IzhPGYv9Oki1Xk07N95TqcJAnAIIKIeBGkAFTCckJWSFFkLtaRBuYaw4qrvxjNHdbuadXf2WKHno88fj8KeSeNadx/0mm6QdAB1wXcDYCiUEcBagGECXFIPha71oTQUpqIsaRm12t1pHRLCjyiT/tz370jHtu29nfLHB5e/xUqrfE5t33dKeeq76KmSUM6260WROo56Bm8kWYAYoJMJBEO4SsVRwDiStEzc0RpoMZgiNkpbUdu95wSClu59m7Z7bN7fdO7nt9ATB/U3vrxic67J0VHZUjGtTw+J52Kx0gYMFEEqbDulDUKALeOR9xcpepIBquUCeMCxFX131Eyxq7SVpedLdvd06uRAVU9+H3IHTw6p0jFD8MYQ8ZAYcbwfhDiHx5O1CGoJJEiRMRaJzSJm4Y9vN7vfus1bt+5HjLp89d3qSGj7vU4TyQQkTAW9OYZIKIuYsxfdWiXZ+085p12tsp3Kuf9Thkq8ITgekIHBoHMuQkBoMpOhQxdUM66jluuKeOk55+Dp1LHfIHbpAbkBlwUoDkmSg0CViKGIVLRMIi6UzcOAvJJmiNdtdEa2uvdqts5a29aOtkiFfELpvzHLYN5IxPvi3j/khUgCJCDERGRbCvEMbh+IYVXfZDF0jq2kpDIT79+5pEfu9ud06cJIBXc5N4QhJPBw+7pvkCSiOoCduIJBD+kJ4snnw6delK+vehpt7et7Z3ut7KIsoIu+SfuVng6pATkNANkx6ciDeLpqakHcd6gYmus3lepwy6+zo7vZKElp3eHdJ42Y2ehUh5ApBuCuGTA4kQDagtgZA4FtX2FIXwoMEM0W7W/ezbKNjYLtLb+3PZYFLT3N3aioHO14y5KPp5pvHHnb4d0gdAQMUrwzVws9BdR55eOY3ezQOEVQdYbo7LCI9lnWsVqmlatpldjtMstNMMX77TO72Ft8zRHg7vxO8gVD0tu7fXySBOgJPc/xKeQ+SCpAekkADXAByEfA8wImDsGQEFDcQxlKIbJsRweQTsL8QgbS/SWxtsvKI9EfRVOy1ebfGQjsL79YZWLLti7+jeQtDVGx5DGpQ0MPfrq+Mlynbicwd6fvXbpbu/DqpwkiNEAwIsaQPXVzrw90zb8KkPX2bjqpChAUQAXISgnFYzjABiwkoOADYi+KcoGwgxEDkB2CiM4xkAh6rmL6MN1JAL8eUo9JPkds4R/Un1IvjCVhhpphYwgB6A16QuT5t6iy6vN7F5rdLbz5eXh1A5w5g3XwN8n4n9H18uPj89dnfTjmvpzp3RzUgXoBP4EJjqCYg7BKgLqAFwRRgE7WMJScHOoNxKozcLwYtt99YSBoVm5IHoorGGp77OFZHXOGLZmxNq+r0WwScjFZKUJlTTTNrbr7l6dOjvvLopvbfCSkFiHLbvkBddFsG9nX19HMHX9+4KzJACfATMAkoJoAcghgwgHfHIRQqQGYJyowIg5gBZGUZCKSAulxmnq6xSMpQ4iyOOqMVXvWGmB57Vta0xtrGGkatXeiVAVcLZwfYlyMW+wTe7PaxvWqitqEczY/bOl8nfpunVJIGqKCBNpSaNdSW+FfEbdMFN1+q7onW1OJzCQGQAMgDiANcCSGgTERoYIScL8tL1KNGbjGHGul1lgnNXu9IkKJFzpCj2Lt2tNMMMXfZXtvdkEXBDSWII0eWstLs9R4QuK/ypucc5eeHs6dOOSIhPQCTK4mSBFt983d0YOwq5TcSpTpUSMP+FUi6BMc1lSPGRzCUXHvkIY6WCEqofI3B0Dt0h8ZrXeEsethCUBicfg7uPufRzUqMvCEiSe8Dp0kgfj4/LaUUhcY5BuB1Ukxj4Nuk3BbUolY+fVHlCHvcnWwl0/hNNLu8FrpAJAAOEBC4yAlApgS0HOCZjCIcjiXQc2XYIZHHUVYoxgaI6soF6UUysJ8XwSiLI65Ra36R7GYwaOErC+s9rd3foOEYhgK42Tuq00U1OvGdMXPfeZfYz5s3rd+xnCEhQGxOGuosdertvDncnXye9lt5273IUgKAA8wDtgPAsiHMMqoTA7LB2vGi8RiQnFKxheyrxTmLCkUVfaWfVfppYxfSbba51fczbyusfH1XpbmdxVdKi0xTbB0XeMDqwZ3JBkgZYFzNhDkdgJuH4hsihRUxZEUYROsZLmPd4XNa7amk27j76O9+37nu/ZKBKFlDXmD/JvKjpHyENWVMzbxbRzkgG8ACsB3gLkA8IWwGuAuLAgRsCYDOTraRF6pjCOFkOS/atno1S6RX2rV7t1ttJGu1vr3v253yeJIuNAotIBNqZapr1k4fMHt0i4gmQ/Mj6gthNS/Ph1UgGLBhwRwKARgqw5wm4PwcQUMGKGYwoYB24a0GCMlU0be+00Mw7MHHMDgvKKvWtYSKkjBRY+Ze2c6EUIRNIUIsC0a82L1Mft1c92u852/fjXuu6cXZ7kFOakAl95mNiLsGqGu6G5Oqgd3ngtw5r1IBMYCJSKBdRBCTAvoFgMRPAtQcJuL6LiiGIuGgeiQIZjGV9+qnhMrSNJBU2Ya0i1YRyQyYcjrPf1YsntrgT0aRqM0FG4kkLl/ja89fu+jthav4nMM+xja11yDZE3R/MFsuj9m6ezv1fw7Urd7jmp13HUZAT4A7AEYjWbC/oPsDqFFQyLpsbG5CIzA9ClKCUkITj3zcir9pXd9jdu7ZtrVe3tffv2WhTkXOncNiS+7O6eZd1CPpuoSPsq4Qfg/NJ4d5GbpApQB/QI/DHCNC6EiI4lRnDiFOXq2DQSZCZEWyUWh1L1STsUlKKtq1SODGsPnaRjsNTu2m2r+8M4CWjQTV4LtIu+40trffs6y/Xd3HcCm6QeSeJ1gydqLfBRR0/xKmfFrjp0gIIAhoCFQP6HARB5JwVhRAo4ox0Xi8OdgHcHOHC5KbqVd6ubrmwzUULS3fvOj1Gk9/WPttdn7JIDTD2MDDkSKNbdtr9m7h3uc3U97/hUhIMwblQQ9R9Mz/tRje+91vFsFuSDEAxhHEIMCMTpeFuUEBOG1Pqo4UK0rPYpre7YtX6Xndzz77+7JQGenMU8KMddCRYFFVHvjnzhIRgAerHYADSIN4vEWUVA8mw8aRi8oEdSrLzBdLbC+c2zdS9n71W9jVfZtj7nY9/ZJxMUgNeWZr+91/PWNwO3SHzEIrwMafPPk3CthIXQLKBSQGMCHjcKcJmEjGAYx5FEb4MhGRCZtVF6VWsvV2WlawjMcdxoaYv3M4YaY377ncjUnarfRWiQ/LqeZ6FY75N8Tt0h+QEIsw8dyccBn4VISoOkRYqwKOThSDKIMMUJgKsVCukcQkI6kc3HcvMIxnhqz2ThddcpFDbt09Y+ttW0019b37j2XH1Edu7W3WOoe3N1Ujw+rLhj6rIxW5gM7kg+ADPHEGIBIhzLmiajSQKHwcRfNYkjSKMGnFzth6RnpGFdm2+osXbG/feNquvO+yEXKxZ2jxzR1nzAZupFaWLKCGAhKEhlAcwFUAWIFaIQcIL/0gAGxHKlVRMQno5GDSpLmo2osbWkdU0wUtV3dfbu/u7ebs7lwVazV8URdnVKaWr3jvhUi3Uj6UxLY0Zs117xbuVNxUpvJBCwFyAHGORwN4nQPGFDCTBxCOBuWOKFAKITozFwQkRawTwv/LZSMLFg9LCiO7JywltKYMb9verau9kOJKHmiuj5DIaO1MfU3/Yqt94thCnXd2d5907qQtcYsMcw1aZjdHV0vfgcub3MwqU+QHtAB6A3o8htjwTwFwB0tF4XRNe9cLkVQhB0GNWYRjt32GVZfQ6lFVdq/nvste9Wtdhi53yGaCbsgW4SSi+yt2+/CrWd9SaHwNMy1Ry6oe1t4Ha75kgZYAj4dAEHqlBOGkHOEYHQQDTMYrsoESr29rsr36vCNrN719aYdut3f2/vuTxTIw9QmZtXcTvKoe8lEjqTWp2i2Pgdw9SAY0AlgB+gA9hthihOwUgJ9qUbBfNS83JoXLASdWlVmDCNXe2MjTlatpKbfWL7tvV+jY+5bLdyNQNSIUcECktVQ8X54P+Yv4Vh1klxECZYjZKXm6Px0e776hNy10JwHuEgMCQwlZmABUZ7CaA6rC7COnyKjoURFRkBhGQsE913dYqXSMQ1djstfNa9ztnfm3d3O+JvRZcGduEE07N/J3FuEO9a6vkkp8z5a+mUXtQtidwO6kETIiss3DzBCPmlvfnToMzvUeJ3rbpca/h6XP8fJvCSkXDFUqtc0LTVDG8+mNsGNY/4tdbLdzueQncsz0/E06kfjDM7j0giYV66FDGNFj3Oo5hUogp+SrIVXyQkyMV2V4ZILrwgtdVSMopk0MdCQsR6aumkKA1Q3UbUCyZJ+fhCvB887pRPpoTg7JWo6ZNz2OkcEtKfTKI1WZuZ8x8Xzz4U8kZn49000itPTeOksG1CoqKbnovo7P+nyJYQ1Me8JFiY9B0hzNeewxP13Qcmd4O8Dl0iWNXrwkVuw9DukEYNfZ/VCZFz41es5/DF7cJMgqGHoN5JDODZ5t0g2RyVMmMaJJ4+fQ1N3jXhN53CRoz3OycJB4eex04SDRDRYRHteZ68xyoeshFbkJDY1CsbhJEfptx6QbYqUaGlPuDFd3zp4uP1NxTyRLNfDwTQyRZfzHTfITIK+kuKkajJQhUNJ6j0JjA+ijGFHerYHbpMqp54fJPpuufO3SE8OQwDcTtwlmlIDOOYo8DFRVPiVKbs7uQ2Bm/D2eEZIaiemf9d0JBKgNIFWH5jU4UZYXJ42/czPvuMatvYr6779KlyEirT03WSePjGJ/5CpukAkcARYGHARGA0akDBgywOAUSwWgcIplYLQD1DjEUC8uBMw4wfAdERkZJDhRkgU3I5S7SRWky2FhHVkdYYKmkhGOFaVXoyJPYAEgmooAdwKzgmiM1d00u9GbMMpMWMK0f3771emmPW3k8vXs3tfNv677khUBcJRTpUJcOF7GC+9lfba6PWGcr3kb32zOsr18r3vhOs9TfICsAEqBfABZgFzKATEDAARiBFxBBjRMKQlQlxpDpBSw5RHmwF2EaOpGR7oQUMQGNShQUhgO4H0I47tWukCZaSBEiNGZKwu1pgcNaywvZLBliIJ8XUMDYLIZy9IixI7UhQ6rjqrvcmsVF9Je0wR9XqeJLaaaZZ+d22u3HoQgRqLpMigYWFE1ZU9r2yk7HMGNWo7VdX7ZWXuNtava923CvrbuE3AkYCNgMEAaQ4AFQAi8B3AeYGSCZKhmIiEHyE3sQ1kUHuHYi1ppLw3CKE1HdXxGkdKUuxWpUiVod0jBSxYR9OGGkvScLcGuNI8DOuEbEdFkpF8dymb8cgqSbU87DLFTZ+34Ti7auPv1vdlb84oTQchjKJoMY7PXSq7p2Xk3ddqvk61dlu43vqdQuGTzxvwW1wBugP+aBKxnGnSiAYkuBgAsVRGYZX5PSjMkKHjndMnI9L5sqjDbhfSNLsdjb7t+79uQKwTLIBkoe4XextR9QnkSo6cFuHVSISFQoLHxdvjWV4ThIKMIUELA1oU64nDYLcLMUys/0RNXU6kL0SrmqKers7s7+6c39O9kQRMaWTPUp1/gdQKtSiiKzGHxO/x9SCFgUgEUDNCxiRCaL5cXPP1iJAkUUvfYLfXfd/bW5blu3JEEPjGDaiSdc94fHtukbgV0CpCLAAKUBRhtxLRwSFq8Y7RuiebMMPturYd7tln74HWyPkyjzZ6Prwk4gVB0YxAkqEgQOBA4QkAFIN0nAtonwHfwISEDC3SlE1HUVQjhDm4bQ6ozh0bskEexFEdKrYa6xqFXem6y7vfu7IPjzJUppEui5oyoxu9x116Wwz7DB7qQ2ReWPTmJjH3b1sLd4xkDzAP+IsdRDhJgPqTgdAIBFGCehgELGRxBiCkDtwZQgKVIsWWRyLaxURbZvVRwbIn2ktn39ahs2Fu7oU5iWNLkSmktK2W7R219azvrx3KqE877puMhYNHGKFQaH7axd7es4/0ietqvmt275IAy4EihCg6Q9IxGAoIK8cE8DbCbNxgEAWiMaC0WMtXylt2RZtI7nbSu9frF+57eVIXRjVlmYoVX3rve3v05puEtG5EonRZH4oObOoQO6kGqBAgH+AEOCbCGBfwPQDwFUIsuCQkjjuFwcBqWURkGI1XV3TSXxrWfddq56x2fc2PBX77E95BGsvCKhmxLSIa2zFFHv2rjW7RzCTJ4lC4P0OExfF82vl/Z3UFsG8kA5ICWyYB8QHVMAdZoS2VyaSzNpCoa5aULRNakZ67LyKqV31zdLPK21d+71bclgNYyBpoONcN+Ppa6DcJFxrzSnV3N4DOuOqkBbgOgrDhEAHw1U0ynQtFtu5LQ745k3t4t2RW0gTQbySezEfPhjqkDwNSkTqXPo07tQvj1F6bP33cDvbv6U7k8zf6nDJY8aumbPyEGFdqstPoRQG6OLKh3zvITy5DT1C2qzwnuSFcyetqEiShMW3ZCSAHmaKRJUSjMSSMgo3zj2TTbmo9nV+m7l9fz06k5Di2EgswJwQkxZ1ysImWNKU0flbZb2O85h7hPfssUHnTTOdLoHJj3ceyQpQsKEAFOSxsRNE5oyQ3CMMhVe3dx3jbpREgePHm6kmQc82ekiA0gIuRAaKtSElE8JYKqK6E1ilZSssWyyadiHu1UGfq7CW2fX1q7aaObYObUJ2cz5b7O3bKkx99TjGQIAA9Ie0IW49QJpcXhJgqi5dXFAL6ES76Njfr/Zr3bFThO62cNY963ch+hyHqDneskZjXCD491ePdI8BtwOUC9BPRgMQTsFAEAI8MUvJbI3E0lhpDMwa0UES9N6laXv7PWdfd7s9Obs5tABKkT0EOZR+ROXVg95KjIljUY+kL+953Y9ukA1YQcVY8DIRiYEjEYL71CpEWqGi5CktjV/Gp464Wtgd3IbEB956EG6kVuMnV0xjUHSB+gnAOAL4jPE4XATZDtB8ILKtmiGx2SbUWLxr37b3c3u9rdbg3eyG1QYu+PH2StO707MkCPgJWAa0ByAgYcALYA/IqDUaZh+GUuEcEMEaUtNwmgTAd1RDamPKMRZQN0iUvEXbCKu0PRxvtKrVdhLaxpHqXR0BFhJDsZr2Wuv47NzVe3XtFZzdZU9zYHN1N2OqcYV4eHIQoWBgfqjfkZ1O2LhPN05ic16KsPBunSAc4BJYFqARmCTBpBuhiAVsOYIWEYCwWEcX1Aig2hRmAqojtyjyjtnAzqiORyOraI6WzCZRVtJbYI+myW2mpq2N0NgRhqDcx8YE21a+ePzev2Pff3zrPBnX/I/Jvbd4+sm6QVIoiwc3QrGOxs69V9+/G8OruDnHOSMxAd9Ow++ooYO8PS2FSPqO6Ek3hCumqRqRnKB8mc+so94LabypP3noSGofJs7oQkmIpkuiQpnElRlepwk4y8Mmel67pppCcEwQBfLjVRGJbikgIYGNEFomokf06f2Wp2v9bd92dyQH08U9HjnDqvAe3SJKej/xa4p5ICMjcOYIeF0E7BJBSITYjC2Ty9oZRn4fErSuy8v9srqjbORUbQyJGVVfb1Uw11bDHu2LYud8ZQ7lyZOwaFmVHG935BuGHLpx7tnRy6E3SEuZKfW2om/um5/oO103yAZwAVQtFAMIXWgwwvQS8TRDITCLjoJ0VD0rDxRLGI40zt5pItXe3u+1SsolHs6vO/c7v2OZwiIDMD4ZShqoxbur+Te4qatgdPfIXkcVF/ENX6pbDVuFWh7yQTkAL4L2EcA0xaItGJoaRFpS1XqFYrGURPWUWol88ejSmzTV9nqm173pNvWG7b2esE4WixFyVC92K2q3fRVqSktZUKOhdGn0thCnyB9gNMSwSwaTAeQSuIwm4cIWThiKKEsJxok4q93evbRs0Rzbds4+s577F6wkmyudb7JYmbaZgWGr9Qlu/X/Fq53X1bY9wkhFxOWFkIovWbXcd6VKg3hTdICIwlIEbgyyLgWMRwcAcAiBkQ9Uj6gMNSySDdLtotR2ubIxo6PSi1PcZmraa297Pvr2yz9D+QRmF9/V8tY6nFusz06hN27890d13SJqkTAZyaBbjO9Cc3c6Hu28kCVAOaDKIQXEiJQOcEiCZjuPA7qWVRg8Os0J6jqViusnVrrFW2Q7VQnfZ3bs52TIphbgWxMy3r+7bzrrXFR0g8A2TN6iq2G+MTnQJLhIKkAhITEHYSSQUOGPEvHEpMtIS9erXVxZtffjSrrsfb1e/WtT3b+r19bue9QCwhTkr695o/Kvu+ywEPZQufHLbi3a2EgwwBNhph8AYcOoC9AeIBc2REjSbpWCaMwHEBScfEVQ79XtKzBgd79s6Ikekvu2FhtttGDSTZsNdq56pDTsajdg2Sm9bteF6kWNr2tfsbOdtbCqbz5IrF9QfRqUY3JO6490baLm9w5fWnNwkBTgBrBgjMUhvLxjFOEqRQMFOaXF4aQvpOUVN2761zZWqV+8atmPtpXrav1uzv7d8bA2FKe3mKd6KHityow7ym7uqQsGBY+Pe/NnS10HD3kgGaAEUI8LgHIn0JWFuFebDgWKzZQRD+x6zUlm66972mGvqSza8RV73r62zq25CfDWJUSU56NTtV6r6tr56OXLc9SD6MCFyHE5LQU3CdSAeMBiQwQdIyi8T2jMS2hdiEQtGxwnKIqEoiQvwuUttYrxYbJdYSDJRg53hpxqrZ63tza37yIUjQbFChBO0LOt37XxlpmHc2/78+/TmxWukNofkJYgpO77G6bj82ruzqHru9ejmMgwADDgBwDnCPhOFIGpAuYjBVgLqR0RuiUAyBIYESHSMpwG2NJsja0ZrEUrYSFJJfY1dYRdWK+0s1+9j7d7djgL4nqDwweLiftm2eppNzV8965uP2/t4cuzvf6HuHCkHAPfEhriWjvS6lrN+tntHV53wKueA9u5RCCAM4BugTY4CXlqIL8mBBigQklMKSQNK4h9EGwrUoxfSbaUwSpSijWIzhTcOrXY7THtvewj2R8cB1F1WhRp+z1b/je79rfXzYTzcy/XtbQrMhLCAL7RdhpWX2InNX7y1tN1VfG4SCaAGPBZwBLAGZeEKA8gThQNAJeujFGXBCBRsiMSBuBfhwjvqo1YGUoD0KZI1bVmxFXpH2COsVsJbWWj6xq2O19Kwox+CrJeNotsTaUe+1f3F2bet191By3Dpzm6bqUSWZDAq67Kma9ffe+/t6cvhgduSNAQWCfAyVgs4zgHrGkC4DaGCF+sVMEYGHB5BQMhEJgwlHVrEuk8IKkSjvYYQ8tJUS6xYYGCpL1l5yKYdhhYx74wk4iIEJiIRS1e73TRtMfaXm+eemshcdetd4b99NxxupcShcqT4fHNCxG6g2yvvrIzhOp33bV4thO/Zy6QBwwT4BrgW0H4UA6wGeEoOpeCOjkOhPJowKxPDCPJoRTdS1WNGyVJ2vtjKqS791pKrXv3esbrXvfdg1AhxQQqEC5v75pT557yyph1vgcwkTWA9qEETMh+PRZkG9+TgK2oVJWD6BbRlIgnlAAEAHzHcQzlBO3NoYBwVi+QkMXw9VbyKvv3dvMq/tt7Lmh8xx7tXqJ3CVLwPzwraypBhAHAAioDEmZgpC6AhQJoHoTYwCm03IpQGUeTcZFVRWYwwUmFSvN6qCRYku7VpWppGvU9vd9yDLLyIbfEBKF1eKGL+7L237U6beVYSQksbkfcoK1TPi+Hyd7j4Tw7cc4tyQBCgEihfAgkKhUCdgcQNdO0AWMEZGcYWjENLmCS9FEku3JFapYjL2mThpVbV40sHXUusbe9pZqP7f0JEFyoBp5xvId+l92Hy/Ft/g3Xv5N526/A7qQWQa58Icm5BVR+Mve71E5w71bE7hpUhIK9SMAagwEESowKSwzIbL4J0SggZcaz1nvK+Xu23lSJQ+MSxRgrmLpxkWGR9Qf+H5wkJQiIT1RqkVThN2Zi3JPT9y2Ek5J+QnCbpE0Pb0J7Kehp8Jw+TQThJPH43CXTThIciEoTASgyQ0+vSfwWulmO6aR7ISEsLqik0Xph9CkHqShMeTSvIH855NINAjB4UVqdMgcmMc8PUlEU1SQJ6TThI4GSsxQ+j7vHwhlZj5MmKbu6aSLHd08kJwQBnSfT41HzunOqRoopx6bpD8knum8O6QKqHoSFYnyEKp5/w8PjeSaUHnfJFnzE03SFKP7eWbBT4xqp1Cvi2EmRqzE0z0kHhXrMkG2SaPlY2vFlCnpNXh38+758k1mTh8kinCHhIDhjeGgWB48RbICe17yMTVSvncqc86XvJ1p1shIpnzj4t4to5cU8kh8fj/TdSFkEeA44ygdMhBxjoB1h6CNg5VLxQrshbjs/TAjRRLDVlpL9Ly9VzBUcEdjeYJVatj70l3rbU90SxulUh91GgD8uw1O8e1cPuTubtnm19e/W9jVQbidVIPRebFhs81MSfrTE9+r74XXdDw9Tp+e8x7bnZtNuqRPFIFIuWIkA2mJnnUV3PT4hycDqFSG00hWJz3hIsFhxJ8E3hPJChJxEaYNHh7VqETWoY9DvXzwcU8jI0G5PCSF+QdlJ6+OBnYSDeFopI9ZzSdRNQs+CGK7UfeVOPzvfrm68CpcsZxPH5i10oweef3+vWUU6kB4gbAXgRVIJbhqFrDK45GCohlEjGmUrLyeQ2V4I9LlbByxts6xt3d9q929kDRhF22ZFqiNsv18b2/Cve1PHZR1joTyQ3EyIsIdtQhfFDDwbzKhOluTo6gcukBDoJmEMABsLYSYJcAB4QoyhiAtIpDVKpZZscBUxGQiWYJOv1RIGl5SsZCO1aNhdhgimHGYwaWtT3d+jEGUUhQ8uRnDStYjR3nu7tjsx+78m0z2O0zfzMzN3GdpbUjUnkIwMWcSOYIZqaQ+fWa33Duf6mvf3rvynLburrFuSAUOCTgdUHUBnwoIEdgdoBGQAcwUYUQXQjQ2iaDiBPAIpAgYDCAopgKoR4zjyI0R9pAG0CCgQUB6ATxKE4CeCKHgVBHHcOsMcCy6UVgi0qtkOQeRmSMMLFmgA/DWGFEWjGCPC2IoeUZFVq7RxKRHEOOxwYEVXperN90OEdyOYK0gzJDVhJq6VYPDSOzZrrpS5nWmWF4gvoNgUgZZmUB6XHIaFg4o0dK9MDYdTAvOFaPTZgX740EhWrXWFHbaZ8VSQjpGekXtpW0+0bDTK4DgAKMAQMAO0A2ALQE0CCgReH4A5INwIMsMAdwHseDrBjkgEBAZURMRoVJF0gYiQGUBRhVBwgnhSCVWjWI7ZI4ZIcIcIiyLqthhIPKoosLF0g5Aogjw4kuMDCsIsVeUy0jYffSFFnKv7uUjaXtm8On7VsrXbdzc/GANWHKM5mfaDQEGq5Dz2/Z79YYvcd734vp1ApukA4oCkhCAvQLsBkwuQYABiwmwOwHSBCAXpFFAIIOxSKjl4X8VkWlQxnA7jCRRVCJGYpFEMkjjyRjgkLA5iP1hho6+yOk1WrSK5ChBP1Yxj83+EzxVpWcvSHC5s1Xqtfe5bO3bWXt71299z3PX10hBhMBgKBLLi1jJvZut7M89t5C97/G7+PvX7eMzx/2vT/ndkgMyAk8RQM0FSGGKALQ3LiEYBwEVKcEYUL1iTCQbi+0+/qovV019z3ue/esXunNyJwvCUIea9PHvy8743Xh9rDmsFbCSFMuYoKMsUeP1t2eE3SCFiXCwBixlFkWw0iiIEUSRUvcWUKhntLmqLJx7/cJ789HVypUy+ZJT5nyTyBWn6598gImAmwGPJocA/AwAUAFwB0gm54KFyKIkMkhA6RkVlAGKHk0KRukGY2OAvRoxHqUotEcorGGZsWsHdhhIsWEgjju0laMOXmo6IR/olReLtVdJ81rGd9o7q3w2bO/J3WVXdOHq/mPrdt0fnJyAPVGSFhpnsUp7rv2/MZhDM9Tu1sG4HeLYVUe71wGVAJkAdYARwBcQlongR4DdOVg+RCDiHCGPqoJoHYTxTBKgPeF6UNMBTDIOz7MC8dRHiKI5IHgw4zlEMIeQxfocIzHBRYWFHkdXvsNIB6grBOkQuuKRntbbCqHYSVbBFad9vV57G1LO7e9m2l2pr6+/VfanAQAJIcC6TTRRA0YhaHdXd9VfYq18W5brrbXqte6stm/DX7BbcgBmAEtBPwAVBQwNqAZMA0IXAQoGEA8IqgnisJiCRDQRwgqVkaQF2KO7NrheirFWSOKs3+s/VY0JbRkcjhhLq1aUj6cdrtJQNIA8puJkhoyMIFSTyGRF0dMKt1XDsm9ra7S7G9ezmtye603m++6eBXhiI0prpPHF5DVKoqfFe7YmukOtvWX/YQOX36da62vi2gI2Ac4AHgEaABpA5YF+CTiPCqGclhyhcilRDKPBaMhFgkLQmtiNKIyBhiqHm8Y6tZojSgrSLEurtMbdse/vR7rGhcAO0JoQw6F5PRNKWXsM39XzdniPs3rTFzh6f2brH5NxVhIUQOBKJ8PbQt6vd7G9xfXW93pr3lL7q2M7id0VKnXA5YDmAQyAR4CJAS8C2BKAFdJoHkC7CWiMZDoD4DHBaDGPReIl5cRWeyO6UjqyiXsEcd1g0I9Y0d0ZH32SPvXaVte9a4xhxkYFrIzSwWzTpNLWevqRTt9l3xu8hVx+XWwbv73Q05dI3EETRDrEKVUu7fiJ7NtXcKXx63fexc64+2733OqnA5qQDSgg0H1Y1B+EYIUNZCsCNi49IQRxIhczudhnH1Wv1j7use2fFjd2/fauWUaL05QoraQ4275J5laiMUKHvjlNw9SC/AN2EeXMCxXAnIkaE+h3vPzX3qIV691Op6U9bv7JcM6onpoMyMtK1B7HV0M4SDRAQOTAS0JmNIhQWkHGJshjEPTC7JGFOUWbSjCrZaU+qXRs7U9avbgt337yQEpVKNfjn5OFt4c46Q1+CIy6BTePhhzvyUQD1A/VR4WjMTocZIF4+aPvvSWO7DRtDqa+O20qS9aZbqd+F+zrZB3G49CWoahnh87pAmoIIDGCRokJiRw2BJE5cvf1HQIi1n2aZk6r3Tvs3HO3LFT/CR+8TQbyQD1gHgQiPGYNYsEIDvHEUhuQ0u8XSGoZivROz3H3v273fe7Xv3d7p1ckEXmWVNR6koTxQD7PVwzukcAgoJuDDBIxJh+A0YP4JcIUkE9Rb3IRBovqQi3ue2bm1a6xqr3591iyncqPokNOTOU3GMuYqdj6ii11SAVMANBBBeR+IEdhgTqbY6F21arqs2r2p69pdU3n343e3J4RCxX8KhkjwUxjjqT06QKIA04PIHUCnI4iTGIimMZ0oUIS1IvVZE5jntvdlgk6ie7kE4ScFGmf3fJ1IHoFwIMLZCWnwbIgGENLmKFzy3F+h+POYUdOc6RizFQ2SckmdOu/5JAKsOcGySjddQDiRI4smeoSMoLSBNhUX6vV/e1f2t37PZ7f2/vuWlbxrrw8ZHwU7D8x9TpAcEAeYPMAywG+VgcQJ4DhGwpDiqNbUrpTUujowi/es/c5ekZvfd3s2tu539r7d/ZQJydgs5Whz1KAUorkpRAxi9bkgBSgD6BiAdw7g4hNAXULcdxGksiqEhmMoRgZUZwSNfdsvyCtgo0bkfsI79bbWo97HuG3t7IFSAzwfiwr0+N+3lLdvM+FOu+eSSDATDExQ8gPyjm/QrckClgTIDqCDAqg0EUB9RPjQEbBeUmGyIUAnQuElkMik0vc1Mj/WF5sYcMJfa5u0vrNrGr6vd1pnZG5KIhkrM1BFvUSPPXu9hnz6t318nD34NvpbTdOnXdIW7Jjy159VGoqabzHnNLa+eirCC2EjQGw4fZAxPvbg3CVDXLD/o7hIyBpZF/QGKD5Tm3S419zbpHnThNNIFxAV4YQV8WSWoVC8WksbjxCiXFrJLXYa93Dfsb66q2UeXuN67V9vVuzuQUhOMiBjnH4zf8+dwM26eSJZAQKaz5XhDubhITAOwQwlyw0RiUGQQCsgkv79YVF6NpffHw8PttXt43mOO7kgGwSL8cnfuvw6rO6WD9CndlY+sqB1TpCHBQwRsaRcEsYDKM5HEKH44UsmjReRy9cvX7TObmte7nf3d3Nbv2dXIzHEmCRToDHVO7G1ubnwpuk9GiQ1GkKBz6ic1JKCmgl7I1xG0T4ypBQrN9xiJMnC2kXVRjfz3u6ku/uzye6t2USgTj06vfbzmn+HcVckfD0QINxf4nUJBNgMeDqFEJQPopxG2hGUUpeaMGOqkO5lNL3vhs63ffgdLtrztu5IxQtB4eYomZqUUVrpEsPod9gfMbm9Q6QigT4QxG5DaVjIFweHEgqF9ibEUaCKjVqcRX39+m1sW171vdOtqRLEqyZeNH9Z78W1rO5RUf8laNAfhUIIL8KOX2/wKmd3hINkBbAFeHoIcXG46BcjCTSckZXaYJmsXHUOsb9vJ7W/Z6c7JEJZWPz+IUJptPyShGLKjPmXUMlEBUhgJNoGCsvFoflq6GJZaJdhEiehuFd3ffu79uO79y7Jj03xNHPCEkyCoJu4893qRsF4MMEXSICGhKxap/ql78Kt84fJ1TdN5PTvZU0ocn6fx8MknRPgec88+QRgBbgFWFCESgN5RJBeJe8Yy2aVIcrWt3azfupOxvqHuznSnckQmiYiQ95YZ5Z3S1xUzwkZB6RKE7sih+Ok8CbBSjCH4hkYLEroZSELveiRWQ114317e3e007fp3v3snWywbk6hRHWZs5E50O2pPDzSBA9Bc7fRzUgENA5AOOKEDKBzDSBZAnY5BjCdNDhKuKlghDIwUVAdIXrK6zR6EesHVr7oi0pwvNpo3Yb3sLmFtqrkFwS2Ew63qpi1M7zr5DPXY2b/e3a3YraOqnDZCcRGZ4PkXrmcbnrvtevD69bj8xa+h7hIF2AxYTkBWx6BcwjyUI4OZHD8bodaUPEQGkKG0azWN+7usdXd9Wlc6ru9ue/Nv3s7kWjc4zfaHu+HeSMxbg6OqG3HbpAOMAfcE4As4QI0AqgHXFWB8ykQhze0zg66KIkDqFkMyphHsUqQ4SLFXKPJHZt30Zm2OqatZ73V+xxRBXEwnGbxsRvSfXra29+7S3PePnTtOtKb5DAESDujeYlg2Qa6HFsH7XqjmvCoLaOqkEkHhkKHo4inESGqYieC5QjpqHUgqNaKJcW2cWyz2cMMzb3N7oTVpUd3e0xu3fYuSAWaYPVZjfvYPW2dUdRWuKeSJKmDOdPUfj/i3BW1ID5gNcC1pFQbwRkQ5SOIkEcxMqyxrLVm6JLPY5lPSL+7Y9bfqcL97O7udzuQsjdjjz0Kd84SZFxMm8U9Az7pBFyCB8gGNCPEYUoXgkw3VheFkKHk0dBE4brDUZjdGbbG1l6RVarl/crYjt7u3ttN3rezt54fmr8K9c/5Gm4+p5QrISiHdkKL0oQ5s3rXAz2SCChMEQqgVuISUPwQgZwcwghxSWqNRhJ5oTzaEVW+93bR9n2Rb+fZo/rU9y/e3IyXPIX96ZTm45bCQ/jGKdxi66usW03CQG4CuAr4LeFuJMFTiI5GThMr1jMSAHxGwXL2OK/d4o0Wz2ddl8j+M2NfQePqpEmkRk+E3yAa8GVFoBhUcAPiCdgVBkQgHpDBIqohDSGkF5Zgj4poqVVpRUEgOJUsSj0SFgzHA0rFRf2OM1rNV2knusI2pDklQm14LZMM/qNS3t78nS3Ljfr3j4v11Y3shdaMSCZ9pdD7audXllR21vh8qFQqbm6kAQEBE5YAa8DfFAMMOYEjNwhYaQxDO10gVrIcljkI0VQ6rGS9HheRRm0vSYwPKW3843Uv32wbKvaVhJrHRhIQtD5DIfNC3e1X13zevNm7rxg3vg3a184nTp5IQonjEmBm9Ey/r56bdWzvYHdnOrcm4qOkOBah0O59RSA+mPKHuzwdi2Hcc5L5h6HdI8egmkrLLQdO9QenCcJ5JMSc9TdLu7p1khLroXHowPwd3HMMlmTh3SP0cnlsJCYtD3xcn7vCcJ45y10jGHhKqm7ukcCuVwwyPoD7sOskZO8D04SRH8WudIThA56EcJKD4d1JS26bpIh8thCQoX1mKPTjnFrpwkNlYmPZJFUB8ekUkmko+o9TpuC2EjSoSuDnd0G3SDTD7N20oQVGk9d2eEgM58c7w7pIX9NIUpg/vJR9AV0504ThCvCQ2dNB2SunU2mkC8hbDiTXtIReRXqgxqPQuUNvcoWuyRMpNA94QkiJMHQOoSBegUAJQERE4wJLStmkguE1xsY9d/gwiUPb3br7ZzTd7O5DYNVHkO0tzJukHiHxO9PkigMRmnCnH6ElsczVIUT3mMIv9d83TrZu+06bpK7jWJ5D9PUU0E7otwkOvNkMDKkAs4LMb8aggQ1Xs+oOa+ZO23T2Roh2sgegtdJ5/u9QDtdIOogihN0bNEFBGJooQ+3smedfafjcI3Olt0dXKiuJJzwhJSeMXH/nh3VA6qQMwGQOwlkJpSIS45EQllkd+NWzuzZUr5an7U7+r+57dtfb+z27+yGAFQoWIoT8bm4qwbgVXSEmWkkakPyGfKbyeCso6hICPgeoUMETB2hzowRsNATpQ0yeOqtlSaMmypXa/vNa1Jappm2GF1/uo7d7ud9j2xe/eGEalqYmpIiQu4+Ht5zdHNetbrxw5zJ43D5ODbuGqQTHsaNQskzJvvMzrvd9v43njWdxTyeSAj0AUQBPQHLAUiATwBPQCjQL4AhUB+gCfAEEAUMAToEIAKOCBAElAcQAkICVQE/Ad0An4GVASMBmbATWEKAKAARwBRIGRAQQAUkBB4ChBVAD3IoMyHYARQAbICkAHEAg8AogEeAQ8EBWAMEAnMFKA9oAwQYIGCB+irB/DsBwB0HIL4P4vDEPSwHwMA6mDEVxlSjIcF6NKlaaKQbjQ8Iyi0XmyxJpFYVDKInCNZQRpQlRRC/iKgZFgYzAcSPgsoyBhDYIAOoRIoGmVyiHCIseiOwbDIKspBfjsRTgdxoJxgMytKKoRatGPQicXHVpKcFE2Gk3JAcliLRjvoYophFB08RYpiKAjABR4BQgmAyAFKAJuATYAjQBThAHgB6gE5BBQGSAUUAl8AqADlgKWAD4AU8BBwCiwQcAoUBPYCHAUsAagBTAn4CmQZdoBTACTQCkADeAKMDFgFDFSBFACSAFLgOCB7wFJkgBSoCJgFKAEgAcoBMQCBQCpAEdAKiARkAnAL8At4LQBoj4wByg3hxSiNMBmSKx1KOlFSYLtFEwxnUsyNAZtRqzAeiObEVo2u1fI5D0jq0ipi+rNlSxWH8DcGAzDjQgxxRLCgyT1heX9dJ72/rK87YVvaRKl2i9rtIraijYVXdV67mVVq0dgogEPghAB5AEbpAZUBDYGXCDgwIQIDGAnQUNKBlAL8AyYjALKD3Sg+ghg9BzDIyI8kAQoMgKUSNHlHqUkMG4qiOlBgiQk5gPJRNkpHswthH2BsI4FFCmEWiIoXopli+rDdg1HdYUieUjdpUUeltE00YNFJUz8RKo3fzkXev7v7H7ubsRaWCoNQjakTAbBGYV2kIrJeR1yOlIxejYS9XrNsE+yOkXrssdlT3YsvteEHXN93b7AvAEhgGEAil4J6MQDfg7wH6BSSglLy4RwnQLGBTggzxSlEjENUqRmCRkjhPkZg1qtYyO6xIwM3I4jusOFnaMGm0l7YrhbCECuIBqyGqTiK1fh2ebK1Xu5vfDdhrGb7q/dZDfu+rqcVsJYJ0nHHXsisK3qITvGLXqOtw7qq9q543Cd1Vzxt0gCLgNKAnEUwC6cmgi4HlBPhhRjSDJrhfGgoAIrEYDGlEGEHkFFsjo2h3CajOwwwRyPyiSDc4YMCKlvVYzrCkMhSI+q0jSVX2gWsJ2CZDCOVj+Nk42Umhh1VWNLSXEi6v7jrRtZW/L+vf9zPX196i31B213CGC9DjHEu0zvsEJ7Cp6/w4tVbWovXhrN1l+o+/D0c1HajbeVIBxwBtBJgL4G4F0B+gIbBdwvAIOAN+F+OwTocQvgOIFwF6sRjGFuYBye9IpsMxgEySbojA5EjEdGYoqyQw0MnEWkIxHEXYzNaO6wohIAYYrHUtUjAINKrGQkNWkc0Xsqr1ndYb2mdYzuZYxvbrddvZhus/Z3dhWAUag+mliSNycwbrL1rETNr7d2/W79uar5bT88fs37fv37x+/N4ZAUIFkHULYhi4HQa0XmpbfIfQ12S1Wqcvfvk82aL/bF6sba6RJd2j++1tyGocx+p3E6LPT4zycFteC2lueHo6hJCXp7Qc8onDKKsAZuEovJTJQFs0CrCHoU5XuVkKiz2XwOcjdZPfsJBRmlaenkfCRk/H93qpCLRmZqFIWIjguIOptqqT9yHv5idQkV06DnJqhJM3XqQIIAZ8FBA/oQoJKCWBOgdQXgbwfxQjCarpSKHAMq4njBKOt3TRgcXBd1lFJqU4YSK/pHVJGmtYq2t2998ESNxvGEnEAbkalleN675jG+9hbbovOXzy/lT34dOkOgfCCbi4pLhsRL7UXTrs38c7VtxnU9r1ndCdtwW54SCCgE0IYF3BZgYAGMEUDGifFSE7DoJw7ikGBcnDHZIGQQ5ublHlFgZiOkS400sGdLTStGlSrNvWGLR3e/ft/QXqCwrRo1CPrlpb7v74/d2337+78nVa3XhCjrISPhhNEPskosNep3fm9/v3Xw5q/XxbXylrlrpAB/AHyAgkI0Bxg4i8J4pDFEmD1QhKsLRBJ8faVYjDASq7R6sZisWMJWCgrR+KwjmCQ3WarvXfbY9yG8JSFeQkbCdhSy9nF56t2s2Lm69Pr56c3WRyq9SSDOGlrSjMLbe+t9TyC2zmE99XPFr6dCeSIAA/AGsCPhhg6iGC7gj5EBdXgjww9ouSBxJLE9McqSavqpGxbM0hvt7jHZYZ2793rEj4LWJ0zJmxRb1+znp3ub/VncFuUtycJwkShpSmV3FVfZ69t1ClsDqjrCpA6dIA0YBKwAbhNAHVJocYDJBjLg8A6FhesZDIIw9GyxURmCkwqSNGzBsOyw4mkMGEsGXMMKyLqT6pvfreyIwDsmqIt9iVNOpQv9drV5unS18PdLc8DmoSEqIosU74l5A6L62ivZwd8pvPDY5IISAPEA9wQQYxaEmOwXoPY46g+uwRRnBLRT2UR6N/TKm2VTQv79MEZekYXtU0yws27tVdzvb2VAaYjqVGPQmrN+m81q8u6OneM6hDIHdSoZhMj9/yK9xctdV47dKteFd0gGmAIYDKBMhxaNwH40hDQNLJbaEjF5NeRjgdmmtv7PEaTW173xY9quk7Xr6wq2SwFqFsufz6RR2tW53fKtxT2ArK+SRhampKzMNX9e1tNu+lR4M26RPAJOGOEfJpGCQjQE+FWF2LZeiJz2hjJojBkF8nGyxIOfYcpikVLtdi9YRq7YdrXYa7SRY3d+9QAuDN5iIzLr2M6nttQ2/WX8bxbBvJwKeVJOBNEMYUoQmmvqcJu2/Wzdhy4GeyQdYBCzUDRg8A5BFAoRsOwFUDcIgzsl4XIqBQFIvHZQPI9ddjolZqkXMEjBIJDVYa3vc1rTCq19ubG77RhKqXMy0ahuTuNUMd8FN3eX17OXN7kN1txzU6OoSNBoMTIrZeW511D3zvNz5907d6ndyADIAQAA7YPMUjQEwCRUpFWrJgnlgtoR3WCgNmmN6TKaWG7RFNrSNEZJfVe57d7u21O97DPtoOMYvfUoWat/qs7jvW6p3c3GAEkQkiEIJTmPKzF+bH5BvCrkjAAS4L8DqEkOCAeBFqickGTejJooA+I9VjBrS9/FV3t/W2Nvb1bc7b1u5EINkXWX38NKco1beTdh06QZQgCWhTxmhm563KkIsCzhTjiZC4iZD4WdPdU5/NH1T3ndfZEsIqWd/ToIlSpFbCfx9J6kBeAG2Nh6EkH4ciaFqhsQfVJPEcTNzDCPsfbiaqV462ztsfdu7b3fVyBVQNCWMPjZWz82cJvW4dOkDSI2s5WdD3POckD+ArIiQfwwkMihW3Q3UQ70tRmxMYRPNV0e+/FHftu2Pt1vs52QQ83JZOMoqDOHf8WvpuvA5gd5IKMXSxipvnh1h06XpdPXrwpyY5cc1KCfJJz0zzj04SG0KVCPk2GIrurKW46VGKZbCRJqDoTPSEiWv9Y26Hg26XjB0sqec83CQQ8Wa1DF7vToeu6eSfHHSTUmc3khupPBPCL/nyT1B503STD6B6bpPobMTuycPRzB0vr+6WCuSammkoHATiRMvBIL6c3pRCJ/XvZ6/Xm/PcfD1PK+unsj8SxO7OY77lh4a6bPv8ZFYkh0IFpXFZFIKkrwx7ifaJmL4Lv05R9r34VeThPZ77qF+/u3LIosTR8FEHHNh253SPH1A+74Of8OdDtd4SRGh7K+dPjqzJ1SenTfKET3hI9Xg26SZl5J7vCDcDp0uSXSgf8Ju7pRUPPxjjpQxyY9Jz+6SjbTp8cYj6sdCSfMdNMekSXwTNppE7rw6b1R90jxjkuhkbKbHwd9fBuGVlVlQ9QdKjHOm8JOFjudIGPAmp8VIPoN8G3gIYOIoU5uINZ7D4Q+li0qaRl2qi6604y0v3WV7u9a+39jZ3vF8baIBNYM0+vun7U454904Q9QbueSGwgYoLtQdBkflAhPJAeEBwRRgasJE8HACFhek1GNoqCXqstGQS4gC8wxguVtdfrwaSNNJVfY8a7TNszY+XbW/dv6LopgpFy1OSk5o/ENzdm1kMFa6M4LXSNBhUqDKkNXH5s4eu7um6QLmARVSGSLxSBdhPDEiIIgxfT+JN00Qri+9RdzhqlkvYaa1m/vdd6ta+2t3ffFwOVGrM7Fof78Uxbc504FXJNAipKDyhiSzO/SGjmEgAgAC7DoIJNINDMIUQY3BVDcMSMdxkNSiX6wRjcvauZF66pnV7a+73X0cL3fs71iQ5CkSIkMepUwrX7C9q8nt4tydUPeSIRGNDKL8tBOu/6/42/JAFvAb4GGEgCqFgfgWAHqGtEv23jclNhpGdkNwZ9VLN2+YNckXvs3v7fZtYxbF/a97siEKYwUIciuqv4thTO9fZ0t2erbO3SNAbA3lcXH9Y3uOYW/687qdLYSBZQHIIYSFxPGJGCbjmO46Cyy0YqyHgXBtRralJ96lzN9juvr6/ftnVSPhqizZ+jGJrb343Wdmu6cJUL6fZn+vuRpbXuEhDADABrDgBryGCTEwMcNYwEmaG65CEyL5gSNtkYV/q8NVFHq9R6lSLpN1n7t7s7u2GGt276kNDvDzjR9lfL9eD4/G9O3+vDwk8AATuZ0vi+eK3J0287yRFAH8BlUoFtG8aRDg3h5E4GwG2k4zkweIherDUdkqrL9rlFkkL6Ycj9X2mN5Saa67V2z7m199mYqROREp06mLFrop777Ve8ctg/7Pfvo5v0VXSQBWEWhb9Ifsd2dfevD486z3N3f4HO+Eg/ADiPALgESDVBxE8sE6wMSQ15aIQebEIjZIao1YZS4k5xZHaasZOqRrKso9n711bDU937KhSWOBXe3l+MW439g45xt/x09bqdHMJYCGRRp1BXE/ndTdaK2HpujrJACyAvQFyAoQgy8hiGBLhmMA3xHqCcbxHUpCBR0HCkKJxttaa6rY7SVZdrtajSlFjUrPSX2NMGN+7xSk4SahPmJ1WwLWu6vd5NfH14Hbto625xcdbIY0aN56bl66lEtzXT35Aq1A6rCrUhKvx59x8/PEB4/OnuWulXdjcJeHdOpK3IUx+KbKd062HhLAaEj3cmhI4TiufPRhS2E3eoSTSPnpCZdySeMYVibuW53SMc7pIHnLpE+k7oKHiu4q1IzMT56RZafO6RuQ2YoYpx9D0mxbTqkZkpB03dIPAd5DwXagTxPafw7hUjHoI+EHSKxXcfTSKPQiw+J5yGCaRLDuezwlbvkHQkUkFJ+Y4nrnjvJDYLDj1ZIrTHLpDsXPMaMqwV+ndPJwkS3yf4c9II4FSgU5vpDNMcwdU6kNj28kVpk3p0hSCERxDxtkpF2YGORxO/D/x8jVDUHQkWZmJpukKkMMYjHDNSeF1589Ts+ZeOfhTqbpDau8kuh4OkWGKc/Bx/M7pDyGEIFnCW8tXT9Dh/v2Ceqd8ic5nyTQCnH8TZlTd4SDupw8epM6E3SBYwwhaLkGoWE8FJ/D7Z9768LwVrpJwo+hzwqE3STkpMYv7snDAJKdIF4ApIthEitTRivWmjsj4H+7xqJ3kMWukP070XrKnCSkWOZoIVGvVZID8gCVCrCfhVjoHgbWHqFSpI0w9emL5dH6/anr6b24Nu36tuQyChUJGbUOj39+VISwv0otS97u7x8B7c26QCZQClgDGARoC5BPwkIbQJMEhBPAmYUMF0LxVhKg1gwBkGcOwIIPDkd6ub9UCkB1royQMhSHf5dqxVDQHCSDhHequwx71hhGEEANsG6DuEAulebMG5ELkvSWjVw7DNPtu5q7tq9tevntEpL9W14b8d4YBqQF6CuFGcGYmC5CrMFjKvWtaSZ9vc1vZo91eNZu92btq6pbVL+vVUAL4ApoAygBWhElgnAK6BXlgKCujNWCkNA7hCieUAwRQCPHZGRUaWykI5YjOFYcIzdZ0qTjywSA5Eqsd2F9StFFhjZrhJgDgjwUCIYo00WFLG1GmUbV3q6qtz5lNXV2j3Zwzr7qSFL5ni5Fi3AFRCGBUHzWzIbdaxm/ftqt29Y9t1lxnjVzhU9q1Vbrdfa+SAa0AooAgjEA04G7Ai4DvBygdoogcYKACXA+whZRGARQ8kMZhoSDMEDEabCLLw6OUdSnBwkCedlovHoR/MF0o0Bfjql3SiRQ6eUVl2JUCCBT2MZaM5HD8R0hewsVrOyar6r3e0q6qkfv6uvyH6+sK3R+tK72aLUsbfnFcEyEKK6uIlSaarFZoykRpN9s0wvcV0fY7Td6z2m71G3dsbc9pXcPXAFyATMAU4AoBlToAFfD00KcNoQI9DKOwP0F9DiB/AWciBOAyEozEhUMtjHo9BhA/RF2OpusMFiwwWD00SEu6RWUbBgRSRrGq1YSUAtwqwkKlCoUqXmF4jZYVpDA2KL0qzWdvcZxG0sa7F1t3G0dqVNu37m6z973iHDCGcQtaVh3Ycsr6vq+m6Qi6asOu8u320ukYzY925Nn3cfXqqdfr5gKSJEFgBIwsArhDgq6ochTKyQ+iEaDyUCXakTxw/x+6rZKCS76xWr+5qxpq/utbu7937v5P3Gc2D7uCjG6Xr3dnVPo5o5o6qRJLkT0PQH/Dvcc7n0q43DwkGQC4E1ygW7LRIlrl3ufjyIru8ZrNdPHdmOa7TuH2QUpOJSjHfI+LjqEmhaQoCTDE1zUOBnXSGQFeIpqHddANjB9hqPf9wtyMLrISRmkCTleDpKSs9U8dCQXFsdotNF1GID59tCozIRjA7ec3IXBrw9656Sgr7vmJnSCyDTNSBqFCgMeyge6pwjUmDOHqnQkoQH4NnnSJKlGT067KkfoUymLqf0PQ+EKkLShM6Hc6ElD51CUAJ8wJ8++lF9MhTzrK9Nxcc1JhmkDnJnNwkJEsrKzwkFyDrSgi2xTi4Q0RcnUZimPtel+ojjexO4HUJHjJOyerp0/zulhWfvMdTu6WLhuBEVggjQZzgiB6Si72lBQSsjCyOKs4jr+9h65O6ti0rDDe7NhpprdW3dz1dMuiP6PjO4xjnd7j99VZTpbgrHSU0Zxi/LUVT6bjXv59KeeE3SEWYDWbroR8GuMIsmkEEHZf2qNIXO/fhccu/W+zq7k9nvhMsMZYg5jOCh84VIRYJEDgQkAsRC2RUi5Bq7XeQqYtzFoqx2e/fd3e/tO3Tndb2XVKczp8UZ8bh4LYSgP7qvVPd6OXSBGA8nxCKjImpH24zVICFaqNfHdl6T72PlN3Nf7rd2d7LBrxQfp+QnVeHop43ksPvfmZTeZIkCiIQlSxAiVIEB+OU4/meu6VH8qEz0o47J1CQxA1xcyB/UCBCofk8qlrnScZZ3d3yUR8ePV8khGMhqhYosZICGKJ0KykL/i+H+45vV/e2U72RWGVj8+Vk8lp9xJ+VB06kWheiKEsyXGgkgqS5RpAi0oQ1z8aXyKu/bUdY+e2Yb3T37ez2et7PeVk4loaw+gU53QFZTbpwlpBLDHKxPbdSTgXMIOGeVkJE8CeDKW8vyPRMlxDstNJ7kM36zbvBl08W7IrE+svp85N2Hicwj4STB9FqLnu5AuvQIThIRAWoVoW4fxaGIZBcekL0fzrlp9Ru1cIt57+5OpKSapaMs0zUeMcWwkiXQh4Q0gQvm90mDTnz9H5JjHwWwl6gc1KKj4e8KTSoavCSY/CHzudLGoPPpnp54dQyEjyZ0JQpMtyRMinP5DKzpqgValWOknPeE8hJmM8TY4qwl0/PSw/jaZzpJlSHMys9QdL7LoJIBts8mo+6Z53d4S6mHc3CXQd0HHvUiETkJ4ap5jjx6E67pJzOEnIYQd4HnSTqiyB/wPJ/UDmDoSgZwPLYS6GvVTdI8OCE+fTOoxnnyR4lQ8JwknQ9x7nj0oCTnjpmLuegdZLqXQdN0oH+mlglHpszplHdPFsIScJCXQLakpJ1Jghvg+PTFPJQGtxzCTkPTObdImjg6HhNOVHSPGJ7wkmQ89NNImBmpmdPoayZ75OJ26WGR6nSpD0ybwyQkjIrwV4ofVYfyuf9QdJ2poTh4So+5zvUjYYBfUtLmhijLlBoXVry1mJAuLJa9ltml9y/t1vdX323vqzm5cMoxo/CnRm7FrvBuEoIa9OgmqvBxVqRwH4ggqKRoPbKR5sQmV4lrRCUI6VL6wzNeNsr5e37377963v33I+TIoY1Go98VtQ+d04Sy3RrKTP+Ucu9eE6k0FYL4VgNZfIB/sXzAW0KFIQlDKPkIX2HrzXthdpTdo794737+t7O29lzXVO4e+/djPcr5807zvbjKCI+hQ/Oh77qbqz16s7cc1ICOQCygQWCdJAegD9gMoEiLhPBCRBFsWQX0iDAKERJOEYGsuRh4RWuXpDjq7bOOzpHKPI6zrPt9JNjeyvxHEIQayBNCqDSLvZPjs0n1dl6q61duPflLbb2/t+luTyQK2NhPINFqwP5L+I31Nr3t4vmXrb/lHMW731nyQDNASACmBPhbGAQ4Bgw9rgpgMIUlnRLiMFGIcesEUOSMnZcEZuwKlUlaR3Su8trbV7d3e3PdkUgSMoEJPElDHvKBfdt72l6VXlLb687+dy2vc8kRg3S8bK6AnoeRGox7vXvevnxbn2ce74thIbxlABWDDFowByBVh/DBFKqZILJqIMOUQpDI7SyKM4R0wzGyiwx2mmFSPvv2r++/d7fXav7zxKHIijXpBJWNFvqdawzm987w5v56m6By+XeQydSFlC5fTm2b9fJwm5uPd4NuOckL4jBlCpXLkYupRauyEW2wjUqC1iClFdx+vu99/br7kd9t39j9kpVGZnkYp1GTycITyEnh4QID1VT509t0hyBSgfQmh5EwEiOAqGRuKImWe1qihxVWkLWYo7IbOsF9b0ldpde+ze3t/Zte7ZnvQjorFgfoS1Dvq7m506d8OcnDG8lEvIKgzipihmoidZN0g+iAGAQoskAWw/i4XJF2F0Jbb2F7v0iunVT/BzeN06UQylG5mGMYZDJIED0J6j5+q9VI1HB8T8EByeqbsyR6MoQOXSCKbVOjlZ6OoOk4alrpP8IThITBKUmSeLj8J0mbyElG0fqcJIT8CTIXQ4RHCjJo7kUaBUhbhtCXC4KOjMG2L40jySBRrBEjva/a0ZRSpCOsVqhmKVr5TOkco2kWXc97HuRMQGpY+zJldle2b+r6yvtv2znbzap22dbfx8mBqXUJ4vvb2Nw79q9vY3pze1eQy4nT97pARgAhgOQC6CTA6QP8FDBS38F/B9moylg0BLQZQoLl4KCHIuTjbsFDjKRwwilYdKtpj3rCW1iskbvxdZ0rSRpi9AAODpeJq0asmjjDo2rzYsJL7mrgte6LTLtXO9718Oa8VsOTx4iLqg0LWEc2V4+q1qPxfTnO6779O6+aU6kAOgBLodIEaAzQLsBkwHsAuAFmBOgnIPoFHIwTw3HIIADIm4o7Nx5SDusIw9EcZQvw6UtjwPJIWEbRCD0lsZiisHUMdJZSsObSik1KcJQkoADiAFmMJaJoWycsVLqVcGMpUjXnT41ULjrSP3a8fn24fb9tZC3L+9m/QRMVCkoDjEPZMLkjGvY7PxhrW8vJ6+7azd2dTj6vfq9Vub9tuxOmtmh8xPx78qQ1qE5/wypH01JpCgLWE9KDz3U7uKrpGRLMXNwkhz026Qn0Zb6UQPZ8KbpGgkI54SFdPOHd4SDVpez5j4evVOhN0mcTw+SK4wbyQpCeQkI1mRX004/Md6W0Ha6Q2ZBzsdIsnlVCQbDKBOVkqPToH9zZ9AgWwkaZ03yRWedUHOkEZU4SXbDE7shPPXyTSfGz0kOHnO6ZzcJCnJOZ1Cf1z6CDoeGevU8kznHx6CaR9zkzeSHgfQaMjOn731XhN1V4fDuElKg908Jwm6SHnqPnz3qQK6IR5MgZKOheozJuydFR0oqXVXrwkmuGTTVIpAjhYyfUxUlqBPUabpuHrMOYSPqon00hrFrI+jyaeeEg8AmYg1JpElkwP68efdN+dd+YU3TqR432nZzyjJKQags5nxOg8ZPBIhgsWMLHl6FO6NY574vfN9OW16OXd2SGwbzJQ3kYd0hZFwO9qJoULpBXAT5hKFEeYYRohaLj6jxgwuWve/wOcq+6bpOMUKd000h8+aaj8akBLQsRAFlZAbS7vm+kPqF09+ne1J4/Q5jeTqTk59CmhOpwhIQxHCrQve8uSIj7lsHqEH1+CtqQsCyinXrukn1PjsqpCEEHaIyQ6LvRXGOP8H0+caO6kLRcmPJ6TH4SEjkcPY6EgwUycXsH6hW5Q0Vx9V6z5GN4dXUiGP+/1CM4SZK8JOQyQWA1oMeiMwpSXmwj6j8bf0FHNd8mO53rnpGT4HoQpNILcSoroE6DqYuce+U7xdOEhZyEE0hIObx3dIQ2FwZygrjiau4+2/03kJFpj69d0Jb03hIKwVyz1fPjU95/5UPlTzukQDJ3dIlQ+J5uhJgGkQTX1HfRjkacfqOZ4c+6RaZ45znSUV4eHPSGgGiPyHt0hyo18dDJJs6g94QllQrIThN0iQfSKEVqHOQnsqpwpy3JCvBOfzukNSaDu7wkFaoXH3f0MHPym8gtySCKZzcJJ8hPOekFYTuLA1IHROYTdA5hI/Ft0ouypukYE+xXPvTuTY5Otr1J8VrpRFd0E3p0iQKM1XZP+OxPWefTq8E/hKHPepDXSeoTdkhCCgQEw+hTdmvBzm6yEk6dNSaVV8m7wklEtffXxPU3ObhKlCc9BuEvVQdJgdsYPQ6Jd5omgnf33RpSLxf4TjH7t+6g6eTs6dJ6fp+75H1L16bqpFqu1FVEfDU6HyeVJ+pj03SifPHLvDukiG956FHnJ5UJCEqo86SEbqJNeHyjzjuEjw1uknPyMhsQwgmnGcDmHyVb3STn6hIltH4/K+HTpfZnpQqGLXSMyYfvp0ETH4cn/kkxl4O8JdA5s9IkiaQPT+jEanUmxt0HNuhJxK+Om6XQOTQnCR4ImhcmrKUOKmS5nCXtukzpFY5VWeB5RTpczlyuDboSoTTnHm1FQdCcG4STb4STIZ1IxKFeE4GTpczg6E3SToHHk3cmlg6U5NN2+B6XUyTCxk3SMSg90E2OMpwO8k4lQl0Lm4Ok4TdQbgY4VIS6k6hI8hkyJkV02J02J8m46yXUzpvJHkM4dzqk8ShX4mOwyp1Oqlhkmgem6EjyHn24VITQKsgD0LipWoQtDYhLi3TSK6ReBqqZdb4b7YYueNNa3d2t3fcrTdRF6Dp6fCOd09h6fR3mLXUdQkSa6B8I9/z1OE6nmB2wyQEUAHmBaQMgDmBGAOUEhB9iMGUIFopygFkG2IgVYbirAoQSNpebRFSg+UozJGiQlN9I9tFFXY86s687X2bFtM6IYEWIgomVQNNcntMk57FsrtI2K6VjxnXxV2d+s19nddf34HcJFANAbQ+lhaaqEl2xjMb22dmq30tcv7d7uHueT3x7pAg0AwQEwAQyAJoaB4ArYMADFAoYyE8eg4hoiD1EQO65gURTaYMGDBSVBMuM5xd6MqVrTBoRsGvZxurFbTCRK0k1nRGhZmoXI7KhaVI0ZOj2GNxZlw9X9zfdo/rvjtx33td+d8334ZHxc6hQjkuKEPqJSuyyw/7t9jxd8j3Ov7Fnv7p23XvwnCcMOakF8AvgH5AXIOIJyBPyWC/gdgUAPsOcRJECtFQwpCeBw8RA6JCQOwvjwNBgURjopbpxZFKJGRm6Tdv7au91lrdanpmPhdNXsMpy1jssbmr5i95t5t5e5e+p3DLjl56W1nqVLmgeTFlDSlnotv1tfd9xp2Vr3Rr5PJ4+sO8kCehBAZcCegjYMMDjIQTkI6aAoQTtdGOlhjjuJkn6IowHhKyqaMBUkgjtLNtIPKTNNrXVWx967WfZ7t+wzUSMbCWXKU5dfVMfLc1T67PvW9Xhvc3cZ1OjnKdJizQrQMoOS97DPdCC/yd/abfrrOdd4Z3YdQkBeAQEBEoDbhLQ6FgbIc4jQmgYytGXtDEhBfAdJGCcF5DwwN+bWrI5gPSU40wZRpeylWK11d7qNlmdnK5PCsGAoorK420iUV4NlzTKOM8f6nmsbcMOc9N18nCRCG8SZF3TH6i2+6buyvbNOnBbVa+MgRQBMAKMCQAX8AFAnRnB6FIJmBwAlQXiInBtUD/GlEI0IGEBKOG1XbBuwKnUmm6vWIa00M40b0jE7aYOPbVsMGYJWsVjoOKc0V9GRV2pr9VvVGyu/c4d23CdvrJ09ln7uNuy5u+4WBwFxAD4LfRF3ZV7c97F9cuYj9Ob109nU4e79vcc6tfwA7AGmDGANYCXiLBahDG+kMUZNJBcbihCyUlui/FhprdL1LKRhplrWUutLzv7u9jWbu2mvfZ4RoLEmhZjgyvr/qPN9MMt5Ou773bNzu7R7zuW1IjnAslFizJBHvNPfgzbdHT5vOqkHej9oXX8dlepwOoSiZQyHTSgK8Km6RpE/lQ56p1JyiSY/z0hvUwPunWTqpUohIfD6SvMUHszI56Oalhnz03SfUgjg/G8mAhYmy4QJsnF84UEU2eRFj6rIpSdiNno1dfZ39Rte2SnckET/MyyJmg+39v7Zzr/GeWU8qSasghjSHO+PvPWHL8W1CQqgMwXgWICEieDHBABNAdNgJeTQlA9CnHU2GgKCE6EWNKseRTWcGBubjxxlKLCXVXI6xV2N7H1dXjCvWmGGLvkA0PjgH1CWtUvjGr3XuK6+zuvWU+vt4tjKLDy0m4yi+9TWxh9du1PDmEPWSBAZoPJoIMyDcBgUVihDQKK4vmBwO2jowPA6tdIwwwjVG5skYtprdth7GnG/Wt6/3frU94vh+CiH4+4/Fy+uif8y79+7nkJw76bdR3TdSDMVGZjMyNDH7GLeZ4fIlPMFZkgZkBZgQCAyAH+ByAHhAxw7D0CcAwQKMSNJwPYJyIYkEgN8Yh2IpSL1ZDKQiwlQYpwRzdgd0pSo3ZGRYSCila6xKq3d9yUC8lEuRDQKoTBbaohm06VMbm23WO9bbN7eXr/Xje3lQuLp1IxJiohk2yeFPurtF09XafVaU728rK2t8O/L18HxpuMgBaAJ1AL2hNQDFg7gD6jODxCQCkCDBfl4coPcVYKWCbFEjrCiUh31IrYDGCcEcaB50McRozjIj5wR2A5oaR1nN2EllFIsa6zeBoQKwHrpxfUiGi0XW0111drDaG3aJ/jNpHrV6qZajnuHYhvv3895c6kMYGxCHP5NQideu1G1+yxqQude/fCprtWi22LRd/2e1f3568fsgGZBBoF7ANuCXkcJ6DqCMwB0aajOEFOBSiKCVGqQZFgiBPAwQ0cdhEjM8oa1yOO+rNYOEpgqSqrVHHIvV6R0tqkd6KMHEOYhFaghMr9qeq+i1io79sv32p3Lb2/Xy835Xff3vrd9QkMQa6UIsQaNL3sQ9Mfbayr96qv5d1vh735611wbjnr5l3INseVahctZSKGXpRxRO0hE9e/FGTb1/22UiuvrCq9uH29Y3b2579koDufcnMXxbihby1uUdxe3lFPJH8TYffGm3xbrVrsO3427CnUhQhGycoHyBhRCzF7qx6kzg2pic1p1UjREfPOzD0l4J0+esbdIFYCkUNAqChQe0xPJ4+DbpNU3CQ/qvVd1SDUFsyH4EnjxqUKFCdy3I426RLP9NCR/Kh3evCQaqKKADNp9zFE02d0XwdNzpGhX4fIJpH0zvXhIUi7jICUa6k+eo/PA/N0gzUGc9kJIAVByCEgH7ANWAG8BjiXpBBlgDEAAvCEiXQWkZUiECYAvYjhmHpdg4XNmiKbGoilRR49JCKb2lV2lKKsjsEdY1dpUixlYrSpFSURYpg1ahEZBClE3RT2bSRKqZLvl5b9ujX32I7ebX273Nuvm5fu9i8bBREcXxqp5PHNKkjTqj7ZVr017z5lb2PvZq89TfuX7W06PjF7oAlYELABqAfEB1hRg/AFmAf4FHCfhOQtxHjKExFMDzB4gu4XYqA5hnDBHprUgzCpHcRZHOGikRyOcK3vY7SxIvqXWiLzi0vKJH6wIsFsKYZBaRCUE2MpRF8vaVKS9dWrSqmEbKtd3jrFtbdXuvf4ZXrPW+96LN67PsXhPkc3ZUIxeNy9WaWw9rV2GrZZtfZ1e5d58qsgU8v5f2r+39HgxRIwHRgv01IKxROqx3xxThKB9OST/yEJcV6WnpwkLQerEgLSckvP2fUevCnJ4fPh1CXzPnqWFZ6K1wrHSLwJqqNghvUamfSjM9V303RTdKPhlTTSeHhDSfudID7AgwDMAZYDOkUQ4BqgQOBbgUsN4ohZrA3RjDACXiqNWQ6B1CyMGO0ysIwYojSOKgONYyrt2OGgZEgzaO4cjNspAwiOPSxhpiwAEgUIOQN21BoIcRJRE8jtm2NVo2LtJbWrbxWrZRo5vWtKep7CSbsV6xWVIFUCNBZiF9IRODqlSsxuG0wzu617et1zDC7TJ3de/rK1i9loCfAMoDIAsiMBYwBiACcAPQAecD2E8FrRhcDAEBGME3JADOiMwaGhkNijYTYdwY4Drqx6I4jhFq8SeyOkHUMLjusMOrHdYlJFpLSqyEAyIqgpl+rDeDZEaIoi0k7Wq7aVjyqpr7V9I8ipLIva31Ce7Zt7fvpe+18+vZBjRmJSjiyFWRykOprjPRUiy2CPeX3/O1itnTb3RzV6j+ZfhuZfd7wC9gGgATUG2DuoI4B4gGxAGGCkhphzBwDKkLhpYA4QMQC7lAFKDFONWKykO6rBEhyaMwHjFUI0isMEXRmVlIHyIkdx3VpR3I48rBmspBfsCVAqYFQIRoiKw+DsHIT7YY2G7jBgjs4au3+7myl7Jgwzs8+3bTKJFW3l1vXa4ugawOASKHRraIwzsR3aq77KvYJLxvNnavLVbdLa3Lvd95PL+3wMqAfIK8FhCfUA04H7CLE0L4CJyQKIojIIRDQJ2HUGEEFA+4i0Yx2G6MgT0FFFMulHoMlimRoaZSj0GKrDpYKRHHoaB45glaSzYShHQSYcCOLKcUgVq/aC3273fhPRqjYZGc3saQyevurm2u7M9YV2j29XZX+xrZ5oIkG+XCWUPMBL7S5S+7T39GzbBvff9e0k271i4e5v1jVNwdtwhfx2d9g3huwMsGggw/Hn491FOpC58zudkjOaaHyQWIlmUKcrQ2NaZBF9TdGs9fDuEhZrHNwkZH/UIHUJAiY6KD7reoxMoT5jcHU3kJBRoOn9Qlp+p5jpCDKBoPzxYY0oihdVd3rId9VIKR/PJq6aRpibwyQN0TTJJFdDGlKc/mLYIVGU6MkR5zu6RlDHQ6bFrpBXhF2k5X3GcfGp1SDIzdIWKPnsdz0iSm8K6aEgag7xgJFCh5jiDn55lVU8yEg71D18koTTh4SBDgWIrYQoSuvHdxzdNwdUj5Z4zxt0jFPz0JukBCYCExsBQwPkQwLuMYfDwgTUhi6Mg6iVHVghsikHE1IzU2R3KGsGGK+R0ZIS1rKVIrSdYcNMatY9yGgMBCJUYuOZmo+/fr7v517dlN3c4+vubje589vqQnhSqCEJXEtv7/fvI73fc9LdidP73NvnXyEHSAXQCByODEDOhFGDlHUS6oYHoEVxUFIaDgaDhnYr2zarpDe7X1jb29+pe1c997737diVCpUh+JTh+a3dKMObZtmzup3PPA731JIERRCSvma8dhTjnby9O4ThNxUqQjAmoc+gaIlNCaHQYlAhzNhxajGVgYl2FZCNvvrtYULaaaV3t3k19tieszu5376gfkJzDz9otcy5vGYbkHZZ3c6p8qTtJlOJzHa9tuddXXz4d63CEhDBMzA4CkRKiEOKQ1LtjG0LRcaWyvGN77179vNvfe1l6dbUJGJaZWn6BQhi+JzWTqEsUIFFdO9P40dVIZQkT0GvMSslRynZ4Y6p56cU3LXSMj/puEqmmzOekRgj5WqtAfezR4x7pwnjeShOk3hCR51OkH8dK6b4nUuTranDO6UBq8Gz0qqHySQNZBz9HnmMO5usnkjyeDcJQr5JgofKqPUeDjvJcynDnpOK3Tccuk4UFH6bULXHMJPMfCWCvB2SMx4RIYTTqT7bjlPKiSmWuknrn5wkfKQrkvPh5Qeo+cp8jUk5lz7u6Tn+EJK1jnVSY8oPdO46yUGfCR5DCk03SMR5RZ8qBmeh3N1nyWYnqQ+QN100isI2gp3fm+By6HyXj4TyEuHc9JCKa+Sa7lNHUJ5JNHIHpHis93QhklAR576r0ZOTHjvJHowySZAmqcPUohtvgm8E5lVOOoRlBP3Tc6WIZppwWwlg9VBt2uKmSTKPCXDv8hKh4ioCGzpRDCnCSZTVNwhI8HiEIepGYK5RYDQ+GOupxzDp5H1PyE3S6Lnm4S4bRaZJvTlNeB3GXGpP3SgV0mm6SgNNDx/A+/T3xPPId2SPqTnJQRTPSEqEZavMHx8zroe7PnhkkEUCepYgjUJukAeMAJYSkCGAkYfCWOKkcyWDlEaMKwYBFhZGbWsDJ1azs0sKSsv+avzhX95FtXs1fS3bFzu7kBQBOjIMwvxPkozulbW1prre7N3d7u4t57up76bv5ng3kJBGReWDkNzsQIdgWr37Xe3VnWRw63ITcc56kBeQGpDVBKQSocgeGjGbi+FYFiKodSlzDSK1aLlAd0heus6X3e7t6uR0kNb3s3d6c7IbxThVRHGyWhNb3VTF27a227uOe/s8Oc2MmCObPYMSuK+vevuZ7943unNFS5aBiyMCwCcOBcIxIWQOPsUbLieMJskYP7OGwqmmUdr1U68J3q2pEoI2XkK3qNNF8Qt5O9vcKlVkkJGNDQxifQXvidZcXCsdIbgG5OKHEtEGyGMaiYUm7MHsIa7KkuNflz3x3Zr2ut3W7uRiCzkY+LKhqBtb323s4142U6byQrhYjemM3lnLtjkW6m6bskA9wA/VwCwEtCHoNYMEjENGWsIjQuJwumL1Iv01u9iy/6krw7U9+79vr+/n3ZFwTsjPf4ojTcj8hO4zre5uH3uxbUiWI4SUc58yRV3em8dOF+By+bluSBVQB8AyYiz4eyGRA0AxQ/BkhVQY2JBNx4IxGZil++5sKlTK6RJd/Pewa29ns7nshYBdBCGmdA9Cr1qPx07Rs7OJ3T6hHCnUlAjByDw/xzGEK7znWrudFPMd3SAFWAGYNsAKogEQ7BaioYaIwoVSTjqMYxWRhTENYMKSty5hxuvs6kYV+P20jLV3v3sN7vsDTj0LwoIxITKPH6vedfWfrG3uHSQ52Ftu+uqQIkFYTRfqmitn4/YO+3fvb2zto5r4c1IG0BplZuDUYGwIkHpxgbahe5ohHybatFbLm967V+/q/xu927323t3shsuxY2J9FvU2tfvv3OjrHnOSvFChBSdQh9xOa+eJVyScTD8Q/E0XNunCcJZndkh8gTJpEwSY+jiZzsbhIfZ4Sx8KdIJCA+4PwCZgawXgfRRHUbywI+OOPjjC5gqUl4vl/Y01aODg3naNIlSW/6rZ+7t3Nr3rFtbZABERLKgaMViJE/GHnW192Pz17u28zdWvOYNubh6koCKEItaohbudmJ1c3vpuHzdWue9bkhfA8YKAB6Aa4awzgoQHHC5DeHEvIpcyJ3BpNrJ9H0ZRtVbCNU3apjs9hrtL+2Gr95I+YCWGZpgbyiMTNovs77U3zjcKz7XrwvO5bTePkfVkIIrelqVZexdc99nNb4TqcJ4d5IJ4Ay4dYR8TY2hlB8RhbB8LRdJaqmBzVmyshaS39dvV+wwzO2vDL3s7e33T2Q/CWiDLiy6TrtbGNV8u7udnVTzFrjpxTqUQtRLqVEcPxRPqm3R3MnhVdICFwuAOqCZdWPg2BpD4NwvlynYomRKiLaOEaG14svtWlV2j37975sbs93uW3IjicEGOZYh0uNb+Z3fL7NVr8Oa2vi2lsJCSIQlheUY9lfJubdmXD1A6x2HUJAvYTsVJCEfgmx1EUThMnBMpk0XEOqGQnEZoml9MMsrtMrsz22NYvWb337u6+7tyT4Lo1ZHLav2+dfX7Wu8TmjvPCSdQNh97sUXHIt53+sqbpBMgYMBcw3hKWCQAeoMUT4FbeC+kUmjOGoHQMYijDS8aFes+8F8JobEVrnBwItm1i+8otb2L5qrvbvb3shmi2JXotaD/FdVjEPtsR2Na1RzBj471TM6bsqwkgDOClJKg+iEk/WKZd7xl11jrw631PMs6yQIoAQMEvKQDPA9gc4KaA9ohh3JcAOpEF3GIGWGMUY7F7kZgI8kKgxBmJAzEgL8d2hkSKkgyeJHKOpVd61y9H2tv77tUEvVow0lZKFARWi30ltHEjbdzzWd7WqVOtW/YXmTy/lLYR7pEAHOwajCWlYwK1zTxV4z1lbs6td/u7u19x/w53uOXV4SAF4ALcTYAugk4UISlgfIJqC/hjB0hdhhDKFwDuDkHkN8TzAYQ6jGcHBRFUsIxeUh3KJgulKSxWvyPaVGkVmCW1iRrdtXsg4w3UISEuId8jMEM1RtNM60va9dq9t1sXkbu9+XTe/Jv3O/HN1IRAN5QFk0TNgsZNV2WF17X37O9rfu45+Ry+45v1PKf9OckKEJARRrEldxEgWX2e9EfM4qbXfFSznq2L+7Pd3uh7s6qTJAUdDHPUi1Q92VPHOkExFUF8BTQKGPQLqC5BuiGDBBIQwRhSCeDiDjFQcIyONIjSOsVo0qU4Hooqt6MkJViw2SJEitZrDDTSpi73fsj4tGokyauQ0jClUTSbuokbC9/WWtt8d22Hrd27vYxffhlU+HhKOoi5hlUTNeuwxd60p1u172NXeM4tut3be/IzdmRm6QR0VQgBwIofh2I5sXFEZRQGBDKRIE8YGlmwwieGQ4R2sMCiYLGM1GsMFheyurSrGN1GrRs20xu3t7yUj1AZaiM0HtSi3L29m/b2897evhPH7cXeo3CeVk3SBClKDHv18fG9utvXzhe3s8vagty8bysbd6bdIcwWAXRvxQhQGL/HIesnGcHSJgsxr46FSQ7RjnctdIF6NAVpWFUNhCEMaLljRMfGsZ2PdGzu67p79bv3JQWn+Y+Bi+bpGJjCCabnSAj8AhwA0wO4FKPIDxgdcGZB/gYkAwwLMOzIazAMQDGgPgIpUyGzERSTdViHHUZwoIdLFlAaCLaRhi0pg0l0j2kswS21vYS8MgJwE0D8YlqUQA0rB5JCNe19IpFGRquxTOze1bSVJntnfmZ91+u35jO+pw3hHwvQt1b9VDcOrBGN1KndpUbLF8+5dQ+Istpqt9369TqE79e6Oa4A5QMeBZBZAQCChEEC8gGpCBAjgL2Bgi8OE3GAXgMLTwxi0D9iPHNWlKISoRpQaMGEgiQ5BGnDAypB6OBnB/qh51KIpH1g72wlSb0YUEUJPCkAVgniQE0ItY0RClTC7MSl3K+MzWPy0aqe5rSNpfd667SymPirH2iz7rvoI+DYLTUVCR5CKSNdURd3b6XdvThd2TZXnbrtpfbv7tsfe5eebNzpBqlAzJhoIBWyofbJMLi00aQvya72dqoKauebO/vz2dX7k4uroY0fcK2Ej5j8T1PDrJUOwexBhVEwTo7DgXJQ/i8XcmaqNFKK3+6v7B15uXPd7m7ly5Qo2kCFB4xxuqqXg+n5GOPp9HMMm6QCIgEzhDAHDBvhXkQIAG0SAoYHZEyXmAcnAtwYgylIJgE4FOD3aSKY32OSEisZgguFLdRq2BUh1z3kebQ0CNHnrLWEcACgQsdglQ2smI4ENowI6KDKTjqr20iVhZcfTb922jjrzjcGEvq+z8tpWx796G8HKH8LQKK3WqXVLI+2uL7F40r1Jh3VddJ9bzsqpx9z1dhn78eALEAcAYYEcAxQJQBHYIHBEQYoRgMKOoMYEqA+wPMBew5hVDMcEgMQJkHUKkpHFhzBOhTEgRwiR3DsDrSiLWDOSBmVlHUpIEaYGC5glIqxhdfsIBNmwWYe+GAMvSspUhFSDIqKKNHq/VMF7FsdhIxqppdKkzbZ3buG7sdhsNuPzNG8PZaOgZ0R3WY1Zq0qaWLpGmb3F9Vbuu1lm17i0z7992wdfe53rv7pDyBYB5BGwSFAZA6yLYlojKxA2LyGpWLFemxqXpPaVL93s+0k7ti637bFuu7u7v30pHIJknpOpfVQydbD3dHcIHcJDcGUpRPzj+m6nlVDMKdSAF6B3AIcAgkPYToUQT0H40CUg1EgTwNoLwXwsx3CvKQ0q0pFGRV19u0gpkbDQ6399aRykl3TA46LWkn29nYaoiAqyKnYRFppaqaNEzm3t7PdnBuFt3A524z163JEYcxLhDz+mSgs1d3Zjfray51R3jeHVY3UJAXYBYQYI3AMibBKAWgWdI4KCF6D7KKUZUhNEOXm6UOkOkORWlRLimMDdU0ucBijuGKRyO0YasSJFjAqyOKY4I96RbStarBbyWCGvECWGAu5bJsybXrWW134jYY+zX27rvatrd+etjcGGbvfW/JuAnAeRKpwiUVZq/2jXYx6/iu21qnunt7GeL6vS3LrOzeZc6kuHrQqAiSZeqMT5ZGPwt05jZzWHWSLWE6FO7uqUN41H51CQVz8UIL2nRfnrwzuqRAK+5zpukYyGISZouS7egJadN6x06x8mAQpt03SUzPeHyE4SEKTzXeVvUqXGVHKHKm6QsvpuEhsdib4cukM5OeP0CHp8nDHVB04N1Ir6abu6Q1HjlNIKkpIXIUBX03dVQpuGTdCRZSbw8JRPTdjpJBMlh5OhMun55MtyDpFngePepRhzzcJC8JkxPkwr5AxRpls33ZY/d3YdzdXdNxkLEHd88lF3TQnTcJGYC9gpQ6hJjEDYCaAqQYJODfNCarJqoUbQVTDJQNVax+2qZaVQnrO7e63rd/d9t7sgoikOiJikdrFTy2n0+r+zurtuvRy6QGbBsEXQysGwxIS8VOZkI76nmZjcPA5yQHDAgsDAAY0HjopwHpBdBFgUwLQkEUh2XiDxpg1FQsRtK7MEiMRQX5hmj0UvBr5d8ipekYthWy00wwka2yMIMpAZ8buWEUhtE5Tu59a9ZRde+vudpVGa9lPM+w+V6vPlSWE8P4VJb1AQ81XLru677m7swd89V12KnulSvbeeGTqQH5ARqAXQGTXNgqAGhGYVIPcRyooFIaeE8VCZ6Q2J4YDTXX04aMLxVZHN1dr/bWJVfVdIzqT7fuQWYFHBrBUVZkGjFhYqdS7PR+/G7VU5bezqG29a6tf68a+yBUwWM2WZEfEV7KRie32fvrdYyDcIunDvjhzC1tTuQGKAQoDEgBsArRQEQQRaFGDLirE4TolwiOKAVSMihihdl+7WqihaTWFhuUVbG/elRrrErG9nesY2RSB5kMUhsuaKMsYF7ba67HxUqOav78fd2c7O9i273lSSj0qGIWlNoa1Xqibl/rPcwudb7nmbE5qcX0cxrJBQgJEAQEHYPQE1CsBOQASA9AR4wDFRox2FAJ4ZBCjsHAUQ4x21ljUiPbNx2R9KjIq7BrrSQkXpgUeUb6xJvSsdGDVCDA4Q+Ua6NqpWr6ud1bTN3bC888e/3bvkNm6eqYZt+53Gvm+JsEnDUJsV0C7DBdTE9hFe93WdOo/dg245u+69+T2oeq9AZoA7wHYBkBBDCIgB9Adowg5AkkBFCDKJIFOMTKpIwKn0RWNHlcUxIWb7ESPK5uqyyKYEfVaVUlSM6ztrNu9DlBGwpwrMiThAGjLKPtbbLGz3l3hk18Y19fNY7qnuMz2o5XqdyEOCtkwS1UQRJ3dmnustmp12Tnftwm69nCduub8qjnJBagtcRKLocUb3qHP8apyio1jznPlN5JQVnkOd0ryGQc6EjAVCCnn4GI1u+ZODeSjCHTdx6VIPU0y2ElwkT0B6pmR70dxk6aaWCvzy10mgWMfIEGRdvop5JC5NCZ6Sh800gO2A/5gCdg8hVgFdKKUdg0hhEeMZqOpOGERCNccRQm1r+rthKkaVJLZ3WdRXs2Z2vmte2ev70QYxGYnBJo0qLV19V77frWY9Fa3PCOW+K2nZ6m6eZOvlfPDiWCIIQ9lxoNxmh3Xlt/ctFOG4tqnP8IU5uDcDp08kBDQCUQZkJ0QC4IOAzAXwboGGDaLB2SlE0CfFFnCiKuBgkVM3ZhyQURE8RaokDqwa3yiYakaa+pbaYKPSs6xozgVoQSQxiJIpE1gdry9ukjrt6Ssz1PflbjXZvKh737VVWwnf2e8cw5xLBmIHMB+X0wi7fva+7Br1PJ2296L3vye37bg9vfU64DkgRACCwYhQJcjAgMXAvgmQVY4oqUkgOwMYRhgGPgzKkZf95gPIhzDelOEZxj/vOEbCRWlWb7mqS77YA2gjQcRIIFmgys6XtPb0iqlTSvqr3W9Y1rN29s5v7C9s5rZ5wAFhohpm5nEsHK7NUUW3q117Y6+OputtFT712nOevtYdOm7gHxARCKgAOgRskBegVsLsFGCRimLsSmwcbQMoEyFQGCRukWKy++IQL1KI6+OqwpLkhXo9aPJwzozX0djNyOraV9YwBQgKqeFSl0TBwTliQu3xtJZHXRtM57+eLKvVVqbu+prruYu+ytZ7Nt3w2Q5CSIQmvF0XSEjNWUPdjUVmtL3X2cKth7G3u77h9+7vtbfvG94AYgELAnoMyXgs7JLRpweSkRRoIRcQSknLDgckYTGjgv1k3ZEcuqGgZDdrkhZ2Eu3rG6s5surYvsLqtsNsEuFCIYlJHl0eOdquz2Y3dsdL7yvfVbzXb9M3479nVX7ysnmXIkBKBgHMsaiS30X6v791DdZ6rxbzr05e8ncfTu6cPn2ltVsgoQB3QUgFDBJYgO8CwBHzdYSE5w4QhCGMRYxmo7Buk4dbj6VmDxl+pOk0j926UmjdUkRmDF7u7u6xbQwhihGxOG+CAFovu2X32taNVNWktjG7Z7T/v2mVrHu9zTl1TjCjYFeGQPaSicyawjcd9vte4a1m03t+899+WtZ+5VWdZOvAaAQiAx4SgNYnjQI4XAN2QBiQF7DxjDsCRhiqxCg8jgd89wWDIwXm5wYD1rBH+3bQ79IuR2Wdmx9Yvs6nAA+KgtRW0Tk6Xxdudoio1f02ticPbLmXL6x81vHLzzfS3Ps6rANaFYJBRFELVKm7r2raY9F0GVuXl/bZ7rOd8PR1XqQPwCDQT0GOCpIA4AkwLkF4G0s4wMHBwMogx3SE8cyNewdczYv7mFa/tqd/dYnelTeJ4LQUIWA2ReJYXzZhjs4uurZY22Gju9nG5wedRkHwIqDXE0WIE5CVI1LPut1i2X7tncXzrG8Oqm6QsAtKJNXhjJ/urO6boyiK41Om50jwsc86QbYScDb8sZTg8hzC/IBoyx0TB8N4inCsuL2uvtdXnMFbDKubW3vSbO9tf39v794u0R4JqoTJYb56z5Dl6le813x07mzeOub1ut58yRqWG8E0MF7UjvClqq9h7gc5O28O3t1IJaKUCLAtgy1YfQ6gDGhBgtRHHA6WrIYq2oCLDIKC66PWFZujJBssL/fI6S9tGyRyj91WkZ9/Z7IYTwZA2oHmheNI6mytEx70vu1ZPt+b8u8au9bZ314vaRN3F3hI2sN0WY9EqE8lLmN35bW6wkzXV3Zrl9y3TuvjvC9bi6EgGQA/AYwphmZBIhDAQKDrBmA3wSEt64bgagyirI4ph2f9NmmOyb0RWd+sMNd6Xqr7V3r7vWr+3fCPCDVj81gbmQ0Kwsi822aNjUesMN3UPVfG37GvDfee8bydQ9QkFaJMuEgv0iEosFA1Rvm1ts/VLelXLpu/F3ym3ThODpBUBL3q7P45n58Ok8mUKYrz1K641HpnnSNgjz1CAx55Rifuf06fKnne85jh1R1CVqJpq8MkYrpoViaFSJQnyCYwj0+II/M+Txa6Tgyk83OdksLTznZ4VIlBpLnx8m4ruQuPLYHbpUo6aE02ShaZzdOkJ8DZA5RiEqIMYQVYI0NIVY5jwTqD8M5gOg7EcjLBRm+/MsijKlWK2FQ6m++99pSLapW1732vvuSIWRuU2yyWsNMomL+taiXZ22LOdZ27x69uW5uwfdLchJQZEArUXeqV71nO9Fe7d6p05u72NZunV38zFrpEwpEHUJjagfIjGvnqqw/U6OqOntulBOn+Oysl0J51c9lTdIcxOI0gt8KJikKJA9DlIUSF03085qRXkVA1cxjnhhzkoCvSBA5767qkCDAHaCkCSiIFQEAskCp0xSmwiTcUBgL5G1cwZYVtMtJTjSgwzvWawrtHtpJsJGFrTCz3vYB4DBFczLjhQpRxtm1VrqdamzWX6rb68ar3Ovvhs93VtQtbEVJNPmZ9kveiaqKLV92/c7yt+Qfv2sns4evVTqqW59WuHAHwCAyACtiMHIIQA+4MOOIpRlUUuRiPQchukHMwI4yKmlaVIMiQi9hhjCLqpVu3zDW9Z7X3ZCRPDR0bXEwMBhZczPGd1hfEW7tVeRU5vh8+91U3s8nUkCAdIMrwF0nGyhm27t6nftvueU66ecvnkG3SAzAdgBfw3ASIXyKB52hxEuO4N8hmiVYKUdi5WL4niiq02a5e81YaSJLN2WC+7tkdV22vd/frW7vCYEUK9KTcUCD9vQq9+2wxG9Xu3W77PLjH38i25cVlTdwRZUOZNX6An1uYxXqLLLtrdzMnbp5U9nTm9kmDSfSA9Bxk7D+H5umnkmxN8ket1ThTpFYnqiNcEyZQ5zoObyGN1IfJoUmlAr6Z3dIOkBjgboLcC2AbQN8UocwqxtIgdA0kYQpACyXEq+2BDskVXarTgZFTesa1S9sdH799jWfu79nYuhIDQXheD4jIIupK0va1ns5bbVbeV7ZtbjefPpznqbpDYFlY2qlQ2MmrXQmt3fv42v7x2fbwp167zmpDqA4oFhC2DRGgN0ExHcJcD9DbEabl4okqsaAjurpSgUknZvWh5SWxeG66xhUbMHDHa9tMGzTF3f2TwHdKBLH5ojN2EqwuVVt7esT219WvX35N/uHr3D1N8HuyTguxeLNRMpGVSM0X79rLZnWa9bDXeluTh4zgthIOcDChzFoLcG2HCQwYwJSOg2BwkbUYmRCrBTKkQz2T2Oja45pRoVsrCLrHaXvtEe0fMLvd7VtWz2OLIR4XMD0Wo1AxI0SFJrstm2K1n3nyvcWq97Wem6Z+fYQbr1B3z6MxrzXTR6xrYtXPbjvq/ru6e1fhGovOr9d9LYHLuGSqBjXiLHMYwPabhgBurC0TLyEIInCJJFpWFI0JEbC7DJRR9ddHqxpVW72GErC6S6939vb9jqmCpGsbbUhX2rR3l5jNNM/c7W54Q958jnunrYfc+twO4CAFg3eQFFlAxYaj99Xi9up3XdS3Z1Vffh093qQTkCphAwWYfiYwNMMULgUJMJ5E1K0oHEjI+oVJNvL6RpVd2rxjfD32L337kuJUno8ukROaXfe/a97k6w52n5O/hTdJSREhLqPMka+5G/U8up5Ry6GN76kHGAMIFAOAkBDDS0Sg8KwRdQRkQyihBNClAXygI02L2EbJeX4Xq+jYHUkalRs+9sirOwUdu2ln1XdtcVwlgmrYM14Wx2vH6ub39tq8hjox+3822fuHO1O26udTd4hdJTEl2Z1rPLfXvUm+tRRpunetnW330c03FbkgtRFiIApgN8ZQwwR4EUCtC3DBEUYWRCOIQYy/kNEk9rXPu4e9xnJ600z9VtbPWt3d+8ShqNgkzRkmjeyy0TWt8dZ3fnwCSKp030tqRCIJACnRWwFJdrsIn913degQlBbCGTyEg2CcnTxUEwSEX0oUQh0L8z1mdy2qOnSxD4O71rpD5NOHJKaQG9HI1J4vaLiRwtccy/qRMkc2JyK1VDGUF12Vy8opLZtpfm6TWs6XdY273d33rd6DVSnjQ0qk8IdFs7U1c3fbm75eHV73T2cJKmqRECZ6p6hnt5Fbera1x1j1r5ARYAMsDeAesDUpwOSGCC+BKxjFRFSL5IHYSZFHgdxmHUVAP9Kktg4C9DjOFhwqWAwDRRKN9X2g6VfI5glYRkcjpTAwY7HCyJRcHwXHkIxSo8LX1Dbvr3t2qyeU0vff3o/bpumxPcyENjmbOHHQgMqjSLSFUzDYw9bPYuzV6bhe78+MlPZuqbqp3qbuEvCFgQiANwY0IT8C9AxIMeKgCvg8gYZIHUG6AvwG7A8gTJID5HYpDuRUgieySBEkcehHpFiQaFSQaCjxGtFFHw4UgzMCJaHdhLtpGicYCCDfplIUCKlXWKkvSIiiwYJMWIrvcZ9Y0ywqy/tYzfaq97EGcZtf7POFErHIZU6E0IapWpRsKntal1W1Rdu5Xtu7ZX+e+689/a7Pt15vdIE0CgCnA04IwDkFIKZGNpCHUUAymCxYWtEeIho0bNI71pmAyasOMMGGmfrSRJqxXq6Rli9a2QaZFLUY3k1ctg+KJEzt3372pvrJump939hTdRz3U8qEjAlGbRcwGUZ1ClCm73Z37nmU3nv5vt+N4+vsJ13SAM20EoBYwLuFBEeGOHOQgfAc4qAwyiRxCBKzRVqWguGVi/XZNl1lzaSK2i+iclRq0vtYk1X1iXWFbDDViHLRcLB2MCYJMh4sIbCtdS0kp/3tPvJuv3k61/3v3K2d56978rMdw0ysbRICANkQuNPSKmWNtdrc73L/G8zxW1CF+N/KnlePjXdCQGJQANsIMZwoQyh2AY8IEQRBDIErDaDdFURA5UqQjCeaFGR2SiULKBtYTjWDgpdLSTDgRKvtaktWbMdLaMpbPRNA0h00lkRSLI6k6Kg0Ll12MSeLN+9937uBf9u/kM9svnWerz74LukDRGxK8saQsh8X773d2mZ3vyvu/M7XrMm6eX3TqcJunsJBLwBMA2AQEWxCOgpYAoR4BSQcY3DKGEHAAEQCEAfIdgjAv1aM2XdpsSB2YLyKUGiiNIyCLKLTJwr5HY1YcdKrS6lXaWKr0TwbwIcIZQyQygKmzhUxqtGOo0KiKqVOxbTLGR23Imdav1dfc919qP33VSCoEMJgIsPlxuD4IVpIvtsNEUosKl13HV6+e/bu9nGPueTv17+SBEDUJIQQRoHiQwkIai4owkwVIYYXYfg3x6Ia+2wPIqSMNBFSDyPNsM3e3x3KTCwpbe3e31mX7tu+bEIKUxJptqMt7CTVarUaPFrCPWt1hidTdNhfLXKdySGLJYuw9reyaPYXe0pOWWqXumWSnuujs4HOSAiYYwPgC4AARPhpgoYTgUofxRBAjU2FQwGSkEukI4jwYNfEnSqhFiqvTBW1jLCTVSsL9Z1aRKM4quRR3KLBwwl6ThcJgJaQlkUY6i+xqM4faOKzbxlWRofftqkk9fO/vqidffutI/rFxv784nR+TyUjeaJTXXMpN7XSfathZOp4w14X4ffXh0cfjrtrv3ftP9cFCAIiBzQKsC2CkA4oCyCoB1hPx+DHBwBZBPQmRiB8dWFAOoaRVEVlWbaQygHCltY0Ku0lnECKjOGGEqVjka+lI5gla93YBZgbhsXoiKJ8X1ZfpGYZSl/GX3ZeqYnV1q6Pcukn33968c3O7Z4zuv8IBmBjDqQSbEbQ/GrCq1m2qa5vkeqYZnkMrWq+9r14+/t1dTv5V27JA/lYB0gTcOUMIZyAEBAt4TYRROFWcIxUDyIQOYdxFl4YAiV7tpIKlojrCPpwUVe3WWrGYw7XaWTtIs7G9qwbIK+GASyETSWeUlFK0iYvWEjKNhrVZrk61i2b33dubymd9+rby/GdQOAFSA0SI1IFpl0qu9Zy2Wra27YXpumtvb+6d3fjPZurJAlgT8JWJUbdIgbQewfxcNBp13iANUhoPDJRWF9r3SsnKzDbtci7rWb0qTqmt7C81nvWblEJSlQr/GCGq00757e7dXerat2rdOt3vqcG7kgAnBso1OfJZow9F9ncL+5uWtzPa2/i19fIHWyC+AVwHqqE4lCUDkT8DXJZFUtNJUm05gZCEqy9XXaswdO+rYYU6x9a1r23t+9kKAJGJ0SqBOwhpxfcYTzsZn30c3mrYUVKkH4CZB8ISg/u5iqL26+1O/A5z2cwO4fJIwHZCxG8O6YjdRRARC2/omD9PfVxXObnbdHVyMwplBlDNjNQojPMxuGeEhYPdBVCu+u9723SiZGBOLaXQmfUbfoxQ73zzHLX74D3ssFpMPpw9SuNVOvCRFFAuRMwWRsJPP4fdz8MybqyS5Aj0zu6pDUYv56QfxOkFOnQiQLFCDug47zukuP0/hNM6Rnh/PCQgw1X4nfj4zTTdPKxvJFt5Xd8kaUe7oZUhCjwn1ChQGJjXr1TvBbkruj04SUHk3dNzpEYIo/uPxTmdU51fMyMXPqjvMg3UkL4LXST1ICAwQiAvoAJg1xzB/AoSQcgP+A9qUQVFAzEWCWjqYMA+hFKGVatKjLgmwMXtlEZhFK9VF+zI5gYDyb+8vtci6zcgb4FVCMhpXY4CUe4ZiLm++ysvebNTp+fEhFne7fdjessr18bde1IUIGsGQYNUFwuQgOhOp3j7SbfR23jptK57d5Nzd3e+Hg3twkDJAG5BBwEQgFbEREpE5gDIACGIYOlLAOQHaEIBhTVIE1DkDhNkmq+UglQMONBglDh4jRkHV9o2AxxEtCLSqkiQvWFLjxqvZAiQPMCYgS8t3PcB3FFjUewrNkj4LsLunTrSEPYxYtnbbir3ss/Y7V5d91uOA3Q0x1MqPwmRxh919XRqo/Wdbh9aat1M5f1tzFQu/VPhB+74bAIAC3gG1A7hqRwKICSggsVIoBHjiWqxDimFONIfOsFQSB44itrGDgehTCJSlARIzLpaaVsQI6w4a462kVztq93RKkgLgZSxSESJwjEaFlfvZtfcql2b7TcLYXZxEyz97m2bud/LbfIXDcNMTKi0iMdmY3vhe7f37cXWt1nbdt33zhO82cZ43kg6QB1gdAAwAG8CzCdgu4H3EyE5EIVjAjEKvx0HJgd0LIiUr2opbMCkXsL21tmypXrWr7f1qH3d1u+QwXQERI6RkvIZI5EU1mbC7X7E2tb36vsPlzf3lOpEwHUJgSpMsbTU36q/Xv7m/fl03fvabxbApwkBRAB5AkAgRHloVwEuBbBPpRwRFzJgKGieMa6sQZQeyxtdJ0dK19YSzaZ+9jZtbNlvbncQnxq8bupNA+LsrxnqJ1swrbOsbv14j3UngT9dMLPK7JuoY1Ot+X8vDqm9bfIhAD2NwrwpSWMdmQYRqMyNR2BAmAz2sGQuxKzPdZUpNudtXvg3bO6c3si0B5w/mXQx0uV3uN7m+97oneVk8KjpKQR8IghP48r1HF9N37+3OinlSB+AN+CtgmCHnAyg3y1kci6vi4u2J44HRFi72Z0j5qsZ99rby9vsMaxc9vdv3PdCdkdWpeiUb0S8W83bqynnt/hN5zD5nidVI+F6TyCgwyH1/dpbd78KdfDnCq6QKGABwNsFaTjiBNAlIwqhFkjCPEsUQIXd1fV7N699U3drY7fYns7b253II0G6DTFkuLGhAMsGymLLdRbd7W7D0K3Co6Qwg21QkSUoXJy7JddWVdW06QC2kAYwgwCphXg8QrlzYWSMIgu6RIoVtNE2Jo/VOq2murVbrTW601u79W7mSDSNCWcE40N2Y3mqo/cq517W3V+6m6u6nyD+jsPTFi4VoIvevOp5OHxbH58g3BvJB+DnYZPn87M3ejnJRRKB9CbpH8rG4SQAs1Jj86UuhXdN08k+8gm7oOknqnVM9IcgW2g8GJajURjHVaFUnRoT+32WsRvvWbYY+9pX7vfrPYvexdfWvf25Ll2Ek/EydCdX78W4en/W3fdbfc4Tqvvr7Bt/hOElCbnovrn5wj89FN7cJ0tiU3t0tyQHlAlwS0GFC7NAcgO4JusCBFEmqriyPJeL7A6KGku/USow1Kyt2eVqRXe/WGr+3PZ7YNwTIviCHDqzci2UF33D0xu+/eunls1rdHVbcG8qQKmRQh4li3sC4TYl+5k4bT/vjWN5fsqwfhzkgsABOhASUUBBihBcikUAmARkvRXAolA4Po1zceCb43usnBva9rNve7Hded77z32tk0E8OKRMlpgLbCUtjOl6uvlMWc1dt340c43R0+Q/C/FtMovScaKVW03vxuDOHW63s8KkDrJA4eIcEXBrWMIWggSMMwfiA+qsvGIhsEQuf7t9t2xd1m+7qe7PZ1JWNpNElvJQ3NMmqnFus7mxKsQZt0iALZAIJX0Java6GltW910VakB4QG+C5A5gD3hzAPKDAk8eQYEPQbYlzBovSCfKLlTQxpDBsjkdKjpHfI5gR27vpWrvsMI1u3ILkDZBUDAFelGEgMMEdSjX1++79sbq3WvvjPWWoT3PtffuatdOHDUC9J43HBNNjMzZHK2tuF/I/Gbtbd9/qd2u6dTud+3PkYgB3D0TiwRBDIZMIQWYfwszYvJyNCXk9XZwvRDbvcV2j+6s2/i/a+/fe7f2eyHEDcjAiiq5Yw0q3b2/HLvrx8Tp+a3YISdIKQMIcdPlvUaiYe/Xxb3frvR1CntxkDLAL8GsKoKcjkEBVQRQXzSkpRNTg2XQjokL2DaJwjthZ9ZVsb91rWLa1dpjb1rda3fshGByi+j1kyOCdr36vS9/V93X9fc253c67qrff2sdN1e/UgM8DkEkSnoj5ER1HH7933tvqP2vWz3VsPlePfClufPkiQAGUN8WwU8PRKNRpCCF5GiRbRrEom6aKRsWwvc3sMNWvaT2zsfc17YnunNyaBbwsVGahLGjhTv3wvWEXXuB1Ccc8Z03CeeEisR4nj9PiYlpfb++e0yp+7RUqdFR0gRAB+AMGAwg1FpLLwJmwIAUweycaDEKEbgeQN82a0hquvVm1qWd7DCq/kffY6rfu461tyDPC2FWHA80RIFXwX9u2WLN2kSLszz7fdV1u3i2H33JGJ0LQG7FEZaWzNn7G90vvd9ra1vct8TuvkgLgDKhuB1GQqB6DLDhXHYMI2ZLmgty20KVqKNSa61rJfzcvaav2kR9jtEVvUjTNza2e3YcIXJDEJYfkh9Ja5x73q9vd9bd+qvdX3unu749ylutfUZ06Q0igVDppsa9rdS/H9itq5v3Zwjd7a27v1O24VmVOEjwdkX96ExND9dPXynQUTzHnMJYMMHQ6c+5t0uNjdUnW5ICJANIDxDiArIxCGBdgslYbQih1FKkGZ65IIS6weiKUCjesJDcwYVajXZYu71g4Y5wk3WGr2bOsXfB9kInMDsrUkRR7NUSTGvW710jK6LZ7bOT2Dt+a7V96Le/vxunbIOVQQRqGFGfG1D4lqg19/Lv61e7U6223u9Tf61/1/zwpuHfIBmxBgNmELDmEyE3EYpJ4JGC2CBNh3ESkQBwDDYXQoyiRS9+rlFXZHGZYcdYR1fzV/ZSXYZ3WLau9v3uhyB3A1RSD6iCqLSNasiKrXZa1Izaq7346N3HWrY6+3k9+sZGu7J5BbXERoiRfG/VhoT4lypiO3dtXq+bfr1uupfGftxbv3vqHhIGQBAIT0EbAW8lhNAAjiOIwL6PQ4oXwELx15xxmSUiaX1lo4I7DJHKJvTS66wjWwucEfUqzWFbTW3fSNBZA7SEOYK9oyjyr0ZMYqer3i/aajj51bDMOyxeV42189tdm/G7pze0JwNhkPQhLHQZCDZuhNM7rZjW9hE52N7t917rs9bber+97szFtYE/BmgEIgwYgT2BNiIGQCYCEB3htmoqAtFQKW8OsRAcgqqRNdoZrHrSiUR3ML0aO+kfSGF2YFJdlXpwk1n3vCuAAuGCIJk0UMUqKGLEbke2UukVMI3+u5nse2F9m03mbsI7fqqXy7nXHIOUUoRW0TzSLBDpGz2b0i9phSzH5O+zNnbmu3Ve3Pfk4ZrsyecDGAg4OkOpSKUPgEFBZg9gK4lGkQY0KCGHMbBuvGhIPQ5m6o3RqvowjvrCQi/bSWbWjRtX0jH379+3bAS0EyRCFpGpEOpOCjqtpqoJbSYq1i0V3vg5Sxebrpx9/NqGbncdZDBFBzqDiJouOqBKlewuvCleNOYpnd3LnC2d90c73X6c93hJEAdwDDhpME8rC4BmALKO5wkXV4hLywDfiLXtQyk3V1N6zixu7ZX29hf373/bne3vsMQNy1K59WIcUZcvu27N5HV76re6DdVZzUFuNuW5OE65kCuhXjUV7hcOpHZ2631fWMW6HedZCIM3BbRznAMwBiBTgP6B1gjAD/D0nI6pUKFckE8aDUYTg2N0iNIMyNdcZygM5QSlGy9IyxbC+pGiLaTb8d3tbu7ugTchpBlCuIQgizc1CxWv37d3uYzH6zbN7f2E8jnz74HLvUh2aDLOByaJ5k/vxTl5XvcjU7d6vL2s9LaWvkAHIEEgF4CzAVcpAUkJ2IwVIT0dwvTZERBGBtjqJ5IRhzHMZXvnhePI6lHWoLGjBi9ZSnDO60rSe2NbSfeBqwKUFgYiXRCWF8ckgyMK7zVaR7Gs3bK12o2GO732Yzrbqdu2eunm93BwBJSg9JqQmi8qOFLGemGsZu4+zm2mdbz3U8vYTz3Om6fIKoDlimHcjB/HNWI20lGy9KTUtXFKXq7IT2dz32Flr9IcOtfv3Wke9jdh7tu5DcIIvFsbGWEBx9y89XmJGb++nLcv59X+Y25+140tyRcrVjYiRMxInfWunD0quPv4c1vr2p7jnLz1i2pAQcE2A6dAtguiHBvg/wqhShjqyMRSa8OdKQnjoPQyDq6KrrGOYLFdpdY7EV7YatHrSPag3vZ2+GIRhnMQa2DgbFJlIONMtXpF1lzDDK876+/av6cw+V99aU6kG4NwnXiScjFsjWao/d7Zta+Ms3s8+v7/nspw9zeU8kKoFoBhgLWiDfGsPwD8kIHeWsgv+h0DKLoolRHZFMSMWMcinAjyjg8WrZYEcbtDnptyO0vyOwUWmFd+/d3dhVjMKCLCfRg0cXci0k2C9NdJt1v2zW+v33iq/ftzN52evWPkoEoJoP1Mn0Cu0k1fap2++1ce/3q+/Z65fPvz3k7+zyQDdAeoEABzAqnEuDBBrCGCXgl4aAiyLQ0BviFGMRwwoyEURktlGraYWCLa2yjpR3LgOvV/d6tiaVhLes3wXQaRHiALooQq8ZSDquqztJWWVbO7bU4+oWqbukTm2Mvuf7ye5s6kI4TYpRKMviT0FmowKWJ2qtdi7vV3ep1rDe5sG1PjOPw5fIGkHOWBmWhxAaVj1tQ+SUo1CGMDyepwkV49OfdlNukZBwIlz9dQoggPqK+PjGb3xO6yDeSBoMRyp1OHdLu9ZOE3SNgmQe0JKiLb1hcnV9DDYIz5qv1VWc72Pv33PKW2tyVC6aYg++99tu++4+/hy763UnKEXMfblF/Tm/GvpUpvJDoCz6oPmSArMa59O7w8MjPMkfY9QqGSPV4NuqQaZSRko1QNKLICclkB7KGyYnp+Mons+uza+t7d77v6c77v7Lj4ypDiCo53x7vj1tZ6br446pbUnlj8jSjH18pbi2FfG89HcJBpjqFMoQJ0x7vzKdkMMcybqlxXMaTQ+Sc962qkKAVAego08KUGjzJM/wm6oTzJGRAMlDvCn90jyeq7nJskVgQ2MYSgDzi8CcA9xkEQEuC3D4kFGiCcirJAdAyKR2DEHUvjrBH+iNnem5I04X0jjyqtVzgZlbSVnpWkjP3ScDpJgexniJ83NGkqpnV+lL2i9mrVr56js1S22fefWH93tm62vtRbpGAVhdWKCjAvXtWvdb1aq1V/WNqbrmwt2/s7ZW7fz53em8Azw7los4pTnjFAffPPCcGz8sLTGM3Spx+szukEgCSERF1IkVKhSS3H7zuQo0FbGkK2Huvl/MkDQD0ZxmfP06jvJfX1DwnkXHVSWBULAkxNKKggmIlwcR8XS20RHHfNIpuwOPad9Z3CPPdY7Gu9zVt63tyYZgH/ojN/tVGLesetv36OtbdHxOrlospyd9tPWsPpu1Py9+lO28r0dZIOEEpBlVysNcPuAdQQ5YIU1Rqywiq7DGXQjqXQ1Fvt7O8oe2vu7PWpsM37+z377s+EvSB3LLqhBx6l/r7XVzuJ3U7nRVyXBzjfpnGY5X7xt82JxcdwnorXSB0ANiD+EcLoSwvCfCpFAB9TYVQbiQUrAngoKix5iFysMK+6jGnstNWjY1Z11d399pOjSWktj3utAroSwdRyJSNQkRcZbYY1fV0sdvqr1t0Wm6+er8LOs+R8fk3egrAvQ/JCtqibvKOGjL9vVb6zr+1tr90cbzO7CnVd3dOHxGOK4uMICAjNd5ALqottQg2MOy5evc93J7m/b9lOpCSIEVBjGMXzhGcCpCRa+rfNBCb3zoqVNzcJDbEvDQGJGK5Qpc1My11MwQmvtmbrni78dpzch+g0u0xTllevE5qRkVlbJ/j5RPKkB0wF/ABoFAUCXHEF3BJxHBxMspWRdpkURHYJqpEv9touSWbTtXaRhWuusYYtrsMLH9Xd21PeH4eR3IyFDxgNlaTvj9mxuVfxuob7bv7lzuOevmXO4TqROBug2QiSeMTYvYa8Z382566m89Oi7u3u+Tyq+enRnjp5Im2hEeDhEGGKFanUIwb4zjIL40DIQyw03dIYvpX+0d9pvdrsOnutbrOt7u7v3eJdBolAzTUSZof8VSpnWmd9zdu7PNnR3i2qm45c6QvMFgUxAXFtFN5avd3blsH3bbpwW4PcJMBxpBEEZUKEdw02CGFgMZB01NxPDobLl5GSpH57xpYbrNtIkR/Z32mmbv7O/slIgGRtZeXFrG60zHvthe81lTpzV3fhu4th6upIVJYWooktnbRL23rO467fRzCO73W8p5kgYUA3gDEAU4SgkgrwlgMSDsBzHC4WdCmJyRUbtG6jRkZaVML9fCQwstWcK2UjVpRmY3Sks937S+2ketDEDzDbE8WIWg/CFWE5Firo7216ubVPfmfO1l5d3Wv+tY7sWc74P30bAaEZSLHF1Y5pEe0x2t+74zRZ8qm7rfmxy89r1kGcWutuvAJeAbMCIQdIQkUwHPJAJACjAk4FUGELFIKoRpcKpGKodgYAJQRThlJrAjxUiKZHcjjIGKUUqVlmyiUTCxVLFZSy0pHGgwYYaVsjKCYhcNGxaYDgblJYcbuFyrpOkYMEjN1v1UjacxrJsxmurr3vYul/mstbmPqhMhLA1CxjRwRi8YFxfU2V8a7TKtpePr0uyxm3aPXPb3b7OfZ3d3PIcC5ARGF8B6AJeNAScLUEOEwMTApBEkMpWMpQUMDAsqJrBpErL2KNulWK0qXV2x1aMEiNYwyw0x97MgiQYROGk2aD2TWbUxYVRY7S9Ztzrv97H39u9342vW7txqLot1IiCkIJSRrjeXL7fZX7Pvcq8W4/Kf997G7g5vcu6jXr1IIAE2D+GWRyOUqZji8X28zURjrnlu3vtm93bvOvfpvfbdyJYfyXbOrrYPKuOW0VMkWah0sQKTmIM5gM86QagCKQoYvgFZCNh+BKAGGDGSg+RHirWBiYsA7oMoRQewTQOgUYzNKrHXRoEaYLm9iPJBvtpTARJRHlKPXVqijZSOEaRKYaYLBjAsxeJMjIxuNhTtRNjZHZOuyORusSpF2rrF+0a7l4rZuea1bGsd9XBe8zd6mwiYLuqFonmhBRiFvkJG1pdsTdY9Ira1fZ7113+FMXrdLxatqcd+xnde4BdgH2DlBISSDheDMAigXhRNg5THSihFACmqFgcYjwggw2ktpYModTx5Hnhwm6owV/WEoqhnJDSUVS66ppgkEhpizBWJcCvZtMmQhlSmNpL96uO+2jVrGvk3aX9hjpLvbnmMNM3FjO5+Mqaz68PQGzeg9oBPo7tQ1vy9I1a0wkX9TylfZZ7WZcVrK9xtmvmPu8r3gUoERAnAxEcLYmnATwLsjtCrGbinEWlHgekojCaOwwuYtVBq3D1qXUte2b+rnFo1lz2+l1phq7oMEdQylKpBZgbKaL2ujV6wj1XbDPz17h0f36dwv7Z1vrKzxDVMLQlqdQOKS4q1+0w9lq0eMr+vnybXv2U99ROr8KyQSgBH4LcFSC8ByA/QyAyAeAMwJgvIVh+DAHkIGOZSXEcyKo4OEeWjDkHhWUVfSDQF+MiuYqjgZkqvrFSSZHau1W6kGAAGIUQQ4YC8chvJpuMz936rYOLY6qkl3nhqNel3zZVMvmjtra93s2bnfdisDfEoWlioiCywlKMbvvYZS6z2MVblera2Ot2xedzMV6nsXzvZ58oISAb0VCNKCcg6AC1BbmCgDthOVg71EL8IS00bWL4iRlGbjvw5WhoFSUmR6LxmZ+rkb6sam0r3VaXdYX1jrASEtQDYUSYFUTvEkDCuxNYcO92pVMs9jpbVML0j1q5w3uup06d7PM+cXR6ZxcirjkQu8c1ms9xelnu2wiX7PVxYZU41a8HTqewnk4Rubq9cK0OVOhxCm6jPFPjdOg3UhXD2mPObqdOkZKT3H0gbgSnOBKEBinUVD1Tm8kCFJE3Tc850jIap1IlCqSCeJAnRBjiS1OJB1GEnkcnPLTTWGYl5wkZSq7RNL+2WN1hpm+ze3t/ft7eyIQtaHgllrNn5qF2bZv47477e1t+FQm7O7KdCRMx5nbNmMJvU3tx9HL9v3GeHdQKbpWA2QGFBLRCihHMQZONAxhELsIk4oFY6LpB5Li0jomvuo4Y0k6xluNsJL3Vet3ftrdkFQEyFQN5KYFzEjBu0ona92+LG7vcdVvs6hrb3HdSEmI8K8W12Wu0yXlr54p3e5m6vwO7+nTnt4U4SB9AkgC+js0oBvg9A3QR4OMNhYwYNKBCDjHRpNtRHF6sL+kXVpGGdWe71XqVLNWl9X9teRMFMUi5fmonRCLEqO4a/mq/equoop3v33HPd+Gd792d6tdkJFoVhGaM+wH4oJFbW+8cxvixufZ5fv7VfNW5l3PXrckFuBawwzgEgMwRkeQthbRGAlWGi8ci8XzdWko0Y3dbtWYNJFV9q41uzZ+/W9+yG8I2qoIrESYe1ew7sfq8GUVw9R9U3l7W3D3jdTo7dJgLEtiRKIQ3kG6+Ox++913g74tdtwqM8O4HeSC1BJAhYGHEahEyMo3FwJOIkZyLpb044juUliVARWLVK+lIpgsWK2O1uqWmuulS6sWNbt39Z2ScmjsG4N3Y1eI5qjTanS6Ni9+5l32dZu7zvdOq+Kd93TeTp0qLxiBuCz2RX2kpbdZXxS0p18Kc7I+7vd13xuGerv7E7hIjgHGEyBtAlSkK4EvC7BihSlEQasdxEDKC+EeyMI0YzZjFNtPVpQvVazVaww5uxXYSCpYYaWXdq9tJdz2weZ4YEvNRPKRkSI1NMKlRgqzVe3jq78rVlV6tn3jepPlXk7r7JSCv4TlfXD9ZwqauDLDBsx7R3tfPnhaTwh9v6tpr1mOnk6kCaAasN0T4jxhThKiKNiQUiREukJpNJq6MhKR0217+nGF6Npq0mNY3rH1tq92/d7ch4F4iC2JNTAYCW/SFvzbu4brmJ42v919/fS2s9N13U3CQVIkVY2C2hcbL5bT53ma6q7Ppze+35nvwWwo5yRDCPJT4r4vqktcpQvuMUX2/qCt8Pccvw+1W98fZzvrfbdyPoVEPWU7PUFuTh6KkDqlsDl0k6B/Tc/4O8CrCcDp0g9ipFqnVh9Qfm+cKnjcJUWRknvpoSAN8CDwFoAD8JsRojR+FoUAO0BtRPhyPEUG2D0DEFQMghR4DGIuCM4qrHYpMjulaSKmjdIyXsEgkJfrTWstasaMOju1QOoCqChDgLTUnYpsZCKhSdpIsVo9aYWbzXEeLsWuze0+9vcZZ2dN316Z8cywjQGqGEEVUoiDC8J5Og17aSI2aXZSX16Z+sx1fb+bW17RP8Mb3779OrQRgBFoAeSsL8IQG4E1BhBDgmBPBhmUggBfEWEfOHmxwMwpjZqyGkGUpaR2GtX6xXu9KUeltLrDDSs40jsMNbZsEIDisSQ5i0LxGaOLMJ71TF+7Vseob9YtmNfMunTZX+/XRhVouzkakjAK0NKguL2VQk7Iag2nfXZnsGNbr2zl1CbtW3vvvyvDN9+pEcD+Alo6hFBuCvGUDXDOKIpEIY3DtowDKT7KCnRhwivKFqkZqk+pVV6l21V9dZs7Ztbs741g4x3XINjg0RlZcQta6NzRqi699rs9j3r97mbmz4XOFraOakgE8IHWYi0PxxYZatftddffue/fZ+1C53k7nFvSrCbuAfkGVK0QHJMAXsC0kwDdgPMCzDmaEcYC8LdOG44RYhwdOlJLfVk9KOxsO6VoRPSszsokfbMGEmuYvdaYmxoFKEMOKELCJgUi9KL66/2bVsPaaV0vud3ZX7Eba+1PF2vm5tHNRkHCA6aQxHOhwD8aq1ajfc7hsLtjNtzd79+L+sb2/V+4HOVICrAfQBCQdQhR5DICbArqUL0RwShIRzYjKgeYm0gdRREaltZapYIo4DrKLBHHrlFYRWFzAd9GZYrGbfrVkdrsbutBmgj4PIWTYuEuPyL2SakzZvarEbDW+oOtnpbhFHF1xyGr/brah6zZwdXpEKYNwzILIejNXC2Gvc8uFMs2/5PL6vO5q/tO977333SAaIJQA+QzAFTMSKE2CZG4b4YbyJS4w6EhL+yKixzacktHa462zuqkt7avtas+7v277Xu7kBtQAFCGLRbPqhhIrkhvFnx3o99pOxdRxn4x3evrd+6s6hOpAToIqJwlBm8WTYndoh1fq+0/612d9Ov0pOb8Pnj9lAJTSjIslY3qT6aN96gs7Pguo9eHdO8bvJ4tv39W7ICTo03P0gy6bxvPU4lSC2BTzwOnSih8E+RpPgrKkKYAthqH02TkQYiM0PCpibJuwWq3peXMdfdu2FTTGpGjhrad2EutMTv61rV37+pAwhuJ1wJRLNKL19nTG6vrP3fH1ny72tti1us+tnk7p8JLA3xdIinlpYvycyhnjV2pev7vv+VPdvL1nVtL+D51OOZILwD3AeMxEuKQpAsoXRHTjSUC6KkRQhBi1i1Yi1RFrETK4njhlUu0OqU4u7aVtMWsaIqxlm0s0t2xyeCVjNAgkMWQ9rGqJy++ljTXz2rtmeOxhd15bDK8J0vee7Zup7PZ7waQGyE5zQbjRWXsRSKazC9hj18R6iWu1mGu1q9dPNyvur7Cdzud8HOB6gkA6EI20I4DvE0MKkhF5DJjBoM5NeO6MUKllHbLTiOXs2lOEbDDXZSXpx7++/s7vZHAP0+Lu3ReUUbSHd24Wrmk1ivk7g1s9X3IV6yHXbccuhIwBbaVlajqyMqXi+379STV21BbjkVzvbd4eDvDcKeSHEDlhVkMKsbg0ieGaZkQPpEINk0nmKpjYspV911XipGj7TLeHLFtN1mrbk8MMT+DchRh4Y+mimOWx72vbXqp50W57sqbC5wnUogsBIcXKFQkGva91UWvt54sfIeq7N19iVL+nOSE2OIQQdxvckDPFsZieqCNsabsENqL2URPXvZqSclY2bDO/Z7vubK3ZETRVDCXVWI2uWpccxu6vn1eC27Z188qdNv+TetqQ3hTBchFGoJrHBimja+1d20/uUuW5qK8bw6yqnFbDukIIOIHcGJSgL4LBcikikXRK1IwF6XpUedXDOvv27tJuzpbe/W3SKAV4bAaihCUjRfWb9avedl2++ib31cJ7VZi13o5hJKJkG6SKUCCQml2z8vd8F8v7DW7+a2iz3S3PGRoEjC6IYBVycEpF2jMcRQk1C8wVKjBpWOarKhVzSPL7a1gvnbFw37aNu/p3pYIIFYG4XC0K8xXpEjRTau2rXR1OluxahdazOGzqea3khIiTGVI0yOx5nstbNjdY3WsnBbfXrfaLwda2FW3UgjgH9ArxcFjqEVYcgwIRBDk/i81ZiwsN9Ftk2mktdUwRUixowN5tTu2rYauetNsX94IWABMN95tQkEpHa7Rdv10X7a9MuXnsPes6itpeHtuD/G4N23GdcSYc4OTSF7JwmV+iav135anYX9nbvtr3uLqXfG6z1rm4t1OHHgFFAwQVPKw3hQxDQFEOjAhDRkYR35c0G6yySM7LSXGORzCy83pX4zRse/qxqa/3dlYaAcRMmjD6YMMP7L7atrXo/bU3UzeWyy7b9rdxbdz31IagqRGMVzRYcNKY4ijrEWLxr6xOEF9dt3736tup182b/kgaYFRKQKmGeN1A3wOyE9CtKIqFDjYLwRQ5lqwR450iGO12uyjGdZ17SJbY1i7YI87OLvb22fe34KEK6FxqEWEMYa9J7crNmOusYrWcx88V3X379qE82przqca8KkgRJiWY8uGAoq/ir70aRn6kayrp2eFI9h3+/UG3Xk9nk6kCGhDgYwWiOwDcEkEsNOOv0uLicJ4dxBjIOXHFVG/hvaqBgulNxkX9z1J0n3Ui5U3j5oPyiOMoWJsevt2vu332tvv+/L05dkMm6OSiLgk0Mx+Zb6ZrPew237PVsfjr7ts6py2nSA9IDEFEJsN4WKwIwOI0hzpS96tcUpHaKJRRqyewbo9SfSN2lese0k2N6NlLqtW3dtJPrO9KOYuW9k8geyjUx9dhmruPfC88fW+qWxnCeePqjmoyHAiDa7L+J7Ze9tm4/XfKybvl/ILaO6nh06RSAaoHYJoblZEC3DJ5FMxtaji6qKhpg1Yej3LV9V2ru1Ve3bd7O9nuz3bkLI5k0gY8zGxXke9bc6i+eN03UjNIwpP49EW1XydfJ49tx3CQJiFuCyAT0G4OgXKUJYJkLTjMR7XRkahNnDROV/a1i9izvVsMWxd/WGPbbFXrF9j3vHF9hmmdjfpdeva2cN93VuWwWu95DwWww5xvJ5JiMS1DFgsZx8btu/sICtgVHSCxAWAOFGrKAbJDAz4sqRPLBQWwajwOrKV5OIdJYtcwOF2h3xX2GJmzWsF93fvWdnbd72TMgmVWWqF4e7vxpe62F74932/S/r5k318yEnvJTz0TJ+145s83YVOu5upw07yEgXUwAMCGKgNhQhCQICBexGCqHNdkYQ+UjCaGzhoGIo4x10hxzAjJEZHZY91a5gvd/fpf2N93PeLYgQbxRTPXFCIojrCFc1O/TC8VKb+fNv6z8Z+LYbODbt+STG4aAffmghYoViRpRO771m2verX57v1Z3Z3XdIASYHRAg0K4FAG5SDNAuRYAW0SZQFPpIEGKtkgiJESKEXxpSl9kU25RsjkhK0KnCibqntWUFW/WGGNvq2mtZ9hMgKCIlodkNg7BfwZujR0atF/tYrRsq93sr9fNZ1cv669+sXupxzbndPdUgugHUE+wRlGhtk1w6vNWsYXVdpIw0iYu/bP2rumVf3dqHZ3Jvdce7cz53AtIQwFGCcoeOIKmIsQCgmXesFxNWDCRlhriTfe3rGtdXesNV71dnZ7O7bv3ItDeFOIOkLCfsMnOe+zdVq3L2q9+ttbGvUlAjBmKDohloMaYrwnX3r78tbW3nhvy4raz5ICug4QvAGKBzjoFsD0GESaciCaHJYOyIiIV6ik4ntSXd9rErC9pEm7a7t219332W92QoEA5BKxyLhtHFQjRqF7XY3fH3Nj7457rcyG7TvndXz03UkoeC8Rwe2iAQrVqns7rV37+zZ9+q+5dV7uM3TxuDeSEMCBQlzxuLxeFQEGG4PhmZoiGwOMRoHZ5SYLlnqqOGbV9jsWYXufWLV+1lsN72mpKgTUhddRqMeV9UfNy+rY7Fba1epu3x7PpvYXWXkW7p9SIALkaklS8raGbaQzfW9GzjOVq3YThff78G7re7apuORyQagdAG6C3AfJWEzGAJipHQRwcQ6ugG8D2FQ8deNKNJBSXddWYWysWMDIrSro0ftYYMMMMqmL3WJ7sqBzjGSwb64fek9k9Kk9IzhLS8FSll158rfVX2r2Mdne54+8g75I8EbNywUTKtOz4pCcq+tF6uGuYu82dQtuHXhdVU9uu75UhiBkAxx5VBUjoMY5iBWCgKJhFUHx65LYwoKUm++qXtlq2N+3d/GmJ2ztsbNidyVhdhqkNEasGpcqXSMNe93b2mPs89x9v+u7sW3k4PqGtxnCQU4a4g1ZmwSiCaMMq2V/t3e3jXtbt+MXXPKW4+bsx1tvkNgG9SMjaTiIWKSbRLIU6Z1lIrXYUeL6jNhXt9hqp5U9X3Z7O5aIcbkA/LDSKG/aluu9lFHSnq9R+2U4vkWHBcYiR0tPx37bcfFfasp3uP96U6yQMABtQjLAixPqQcgZygtFDS9IWDRgX+OpORsKdew0bJTD57Vq0vZtVdtXrE736u1O70LEaRZJomS4frF91JD5muvevXhbvr3ssrbvfXvPfrZwr1lNw4KwJpkXSK0ykU3ZrN9X9f9ycc9bC7W7tt7XzwtvPkg0QoYBngdJLF9EEcCQjAbjIYKh4YOFg7CIRtG5xSw2+jNitYxaVj0YJXavMjsMe/l9Z1ltsaGKI8If2TFGkavVNMZa7Crbtf3c2vdx+w+Mxnk9yB1ftbEVw3hTlziw+aGq6hDfZrdaYvc37k7+Rr23bzm6cdb9W0KARQLgG+LJKDZNQOkEcE6jVmllFKMJqGksSiJaNVy7lzCVkwGWzBWulSZ2ra66q9VtTa9yMVI0DCZOFvhcXald2Ls70S+tVWZ9hv1nqa3dm/K+NvqdfJIiIOw5D/mvFJuolPeyvX1ml8yp13+79+7ucaOsyed0htAtIgAqwWcSAL+Mob6MMgJqL5ayWkgNoaRnGVGXDKWmxfZGOEfs47VlG1iSbGqyj9a3cvd+7cgVENdQTy7jCGUMdLBh1tlJrTX1r3v1ePxeeL5ezz2vN5TdIXAtT5eSnLLHOJese6dq7XY9r/X+9fPYd2u2oevHZxkIoOMNckDQrYDfBeVYTkmqidpsjHkc2BmMMLUrV3bCRd4zWwl1H9rdYaW7993ITZHIJMVoE6UQfI93fvUa+KmfjNwnux7XhrtOYvWuWwkH8bWmBb0+Thz5xFRv21W9i/Vxm6rrrzv34N1i2DbnSYA4IIaKAB1jgEWFpljUxgMCQnmqvjoQ4dQpWNNLrsMJW2VSS6Y3tG9s+2FftK0xe7e8bhFDewL7A47e1TTO3d9hS3S9VDNjrdXGeTteFeO3Paz1JIOpcaLGS+9vMYu93e1bcWcj6fVtwi9zqnu1k72d7XyQLYDIgjIFNEGWDmBoB4LRgGBlTZbZowWmxQ8cZ33BrsEdhY10jGtq1nvpEi1nbkXCME0OhnoskQv1pl783ana/ruW19Zy7+xW3fz7q2qk0Ug/CALLNDYm2ivd923rPw5zPS9bnulu73e7WwkEyBlQbqEG0yOjAKnYmkhqW7qRCYfTY1N6nVddKQ176trZ6+9u1/rHhDWrv3KwuzdSEOPpEyPUTP31vUu90udZut2+ink9WvkYhqJVyFiumr1f39v3PYMnT7tvYt475Op2tjIESAMoahvgaMcxBArAwF5j3ikHUhhZKgrzRKROqEIlHXUq5SVpSgO31Hd3vvUqTrDhrsdZaW2Fl3YRoHinD8W8lo1LMbewvFrqrZ2bWsO3GL1djKyHycK3fa9fPeb43CQV4LE43M8XaXt+4ztMdjV7+L0zl9nbZa8Z1U3Zd/dz19q/WyBYQP6CWBjhrmgE2Niey88XEsvaJYly9EuTiQvpx9+QaVGGq9Sbay7StI2kltarav2x2Oy1YeQSMNYc0j1i5d4vjWzRb8trOvBa+2aut+XPb1++/dThnj6fzUFhEGDVG6KUlGvfle/Db7tYd9OdxeG+8frvevy/v3HTr14Zw2QDcBgEYiKTZGcIygigQ1StgvLRQJRhVk7WEi5tSQuYOPapplphq22GGuj37bV9q/fCpApQlTZpzCkW1K+/bvNxhlm7+7G/u6v4XdVG8b3b+1PHzfPOOISQPgUws4aW0iZf73ffatfd77rfd2zPcyFRW3e+4TqM4zrgvoEVgeAdApFYmArBOjKISzATKw1LwdgX4XBsUjcdhnaLlVkYoj0Uh3YHVGkZGYo1dnBHYaI5HHVJd9ZaTrEkiwIQMwUo+sWzQhKjSLS6/03WK12GEbV5UGmEbCPWN3tLtrs97LLGQh7++9kpA2QmzT6NpAJjDDmN32lSI9ZZaXzw67TTLVM3fX2dMovq9s+p56+3IdwYwD3lINshgFhJwG5NVbxyOBCrBpAvYhg4DAjDSPFkUaGrVjQsvTBo4MFTBwqSDwUbYV60Ur7RHV2b9dL7NAdQE0XImjGhCq96vbVqw3FSVlnUlMqq9q679q2b271hjPb7Yh6Zr382RBDXHlSqsclBve2zFfUY0MGy90qjbE8Rzy81FG9i9pqvmY1Xy8rcq5APCBWBUgF5EmOI5hzuKAJIDAE2Jd0gLmRViuIX47jOyz2jgMLg/TgdttYlYItoyOzzi1l6kSozi12NVK2OLQZhIC2BolqQwRMDqYL/PqT3VLGFS21mnFo53uswzb95c93F/DPb8+pQ0A1VakbFkWhhNlPr218+JWWG4YktLFrw113O9+/Z1V7OvmVwtQGqAwgJwEcEaEjEwDgB8IA1BDjqRR3LjVULxQI5qTCgjguuwOyzdHco9dLZu+2tZXSJCOxuzV397HssCRBsFJCTRbXLlmsKb1FvX22XOX7vGLFzYvxZ9rX/dZ1ba3JBmBcjIIGJaaGhsX2y/b2uy7bnuY3sJs73ru1bH1V2t2QHzaeB4Q1xFGYdTI4iqB9JRxtERQ+CD7SsMRc3R21fNWmLSpWmlSVjmqxXpw0yku7ZYI/V6q+rhaA01BgkNeXi30o5bc97Xu1nuHqbq+R2qfsfd37v78x0WfdXOAaJLomk1d42GtGxEfs3xYdukP64p1eZ7v5u/c991er+5GQgAdiwCwjQRRCg5wXkYhBiPGRCoHEj8uGE2KQ7CEVDsv1aVgZNRq1atcZWptXpF9tMcZJpUvSpPu6pLSsNU31U0MytpY1H218ZthGqtHntTjNZd32rnc1Pys7U937vquQHGIxkSxZsUCNcvXv7euvWWl9NZ6vS/du714zyd+ozXnV+68M4aCAD/gvIGvGQcRKAy4oAvhGDGMRo0pNAS84Sg/zZmtYtGXsMsLNHXWta6+q1bI8X0ltbC0rF39ScK8vDDEADV0gaFr1ZOaZ9+ygvpRvxrPm+9t69P9/Pd0jnsKnDYeHreJwyFUJQnIRsLB2phGuv9+pWbMM9Y3fje7sIeM4bmNO9/G7Ob4DAApgkogiYSweQYkDYjuC4hJAnAbvVGykhA5wf471m2pYRjQUXFLCOraYNiQkSkVXqvWeYdq1f0j7axpjVInSMV6RBeGJIuYEIwR99200bo++55rS/vdv49nd2333ffXvu2d1ncFaOSlCqEmJZrSe0sad9iwula+Rm56JTW3W+survY54e/nzwucZEkBlgbSEQ47BViWUjmTg4BhF/eRlRQCdlHjqHE9H1mjQIti2EaqxlubTCVIjMCQlGZL2L3pGp7t2OXZUrmiOKPkLdnvtLcGEnj77SrIQjfZW5u/WYs6276+Wg2ID9ApXVWq5rdzf8V72VXd867FO9Z7WuunUu67ObyQbAYgHSCaD4fmAGmAwoFrYsYRDBZKjAvDoDbKIToN0hkJfl6Qpbhgksj20b6lRv7SRjsdU1fZ3Sl71jQ9BWmBFjE0FsNwdteaKlTmYkVGXEVJsNhur1W72u+37s63PH2+dV1286sTBsOIrvRDYIkjIorsMe3LGmjZVTr9v3Pddf5uXU8ub/sZwz63XAAwBiBoC7BGCiyCzBIWQfgIYOKtjqhdCvNEYzCNNhgWbrNpVZF1nVWMNaal7GsNLN1rWOl1jUutMaJYURONByYRmBfx1272cGr1o2pq51mvyqq/Cvexbv1359+ffUeLwWZcHcPhoqJ6txHvYPya+2ukivs4OvKzPvqHy6nm+Hi7369/HcO4D7AmoQMWBQrALCCMCiFIA7Z+rC7C1CajkHzQ3DcU5fZRXYWawKkotKzdUSCK0wbalSnHSjQuwkYavpDDUrCofgKyGuGgZJD4axMXRkbZq1RgxvSUk33mXcUl3d21tZf3b+teO9+fd+xtSG+MoVCEmwGQt01N7mkYWKb6rFV/ardtVuZuorhW+732v338d7v3WgT8CAAiYgwc4/HgKEFQXCPEqvZdE1YI5vYqEivVe717MLGHtHGrF7ffN0vR72N+6kaVpfbXHIElUvEnSQZI6T0LPj7+30e3Vt52s3vXqzm9+z2m9fezrkQJKWxIeKhNvovxF6+uuPafub89der+s5pzt98PcG3xy5ATwECEcnLjscDqboyMMyQ2U8YTPSMKkhk/kWuxbHOF1hh12TdXu/ewlbvsrsXbO3rWsg+RxDzBIuWlzLKtm5s39L9RfZ5DOvls+PXulsWTmoZ8dN1cfgs5EJT1YZTLS66RFs14+1dbC23O7P1f39jBbdnMPXrG86kOsyCKNDErD6EXN0XtCqVI3oDQndJv2rvWTZeuv993F1pLV77ue+7+z3l4WUWELQdyYjvM+Xezff2u7w9PvJx7p5OG5bcFuZImjihNFDGsNb6792/Wb7i275HXTeU7+tuW1UhPgb1WMwZ4BXhxEFgSoJGEgQjLFIXIdFGRzYkDkJ7TA1VkcwYEWsVo7XI7BwywjWFG/vSbqrbnbH3RgC5JYRFGMVauYEMh9V9m4uZXV2w5S+2Woq7qPxnV3btsTd9nfyE8kJUNUKMGiNpxV6bqldMQt29pfUes+821+k3L9Iq32+LM89z3udN0gBCpAOcDlCqD4EuA2ZgwcDrRON1Y7LmdiNiPJawjJDOGCWzbUrCtIk5RNmmUiMj79YYYX+tbf22g5AqSKTz+jAYbq6H3dsT1XSOPi0/s7t1sL3exfrxanWZHJ18nCgcQBVFYvGVmwlUL2Yfd1mdo+1U14+7rdv7d9nfD0utdTcPUgf4EPDYKUt5ROAdo6A3wt0RaiLtNCeT0ZNKUSjEnavudLdI2FyRaNF9tnWesa+/ewwwvv0SQFPNSHMsXJ65OV/fGrtFtsdj34N7Pdg1mwbp07p03fYxybiEHSLRNzqFJE1GXe/UN3b1ns/Dmp2/r+jmE9w5qqdIIwByASkbAHSDAC5FTxbHY0CaE9SkBvkXkjR5LlOMJdWKigbbbDSQjjIwxdr6OqvbY6ppIkvdaau+IARAazys3JyV7Jc8jL/TZntdJtz329i55etNZnhlMX8j7vdbqpCVHQQfUJRaJ0V2cON9pLgv2q2b/GDOTrKXXdN1Yzk6+ZVrYSCgLhMQQwP4hRjBTQcgPIaRSCiE8W0KQJkOhDIsLDAGVhlHzdWYDP0cx5Ho4S4qSDJ1m8jkfb7SxhVNi+BLkZENjRo0CRjmbskIuXmwRXa1Dm7OO33etOybDC++4s+5ss/PV6/u2QooDgkXXIAiDBJao02bJt7YmX27182mMbaZ2vjr+zu/XhtZDvkDIgzQbYP8JAGED0B5iK0OEeR0Y1WPKocy5UQxhYF+0ngXl6QdmNswYFSUWV2dYYVJFSW79/b9774hwfgsijRjkOQ5KulL199pOxGt3d+z3dY2uzqRh+XXx+3uzycPCQa4DrqSQNhESh6Y6tWzf1V2a9vu/c7t+3nulW5456y9up0du4AUgcwMeGCB7hTgGcA54RkNkcAoATUeiiUA3At0uqmhmUhdm2ehlEe8vaVQR2yGF17YEWqYaXYSkfexu2xNHxSiECuNgby4XQVjDFjCXpETCRXHvpq1Vt6rze/xzq24q6yvqnfDG4z3hXDoOYtCh0UhxrOmxq1rKpicPesRydMVTdV2G6Y9Tq77nN1OuoAM6DHhHDUeiKFINCEaUo3VqAQxDUEInPN0ZhdfKZOB4RrNScoq9r210nSWYe9ti9v61w9gmAhQabiI00rxW0inFXGd4xrRy9dHt+PYtvKdv3szr7i1/JwGwKA4YrXFkW6Rr7OmKntM2iOc1qo+uzrbs9+/c876Ww5gAIwHIFBCMlIFyBc6ZF8TIpg5lQSjTUKpYw9c1FGsY9Kl2pwVs40vuz2C7V217u/fud9MCsohBC0Wi+Qn+KIhJLST24wy2LbvZudXq+85g+dSsGySwixLUk1nHP1prGp3t19Z1vLnkIfI/Dl2SAd8BnwMGEfVjeDVDnCuEyE0aBNTgYWCMiGIMcaUpQCyhpslaYJBHDktntNMLGbSQVDJO2VW3PWLVz3g1xxOE4/LhsSdhJY53uu1lW1j2ap+1FnUnud+556ZnCzrPclhCL0SloWTXss6l27y7Yv5eZj+67advqPybp23h07xkD0FSACUAJQcohxkodBQCJZDmJGmoxkZUaqScMpFRXvjlmyNKl9kfu1dXPer1i5tartu2uCtjOOwboxE6Aei+1TzBU61Smr9tbH0tYgzs2m9v5O/kJ1VzzwfwRETYxg3RMJExOJ0C7FjENYvN+r3XjCpte78F2731OHcths67s4unAGGiCxk8UIiRChvgFnKOBuqxCHAfBBjAanAyF5suyurJ5xioo2lI6wvYtX9YVJWlnWdhlGk+tXJERQmDxdXXVPIozIqS20iZV5dtM3B8LXX69xZZXZz3621N37+1uzdCSk2C/eaqdIKlYOu4r1jbSV9Xvax0d2DO1d7c98Ly9376ynyOAPMbJBraXB3AW0UAa4zGCTHWsNRKkURzRrsGFT0bBFJBsRtZ2+qXYXa1lUxrDGtNe5sXbSIRYnCaeepOBULpVW46bC7Gq7qcb+wUtImrt8Pf3H917Wa571uQhRKCNjEXRiiSjQyOLFVCbTLVo9bqPv2vq+xyvrq+T28p/yC10gTkB/BNKxcVmgc4FaFKCYEouh0JqbtDmYDyM0WLumaaZNkvYVpb3xnbGpWtv5Pdv7IVAYZw0gu0g7JBR27wjbFsakV/YTf6u9+2zh1CmbO6kDdBYxiXMVChURzUZNyd6zjNKknpvPkdrv1eineneSD0CBxBiaBbxAg6wcIIqG2EZIqoS65FE8KuhfWEgkEbq2LZSLEtlJKkaHkw3dtjVhhNj7bXY6vo2facE6KAsjIqHQM81IZeyuvrTBhu20ra95PbU4xu2kZ9TyrZnrd/ff2pQAK+MTImy4wF1dUrRKWbXZWXersL5rd7b2bvVV+EHfNudN57+98uF+0NgZapcfmo3Gq5oq5q0upV5UY+Hc7vX9W3dzr392dy1QLHfael7ft37v3Y94dQgd1JCQVMY6fTmjO3u/drdHugZvJGQFWCzRExg/gN4XUCJ6hppCaJ0NqekVNZ4KmV73Jsaqg212L97LiUV+4piSq3xh3vhbbvt23dZ6bj7W18nB0uH0u+vo+XX318j4tw97FvYU7G3/VsfTcJKRFkO0XXRKNLaX9zQC37LqfPfs71e/t/cb1beyqNRUdOYob3wOdno9xnR26WXFAf9Id2+7ubvPfcd1C5wO4S4IwFEQrUImIXi5mhnlEx9OZjDW2ZssWt2oLduSYypT6jGvUXnL26OnTrIS5dlwToXx+IYnOt4dQnlCshIzC0tCNhYnKzXqEJAQ5ZYiZLUcbXr1dX2Mte+xC/a2/be7KL0MUMX5bvkY/I5WbOJzD7PJ78OsOXOlTzJCofh/flXXqq2rm85dC8pzsvHLXTgtyEiiBOSAOg+i9XuMvMSzbrGULG9Fet4iv7c9s6vZ3Ifkl4UtfEV1c4fJv+V44c5h1h1jpGtqAzoTZM92de6+9+e3nL6nTdHTskNgZJhe2aJE6cX4n8f2ly9FbCMnPtF116VL3O2fd3Vz29nc7kmJpjGsQmaGmfBu47OOovmfM963jynXdPJwk4hOqNbe6i9N5dzq99V3u+23WlPPk3TdIQAJuF4oEmTxtUiGIudp6/1E0YMNENQpX3Wl2rOc291mewnt/ZOHIIhS6K3Ktm/xnlblbPK94+B06Fejp0kINZHjOmfYt8M9TrLrLbz78oq4dQkIUH+IURikyQAiq5DGQXVKlpQWl4wF2l1o4s74s+91prdvdW23dzd2Pbd82V6JNCfcqzWtf68d3fCG9zb/B1PucKOcW4tzwkLyQ+LhnidjLXuPj6u7bvwbycI5vh8Krltd0mgUERhPMU5LVEW07TOaoZVONFTOuxmcd1jtNb0jX2HZYNkmrtJGZ6xtyCiHEbkT6e/fB7vU7936m5a7fT57fdOtvfl7TcfCRmlCiUJ4J0z/UZ5n10d+FO/DJ3i3H7cHZeNvkCpAk4x4viokn06kSZ8uL1ywc9JeuHRjpbu71g2nu/du39rWt3WvDdb3dkuoToR97fVoUX1TvYe+uxnUw+Y7Lbr1OE7q+5z5GiBOZp/piYx1T6t/ayOdqvdOqsdrefJunkd8MyQ/AnY+Ia5cWj8naaWjVKWUCknoLWNXbPzNRsMtZ9YYvwmvf3fdzs5v2ZnisyUao6K7zbdXped38pt2xt83ZpzhzkniuJGn2g7Oa+4t4zPd9Qbhb8ycKec1JWCPEIaxLUTx8rNYn9Us5SQ0XSbaL7r8muzS9qrbtu93ZD8x7iB18u/jnVPX/fmejnK+eyq6RmP/TPZP7vqEMmvnvvrwOXZ3eJVhCQ5haoiWq5Cw+LeCyYoXOiotGuXNevcLz6zbbWw+d33Z7cjKjz7rvhnxxzCMMeVHLakgqKcyx2d/qB1Tn4VILcknB9GBmjVEI8VrqhaJ19dUQzZP7Y1/29m7UdW1WXt/b37vvXHN/b4+JhifUIU7dxucH7belXZ0dwOqlFGmTIFFHs8freXrb4FR88kTwT0MQToskAWxJDQYaYvt9va8d7s673Vf3xanurYbvtvfq3d36iEuJQtjExtVtTxup0txuHdOhWQlEGoQlJ96BQw+EO7u8Tum3LcFY6QgwSsQwE3D17EGIEXTAsQq+JU+kD4aNIiO9Vnvs64Yez2J77v63d73T229+qxJGo474mrOs576/3Xv7XuvDvmz3eM3/Iejl0iEAp5akQ8+LKK7nvZ772PX+43Ga/z1PPVfG3OhI2IOiyJE/aJSX2nTqbjT6Lb+e/k7YrPfZ669Omv72d3KJDXJXhEy+w7qgtgVYnNfMW5LhnMkCZWh67eUtqeHdHMPVLXepEIwNSEGVETCFUZxG019c1LOqZUpFN++++5jWdtjTrbu5OIwuGV0QMLb6FC3euu6ZqDcG9qvmOO8hLiaEmVkqA2H2t8db2/u6vlNubvcyn4d06SghEy6MQzEJ9Gga28pxonuccW56yNz3b+t7PZQEEQCSfpAnMY+/jdfR7d8W5Kg0iWgzFFIrhvvu+e/RUh7nnrwkBnxpHAeBqQ6JQWdMyB34WqLIJAZ7Bi6t+Uyuquaq9Wu96ztnVyAU4XaLyuFl0Jwb37k8id3j27xx1Cp5IMwM48OOuNBtetr3l1OrO9vZ1tYd5Ojp0jQRgvI2kisgC8nMFgfDdKUGCdXZUNGKsiotXY1mCup7NfdX211t43sjRApGu2RZJfpSu0vrG3s7r2znhnv0dZPKOoSClDuP7EiWDcvDETLDNtXtT35q83P+/G4Tqbs9LXSVlxREuJ4vEqOIoFg3k8iPVxGJURidpFHEutrb7STsLzSq0iq/bDV6jnt3e7Nme+JGBpj9HpcXJGH2zl9m2r7V7j6ne/YTZvbye3n05gtqQeQVEIiSyahVKlbW6ivevqNnsbdfJ5ftu9vane13lWEgV8zTiXD5ErNhtUsUoVXhpTLDMFK+ru1znrrWmG99/b93Ovs9kRCOgIhlE8iRXm+4d2V6nB8DnFtYdubhIcjfiUehxQp19/W612TrKOaW447g26QbhJDOBrAqxcTBaSDmKAvLeyi59WXWb2vanu37q6rertq3P6/Ztu/s9ueycHwPCsKVTeqbY2Hdk73r7mUdQqd49bnpbDunWSHwRAzBoqr0sXxq/S1lfs26sO8nr9W06C1y3KkGoG8OqkSCCytVBhequqIVol1F1Os+XkYV2m79fZ79+3O5MhaC+6b4oYRji3fmfDvPTdyIA8DjCHMT+PtDS2/d+zuvkJ6VYHbpCoNRLhohSGqATCc/FgthXLmGRejaMz3xnW593WWnWU7v6c7JIFclF3XxID4+MW93xnhVfTqeVckGeOpsOKDCsl5dW9u7q5uO8nnzI9xTdIFdDDD+WMvXD0eiRmGBoYIagvSEVWwXE+azSj9VWxC2Da7Vsx3377V3rN62zJ56xrqCfatlRivdpnYVm3O+vO8yvG4Zbm8+esnRy6RJuKBN6tRq7+xb/b633s97M89Q7o19nD16+UU4SGwL8YEiK1Ru+jUx171KNSQsaStEVDc4baVm19WWvu79u2Oxv257PZGVvUdQhuvVOm7a19a9k72m7zTvPhUdIrQxK0yExMo/FuPy897Z064N76KlFSElgW9CyeHUgC8GkJ9cYxQxcpVi+cHCtpSj9Ze7qRlXPS/7q7a/u7O727kSmC0xpFFOwx2WJ3Wr3d1q109u51vrwnWN4VISAABFSf+n6NGcXZx25bO7uWd3sZ5fxbjm3ZNxy6QlAQ8zGhCVjgQDMiibCJ3ZRSmAmxPMsijOBfGEdbSc4F/7jPYthX0bHa9zas5v3vvVQfGDNBvPv69bi+6uw62L1lf719bd98b8Y+ltFPJC0aEs/tuUKOzC62r3ci1t2z7+23Dv74zr4twpukCzhjpRjJpabFz0YfCioKDTTzYZC20kY60uquGfFVtXTO6zmzu2Nvbv3t7d74riuGa/V2fjJb7u9tn5q3bxbfudu9LYfKxzeSdDEaeyUi712a3e/V50tvaW79nGcFtd+VN3qcJBKQxRBEQ+JUwXJRNTIiWwwhNy1T76Qnk5G1quzbmypn6kWW14+1aTsMz3b+7e7JcgJ9yo99+L/vXjOE7fGvft1unW36W3vhUjOit+c/iffUe/7U3T3H59+/chN++C2Nd0koj0oagErMR+OIfBZUlaMgJURepZfE2pKiY99hh/ar6xO/ttbbW7q29nv3sEVkvMcJTCnuzd3Gu6d/c358ydTrJwbudneSJo3FpO77Uop0iu3r/M++qp1eqnk8edbPTupBvhBkRmZE1GMwwPXQtIWMNECVYbvagwxde2EkOx10t9h/vdX7U7W6t3xFczGwrfFlTjO1UfXxe4V8jCebs4/NKeepPPj5CY48foXIrhjvnpnfnq6nT7nfqzuE8kG6CYj8oE9IQRAA3FghGtfdjcJciK9XVE1hKXer1pSXsJd7V7u+93793d3Z7sqD4aFpA3DRm1Vzz2uyv8u82LdPrc13s5g2703UoDYhMtenXvWNnc2UW9+Qq6bhmX7h9HvJGYJ2JYhEFWySlA7GptjLEUZwblE3NigzqPZsI2lTN710l5PZpeja7U91nZGYNO499oCCwhRQr1q66Ne1/UW44667vHVrp79f6nXqQtEolpoxJRmTDWO03estbrPxzb6+Qbuzu/WHUJDOEGE4JIc0TQoS1fEzFLkS1B8wZOOhS78tphHRxur0qv7urrGWGdX3c7Hudy4NWy0fxQC6hyvsd3J7S82Vt7vXpuzpesrw7p5JQpUkwzQ4Tcf3Xd23ebO1uW/7BvTrcfki4LYJEuMJPCsBrrpRdD0h1+C9vELVk1GQi/bXL0a7SPWL32kuvv2/be379yeMwtmeLmjVs7uN7VNTrd3whu5UfkK+bBbWHUJUsNUX1EWxXe+s+XkV5xurbu69wfWTo52jqpGQP4FiLxv0ni4sKTzcmi8rGQ1aULovvSHFX2l0lsWv12msfc1f37O157fXkeIyQ96XckY66HXsvucG423UIwj8+POrO4HMJGKob45mp2mupy43mzct1bV0/1PDrCm5a6QkAgw0C2IYtIhNBy8PgoCAaLmyoxWNLFeFA1pq1KmJQ7LX1W3c7tr7d/du/f3ZIwphJICbmvNfi88u/d3fYvum5zE7nZ1GF+oYth4d0mtIUQpMK9X2jTO7N8N3Xbp1s8nnd3Trx+Oo6dIZhGjXRsMBqFYeWDSLUUTBYNxcImPGQh9frz2G9hrq/m7V791rfftu7b3oQavy1HNLYNlE8y4K3drfBbTe17bo6qXG3KMkNMMtJK9V4uSZ2L7lufPeePh8Ww+SC6C8WKTBQQRaWDsRjUhZhnSsgrGrVCZRbrmfRs1u7Dc9/b+3NnfCe7tzvxFu8jZiS0aQ0Q5N/vV79rzr1O7qh7ybqWulTLIr1qBdWrXUN59rY/dnnye7DB7c3i2EJA1wJvQeh0F1WlwbrJgt9EunHLSeqiTydCMIssxN2d3dVs6zuLdu/ftf3JQkmP1BYYuX9qPk17XfSK1rqcvTp1c6Oq8Pk88JITSGGb9PxZjr+6bO7m7q2GffDwhs8Os7vU6kK4I2uOGi2JIc9aE+hSuvSAuOhOaaRKCdcddarrss++zt7Hs7v06u7kVi5B/UUxVo9Zm6Or3b99nN/fXz1Opu7inCEj4ZT4uQ4TIarRLt0uzuQv6c77+evCeLYFNzpCCD4JISQt50Q/Iou/BexIjgLyRGwykX1n6qpE177U2bv3Nf3a3dvZWH1BZjXMWWWZ7937vjUcp06nbdN5OE4TyTJrEzQx6Fhhevft/u++N14nOt43U6OaWwkCFhYoYh9wXTKA/LWC5FiAg9dGjUM3urdvcYv1A533c9tbssL0MFOCQj83d2eZm66juoO+FRxzS10h8aRpF0D/doX36qd3kDvPneVMnU8kH0QiN5kRWEC9dgKievQoYqV3k5X83eqV4jy+1OG7O9vfewkLAUuV9inbUMzd87qj7s5u/Hw9FOpEoxeopCPnzc9ecPU8qt053ffr4U4NukWBUE0cokDiTCIHGC8u7VFEJKUFiStZZ37utQtq3NXOqvsbfv3O79yYIbAs/E67DHZUep6ywvs6ecvnc7xbD7U8+NwkS1JqaOp7JMa5ahdncuu0pueY3n2eTjS13uE6kF2BMkkDRHSYhpHltIorxQoiGxalnszhmazPdKjlu+EtQKDz489HPHwdk83PT/RzT5udKg8ofE/4U/v9d06unZH4c5FuEjAL8wCIEIXjNCYIy0zD2accEMCzWUNqNy/eRU3U7zNW7O/eyvGUKjZsxjW37hN1t03CbpKGFzJBbuvdQvfrm4nLm4ZIEVBvmJLBpEtGFG5CVlyo/SHS/L+kJDXhWdz73dvM+rdhcnIEDlFqDJ/xRa3Vu4VHCtyR4rGpyBQgQ56fFbfd4W8GfqSECljsJNWFUEPJhkUU5kSC5UwMSlJTLGo7WUjcq255t3u2kYu9u53dztvZBRwSFqA1eWML+le3jTt7trff326BU3fnyE4rckNhWOJphBxSabNHWUx7nfv77+QO4Tt/d3N1IG4FgHSRKNVBoOJREq9Vv1ftLxyi6M6fS67vfu2PdN2c7m6t2RLIoVZKciPWkXYy69Z7xvTrNnBvRWVOpLrBQB4gpTGSrTT7D5X2m7Wu9XN03PFZnhkiUDvHU4HbhoLBhJzKtAgXtcxQoWrx77+LavTqOSYPEEuF2kbCe338zMbpbklQ/G4mk6I2qnwjvp9W3jdUDOukNYP4Uo5n85KD4bGlqHzchUpNZcif7W3nqdTw5363CVktGidTqg+onOffS2AM86SgXCbFP8nCCE7sCTMkCIA+BKDOQS0GuPxbNA/IS024k9oW1DJbpO+LsovRtl1d67YbWtTY+77ueyUqbaMTEzUR+wUX7nvqdzysna3KOauezo5qRYiEiWn3obf7979nXhPZvyp7Du9Yc5GdlPJA4AR0IylJZo/RTDwTUbTLjRzBPE32V691vu12G2F7nH7vXu9+19+yNdL2rQvgQ0j4oX+/lsevDwbhCMfDx0p7mP7p16kLSEcS5mJl1TUajnjPWTlzbnXXr1Z3l1WubzwkFuDvNBnNROE0tGEKo2ZFAT0Q4jjqsjI4sqWUc4JNVK2baZWNJNzdtW1NVPZ37kypDuGaVlw/7LTCFhfr372deot77t3ul72bne7nch/aktGtpSYo2FUWt6nfrp78c3f3Z7jOXPIfdnsgVkAGAfgWvCCTgkhYfHRYXsYWkI0IfiMbyDetdVt2wX+0dX9nbbHa67vetbIgCbTi+fihF+uxe582tm197r9/MjvhvxbBvffxt1yMxAxCIRcYjjDsqUNerhc2Pc4/fXq537W03f303DZAioCxBWATHRNGZGIpYMg2HBiWxNNGCOl32l3Tf76/v3k8hPW93wnslYmRsDO7DxI7jT2Pnrs1Wt4c58+eB25a6RBCoREGmsK0XLYs+m7hB7bjmvXdIhCP+B3g8xNFZmhhleD2lPZj9q/fZ3N+7m7N3062enOyPKain6akN+B0+vS2Hh6O6dLi3Gq7sUb6Osh8OneJ3mSClB8EQbTJqwzETOVFm1KCavafjN37tm1799f2c3Kle3SFM/3Oq9N3TdQhOFfIN58lyIfJOKHJ/pzBvcbz03nctrukRQdiMGwN5qoLRbXXJZMXtho2PovFlTdt3X3fvd78G7v3IIeNiclliClGfEL4Qx9rad8O6kWhSRXURggm+Me75rnTwGfdIki+ahSKjXESNOv0Rp19Tp7nrn93z5Z1UhqHw/ihuA+12ZGvlThI+ZEsrUaejcHufH1k3STjaFIaEtdR1KgxXd2by+WN7tt7PTq5YLhieFjKw/OM6nA6dkqG+kyg/j4w755Nx1jpRGMKQllmKSwu5lAyfcU+IXuxbGXQPQmPqKf0dwl4mJkfhj3/JGZGeoLVLVIz6EtIFvyMVL23u8JxkePInp3lfj8URkSVCmNRMuh9Pe5bCWjMLBkarlaFIfrtXFm8ym4vnbdOKcSq6UVCJ5WoMcMW7j6hKkIkVBkhefuE9r46QlgbKAPRkYligW/kUNwUdD3zyNSK+WBlIaifMXem3eEjTmZAMYIU6GcW89SJhEDvicrFgsF5Qp8VFP1RR+d38v6/5I8iK00MzNqjmqOckSVBnXqqLMh8W4tqpu8JEInkgXWicfNdxAWFfXrqNh3r/d3r3duOoZ8KrpIUpmNZXePe75D4d5N08lQ4ICvVB9PmLanBbRzUi8kpQiicxJS4UyGi6/sURLjWP+vrJ5k9W1IMxGeXfVJ8mog3lHNSRtRMzGdPm93hCsOclgaINkt2y3L5kSon99WhtvaXqe+znJIkihOh41Q7qe71OB3CQ1Def8e+qhmZ8nR26Ql0AelAspx+fR+iV1y4xei9/Njhrdb7Kd+M9kiKz0XePx3f82eHdzdJmMUCbvhU8nc6O9r5LA+0ZlhAU4DSpE9lrbxApqkMXPvwrNdJQgQPjF9R+Qe/wm4e6lShR3vyD/ToxWwOXHMJGuETjieD0hLqTH71mbKdPc89xc6bqkWLwPD/7mTyHqb5aJHpzP3T5075PZDiMAuYrUBlFaEtxCvdYoQ16UKPXr5PDlzdS24ZdYepvJPUQrc6Zt1SPtJewGWaFi6I+gIM83dQdRTcbr1VFPJOIWQUPrFsVrnSTjbnfH05ujnJBEx3BvjEuuTCZo/qKd9ZV9FXp0drwop5JEMAZhLTxegQgzjpJzZFdPiniU6kFWEOIwphgpUk96vqrpD5m9f0W5tevs4lPakTQp1AuMwvanjr+twnnqRcN9BmB36hA3X323U6m6Qkgd+kvXqUBevmVr6qPQrX+E6i45p04LbkNQkhZReD4xWuk4PQ2M9yg+9bB0mAJ0yS84tpkh9CYopu3aRd99D3/CnsJPEsLNP6iouh8W0tyUSKaplHvH93pvMW13SGoLp+1ha9AWpzN78c9+U5vJJhKUPj9Ry5v8Dl0qBquimx9Ka8fRzkg0gbQZgVRKQkESJjp5+fNx6+6+6nFu7t0G4SAlY2QJl/bd3raDtySkgPLtpfY+K2J1R3UjEHA42EgLo/sO7JOZHFUjLl0BjWx9dVe74z1bd1UPvuQ2M0hQKTMzjVPRXu6U7kFLTjJRZbaHIxZ192U9OYSaB8jmQgHTLSCZiBULkvaasuxGi8VNVW34bmtuu/fdshrEykMWMZLFNen98M+zctoGcdIWUqorNaDypXhUMrKr23BvDmBVhII6ECUENKoMjUXjMmdC0/GY6oZhqjNWx+/Pq1zdt3IGiJtCrM49+vfuPm6bqbdIFRD6mSIH/EORvxnD5DG4QkCyA/TUbR0XRItNiKLqiKmKh1b75jVzvv3e7s/J59b2e+pISciFkg6Yp7tnTt49uWuknFsyDMGxCgP7q9negzkPCRRAshNzELId0dEosi9+Uy8/3OxvPCJVdPTvJGgaKOshCM3xrG6FY6QshVjYmPVR/PF+LdkPAJsbEQWRug0LRiyVmXrEWRjHX3F2N13d3hbpBRhoJDQyfT4eu5vJE0ENG0gvini7xrG6x0gjAYhopJR8lEAYVZMLGhlYZ7LtNfTEeqwv9nVz1/h9ue7cnjcFMhrKjtvylWu9TdPJ39kSQ8tRh8ei2NYxc8nk6nvuSkCgJ1mJg9qg/a8zRorP1aK1O7t7OvF+N7dXtzueyMxuYt+KT+1378bzJ0K10rLDRTGrT3PH903U6eCtyRSDJZLkBuSohWmh9Klx1qDQnL5mmtZB95T/ret6t2SccC4x6E+9m83Z56e265B3H5oh8U8UW1dw7/DVsRWwkUASxWJ1GgqiMwQ1GdYTEdmKPl2MsJLR0zuwt3tbtnW77k0bo0PUIaUVuV7rFuet3767pMFzWYhUJ0PQ1H73LXzq/fhIN4BVj5SJq4tj8i0yJOzhq3ljFwi8/2LanCerc+37KeSMmlxaH27se+/dwzIQOsqQ+Qaqy7Qn/Hfu+puOqyQSsHcXMmhsGZEjMoDN5axpqhUllRRLmjTOse6Y257n2Qsqiuj9Y/bg6cfZTp3jIlocgo5+KHXd3f9KeTpupB7DIoQRaZqWhaj0JKXIWr3yyKF7L+6/W6d3cI7p3CdyLRL8bzHor9u9bn0q4DOOkTEjxac7YwjlKLvLKlOBnISFUlpgyVEwjEmkXXQoj+mK96/aRbfr7c97oTtvblh5OHgWD5+L/UcrFsJD5R06iKd+fHuw5cc46QRwQgZqUM9KEOLyYJJXFR3fCAfvH91qi777Ot3wrwOrknEqnUj8zeZ1dupbH4cvyR4gwQmKH3m7mep0d5U4HcISUhWBoKiCaleoxwpnFN8gotvfr92eXsZ43clJuP0OUopTff6ns4SRhREvMiVxvfkG7+SGQZw0gagRK0I6Cyp71OLmtUh1SipzDs+bG/i3VrvcnhFVzQO8YF2zg+GvnDuycVtFNx1CRkuSxZMnuGx83KKuJy6dLYFOEng4RzsBTxJG5aSkWD9SpxEjszJka3bZ2tvao53rt7IsHMWD3XLFHj8qvmwqjmm8cdu8JYLO5mqBX7/UM77dGBzBtxVdJUSAjOmSdEfDyTbUrkHSeoju+pvYfOsvTnTm3SeJgKMalDk9Gdes32VISUFxqgqDk6Hfjn/JJxEIhJhWEBUqJRNHEThpiJfcaRbmMZjL72OlOolWpBSCTMk5MxCfq6XnD1PG8kGWwhPMQMY/YqfRUdIZwxwzcaD8LCUhGqsWqphzShh/xFGvc9vJu+t76m6RWONYhUH4xu4zz14NwlgUieooYoEO7U6kIgL4nEMPZmZpi81NGmp29EYoZxR34+5x+HV/Jc0eY5Z+O3T6nngc7N0k5WopyhPV7kW3ejmpwkXg6j5KHJGuQC70mJb1yZFfUU4oqbuMNw725Ra+XExT+p18d8Fa6SG+fUPfXx3z1Ojl0h+F3BdCuWNF6ctFlo+u6mdX8aLGd2d18O3OkgG9DAasq43u2ts5g50j5am76TbUbvabicuyQNkL1cXhaxx+KRRz5bBQvB/r5uU1725wbpvJWa/TGvl5U8nhUqSkV/b4uPqbjNwrMkDUBI8XD9EcGSH8ICm3RvHP788VtUU9lgkr5K9wh3KHZI8Hkx6LFDePypA1gSW1BJFsMxALUHLq50oyrm9hn56976W3JATX9NF6fK8UJVi+RneHz9J31N6gq3kiCEBHEhGJagUh+JeEFl+etLS3xx0b31DwOqnDwkuJQu09neptyi1ro4cwkpYNbhUI3HodpuD5CJB1FZcGZdEotpAhRX9M5n5xRZZzGdSTmR5Qg+PnngVclihMgUcfRru7pwgdOkFcDeLOREcUaLjZRrvYyKFeGPQ+r+zjCVeB7VDo1399fZJjPuQ3h+Hzxz1ILYEVPPL1I2Fy6BRa/qGKXOnUZ56HvPCSfEJ5Q96jPUIrXSPqFBJfGKCpufJ5cOxeThkIbIsE55iOq7OpX3u+G9I9eO24p0zcmExCZQmpihUX6R5XZKe/BW1I0MRwH6dg+ofnga1D2U69CtyQIcIgN1k8pKyYgG5HSIz9r0nZ2amM6zxo6qeS1WL73XlxrfGvDJ03UisKUSw1JtoyqF98J1PG8kOFjmMYalkccRJqkRqyhvV66nayNa6GCsfIWniyGaLnJhAQ1j6zKiU3SG4lGotK4CyS4w+eqhZTyS4myiQXcV0Rua499end6rZxm86dA5hI+LhbFzsT3Xw7fLCc10/qtnR3kjAlk0dBXLBuEiyoZMjM17CiszPpZbr3fmnMJ5XuShi0WJ3uf3er8TvJ5TbpAhRL3Tz4ujOEd9Hbp1BvJCICjKBsSjMxMSLqAgImeWvMdu4N5WQrKKlSDMIAtFpW9P9qEcrxkQTNUNhnj++Hqs9SEHuiUaKDBkSyAkUCBNrITXUp1uNQrr/KW39bdIai6yxCxr0ObTV/a9HVN5JAyZmSg0LDFTS+L77gKypCbCPoguAM2kIgnC3ohwEqxjJdbFdT9fbMLzKKlfZB3D8hVoNMiDHxtFvrfs69Tf8koJ7JcYvFdp/rdr5fucPk875EgNQPhSMyfY/T0yZkM0QsY+n981HqcKo6hIbQ/mJA66dNXfW19kQDfkpzI++eOXnqRCLR+68xMi557/WZif14Tx/31h26VMHj+TqUDWOHp46EiInID05qSk6LFD719VCrbfnv73fJJwpHZSGvjvDJH1UcTRh6gDOOkDVeLY5LFIsoU6ExZe+8xjwnnzW6dR1CQ3kHh4IFKMbfPJ6d1IPJooEiZ99NxnU3ncJBHggguvNme99ItUQg/XVXd8nfqReJlU66bhF9N0VISEoL4tKNzHd1ZjeSC1AsaskqyeLI2xTKGF0Kno503CLX35kgiIpCS8PC6dDU1GevpTfJIFafTiQUvjk3189lPJEYIUgBCy4mUOEYx7K7FoPi1BC79Q9FOEhtHY0NTJ8Lpt+5CRCCpXFlDH6nbx9OkoCAh/DLBqkpJi6FOhNF32onTcalAczahsrfHPj8m6UEpDTFsbg+pxqcJCYC8GAiBliwZuFt/TkO8YvKQt1XhIWjyppFlGO5PYfckNhkLRbtY+6nde6kCIAlouimpQOVC46KjEF2n+IVtPkbm5qDUx5dWzfPMKkJBTi6QRxyJMjc4zqipUiWCiLqDRkPSAXugqb1Pifvu8MdUkIRdlDaEbIKfmN1IyIpaZGMWPbnU3kgWUC7hXkQKqDJNIpX0FbeeHQ+vHbj9eVYVIQIphxZVdAhZycPAq5OpCVGUvH4s0YxRVOhWVJCMouiSPmYfVw+97j6M1YP+0Ppz6nGltSUuZFjvM+ytjezhK4rx+IeibdWPk0BRB1MBZZNjyUxqiEnigRsqEEIZVM978nAp1JccQ7qTLiynM/D768aO6kNRdEsfyU+23/PRTySMG2TE4vIScSj1YTEPYxR8c27LfPJID91mIabfOEjFQojDqMbyQcItjqpEglDuL7EU5ZfioJkESE6rPUj8WB+eUQMsnDG6kooSJmme5610hxBEBT0NrQ2FwuKnRQmccqaGK2MZ7IPA2sZ3ivGNTySgt2j0Mo/IQ4jRziRRxG0nLxcSyaX1k9qePx3yArISU6hzEKB8JvfGTytP3Rjjp5jpAioOMNNZE3SWWqE5+xxxRju/wpPUYwnRVqRqaLr5cU+LbkiXGvajVOW5IFtAWMOEIuQzRELwvEo/qJFFlcxpDk4b7m+QugZ1IwZUmUbOsnUJEoPw2GaCHehbdIFMAq4oBAhh6RAkh/EBqiHXTYgWYn/We9u9i4qbchUjohNDelIvThUWHXhTqArXSCwD4mKyHhWqm7vZhrinkhVFIPwzCvpZZa9PBAo9N03Xd67nSH4xMk1zzExitqSgTKIuPRQoHrckCZCHXAdwQapU8t6El1Fp9+qnkJ3N+SE47RjVW+s+PnfgVMkRBIIDhjcydRnEe6kMgDBk3CYwaGuKVGH3rxUTqE8it2Q2Btu9p3vfS3JD8ZU/2opzHJDsBbB1OANwfL+LsaD+kVuwxMYIZ0ovxqbpWPAebGOjKozZ2yrndJQMRmZCYggyp2/Sq6QvBDBgSsh8FgO4voT5kkID3WY+55ULW4VYSG0NRUyVmkIqc9bsiEDYIK+rwfdeN1ImgoqQfK9VYkfmpvnrMQt14UtcVKlETLKZeizxnUkIUyI8zinn55IOsE87QyrERcXVTKd9Y+FIZwnefRWVIEOOIlokkSgxjN84SE4Qj42BT6hfU4zqEhOgLuGubqkZkaj+PK1ClZHa6Ft3c1Ncq3LRSCyhQaffA5se6nCSEjsxihzDqMigD7KIvLmRDPl87LJroc9t1O28kZNC0S4/U8Z5GeSRYakBDyuqm6pukrEOqEqCumo0OS1up6j3+Nzqd18hJpEhYLaG1++qlZNUDYZwYi/5khAgWdENggTRMOBgiQa9Py17+vTa74/acVN8JCUE2ZPar2pz03jeLckLxDQxIGdRdfG6Kbm4STAA1SkMeCabuBqIXOZIS6+H+ir07r7uuHvZGgKuNhkQrXhuTfscbgc5JgPxAQjdrPt0428q1INsIYFYOxFUi4yL4/6HDNDpjVW6vDvj9nCS4n1QsmXUINz53+pKQ+EE0K3IY3Xc7Pkg4wLmSA7h9UkCxeH5Xy0uaRIU77p2Prffj3FS6kgKA30S3bBRGea/IFN0ohThSYv776d6vKkYAYEPoNMd1hOMhaQmPoTyw0XnbpvtlXjPfIpBqmgZQ/6Gk/d8Xt2FOr7pEcELDwvsFGOnlbvcVNkPAGKGYNQciWOJkYXz5LijdFBSJ3fHsfcdNx3ufZIRTqyCW0vSnJ19KuSZEELRoaYzlunneVakKMDHAiAZiUakNDBb6eLeokOOXbfNe7m4qXIYA2yYWmnUfc8Ia7G4HWfJCSCrLWV+h6F06v0Va7pAtwGOVFoeBwLi0gQdTKtl7tPv9Y9i7328qbKhVn1J+9jk4Puipi2EojNhX1FvWx2RRAv45lg5FogeLnxddkvtdVVzi9/S7W54He+pGo8L8gRZ8Zxz78sp7JgYDNyl6L1N1e/USncgkIC0hqCGQqlKIPZkahm0nYp8Oi+Pfd76zDuHqThNC2N4/Qu6joah88JUwTBaUqM9eMHSUBcxNROhUEISwVUH8x1hDpjhAbfYra+SIRKpc+pMbNG4fFuSDOM8Jae36inB3qQG9B6mYIofIqsuH5jgfkOW0Y3dTe6bsWuO3QkRhJPZLNfkZ73d0ieHhPbKGNOnchpAVpUEoGFIJNElqkJNFvLc6rnmPuvdyUjf0g3Rt2tv0e8kHlC4M5h6jELeWPdSwC4ioShpl5iWi/yUXktHr9Q0v4P+Oc7byQgBMi4oYxMoMZ6+MlgtNIGfSB87jcghIWZsLwfB3D2UCJzxqYFJTa8ffdkH3vy6liAt3GGSvJ0pXlzVSV0yvFvL2QUQziVoYhvMTxfHjcsY16+Vbdwj99xsqvlildDFBTozfcvHRqfHMbiokNoAIA3iMfRjhXaUJxuEClPoYwvPHvneszyS4oS5nFF+qdSFnQ7XSUi+yip6j5CEI3cgc1mJoLI2mAKkXuZ1cmsVVKbbqrz1QrKkNi8yWhaIG9/y8bcdQkWhD5kCJapf4+sqRBAXcXQ1n0uLxB1gmDjGiak6GoekM2ra17ypCMkQ8GgUhi/7HxQop3pUr1JSRlxseochr1HZ68qZ4SBzAptmoiCAlEwLfZMY2vWJ4oW3e5CSDZUklXyUP49/rwkQgq7Hwt8sM6+fO6QE2AC2RF0RswpIlauoJkYr0nvw73zvHSEgBoWhqTLmI+3ujVTySEEQID3soU6Cb8jOpGYKSWInC49Clf0CFDr/CBY3TbhWukLgKoZEn7kdnmQqQ2kMrP+z9IZ1VZIFYAWwfUfDdiWEHCBpkL+4vFC/13s0Xbd+invqRFHUypAXvhHxc5l3gd19kJQi3Ea1Zief6hC5uO4d8gAig8xMDaREgVYRdBiiKFpU5Qo188hSlJ7uBU2pDwJI+VuUGgsrYVY97IQaPmWIR+y252RHu5BjABDIQegpIi1p/FJcZPeY4+NfJ72s0VmSVjyNmp3RqdRDtqQUoyLoa9ZPHh2wkOwJ+IIs0RBRUi6h6gQxoyyXZSBt7tLuvrzuu4e6kRRMKoUTi16iHcrt1aVN+SDPITCYkpBIxe2jz5ZUqQbwwGIl05GcM0aLTUXTi+aIX13OZRfV/tYU7rJCBRQCi7PNT/ih1FOjqm8kcEzs++xHvi/ZwOoNukC6gXnhuFELUUwvn4rkxGQsRGmW6bo12Id5UuGwkMYpDEX11ZCM54hUb4vKmyE6FS8IiyjNSubo1fqJUqQKCCYhxGwdCwHEO5a0pYIhwrujXT8e6KO8zryE6GiLdi+9WxlVHV7h6OoyMBgNFBOwuZdNz9yeHVSLwU0TIe1JQUECtxBSiOMV6g2/KkPwNKVqaYoybhBvZCQCwMSzGcQNuW1ITImCgArAnRsBDhJC5qdAhKXSXkUMO7HPX++MiA8WSeWoWT8W8X+SJIkFJDUxQpqbrZCjDuNhaponIkrJ+AbpulUGKdEgjPMtlF6jIuNCt6GyyCh00l7Q9wkGYLETFRpn3zw11+SAloAJy4OYeBBmw5B/wxwYyNlIs224VlfZwKmZIcRRaDULzV7DPrmrU87io6SQYSwSSthOaX4dhedD3CQaIIyFYIoFaG5ihaTi9zQdoq1EUE0PUZsbvuO3d1yFscCaNxcWRT799FzrkGWjFsgEvaP30PxqGyQAjYNIS5kZuIhNUWWNFraB8W6z3voq5GSEIcNiJ1UZP8cqArIS0WyBqfMQp/VSCCgLWVsh5NCtXEyVp1MfGFbPHd3vvkKQNM0IAroE9zs7dIERGIWTOKc/s4yF0DDCykBYiEOotL6WInk22mSyvDoVHtf2+jt06koBZmlIwKUex8cy8usWwnkJPEQLNiWRNIa9VW1uUd1IKEXG4VQbo3roCxQ5eDNOf3H1rpBWEJcSBDtOnbz1Ichv15qop2Td4SBzA2iaJQ8upQFuQTKMQ+MO9uEjcgonuT1JIamWQrHSCXA5DYuBpEDSAHmNQhGec++RguiT7GoyNmjKkL4H5AhogyeStsrTolCb0/1DwfJkWy2vmHnSQk0zTd1eEg9hB4ChvpzNHngY51Cf4+Sk2gFLOn5I+FFxsmmTyDEBOoB+QNEDC7nkOQrvd0Eg0RJcmZZj8njpA2A88gdQ9bUJBlBA17EjFnC4/08D/dDOhlRoYp0LkPhN0sefHyiBjIGLBHkKcQsF0Ra7p0KjmM6ecudIG9DEKrDFPINExcoLXCvUgSkE5pYJ4mPNCH09J93HZiE5jkiiGfliy/HxklFqjFTlJ6kEmABwwTQttLhZD0ffuOdnx9zhJKURrQm32MZukTSIK6dH0J+pBnhDCgjsyXogb36z3eu/G6kLIKw+MPiZOtqWg1U5+bu6QIuAEYg+mVA4i5WwUL3VdRfh3SE0UtUY9xXFuskXh9QD75CNSG0BgxlK7aT0L4/+RqMG0VSDwGg11CGajJGQfETnx7nyDgAWBUYBoMkQKYWsPsY729z0M3epEQS9GTDzExyeSNRcTIDPD5+pukD+BSS0gFo3GpqjP/SZtKJp0MhPCdinGt59+N1IPgez55+YnqScE+CostPnoi4izOh9Z8upwkNZPZiYwg6OSKyFZ9/d6kHQF8iGQlqKISKkSJDfrvQn/VfJB/McJb6gZTzJKz3RJ8chm50gjAOk0DQJg2iwZFadP1Cub50tfJFrx+gfCjm5a/DJPngc5IALQJTpEQ48xH8OP06Ku5/Pzd8yQb7NEp3xzeeEhnfgd89LakLgCtEBAhP5RBPt0cvkZDVHMbhJ8B9TpGQJcQ+OWiS4uIfpjnzI9C7wk4bd5bRZ086dKC6Hs5vqcJKwwEZYSoJ+Hk+eJL39zb5OoxTiv6lRkfqPyQlwcJc9NHnrPlSpA0B/FM5t0qGyvBuEg2QtC7B8Z2SbemrD+fHepLrxH2OTnpaaH09QpNIng5xeTHk+UWoZoMj3Te5bCSg9q2EkOIVrpClEeL7qM4pyBa3Mbe6Q+Tmbm3QkncVwdIlA+BAMBK7KAsL3WT2s7ntw+yNQHQUmQe8XyS4eEKFW4zPSQgKoQjEg5RWuh9Rnk6fJqjHmPhki1Qfo/3VIcwd5bEajFPRaf6b0cvlGKdx6SDK+dNIT4CqchCuTE1LzpO+bp1Jc/zIk1SaRkZQQVmSDrF4xIS44ui/nviHaqpLh7Fgxp+epGYRExfmTyRpFOwNw4UZh3dDDEndz50c5GQRQX6w/01HL5B6Erh/M+HOSBuAkBWJUPhBa7FZ1KF5j4d5zCQZ7svYvkLRmeUCxSc5yQqgvyADXBDyWSzEtfTkKKOfO86dIXPFQzQ+dJUpoWLzJBzk0XImgk0I+XQQde7TdHUJFouqMDu/wOXSAzg4vcY53SXGIYDc0FkSKcf3BTHLzw5+cPkgiY/Ulh9Q9zdSLxuKzLHp4N5ImALQH4NAKU8SiUHq1B5Tc8zLqEk6wSIec76MW6lRbamunTU3CQLOADIQQuErBJJiIWIU6JD3PT1bm8qRCKJomd3uUNwkNheibj6kEnB7EITwNVQRdQPMT/e9E+spuqrJBUDlpX3R+SEojeYw5+QJsCXB+IovmBEsWUPPIl326aGQ2KTNobNM8W5kmIlZAXQlblrpBYgnhFJoeSCn0XbinQXz7sy6OXSICllCm7qyTMbMZpk0gaoAWEbigJhSLJCo+hNidE1jVW3kYwkQQVlRZcugJON3fqQZYCoPMRsUxpbGMgbwDHoyZREQsh6enogZR+DoWtqRNBXNqjH1FvJMCAFdP3/D8iUBfhhJoNVJahLeJ2Bbpc/4Fjp13PkWCfUoTPcPKG478lovFagrQnk1NvfISADO2K4agRAbQoiH0DzPajTn3Ovn2RAFKngQLfkW3S0QLnEpRlVIMcBdkQsh4CtJRmQvBSkmfzMQtwdld0gzgiqdQYmlVk62QUYuU96LMbg+QNsIAP0C6JA4uo86qpahkmJSdOn8Jdx4+/npBWA/l307uIJ+eHSCTzJPD1KKY87wkrApa5WRGVLi6vFCi3D80B1UiEZJ4KHn/BuEjWDugzJBGhCmaIM03YUI/VGfihTzQt5XhIELIB/Hoo/G6kbGmOT7Xc3kgwgqi0jjehiWFp+1EMf3enyJiLkss59POEmFPRGXJNTdILtSK+JXp0yF3Me85qQ2kRx5TM826RaEQz3OEJ5JQPy1Yl7AZTz84ocr1jpEAgp1zPxfJSGbRmh5/ISSBjkCwimGj6dz6drDN1FPJFZMwkj/vTHNSMg7udvJLjnJCFD2Q3iAYsSNIYxQ3VTw7qQ2lygxZjj6bhJE0+rqk8JA4QAGiEFweDUTSIuXeaNKOniopDTsyRo5rS5AunzO98l8H5WNkVNOnmSJAXRebPieogIE/UVOE3yUItResOXSplDrsccwkBwgGRD2EhOBaJyIGkfcZOJ/JsY1beZ79yCrHYzRr5cTGbvffIIkH1CzrjEfUtjIiABnEAEPD2IdEaEVCoiRdX2oZa2FxdklAK4y/WsPqG9kfCoK4oER5M9t8gJcCjhTh+QYpsXUCCMBb686ta736kGcORmyfpCnjN335Igi2hRJ+Y1U4e+6QBfAF4G42HnxLxbihqmaUfECE5dIEVBUqQi5R5QnW1IdAAA4nayD6WwkIoIWGgDXK4mZLKzOb329/yskShMFigxqqkhFpQ8/0yaQFXBHE6Nl+NXOsQ1XrKkGwNnNEXe+QyVx+JDknJFoYhbt4JB670yakMMdDvkmyI+hz8JfT+TTukE/BRCsNETnG4+j6fE6j5mOQNwkRhxwgFvQ/JCTFn6Z+MgxATtELy9j6Jc50Kqm4IZE8SSfczuyQuCy5550g2ATMgDiLh8swurPR0+QtjcntR8dkgHPH9GL+ekH4CvrkA0qPR03hyhkJAShJTn28kK5BPHsbdILIH8WhSh3P05g+6Ho5fIbxsioyE4SFm6fIXgR1EQIJsotqvhy58jTpzGboSDxlPh4OkJYHU+FmPPj93h6OT8kQsTycJGRlOpAakHvESwd9LIkDxP58m7vkH0a6H+VlSV1mnvUgdgQgtBrKk7LkZ8+nT54QzoZE8mp1KHv+SSECkJj87pBnA8CApR+ySLJ/K9LYPkhxOfUckukY+iS/1CRRAV9ImTYnxGh7j+fG3yIA2KKbdktRPhCQlARQWhhH0X0ie/045qTkUSVNNCXUUVum6RsWF3LNd3v8PWLalaRO5PU3SUDZUKhOEhShZJVQlojYoLEOJ/H589SCjPmSEs7z0hI98VHTyBsCuDRIg/6F70L3OkTC4x1P8TSXUn0Nc86SwoC0fQY88ne245hKgaSf43UuNtOPNwkEtYs3rehpyfI+Dp1IXx+mRevCQ3GXMpwdIYgesTYb0CeiB8dHfjb5Eppz0M4SQFkMjICxg7nmAUq8CSu4/mPetfINNRyUnyRhXs86TAWZX7Pzum6OakYoofJH9nUjQG6hHx5OSfbvDuOakfuEsULYSHcjqCtlTB6GHd3Q9TqQeCBWPrwkoU4eTwkJlKpPDUYpkz89OkfIJ+B5t0jxLzppCoYw+JBT4OW1kkQtnvU3VKLWdM3CQagZzwpitT8g5uGSwPXjBupHwzYH24QkCyilP2Hdn1F03OyR8GrNM3Uoq5ubyQ2DuoUlFBGsg3vdJkvqkWV3SQqoQMnJvCQhhIvVA00UY05NDHukTiFz6jO50kYZvx9TyQrjIhJqbHVfzwOqkS0UHyH5K6eQ9ATpyggKYH0U4Y/FtSXjxXjUgVCHTvkDCgUMm6naPol4+k8It0+RCNT9Pr5CRqWJ4J87pKQhRNG4nn/FgxofQacY58QnUZCTG98CuJ3Ui4PMeoqQXQO+kgVCMfmJAbtE+m3nVSHJNxqUqMdIhx5+31CQHFEVB4IoTiy7nmL653qjqpAKhTj42PxNIM8yzB/GnSAK4DgJaUmLMUFaecVO43S13yQtMvToXukSx8nPRyEhpIZMZBVlyAfPR7+pfXqcJunhy6QKkhQJ7UZ6klUxpQ89IaRpFdSMZC8brE/Xrp/A+dVInWn6mLqkLbLvdfJAbsLlAoIhoK9oarHIcbqpF5XlGNfJDaSnY/O6QpyON4uiZUCvhXGDz6lt3pbXjJKgH3Q1JWJDOYwkBUWHmZKSdRTb8e3jpukHktrHSMmk9LckIlCjLBcvHVUPV1N2VJAFLTcHVIxCHY5uGSEcLiRUA555PloIfIuWn5EtFiBBzzpIgyvGPgmkBNRnIemV09Ehpum6qQQ/In3QkLScfZ3SD0BNS3R+8/SJ+O7vTdS6hO6PhI/zyY/IhA9hbEgzzJMQXwxPhyhkiNBq9Or5IxDufhnh3SGcHauufRHz5afqnnT5casTpvCEjzqPnpukFWI0rqkJ7h4cVKkhfCEjFR3OkMQONDR5BNFRUfJCg8JGKiTIOUWFJCUXAsqcUMKbqQEsfCjGskS4ux+HpBuALKiNTUlqUJdPDHMhCFIJB+HDEL30myROILk8cxzpHgAOmiMStxQsJ6e7Dl8iwSVRQzTZKIEsw/GQNsHayFIW2g5Zh6Z9uvUhIafMU/TSFh+H67pLAtFaPKTISuJ6nHLqkQHoItppGZjE+26VkIMxE52Em4uxx1UiwPJ9NIyU4ekL4kDaCI8fqjF1STEJCmzpoOkmaGp1dzoSCz6vk1C5O+M4RpuElAtlfPt1I+TI/G8kD6BDyUNtok8UKfPGqbhUgVEPLz56HdUkbKfG4QkH8HkiJyAsiZsUnTOg7J4+Q1Ap+Cwmx1Sqjxi50E0hhBJC16Cz7mD/c/13TfIazJOmTZCSA/TnOkQAddiuP/VL06Hf3NvlB2Ynk4kuqpCrBN0YlybhooIT4p/Dw8IIZC8TTFFfeeyQ3Ln1Cjp4SDXAAsWkMW1HtGfPwdOE3IZFxMioUeGZJksp75udIjkbTAbkKF6JM89UfTZ/ukaltMoIdNJdnLjOpA5Bg4kxbo8nQ+CbEPdOFSCHI+VmM3OkLJMgYv7vCQkwvVwzo1GJArILXTfK44hd6dIxPnownCQfhHB4Fmj9H1z9FM/IlZkZXTj7bpKQcJZor+oFlQm45PyfWVCWJj2OkiBzLj4avBy9FR8k+ZA9I8erwkXBa2LB48510VKkZIMySBO6pIRCoT55srpxy6bpRH/TSoy7pKgsEJiK+OgV0VKkgH8KhKJl00hLA5ERKzOmRVDwOj8h/WPdIy7shJIFyiYT9MfRVR258trItwkV9x+HhIMokXSGB7oXFSpUP4fJJhrnUgVcZLfZlDoaKjpLlkPjpGRjIJYlihT70J/u7vjbnNwkQh/UDzumkSxrTSDQ6ktvfnxzeSRBRH0yZ03SUGeOdIdSbtAZxQmnnh8hIrIFepDVqbppEwoKbHyf0nx3cdQlhcfxbUqEjjlsJKhONCRMkx88nTwnA5hLo3nltSczkFsJIheJQ4p3ui9On+QlSGkLbpJopoyB2g5rUGQ/iYoq8PlNwqRN1M6sc6RAQOhkgvQrA8C4uiqkNH+6qbc6Qkn4ozJF2d56QtC4/ENTo8245dJQQJppP2bpGiVBgr45x9uB06VD/uhKCjwkJ8G0g1MozoHTh8W1Kz/qUU3TQkEaEI9crUkk8hc3WLakiH3xM6UYenSBZQpsfqn085yQebr06Riog5NIB2C0zpAzz9Y5vFrpFZYfOXSTqE0gWQgtKYqXnqjOGY5t0vb6dIkqMTSF4RJMNDZ6iAsRhNR88PUjX0efh6SL5BPIHEFi08hFiFMhybqpbUhJIT8I4mkFJFO6nSEEM6hznZFDAqVImoKnDukXRyRRC1FfQ8RPJrd3c+c1JOe5/JD4k/KkHIGQQCdm9OWn8+eC18kDWIKbyRkiPRh4SEgEDLiAadRyC/4ej8bQSVKk8T+O8JB5IFUnbdI8DhtGBK4Cueuqc6pu7qkqqEU+JpL5z5/ukBuhmPhlgADavlcx9iGM3QqRBH0HqKhImEnxfB0gYgHjDTRViEftxjq18J5IKY0yj7nZI1ReCdt0gtQSSIUwnEJLMV/SY/vh8x51CRsZwMkOVIKYWO9RUJB/QlaRLZWn9V0CGnTgd1I0RnoqMTepEA0c8V6dCQGn0WhsLVJ8xhSfOfjXd8m6TAud6fwqpMqqyu75IVYN4hGoZumQ+Fcr7vH5XpzcISFx5Je6nSNTKowyEgRcKXBgJiI8fd6cgitdItyZ6QkST4NukIcTsVAEqss8c9Z3d04SK0/POkNSZNkgd5kncZ3nzMPTr1IMuLk9d0l6yskGI9MoMx/8+es75E5A5PWSFuMKg6QzEQ+ShYuYrraetdLCxN4yQ7OpEYCWvJOP8LdOB1UrQwknUHpDGDaQO6B1IaWuW1JCVwhKJlIjgiL6PIZoJuO6lZZJQZSEAMZ+h8fmgdNx1UisskYmUi0QSGKHnugdCdHLpD8s7k0tUeB7ukag5Fwy3QTQRPh0y2HPyIKbD/dIl0eTyZDGFmKjqEy7/B04NvkuSsdXPS266bw7pFoXaGzGj4+Xm6jp8kCdNjcJJ6dUjQEfQjaWfOW1kIUcvkvqY+mkJBB8PSJoP3IGM3lpVfIPJo7npGdyCoBKlEH1WFrcDp8kw2HpYHeEgRECoRPmpZFxatylr5GLTufkeLIfJA+AJ4eClDuufii5716W1I2Ucavki4/x93SCvEOLDyu6gVtuc5bUjNBBNkhYjN0koNtDVPmhoqOknK/CQ+Ud0rCvQQQd3Qubo5dJxZNNKBl4OkJMHAWKXZCBYehncc1JEPoH5bh4kyFKCNIRsAlWvpebu6C18i6KY+ndCRLP/K7pCSB8YeVcxeutitc+R9l0H89CWFaZyeQjwuk4UtvfEr571TnN1InOPRzwkQU2U6cJD4P6FM6pvdAp1KFwdJyeVi+he2553CWASmGNwlUe6R4vQwdOB903S4/7lrpdRI+LyFyabn1KAeIQl1E4SekfTnTP1LF5Hhr7pcKRDTmz7pJhZOnS+yMxaQJjybwp3dKgou5a6SbZGhfefIcfFV0nrwctdLFEjIhlb/DuqnHLpul14QWuk5Rz0hvDw94+Ttu7pD4tnCWbINR6HoVFSREDnk0lG+EhVl6FmBnnP+DeSYK+fc6SlP00g2hAU6tdT+6E8bdJepDWmkGiFViZQogeetzJIYO56UZE8YRqpyc86oSrulDwkQAq8iSj2Y9bhy6Ue7npH/DwkMpIQ9PcMQOW0tdISCaSA9IHGXomPfPD6j0JuWuk0Pkyfwkih6kMpogQvQ1UOe7qkaL/JFhlz0heaeYvfNNIaxZnBt0kGy9UoAk7cHeEky/dKhr8JLBaPmL4w9OlV89CXT+EhUC/1AdzM9T3NuxupB4f6hIxTeDpCqGaJkoU50Hg3i2pIk/o86Q1V4SDgBvqNPqa94mbgtdJAoc6Sc/CQnQKEZGg2R8B/iZyZOcvkYqXOqVCx00JDGD5cPjNBHC2cPjcO+Q2szrJD8sh0zpCDC9QCyVoB9BE6dOOakTRqhnyEhZQepEEZxXIArzPIe46h6kTD3zwkQJj6QlQQ2oIU/ggPQdLXzhJDGbpBpjLY1wMfBC5N4HVSMfh6bpVzyaQmRmtCnin90703DuPyJTk2O56SGFOkOhFQlgEn1znuPOpbCSkszw6aT1Due56QcoNN+rsvqqTzrG8la/zPDHSMjH46QTUEWFk10lp0wd6Tw+R+eD5Lj5O90jM/SbJwkJcG0FGRSVpjyt6DvzwhlV3Si9OoruhJ6akM00hSBHiAH1eJ/qaqD3ZCGeLdOkfF2BjjdSiN3fXd8kG8E+Fq0+0maQQx7cZxFZUlwa2LXPkShKOOU8hJhNkioMtM7soeehk09VF2SDuHvD55upKCceTwbyQIkEeCmaJRXGjNBlZnr5WSBCmIvW1JOaUnkI4S6IbIosfF88m5zvjdSc9OfPThI9GsTSAAfC4nl88XfJv+SAzfxNIsTUeh4SDGRH+Pi2LnfEzvXh4HNSGy4ZIgDUep0gJmhenQLuhN3hVSwKOBzUnkruPNwkIQgoU55DDuPeHdUnhR45bUoMyGIW388/wo8U3OkViymce8O6USVIwCjQHnCvOqc50rDy26bpAp6k6hIPo/Fd3Pt1KyAdOkoUnUJC5aBM49N1NukWB5g6SjZLkJCo9OhTio6QEpLOekNajwkgGG1FOmgqQd0EHSUEl0JIhC2nUVnQrcWwqRXUHOkNUJwkLozWnfR6BXU4HVSQHk3hKPdJCDiIGkmpoj84HVSK45UlB88mkH0CckA+mfNEfKlS6jISwV3SGIHIWn1CDOiPzPY5bUk5jndJyA94SC1EEP2KK3UhqpuctdISJ9NGRXOpCBRoXn0J71U3SMV/CDbpPMu6REFlD6pN6dIkh5OnSrZB5Yfh6nOqXLe6X2RkXoDE93c+6EJPRd0k6jwkJIKtCZn8qCEq1IWHwH0jFN8kGUDhXMTL5yyvD4cn5Unx1Sx7vCQfAr7Fn16Q07uOqkpP4nkLE6lA8+u7u7pQDxJxjJxi+oLXS68nKJcSD3NuWwkmIEPCXMpclH3JnTg6UCBCXMpc0Fdy2DoSgWy+yg0+cHfHSgWnTpfZGLSCDoTh4ScW9zm3S+yJQ2CvB0J5KgJXzy2pQ2QZhMfR5MmPY6R4geC10obISqt9D7J426pPLXHNSwSEh2Emf7zGac5hKy2cJR2Q8qnmKYycmh4SLEXqRiCn+EhR0g3N8J5IrQ89KKfwkUSEgxOYw590hXqSeQliGg+J5n/DwOnSo9KEkKN6Ay8PTvCSc94OlU3SMFCArTvbc7ukNaCCaT87pDGsoWOh7spzbpGZZ00kMe6QVQ6Om93jLSAdOkhMpAhg5eI+QTTt5IzIHdJCZSII3UYvqedNIalzp0nqJDYoqL4dMtg26SZF3QlUZCfCkPqXmNend3o5dJ7/Uk2dNINckIFPUdMgqEDupPT+nSynQkGuFyfZTKPCz2Qh8W1I9vPOl0HhIbgwRYhqdPi9N5OE3yUKYd03SeVzhIWxG2P4VNeq7lrvUjQa02eEixD3SXCtQllOc4rceg46qQZfhkkVd0mUr0J/HU9xUdJlB4QnCV53SJ6Oj1ZOpKUM4eEkEZCeRn5qHeqOXSMivG4SPjVINEtPn6Mp13QOoLYSGoPEE0PCQ+MZBrH6PntPTrw9Z6dB06lFiGJpHjLukG/lD4V2am5znVGRWx6bhKOzdIFqToEB5nw7+m787qgtgU4SFgfw8JGWnnThIFxE8WC6gaylFPTuqMK+Y3CEiwCWJk+N1ISJo6m3SChB10RD5rjxsxyecXfKjIuInj68Kk0TfXhPJBNwY/WAzCXTlXP92RqdbIuGCkx6pn5EsnZ4QnkhZA78VI20K/JrvDMbP8x8PkjwfzzqbfLk6HxvJAUQB6OqEgQKTNZkId/yqUNukZC/6W1JCN/gtyQQIJagVPLk2M+Hj7f3eM4OkZkPKg3UrDMdndPJAlQ8CuGU8uh4169U/MbqeS1HjvCdSRGjoLYSDHHJAnot8E9eufetxvJKBayDpwqVmjnLckIwST3CuWeBJdBt/qpchTzu9SPhl90gbY3CumehTfDupUFLng3UoGngthIQKoV3HkOfHV8kgRpm3QqScluOYSD4TkD4Pc7KTSDuLc3eEHSGolukLyx57n03x03d0rLvBa6UWZB6WH4OfOMhYCj7ltSiSvCQuhD0BJ9O+NwKrpCwLMDl0oqZBSmqFOep0MWukhXgculHXSFxReBDaTQ9SFdFCQKcokXp7Pc/4d03SeWSTqJJD5ZnqdVCT7TSjF0JF9FlQpupUVppYnkRcRVj26c26SYsTQl4udIKhpC/vmmc6Sdc6dKlHdIPxOee7+5PRUhIklq2HdKtkRBJPTUf7sm6WMHVSoSEkZrSej88dOEkxadOke2VmT09OmmnCTl+6UFEhqQoInu6E0x06R6/Usj4STi0hwk+EB86GOOoSchTLXS+SPh5QCvk3U6WX4Nwkej3SMhJD6ummn56Tg8y6iQ1CVqlqecDuEnD+UBrlE3p3h3Rm47yXDzCDcJQGuWHFHlsfApwkeLZcylg5vPOm6MuQPBa6XMpRBUqPJm4uKkJOLTp0uZSUCbrwTTMZctOnS+yJQ6U26EZctOqlAykajnTqycXFTJHiB3LXSgZSNyg7D5jMxk8gOOXSwykKA3gnHyicfA6h4SQj/uknUSDSG9MY4o7s8JIA790k8fCRRMk0YRWwhJ6DukSc8JCZPfIRxt0j75Jsksf4YnkeH0oQkZ1B8ZJj8nJpC0Sk7413Ju6URXlWSIpNjQQ0/PISUCx4SfGQxm0TyZ/hGdHeS25IIyGMSmekE8OXS0CUuhJCYyF4cfjz8083OWukoAlLpIBqk5U6L28lEO/PLXSAk8ZDflDWPsOoSgg7pHk/hIImLZ8yPJ51U8lA9OEj0giYVCCME/TPqDcFrpZkqrwkGcSL6fIdCeKjpKCTknj50jMYUKCGQc+cDt0lM4OkLB6Q2EI+gPQnTj3qRm9uHTSQ5Ib0J8+fTnTlrpKbhkJukhjITNH+7Oem6RkWQPLXSeokOqc9Mx+TPQFY6SgfzPZkj6iQolHPOUH3OPY7whJxA6Y908q1a6QK8S/VKHVCeTxbCR4WYQ8J1KAkJBwGqY+eU9Mnd02fIVWZI+LPhIxU90gmYlqefJkOn7vh+PqFToqOkLBBbdN0jMluPSBhx2TlgdxuTnzJuqjVeDpEEW/BM6dSGw0OXQkDIimVHzw4OeoUPnW1Os+SSC2enU6kakvIfJwkC+BGRKpzUbE6BRHn/GMz5zCRBFofc83UgyhI500heHhZwHSrM0zd6UQjOOQk4WqhXd6lwM5nTNwkCWCkCIH2RaxQozx6indzsbgd5JSQqw9N1SsMqDoSArgRhqZCdAyjTsy8yeeBVyTIU7pwnUh+GXB3dIIOKJR6LvhjnxNj4QrwW1N0hIi645qSJrukBRxPZj2Jp4Ocn9HUJDWFP3LakVtSBzif6dCvR4x7oV6xuEoJHHNSPtHWSBuBF399wdGpupy2C2Ej4uHVS7UjATtHqQeEVrjmEj6Na71LAy/BbCQNMT1TQTMfDwOoSKxa7m3OlElnUJC8Gh4JqrjX8kCFFznLaknZOoSD2JyCf1Dxm6BzDJIGPU3d0k5K8JB7KHTdBCEZu7jmEniytd3STqZC6cfHP8IlSEkBb3STmfhIhjl4c/PJHy06dLNkXiYbrwjR4pwkPi2Wb4SD0Jmj3p0E5Th4Spc5dLBrkQxNV8PzTlOHhKl5YokHsTdHoH5xKsJdeUFEgapRbPzMXSTL+EuokRRPeHfOMzx3ksIB06R4ykDWE47O/wiVcknXOnSoykRBM1jj84yTkDwlRlIKQnvw9U084SxeEnKJIRwenH1Q+ThKAeDp0uY+EsNX8Gh4fJ5JxZN0z0vGQ1E0fLXZJMi6aXMZMnE4QnEqwlSKUBqkZjmmnDuiVYScilAxkYhFs7k3PRbc3CcJHiyUDGUR0TOh03idwnCXRSgYyiUe52TMZuO4ScilzGRiUYOWqJuk4PB06XUSUCebh4GM4HeScP3S6iRmEXhBaoc245hLopQMZGoncg7JxKuSBoB4cculzGQ4jmmTno89GBUhKg7ulAapCYHGBiej3Rk8rlieQ5kuBjBPOEj6HulmSN3QyBjKnyTJpCVLEyfp+5bCVD6UISEkwmwIannXyXqUmUeOxNDulA9J0g7kFPSdyY9WST1KpF94fw+3CQ1D6R9NIQGZXPuhIa3yfkiMTMPuQ+GTcdVIyQyFfJF4kk1D4/3Ytc275JRckCfulZtMGhU0/cmg6Rjcngp0jMbjyepwTThKJXz0h8nkaiQPp/k01TySd/dIfZIIcK9J3J/CDoST1I+mkqK3zx3qRkfk9NIM1AfPOzwOoFN0jJBJ5JkTkx+qznoSMr+LXSfHukT1HdCPgc1DukoRHJ6T1Eh0M+f6f1CcFsJYQEybw6eR8a+6QnyV4HlHhTlsPCRJIHPTp0q2Qaokeego+J4NuyeZJOLJ1UuZnMISCOs/H7nh3ep14Qlwojp0sUzc3CQSZlOmPs5OCf18dTvCE6k9g6qSglHUJB1mJjh80dXh3wrZw8J46SIg+EG3SUkqQMGWktSWKnUtTPi3i3Dt0iCw5yZ0PUjQzhBzcJAPWDcaJuKq9p86athkz5UdIWgJV69SNDH54SCZgUUMwMoMwl9xAjnT7GeU+eSFkEK7jzpKYeEJBRA/lVGtZy1Qf9KPWRifbg6R9571LPD5IHmDuG4KMSJb3FpjUfj4Yn751JQVnkzpCumTVCQJmM5oHmCOstPWQx8lK/hK1ED0gghcYh5Fcu+HoVXqqyHh3S0g+EG3SLDODnSAorWr2x3fHNvKcJGKOcG3SQMwdIHMJjKQlkMjB3d67vCdSwWzqpPJchmHQaniwV5Ucbc3TpHkbjl0nBlTdIKgFTT4fQnnRm5bCGSPhSd0G3Sgz4LYSD2JnO58HZnc3BvJIAo+6EsJXhJKT8yFQcn7jmE8kK7HdLFMg+m0UznwTRg503LYSeWuOalhnCSUScZn5p/Bzs7m4SeQJZsg9CTim5/4nOXSeu45dIkmUi8SSeZ/0SYHcPkj4/dLBrkLolCTXPzjKkUsUSFwSsZ1NPBNI+idLFEkgl4+FTTyPFjpQGqReOWTf3RbTLXeEvcoRklOE8z/dGBUhKAd5eMiKOeHu/wjDwlluk6Mg/DnncfTJjEq5LCyR6MhfE185+Do9xTyScO506VGMhdHOdV0ycqwlgd3OkeGqS4mHQpzoR8PCUCxyaThqlxyrnvA8nnA7yXRd0uNUjIS51Ft0uWOlCMlJvnd03jOEJUVrXSgnkpEtBa4kzgthJxW6UE8hrCJYehBzozw7hJxXN0unkNRum7oTjCTiuUE8lBvBy2JVhI8LEoJ5abwcmm6LcJcWJQTy0S+QdM9GBUhJxXLp5KRMEnuhB0YFTJcrdLp5Esco54eEeedJxXLp5KlkMPZ4RhkuLEuSZDgN8CS5O75I8g7pQyROU+Lk5VhI8+UE0hJHvnicuWuk6u6UJDgi+dPBzoHpOPSkqCkgSchNwdsJOPSkpF13zJn5JpOdI+Lncmm6m3Sx0qPSIJBhSapnpJz0qkDSe5+U7uWukYj6T5F7PFc8fmmbdIxf4SemkLZOc+qmnkYivJ+SDusdh6pxm47hIakMj6eXDPqDdRnh3koofBuDpH08iUTqTeE09QKeSiVzdI+nkGYN7u7J46C10ooZH4yNSZUHY3ClrvDwkoFibpppH4yJprU0801TypRuR8xkbDZU4wydHLvUJKLgm8OekfUSJ7XyorYHVQkYj9NN06kPhrkUBs8aMeehOHh6nCWEDwyE6lWyBVmYd0XHMPB2SwtOnS5n3SDVU/HGVQqEOmKcJulAWZJlPdINmDiSPt7m8qoTdjbnScwdOknUnUJBIx+nieM4dNng75Nx06T2DqpKFJ1CQSwYDMSCZlB6m7MbpuE6bhK2DzltS0SHTSA2QOEzVHhsxOV5D54zqqkQF3Okpj4SA14PpQqxmoMfMhmY2h+eEiAhcekp8E0gjoC0xNDNlPAXIenQbxz/CcJFh7nu6Q1n/CEkAFmo8zWch+j9QW0gOoSemkSUHdILcBZU5AMrMaIMJvylqFt0oSp8gdoJPiNOvMgZToOpa9t0ooOmkK7uekCOCKMS0+WvPP57167neu6Ub8FrpCunm6QjiKZLvRTPd3rv7nQbdJOu6C10j6iQWtDULD0MKqDvVOzJJi10q2QVxKifPoJpsxuvDwWwlxZPHLpHjOEgQw1jAGgfh02dzlrpUFE45dL7IPzOJz1zhM9N3hCR8gSgZQkRVCeGPnCHrwWwkPh+5y10kyiRF3E3eeKjpHyyQQ1RJLqf4898w7qVInNppJjGQejLOerwyHw5d4SHxWcukmjIh7jqPzhD5kqK3STRkLimDvU8k5DJMnkLbOTP92QTQWwkeQSgSZC4Sk8z7vA6hLiu6UMkQzRO7vh8l3y+SIhqSfA/OEJQe50vkg+E1PXf4JvhzCeSx8nZIXwiOU4/PO46dLEEj2SSk9M48+cSrCWIJHskkHKHcfPeMsFh0jyeS4mIHgaDcemc46yUCuTk8nHCbud3RnBbCXK3S8ZGRx0000IlWEj1ygnlpPhmZOM3Scgm6XyWiTh02d2NpjqEqQShkjEce5an8IS6CXyURwh3QnEqwkefKGSUCSmehz2FSEJOFd0oZLTY6jz3cVYScgl00jI2nCE4yPIJdNIzElCDoTJMz0ugl00mSdCcO4kwhLivLppGhN8HZ0yduC10nPl00miY7D2Q5J8Jd8vCRMEj8hk8O3ThLj6UjXOSYZL1KTR88m8DmEvUpGiJ003c6aaEuelLRZqEMnUkzpOdJxAr43QdsJY6TnSKyuj8G3Sx0qdIgZ69c9B1HMPBbCUakfkQCZ6dU8c71KJ+Q+Td0h+bHj84dPKKDwkfyQrk+FA0G4zg3CbpRQSPp5JhyTc9N0ZwgdQlEWDmEj8ZKBLnoQ8Dw1HcJwlG5D6MmSe6edxJhKKGR8apNLHZWTTQm46hKN+DcJHwU+So2pN857G3FR0k5Z3QlSiROV9M7D0M7k3yScPEqMpLFTodPPJJx/4LXSPbIc2oQH0YOTeoQli506ThISKJknTn07umbzw+ThLCB4LXS5mdQkUshh5QeKlTdLlp06WGZ1CQol+ZdR07vWTybvUqFk6qRJM/CQ8jAmJSdQ95/1A9nr5Bt2SFcKKUdkG0Fnmp9rlnT58xuDm6khDz3NwkCnqPCQGjC+JJpzLOP3Ocm+eFYflaLuWukoT+EgjAP7midRMWarp8hjb1uStBz0lE4SKAQdCpUY5ySZ7G8diHwkhrnpRP+EnAnpY5Q2kzu+fPD3J8O50secukMAFXKw7qH+hbo+dH++R6XfIK8BXTxY5DTi3053ru+P9S9SPV3SCzAneLwuY/r56puqnUkz/CQNCbpBYCGMr9n4FfTOp1QbqbpJhYdI8nkCIjDG6Pw74OKdS4d5Ho90gqyGnqj/x2d069HcJcsccuk4apEYgx8Htwmm7p1UnWdOl4yGAtT139zlrinkqt0vGQNYPGUefA9TcDp0qFjuWulCMJB8QY6D+ec50qK4d04STRklfkIPWwyEFrpOQ90oJ5C74eD4Q8JUhkmTyF09Nz/AqwkefKGSSVCHced3d0jx+UE0hcrO7wg2eqbu6XqXTSIR7u9OybpOqXhJJDnvUuDQlIhxgeTVBbTpQqUg9ErK7oHbpwkmPS8O6QNEbfTqnndLD8nQkkNvXP9Nk3Hm3STPk7JC0T+ec3Eq5JMK83SdkiwTCb13eJVg3CXQS+SoTPgPvDjVOB3CXQy+STiX+TrpypCXQd0oZKJv0yacI1I8+XTSUCVPeEPCMnPlBNJQJRyZ0O5P3QgdQk58vkjI2PTh6T+DjmHhJx+UE0jEScz3h083S5+XTSUGzoObiVYNuk58umkZCSPTg7pzqHhCEuf7peEtEk3Cafwlz8vCSkneCaE8m47hLn5eElIQ7whDpsW0cwlz8pEo1cm+O6aEvUpKTTwbhndL1KTKltN4JpwOYS56UiUorPBtx06XPSkZ4fz5CXdKRi4/PPCWOkelHu6aEHOlh6R50uY9xy6WVI9I+zx9B04TTfPju6RJqVQkPgzfXhDppudA5hJOf8JUmkfEnz84Og26pEl8qyXEr3Td08PA7yWIZwlSeURLQd3QyM8knFiVRlES/g5uPo9A6yUSvwlUZKTfwd03w6hCUSzwlRjJkn9Mem4xybpEksdCVKJExZias7sWwKrpEkfwlRlImm2YmTTydSTB4g6R7ZGxNyHyHzwm45hOEsH506TtksJfiezpumbyUF5wl9kcJ+n6f06GHbpcPPhKGyOB/iik/PVh6dFSEuQDp0k2yE2HrqOohz/THWd0jxAOqlmyE6R/oKdGHQ+p5ndI+v3STjXITwEvhuGWOK3J/mZ45jpPH5zCScx8JCcEfxrxPCkUOmnBa9uEhXuSdPI3BIaEh06Y8QK6dbnx8noe6QKcm8JBmglCAak6eDi0/A6rvk8/3Sw9LglF8Ibz3Y9QOa6GQ+qWVIKIHtaGeUQT+Z4NwghlVSTHpEQHg8rw9z4UVTqHh8x8nVKB6QfBH0VpkHcP3TPu8PTqkeP+EpB+C26HofVwPYd1Jz5dNIGuMuIIIXcrhlQPzhN0ug8JOyQwBVxf3uw/NzeTo/LvdL53SF8i4PuggePt1N0MdUnIJfJJSJToV4D7ur06R58vkg9o01OPwPHpOfKGSIgeZwPzPdzbpOf3S+SSllV3/HFOEu9a6XyRCFjHJume5x7wWwlVTdKEJJD+dM90Dx5MVYScPpeEhbqqg6bvWHTpc9LwkLfqHcmHvJepeEkbnNw8Cm6XdCUgpYuPZXPNug6UHSkj11ep5LulJGaevXPZKFSkQQh3d6zp5QqUgohJ+oVNPNM6XPy8JD83PUedMxbqEoPl00is4d3eHj4Ql3y+Soc+503RgdwlxXl8lziCfG493dOEu+XyXEzNNCafuKeS4+l00sOKhN0IzdCEvUvCURMU3Dxm47hJ1S8JRErzy2LoQdL1KEjEIk6Hh00Yc8dwk6pSMVjjx5NNPLnpSULDzvDps8FsG4S9SkYhn+E4dPLnpSMjY8mPQcmycFrpwk49KSgIg2mnkue7pS1X8dk8bhKTnSMia6B6cMnBx1CXdLulpq7wyeFSEpSUGk4ThmSTHpOlpoenk87pQdJ0lBLcm+dy2pQdJ0k7LjnO47dJM6TpGJL9eGfDunSTVJ0sNfSb4eg7OellQkehJQNvPBDfnTnu47d68JJh8tdI8mlivug3i10kx+R7O6SccIV0087oHUDl0sf4SokyiJNNz0IfOmPOOXQliCR5PIkm2YmnBP3FOEsQyqMjMM/HObTwhLLkeGqRKNk56m88HQWullyPGMgyicnTwg5ybOepbksLJOUSDMVJoLcbgdZJMik5RJUaQh88PA7gdVJMHiXGuRO12fOenB3pbUuudOlzKROfhkehCp06XH8uZSNhbxP0+c/8dPG3SPD+UDKQ4h7PjU8x+P+Oxup1I8P5wliiQkhjPmNKMxB6zJ1U3+LcAZx0qLO6WGMlYhuY1HklB6puEqDudOlkZDgCLUY9PkEXhWHVLXSor7pYSfCRMBz1EGh3OIDsW1OB+VIZYmkpBGiuHzwXdh5tzb5UK8kyaUARp5JTzcueO8x83HTpU/ulkkAOvnyTXpE6EDnIPlR90oSRBeID7u7247rn5Hh9KHdIKQLp1U6B4sO4TqTqlCQtCJPIfXdc4d3g3Uj1SkLgNvoefmgKrpOqUhcCsynVNBE/Ln/CUhdECeFfn5vw7r14S4+m6XhIXCLNM+u/047dL1LwkkL059MfPOfI9UvCSQW/Tq6aio6pepeEiGXJ8QfHPhBz5whh26pwl3d0pEIrPzr53Ucwlz0pC2ecPvSapwOYeEnOlIKXDmEJepSLjKpvnBuoHLpd0pBRkqj7nd2SPHjmEoSYGyqc7HQPdzcJc9KRaqo/69J5c9KRaro9BtP3Ol3SkuJR9dzoJ/Bx1CEvUpIifx82ei26eTzJepeErExTcOnnA7hLn5eEkJxzznO8XHUJ5Ln5dNIfBFjzm00W3HUJOPy8JOE187oePcmxbD5Ln5dNLlBN00PCM3ObdJ1S8JQHObppk5VyXPSlhwe8E04twlz0pRHPE8z3j4LYOnkvUpRN3dzpxcVIScelJQJZyZbEqwk49KUTfwWkmdHcJSlESsz0HdPKUjESjjkktwlLukYiT8DzeOlLukYjgtz43A6hKXdIxVwOU0O6C2Epd0lA3Qpbk3Sl3SUDa7O53xxUhKEpDWatwTQyUHSkoJjqPd3zul3SlFpN4Qz53TqSapHpRanDwPY6aaUD0nSi049N3ydSTVJyaRJZTY745NWQw6xupJqOYSdCQ1Bm5B03Qboq5JMfk7JGJMJOfHQxuEkx+TskNZMi506TzdBupJhXdCTiTLSZDnvBNkJJkEnJ5GQ2J+7wPQnA5hJMhk6Mta8PlQycHSTIZOjIzZxMtycIQ8JQuToyZUJsTJs7vCoShcuYyZTwyEILXLXd0oFkuokyhhHMd4QnTm6OXS5ZLmMiWQMhN3oVkJcsl1EhsIcIuzwPlWpODvLmMjQPviehXe6aZbXdL3N0vGRoMaaB6Pwrh3H4Q+OypOK5QjIlg2j0XJpoXc9jdV6keK5Jk8jMZ+n8Kwr8HOWuqpOQygSZKQth9mY5yCZ6Dp1Duk5B3STZKIW7iTlHui8IHbpHhX7pQTS4XCCGZ8LCrUqfKEj4ItnyaZFWV3N16keP90oThKwJnTvkOWTd8OabhJx+UiwLZ7bj9zgd1N0nHpLXSH4hqf3UmLJ16bhCpOqXdIsCwP0mc7v8HHLvS10nVCUgoxjcfPTghTTc5uHdLnpeEgogqIV3fEK2m4epOPS7pBRB95/1jj/dCFem6nknOlIKMGlA9z06o9BbCXPSkQQpe+FO9QhndLnpSRok73Qd4O7k7p5R1UvXhKTCH06vBunS7pSYxx5NTnOgdOdLulIgGXo8ebc6Djl0u6Ui1mnd04enUdQlz0pD819OnDDt04S7pSH43njznHum7sbqUpD82o901dMU4fJc9LwkiEpBx7pvFx3CXqXhIsN67oTi7wlz0pPOD03TjPIHUJc9LwkK4me6DueGrwKeSdUvCTyhDw6bxbcdQlz0pUUMoGg6Zi2mWuk6pSHwmT0O6HimKkJOqUkwmcPHvmR8KdJ0oSoTHg50444p5Lwl3STCY7vDwMZwO8lLulRwPnQT0njjj+HNZ3ShCUsHJ8DzpjVlRcVH4K2pdNLuknN4HnTTJ03hL5LuknErUEx53UNwOsl00uelEnzhN2FWEvCXdKAlOmptPPIHUJS7pYbD5t0InTm4ShkueknCINuTdP4FOEvCXPSwcMyE3J+eccul4S7pJ1fTeHcmhBzcG4Sl3SMRurpm8hKUk425kz3wp54SlIahtbg52HeSlIkkyu6Z5N8lJ0jElnLsnTjl0pSUCRxM6bs9HUJQPS8JGJLT1ScfOTTpP3fJ0CEql6k6Ehq3pnZCoQkmqTk0oqPDIJpwPHLshLn5fJGKjMc3ncmqXPy+SGoxTZ4QqaY7hKD/CXJMlCdM5M7n5w8JcV5OTyGusycMwqOdNzpcV5dPJQ8k54HTpcEKl4yUB4itPU3CXK5eMhqYxO6EE1SgLEvGQ1o+m8Hc/PIHOS5W6XjIyL4ZN3fLoZeMopembx88l0M3S8ZRBrVB2dPZ/Plepp3NvOoVLoZdPIlmFGXe7r3fQv75oULZid7i3cl0MunkNYVaaEz3Q/Kg3CXQS+STiDTQ+cfPyFHdS4rul8knEJXPfOh8O5bndLvl8lgNs9z04FbqxuDdSPPnDwl00uFkeTJpnkLpwW1CpOPy8JOCxPUmniE9ODvTdSPD6XTSQA2+4/4crl6lJAIU5ghd3Hm4Trul67pSFcZT7pp4CuU6l6lJAMjj0O48gPTxxzUvXdKSEKnnoOmg+FOpOPShIrGF1HqrH+BTdI86UrF9x6FHsPnVVLu7pSFgiZXc6FeEKWuhLulJdJBDmYf0/XQTjUfkX5h0+zrJNwlKkR/qDyY+h5WfnVOPunDKd3Lcw5yTnQlIO4rwPu7oTycJul3SkHjOf9Qc7uOnLYSlIsMp53QTd1HMJHbpSLAyqqu48m7juEJSkhDOyvUPBuEJc9KSEcOe9H4ZjoSlJAJP0m7um8JShJCsz1NyebnHWS7pSQG7dTim6ZbCUJSQBFIUeTdNFupd0pPOIQd03GrwhJt0pUOfTQdOJVg26TbpSoTTkzu7DGEO46xa6TpSoTMG6cYzc25vJS7pYOcz0E2R7nHUMl061zpepcIt4ObTncJ43CTiTLnpUJmEE08MXQm5a7JQyXPSPBFaPP7nJ/A6hL5L1JMJnucemYneHbpfJc9JMJiDneFJyrkvkuekSQik6PeEe45ycJOJMuelAInXPQ57Crkvku6Sc3d6PZ8g26XTy9SJJPrwqaeabuKkJfPCXPSgT1sEycqQl00u6XNvBandz0Dl0vku6WE6nQ550XTw5dCXyXdLBvh4U753eEJwhLppd0k43uTO7vnTQlCTpY0eTJvA9h3CXhKRJNHQnDppnoHNShN0pQJbsm49kpSTmcPBNibMO3S7pSxRkM6bwnUuel4SjR7n3Z09Jvi2q8Pjpd0vCTn8x8Khh893LYJ87pQPS6aVD98enwkmKFCgP1BaodmfB7hkvUumlAPNJj+c9r3Y5uq79nAq1Ln5fJYvWQ8PU8lz8vkjxdeQ9RzaTLXQehfg9w2XPy+SMgpT3yZ7w55vO6C10uPpfJchZiaEIV4OhKB+XyUCG6E4c/z1HUJJj8vksF7mI1Oo++n1B3qvGIrMl3y+SUB+gerpoQfCcO70fx2S590uSZOD85Nnhg+qjqGVLvl8knCoqA+hB3fh1TvgrXSgf7pfJYFRXPeiTVHLm6lz5y6XyWAhndz0PRVqXfL5LjEfgSem9d1YdVLn5fJcY6hPO908gc1Jx/wlwhsk4Nk82mg92QOqqXP90vkh8FW+edNVPo7Pwl6l4SgCHIao83Sc5dDoMl6l4SoKk/DDzsr1ODed/h3S9d0um8JEkYiuvDoHeJ1nQd8vUvCVAhb3QbFd04HVS9S6aXMD9ZB3e6cDqpQd3S8JHxfPTqb/jjpzpd0pURD9QdOu46d6l3SlQNGvCnZU4VPG6k3CUujp3qB6pSlQs07IVA9N1HVSlIfIofPA9OEG3Q+OlKVIUx/wPU6E8OXSTS7pUex04Nwd3ThLwlI+oh3Nu549J0pHxIc8ehCEO6XhLulRomqDcIdzp5Lwl3SPqpu6Y9k8dOHr5Lppd0qVp23dPLwl3SFccMdOGJ5wc3CcJOhLukeEnA9A9Dpz08OsbhL5LnpUT2zzkyecMWu+Nwl8lz0qN88JwMXd0vkuek4S/cemeMZul8lz0uJeDq+cxceo5dL5L1JMcTyCaou9LXS+S56QHheHFcBXFJX+2blGivXWFlzzjXazDFjjjVz5pwjRSMzRSNDQ2VmRoRIiHhFwCsiXhHxhoRoZGRqZGZoaqRmpOTIqDFzjs8xo3KNmmv8nTPnnN+fvt+55/zuvb/zPu9zzn3f+7yH3gbCJzXt5wznuc3KxtrPgsjRNFguPnPz4kFfHDHvaBb9KFP8wstZWdBQCiTEvbdlzVvULLpYVg2rNZcePhwoKE0tqqqqFJcej4GYqvz4P+K01rXuy0nJVf/pu6+R/vCxVDE9RH7vpws/z/4Xr3BlpSHONp/fyQVhOYRM6U0DP1p3SKkxqDUXzxma6tYm9n3ttTJ8za3NPSTuDtYFfSI+5SqLffVMRIEZZ3vH75MQ7zON/QcZDI5QKKkMqFmZSSe28FB9Qd9vvfXgzmkDXO8Tf0dj94l9yIx2Hdb3qCXQ8eWH/TfoOw/sK50/9HZLJiMgN8g3NvHsUhm/kFPJO5n7f69Z9ME+vy3sjAitSdPvwF3pxFj1RVoZ9YKq8Uz7pf6bf6Lr/rqGtSanXrn83eKpN0/179uUz7uvX7pV0ldWms5dv2a4fzJo5xTvzMpLB+ser+mOi0v0v1LT33XhTFOnucc0eK2/7Q2TVoPKSH/j1pF4219YPqW4fef5vRW/Mys14vOmxean//1y6fqjuD3VXc++P3a2eM85aVfnbWv7hUtdFncc/uyDuSuFpp41AQjxHybvclnVh8GiHPTSE1LYGVqg/Mn+Dv61dQxqy+ODP6g72brEtbsjXNW9PbfuXevo7O5zvV/TOxI0/Oq/y8cRl4Lyt1tic/ozh6HVB0N/jmqR+J+sO9Ug5x1N5ckrG86/9eDxXt2asVKfxIjOwdvfdnVeutx1Y+DOyC13dK5ueGTF5OY921PzsynhWyZ/CUlKr0TFFlScVJ8T5bEkoFSmPg/faOjd0ZR18PanhT3f/ti4mNne0Tl0ddhkHug9w8lNIpE+DSZExlAzgz8O2BL69qfUXcy8ClhzS8jjSCVQRTVcv0q/MennP0kXqxrPj/y+Z+ns1vDenkt9Xa+rmULhT9Xou7KYmFgiMYP8+U2vmcB1sVE0NlRRuSTML5aJyyRVJZdifqs5dX1CTaA1vGrzZUR/2bxuqqZvYCgRW3WsIcQ1Z/gnPnVXNCnzaHtWT5Fg86+YFNAHGHR8tXJ1TXCbNrShoOPEVeDKWebuExWhDy5ytUEfaey3ji6WHyjfNCtu5/iFFPEOUYjJQeFLpa/X7v+l5V56He7vnN0HJGfJn2yc2/wb9ekHFese/JN+s+fYudPdbd3L5Js3nVu3HvnjGnjjtxDX020/R41OETLfTH96yNUWm7s27emg7mT/3tH92edKy+rv38Ld/vOjyxdWfpHLs67N6w+EhxNaxddxCsX7I4NVmQxJZHzFx+HT+2M6Gc8/VwkDZm42rDxByMwVVnIqKqETiiI+0CArl5fmKzh8fa2q7De4x6puH5y5oZTcqCsNaRXFfJqRlpR+nJz4UUxmvCBLlEsXs46ICggQT1IlldcCxUCDolwm5kDcknNyZfnTE5eva9r7nvYrq4zKstiGot3bD1FoSfnJKdj4g0klR4qZLCHnaHHRT4930jrp3NH+JubpgYONMDGVerjj8/xBROWtw2eq+lEVsn/7Tyt5ucdTowvSt69MS7iY673rdM74hz0ytD6bEL0mK+1a6PuEvz9bGRROD9z9+hxqlHdabHDOTv2UoL3w6JUvhRsuZV0d3oWqi/xk6K31SYzpUhS5y1X2bE38DUnnxQkRObZ3Ax5c0bL+7tXeV4+KXn1wZFj6489//PvG3fBjZ1fMvHv6QO9f59/46u9EbFQhaefWfesvbs9V7ItreoiNcv3c4/gplw59w6y8KmcNbFkzd/liCarZV2B2BePeuxD8HvfVvvz+L26jdc9KtoS8/SH5i6Bte+WNRayLOfgO67Y0zd0Xm+8BhaJCQYW6tu7bDe96WRq3L77YlqN98OmWDYXrCdU//qdv+MX3zfeu5W175433tn60LXLPobwi8rHUyDU+eKrgdPuRr8VgSQnoSYQL37/4+5fb2n3Bgdhdwv6Z+XGABl686/j1zqPZN9/tD38xs+S35YOIuL1JB9JJycnEHWGEfTnCSlFdFSSRSCBFfYdt2nHnZkthQkhgaI66d/hKvaqpf+zx/N1nPgT80Jb71mfrvsASEvcQ9yYlkvYlxu7E7yIfLZZaahWQJ42q6/TXLebB3mYJLSrkaxqoaW1tuXBl+Iens2Mz60Pe69nxfOpvvx1Ju4nRMURS8v6UpD3R+J3xmQXQRC1cVSmrqqk9re8wdOgbpCwKaf/hYpmmsbnDODT+5OndqdlF59kDARs3fRazLy0SH72LlJKatj9hd+wuUmaB9J6iWi6rqlIo1acaz5w5pawoyjvKyBdK4bqmts7rdyenBm7dHulU5pJjYvYkp1K+ioqNJ6WkpaXuT04mp9ELxBaoslImq6qGT9SqTtYqa6AyUXGxqKyiuvbUubYr/SPWrva2c/WV/NzszEzaN/G74vYk7U85SKWmp2ccorMA0FImlVZClVVV1dU1Cg+XygppWYVUKlPUnDx1pqXtUmfXWbVSLhUBXFbu4ZR9KQf2pR5Mz/zm0OGcY0wOt0h4t1QskVRUeLawUubZBw9UpbSqQlYpV8C1J9X1Gk1Dfa2ySlLCz89j0g/nHMo+lH348NFjjFwWh8sDBMLbYGkpKPV8Qqm0vKJC6mkVFZWeq7KySva/Jq2GpJ4YEfGBQm5+Pic3P599PD+fW1BQWFRULBRaSkAQFHtAykrF4jKxpKysTFxWViKVlpaXl4Jl0lKJWOyZIiwVgkKhsFggEAr5niYQ8UUCkUhUsuZwed5xwb6ccCKUkpKVMz49cb9FIJJyqGTj0LWuGk29DJIWbHkTS+FRAfng5ZG7l40n5LCwEADyOTmJKfv76Ug9JIBVkCuMBmHJ/h1upSDINhr5nD7wfGEf+4OHguq3xkitC6HBq5E60oJCEjqy9x+tmMfm8oOjUFpnuF0ZQqTws+KZLJUG+SjEz5pM82rum5je0XUlN/Pb7/oJn/H86LwMvKurQ7WUsCaaMVlIz6UfYubxNvm52Nn9acNZMxstFtICbvzv2lPJPb0RpAgU0msD/smFuiFbd//r3+lCeMvBEeE+tFD//PenB5bDvixN70w+yC9i8bOLvn+OpYanSUeN8ulxA27JDA39vhXqgZscF78ftd377t5ElbX7tj4M0kk24hdBWk5KlMgyMvlIvbSwOJmXD4KRXRHbrqYiEHT2oiSiNRwTsnbjme+E+paW7vs/jf/44k5HZ9trFx9PTER/bYdkg36bfEkJ4mbHKpsd9P8ujMFlxyyFUXLaKOcv99W8HyjHUPndiZ1yUK1pNU786nQ+k75+7VTG4MLatM/vfuAX7V1nD14Vm8DxF3E1Y5xn9s6CpPOZwKEhRUMhodUdTTfAtonJxda7fLiu5cZPv/zgcPVM34KjMJ1eC4+KWC3hoU/K1ylPzj40UnfhvD4cMxUUFog5YE1dGVhbXhjiXOpSDqaFdPxCKJOfbDN3jbp+/WVowHSW+e6p1vfEO/Ch27y8124/mJ0tKjvGSIq5rAI5vOJ2sUwmLBSWiEVyLgjQ0w7rc4yeeGi1qh72jk3Zb3Z39KpK8k/WldLJwds/9nk3aG8FmXqkQF3BKD4O5BaUfAuWl5cXC4uFpQCYkd0X2W75pLK4VM7r0v66M+723Mjl3vJLRnlZ8BdfpE4SAlG+hMhvCAFwc2s9Xwxwc0tO6CskZZLyCnFBYerwhwvNz/zz7rQJNpGP3jBPRBVZEaOXOx5kXNK1LYOPS24R314fht9NdCf957n6z9unpMf+fHX50OKLBWhuf+SfeWW7C1J0VDOEvSYcQPN9HsxA38VVv/nG9X+yrifkxdZws85lbX43hOR1AMEISYhsPuhdGnfnr65Z7IxaeltclmAFloFlRH7E+3/GKo7l0080vHJEFGv+9dUHlnc24lbMWLRXxu/TdnyzfeDAm7z6ideyd3XG1xua9/w+PxDAG+9D4GVcNUI1rrdZeD6Tn/w3OCHF7jg5+cPf73Nm/6I0rCAUzlrmlNPd4tzhRsEIRCRkOyyzgT540axg/gM9WzvTFqjXzQ2YKAuP7oGmhhEnGh3ebR/17lZ1RHk7+cZVPtPbpCYKcxN52yw/ZWrcMIf1JxmQxjkV7xFex+zo60bDsEtvo4TPd5OtUybbfCB12Wxcodc2BgQsCjLwATaM2BGoxdCRS1ymuVuzhEfoAbfbtpYpQppmZ9oQ3u2SGUJ2vI0rgwAWFi1hQ0/qr1/6dH35xp2XqocDc2Zx83aXg8PQGuZtpEaLhElDwhaBNMu6+jlydMOJLkcvc7WI5JBOWrnJjeIMStUa2QXOK+qeXmj+c2Kr8vDxu7ihV2bpX7SkTEPYEULkkn4s0PUBwzyx2kuy5oQWU/wzHs945gC7dWOiiICAOIBl+0P1WDrZfOCOI7d8Xbxg3R/43GPJX0Xg7EQXBZQpXJfLB3AuYnsfY+KK6B3GoJ/YNM2V8RGLGfUfoUwrEqaRUU76RezJe+Ldxx8vhynfQqQnxO8hbOjxQw+GwIBiTIOe6IgbUsGQpkGQQudg+kYXk6VT26goEy94wo8X1L3ZcaHHJt2WUxuzbV/eaZv5eFL8LuLWFWuj0AnKmYUuRVoozkwUg1KpBOAxqTgvb1yCdMS9YmGqjR1BafZLnh7tam8sORC/+e6yEXG/t5GbTooMCMSGxCVkiBv1TVoJhy1fwRHwRQDI4VAJ2EhSjqB5ZOr5jLlZrjK6UBPG8/U1AGWrPHnRHIBZ7AUStgWGReDjSdQcjlSja9MqJOJHPB5b4MlcDiPN85oJarqsTsdoX6/BNOac6lKryvOT7vPhVSoX4kkfRCPiCQnklLQcBg9UaduaGiFwnsPlAjyAzwOYDBaPL1G1DlpGRwYGus0D1j5Do1ZA8X9+z7GJ1T7Qp5Oysyhp1CxaDovNh2BNU6MSEvlzOQCXzwcAPiAQiMRyVVNHh7Gvt7vP0K1vb9JKOckR/t4BYTQBDMsFXA6DxWAyODxAAClgtVImAXE8wGPLF4ACgVjsqYOUDY16fZte36Vva9So5CIONYFAICRnMTwO+DwewOO9lF0RKJbK5RAIAnEAH+SBfBEokoISuVQOq9SNmgZdY6O2QQ3LJAIOg07LyMimM9gemp6VCkQ8kQAU8yWgxCO8AkGaSCAAAVAggTx1AARBCoVCLVeqlAqVXC6TgiIA4LDZHBaH/dKzhycgBkQeAAkAgnyxR4U9aGLPrUelJWJPGeBBgCCZDJJJZFIIlIg9Ii14afWSPZ8PAgIQ5HpkW8QHRR7KnhEWgCIPwMupEonIA+HpngcxKPYgijylwUu2nu6h+j+PLwePqWfwIEgEYFyAjk2X40hhOIAaQsQvRKAwfRxYzgwhuEYmBpXaZkghZSzPTFOYZKDbYn4yPjii1HnkW8Ris2hReGI2Ak1jk5ygiYZH6EAcbINhA80AADjYOyCUkBC3CsAKIDea5AzTLjmRTkDHRs8FtvJ5ghze6kf+eNBAMmLwBtCJosFhLjAM6zvupGNgyBvhw76XFu58NuBNYKNICHoYDXQZw/C+cNRGPjWbSqZw6E4HjQagvCJoCO8FM8mF7hY06WNtgE2jaRZ0i1oxA9pHz7tu/2KkNCVocHSEAaFB6REa3QKBKU4xE8h0BosVxzKrA3QINj5oAmkn2WwRKpKHuMreNuhtnZuxO01t1+DnXxOweJ2E6g6I97UTkQgdyWm1WTXInCluBldwj2xyjscbTDiUyenfTaKTHUiKG7AMOJxz0+5H5oErTc1PhGuZyDAfLQ5JR+ANGJdnf0ggCcabTRl0bp8vjYgkWUA61zieTfM2AmjM8ya+2uB0IVfPWY3HPzVU+R5D4lxhC0yak7WOizX5O+lOjQk0WVDYvqy4dpKAOqrUkDG9cwA+ZMbzD8fR3KC6dXRhrd/ccK/ZOVT82j+LOpOJNbT+m2yjSSdZQki8cSj0Et1hozK5ch6g1IEAlwsxeucE8ALJ7sarZfq2Jyj3s2dDl7tu32ogOz5BMY6lbPiIcCBo9Qo0O4GSTMRgAmaVohw6o0+ilLI5fEgCmQABEybGd1NtalWHo7s522idvNPTYRiu+SZRaqo7GvdxPGH74gdBWfiICFy8FoDpzJwcYFIhg3LYoFyilcf7OA0IiU+cRNpoTAlDTBsa5pbOt9QdH7ODx99uxznRkVFIZ1QCritbwUzWKxQAO5mtsWvl3GyRUgaqqTM0pNF3AU9qEq+COCgQ2zapXqg/BTNCT/RAobZJzwFgx79LIaFRxqhQCZ5CM8IkY9jCNA/bN7Q6wom1whFMYhu7FYPxA1nh7dxNctcSxQLQJSiguzivm2UGeyqjN7tDyPN0SOe0m1iRcIjs3nICAeUbP7HK30EeZ1oCgGWGrzNcwWmSGhsan0BkeO2+lnnkfNx8yvWb4zkohzzwmY/FTQdnsDSLsXEMh6JMPunOmNc7LZDejSKZ8CBKM4DWpklXrEKEpXXg/PVEMTYtvoEdGGZCUsKaRrJppjm7D6jF63W+oCcQMCg8zanz5D8NAdvcbKcTDyNgvElvcxttJhPSbsHjLDT2DNPoAhf0bJwvBbbAaJhtwIU5w9A2gwnWuZ0g24D22KNBFA7thO2AwQlSLAadj5UNG41k72ZA4kSgkGyXTu6gsz3O3Ca0fQGP8JCluU1uNkGAnUaj8US7SYcwgTDGNaddMoXgQ7ThvQjHUphyED+gAmVwghMX73CROKIIf5oqAGE34N1uGj5s3ErSW4hdj6xskISB4Gl2M4rtM9XFJML6QBtkhYOblrFQMGGMbVlUMqjh+KWBJaOG6z/dHqLlRpjsJCICb+7WGc0oL0E8DoXCkCDPOu1EGo2NZuKMSnoav3UGFvu6wtkUIgFkYDfSLQEhRhzeZkIi3HQMdc7iJDqdgnHuDIKkiqAZIZCsb/cPsCMxRvYYOkFLySZJx7nyIbNNniUih2GwZvISgr2Adk4v6d0QTTKj14IqDUCig/4qGg6lA50qggsOs6M9eq5abeiw0mdTGrxXIOkozLKMEoULdVvsGBeKhsBYVSSkl4PuESGPDDGzaRg3aEDpiBpcAMomJ1AN/9+r1cJGdl1hgwLDlbqqCgIMCgwWGCwwNAgwWDAgwGDBgFU1IKpeJSedtd//zHhH0SoasFKtKGCAwaiqKoMFAwKsIoOqMjCIKgODgIULUslSo7bf951z77vjn3ajSDlrz7x77/m/555z3l1vH2/8Y/mnr373ZD27+Nt3/Xrw9y9f7D5aX19/9OQ3T/tfL9+ejF/039zsD/dRAfcHzz+6eL/Wy95vZRsbN2eLxeXjp9//9S9fHT3/1W9Pnt8MPjnJfn3a33z05MnW1vbOs35+vHh7Msvz68EAvur3B7vbG9s7/fpsbbe/fnN9cXF188PN2/nr/Y8XT98/3sSGf3yzzHd3dnYBm9t72fzsGslkf9HrgXiQgc3eXpbNzt5v7n7/3bvLq2+vri6++Tp/hpjIzrJsp86+/fNrIPW2tsAjq+en5+ens8GyDxgMhoPhMKtn0/nyYn197fLyAil2uTyZvtj56Ifry/x8e3F9fTGfZVl/b6/Xg7x6Pj+dz+tsTcKH2XA6nM7qxeL07Prdu6vlN2fL08V8lg8+2d7a2Hy3hpfT2ayewlOZoK5ngLrONrJ6MKgxhvDp/Hi+ODs7P784XywW8zezcZ696D1/tgWVe/2sBjXKNnCJLsiyXoZRNqX06fFsNodap4vFcnF6+uY1ZodZvwfo9zLoCXTw4HYP62xGPnwwTtCFCtRz8JgdkxOmMAnTAP26D1r+DKcU6D8gP62HbGPwC2Qj0UddTxlZkjKFTEmCk4ZoVqhCMOGNfTXBopr3CTahJ300vo6B/QSUumEXZODTVcCu0H1wEoOGE5WW6grg9G3b1IVTu4CmArVkk7wh5sh1A3XFySAevQ1WckmTGPIlteglhJRAKsWoaUjd1iWXIpNqBKHAqEZtRdk1njuQiXWLBfcGTSB5W0nzqh61dVXoiiWSyCRTWvQAqiMnlIaoGTlopKE0gu2QVRfucsfDA/xUViUNHJnu0gFyXaLxbEeUgecSqM6AvsckGkRIg08hoKRs0kh8AsQiZ7gppScD3lF2XuNGJrsQgZoCEay15dGMuH/uw+5xFVpqoN2hG1oFQOcJba9TJRo4c9FrbNFlQWDTDfYfv+azQGTWY2cVVniwSNXOJLbLGLgtBK272AMMbCWUIUSXKsxS+qh8dJ0Hsr7lLc1LcXsUi2iXNjBA4kFO3uPCALcVIETfJYOHISoeHlcM6IAO7JDCZKL+LQ0C/u2ZYL5vYMg4cTKiOwXQ+ZPQB2XN/9p/cImqRM3D/hmyL4ibpRIXr7VEf4ky0yhYIRj31Vjwn+Y949ls578k7B0thWCyKRnmnK0IkhOYCk5Q46o/ixS60GFObdbHj0CbfCUMAn1wWCc4PAWaSOKLqfyg/4pce7yXPJ3hpMlf/Ui0d7hL3hEHeJD+HuLOhgC3CPVwL6HBA0t3FH8I7qX/YOoPhM/1GS1LoiixPkbrikM19zKO+Y1MaXtNPixtNlL5s2dlZqEi1+eVblGiUS4M5Mj/Lr8qUJyRFDBGmm49T4iC9Q/lG0mUSRnpVIA61wA7xE6Ro4FQ8FfQCGm/Mc7BIhYGqlQWzahkqQAbIQQGFeqs5ZTO96z3xqYkhZdSKwJW0p1cOEXBAmwnyAH8pKK6DTKTWcLxfiehrw5//yWYQsk8jQA5uIOqsHzo9oWDx5WDvGnHnKb5qjksebbYgakCTRLzDSd3pWIcPBSFMduKQRdMcTkEmqkattwm6Wj2U4QCW0gFfVlFISRXGRn5dICt8KaQhiKGbCtLtHgIFfCLGRByWspRp6O2C10Rx9xsdnRWQhhLY6gyUkwFD8DNChOp0xSiR8/UFqPmEE1kPg46KWLATC0FdZUQKFaX0AjjHE0nhipI7M7Y4o2pDJbx7NvnLuOOmUo4A2g5S2Kpr9FyKKtBODtUH8WtE44FmgoCu0vH74LKUeyY2WpM38IUhmao+djzBA6pUBjV1BD6+3k0btbNqb02x0F/c6r7jwdbval2Jgiyait5HEIg7JdzgIvHlgGtWm0W4Zf0MtT6QduDUJFiHVRRDPHjjYSZCC8LS6lMS370/ctLv7sh+DuwtteXSG/LxtgbjzBKve5YJsVZ2kNsUSKnVaJ0GBgHo4Ju8e3DDYgE3TFMp0PiizKZYX1gSPpMTVsBJ07EEyuOEswV+elsQp247IMhejDI+5H0q+L/PzURUoIfDSt90M8K//HvEBhenUNqDZscXJCmdM192h75m56OHZM2ziXtGbFmqNQgGat+W6Ou90xB/tm/bv7oWT09Okim/GsGfw06KHjeSxzrUn/MIBzJLxBZE72ImWxTnKm/AgMvYDmSMhM+5ptxUx02I/UlcU+RwEsm8/xwjPpfoACFgxdsLXO/E9B7sToZkFjnUheHbTsqD6Q7yw34qgCI2FxYFYfMUKaolzBUGdU3u0VgJkWS4v/JFM0k9A8xAVTDtX8fMas2h3KWvzW23d0LoTpomwJFqB7bnUJC//nwn4+P7O9AIITUKDchz0awC422slof6w9MGrYTq1JdAfZ6bJbG+GdyDgFi1wm+HnJnpDdYKeBVcVBXr0x63pRsWGzVgkgFm7TahnughAENSiqPUwkDx9YJsYYzVLRgoZZX5UTs8pGuWHQDYGoVh69kl02X1aQ+gJ/pLvJikfb6D0qm1ZwFCqGaj/NR+4fJuHz5yntUseXViTmgqFvW/4p1r0AgYuqgPGpRyeXZvKiKT2ef/eKXGBYThCM6YLv+gTyGBsJX9b8oYU49nOQvv2C1HTaIGvQD6BvQPjVo1BoGcZNP0Kiog7Iary6ZoUMlgIHHl5OGvY1CElqQHmapGWqbHEZbBRO9VUQ7RRY+6ErHmPtC+sN+FHg2YFOEWYkTYPrrVVk8pBxJEYFw3+E4LyYlDptde7Vl0YJRDuJ8MrLwtrLObREP9gZUoCwR5m3Vwp9wxSi3JgbhYSpWpTpIulSF/Fb9Z2Nowau98L471H/2JsxPOmRs0I3eUpRXfFYzvmyof4h1UXGlOmttveRb/IaItxsFq4ZKIulBcNa6/eSSa2hIzGjWjZhmZkCgSug9OXnmiyhlyR31bVyhMbr4HZLwCgNIL5QtXIGOwq2L7GRlSBxdx6CrR2+nUgaRX/IdxEa/mllavWNxhDhlmxm+4mL65nUXukWj6WQ73G26OkgXAlVkQzCEhxXoDF+BdPw/tf+J8F8VcAiX";(()=>{let i=document.querySelector(".h3-stage"),e=document.getElementById("h3"),t=document.querySelector(".h3-canvas"),n=document.querySelector(".h3-track"),s=window.__loader||{set(){},done(){}};if(!i||!t){s.done();return}let r=matchMedia("(prefers-reduced-motion: reduce)").matches;s.set(10);let a=null;r||(document.querySelectorAll(".bld-side, .pv, #bld-canvas, .leaflet-container").forEach(S=>S.setAttribute("data-lenis-prevent","")),a=new Xu({autoRaf:!0,anchors:!0,lerp:.11}),a.stop(),window.__lenis=a);{let S=document.querySelector(".h3-more"),_=O=>O<.5?4*O*O*O:1-Math.pow(-2*O+2,3)/2,N=4.2;S&&!r&&S.addEventListener("click",O=>{let se=document.getElementById("intro");if(!se)return;O.preventDefault(),O.stopPropagation();let ae=scrollY,ue=se.getBoundingClientRect().top+scrollY-24;if(a&&!matchMedia("(pointer: coarse)").matches){a.start(),a.scrollTo(ue,{duration:N,easing:_});return}let ye=document.documentElement,ze=ye.style.scrollBehavior;ye.style.scrollBehavior="auto";let nt=null,wt=!0,Qe=()=>{wt=!1,ye.style.scrollBehavior=ze};addEventListener("touchstart",Qe,{once:!0,passive:!0});let Tt=dt=>{if(!wt)return;nt===null&&(nt=dt);let Le=Math.min(1,(dt-nt)/(N*1e3));window.scrollTo(0,ae+(ue-ae)*_(Le)),Le<1?requestAnimationFrame(Tt):Qe()};requestAnimationFrame(Tt)},!0)}let o={url:"https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&w=2000&q=80",w:1600,h:2186,f:1570,cx:800,cy:1010,focusY:.46},l=document.querySelector(".h3-photo"),h=document.querySelector(".h3-tiles"),u=document.querySelector(".h3-front"),f=new Promise(S=>{let _=new Image;_.onload=_.onerror=()=>S(),_.src=o.url,setTimeout(S,7e3)}),d={s:1,Wi:1,Hi:1,ox:0,oy:0};function m(S,_){let O=Math.max(S/o.w*1,_/o.h),se=o.w*O,ae=o.h*O;d={s:O,Wi:se,Hi:ae,ox:(se-S)*.5,oy:Math.min(ae-_,Math.max(0,o.cy*O-_*.5+(o.focusY-.46)*ae))};let ue=`${se}px ${ae}px`;[l,u].filter(Boolean).forEach(Qe=>{Qe.style.backgroundImage=`url("${o.url}")`,Qe.style.backgroundSize=ue,Qe.style.backgroundPosition=`${-d.ox}px ${-d.oy}px`});let ye=S<700?6:12,ze=S<700?10:8,nt=S/ye,wt=_/ze;h.childElementCount!==ye*ze&&(h.innerHTML=Array.from({length:ye*ze},()=>"<i></i>").join("")),[...h.children].forEach((Qe,Tt)=>{let dt=Tt%ye,Le=Tt/ye|0;Object.assign(Qe.style,{left:dt*nt+"px",top:Le*wt+"px",width:Math.ceil(nt)+1+"px",height:Math.ceil(wt)+1+"px",backgroundImage:`url("${o.url}")`,backgroundSize:ue,backgroundPosition:`${-d.ox-dt*nt}px ${-d.oy-Le*wt}px`});let mt=(dt+.5)/ye-.5,Rt=(Le+.5)/ze-.42,Xt=Math.hypot(mt,Rt)||1;Qe.dataset.dx=(mt/Xt).toFixed(3),Qe.dataset.dy=(Rt/Xt).toFixed(3),Qe.dataset.r=(Math.random()*2-1).toFixed(3),Qe.dataset.d=(Math.hypot((dt+.5)/ye-.5,((Le+.5)/ze-.42)*.8)*1.4+Math.random()*.12).toFixed(3)})}let x=new _a({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});x.setClearColor(0,0),x.setPixelRatio(Math.min(2,devicePixelRatio||1)),x.outputColorSpace=xn,x.toneMapping=Cr,x.toneMappingExposure=.9,x.shadowMap.enabled=!0,x.shadowMap.type=Vn;let y=new gr,g=new fn(32,1,.3,900);{let S=new gr,_=new Ft({side:on,vertexShader:"varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec3 v; void main(){ float h = v.y; vec3 top = vec3(.62,.64,.68); vec3 hor = vec3(.82,.82,.80); vec3 gnd = vec3(.16,.16,.15); vec3 c = h > 0. ? mix(hor, top, pow(h, .55)) : mix(hor, gnd, pow(-h, .4)); vec3 sd = normalize(vec3(-.5,.75,.45)); c += vec3(1.,.97,.9) * pow(max(dot(v, sd), 0.), 96.) * 8.; gl_FragColor = vec4(c,1.); }"});S.add(new At(new Hs(10,32,16),_));let N=new is(x);y.environment=N.fromScene(S,.02).texture,N.dispose()}var p=new Promise(S=>{new to().load(yf,_=>{let N=new is(x);y.environment=N.fromEquirectangular(_).texture,N.dispose(),_.dispose(),y.environmentRotation.y=2.2,y.environmentIntensity=.6,S()},void 0,()=>S()),setTimeout(S,6e3)});let I={uB:{value:0},uRes:{value:new Re(1,1)}},A=new At(new ti(2,2),new Ft({uniforms:I,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0,vertexShader:"void main(){ gl_Position = vec4(position.xy, .9999, 1.); }",fragmentShader:`uniform float uB; uniform vec2 uRes;
      vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
      float line(float v, float px){ float f = abs(fract(v / px - .5) - .5) * px; return 1. - smoothstep(0., 1.2, f); }
      void main(){
        float g = max(line(gl_FragCoord.x, 24.) * .07, line(gl_FragCoord.x, 120.) * .16);
        g = max(g, max(line(gl_FragCoord.y, 24.) * .07, line(gl_FragCoord.y, 120.) * .16));
        vec3 paper = lin(vec3(.055,.227,.455)) + lin(vec3(.63,.8,1.)) * g;
        gl_FragColor = vec4(paper, uB);
        #include <colorspace_fragment>
      }`}));A.frustumCulled=!1,A.renderOrder=-10,y.add(A);let E={value:60},H={value:1},L=S=>(S.onBeforeCompile=_=>{_.uniforms.uScan=E,_.uniforms.uRev=S.userData.rev||H,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vScanW;`).replace("#include <project_vertex>",`#include <project_vertex>
vScanW = (modelMatrix * vec4(transformed, 1.)).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vScanW; uniform float uScan; uniform float uRev;`).replace("void main() {",`void main() {
 if (vScanW.y > uScan) discard;
 if (uRev <= 0.) { gl_FragColor = vec4(0.); return; }`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
 { float L = dot(gl_FragColor.rgb, vec3(.2126, .7152, .0722)); gl_FragColor.rgb *= mix(.72, 1.12, smoothstep(.06, .7, L));
   float hx = step(.6, fract((gl_FragCoord.x + gl_FragCoord.y) / 4.5)); gl_FragColor.rgb *= 1. - hx * (1. - smoothstep(.02, .22, L)) * .2; }
 if (uRev < 1.) { vec3 q = vScanW * .45; vec3 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f);
  #define HS(o) fract(sin(dot(i + o, vec3(12.9898, 78.233, 37.719))) * 43758.5453)
  float rn = mix(mix(mix(HS(vec3(0,0,0)), HS(vec3(1,0,0)), f.x), mix(HS(vec3(0,1,0)), HS(vec3(1,1,0)), f.x), f.y), mix(mix(HS(vec3(0,0,1)), HS(vec3(1,0,1)), f.x), mix(HS(vec3(0,1,1)), HS(vec3(1,1,1)), f.x), f.y), f.z);
  gl_FragColor *= smoothstep(rn * .55, rn * .55 + .45, uRev); }
 float sg = 1. - smoothstep(0., .12, uScan - vScanW.y); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.75,.9,1.), sg * .85);`)},S.customProgramCacheKey=()=>"scan-faces",S),B=S=>(S.onBeforeCompile=_=>{_.uniforms.uScan=E,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vScanW;`).replace("#include <project_vertex>",`#include <project_vertex>
vScanW = (modelMatrix * vec4(transformed, 1.)).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vScanW; uniform float uScan;`).replace("void main() {",`void main() {
 if (vScanW.y < uScan) discard;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
 float lg = 1. - smoothstep(0., .6, vScanW.y - uScan); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.), lg * .7);
 float ink = fract(sin(dot(floor(gl_FragCoord.xy / 1.5), vec2(12.9898, 78.233))) * 43758.5453); gl_FragColor.a *= .45 + .55 * ink;`)},S.customProgramCacheKey=()=>"scan-lines",S),z=x.capabilities.getMaxAnisotropy(),C=(S,_,N,O=1,se=1)=>{let ae=document.createElement("canvas");ae.width=S,ae.height=_,N(ae.getContext("2d"),S,_);let ue=new xr(ae);return ue.wrapS=ue.wrapT=gi,ue.repeat.set(O,se),ue.colorSpace=xn,ue.anisotropy=z,ue},T=(S,_=2,N=0)=>{let O=S.image,se=O.width,ae=O.height,ue=document.createElement("canvas");ue.width=se,ue.height=ae;let ye=ue.getContext("2d");N&&(ye.filter=`blur(${N}px)`),ye.drawImage(O,0,0),ye.filter="none";let ze=ye.getImageData(0,0,se,ae).data,nt=ye.createImageData(se,ae),wt=nt.data,Qe=(dt,Le)=>{let mt=((Le+ae)%ae*se+(dt+se)%se)*4;return(ze[mt]*.3+ze[mt+1]*.59+ze[mt+2]*.11)/255};for(let dt=0;dt<ae;dt++)for(let Le=0;Le<se;Le++){let mt=(Qe(Le+1,dt)-Qe(Le-1,dt))*_,Rt=(Qe(Le,dt+1)-Qe(Le,dt-1))*_,Xt=Math.hypot(mt,Rt,1),Yt=(dt*se+Le)*4;wt[Yt]=(-mt/Xt*.5+.5)*255,wt[Yt+1]=(Rt/Xt*.5+.5)*255,wt[Yt+2]=(1/Xt*.5+.5)*255,wt[Yt+3]=255}ye.putImageData(nt,0,0);let Tt=new xr(ue);return Tt.wrapS=Tt.wrapT=gi,Tt.repeat.copy(S.repeat),Tt.anisotropy=z,Tt},F=(S,_,N,O,se,ae,ue=2)=>{S.fillStyle=O,S.fillRect(0,0,_,N);for(let ye=0;ye<ae;ye++){let ze=(Math.random()-.5)*se;S.fillStyle=`rgba(${ze>0?255:0},${ze>0?255:0},${ze>0?255:0},${Math.abs(ze)})`,S.fillRect(Math.random()*_,Math.random()*N,ue,ue)}},K=C(512,512,(S,_,N)=>{F(S,_,N,"#4c6f33",.1,3e4,2);for(let O=0;O<40;O++){let se=Math.random()*_,ae=Math.random()*N,ue=30+Math.random()*70,ye=S.createRadialGradient(se,ae,0,se,ae,ue);ye.addColorStop(0,`rgba(${Math.random()>.5?"90,120,50":"40,70,30"},.18)`),ye.addColorStop(1,"rgba(0,0,0,0)"),S.fillStyle=ye,S.fillRect(se-ue,ae-ue,ue*2,ue*2)}for(let O=0;O<4200;O++){S.strokeStyle=`rgba(${Math.random()>.5?"120,170,70":"30,60,20"},.4)`;let se=Math.random()*_,ae=Math.random()*N;S.beginPath(),S.moveTo(se,ae),S.lineTo(se+(Math.random()-.5)*2,ae-3-Math.random()*3),S.stroke()}for(let O=0;O<_;O+=128)S.fillStyle="rgba(255,255,255,.03)",S.fillRect(O,0,64,N)},16,16),X=C(512,256,(S,_,N)=>{for(let O=0;O<_;O+=16){let se=34+Math.random()*12;S.fillStyle=`hsl(26,${38+Math.random()*10}%,${se}%)`,S.fillRect(O,0,15,N);for(let ae=0;ae<14;ae++){S.strokeStyle=`rgba(40,20,8,${.08+Math.random()*.1})`,S.beginPath();let ue=O+Math.random()*15;S.moveTo(ue,0),S.bezierCurveTo(ue+2,N*.3,ue-2,N*.7,ue+1,N),S.stroke()}S.fillStyle="rgba(20,10,4,.75)",S.fillRect(O+14,0,2,N)}},3,1),te=C(256,256,(S,_,N)=>{for(let O=0;O<N;O+=16)S.fillStyle=`hsl(28,${30+Math.random()*8}%,${46+Math.random()*8}%)`,S.fillRect(0,O,_,15),S.fillStyle="rgba(30,15,5,.6)",S.fillRect(0,O+14,_,2);F(S,_,N,"rgba(0,0,0,0)",.08,2e3,1)},4,4),he=C(256,256,(S,_,N)=>F(S,_,N,"#efebe4",.06,16e3,1),4,4),ne=C(256,256,(S,_,N)=>{F(S,_,N,"#d9cfbf",.08,9e3,2),S.strokeStyle="rgba(90,75,55,.45)",S.lineWidth=2;for(let O=0;O<N;O+=64)for(let se=O/64%2*64;se<_;se+=128)S.strokeRect(se,O,128,64)},3,3),ve=C(256,256,(S,_,N)=>{F(S,_,N,"#cfc8bd",.07,7e3,2),S.strokeStyle="rgba(80,70,60,.4)",S.lineWidth=2;for(let O=0;O<=_;O+=64)S.beginPath(),S.moveTo(O,0),S.lineTo(O,N),S.stroke(),S.beginPath(),S.moveTo(0,O),S.lineTo(_,O),S.stroke()},6,6),ie=C(256,256,(S,_,N)=>{let O=S.createLinearGradient(0,0,_,N);O.addColorStop(0,"#3fb6d8"),O.addColorStop(1,"#1f86b0"),S.fillStyle=O,S.fillRect(0,0,_,N);for(let se=0;se<260;se++){S.strokeStyle=`rgba(220,250,255,${.04+Math.random()*.07})`,S.lineWidth=.8+Math.random(),S.beginPath();let ae=Math.random()*_,ue=Math.random()*N;S.moveTo(ae,ue),S.bezierCurveTo(ae+8,ue-6,ae+16,ue+6,ae+26,ue),S.stroke()}},2,1),be=C(128,256,(S,_,N)=>{let O=S.createLinearGradient(0,0,0,N);O.addColorStop(0,"#f6c98a"),O.addColorStop(.55,"#d9995a"),O.addColorStop(1,"#5c3d24"),S.fillStyle=O,S.fillRect(0,0,_,N),S.fillStyle="rgba(255,240,210,.9)",S.fillRect(_*.2,N*.06,_*.6,4),S.fillStyle="rgba(60,40,25,.75)",S.fillRect(_*.1,N*.7,_*.8,N*.08),S.fillRect(_*.15,N*.62,_*.25,N*.1),S.fillStyle="rgba(80,55,35,.6)",S.fillRect(_*.7,N*.3,_*.18,N*.45)}),Y={stucco:new vt({map:he,color:16777215,roughness:.92}),slab:new vt({color:16184302,roughness:.8}),wood:new vt({map:X,roughness:.75}),stone:new vt({map:ne,roughness:.9}),glass:new Vs({color:7308436,roughness:.02,metalness:.85,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.25}),glow:new vt({color:1118481,emissive:16777215,emissiveMap:be,emissiveIntensity:.9,roughness:.05,metalness:.6}),frame:new vt({color:1842204,roughness:.5,metalness:.4}),found:new vt({color:12432808,roughness:.95}),grass:new vt({map:K,roughness:1,color:11188378,envMapIntensity:.3}),hedge:new vt({color:1385998,roughness:1}),leaf:new vt({color:2375706,roughness:1}),leaf2:new vt({color:5209908,roughness:.95}),palm:new vt({color:4877868,roughness:.9,side:En}),trunk:new vt({color:8021065,roughness:1}),deck:new vt({map:te,roughness:.85}),pave:new vt({map:ve,roughness:.9,color:13222066}),water:new Vs({map:ie,color:10216434,roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.2,transparent:!0,opacity:.86}),white:new vt({color:16777215,roughness:.6}),cushion:new vt({color:15525078,roughness:1})};s.set(30);let Oe=new vt({color:2763565,roughness:.6,metalness:.3}),Ze=C(128,256,(S,_,N)=>{S.fillStyle="#2b2e31",S.fillRect(0,0,_,N);for(let O=0;O<N;O+=8)S.fillStyle="rgba(255,255,255,.07)",S.fillRect(0,O,_,2),S.fillStyle="rgba(0,0,0,.35)",S.fillRect(0,O+6,_,2)}),xt=new vt({map:Ze,roughness:.55,metalness:.3}),re=C(256,128,(S,_,N)=>{S.fillStyle="#d9b48c",S.fillRect(0,0,_,N);for(let O=0;O<120;O++){S.fillStyle=`hsl(${22+Math.random()*16},${35+Math.random()*25}%,${58+Math.random()*18}%)`,S.beginPath();let se=Math.random()*_,ae=Math.random()*N;S.ellipse(se,ae,8+Math.random()*12,5+Math.random()*7,Math.random(),0,Math.PI*2),S.fill(),S.strokeStyle="rgba(120,90,60,.5)",S.stroke()}},3,1),ge=new vt({map:re,roughness:.95}),Ee=C(256,256,(S,_,N)=>{F(S,_,N,"#d8cbb6",.06,9e3,2),S.strokeStyle="rgba(120,105,85,.25)";for(let O=0;O<=_;O+=64)S.beginPath(),S.moveTo(O,0),S.lineTo(O,N),S.stroke();for(let O=0;O<=N;O+=128)S.beginPath(),S.moveTo(0,O),S.lineTo(_,O),S.stroke()},8,4),Me=new vt({map:Ee,roughness:.9}),Ge=new vt({color:4865068,roughness:1}),je=new Vs({color:12572902,roughness:.03,metalness:.1,clearcoat:1,envMapIntensity:1.4,transparent:!0,opacity:.32}),at=new vt({color:2236962,emissive:16767392,emissiveIntensity:1.2}),Mt=(S,_,N,O)=>{S.normalMap=T(_,N,O),S.normalScale.set(.6,.6)};Mt(Y.stucco,he,1.2,.5),Mt(Y.wood,X,1.5),Y.wood.normalScale.set(.25,.25),Mt(Y.stone,ne,3),Mt(ge,re,5,.6),Mt(Me,Ee,3),Mt(Y.deck,te,3),Mt(Y.pave,ve,3),Mt(Y.found,he,1,.5),Y.slab.roughness=.85,Y.slab.normalMap=Y.stucco.normalMap,Y.wood.roughness=.6,Y.wood.envMapIntensity=.8;{let S=C(512,512,(_,N,O)=>{_.fillStyle="#808080",_.fillRect(0,0,N,O);for(let se=0;se<900;se++){let ae=Math.random()*N,ue=Math.random()*O,ye=6+Math.random()*26,ze=_.createRadialGradient(ae,ue,0,ae,ue,ye),nt=Math.random()>.5?255:0;ze.addColorStop(0,`rgba(${nt},${nt},${nt},.16)`),ze.addColorStop(1,`rgba(${nt},${nt},${nt},0)`),_.fillStyle=ze,_.fillRect(ae-ye,ue-ye,ye*2,ye*2)}},3,1.5);Y.water.normalMap=T(S,6,1.5),Y.water.normalScale.set(.35,.35),Y.water.clearcoatNormalMap=Y.water.normalMap,Y.water.clearcoatNormalScale=new Re(.5,.5)}let ke=new Zt,Ke=new Zt,V=new Zt;y.add(ke,Ke,V);let we=(S,_,N,O,se,ae,ue,ye=ke,ze=!0)=>{let nt=Math.min(.035,Math.min(S,_,N)*.45),wt=nt>.006&&!O.transparent&&O!==Y.glass,Qe=new At(wt?new eo(S,_,N,2,nt):new Qn(S,_,N),O);return Qe.position.set(se,ae,ue),wt&&(Qe.userData.lineGeo=new Qn(S,_,N)),Qe.castShadow=ze,Qe.receiveShadow=!0,ye.add(Qe),Qe},yt=[],rt=S=>(S.userData.ext=!0,S),qe=S=>(S.userData.noLines=!0,S),Lt=new vt({color:3422268,roughness:.4,metalness:.5}),Je=(S,_,N,O,se,ae=ke)=>{let ue=new Zt;ue.position.set(N,O,se),ae.add(ue),we(S,_,.03,Oe,0,0,-.03,ue,!1);for(let ye of[-1,1])we(.06,_,.08,Y.frame,ye*(S/2-.03),0,0,ue);for(let ye of[-1,1])we(S,.06,.08,Y.frame,0,ye*(_/2-.03),0,ue);for(let ye=-_/2+.1;ye<_/2-.06;ye+=.085){let ze=qe(we(S-.1,.075,.012,Lt,0,ye,.01,ue,!1));ze.rotation.x=.5,ze.castShadow=!0}return ue},D=(S,_,N,O,se,ae=.07,ue=.1,ye=ke)=>{we(O+ae,ae,ue,Y.frame,S,_+se/2,N,ye,!1),we(O+ae,ae,ue,Y.frame,S,_-se/2,N,ye,!1);for(let ze of[-1,1])we(ae,se,ue,Y.frame,S+ze*O/2,_,N,ye,!1)};we(18.9,1,11.2,Y.found,0,-.5,-5.15).userData.part="base",we(17.4,.1,9.6,Y.slab,0,.05,-5.1,ke,!1),we(17.6,3.4,.3,Y.stucco,0,1.7,-10.2);for(let S of[-1,1])we(.3,3.4,10.2,Y.stucco,S*8.65,1.7,-5.1),we(4.3,3.4,.3,Y.stucco,S*6.65,1.7,-.15),Je(1.7,2.74,S*6.85,1.37,.06),we(.16,.26,.1,Oe,S*8.2,2.3,.06,ke,!1),we(4.4,.37,10.2,Y.slab,S*6.65,3.385,-5.1),we(4.3,.83,.9,Y.wood,S*6.65,7.185,-.25),we(.37,4.03,.9,Y.wood,S*8.63,5.585,-.25),we(4,1.2,.04,je,S*6.5,4.17,-.05,ke,!1),rt(we(4.3,3.2,.3,Y.stucco,S*6.65,5.17,-1.75)),Je(1.5,2.12,S*6.18,4.77,-1.55),we(.14,.22,.1,Oe,S*7.4,5.86,-1.55,ke,!1),rt(we(.3,3.2,8.5,Y.stucco,S*8.65,5.17,-5.85)),rt(we(4.3,.26,9.3,Y.slab,S*6.65,6.64,-5.55)),yt.push(we(1,7.69,1.2,Y.stucco,S*4.01,3.845,-.2)),we(.3,7.3,9,Y.stucco,S*3.65,3.65,-5.6);we(6.9,2.3,.06,Y.glass,0,1.35,-.6,ke,!1),we(2.7,2.2,.07,Y.glow,-.15,1.3,-.62,ke,!1);for(let S of[-2.15,1.25])we(.08,2.3,.12,Y.frame,S,1.35,-.56,ke,!1);D(0,1.35,-.56,6.9,2.3);for(let S of[-1,1])we(.55,2.3,.05,Oe,S*3.15,1.35,-.55,ke,!1),we(.05,2.3,.1,Y.frame,S*2.87,1.35,-.55,ke,!1);we(7,.85,.3,Y.stucco,0,2.92,-.6),we(9.4,.57,2.2,Oe,0,3.625,.1),we(9.2,.06,2.1,Y.wood,0,3.31,.1,ke,!1),we(6.6,1.63,.06,Y.glass,0,4.725,-.3,ke,!1),we(.08,1.63,.1,Y.frame,-1.1,4.725,-.26,ke,!1),D(0,4.725,-.26,6.6,1.63),we(6.6,.04,.04,Y.frame,0,4.15,-.2,ke,!1),rt(we(7,1.1,.3,Y.stucco,0,6.09,-.45)),rt(we(7,.26,9.8,Y.slab,0,6.5,-5.3)),rt(we(16.8,.05,9.4,new vt({color:3813417,emissive:16767400,emissiveIntensity:.25}),0,3.1,-5.1,ke,!1)),rt(we(7,.3,9.4,Y.slab,0,3.55,-5.5));let w=new Zt;ke.add(w);let Q=new vt({color:14209220,roughness:1}),le=new vt({map:X,color:11569762,roughness:.6}),fe=new vt({color:15921129,roughness:.3});for(let S of[-1,1])we(.15,3.1,4,Y.stucco,S*3.5,1.65,-8,w),we(.15,3.1,3,Y.stucco,S*3.5,1.65,-2.4,w);we(7,3.1,.15,Y.stucco,-1.6,1.65,-5.6,w),we(4,.95,1.1,le,.8,.58,-7.8,w),we(4.2,.06,1.3,fe,.8,1.08,-7.8,w);for(let S=-1;S<=1;S++){we(.03,1.3,.03,Y.frame,.8+S*1.3,2.45,-7.8,w,!1);let _=new At(new ks(.16,.26,.3,16,1,!0),Y.frame);_.position.set(.8+S*1.3,1.75,-7.8),w.add(_)}we(6.4,2.4,.6,le,0,1.3,-9.7,w),we(3,.45,1,Q,0,.33,-3.6,w),we(3,.5,.25,Q,0,.75,-4.05,w),we(3.4,.02,2.4,new vt({color:10129280,roughness:1}),0,.11,-2.6,w,!1),we(1.2,.35,.7,le,0,.28,-2.4,w),we(2.6,.06,1.1,le,-6.4,.85,-4,w);for(let S of[-7.4,-5.4])we(.08,.7,.9,Y.frame,S,.45,-4,w,!1);for(let S=0;S<3;S++)for(let _ of[-4.75,-3.25])we(.45,.5,.45,Q,-7.3+S*.9,.35,_,w);for(let S=0;S<9;S++)we(1,.2,1.2,Y.stone,-7.9+S*.42,.2+S*.37,-9.2,w);we(2,.06,.9,le,6.4,.85,-4.4,w),we(.5,.5,.5,Q,6.4,.35,-3.6,w),we(3.6,2.2,.4,le,6.4,1.2,-9.7,w),we(19,1,3.2,Me,0,-.5,1.6,Ke),we(8.5,.667,.3,Me,0,-.667,3.35,Ke),we(8.5,.333,.3,Me,0,-.833,3.65,Ke);for(let S of[-1,1]){we(5,.95,1,ge,S*6.8,-.525,3.7,Ke),we(4.7,.06,.7,Ge,S*6.8,-.04,3.7,Ke,!1);let _=new At(new Hs(1,16,8),Y.leaf);_.scale.set(2.2,.25,.3),_.position.set(S*6.8,.05,3.7),Ke.add(_);for(let N of[S*4.7,S*9.2]){let O=new Zt;O.position.set(N,0,N===S*4.7?3.7:2.6),Ke.add(O),we(.34,.04,.34,Oe,0,.02,0,O),we(.38,.05,.38,Oe,0,.5,0,O),we(.16,.06,.16,Oe,0,.55,0,O);for(let se of[-1,1])for(let ae of[-1,1])qe(we(.025,.46,.025,Oe,se*.155,.26,ae*.155,O));qe(we(.29,.44,.29,je,0,.26,0,O,!1)),we(.1,.18,.1,at,0,.16,0,O,!1)}we(.08,1.1,.08,Oe,S*9.7,-.45,4.1,Ke),we(.3,.4,.3,Oe,S*9.7,.25,4.1,Ke)}we(26,.2,3.9,Me,0,-1.1,5.75,Ke);let oe=C(128,128,(S,_,N)=>{S.fillStyle="#9fd6e2",S.fillRect(0,0,_,N),S.strokeStyle="rgba(255,255,255,.5)";for(let O=0;O<=_;O+=16)S.beginPath(),S.moveTo(O,0),S.lineTo(O,N),S.stroke(),S.beginPath(),S.moveTo(0,O),S.lineTo(_,O),S.stroke()},12,5),He=new vt({map:oe,roughness:.4}),Ce=He.clone();Ce.side=on;let Pe=new At(new Qn(24,1.6,9.6),[Ce,Ce,new xi({visible:!1}),new vt({color:1973274,roughness:.9,side:on}),Ce,Ce]);Pe.position.set(0,-1.95,12.5),Ke.add(Pe);let St=new At(new ti(24,9.6),Y.water);St.rotation.x=-Math.PI/2,St.position.set(0,-1.15,12.5),Ke.add(St);let Se=[Pe];for(let S=0;S<2;S++)Se.push(we(10-S*1.2,.1,.6,He,0,-1.4-S*.3,8+S*.6,Ke,!1));we(25,.2,.9,Me,0,-1.1,17.75,Ke);for(let S of[-1,1])we(.8,.2,9.6,Me,S*12.4,-1.1,12.5,Ke);let Ne=new Ja(8382719,6,9,2);Ne.position.set(0,-1.6,12.5),Ke.add(Ne);let Ue=new U(0,-1,4),Fe=25.5,Be,tt=new Sr;tt.absarc(0,0,Fe,0,Math.PI*2,!1);let Ve=new Ns;Ve.moveTo(-12.8,-(18.2-Ue.z)),Ve.lineTo(12.8,-(18.2-Ue.z)),Ve.lineTo(12.8,-(7.7-Ue.z)),Ve.lineTo(-12.8,-(7.7-Ue.z)),Ve.closePath(),tt.holes.push(Ve);let Ye=new Zt;Ye.position.copy(Ue),V.add(Ye);let k=new At(new ka(tt,96),Y.grass);k.rotation.x=-Math.PI/2,k.position.y=-.02,k.receiveShadow=!0,Ye.add(k);let j=new vt({color:1973274,roughness:.9,envMapIntensity:.4,side:En}),ee=new At(new ks(Fe,Fe*.985,2.4,128,1,!0),j);ee.position.y=-1.2,Ye.add(ee);let ce=new At(new za(Fe,.12,8,160),new vt({color:15054956,roughness:.35,metalness:.6}));ce.rotation.x=Math.PI/2,ce.position.y=.01,Ye.add(ce);let De=C(256,256,(S,_,N)=>{S.clearRect(0,0,_,N);for(let O=0;O<160;O++){let se=Math.random()*Math.PI*2,ae=Math.sqrt(Math.random())*110,ue=128+Math.cos(se)*ae,ye=128+Math.sin(se)*ae;S.save(),S.translate(ue,ye),S.rotate(Math.random()*Math.PI*2),S.fillStyle=`hsl(${85+Math.random()*25},${30+Math.random()*25}%,${20+Math.random()*22}%)`,S.beginPath(),S.ellipse(0,0,9+Math.random()*6,4+Math.random()*2,0,0,Math.PI*2),S.fill(),S.restore()}});De.wrapS=De.wrapT=An,Y.foliage=new vt({map:De,alphaTest:.4,alphaToCoverage:!0,side:En,roughness:.95,envMapIntensity:.5});let Ie=(S,_,N,O,se=1.6)=>{let ae=[],ue=[],ye=[],ze=[],nt=new Wn,wt=new In,Qe=new U,Tt=new U;for(let Le=0;Le<S;Le++){do Qe.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);while(Qe.lengthSq()>1);let mt=Qe.clone().normalize();Qe.set(Qe.x*_,Qe.y*N,Qe.z*O),nt.setFromEuler(wt.set(Math.random()*6.3,Math.random()*6.3,Math.random()*6.3));let Rt=ae.length/3,Xt=se*(.7+Math.random()*.6);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([Yt,Ot])=>{Tt.set(Yt*Xt/2,Ot*Xt/2,0).applyQuaternion(nt).add(Qe),ae.push(Tt.x,Tt.y,Tt.z);let si=Math.hypot(mt.x,mt.y+.3,mt.z);ue.push(mt.x/si,(mt.y+.3)/si,mt.z/si),ye.push((Yt+1)/2,(Ot+1)/2)}),ze.push(Rt,Rt+1,Rt+2,Rt,Rt+2,Rt+3)}let dt=new Vt;return dt.setAttribute("position",new lt(ae,3)),dt.setAttribute("normal",new lt(ue,3)),dt.setAttribute("uv",new lt(ye,2)),dt.setIndex(ze),dt},it=(S,_,N,O,se=.55)=>{let ae=[],ue=[],ye=[],ze=[],nt=new Wn,wt=new In,Qe=new U,Tt=new U,dt=new U,Le=[[S*_,"z"],[S*_,"-z"],[N*_,"x"],[N*_,"-x"],[S*N,"y"]],mt=Le.reduce((Xt,Yt)=>Xt+Yt[0],0);for(let Xt=0;Xt<O;Xt++){let Yt=Math.random()*mt,Ot=Le[0];for(let Nn of Le)if((Yt-=Nn[0])<=0){Ot=Nn;break}let si=Math.random()-.5,So=Math.random()-.5,Mo=(Math.random()-.35)*.16,ds=Ot[1];if(ds==="z"||ds==="-z"){let Nn=ds==="z"?1:-1;Qe.set(si*S,So*_,Nn*(N/2+Mo)),dt.set(0,0,Nn)}else if(ds==="x"||ds==="-x"){let Nn=ds==="x"?1:-1;Qe.set(Nn*(S/2+Mo),So*_,si*N),dt.set(Nn,0,0)}else Qe.set(si*S,_/2+Mo,So*N),dt.set(0,1,0);nt.setFromEuler(wt.set(Math.random()*6.3,Math.random()*6.3,Math.random()*6.3));let ps=ae.length/3,ah=se*(.6+Math.random()*.7);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([Nn,oh])=>{Tt.set(Nn*ah/2,oh*ah/2,0).applyQuaternion(nt).add(Qe),ae.push(Tt.x,Tt.y,Tt.z),ue.push(dt.x*.8,dt.y*.8+.3,dt.z*.8),ye.push((Nn+1)/2,(oh+1)/2)}),ze.push(ps,ps+1,ps+2,ps,ps+2,ps+3)}let Rt=new Vt;return Rt.setAttribute("position",new lt(ae,3)),Rt.setAttribute("normal",new lt(ue,3)),Rt.setAttribute("uv",new lt(ye,2)),Rt.setIndex(ze),Rt},Bt=[Ie(260,2.6,2.1,2.6),Ie(220,2.2,2.4,2.2),Ie(300,3,2,2.8)],jt=S=>{let _=new Hs(S,28,18),N=_.attributes.position,O=new U,se=Math.random()*10;for(let ae=0;ae<N.count;ae++){O.fromBufferAttribute(N,ae);let ue=O.clone().normalize();O.multiplyScalar(1+.16*Math.sin(ue.x*5+se)*Math.cos(ue.z*4.3+se)+.08*Math.sin(ue.y*11+ue.x*7+se)),N.setXYZ(ae,O.x,O.y,O.z)}return _.computeVertexNormals(),_},bt=S=>(S.position.y-=Ue.y,S.position.z-=Ue.z,Ye.add(S),S),Sn=(S,_,N=1)=>{let O=new Zt;O.position.set(S,-1,_),bt(O,N);let se=new At(new ks(.18,.28,3,8),Y.trunk);se.position.y=1.5,se.castShadow=!0,O.add(se);let ae=new At(jt(1.7),Y.leaf);ae.position.y=4.4,ae.castShadow=!0,O.add(ae);for(let ue=0;ue<3;ue++){let ye=new At(Bt[Math.random()*3|0],Y.foliage);ye.position.set((Math.random()-.5)*1.6,4.2+Math.random()*1.2,(Math.random()-.5)*1.6),ye.rotation.y=Math.random()*6,ye.castShadow=!0,ye.receiveShadow=!0,O.add(ye)}},mn=C(512,128,(S,_,N)=>{S.clearRect(0,0,_,N),S.strokeStyle="#3f5f22",S.lineWidth=4,S.beginPath(),S.moveTo(0,N/2),S.lineTo(_,N/2),S.stroke();for(let O=6;O<_-4;O+=7){let se=(N/2-4)*Math.sin(Math.PI*(O/_))**.6;S.strokeStyle=`hsl(${88+Math.random()*14},${38+Math.random()*12}%,${26+Math.random()*10}%)`,S.lineWidth=3,S.beginPath(),S.moveTo(O,N/2),S.quadraticCurveTo(O+10,N/2-se*.6,O+16,N/2-se),S.stroke(),S.beginPath(),S.moveTo(O,N/2),S.quadraticCurveTo(O+10,N/2+se*.6,O+16,N/2+se),S.stroke()}});mn.wrapS=mn.wrapT=An,Y.palm=new vt({map:mn,alphaTest:.35,alphaToCoverage:!0,side:En,roughness:.9});let us=(()=>{let S=new ti(4.6,1.5,12,2),_=S.attributes.position;for(let N=0;N<_.count;N++){let O=_.getX(N)+2.3,se=_.getY(N);_.setXYZ(N,O,.55*O-.16*O*O,se)}return S.computeVertexNormals(),S})(),fs=C(64,256,(S,_,N)=>{S.fillStyle="#7d6a52",S.fillRect(0,0,_,N);for(let O=0;O<N;O+=7)S.fillStyle=`rgba(40,30,20,${.25+Math.random()*.2})`,S.fillRect(0,O,_,2),S.fillStyle="rgba(255,240,220,.08)",S.fillRect(0,O+2,_,2)},4,6);Y.bark=new vt({map:fs,roughness:1});let Yn=(S,_,N=11,O=.25)=>{let se=new Zt;se.position.set(S,-1,_),bt(se);let ae=[];for(let nt=0;nt<=8;nt++){let wt=nt/8;ae.push(new U(Math.sin(wt*1.4)*O*N*.3,wt*N,0))}let ue=new ss(ae),ye=new At(new Ha(ue,24,.22,10),Y.bark);ye.castShadow=!0,se.add(ye);let ze=ue.getPoint(1);for(let nt=0;nt<14;nt++){let wt=new At(us,Y.palm),Qe=new Zt;Qe.position.copy(ze),Qe.rotation.y=nt/14*Math.PI*2+Math.random()*.3,se.add(Qe),Qe.add(wt),wt.rotation.z=.35-Math.random()*.5,wt.castShadow=!0}se.rotation.y=Math.random()*Math.PI*2},Ai=(S,_,N,O,se=!1)=>{let ae=new Zt;ae.position.set(S,-1,_),se&&(ae.rotation.y=Math.PI/2),bt(ae),we(1.05,O-.15,N-.25,Y.hedge,0,(O-.15)/2,0,ae);let ue=new At(it(1.3,O,N,Math.round(N*O*34)),Y.foliage);ue.position.y=O/2,ue.castShadow=!0,ue.receiveShadow=!0,ae.add(ue)};for(let S of[-1,1]){let _=new At(it(4.5,.22,.62,420,.32),Y.foliage);_.position.set(S*6.8,.1,3.7),_.castShadow=!0,_.receiveShadow=!0,Ke.add(_)}let Zn=new Zt;Zn.position.set(0,-1,19.3),Ke.add(Zn);for(let S=-5;S<=5;S++){let _=new At(Bt[S%3===0?2:1],Y.foliage);_.scale.set(.55,.32,.3),_.position.set(S*1.9+(Math.random()-.5),.55+Math.random()*.2,(Math.random()-.5)*.5),_.rotation.y=Math.random()*6,_.castShadow=!0,Zn.add(_)}Ai(-15.5,-2,14,1.4),Ai(15.5,-2,14,1.4);let bi=C(128,128,(S,_,N)=>{S.clearRect(0,0,_,N);let O=S.createRadialGradient(64,64,10,64,64,64);O.addColorStop(0,"rgba(0,0,0,.9)"),O.addColorStop(.7,"rgba(0,0,0,.35)"),O.addColorStop(1,"rgba(0,0,0,0)"),S.fillStyle=O,S.fillRect(0,0,_,N)});bi.wrapS=bi.wrapT=An;{let S=new At(new ti(24,16),new xi({map:bi,transparent:!0,opacity:.45,depthWrite:!1,color:0}));S.rotation.x=-Math.PI/2,S.position.set(0,.015,-1.2-Ue.z),S.renderOrder=1,Ye.add(S)}{let S=C(512,512,(N,O,se)=>{N.clearRect(0,0,O,se);let ae=O/2,ue=ae*(Fe/80),ye=N.createRadialGradient(ae,ae,ue*.9,ae,ae,ue*1.25);ye.addColorStop(0,"rgba(0,0,0,.7)"),ye.addColorStop(.25,"rgba(0,0,0,.45)"),ye.addColorStop(1,"rgba(0,0,0,0)"),N.fillStyle=ye,N.fillRect(0,0,O,se)});S.wrapS=S.wrapT=An,Be=new xi({map:S,transparent:!0,depthWrite:!1,toneMapped:!1});let _=new At(new ti(160,160),Be);_.rotation.x=-Math.PI/2,_.position.y=-2.45,_.renderOrder=-1,Ye.add(_)}s.set(55);let Ti=new Qa(14412031,4870712,.28*Math.PI);y.add(Ti);let gn=new Tr(16774114,3.5*Math.PI);gn.position.set(-26,44,34),gn.target.position.set(0,0,3),gn.castShadow=!0,gn.shadow.mapSize.set(innerWidth>800?4096:2048,innerWidth>800?4096:2048),gn.shadow.radius=3,gn.shadow.bias=-4e-4,gn.shadow.normalBias=.02,Object.assign(gn.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:5,far:130}),y.add(gn,gn.target);let ni=new Tr(12374783,.1*Math.PI);ni.position.set(30,18,-20),y.add(ni);let Ci=[];ke.traverse(S=>{if(!S.isMesh||S.userData.noLines)return;let _=S.userData.part,N=B(new yi({color:_==="base"?15054956:13625087,transparent:!0,opacity:1,depthWrite:!1})),O=new Si(new zs(S.userData.lineGeo||S.geometry,25),N);S.add(O),Ci.push(O),O.userData.ext=!!S.userData.ext||S.position.y>3.6||S.parent===ke&&S.position.y>3.6});let ii=[],qi=(S,_,N=128)=>{for(let O=0;O<N;O++){let se=O/N*Math.PI*2,ae=(O+1)/N*Math.PI*2;ii.push(Math.cos(se)*S,_,Math.sin(se)*S,Math.cos(ae)*S,_,Math.sin(ae)*S)}};qi(Fe,0),qi(Fe*.985,-2.4),qi(Fe*.66,0,96);for(let S=0;S<36;S++){let _=S/36*Math.PI*2;ii.push(Math.cos(_)*Fe,0,Math.sin(_)*Fe,Math.cos(_)*Fe*.985,-2.4,Math.sin(_)*Fe*.985)}let _n=new Vt;_n.setAttribute("position",new lt(ii,3));let Mn=new Si(_n,B(new yi({color:13625087,transparent:!0,opacity:1,depthWrite:!1})));Mn.position.copy(Ue),y.add(Mn);let c=new Zt;y.add(c);let v=B(new yi({color:13625087,transparent:!0,opacity:1,depthWrite:!1}));Ke.updateMatrixWorld(!0),Ke.traverse(S=>{if(!S.isMesh||Se.includes(S)||S.parent===Zn||S.userData.noLines)return;let _=S.userData.lineGeo||S.geometry,N=[].concat(S.material)[0];if(!(_.type==="BoxGeometry"||_.type==="PlaneGeometry")||N.isMeshBasicMaterial)return;let O=new Si(new zs(_,25),v);O.applyMatrix4(S.matrixWorld),c.add(O)});let M=new yi({color:15054956,transparent:!0,opacity:0,depthTest:!1}),b=(()=>{let S=[],_=(Qe,Tt)=>S.push(...Qe,...Tt),ze=-10.649999999999999;_([-9.45,-.9,-10.75-.4],[-9.45,-.9,-12.55-.6]),_([9.45,-.9,-10.75-.4],[9.45,-.9,-12.55-.6]),_([-9.45,-.9,-12.55],[9.45,-.9,-12.55]),_([-9.45-.4,-.9,-12.55+.4],[-9.45+.4,-.9,-12.55-.4]),_([9.45-.4,-.9,-12.55+.4],[9.45+.4,-.9,-12.55-.4]),_([-9.45-.4,-.9,-10.75],[ze-.6,-.9,-10.75]),_([-9.45-.4,-.9,.45],[ze-.6,-.9,.45]),_([ze,-.9,-10.75],[ze,-.9,.45]),_([ze-.4,-.9,-10.75+.4],[ze+.4,-.9,-10.75-.4]),_([ze-.4,-.9,.45+.4],[ze+.4,-.9,.45-.4]);let nt=new Vt;nt.setAttribute("position",new lt(S,3));let wt=new Si(nt,M);return wt.renderOrder=10,y.add(wt),{l:wt,w:new U(0,-.9,-12.55),d:new U(ze,-.9,(-10.75+.45)/2)}})(),R=document.getElementById("h3-dw"),P=document.getElementById("h3-dd"),G=document.getElementById("h3-coord"),Z=document.getElementById("h3-sc-label"),W=document.getElementById("h3-sc-step"),J=[[.02,"Scroll to step inside"],[.2,"Rebuilding the photo in 3D"],[.45,"Clearing the site"],[.75,"Drawing the blueprint"],[.97,"The floor plan"],[9,"Scroll on for the findings"]],q=-1,$=new Ya(120,60,10473727,5211846);$.material.transparent=!0,$.material.opacity=0,$.position.y=-1,y.add($);let de=new U(1,-.55,.35).normalize(),me=3.2,Te=new Map,Ae=new Zt;y.add(Ae),[ke,Ke].forEach(S=>{S.updateMatrixWorld(!0),S.traverse(_=>{if(!_.isMesh)return;let N=new ei().setFromObject(_).getCenter(new U),O=[N.x,N.y,N.z].map(ye=>Math.floor(ye/me)).join(),se=Te.get(O);se||(se={t0:Math.random()*.62,u:{value:0},meshes:[],clones:new Map,pts:[]},Te.set(O,se)),se.meshes.push(_);let ae=ye=>{if(!se.clones.has(ye)){let ze=ye.clone();ze.userData={rev:se.u},se.clones.set(ye,ze)}return se.clones.get(ye)};_.material=Array.isArray(_.material)?_.material.map(ae):ae(_.material);let ue=[].concat(_.material)[0];if(!ue.alphaTest&&!ue.isMeshBasicMaterial&&!_.userData.noLines){let ye=new zs(_.userData.lineGeo||_.geometry,25).applyMatrix4(_.matrixWorld),ze=ye.attributes.position.array;for(let nt=0;nt<ze.length;nt++)se.pts.push(ze[nt])}})}),Te.forEach(S=>{if(!S.pts.length)return;let _=new Vt;_.setAttribute("position",new lt(S.pts,3)),_.setAttribute("lineDistance",new lt(Array.from({length:S.pts.length/3},(se,ae)=>ae%2),1));let N=1e9,O=-1e9;for(let se=0;se<S.pts.length;se+=3){let ae=S.pts[se]*de.x+S.pts[se+1]*de.y+S.pts[se+2]*de.z;N=Math.min(N,ae),O=Math.max(O,ae)}S.trace=new Si(_,new Ft({uniforms:{uDir:{value:de},uRange:{value:new Re(N-.05,O+.05)},uF:{value:0},uO:{value:1}},vertexShader:"uniform vec3 uDir; uniform vec2 uRange; varying float vT; void main(){ vT = (dot(position, uDir) - uRange.x) / (uRange.y - uRange.x); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float uF, uO; varying float vT; void main(){ float d = uF - vT; if (d < 0.) discard; float h = 1. - smoothstep(0., .14, d); gl_FragColor = vec4(mix(vec3(.55,.74,.95), vec3(1.), h), uO * (.38 + .62 * h)); }",transparent:!0,depthWrite:!1,toneMapped:!1})),S.trace.renderOrder=5,Ae.add(S.trace),delete S.pts});let xe=new Set;[ke,Ke,V].forEach(S=>S.traverse(_=>{_.isMesh&&[].concat(_.material).forEach(N=>xe.add(N))})),xe.forEach(L);let pe=document.querySelector(".h3-cards"),ht=document.querySelector(".h3-rooms"),We=[...ht.children].map(S=>({el:S,x:+S.dataset.x,z:+S.dataset.z,v:new U})),ut=(S,_,N)=>{let O=Math.min(1,Math.max(0,(N-S)/(_-S)));return O*O*(3-2*O)},Et=(S,_,N)=>S+(_-S)*N,et={pos:new U(0,1.63,22.4),tgt:new U(0,1.63,0)},_t=[[0,0,22.4,[0,1.63,0],null],[0,16,31,[0,1,-1.5],42],[0,52,42,[0,.3,-3.8],36],[0,89.5,43,[0,0,-3],32]],ot=new U,It=new U,ft=new ss(_t.map(()=>new U),!1,"centripetal"),st=new ss(_t.map(()=>new U),!1,"centripetal"),Jt="";function cn(){let S=innerHeight>innerWidth,_=S+"";_!==Jt&&(Jt=_,_t.forEach(([N,O,se,ae],ue)=>{let ye=ue===0?1:S?Et(1,1.5,ue/3):1,ze=ae[2]+(S?7*ue/3:0)*(ue===3?1:.5);N*=Math.PI/180,O*=Math.PI/180,se*=ye,st.points[ue].set(ae[0],ae[1],ue===0?ae[2]:ze),ft.points[ue].set(st.points[ue].x+Math.sin(N)*Math.cos(O)*se,st.points[ue].y+Math.sin(O)*se,st.points[ue].z+Math.cos(N)*Math.cos(O)*se)}),ft.arcLengthDivisions=400,ft.updateArcLengths(),st.updateArcLengths())}let sn=null,Kn=new ei,Kc=new U;function jc(){let S=i.clientHeight,_=document.querySelector(".isl-wrap"),N=document.querySelector(".h3-tb"),O=(_?_.getBoundingClientRect().bottom:60)+12,ae=N&&getComputedStyle(N).display!=="none"?S-(S-N.offsetTop)-12:S-20;sn={top:O,bottom:Math.max(O+80,ae)}}function Sf(S){Kn.isEmpty()&&Kn.setFromObject(ke);let _=Kn.getCenter(new U),N=1e9,O=-1e9;for(let se of[Kn.min.z,Kn.max.z]){Kc.set(_.x,0,se).project(g);let ae=(1-Kc.y)/2*S;N=Math.min(N,ae),O=Math.max(O,ae)}return(N+O)/2}function po(S){let _=i.clientWidth,N=i.clientHeight;cn();let O=2*Math.atan(N/2/(o.f*d.s))*180/Math.PI,se=_/2-(o.cx*d.s-d.ox),ae=N/2-(o.cy*d.s-d.oy),ue=ut(.13,.95,S);ft.getPointAt(ue,It),st.getPoint(ft.getUtoTmapping(ue),ot),g.position.copy(It),g.lookAt(ot);let ye=ue*3,ze=Math.min(2,Math.floor(ye)),nt=ye-ze,wt=innerWidth<700?1.2:1,Qe=Rt=>Rt===0?O:_t[Rt][4]*wt,Tt=Et(Qe(ze),Qe(ze+1),ut(0,1,nt));Math.abs(g.fov-Tt)>.001&&(g.fov=Tt);let dt=ut(0,.3,ue),Le=0,mt=ut(.7,1,ue);mt>0&&(sn||jc(),g.clearViewOffset(),g.updateProjectionMatrix(),g.updateMatrixWorld(),Le=((sn.top+sn.bottom)/2-Sf(N))*mt,isFinite(Le)||(Le=0),Le=Math.max(-N/3,Math.min(N/3,Le))),g.setViewOffset(_,N,se*(1-dt),ae*(1-dt)-Le,_,N),g.updateProjectionMatrix()}let $c=S=>1-Math.pow(1-S,3),Ji=new io(x,new Ht(1,1,{type:Kt,samples:4})),mo=new fo(y,g,1,1);Object.assign(mo.configuration,{aoRadius:1.8,distanceFalloff:1,intensity:4.5,aoSamples:12,denoiseSamples:8,denoiseRadius:12,halfRes:!0,gammaCorrection:!1,transparencyAware:!0});let go=new ro(y,g);go.enabled=!1;let vo=new Ys({uniforms:{tDiffuse:{value:null},uRes:{value:new Re(1,1)},uPaper:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uPaper; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
      void main(){
        vec4 c = texture2D(tDiffuse, vUv); vec2 px = vUv * uRes;
        float lum = dot(c.rgb, vec3(.2126, .7152, .0722));
        float g = h(floor(px)) - .5, g2 = h(floor(px / 2.) + 7.) - .5;
        float mott = vn(px / 120.) * .55 + vn(px / 28.) * .45 - .5;
        float hatch = step(.6, fract((px.x + px.y) / 4.5)), shade = 1. - smoothstep(.02, .22, lum);
        vec3 col = c.rgb;
        // how gritty each area is: soft patches, heavier toward the lower left, and heavier in the shade
        float field = smoothstep(.2, .8, vn(px / 300.) * .6 + vn(px / 80.) * .4);
        float grad = clamp(1.15 - (vUv.x * .7 + vUv.y * .8), 0., 1.);
        float amt = clamp(field * .65 + grad * .55, 0., 1.) * mix(.6 + (1. - smoothstep(0., .6, lum)) * .8, 1., uPaper);
        col *= 1. + (g * .7 + g2 * .5) * mix(.08, .42, amt) + mott * mix(.05, .2, amt);
        // stipple: dark specks whose density follows the same gradient
        float st = step(1. - mix(.01, .3, amt * amt), h(floor(px) + 3.1));
        col *= 1. - st * mix(.45, .38, uPaper);

        gl_FragColor = vec4(max(col, 0.), c.a);
      }`});Ji.insertPass(go,0),Ji.addPass(mo),Ji.addPass(vo),Ji.addPass(new so);let $s=0,kt=-1,eh=-2,th=document.querySelector(".h3-copy"),Mf=()=>h.children;function er(S){if(!S&&Math.abs(kt-eh)<3e-4)return;eh=kt;let _=i.clientWidth,N=i.clientHeight,O=(kt-.02)/.12;Te.forEach(Le=>{let mt=Math.min(1,Math.max(0,(O-Le.t0)/.38));if(Le.u.value=ut(.38,.9,mt),Le.trace){let Rt=Le.trace.material.uniforms;Rt.uF.value=ut(0,.42,mt)*1.2,Rt.uO.value=1-ut(.72,1,mt),Le.trace.visible=mt>0&&mt<1}});let se=(kt-.1)/.05,ae=(kt-.15)/.08;l.style.visibility=se>0?"hidden":"visible";for(let Le of Mf()){let mt=+Le.dataset.d,Rt=Math.min(1,Math.max(0,(se-mt*.6)/.4)),Xt=Math.min(1,Math.max(0,(ae-mt*.5)/.5)),Yt=$c(Xt),Ot=Yt*160*(.6+mt);Le.style.setProperty("--g",Rt.toFixed(3)),Le.style.transform=Xt?`perspective(900px) translate(${(+Le.dataset.dx*Ot).toFixed(1)}px,${(+Le.dataset.dy*Ot+Yt*Yt*40).toFixed(1)}px) rotateX(${(-Yt*70*Le.dataset.dy).toFixed(1)}deg) rotateY(${(Yt*70*Le.dataset.dx).toFixed(1)}deg) rotateZ(${(Yt*25*Le.dataset.r).toFixed(1)}deg) scale(${(1-Yt*.35).toFixed(3)})`:"",Le.style.opacity=(1-ut(.35,1,Xt)).toFixed(3)}h.style.visibility=ae>=1.6?"hidden":"visible";let ue=ut(.17,.29,kt);Ye.position.y=Ue.y-26*(1-$c(ue)),Ye.visible=ue>0;let ye=ut(.42,.6,kt),ze=kt>.9,nt=ut(.6,.8,kt);E.value=Et(15,-4,ye),th&&(th.style.visibility=kt>.08?"hidden":""),i.style.setProperty("--p",kt.toFixed(4)),i.style.setProperty("--b",ye.toFixed(3)),I.uB.value=ut(.45,.62,kt),Ke.visible=V.visible=E.value>-3.6,Se.forEach(Le=>{Le.visible=E.value>-1.1}),Ci.forEach(Le=>{let mt=Le.userData.ext?1-nt:1;Le.material.opacity=mt,Le.visible=mt>.001&&ye>.001}),$.material.opacity=ye*.5,$.visible=ye>.001;let wt=1-ut(.58,.74,kt);Mn.material.opacity=wt,Mn.visible=wt>.001&&ye>.001,v.opacity=wt,c.visible=Mn.visible,x.shadowMap.enabled=ye<.95,po(kt);let Qe=E.value>-1.2;go.enabled=!Qe,mo.enabled=Qe,vo.uniforms.uPaper.value=ut(.45,.7,kt),Ji.render(),pe.classList.toggle("on",ze);let Tt=J.findIndex(Le=>kt<Le[0]);if(Tt!==q&&Z){let Le=q<0;q=Tt,W&&(W.textContent=Tt>=5?"Keep scrolling":`Scroll \xB7 ${String(Math.min(Tt,4)).padStart(2,"0")} / 04`),Le?Z.textContent=J[Tt][1]:(Z.classList.add("swap"),setTimeout(()=>{Z.textContent=J[q][1],Z.classList.remove("swap")},180))}let dt=ut(.74,.9,kt);if(i.style.setProperty("--draft",dt.toFixed(3)),M.opacity=dt,b.l.visible=dt>.001,dt>.001){let Le=b.w.clone().project(g),mt=b.d.clone().project(g);R.style.transform=`translate(${Math.round((Le.x*.5+.5)*_)}px,${Math.round((-Le.y*.5+.5)*N)}px) translate(-50%,-50%)`,P.style.transform=`translate(${Math.round((mt.x*.5+.5)*_)}px,${Math.round((-mt.y*.5+.5)*N)}px) translate(-50%,-50%) rotate(-90deg)`;let Rt=g.position,Xt=Math.asin(Math.min(1,(Rt.y-ot.y)/Rt.distanceTo(ot)))*180/Math.PI;G.textContent=`CAM  X ${Rt.x.toFixed(2)}  Y ${Rt.y.toFixed(2)}  Z ${Rt.z.toFixed(2)}
EL ${Xt.toFixed(1)}\xB0  FOV ${g.fov.toFixed(1)}\xB0`}Be&&(Be.opacity=1-ye),We.forEach(Le=>{Le.v.set(Le.x,.6,Le.z).project(g),Le.el.style.transform=`translate(${Math.round((Le.v.x*.5+.5)*_)}px,${Math.round((-Le.v.y*.5+.5)*N)}px) translate(-50%,-50%)`}),ht.classList.toggle("on",kt>.86)}let Fr=document.querySelector(".h3-title"),nh=Fr&&Fr.querySelector("h1"),xo=new Ht(1,1),wf=new xi({color:16777215});function ih(){if(!u||!Fr)return;let S=i.clientWidth,_=i.clientHeight,N=2,O=S*N,se=_*N;po(0);let ae=y.children.map(Ot=>Ot.visible);y.children.forEach(Ot=>{Ot.visible=Ot===ke});let ue=[];ke.traverse(Ot=>{Ot.isMesh&&!yt.includes(Ot)&&Ot.visible&&(Ot.visible=!1,ue.push(Ot))});let ye=x.shadowMap.autoUpdate;x.shadowMap.autoUpdate=!1,xo.setSize(O,se),y.overrideMaterial=wf;let ze=new $e;x.getClearColor(ze);let nt=x.getClearAlpha();x.setRenderTarget(xo),x.setClearColor(0,0),x.clear(),x.render(y,g);let wt=new Uint8Array(O*se*4);x.readRenderTargetPixels(xo,0,0,O,se,wt),x.setRenderTarget(null),x.setClearColor(ze,nt),y.overrideMaterial=null,x.shadowMap.autoUpdate=ye,y.children.forEach((Ot,si)=>{Ot.visible=ae[si]}),ue.forEach(Ot=>{Ot.visible=!0});let Qe=document.createElement("canvas");Qe.width=O,Qe.height=se;let Tt=Qe.getContext("2d"),dt=Tt.createImageData(O,se);for(let Ot=0;Ot<se;Ot++)dt.data.set(wt.subarray((se-1-Ot)*O*4,(se-Ot)*O*4),Ot*O*4);Tt.putImageData(dt,0,0);let Le=document.createElement("canvas");Le.width=S,Le.height=_,Le.getContext("2d").drawImage(Qe,0,0,S,_);let mt=`url(${Le.toDataURL()})`;u.style.webkitMaskImage=mt,u.style.maskImage=mt,u.classList.add("on");let Yt=(-new U(0,7.69,-.2).project(g).y*.5+.5)*_-(nh.offsetTop+nh.offsetHeight*.9);Fr.style.top=Math.max(64,Yt)+"px",po(kt)}let sh=0;function yo(){let S=i.clientWidth,_=i.clientHeight,N=x.getPixelRatio();jc(),m(S,_),x.setSize(S,_,!1),Ji.setPixelRatio(N),Ji.setSize(S,_),g.aspect=S/_,I.uRes.value.set(S*N,_*N),vo.uniforms.uRes.value.set(S*N,_*N),er(!0),clearTimeout(sh),sh=setTimeout(ih,150)}function rh(){let S=n.getBoundingClientRect(),_=n.offsetHeight-innerHeight,N=.1;$s=Math.min(1,Math.max(0,(-S.top/Math.max(1,_)-N)/(1-2*N)))}addEventListener("resize",yo),window.__h3={set:S=>{$s=kt=S,er(!0)}},s.set(75);let Ef=()=>{if(r){e.classList.add("still"),kt=0,yo(),s.done();return}addEventListener("scroll",rh,{passive:!0}),rh(),kt=$s,yo(),Af().then(()=>{document.fonts&&document.fonts.ready.then(()=>setTimeout(ih,50)),kt=$s,er(!0),requestAnimationFrame(()=>{s.set(100),s.done(),a&&a.start()}),function S(){requestAnimationFrame(S);let _=$s-kt;Math.abs(_)>3e-4&&(kt+=_*.14,er())}()})};async function Af(){let S=()=>new Promise(N=>requestAnimationFrame(N));try{x.compileAsync?await x.compileAsync(y,g):x.compile(y,g)}catch{}let _=[0,.04,.07,.1,.13,.17,.22,.3,.4,.48,.56,.64,.74,.86,.95,1];for(let N=0;N<_.length;N++)kt=_[N],er(!0),s.set(76+(N+1)/_.length*22),await S()}Promise.all([f,p]).then(Ef)})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
